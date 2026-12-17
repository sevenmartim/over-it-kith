
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs';
import fs from 'node:fs';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args:['--disable-blink-features=AutomationControlled'] });
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const out={};
for (const vp of [{w:1440,h:900,n:'desktop'},{w:390,h:844,n:'mobile'}]) {
const ctx = await browser.newContext({ viewport:{width:vp.w,height:vp.h}, userAgent:UA });
const page = await ctx.newPage();
await page.goto('https://kith.com/', { waitUntil:'domcontentloaded', timeout:60000 });
await page.waitForTimeout(6000); await page.keyboard.press('Escape');
await page.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,100));} window.scrollTo(0,0);});
await page.waitForTimeout(1500);
out[vp.n] = await page.evaluate(() => {
  const P=['font-family','font-size','font-weight','line-height','letter-spacing','text-transform','color','background-color','padding','margin','border','border-radius','height','width','text-align','gap','grid-template-columns','aspect-ratio','max-width','position'];
  const st = (el) => { if(!el) return null; const c=getComputedStyle(el); const r=el.getBoundingClientRect(); const o={tag:el.tagName.toLowerCase(), cls:(el.className&&el.className.baseVal===undefined?el.className:'').toString().slice(0,120), text:(el.innerText||'').trim().slice(0,60), rect:{x:Math.round(r.x),y:Math.round(r.y+scrollY),w:Math.round(r.width),h:Math.round(r.height)}}; for(const p of P){o[p]=c.getPropertyValue(p);} return o; };
  const q=(s)=>document.querySelector(s); const qa=(s)=>[...document.querySelectorAll(s)];
  const header = q('header') ;
  const res = {};
  res.header = st(header);
  res.headerChildren = header ? [...header.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().height>30 && e.getBoundingClientRect().width>1000).slice(0,4).map(st):[];
  res.navLinks = qa('header a, header button').filter(a=>/^(MENS|WOMENS|KIDS|HOME|GIFTING|DISCOVER)$/i.test((a.innerText||'').trim())).slice(0,3).map(st);
  res.logo = st(qa('header a').find(a=>/logo|home/i.test(a.className+a.getAttribute('aria-label')+a.innerHTML.slice(0,300))) || q('header svg'));
  res.logoInner = st(q('header a[href="/"] svg, header a[href="/"] img'));
  res.icons = qa('header svg').slice(0,6).map(st).map(s=>({rect:s.rect}));
  // hero titles: find elements with text Kithmas
  const all = qa('h1,h2,h3,p,div,span,a');
  const heroT = all.find(e=>e.children.length===0 && /^Kithmas 2026$/.test((e.innerText||'').trim()));
  res.heroTitle = st(heroT);
  let hero = heroT; for(let i=0;i<12 && hero;i++){ if(hero.getBoundingClientRect().width>=innerWidth-2 && hero.getBoundingClientRect().height>300) break; hero=hero.parentElement; }
  res.heroSection = st(hero);
  res.heroSub = st(heroT && heroT.parentElement && [...heroT.parentElement.parentElement.querySelectorAll('p,div')].find(e=>e.children.length===0 && /Introducing/.test(e.innerText)));
  res.heroCTA = st(all.find(e=>/^SHOP NOW$/i.test((e.innerText||'').trim()) && (e.tagName==='A'||e.tagName==='BUTTON')));
  res.heroCTAs = all.filter(e=>/^(SHOP NOW|A CLOSER LOOK|SHOP ALL)$/i.test((e.innerText||'').trim()) && (e.tagName==='A'||e.tagName==='BUTTON')).slice(0,4).map(st);
  // overlays/scrims
  res.scrims = hero ? [...hero.querySelectorAll('*')].map(e=>({e, bg:getComputedStyle(e).backgroundImage})).filter(x=>x.bg.includes('gradient')).slice(0,3).map(x=>({cls:String(x.e.className).slice(0,80), bg:x.bg})) : [];
  // product cards
  const priceEl = all.find(e=>e.children.length===0 && /€[\d.,]+ EUR/.test((e.innerText||'').trim()));
  res.price = st(priceEl);
  let card = priceEl; for(let i=0;i<8 && card;i++){ if(card.querySelector('img') && card.getBoundingClientRect().height>200) break; card=card.parentElement; }
  res.card = st(card);
  res.cardImgWrap = st(card && card.querySelector('img') && card.querySelector('img').parentElement);
  res.cardImg = st(card && card.querySelector('img'));
  res.cardTitle = st(card && [...card.querySelectorAll('*')].find(e=>e.children.length===0 && (e.innerText||'').trim().length>12 && !/€/.test(e.innerText)));
  res.cardBadge = st(card && [...card.querySelectorAll('*')].find(e=>e.children.length===0 && /^[A-Z ]{3,12}$/.test((e.innerText||'').trim())));
  res.cardSiblingGap = card && card.nextElementSibling ? Math.round(card.nextElementSibling.getBoundingClientRect().x - card.getBoundingClientRect().right) : null;
  res.carouselParent = st(card && card.parentElement && card.parentElement.parentElement);
  // footer
  const footer = q('footer'); res.footer = st(footer);
  res.footerHeadings = footer ? [...footer.querySelectorAll('*')].filter(e=>e.children.length===0 && /^(JOIN OUR LIST|LEARN|POLICIES|FOLLOW US)$/i.test((e.innerText||'').trim())).slice(0,2).map(st):[];
  res.footerLinks = footer ? [...footer.querySelectorAll('a')].filter(a=>/^(About|FAQs|Instagram)$/i.test(a.innerText.trim())).slice(0,2).map(st):[];
  res.footerInput = st(footer && footer.querySelector('input[type=email], input'));
  res.footerSubmit = st(footer && [...footer.querySelectorAll('button, input[type=submit]')].find(b=>/submit/i.test(b.innerText||b.value)));
  res.copyright = st(footer && [...footer.querySelectorAll('*')].find(e=>e.children.length===0 && /©/.test(e.innerText||'')));
  res.body = st(document.body);
  res.announcement = qa('[class*="announcement" i]').slice(0,2).map(st);
  res.docHeight = document.body.scrollHeight;
  // section sequence: large blocks in main
  const main = q('main') || document.body;
  res.sections = [...main.children].map(e=>{const r=e.getBoundingClientRect(); return {tag:e.tagName, cls:String(e.className).slice(0,70), y:Math.round(r.y+scrollY), h:Math.round(r.height), bg:getComputedStyle(e).backgroundColor, text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,80)};}).filter(s=>s.h>0);
  res.fonts = [...new Set(qa('*').slice(0,3000).map(e=>getComputedStyle(e).fontFamily))].slice(0,12);
  return res;
});
await ctx.close();
}
fs.writeFileSync('/workspace/over-it-kith/docs/kith-live-computed.json', JSON.stringify(out,null,1));
await browser.close();

