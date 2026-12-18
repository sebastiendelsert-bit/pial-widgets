const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch();const errs=[];
const pg=await b.newPage({viewport:{width:1000,height:900}});pg.on('pageerror',e=>errs.push('PAGEERR '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push('CONSOLE '+m.text())});
const url='file:///home/user/daeu8/maths-daeu-niveau-8.html';
await pg.goto(url);await pg.screenshot({path:'../shots/home.png',fullPage:true});
const seqs=await pg.evaluate(()=>CH.flatMap(c=>c.p.map((p,i)=>c.id+'/'+(i+1))));
const want=(process.argv[2]||'').split(',').filter(Boolean);
const m=await b.newPage({viewport:{width:380,height:800}});
for(const s of seqs){await pg.goto(url+'#'+s);await pg.waitForTimeout(20);await pg.click('#bc');
  if(await pg.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth))errs.push('OVERFLOW '+s);
  if(await pg.evaluate(()=>[...document.querySelectorAll('.tw')].some(w=>w.scrollWidth>w.clientWidth+2)))errs.push('TABLE-LARGE '+s);
  if(want.includes(s))await pg.screenshot({path:'../shots/'+s.replace('/','-')+'.png',fullPage:true});
  await m.goto(url+'#'+s);await m.click('#bc');if(await m.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1))errs.push('OVERFLOW-MOBILE '+s);
  if(want.includes('m:'+s))await m.screenshot({path:'../shots/m-'+s.replace('/','-')+'.png',fullPage:true})}
await pg.click('#br2');await pg.goto(url);
console.log(seqs.length,'séquences ;',errs.join('\n')||'aucune erreur navigateur');await b.close()})();
