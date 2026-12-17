
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args:['--disable-blink-features=AutomationControlled'] });
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const ctx = await browser.newContext({ viewport:{width:1440,height:900}, userAgent:UA });
const page = await ctx.newPage();
await page.goto('https://www.nowness.com/', { waitUntil:'domcontentloaded', timeout:60000 });
await page.waitForTimeout(6000);
const P=['font-family','font-size','font-weight','line-height','letter-spacing','text-transform','color','background-color','padding','margin','height','width','border','border-radius','gap','grid-template-columns','display'];
const res = await page.evaluate((P)=>{
 const st=(el)=>{ if(!el) return null; const c=getComputedStyle(el); const r=el.getBoundingClientRect(); const o={tag:el.tagName.toLowerCase(),cls:String(el.className?.baseVal ?? el.className).slice(0,60),text:(el.innerText||'').trim().replace(/\s+/g,' ').slice(0,50),rect:[Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)]}; for(const p of P){o[p]=c.getPropertyValue(p);} return o;};
 const byText=(t)=>[...document.querySelectorAll('body *')].filter(e=>e.children.length===0 && (e.innerText||'').trim()===t)[0];
 const out={};
 out.hrefs=[...new Set([...document.querySelectorAll('a')].map(a=>a.getAttribute('href')))].slice(0,120);
 for (const t of ['Nowness Picks: The History of Concrete','Watch','LATEST FILMS','1:42','14 December 2026','In Motion: Desk Distractions','Series','THE ART OF DISCOMFORT','SUBSCRIBE TO THE NOWNESS NEWSLETTER','About Us','Subscribe','In Motion: Kere Ayan']) { const e=byText(t); out[t]=st(e); out[t+' >parent']=st(e?.parentElement); }
 const top=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect(); return r.top<=1 && r.height>50 && r.height<120 && r.width>1300;}); out.masthead=top.slice(0,3).map(st);
 out.logo=st(document.querySelector('a[href="/"] img, a[href="/"] svg, a[href="/"]'));
 out.sectionsH2=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,[class*=title i]')].map(e=>e.tagName+':'+(e.innerText||'').trim().slice(0,40)).slice(0,60);
 return out;},P);
fs.writeFileSync('/workspace/over-it-kith-wt/nowness/docs/nowness-live-computed-detail.json', JSON.stringify(res,null,1));
const story = res.hrefs.find(h=>h && /\/story\//.test(h)) || res.hrefs.find(h=>h && /^\/[a-z-]+\/[a-z0-9-]+/.test(h) && !/series\/?$|topics\/?$|picks\/?$/.test(h));
console.log('story', story);
if (story) { const u = story.startsWith('http')?story:'https://www.nowness.com'+story; await page.goto(u,{waitUntil:'domcontentloaded',timeout:60000}); await page.waitForTimeout(7000);
 await page.screenshot({path:'/workspace/over-it-kith-wt/nowness/screenshots/ref-nowness-film.png'});
 await page.evaluate(()=>window.scrollTo(0,800)); await page.waitForTimeout(1500);
 await page.screenshot({path:'/workspace/over-it-kith-wt/nowness/screenshots/ref-nowness-film-2.png'});
 const t = await page.evaluate(()=>document.body.innerText.slice(0,2500)); fs.writeFileSync('/workspace/over-it-kith-wt/nowness/docs/nowness-film-text.txt', u+'\n'+t);
}
await page.goto('https://www.nowness.com/',{waitUntil:'domcontentloaded'}); await page.waitForTimeout(4000);
try { await page.locator('header button, [class*=burger i], [class*=menu i]').first().click({timeout:2000}); await page.waitForTimeout(1200); await page.screenshot({path:'/workspace/over-it-kith-wt/nowness/screenshots/ref-nowness-menu.png'}); } catch(e){console.log('menu',e.message)}
await browser.close();
