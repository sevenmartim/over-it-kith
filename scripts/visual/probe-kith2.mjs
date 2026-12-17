
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args:['--disable-blink-features=AutomationControlled'] });
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const ctx = await browser.newContext({ viewport:{width:1440,height:900}, userAgent:UA });
const page = await ctx.newPage();
await page.goto('https://kith.com/', { waitUntil:'domcontentloaded', timeout:60000 });
await page.waitForTimeout(6000); await page.keyboard.press('Escape');
await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,100));} window.scrollTo(0,0);});
await page.waitForTimeout(1500);
const res = await page.evaluate(() => {
  const P=['font-family','font-size','font-weight','line-height','letter-spacing','text-transform','color','background-color','background-image','padding','border','height','width','text-align','gap','aspect-ratio','max-width','position','object-fit'];
  const st = (el) => { if(!el) return null; const c=getComputedStyle(el); const r=el.getBoundingClientRect(); const o={tag:el.tagName.toLowerCase(), cls:String(el.className).slice(0,100), text:(el.innerText||'').trim().replace(/\s+/g,' ').slice(0,60), rect:{x:Math.round(r.x),y:Math.round(r.y+scrollY),w:Math.round(r.width),h:Math.round(r.height)}}; for(const p of P){const v=c.getPropertyValue(p); if(v&&v!=='none'&&v!=='normal'&&v!=='auto'&&v!=='0px'&&v!=='rgba(0, 0, 0, 0)') o[p]=v;} return o; };
  const vis = e => { const r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'; };
  const leaves = [...document.querySelectorAll('body *')].filter(e=>vis(e));
  const byText = (re, leaf=true) => leaves.filter(e=>(!leaf||[...e.children].every(c=>!(c.innerText||'').trim())) && re.test((e.innerText||'').trim()));
  const chain = (el,n=6) => { const a=[]; let e=el; for(let i=0;i<n&&e;i++){a.push(st(e)); e=e.parentElement;} return a; };
  const out={};
  const mens = byText(/^MENS$/i)[0]; out.navLink = st(mens); out.navChain = chain(mens,8).map(s=>({tag:s.tag,cls:s.cls,rect:s.rect,bg:s['background-color'],pad:s.padding,pos:s.position}));
  const logoEl = document.elementFromPoint(720,31); out.logoChain = chain(logoEl,4);
  out.iconAt = chain(document.elementFromPoint(1405,31),3).map(s=>({tag:s.tag,rect:s.rect}));
  const ht = byText(/^Kithmas 2026$/)[0]; out.heroTitle = st(ht);
  out.heroChain = chain(ht,10).map(s=>({tag:s.tag,cls:s.cls,rect:s.rect,bg:s['background-image']||s['background-color'],pad:s.padding}));
  out.heroSub = st(byText(/^Introducing holiday/)[0]);
  out.heroCTAs = byText(/^(SHOP NOW|A CLOSER LOOK)$/i,false).filter(e=>e.tagName==='A').slice(0,2).map(st);
  out.dots = chain(document.elementFromPoint(675,687),2);
  out.arrows = st(document.elementFromPoint(22,358));
  const heroImg = leaves.filter(e=>e.tagName==='IMG'&&e.getBoundingClientRect().width>1300)[0]; out.heroImg = st(heroImg);
  const prices = byText(/€[\d.,]+ EUR/).filter(e=>e.getBoundingClientRect().width<400);
  out.price = st(prices[0]);
  const card = (()=>{let e=prices[0]; for(let i=0;i<10&&e;i++){ if(e.querySelector('img')&&e.getBoundingClientRect().height>250) return e; e=e.parentElement;} })();
  out.card = st(card);
  out.cardDesc = card ? [...card.querySelectorAll('*')].filter(vis).map(st).map(s=>({tag:s.tag,cls:s.cls,text:s.text,rect:s.rect,ff:s['font-family'],fs:s['font-size'],fw:s['font-weight'],lh:s['line-height'],ls:s['letter-spacing'],tt:s['text-transform'],color:s.color,bg:s['background-color'],border:s.border,pad:s.padding,ar:s['aspect-ratio']})).slice(0,25) : null;
  out.cardNext = card && card.nextElementSibling ? st(card.nextElementSibling).rect : null;
  out.cardParent = chain(card&&card.parentElement,4).map(s=>({tag:s.tag,cls:s.cls,rect:s.rect,pad:s.padding,gap:s.gap}));
  out.shopAll = byText(/^SHOP ALL$/i,false).filter(e=>e.tagName==='A').slice(0,1).map(st);
  // all big image blocks on page (sections)
  out.blocks = leaves.filter(e=>(e.tagName==='IMG'||e.tagName==='VIDEO')&&e.getBoundingClientRect().width>600).map(e=>{const r=e.getBoundingClientRect();return {tag:e.tagName,y:Math.round(r.y+scrollY),w:Math.round(r.width),h:Math.round(r.height),x:Math.round(r.x)}});
  out.carousels = prices.map(p=>Math.round(p.getBoundingClientRect().y+scrollY)).filter((v,i,a)=>a.indexOf(v)===i);
  const serif = leaves.filter(e=>/Georgia|serif/.test(getComputedStyle(e).fontFamily)&&!/sans-serif/.test(getComputedStyle(e).fontFamily)&&(e.innerText||'').trim()).slice(0,6).map(st);
  out.serifEls = serif;
  out.docH = document.body.scrollHeight;
  return out;
});
fs.writeFileSync('/workspace/over-it-kith/docs/kith-live-computed-desktop.json', JSON.stringify(res,null,1));
// mobile
const m = await browser.newContext({ viewport:{width:390,height:844}, isMobile:true, hasTouch:true, userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
const mp = await m.newPage(); await mp.goto('https://kith.com/', { waitUntil:'domcontentloaded', timeout:60000 }); await mp.waitForTimeout(6000);
const mr = await mp.evaluate(()=>{ const vis=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0}; const L=[...document.querySelectorAll('body *')].filter(vis); const f=re=>L.find(e=>[...e.children].every(c=>!(c.innerText||'').trim())&&re.test((e.innerText||'').trim())); const s=e=>{if(!e)return null;const c=getComputedStyle(e),r=e.getBoundingClientRect();return {text:(e.innerText||'').slice(0,40),rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)],ff:c.fontFamily,fs:c.fontSize,lh:c.lineHeight,ls:c.letterSpacing,fw:c.fontWeight,ta:c.textAlign,pad:c.padding,border:c.border}};
 return {title:s(f(/^Kithmas 2026$/)), sub:s(f(/^Introducing/)), cta:s(L.find(e=>e.tagName==='A'&&/^SHOP NOW$/i.test(e.innerText.trim()))), logo:s(document.elementFromPoint(195,35)), heroImg:s(L.find(e=>e.tagName==='IMG'&&e.getBoundingClientRect().width>=380)), price:s(f(/€[\d.,]+ EUR/))}; });
fs.writeFileSync('/workspace/over-it-kith/docs/kith-live-computed-mobile.json', JSON.stringify(mr,null,1));
await browser.close();

