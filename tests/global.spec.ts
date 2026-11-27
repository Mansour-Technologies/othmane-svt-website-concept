import { test, expect, type Page } from '@playwright/test';

const WIDTHS = [320, 375, 390, 430, 768, 1024, 1440, 1920];
const NOTICE = 'Concept de site internet proposé par Mansour Technologies — Démonstration non officielle.';
const SECTIONS = ['othmane', 'methode', 'programme', 'videos', 'inscription', 'contact'];
const VERIFIED_HOSTS = ['www.instagram.com', 'ig.me', 'www.youtube.com', 'www.tiktok.com', 'mansourtechnologies.com', 'wa.me'];
const POSTERS = ['Qxp4_OUUDZE', 'TtuS4z9Nytw', 'oVz4Hb3cI08', '6__LSS-zibw', 'xdp2bG0PQXQ', 'gH9ezIIECQ0', '-P6qG_NFXUw', '_NAKbd-tb4M'];
const PROD = 'https://mansour-technologies.github.io/othmane-svt-website-concept/';

function watch(page: Page) {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400 && !/youtube|ytimg|instagram/.test(r.url())) failed.push(`${r.status()} ${r.url()}`); });
  page.on('requestfailed', (r) => { if (!/youtube|ytimg|instagram/.test(r.url())) failed.push(`failed ${r.url()}`); });
  return { errors, failed };
}
async function scrollAll(page: Page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = 'auto';
    for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
  });
}

test('home: loads, notice, noindex, attribution, no console errors, no missing assets, no storage', async ({ page }) => {
  const w = watch(page);
  const res = await page.goto('./', { waitUntil: 'networkidle' });
  expect(res?.status()).toBe(200);
  await expect(page.locator('[data-demo-notice]')).toHaveText(NOTICE);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  await expect(page.locator('footer a[href="https://mansourtechnologies.com/"]')).toContainText('Concept digital proposé par Mansour Technologies.');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText(/Othmane\s*SVT/i);
  await expect(page.locator('.hero')).not.toContainText('Mansour');
  for (const id of SECTIONS) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.locator('.hero .poster__img')).toHaveAttribute('src', 'https://i.ytimg.com/vi_webp/Qxp4_OUUDZE/maxresdefault.webp');
  await expect(page.locator('.hero .poster__credit')).toHaveText('Image : vidéo officielle YouTube — Othmane SVT');
  expect(await page.locator('.hero .poster__img').evaluate((i: HTMLImageElement) => i.naturalWidth)).toBeGreaterThan(400);
  expect(await page.locator('a[href="#"]').count()).toBe(0);
  await scrollAll(page);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
  expect(w.errors, w.errors.join('\n')).toEqual([]);
  expect(w.failed, w.failed.join('\n')).toEqual([]);
});

test('OG / twitter tags hold absolute production URLs', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `${PROD}og.png`);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', PROD);
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', `${PROD}og.png`);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', PROD);
});

