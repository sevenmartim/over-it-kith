
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const out='/workspace/over-it-kith/screenshots';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args:['--disable-blink-features=AutomationControlled'] });
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
async function dismiss(page){
  for (const sel of ['button:has-text("Accept")','button:has-text("Continue")','button:has-text("Stay")','button[aria-label*="lose" i]','[class*="close" i]','button:has-text("No thanks")']) {
    try { const el = page.locator(sel).first(); if (await el.isVisible({timeout:500})) { await el.click({timeout:1000}); await page.waitForTimeout(500);} } catch {}
  }
  await page.keyboard.press('Escape').catch(()=>{});
}
const ctx = await browser.newContext({ viewport:{width:1440,height:900}, userAgent:UA, locale:'en-US' });
const page = await ctx.newPage();
const resp = await page.goto('https://kith.com/', { waitUntil:'domcontentloaded', timeout:60000 });
console.log('status', resp?.status(), await page.title());
await page.waitForTimeout(6000);
await dismiss(page); await page.waitForTimeout(1500); await dismiss(page);
await page.screenshot({ path: out+'/ref-kith-hero.png' });
await page.evaluate(()=>window.scrollTo(0,1100)); await page.waitForTimeout(2500); await dismiss(page);
await page.screenshot({ path: out+'/ref-kith-mid.png' });
await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,150));}});
await page.waitForTimeout(2000);
await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await page.waitForTimeout(2000);
await page.screenshot({ path: out+'/ref-kith-footer.png' });
await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(1000);
await page.screenshot({ path: out+'/ref-kith-full.png', fullPage:true });
fs.writeFileSync('/tmp/kith-home.html', await page.content());
const m = await browser.newContext({ viewport:{width:390,height:844}, isMobile:true, hasTouch:true, deviceScaleFactor:2, userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
const mp = await m.newPage();
await mp.goto('https://kith.com/', { waitUntil:'domcontentloaded', timeout:60000 });
await mp.waitForTimeout(6000); await dismiss(mp); await mp.waitForTimeout(1000); await dismiss(mp);
await mp.screenshot({ path: out+'/ref-kith-mobile.png' });
await browser.close();

