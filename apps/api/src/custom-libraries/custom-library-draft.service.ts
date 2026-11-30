import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException
} from "@nestjs/common";
import { z } from "zod";
import { PrismaService } from "../database/prisma.service";
import { SubscriptionService } from "../entitlement/subscription.service";
import { customAuthoringAllowed } from "../entitlement/entitlement.policy";

const draftDocument = z.strictObject({
  schemaVersion: z.literal(1),
  title: z.string().trim().min(1).max(120),
  targets: z
    .array(
      z.strictObject({
        text: z.string().trim().min(1).max(120),
        context: z.string().trim().min(1).max(500).optional()
      })
    )
    .max(50)
});
const createBody = z.strictObject({ id: z.uuid(), document: draftDocument });
const revisionBody = z.strictObject({ expectedRevision: z.number().int().min(1).max(2147483646) });
const editBody = revisionBody.extend({ document: draftDocument });
const draftSelect = { id: true, revision: true, document: true } as const;

function parse<T>(schema: z.ZodType<T>, body: unknown): T {
  const result = schema.safeParse(body);
  if (!result.success) throw new BadRequestException();
  return result.data;
}

@Injectable()
export class CustomLibraryDraftService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly subscription: SubscriptionService
  ) {}

  private scope(accountId: string, familyId: string, id?: string) {
    if (
      process.env.APP_ENV !== "local" ||
      !z.uuid().safeParse(familyId).success ||
      (id !== undefined && !z.uuid().safeParse(id).success)
    )
      throw new NotFoundException();
    return {
      familyId,
      id,
      deletedAt: null,
      family: {
        deletedAt: null,
        members: { some: { accountId } }
      }
    };
  }

  private async requirePaid(accountId: string) {
    const access = await this.subscription.current(accountId);
    if (!customAuthoringAllowed(access.learningAllowed, access.state))
      throw new ForbiddenException();
  }

  async create(accountId: string, familyId: string, body: unknown) {
    const { family } = this.scope(accountId, familyId);
    const { id, document } = parse(createBody, body);
    if (
      !(await this.prisma.family.findFirst({
        where: { id: familyId, ...family },
        select: { id: true }
      }))
    )
      throw new NotFoundException();
    await this.requirePaid(accountId);
    return this.prisma.$transaction(async (tx) => {
      const inserted = await tx.customLibraryDraft.createMany({
        data: { familyId, id, document },
        skipDuplicates: true
      });
      const draft = await tx.customLibraryDraft.findFirst({
        where: { familyId, id, deletedAt: null, family },
        select: draftSelect
      });
      if (
        !draft ||
        (inserted.count === 0 &&
          (draft.revision !== 1 ||
            JSON.stringify(draftDocument.parse(draft.document)) !== JSON.stringify(document)))
      )
        throw new ConflictException();
      return draft;
    });
  }

  async list(accountId: string, familyId: string) {
    const scope = this.scope(accountId, familyId);
    const drafts = await this.prisma.customLibraryDraft.findMany({
      where: scope,
      orderBy: { id: "asc" },
      select: draftSelect
    });
    return drafts.map(({ id, revision, document }) => ({
      id,
      revision,
      title: draftDocument.parse(document).title
    }));
  }

  async read(accountId: string, familyId: string, id: string) {
    const draft = await this.prisma.customLibraryDraft.findFirst({
      where: this.scope(accountId, familyId, id),
      select: draftSelect
    });
    if (!draft) throw new NotFoundException();
    return draft;
  }

  async edit(accountId: string, familyId: string, id: string, body: unknown) {
    const scope = this.scope(accountId, familyId, id);
    const { expectedRevision, document } = parse(editBody, body);
    await this.read(accountId, familyId, id);
    await this.requirePaid(accountId);
    const changed = await this.prisma.customLibraryDraft.updateMany({
      where: { ...scope, revision: expectedRevision },
      data: { document, revision: { increment: 1 } }
    });
    if (changed.count !== 1) throw new ConflictException();
    return { id, revision: expectedRevision + 1, document };
  }

  async remove(accountId: string, familyId: string, id: string, body: unknown) {
    const scope = this.scope(accountId, familyId, id);
    const { expectedRevision } = parse(revisionBody, body);
    await this.read(accountId, familyId, id);
    const changed = await this.prisma.customLibraryDraft.updateMany({
      where: { ...scope, revision: expectedRevision },
      data: { document: {}, deletedAt: new Date(), revision: { increment: 1 } }
    });
    if (changed.count !== 1) throw new ConflictException();
  }
}
