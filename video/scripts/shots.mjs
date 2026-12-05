// Capture sharp screenshots of the running site for the demo scenes. Usage: node scripts/shots.mjs http://localhost:3100
import { chromium } from "playwright";
import { mkdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

const base = process.argv[2] ?? "http://localhost:3100";
const out = `${dirname(dirname(fileURLToPath(import.meta.url)))}/public/shots`;
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: "/opt/pw-browsers/chromium" });

const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true });

async function warm(p) {
  for (let y = 0; y < 14000; y += 500) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(90); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(500);
}
const shots = [
  ["home-hero", desktop, "/", { full: false }],
  ["home-needs", desktop, "/", { full: false, scroll: 1130 }],
  ["catalog", desktop, "/sewa", { full: true }],
  ["detail", desktop, "/sewa/mesin-espresso-2-group", { full: false }],
  ["titip", desktop, "/titip-barang", { full: true }],
  ["request-phone", phone, "/permintaan-sewa", { full: false, addFirst: "/sewa/mesin-espresso-2-group" }],
];
for (const [name, ctx, path, o] of shots) {
  const p = await ctx.newPage();
  if (o.addFirst) {
    await p.goto(base + o.addFirst, { waitUntil: "networkidle" });
    await p.getByRole("button", { name: /Tambah ke permintaan sewa/ }).click();
    await p.waitForTimeout(500);
  }
  await p.goto(base + path, { waitUntil: "networkidle" });
  await warm(p);
  if (o.scroll) { await p.evaluate((v) => scrollTo(0, v), o.scroll); await p.waitForTimeout(700); }
  await p.screenshot({ path: `${out}/${name}.png`, fullPage: o.full });
  const kb = Math.round(statSync(`${out}/${name}.png`).size / 1024);
  if (kb < 50) throw new Error(`${name}.png too small (${kb} KB)`);
  console.log(name, kb, "KB");
}
await browser.close();
