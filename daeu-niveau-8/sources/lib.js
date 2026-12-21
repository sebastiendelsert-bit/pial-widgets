/* ---------- outils ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const nz=(a,b)=>{let v;do v=R(a,b);while(v===0);return v};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a};
const rnd=(x,d=2)=>{const p=Math.pow(10,d);return Math.round((x+Number.EPSILON)*p)/p};
/* nombre écrit à la française */
function fx(x,d=2){x=rnd(x,d);let s=Math.abs(x).toString();if(s.indexOf('e')>=0)s=Math.abs(x).toFixed(d).replace(/\.?0+$/,'');
  let[e,f]=s.split('.');if(e.length>4)e=e.replace(/\B(?=(\d{3})+(?!\d))/g,' ');
  if(f&&f.length>3)f=f.replace(/(\d{3})(?=\d)/g,'$1 ');
  return(x<0?'-':'')+e+(f?','+f:'')}
const P=(x,d)=>x<0?'('+fx(x,d)+')':fx(x,d);           /* négatif entre parenthèses */
const S=x=>'('+(x<0?'-':'+')+fx(Math.abs(x))+')';       /* (+3) ou (-3) */
const sg=(x,d)=>(x<0?'- ':'+ ')+fx(Math.abs(x),d);      /* + 3 ou - 3 */
const fr=(a,b)=>'{'+a+'|'+b+'}';
const frs=(a,b)=>{const g=gcd(a,b)||1;a/=g;b/=g;if(b<0){a=-a;b=-b}return b===1?fx(a):(a<0?'-':'')+fr(Math.abs(a),b)}; /* fraction simplifiée */
/* terme littéral : 3x, -x, x */
const tx=(k,v='x')=>k===1?v:k===-1?'-'+v:fx(k)+v;
const stx=(k,v='x')=>(k<0?'- ':'+ ')+(Math.abs(k)===1&&v?v:fx(Math.abs(k))+v);
const E=(w,ok,txt,d)=>['J\'ai trouvé $'+(typeof w==='number'?fx(w,d):w)+'$',txt,w!==ok];

