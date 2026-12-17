
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args:['--disable-blink-features=AutomationControlled'] });
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const ctx = await browser.newContext({ viewport:{width:1440,height:900}, userAgent:UA });
const page = await ctx.newPage();
async function dis(){ try{ await page.locator('text=Continue without agreeing').first().click({timeout:3000}); await page.waitForTimeout(800);}catch{} }
const u='https://www.nowness.com/films/the-history-of-concrete-john-wilson/';
await page.goto(u,{waitUntil:'domcontentloaded',timeout:60000}); await page.waitForTimeout(6000); await dis();
await page.screenshot({path:'/workspace/over-it-kith-wt/nowness/screenshots/ref-nowness-film.png'});
await page.evaluate(()=>window.scrollTo(0,850)); await page.waitForTimeout(1500);
await page.screenshot({path:'/workspace/over-it-kith-wt/nowness/screenshots/ref-nowness-film-2.png'});
const t = await page.evaluate(()=>{const P=['font-size','font-weight','color','background-color','line-height']; const pick=[...document.querySelectorAll('h1,h2,p,iframe,video')].slice(0,25).map(e=>{const c=getComputedStyle(e);const r=e.getBoundingClientRect();return e.tagName+'.'+String(e.className).slice(0,40)+' ['+[r.x,r.y+scrollY,r.width,r.height].map(Math.round)+'] '+P.map(p=>c.getPropertyValue(p)).join(' ')+' :: '+(e.innerText||'').trim().slice(0,60)}); return document.body.innerText.slice(0,3000)+'\n----\n'+pick.join('\n');});
fs.writeFileSync('/workspace/over-it-kith-wt/nowness/docs/nowness-film-text.txt', u+'\n'+t);
await page.goto('https://www.nowness.com/',{waitUntil:'domcontentloaded'}); await page.waitForTimeout(4000); await dis();
try { await page.locator('.global-nav [class*=burger i], .global-nav [class*=hamburger i], .global-nav [class*=menu i]').first().click({timeout:3000}); await page.waitForTimeout(1200); await page.screenshot({path:'/workspace/over-it-kith-wt/nowness/screenshots/ref-nowness-menu.png'}); } catch(e){console.log('menu',e.message.slice(0,200))}
await browser.close();
