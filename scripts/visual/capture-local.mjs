// Usage: node scripts/visual/capture-local.mjs [baseUrl]  (default http://localhost:4196 — run "npx vite preview --port 4196" on a fresh build first)
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs';
const base = process.argv[2] || 'http://localhost:4196';
const out = '/workspace/over-it-kith/screenshots';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const report = [];
async function settle(page){ await page.evaluate(async()=>{ document.querySelectorAll('img').forEach(i=>i.loading='eager'); for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,100));} window.scrollTo(0,0);}); await page.waitForTimeout(1500); }
async function check(page, name){ const r = await page.evaluate(()=>({ broken:[...document.images].filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.currentSrc||i.src), overflow: document.documentElement.scrollWidth > window.innerWidth })); report.push({name, ...r}); }
for (const vp of [{w:1440,h:900,n:'desktop-1440'},{w:390,h:844,n:'mobile-390'}]) {
  const ctx = await browser.newContext({ viewport:{width:vp.w,height:vp.h}, deviceScaleFactor: 1 });
  const page = await ctx.newPage(); const errs=[];
  page.on('console', m=>{ if(m.type()==='error') errs.push(m.text()); }); page.on('pageerror', e=>errs.push('pageerror '+e.message));
  await page.goto(base+'/', {waitUntil:'networkidle'}); await settle(page); await check(page,'home-'+vp.n);
  await page.screenshot({ path: out+'/home-'+vp.n+'.png' });
  if (vp.w===1440) { await page.screenshot({ path: out+'/home-desktop-1440-full.png', fullPage:true }); await page.evaluate(()=>window.scrollTo(0,1100)); await page.waitForTimeout(800); await page.screenshot({ path: out+'/home-desktop-1440-mid.png' }); await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await page.waitForTimeout(800); await page.screenshot({ path: out+'/home-desktop-1440-footer.png' }); }
  await page.goto(base+'/collections/mens', {waitUntil:'networkidle'}); await settle(page); await check(page,'collection-'+vp.n);
  await page.screenshot({ path: out+'/collection-'+vp.n+'.png' });
  const prod = await page.$$eval('a[href*="/products/"]', as => as[0]?.getAttribute('href'));
  if (prod) { await page.goto(new URL(prod, base).href, {waitUntil:'networkidle'}); await settle(page); await check(page,'pdp-'+vp.n); await page.screenshot({ path: out+'/pdp-'+vp.n+'.png' }); }
  report.push({vp:vp.n, consoleErrors: errs});
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(report, null, 1));
