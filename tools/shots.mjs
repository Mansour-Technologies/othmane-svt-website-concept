// Captures QA screenshots. Usage: node tools/shots.mjs <baseUrl> <outDir>
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const [base, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const exe = process.env.PW_CHROMIUM;
const b = await chromium.launch(exe ? { executablePath: exe } : {});
async function page(w, h, mobile) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: !!mobile, hasTouch: !!mobile });
  const p = await ctx.newPage();
  await p.goto(base, { waitUntil: 'networkidle', timeout: 90000 });
  await p.evaluate(() => document.fonts.ready);
  return p;
}
async function settle(p) {
  await p.evaluate(async () => { document.documentElement.style.scrollBehavior = "auto"; for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
  await p.waitForTimeout(3000);
}
const d = await page(1440, 900);
await d.screenshot({ path: `${out}/desktop-hero.png` });
await settle(d);
await d.screenshot({ path: `${out}/desktop-full.png`, fullPage: true });
await d.evaluate(() => { const h = document.querySelector('.site-header'); if (h) h.style.position = 'relative'; });
for (const [id, name] of [['othmane', 'about'], ['methode', 'methode'], ['programme', 'services'], ['videos', 'content'], ['inscription', 'inscription'], ['contact', 'contact']]) {
  await d.locator(`#${id}`).screenshot({ path: `${out}/desktop-${name}.png` });
}
const m = await page(375, 812, true);
await m.screenshot({ path: `${out}/mobile-hero.png` });
await settle(m);
await m.screenshot({ path: `${out}/mobile-full.png`, fullPage: true });
await m.evaluate(() => { const h = document.querySelector('.site-header'); if (h) h.style.position = 'relative'; });
await m.locator('#contact').screenshot({ path: `${out}/mobile-contact.png` });
await m.evaluate(() => { scrollTo(0, 0); const h = document.querySelector('.site-header'); if (h) h.style.position = ''; });
await m.locator('[data-menu-open]').click();
await m.waitForTimeout(500);
await m.screenshot({ path: `${out}/mobile-nav.png` });
await b.close();
console.log('shots done');
