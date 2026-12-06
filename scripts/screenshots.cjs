// Headless screenshots of the running dev server for visual checks.
// Usage: node scripts/screenshots.mjs <url> <outdir> <shot spec>...
// A shot spec is name:js where js runs in the page before the capture (may be empty).
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
(async () => {

const [url, outdir, ...specs] = process.argv.slice(2);
fs.mkdirSync(outdir, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
const logs = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', (e) => logs.push(`pageerror: ${e.message}`));
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
await page.waitForTimeout(800);
for (const spec of specs) {
  const i = spec.indexOf(':');
  const name = i < 0 ? spec : spec.slice(0, i);
  const js = i < 0 ? '' : spec.slice(i + 1);
  if (js) await page.evaluate(js);
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(outdir, `${name}.png`) });
  const fps = await page.evaluate(() => window.__app?.ctx?.getFps?.() ?? 0);
  console.log(`${name}.png fps~${fps.toFixed(1)}`);
}
if (logs.length) console.log(logs.slice(0, 30).join('\n'));
await browser.close();
})();
