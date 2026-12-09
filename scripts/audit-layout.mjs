import assert from "node:assert/strict";
import { mkdir, access } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const root = process.cwd();
const baseUrl = process.env.AUDIT_BASE_URL ?? "http://127.0.0.1:3000";
const screenshotDir = path.join(root, "audit", "screenshots");
const screenshotWidths = [375, 768, 1280, 1440];
const auditWidths = [375, 768, 1024, 1280, 1440, 1920];
const expectedPlans = new Map([
  [5, "10 Mbps"], [10, "10 Mbps"], [11, "50 Mbps"], [50, "50 Mbps"],
  [51, "100 Mbps"], [100, "100 Mbps"], [101, "200 Mbps"], [200, "200 Mbps"],
  [201, "1 Gbps"], [250, "1 Gbps"],
]);

async function waitForServer() {
  for (let attempt = 0; attempt < 30; attempt += 1) {
    try {
      const response = await fetch(baseUrl, { signal: AbortSignal.timeout(1500) });
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  throw new Error(`No app server at ${baseUrl}. Start it with npm run dev, then rerun npm run audit:layout.`);
}

async function auditLayout(page) {
  const results = [];
  for (const width of auditWidths) {
    await page.setViewportSize({ width, height: 1000 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const metrics = await page.evaluate(() => {
      const rect = (selector) => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const box = element.getBoundingClientRect();
        return { left: box.left, right: box.right, top: box.top, width: box.width, height: box.height };
      };
      return {
        viewport: window.innerWidth,
        documentWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
        heroContainer: rect("#hero > .container-x"),
        heroGrid: rect("#hero .hero-bento-grid"),
        trustContainer: rect("#trust > .container-x"),
        titleFontSize: Number.parseFloat(getComputedStyle(document.querySelector("#hero h1")).fontSize),
        tiles: Object.fromEntries(["a", "b", "c", "d", "e", "f"].map((tile) => [tile, rect(`[data-hero-tile='${tile}']`)])),
      };
    });
    assert.ok(metrics.heroContainer && metrics.heroGrid && metrics.trustContainer, "Hero and trust containers must render.");
    assert.ok(Math.abs(metrics.heroContainer.left - metrics.trustContainer.left) <= 1, `${width}px: hero and trust left edges differ.`);
    assert.ok(Math.abs(metrics.heroContainer.right - metrics.trustContainer.right) <= 1, `${width}px: hero and trust right edges differ.`);
    assert.ok(Math.abs(metrics.heroContainer.left - metrics.heroGrid.left) <= 1, `${width}px: grid left edge differs from container.`);
    assert.ok(Math.abs(metrics.heroContainer.right - metrics.heroGrid.right) <= 1, `${width}px: grid right edge differs from container.`);
    assert.ok(metrics.titleFontSize <= 48, `${width}px: h1 exceeds 48px (${metrics.titleFontSize}px).`);
    assert.ok(metrics.documentWidth <= width + 1, `${width}px: horizontal overflow (${metrics.documentWidth}px document width).`);

    if (width >= 1024) {
      assert.ok(Math.abs(metrics.tiles.a.top - metrics.tiles.b.top) <= 1, `${width}px: headline and media tiles must share the first row.`);
      for (const tile of ["c", "d", "e", "f"]) assert.ok(Math.abs(metrics.tiles.c.top - metrics.tiles[tile].top) <= 1, `${width}px: small tiles must share the second row.`);
    } else if (width >= 640) {
      assert.ok(Math.abs(metrics.tiles.a.width - metrics.heroContainer.width) <= 1, `${width}px: tablet headline tile must span the grid.`);
      assert.ok(Math.abs(metrics.tiles.b.width - metrics.heroContainer.width) <= 1, `${width}px: tablet media tile must span the grid.`);
      assert.ok(Math.abs(metrics.tiles.f.width - metrics.tiles.c.width) <= 1, `${width}px: tablet feasibility tile must join the 2x2 tile group.`);
    } else {
      assert.ok(Math.abs(metrics.tiles.c.top - metrics.tiles.d.top) <= 1, "375px: speed and plan tiles must share a row.");
      assert.ok(Math.abs(metrics.tiles.f.width - metrics.heroContainer.width) <= 1, "375px: feasibility tile must span the grid.");
    }

    if (screenshotWidths.includes(width)) {
      const cityListStyle = await page.addStyleTag({ content: ".hero-city-track{animation:none!important;transform:none!important;width:100%!important}.hero-city-copy:not(:first-child){display:none!important}.hero-city-copy:first-child{width:100%!important;flex-wrap:wrap!important;padding-inline-end:0!important}" });
      await page.locator("#hero").screenshot({ path: path.join(screenshotDir, `hero-${width}.png`), animations: "disabled" });
      await cityListStyle.evaluate((element) => element.remove());
    }
    results.push({ width, documentWidth: metrics.documentWidth, h1: `${metrics.titleFontSize}px`, containerWidth: Math.round(metrics.heroContainer.width) });
  }
  return results;
}

async function auditWordAndPlans(page) {
  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const title = page.locator("#hero h1");
  const startBox = await title.boundingBox();
  const startWord = await page.locator(".hero-word-window span").evaluateAll((nodes) => nodes.find((node) => getComputedStyle(node).visibility !== "hidden" && Number(getComputedStyle(node).opacity) > 0)?.textContent?.trim());
  await page.waitForTimeout(5200);
  const endBox = await title.boundingBox();
  const endWord = await page.locator(".hero-word-window span").evaluateAll((nodes) => nodes.find((node) => getComputedStyle(node).visibility !== "hidden" && Number(getComputedStyle(node).opacity) > 0)?.textContent?.trim());
  assert.ok(startWord && endWord && startWord !== endWord, "The rotating headline must advance to another word.");
  assert.ok(Math.abs((startBox?.height ?? 0) - (endBox?.height ?? 0)) <= 1, "Rotating words must not change the h1 height or reflow the surrounding lines.");

  for (const [employees, expected] of expectedPlans) {
    await page.evaluate((value) => window.dispatchEvent(new CustomEvent("amitel:plan", { detail: { employees: value } })), employees);
    await page.waitForFunction((plan) => document.querySelector("#plans [aria-live='polite'] strong")?.textContent === plan, expected);
  }

  await page.locator("#hero-employee-range").focus();
  await page.keyboard.press("End");
  await page.locator("#hero [data-hero-tile='d'] a[href='#plans']").click();
  await page.waitForFunction(() => new URL(location.href).hash === "#plans");
  await page.waitForFunction(() => document.querySelector("#employee-range")?.value === "250");
  await page.waitForFunction(() => (document.querySelector("#plans")?.getBoundingClientRect().top ?? Infinity) < 180, null, { timeout: 7000 });
  const plansRect = await page.locator("#plans").evaluate((element) => element.getBoundingClientRect().top);
  assert.ok(plansRect < 180, "The See plans anchor should scroll to the plans section under the sticky header.");
}

async function auditPincodeAndQuote(page) {
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  const pincode = page.getByRole("textbox", { name: "Enter your pincode" });
  const check = page.locator("#hero form button[type='submit']");
  const pincodeAlert = page.locator("#hero [role='alert']");
  await pincode.fill("12345");
  await check.click();
  await pincodeAlert.waitFor();
  assert.equal(await pincodeAlert.textContent(), "Enter a valid 6-digit pincode.");
  await pincode.fill("12A456");
  await check.click();
  assert.equal(await pincodeAlert.textContent(), "Enter a valid 6-digit pincode.");
  await pincode.fill("201301");
  await check.click();
  await page.waitForFunction(() => document.querySelector("#pincode")?.value === "201301");
  await page.waitForFunction(() => (document.querySelector("#feasibility")?.getBoundingClientRect().top ?? Infinity) < window.innerHeight, null, { timeout: 7000 });

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Get a Free Quote" }).click();
  await page.waitForFunction(() => new URL(location.href).hash === "#feasibility");
  await page.waitForFunction(() => (document.querySelector("#feasibility")?.getBoundingClientRect().top ?? Infinity) < 180, null, { timeout: 7000 });
  const feasibilityTop = await page.locator("#feasibility").evaluate((element) => element.getBoundingClientRect().top);
  assert.ok(feasibilityTop < 180, "The quote anchor should scroll to the feasibility form under the sticky header.");
}

async function auditVideoControls(browser) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
  await context.addInitScript(() => {
    const media = HTMLMediaElement.prototype;
    Object.defineProperty(media, "paused", { configurable: true, get() { return this.__auditPaused ?? true; } });
    media.play = function () { this.__auditPaused = false; this.dispatchEvent(new Event("play")); return Promise.resolve(); };
    media.pause = function () { this.__auditPaused = true; this.dispatchEvent(new Event("pause")); };
  });
  const page = await context.newPage();
  const pendingRoutes = [];
  await page.route("**/videos/hero.*", (route) => new Promise((resolve) => pendingRoutes.push(() => { void route.abort(); resolve(); })));
  await page.route("**/images/hero/hero-poster.jpg", (route) => route.fulfill({ path: path.join(root, "public", "images", "hero", "hero-main.jpg"), contentType: "image/jpeg" }));
  try {
    await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
    await page.locator("#hero video").waitFor({ state: "attached" });
    await page.locator("#hero video").evaluate((video) => video.dispatchEvent(new Event("canplay")));
    const pauseButton = page.getByRole("button", { name: "Pause background video" });
    await pauseButton.waitFor({ state: "visible" });
    await pauseButton.click();
    await page.getByRole("button", { name: "Play background video" }).waitFor({ state: "visible" });
    await page.getByRole("button", { name: "Play background video" }).click();
    await page.getByRole("button", { name: "Pause background video" }).waitFor({ state: "visible" });
  } finally {
    pendingRoutes.forEach((release) => release());
    await context.close();
  }
}

async function auditReducedMotion(browser) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 1000 }, reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(2600);
  assert.equal(await page.locator(".hero-word-window").innerText(), "offices", "Reduced motion should keep the first word static.");
  assert.equal(await page.locator("#hero video").count(), 0, "Reduced motion should use the static image fallback.");
  const marqueeAnimation = await page.locator(".hero-city-track").evaluate((element) => getComputedStyle(element).animationName);
  assert.equal(marqueeAnimation, "none", "Reduced motion should disable the city marquee animation.");
  const staticCities = await page.locator(".hero-city-copy:first-child").innerText();
  assert.ok(staticCities.includes("Faridabad"), "Reduced motion should keep the complete city list visible.");
  await context.close();
}

