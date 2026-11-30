// Browser-only synthetic responses for visual review; no backend mutations or real accounts.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
async function run() {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const width of [320, 390, 768, 844]) {
      const height = width === 844 ? 390 : 844;
      const page = await browser.newPage({ viewport: { width, height } });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.route("**/*", async (route) => {
        const req = route.request(),
          url = new URL(req.url());
        if (url.port === "19007" || !["fetch", "xhr"].includes(req.resourceType()))
          return route.continue();
        let body = {};
        if (url.pathname === "/login")
          body = { accessToken: "visual-fixture-only", expiresAt: "2030-01-01T00:00:00Z" };
        else if (url.pathname === "/v1/me") body = { id: "00000000-0000-4000-8000-000000000002" };
        else if (url.pathname === "/v1/subscription")
          body = {
            state: "active",
            learningAllowed: true,
            allowedCapabilities: ["learning.plan.full"],
            accessUntil: "2030-01-01T00:00:00Z",
            serverTime: new Date().toISOString()
          };
        else if (url.pathname === "/v1/children")
          body = [{ id: "visual_child", displayName: "Bé", gender: "boy" }];
        else if (url.pathname.includes("inventory")) body = { items: [], receipts: [] };
        else if (url.pathname.includes("daily-game"))
          body = { state: "available", contentReady: false, canStart: false };
        else if (url.pathname.endsWith("/plan")) body = null;
        else if (url.pathname.endsWith("/families")) body = [];
        await route.fulfill({
          status: 200,
          contentType: "application/json",
          headers: { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "*" },
          body: JSON.stringify(body)
        });
      });
      await page.goto("http://localhost:19007/login", { timeout: 120000 });
      await page.getByRole("textbox", { name: "Email" }).fill("fullaccess@local.kidedu.test");
      await page.getByLabel("Mật khẩu", { exact: true }).fill("visual-only");
      await page.getByRole("button", { name: "Đăng nhập", exact: true }).click();
      await page.getByRole("tab", { name: "Trò chơi", exact: true }).click({ timeout: 60000 });
      await page.getByRole("button", { name: "Vào chơi thử", exact: true }).waitFor();
      await page.screenshot({ path: `artifacts/game-ui-hub-${width}.png`, fullPage: true });
      await page.getByRole("button", { name: "Vào chơi thử", exact: true }).click();
      await page.getByText("Tìm bóng của hình", { exact: true }).waitFor();
      await page.screenshot({ path: `artifacts/game-ui-shadow-${width}.png`, fullPage: true });
      for (const round of [
        ["bong", "gau", "xe"],
        ["xe", "banh", "sua"]
      ]) {
        for (const id of round) {
          const source = page.getByTestId(`drag-target_${id}`),
            target = page.getByTestId(`hole-target_${id}`);
          const a = await source.boundingBox(),
            b = await target.boundingBox();
          assert(
            a && b && a.y >= 0 && b.y >= 0 && a.y + a.height <= height && b.y + b.height <= height,
            "Shadow bounds"
          );
          await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
          await page.mouse.down();
          await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 14 });
          await page.mouse.up();
          if (id !== round[2]) await source.waitFor({ state: "hidden" });
          else
            await page
              .getByText(round[0] === "bong" ? "Màn 2/2" : "Nghe rồi chọn hình", { exact: true })
              .waitFor();
        }
      }
      await page.getByText("Nghe rồi chọn hình", { exact: true }).waitFor();
      await page.screenshot({ path: `artifacts/game-ui-listen-${width}.png`, fullPage: true });
      await page.getByRole("button", { name: "Chọn vịt", exact: true }).click();
      assert.equal(await page.getByTestId("choice-side-fireworks").count(), 0);
      await page.getByText("Mình thử lại nhé", { exact: true }).waitFor();
      await page.waitForTimeout(950);
      for (const label of ["Mèo", "vịt", "lợn", "bò", "thỏ"]) {
        await page.getByRole("button", { name: "Nghe lại", exact: true }).click();
        const button = page.getByRole("button", { name: `Chọn ${label}`, exact: true });
        const b = await button.boundingBox();
        assert(b && b.y >= 0 && b.y + b.height <= height, "Listen bounds");
        await button.click();
        if (label === "Mèo") {
          await page.getByTestId("choice-side-fireworks").waitFor();
          await page.waitForTimeout(220);
          await page.screenshot({ path: `artifacts/game-fireworks-${width}.png` });
        }
        await page.waitForTimeout(1000);
      }
      await page.getByText("Lật thẻ tìm đôi", { exact: true }).waitFor();
      await page.screenshot({ path: `artifacts/game-ui-memory-${width}.png`, fullPage: true });
      for (const card of await page.getByTestId(/^daily-card-/).all()) {
        const b = await card.boundingBox();
        assert(
          b && b.width >= 56 && b.height >= 56 && b.y >= 0 && b.y + b.height <= height,
          "Memory bounds"
        );
      }
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth > innerWidth),
        false
      );
      assert.deepEqual(errors, []);
      console.log(`Visual fixture ${width}px: hub, shadow, listen, memory, bounds passed`);
      await page.close();
    }
  } finally {
    await browser.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
