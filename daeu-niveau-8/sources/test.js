const fs=require('fs');const files=fs.readdirSync('.').filter(f=>/^th[1-8]\.js$/.test(f)).sort();
const src=fs.readFileSync('lib.js','utf8')+'\nconst CH=[];\n'+files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+'\nmodule.exports={CH,T};';
const m={exports:{}};new Function('module',src)(m);const{CH,T}=m.exports;
const N=+process.argv[2]||300;let bad=0,nb=0;const seen={};
const BAN=/passer (de l'autre|dans|à droite|à gauche)|de l'autre côté|change de membre|(en|de|la|une) (sixième|cinquième)|classe de|collège|lycée|brevet/i,NIV=/\b(6e|5e|4e|3e|2de)\b/;
function rep(w,msg){const k=w+msg.split('::')[0];if(seen[k])return;seen[k]=1;bad++;console.log('!!',w,'=>',msg)}
function chk(raw,where){if(typeof raw!=='string'){rep(where,'non-string '+raw);return}
  const h=T(raw.replace(/<svg[\s\S]*?<\/svg>/g,''));const txt=h.replace(/<[^>]+>/g,' ');
  if(BAN.test(txt))rep(where,'formulation interdite :: '+txt.match(BAN)[0]);if(NIV.test(txt))rep(where,'niveau scolaire :: '+txt.match(NIV)[0]);
  for(const[re,n]of[[/undefined|NaN|Infinity|\[object/,'undef'],[/\$/,'dollar restant'],[/[{}|]/,'accolade restante'],[/[+−×÷] −\d/,'signe double'],[/(^|[^\d,])1<i>[a-z]<\/i>/,'1x'],[/\+ \+|− − |\+ −|− \+/,'++'],[/= ?=/,'=='],[/\d\.\d/,'point décimal'],[/,\d*0000\d|,\d*9999\d/,'arrondi']]){
    if(re.test(n==='1x'?h:txt))rep(where,n+' :: '+txt.slice(0,260))}}
for(const c of CH){chk(c.t,c.id+' t');chk(c.d,c.id+' d');c.p.forEach((p,i)=>{chk(p.t,c.id+' titre'+i);chk(p.h,c.id+' pastille'+i);nb++;const w=c.id+'.'+(i+1);
  for(let k=0;k<N;k++){let d;try{d=p.g()}catch(e){rep(w,'EXC '+e.message);break}
    chk(d.q,w+' q');chk(d.s,w+' s');for(const f of[d.fig,d.figs])if(f&&/undefined|NaN/.test(f))rep(w,'fig')}})}
console.log(CH.length,'thèmes,',nb,'séquences,',bad,'anomalies');
if(process.argv[3]){const[id,i]=process.argv[3].split('.');const p=CH.find(c=>c.id===id).p[i-1];for(let k=0;k<(+process.argv[4]||3);k++){const d=p.g();console.log((d.q+'\n--> '+d.s).replace(/<[^>]+>/g,' ').replace(/\u202f/g,' '),'\n')}}
