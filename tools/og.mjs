// Renders the original Open Graph image (1200x630) to public/og.png — typographic, no photo of the teacher.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const f = (p) => 'data:font/woff2;base64,' + readFileSync(resolve('node_modules', p)).toString('base64');
let rings = '';
for (let i = 0; i < 12; i++) { const k = 1 + i * .34; rings += `<ellipse cx="0" cy="0" rx="${46 * k}" ry="${31 * k}" transform="rotate(${-12 + i * 2.2})" fill="none" stroke="#124D28" stroke-width="${i % 4 === 3 ? 1.3 : .7}"/>`; }
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:D;font-weight:800;src:url(${f('@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff2')})}
@font-face{font-family:D;font-weight:600;src:url(${f('@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2')})}
@font-face{font-family:H;src:url(${f('@fontsource/nanum-pen-script/files/nanum-pen-script-latin-400-normal.woff2')})}
@font-face{font-family:S;font-style:italic;src:url(${f('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2')})}
@font-face{font-family:A;font-weight:100 900;src:url(${f('@fontsource-variable/alexandria/files/alexandria-arabic-wght-normal.woff2')})}
@font-face{font-family:A;font-weight:100 900;src:url(${f('@fontsource-variable/alexandria/files/alexandria-latin-wght-normal.woff2')});unicode-range:U+0000-00FF,U+2013-2026}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#F3F2EE;color:#0F1411;font-family:A;position:relative;overflow:hidden}
.top{position:absolute;top:0;left:0;right:0;height:50px;background:#0F1411;color:#c9cfca;font-size:18px;display:flex;align-items:center;justify-content:center;font-weight:300}
.band{position:absolute;right:-60px;top:50px;bottom:0;width:470px;background:#124D28;clip-path:polygon(22% 0,100% 0,100% 100%,0 100%)}
.band svg{position:absolute;left:0;top:0;opacity:.35}
svg.c{position:absolute;left:-120px;top:120px;opacity:.13}
.doc{position:absolute;top:96px;left:64px;display:flex;gap:14px;align-items:center;font-family:S;font-style:italic;font-size:24px;color:#4a524c}
.doc b{font-family:D;font-style:normal;font-weight:600;font-size:16px;letter-spacing:.18em;border:1.5px solid #0F1411;color:#0F1411;padding:3px 10px}
h1{position:absolute;top:150px;left:60px;font-family:D;font-weight:800;font-size:178px;line-height:.8;text-transform:uppercase}
h1 span{color:#124D28;display:block}
.lvl{position:absolute;left:330px;top:322px;font-family:D;font-weight:600;font-size:26px;letter-spacing:.16em;border:2px solid #0F1411;padding:6px 12px}
.hand{position:absolute;left:64px;top:452px;font-family:H;font-size:44px;color:#B8342A;transform:rotate(-2deg)}
.ar{position:absolute;left:64px;bottom:48px;direction:rtl;font-weight:600;font-size:34px;border-right:3px solid #B8342A;padding-right:16px}
.side{position:absolute;right:56px;top:110px;width:300px;color:#eef0ea;text-align:right}
.side .hd{font-family:H;font-size:64px;color:#3FD46A;transform:rotate(-3deg);line-height:1}
.side ul{list-style:none;padding:0;margin-top:34px;font-family:D;font-weight:600;font-size:30px;letter-spacing:.14em;text-transform:uppercase;line-height:1.7}
.side p{margin-top:120px;font-size:17px;color:#cfe0d4;font-weight:300}
</style></head><body>
<div class="top">Concept de site internet proposé par Mansour Technologies — Démonstration non officielle</div>
<svg class="c" width="760" height="520" viewBox="-380 -260 760 520">${rings}</svg>
<div class="band"><svg width="560" height="580" viewBox="-280 -290 560 580">${rings.replaceAll('#124D28', '#3FD46A')}</svg></div>
<div class="doc"><b>DOCUMENT 1</b>Le professeur</div>
<h1>Othmane<span>SVT</span></h1>
<div class="lvl">2BAC</div>
<div class="hand">Sciences de la vie et de la Terre</div>
<div class="ar">نبسط ليك مادة SVT حتى تنجح فالباك</div>
<div class="side"><div class="hd">Othmane_SVT</div><ul><li>Lives</li><li>Exercices</li><li>Corrections</li></ul><p>Concept non officiel</p></div>
</body></html>`;
const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {});
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
await p.setContent(html, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: 'public/og.png' });
await b.close();
console.log('og.png written');