test('anchor navigation scrolls to each section', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  for (const id of SECTIONS) {
    await page.locator(`.nav a[data-spy="${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect.poll(async () => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 5000 }).toBeLessThan(160);
  }
});

test('mobile menu: keyboard open, focus trap, Escape closes, focus returns; link navigates', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  const btn = page.locator('[data-menu-open]');
  await expect(page.locator('.nav')).toBeHidden();
  await btn.focus();
  await page.keyboard.press('Enter');
  const drawer = page.locator('[data-drawer]');
  await expect(drawer).toBeVisible();
  await expect(btn).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-menu-close]')).toBeFocused();
  for (let i = 0; i < 14; i++) {
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('[data-drawer]'))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(drawer).toBeHidden();
  await expect(btn).toBeFocused();
  await expect(btn).toHaveAttribute('aria-expanded', 'false');
  await btn.click();
  await drawer.getByRole('link', { name: /Contact/ }).click();
  await expect(drawer).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);
  await expect.poll(async () => page.locator('#contact').evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 5000 }).toBeLessThan(160);
});

test('contact & social links: https, verified domains, new tab, rel noopener; WhatsApp hidden while null', async ({ page }) => {
  await page.goto('./');
  const ext = await page.$$eval('a[href^="http"]', (as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, target: a.getAttribute('target'), rel: a.getAttribute('rel') || '' })));
  expect(ext.length).toBeGreaterThan(10);
  for (const l of ext) {
    const u = new URL(l.href);
    expect(u.protocol, l.href).toBe('https:');
    expect(VERIFIED_HOSTS, l.href).toContain(u.host);
    expect(l.target, l.href).toBe('_blank');
    expect(l.rel, l.href).toContain('noopener');
  }
  await expect(page.locator('[data-contact="instagram-dm"]')).toHaveAttribute('href', 'https://ig.me/m/othmane_svt');
  await expect(page.locator('[data-contact="instagram"]')).toHaveAttribute('href', 'https://www.instagram.com/othmane_svt/');
  await expect(page.locator('[data-contact="youtube"]')).toHaveAttribute('href', 'https://www.youtube.com/@Othmane_SVT');
  await expect(page.locator('[data-contact="tiktok"]')).toHaveAttribute('href', 'https://www.tiktok.com/@othmane_svt');
  await expect(page.locator('[data-contact="whatsapp"]')).toHaveCount(0);
  // no phone number in the visible text, and no WhatsApp link anywhere while the config value is null
  expect(await page.locator('body').innerText()).not.toMatch(/0[5-7](?:[\s.]?\d{2}){4}/);
  expect(await page.locator('a[href*="wa.me"], a[href*="whatsapp"]').count()).toBe(0);
});

test('hero poster is a button that loads the youtube-nocookie iframe of the same video only on click', async ({ page }) => {
  await page.goto('./');
  const btn = page.locator('.hero [data-poster="Qxp4_OUUDZE"] button.poster__btn');
  await expect(btn).toHaveAttribute('aria-label', /^Lire la vidéo officielle : .*La Description/);
  await expect(page.locator('iframe')).toHaveCount(0);
  await btn.focus();
  await page.keyboard.press('Enter');
  const f = page.locator('.hero iframe');
  await expect(f).toHaveCount(1);
  await expect(f).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/Qxp4_OUUDZE\?autoplay=1/);
});

test('every official poster uses its own video image and plays its own video, only on click', async ({ page }) => {
  await page.goto('./');
  const posters = page.locator('[data-poster]');
  expect(await posters.evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.poster))).toEqual(POSTERS);
  await expect(page.locator('iframe')).toHaveCount(0);
  for (const id of POSTERS) {
    await expect(page.locator(`[data-poster="${id}"] .poster__img`)).toHaveAttribute('src', `https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp`);
    await expect(page.locator(`[data-poster="${id}"] button`)).toHaveAttribute('aria-label', /^Lire la vidéo officielle : /);
  }
  await page.locator('[data-poster="xdp2bG0PQXQ"] button').click();
  await expect(page.locator('iframe')).toHaveCount(1);
  await expect(page.locator('iframe')).toHaveAttribute('src', /^https:\/\/www\.youtube-nocookie\.com\/embed\/xdp2bG0PQXQ/);
});

test('poster fallback: if YouTube images fail, a typographic panel replaces them and still plays', async ({ page }) => {
  await page.route(/i\.ytimg\.com/, (r) => r.abort());
  await page.goto('./');
  const hero = page.locator('.hero [data-poster]');
  await expect(hero).toHaveClass(/is-fallback/);
  await expect(hero.locator('.poster__fallback')).toBeVisible();
  await expect(hero.locator('.poster__img')).toBeHidden();
  await hero.locator('button').click();
  await expect(page.locator('.hero iframe')).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/Qxp4_OUUDZE/);
});

test('Instagram posts load the official embed only on click', async ({ page }) => {
  await page.goto('./');
  const item = page.locator('[data-ig="DeNIZOHMNTv"]');
  await expect(item.locator('iframe')).toHaveCount(0);
  await item.getByRole('button').click();
  await expect(item.locator('iframe')).toHaveAttribute('src', 'https://www.instagram.com/p/DeNIZOHMNTv/embed/');
});

test('no horizontal overflow at target widths', async ({ page }) => {
  test.setTimeout(150_000);
  const offenders: string[] = [];
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['./', 'page-inexistante/']) {
      await page.goto(path, { waitUntil: 'load' });
      const res = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const clipped = (el: Element) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowX !== 'visible') return true; return false; };
        const bad: string[] = [];
        document.querySelectorAll('body *').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (!r.width) return;
          if ((r.right > vw + 1 || r.left < -1) && !clipped(el) && !el.closest('dialog:not([open]), .sr-only, .skip')) bad.push(`${el.tagName.toLowerCase()}.${el.getAttribute('class') || ''}`);
        });
        return { scroll: document.documentElement.scrollWidth - vw, bad: bad.slice(0, 3) };
      });
      if (res.scroll > 0 || res.bad.length) offenders.push(`${path} @${width}: +${res.scroll} ${res.bad.join(' | ')}`);
    }
  }
  expect(offenders, offenders.join('\n')).toEqual([]);
});

test('404 page keeps notice and noindex', async ({ page }) => {
  const res = await page.goto('cours/');
  expect(res?.status()).toBe(404);
  await expect(page.locator('[data-demo-notice]')).toHaveText(NOTICE);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
});

test('og image, favicon and robots.txt exist', async ({ request }) => {
  for (const p of ['og.png', 'favicon.svg', 'robots.txt']) expect((await request.get(p)).status(), p).toBe(200);
  expect(await (await request.get('robots.txt')).text()).toContain('Disallow: /');
});

test('keyboard: skip link and main navigation are reachable', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('./');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.brand')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('.nav a[data-spy="othmane"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#othmane$/);
});
