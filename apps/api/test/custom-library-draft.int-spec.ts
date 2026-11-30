import { PrismaClient } from "../generated/prisma";
import { createApp } from "../src/main";
import { IdentityService } from "../src/identity/identity.service";
import { randomUUID } from "node:crypto";

const url = process.env.DATABASE_POOL_URL;
if (!url || !/^postgresql:\/\/[^@]+@(?:127\.0\.0\.1|localhost):\d+\//.test(url))
  throw new Error("Local PostgreSQL required");

describe("local manual library drafts", () => {
  const db = new PrismaClient({ datasources: { db: { url } } });
  const previousEnv = process.env.APP_ENV;
  let app: Awaited<ReturnType<typeof createApp>>;
  let owner: string, outsider: string, family: string, origin: string;
  const id = randomUUID();
  const document = { schemaVersion: 1, title: "Gia dinh", targets: [{ text: "ba" }] };

  beforeAll(async () => {
    process.env.APP_ENV = "local";
    owner = (await db.account.create({ data: {} })).id;
    outsider = (await db.account.create({ data: {} })).id;
    family = (
      await db.family.create({
        data: { members: { create: { accountId: owner, role: "owner" } } }
      })
    ).id;
    app = await createApp();
    jest
      .spyOn(app.get(IdentityService), "resolveAccount")
      .mockImplementation(async (token) => (token === "owner" ? owner : outsider));
    await app.listen(0, "127.0.0.1");
    const address = app.getHttpServer().address();
    if (!address || typeof address === "string") throw new Error("Bind failed");
    origin = `http://127.0.0.1:${address.port}/v1/families/${family}/custom-libraries/drafts`;
  });

  afterAll(async () => {
    await app?.close();
    if (family) {
      await db.customLibraryDraft.deleteMany({ where: { familyId: family } });
      await db.familyMember.deleteMany({ where: { familyId: family } });
      await db.family.delete({ where: { id: family } });
    }
    if (owner) await db.entitlement.deleteMany({ where: { accountId: owner } });
    await db.account.deleteMany({ where: { id: { in: [owner, outsider].filter(Boolean) } } });
    await db.$disconnect();
    if (previousEnv === undefined) delete process.env.APP_ENV;
    else process.env.APP_ENV = previousEnv;
  });

  function request(method: string, body?: object, token = "owner", item = true, draftId = id) {
    return fetch(item ? `${origin}/${draftId}` : origin, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body ? { "Content-Type": "application/json" } : {})
      },
      body: body ? JSON.stringify(body) : undefined
    });
  }

  it("enforces membership, entitlement, atomic revisions and owned data access after expiry", async () => {
    const create = () => request("POST", { id, document }, "owner", false);
    expect((await create()).status).toBe(403);
    await db.entitlement.create({
      data: {
        accountId: owner,
        state: "trial_active",
        source: "local-test",
        effectiveUntil: new Date(Date.now() + 3600000),
        capabilities: ["learning.plan.full"]
      }
    });
    expect((await create()).status).toBe(403);
    await db.entitlement.update({ where: { accountId: owner }, data: { state: "active" } });
    expect(
      (await request("POST", { id, document: { ...document, published: true } }, "owner", false))
        .status
    ).toBe(400);
    const created = await Promise.all([create(), create()]);
    expect(created.map((response) => response.status)).toEqual([201, 201]);
    expect(await created[0]!.json()).toEqual({ id, revision: 1, document });
    expect(await (await request("GET", undefined, "owner", false)).json()).toEqual([
      { id, revision: 1, title: document.title }
    ]);
    expect((await request("GET", undefined, "outsider")).status).toBe(404);
    expect(await (await request("GET", undefined, "outsider", false)).json()).toEqual([]);
    const edit = (title: string) =>
      request("PATCH", { expectedRevision: 1, document: { ...document, title } });
    const race = await Promise.all([edit("Bo A"), edit("Bo B")]);
    expect(race.map((result) => result.status).sort()).toEqual([200, 409]);
    await db.entitlement.update({
      where: { accountId: owner },
      data: { effectiveUntil: new Date(0) }
    });
    expect((await edit("Bo C")).status).toBe(403);
    expect((await request("GET")).status).toBe(200);
    expect((await request("DELETE", { expectedRevision: 2 })).status).toBe(204);
    expect((await request("GET")).status).toBe(404);
    const tombstone = await db.customLibraryDraft.findFirstOrThrow({
      where: { familyId: family, id }
    });
    expect(tombstone.document).toEqual({});
    process.env.APP_ENV = "production";
    try {
      expect((await request("GET", undefined, "owner", false)).status).toBe(404);
    } finally {
      process.env.APP_ENV = "local";
    }
  });

  it("rejects a retried create after delete and keeps the draft absent", async () => {
    const access = {
      state: "active" as const,
      source: "local-test",
      effectiveUntil: new Date(Date.now() + 3600000),
      capabilities: ["learning.plan.full"]
    };
    await db.entitlement.upsert({
      where: { accountId: owner },
      create: { accountId: owner, ...access },
      update: access
    });
    const draftId = randomUUID();
    const create = () => request("POST", { id: draftId, document }, "owner", false);
    expect((await create()).status).toBe(201);
    expect((await request("DELETE", { expectedRevision: 1 }, "owner", true, draftId)).status).toBe(
      204
    );
    expect((await create()).status).toBe(409);
    expect((await request("GET", undefined, "owner", true, draftId)).status).toBe(404);
  });
});
