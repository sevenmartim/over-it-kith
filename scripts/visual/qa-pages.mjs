
import { chromium } from '/var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core/index.mjs';
const base='http://localhost:4197/over-it-kith';
const b = await chromium.launch({ executablePath:'/usr/bin/google-chrome', headless:true });
const routes=['/','/collections/mens','/collections/womens','/collections/new','/lookbook','/journal','/releases','/stores','/account','/pages/faq'];
const out=[];
for (const vp of [[1440,900],[390,844]]) {
 const ctx=await b.newContext({viewport:{width:vp[0],height:vp[1]}}); const p=await ctx.newPage(); const errs=[]; const bad=[];
 p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,120))}); p.on('pageerror',e=>errs.push(e.message)); p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url())});
 await p.goto(base+'/collections/all',{waitUntil:'networkidle'}); const prod=await p.$$eval('a[href*="/products/"]',a=>a.map(x=>x.getAttribute('href')).slice(0,2));
 for (const r of [...routes, ...prod.map(h=>h.replace('/over-it-kith',''))]) { await p.goto(base+r,{waitUntil:'networkidle'}); await p.evaluate(async()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,80))}}); await p.waitForTimeout(1200);
  const res=await p.evaluate(()=>({n:document.images.length,broken:[...document.images].filter(i=>!(i.complete&&i.naturalWidth>0)).map(i=>i.src),ov:document.documentElement.scrollWidth>innerWidth})); out.push([vp[0],r,res.n,res.broken.length,res.ov, res.broken.slice(0,2).join(' ')].join(' | ')); }
 out.push('errors '+vp[0]+': '+JSON.stringify(errs.slice(0,5))+' bad: '+JSON.stringify(bad.slice(0,5)));
 await ctx.close();
}
await b.close(); console.log(out.join('\n'));