async function auditVariantTwo(browser) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const url = new URL("/variant-2", baseUrl).toString();
  const rows = [];
  for (const width of auditWidths) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(url, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(() => {
      const hero = document.querySelector("#hero > .container-x").getBoundingClientRect();
      const containers = [...document.querySelectorAll("main section > .container-x")].map((element) => element.getBoundingClientRect());
      return {
        documentWidth: document.documentElement.scrollWidth,
        h1: parseFloat(getComputedStyle(document.querySelector("h1")).fontSize),
        h2: [...document.querySelectorAll("main h2")].map((heading) => parseFloat(getComputedStyle(heading).fontSize)),
        aligned: containers.every((box) => Math.abs(box.left - hero.left) <= 1 && Math.abs(box.right - hero.right) <= 1),
      };
    });
    assert.ok(metrics.documentWidth <= width + 1, `Variant 2 ${width}px: horizontal overflow.`);
    assert.ok(metrics.h1 <= 48, `Variant 2 ${width}px: h1 exceeds 48px.`);
    assert.ok(metrics.h2.every((size) => size <= 36), `Variant 2 ${width}px: h2 exceeds 36px.`);
    assert.ok(metrics.aligned, `Variant 2 ${width}px: section container edges differ.`);
    if (screenshotWidths.includes(width)) {
      await page.evaluate(async () => {
        const images = [...document.querySelectorAll("main img")];
        images.forEach((image) => { image.loading = "eager"; });
        await Promise.race([
          Promise.all(images.map((image) => image.decode().catch(() => {}))),
          new Promise((resolve) => setTimeout(resolve, 5000)),
        ]);
      });
      await page.screenshot({ path: path.join(screenshotDir, `variant-2-${width}.png`), fullPage: true, animations: "disabled" });
    }
    rows.push({ width, documentWidth: metrics.documentWidth, h1: metrics.h1, maxH2: Math.max(...metrics.h2) });
    console.log(`Variant 2: ${width}px checked`);
  }

  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(url, { waitUntil: "networkidle" });
  const input = page.getByRole("textbox", { name: "Enter pincode to check feasibility" });
  await input.fill("12345");
  await page.locator("#hero button[type='submit']").click();
  assert.equal(await page.locator("#hero [role='alert']").innerText(), "Enter a valid 6-digit pincode.");
  await input.fill("201301");
  await page.locator("#hero button[type='submit']").click();
  await page.waitForFunction(() => document.querySelector("#pincode")?.value === "201301");
  for (const [employees, expected] of expectedPlans) {
    await page.evaluate((value) => window.dispatchEvent(new CustomEvent("amitel:plan", { detail: { employees: value } })), employees);
    await page.waitForFunction((value) => document.querySelector("#plans [aria-live='polite'] strong")?.textContent === value, expected);
  }
  await page.locator("#plans a[href='#feasibility']").first().click();
  await page.waitForFunction(() => document.querySelector("#message")?.value?.includes("10 Mbps"));
  await page.waitForFunction(() => (document.querySelector("#feasibility")?.getBoundingClientRect().top ?? Infinity) < 180, null, { timeout: 7000 });
  const formTop = await page.locator("#feasibility").evaluate((element) => element.getBoundingClientRect().top);
  assert.ok(formTop < 180, "Variant 2 plan anchor should reach the form below the header.");

  const reduced = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  await reduced.goto(url, { waitUntil: "networkidle" });
  assert.equal(await reduced.locator("#anatomy [data-anatomy-step]:visible").count(), 0, "Reduced motion should hide the scrolling Anatomy.");
  assert.equal(await reduced.locator("#anatomy article:visible").count(), 4, "Reduced motion should show four static Anatomy cards.");
  assert.equal(await reduced.locator(".v2-final video").count(), 0, "Reduced motion should use the final CTA image fallback.");
  await reduced.close();
  await page.close();
  return rows;
}

await mkdir(screenshotDir, { recursive: true });
await waitForServer();
for (const mediaPath of ["public/images/hero/hero-poster.jpg", "public/videos/hero.webm", "public/videos/hero.mp4"]) {
  try { await access(path.join(root, mediaPath)); }
  catch { console.log(`Missing media, using hero-main fallback: ${mediaPath}`); }
}

const browser = await chromium.launch({ headless: true });
try {
  if (process.env.AUDIT_VARIANT_ONLY !== "1") {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    const layout = await auditLayout(page);
    await auditWordAndPlans(page);
    await auditPincodeAndQuote(page);
    await auditVideoControls(browser);
    await auditReducedMotion(browser);
    console.log("Layout and hero interaction audit passed:");
    console.table(layout);
    await page.close();
  }
  const variantLayout = await auditVariantTwo(browser);
  console.log("Variant 2 layout and interaction audit passed:");
  console.table(variantLayout);
  console.log(`Screenshots saved to ${path.relative(root, screenshotDir)}.`);
  console.log("Lighthouse: not run (Lighthouse CLI is not installed in this workspace).");
} finally {
  await browser.close();
}
