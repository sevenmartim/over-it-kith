
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const out='/workspace/over-it-kith-wt/nowness/screenshots'; fs.mkdirSync(out,{recursive:true});
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args:['--disable-blink-features=AutomationControlled'] });
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
async function dismiss(page){
  for (const sel of ['#onetrust-accept-btn-handler','button:has-text("Accept All")','button:has-text("Accept")','button:has-text("Agree")','button:has-text("OK")','button[aria-label*="lose" i]','button:has-text("No thanks")']) {
    try { const el = page.locator(sel).first(); if (await el.isVisible({timeout:400})) { await el.click({timeout:1000}); await page.waitForTimeout(500);} } catch {}
  }
  await page.keyboard.press('Escape').catch(()=>{});
}
const P=['font-family','font-size','font-weight','line-height','letter-spacing','text-transform','color','background-color','padding','height','gap','grid-template-columns','aspect-ratio','position'];
const probe = () => page => page.evaluate((P) => {
  const st = (el) => { if(!el) return null; const c=getComputedStyle(el); const r=el.getBoundingClientRect(); const o={tag:el.tagName.toLowerCase(), cls:String(el.className?.baseVal ?? el.className).slice(0,80), text:(el.innerText||'').trim().replace(/\s+/g,' ').slice(0,80), rect:[Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)]}; for(const p of P){const v=c.getPropertyValue(p); if(v && v!=='normal' && v!=='none' && v!=='auto' && v!=='0px') o[p]=v;} return o; };
  const qa=(s)=>[...document.querySelectorAll(s)];
  const res={title:document.title, bodyStyle:st(document.body), url:location.href};
  res.header=st(document.querySelector('header')||document.querySelector('nav'));
  res.navLinks=qa('header a, header button, nav a').slice(0,30).map(st);
  res.headings=qa('h1,h2,h3').slice(0,30).map(st);
  res.sections=qa('main > *, main section, section').slice(0,30).map(st);
  res.imgs=qa('img').slice(0,30).map(i=>{const r=i.getBoundingClientRect();return {src:i.currentSrc.slice(0,120), w:Math.round(r.width), h:Math.round(r.height), y:Math.round(r.y+scrollY), alt:i.alt}});
  res.footer=st(document.querySelector('footer'));
  res.footerLinks=qa('footer a').slice(0,40).map(a=>a.innerText.trim()).filter(Boolean);
  res.fonts=[...new Set(qa('*').slice(0,3000).map(e=>getComputedStyle(e).fontFamily))].slice(0,10);
  res.textSample=document.body.innerText.slice(0,4000);
  res.filmLinks=[...new Set(qa('a').map(a=>a.href).filter(h=>/nowness\.com\/(story|series|topic|picks|playlists?|watch)/.test(h)))].slice(0,40);
  res.scrollH=document.body.scrollHeight;
  return res;
}, P);
const spec={};
const ctx = await browser.newContext({ viewport:{width:1440,height:900}, userAgent:UA, locale:'en-US' });
const page = await ctx.newPage();
const resp = await page.goto('https://www.nowness.com/', { waitUntil:'domcontentloaded', timeout:60000 });
console.log('status', resp?.status(), await page.title());
await page.waitForTimeout(7000); await dismiss(page); await page.waitForTimeout(1500); await dismiss(page);
await page.screenshot({ path: out+'/ref-nowness-hero.png' });
await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,200));}});
await page.waitForTimeout(1500);
spec.desktop = await probe()(page);
const h = spec.desktop.scrollH;
await page.evaluate((h)=>window.scrollTo(0,Math.round(h*0.4)),h); await page.waitForTimeout(2000);
await page.screenshot({ path: out+'/ref-nowness-mid.png' });
await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight)); await page.waitForTimeout(2500);
await page.screenshot({ path: out+'/ref-nowness-footer.png' });
await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(800);
await page.screenshot({ path: out+'/ref-nowness-full.png', fullPage:true });
const film = spec.desktop.filmLinks.find(l=>/story/.test(l)) || spec.desktop.filmLinks[0];
if (film) { try {
  await page.goto(film,{waitUntil:'domcontentloaded',timeout:60000}); await page.waitForTimeout(6000); await dismiss(page);
  await page.screenshot({ path: out+'/ref-nowness-film.png' });
  await page.evaluate(()=>window.scrollTo(0,900)); await page.waitForTimeout(1500);
  await page.screenshot({ path: out+'/ref-nowness-film-2.png' });
  spec.film = await probe()(page);
 } catch(e){ console.log('film err', e.message); } }
const m = await browser.newContext({ viewport:{width:390,height:844}, isMobile:true, hasTouch:true, deviceScaleFactor:2, userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
const mp = await m.newPage();
await mp.goto('https://www.nowness.com/',{waitUntil:'domcontentloaded',timeout:60000}); await mp.waitForTimeout(6000); await dismiss(mp); await mp.waitForTimeout(1000);
await mp.screenshot({ path: out+'/ref-nowness-mobile.png' });
spec.mobile = await probe()(mp);
fs.mkdirSync('/workspace/over-it-kith-wt/nowness/docs',{recursive:true});
fs.writeFileSync('/workspace/over-it-kith-wt/nowness/docs/nowness-live-computed.json', JSON.stringify(spec,null,1));
console.log('film', film, 'scrollH', h);
await browser.close();