/* ---------- écriture mathématique ---------- */
function M(s){
  s=s.replace(/<=/g,'≤').replace(/>=/g,'≥').replace(/!=/g,'≠').replace(/~=/g,'≈').replace(/</g,'&lt;').replace(/>/g,'&gt;')
     .replace(/\*/g,'×').replace(/::/g,'\u2236').replace(/:/g,'÷').replace(/\u2236/g,':').replace(/-/g,'−').replace(/\bpi\b/g,'π');
  s=s.replace(/(^|[^a-zA-Zéèàûç&])(?!(?:de|la|le|du|et|ou|un|en|cm|km|dm|mm|si|à)(?![a-z]))([a-z]{1,2})(?![a-zA-Zéèàûç;'’])/g,'$1<i>$2</i>');
  s=s.replace(/\^\{([^{}]*)\}/g,'<sup>$1</sup>').replace(/\^(−?\d+|<i>.<\/i>)/g,'<sup>$1</sup>');
  let p;do{p=s;
    s=s.replace(/√\{([^{}]*)\}/g,'<span class="rc">√<span>$1</span></span>');
    s=s.replace(/\{([^{}|]*)\|([^{}|]*)\}/g,'<span class="fr"><span>$1</span><span>$2</span></span>');
  }while(s!==p);
  return s.replace(/⦅/g,'<span class="ent">').replace(/⦃/g,'<span class="ent eb">').replace(/⦇/g,'<span class="ent ev">').replace(/⟪/g,'<span class="bl">').replace(/⦆|⟫|⦄|⦈/g,'</span>').replace(/⟮/g,'<span class="rg">(</span>').replace(/⟯/g,'<span class="rg">)</span>').replace(/⟦/g,'<b class="v">').replace(/⟧/g,'</b>').replace(/\[\[(.+?)\]\]/g,'<u class="g">$1</u>');
}
const T=s=>String(s).replace(/\$(.+?)\$/g,(m,a)=>'<span class="m">'+M(a)+'</span>');
/* calcul en colonne : un seul = par ligne, dernier résultat en rouge */
/* le nombre qui vient d'être calculé (souligné en vert à la ligne précédente) est écrit en vert */
function vert(l){const out=l.slice();for(let i=0;i<l.length-2;i++){const a=l[i],m=a.match(/\[\[.+?\]\]/g);if(!m||m.length!==1)continue;const pre=a.slice(0,a.indexOf('[[')),suf=a.slice(a.indexOf(']]')+2),nx=l[i+1],st=nx.replace(/\[\[|\]\]/g,'');if(st.length<pre.length+suf.length+1||!st.startsWith(pre)||!st.endsWith(suf))continue;const p=pre.length,q=st.length-suf.length;let r='',k=0,j=0,op=false;while(j<=nx.length){if(k===q&&op){r+='⟧';op=false}if(j===nx.length)break;if(nx.startsWith('[[',j)){r+='[[';j+=2;continue}if(nx.startsWith(']]',j)){r+=']]';j+=2;continue}if(k===p&&!op){r+='⟦';op=true}r+=nx[j];j++;k++}out[i+1]=r}return out}
function calc(n,l){l=vert(l);return '<table class="calc">'+l.map((x,i)=>'<tr'+(i===l.length-1?' class="fin"':'')+'><td>$'+n+'$</td><td>$=$</td><td>$'+x+'$</td></tr>').join('')+'</table>'}
/* suite de lignes (équations, égalités) */
function lg(l){return '<div class="lg">'+l.map((x,i)=>'<div'+(i===l.length-1?' class="fin"':'')+'>'+x+'</div>').join('')+'</div>'}
const cadre=(e,c)=>'<div class="cadre"><span class="et">'+e+'</span>'+c+'</div>';
const exs=c=>'<p><b>Exemples.</b> '+c+'</p>';
const tab=(rows,cls)=>'<div class="tw"><table class="tb '+(cls||'')+'">'+rows.map((r,i)=>'<tr>'+r.map((c,j)=>((i===0&&cls!=='nh')||(j===0&&cls==='h1')?'<th>'+c+'</th>':'<td>'+c+'</td>')).join('')+'</tr>').join('')+'</table></div>';

/* ---------- figures SVG ---------- */
const svg=(w,h,inner)=>'<svg class="fig" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" role="img">'+inner+'</svg>';
const ln=(x1,y1,x2,y2,c)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="'+(c||'tr')+'"/>';
const tt=(x,y,s,c)=>'<text x="'+x+'" y="'+y+'" class="'+(c||'')+'">'+s+'</text>';
/* un point se marque par une croix */
const cx=(x,y,l,dx=7,dy=-7,c)=>ln(x-4,y-4,x+4,y+4,'cr '+(c||''))+ln(x-4,y+4,x+4,y-4,'cr '+(c||''))+(l?tt(x+dx,y+dy,l,'pl '+(c||'')):'');
const poly=(pts,c)=>'<polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" class="'+(c||'pg')+'"/>';
/* quadrillage n colonnes, m lignes, pas u ; renvoie fonctions de placement */
function quad(n,m,u=26){const w=n*u+2,h=m*u+2;let g='';for(let i=0;i<=n;i++)g+=ln(1+i*u,1,1+i*u,h-1,'gr');for(let j=0;j<=m;j++)g+=ln(1,1+j*u,w-1,1+j*u,'gr');
  return{w,h,g,X:x=>1+x*u,Y:y=>h-1-y*u}}
/* triangle rectangle : noms des sommets (angle droit en premier), étiquettes des côtés */
function trirect(A,B,C,lAB,lAC,lBC){const a=[40,150],b=[230,150],c=[40,35];
  return svg(290,180,poly([a,b,c])+'<path d="M40,138 h12 v12" class="tr" fill="none"/>'+tt(24,166,A,'pl')+tt(236,166,B,'pl')+tt(26,30,C,'pl')
   +tt(135,170,lAB,'lb')+tt(34,96,lAC,'lb e')+tt(142,84,lBC,'lb'))}

/* erreurs proposées : sans doublon */
const errs=d=>{const s=new Set();return(d.err||[]).filter(e=>e[2]!==false&&!s.has(e[0])&&s.add(e[0]))};

/* ---------- compléments DAEU ---------- */
const eu=x=>{const v=rnd(x,2),s=fx(v,2),i=s.indexOf(',');return i<0?s:(s.length-i===2?s+'0':s)};   /* montant en euros */
const hmin=m=>{m=Math.round(m);const h=Math.floor(m/60),r=m%60;return h?(h+' h'+(r?' '+(r<10?'0':'')+r+' min':'')):r+' min'};
const pl=(n,mot)=>fx(n)+' '+mot+(Math.abs(n)>=2?'s':'');
/* repère : o={x:[min,max,pas],y:[min,max,pas],xl,yl,w,h} */
function repere(o){const W=o.w||440,H=o.h||300,L=50,B=40,Tp=28,Rr=18,fm=v=>fx(v).replace('-','−'),[x0,x1,xs]=o.x,[y0,y1,ys]=o.y;
  const X=x=>rnd(L+(x-x0)/(x1-x0)*(W-L-Rr),1),Y=y=>rnd(H-B-(y-y0)/(y1-y0)*(H-B-Tp),1);let g='';
  for(let x=x0;x<=x1+1e-9;x+=xs){g+=ln(X(x),Y(y0),X(x),Y(y1),'gr');if(!o.xn||Math.round((x-x0)/xs)%o.xn===0)g+=tt(X(x),Y(y0)+16,fm(x),'s')}
  for(let y=y0;y<=y1+1e-9;y+=ys){g+=ln(X(x0),Y(y),X(x1),Y(y),'gr');if(!o.yn||Math.round((y-y0)/ys)%o.yn===0)g+=tt(X(x0)-6,Y(y)+5,fm(y),'s e')}
  const ax=y0<0&&y1>0?0:y0,ay=x0<0&&x1>0?0:x0;
  g+=ln(X(x0),Y(ax),X(x1),Y(ax),'ax')+ln(X(ay),Y(y0),X(ay),Y(y1),'ax');
  if(o.xl)g+=tt(X(x1),Y(y0)+32,o.xl,'s e');if(o.yl)g+=tt(X(x0)-40,Y(y1)-14,o.yl,'s d');
  const R={X,Y,W,H,
    poly:(pts,c)=>'<polyline points="'+pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')+'" class="'+(c||'cb')+'"/>',
    pt:(x,y,l,c)=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="4" class="pt '+(c||'')+'"/>'+(l?tt(X(x)+7,Y(y)-7,l,'pl '+(c||'')):''),
    dr:(a,b,c)=>{let p=[[x0,a*x0+b],[x1,a*x1+b]].map(q=>{let[x,y]=q;if(a!==0&&y>y1){y=y1;x=(y-b)/a}if(a!==0&&y<y0){y=y0;x=(y-b)/a}return[x,y]});return R.poly(p,c)},
    fin:inner=>svg(W,H,g+(inner||''))};return R}
