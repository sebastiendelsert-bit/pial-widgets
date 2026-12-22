/* Thème 7, suite : préparer un graphique (remarque de relecture du 22/12/2026) */
/* un graphique tracé d'après un tableau ; e = erreurs volontaires :
   titre, axes (aucun nom), unite (noms sans unité), fleches, gradx, grady (graduations non chiffrées), irreg (graduations irrégulières), echelle (échelle inadaptée) */
const GJEUX=[
 {l1:'Temps',u1:'min',l2:'Hauteur d\'eau',u2:'cm',ti:'Hauteur d\'eau dans une cuve',ph:'la hauteur d\'eau dans une cuve'},
 {l1:'Heure',u1:'h',l2:'Température',u2:'°C',ti:'Température d\'un local',ph:'la température relevée dans un local'},
 {l1:'Durée',u1:'s',l2:'Distance',u2:'m',ti:'Distance parcourue par un cycliste',ph:'la distance parcourue par un cycliste'},
 {l1:'Masse',u1:'kg',l2:'Prix',u2:'€',ti:'Prix d\'un colis selon sa masse',ph:'le prix d\'envoi d\'un colis selon sa masse'}];
function gfx(o){const e=o.e||{},W=o.w||330,H=o.h||236,L=44,B=40,T=38,Rr=26,xs=o.xs,ys=o.ys,J=o.j,pas=o.pas;
  const mx=Math.max(...ys),haut=Math.ceil(mx/pas)*pas;let YL=[];
  if(e.echelle)for(let k=0;k<=5;k++)YL.push(k*pas*10);
  else if(e.irreg){YL=[0,pas];while(YL[YL.length-1]<mx)YL.push(YL[YL.length-1]*2)}
  else for(let v=0;v<=haut+1e-9;v+=pas)YL.push(v);
  const n=YL.length-1,x0=xs[0],x1=xs[xs.length-1],X=x=>rnd(L+(x-x0)/(x1-x0)*(W-L-Rr),1),
   Y=v=>{let i=0;while(i<n-1&&v>YL[i+1])i++;const p=i+(v-YL[i])/(YL[i+1]-YL[i]);return rnd(H-B-p/n*(H-B-T),1)},yb=H-B,yt=T;
  let g='';xs.forEach(x=>{g+=ln(X(x),yb,X(x),yt,'gr');if(!e.gradx)g+=tt(X(x),yb+15,fx(x),'s')});
  YL.forEach((v,i)=>{const y=rnd(yb-i/n*(yb-yt),1);g+=ln(L,y,W-Rr,y,'gr');if(!e.grady)g+=tt(L-6,y+4,fx(v),'s e')});
  g+=ln(L,yb,W-Rr+14,yb,'ax')+ln(L,yb,L,yt-14,'ax');
  if(!e.fleches)g+='<path d="M'+(W-Rr+20)+' '+yb+'l-9 -5v10z M'+L+' '+(yt-20)+'l-5 9h10z" fill="#1c2126"/>';
  if(!e.axes){g+=tt(W-4,yb+31,J.l1.toLowerCase()+(e.unite?'':' ('+J.u1+')'),'s e')+tt(L+8,yt-12,J.l2.toLowerCase()+(e.unite?'':' ('+J.u2+')'),'s d')}
  if(!e.titre)g+='<text x="'+(W/2+20)+'" y="13" class="s" font-weight="700">'+J.ti+'</text>';
  g+='<polyline points="'+xs.map((x,k)=>X(x)+','+Y(ys[k])).join(' ')+'" class="cb"/>'+xs.map((x,k)=>'<circle cx="'+X(x)+'" cy="'+Y(ys[k])+'" r="3.5" class="pt"/>').join('');
  return svg(W,H,g)}
const GERR={titre:'Il n\'y a <b>pas de titre</b> : on ne sait pas ce que le graphique représente.',
 axes:'Les axes <b>ne portent aucun nom</b> : on ne sait pas quelle grandeur se lit sur chacun.',
 unite:'Les axes sont nommés, mais <b>sans unité</b>.',
 fleches:'Il manque la <b>flèche</b> au bout de chaque axe, qui indique le sens dans lequel les valeurs augmentent.',
 gradx:'L\'axe horizontal <b>n\'est pas chiffré</b> : impossible de lire une abscisse.',
 grady:'L\'axe vertical <b>n\'est pas chiffré</b> : impossible de lire une ordonnée.',
 irreg:'Les graduations de l\'axe vertical <b>ne sont pas régulières</b> : le même écart sur la feuille ne représente pas toujours la même quantité, la courbe est déformée.',
 echelle:'L\'<b>échelle</b> de l\'axe vertical <b>n\'est pas adaptée</b> : la courbe est écrasée en bas du graphique, on ne voit pas son évolution.'};
const gtab=(J,xs,ys)=>tab([[J.l1+' ('+J.u1+')',...xs.map(x=>fx(x))],[J.l2+' ('+J.u2+')',...ys.map(y=>fx(y))]],'h1');
const gcap=(f,t,ok)=>'<figure class="gf'+(ok?' ok':'')+'">'+f+'<figcaption>'+t+'</figcaption></figure>';
const gserie=()=>{const dx=pick([1,2,5,10]),pas=pick([2,5,10]),xs=[0,1,2,3,4,5].map(k=>k*dx);let ys;do{ys=[];let y=R(1,3)*pas;for(let i=0;i<6;i++){ys.push(y);let m;do m=y+pick([-2,-1,1,1,2])*pas;while(m<pas/2||m>5*pas);y=m}}while(Math.max(...ys)<4*pas);return{dx,pas,xs,ys}};
/* tableau à quatre cases pour l'échelle : toute la longueur de l'axe et le nombre de graduations */
const gt4=(place,nb,axe)=>t4([[place,null],[nb,1]],['Tout l\'axe','1 graduation'],['Longueur (cm)','Graduations']);
const gcommode=v=>{const c=[10,5,4,3,2.5,2,1.5,1,0.5].find(k=>k<=v+1e-9);return c};

apres('donnees','Construire un tableau d\'après une courbe',
{k:'Savoir-faire',t:'Ce graphique est-il bien fait ?',h:cadre('Cinq vérifications',`Avant de lire un graphique, ou après en avoir tracé un, on vérifie cinq points.<br>1. Le graphique a un <b>titre</b>.<br>2. Chaque axe porte le <b>nom de la grandeur</b> et son <b>unité</b>.<br>3. Chaque axe se termine par une <b>flèche</b>, qui indique le sens dans lequel les valeurs augmentent.<br>4. Les graduations sont <b>chiffrées</b> et <b>régulières</b> : le même écart sur la feuille représente toujours la même quantité.<br>5. L'<b>échelle est adaptée</b> : la courbe occupe la plus grande partie du graphique, on voit bien comment elle évolue.`)
 +(()=>{const J=GJEUX[0],xs=[0,2,4,6,8,10],ys=[4,10,14,12,18,20],f=e=>gfx({j:J,xs,ys,pas:5,e});
  return ex(`<p>Voici un tableau, puis le même tableau représenté par cinq graphiques. Un seul est bien fait.</p>`+gtab(J,xs,ys)
   +'<div class="gal">'+gcap(f({}),'Bien fait : titre, noms et unités, flèches, graduations chiffrées et régulières, courbe bien visible.',1)
   +gcap(f({unite:1,titre:1}),'Pas de titre, pas d\'unité : 20 quoi ? au bout de combien de temps ?')
   +gcap(f({gradx:1,grady:1}),'Axes non chiffrés : on ne peut lire aucune valeur.')
   +gcap(f({echelle:1}),'Échelle inadaptée : l\'axe monte jusqu\'à 250 pour des valeurs qui ne dépassent pas 20. La courbe est écrasée.')
   +gcap(f({irreg:1,fleches:1}),'Graduations irrégulières (0, 5, 10, 20) et pas de flèches : la courbe est déformée.')+'</div>')})(),
 g(){const J=pick(GJEUX),{pas,xs,ys}=gserie(),ch=shuf([pick(['unite','axes']),pick(['gradx','grady']),pick(['echelle','irreg']),'fleches','titre']).slice(0,pick([2,2,3])),e={};ch.forEach(k=>e[k]=1);
  const ordre=['titre','axes','unite','fleches','gradx','grady','irreg','echelle'].filter(k=>e[k]);
  return{q:`Ce graphique a été tracé pour représenter ${J.ph}, d'après le tableau ci-dessous. Il n'est pas bien fait : relevez <b>tout ce qui ne va pas</b>.`+gtab(J,xs,ys),fig:gfx({j:J,xs,ys,pas,e}),
   s:`Il y a ${ordre.length===2?'deux':'trois'} défauts.<br>`+ordre.map(k=>'• '+GERR[k]).join('<br>')+`<br><span class="rep">Graphique corrigé :</span>`,figs:gfx({j:J,xs,ys,pas})}}},

{k:'Savoir-faire',t:'Avant de tracer : ce que le tableau dit du graphique',h:cadre('Méthode',`Tout ce qu'il faut pour préparer le graphique se trouve déjà dans le tableau.<br>1. La <b>première ligne</b> se lit sur l'axe horizontal (les <b>abscisses</b>), la <b>deuxième ligne</b> sur l'axe vertical (les <b>ordonnées</b>).<br>2. L'intitulé de chaque ligne donne le <b>nom de l'axe</b> et son <b>unité</b>.<br>3. Dans chaque ligne, on repère la <b>plus petite</b> et la <b>plus grande</b> valeur.<br>4. On calcule l'<b>écart</b> : plus grande valeur moins plus petite valeur. C'est la longueur que l'axe doit couvrir.`)
 +ex(gtab(GJEUX[0],[0,2,4,6,8,10],[4,10,14,12,18,20])+`<p>Axe horizontal : le temps, en minutes ; de 0 à 10, écart $10 - 0 = 10$.<br>Axe vertical : la hauteur d'eau, en centimètres ; de 4 à 20, écart $20 - 4 = 16$.</p>`),
 g(){const J=pick(GJEUX),dx=pick([2,5,10,15]),a=pick([0,0,dx,2*dx]),xs=[0,1,2,3,4,5].map(k=>a+k*dx),ys=shuf([R(12,19),R(21,29),R(31,39),R(42,49),R(52,58),R(61,78)]),mn=Math.min(...ys),mx=Math.max(...ys);
  return{q:`On veut représenter ${J.ph} par un graphique, d'après ce tableau.`+gtab(J,xs,ys)+`a) Quelle grandeur place-t-on sur l'axe horizontal ? sur l'axe vertical ? Avec quelles unités ?<br>b) Pour chaque ligne, donnez la plus petite valeur, la plus grande valeur et l'écart entre les deux.`,
   s:`a) Axe horizontal (abscisses) : ${J.l1.toLowerCase()}, en ${J.u1}. Axe vertical (ordonnées) : ${J.l2.toLowerCase()}, en ${J.u2}.<br>b) ${J.l1} : de ${fx(xs[0])} à ${fx(xs[5])}, écart $${xs[5]} - ${xs[0]} = ${xs[5]-xs[0]}$.<br>${J.l2} : de ${mn} à ${mx}, écart $${mx} - ${mn} = ${mx-mn}$.<br><span class="rep">L'axe horizontal doit couvrir ${xs[5]-xs[0]} ${J.u1}, l'axe vertical ${mx-mn} ${J.u2}.</span>`}}},

{k:'Savoir-faire',t:'Choisir l\'échelle de l\'axe horizontal',h:cadre('Méthode',`1. On calcule l'<b>écart</b> entre la plus petite et la plus grande abscisse.<br>2. On choisit de combien on avance à chaque graduation (de 1 en 1, de 2 en 2, de 5 en 5, de 10 en 10…). <b>Nombre de graduations</b> $=$ écart $:$ pas.<br>3. On mesure la <b>place disponible</b> sur la feuille, en largeur.<br>4. Un tableau à quatre cases donne la longueur d'<b>une</b> graduation. Si le résultat n'est pas commode à tracer, on prend la valeur commode <b>juste en dessous</b> (jamais au-dessus : l'axe ne tiendrait plus sur la feuille).<br>Attention : quand les deux axes doivent se couper à l'<b>origine</b> du repère, le point $(0 ; 0)$, l'axe part de 0 et l'écart se compte à partir de 0, même si la plus petite valeur du tableau est plus grande.`)
 +ex(`<p>Abscisses de 0 à 40, de 5 en 5 : écart 40, donc $40 : 5 = 8$ graduations. Place disponible : 12 cm.</p>`+gt4(12,8)+`<p>$12 * 1 : 8 = 1,5$. Une graduation mesure 1,5 cm, et vaut 5.</p>`),
 g(){const J=pick(GJEUX),dx=pick([1,2,5,10]),a=pick([0,0,dx*2]),nb=pick([5,6,8,10,12]),b=a+nb*dx,pl=pick([10,12,14,15,16,18,20]),v=pl/nb,c=gcommode(v),ex_=Math.abs(v-c)<1e-9;
  return{q:`Dans un tableau, la grandeur « ${J.l1.toLowerCase()} (${J.u1}) » va de ${a} à ${b}. On gradue l'axe horizontal de ${dx} en ${dx}, et on dispose de ${pl} cm en largeur.<br>a) Combien de graduations faut-il ?<br>b) Quelle longueur donner à une graduation ?`,
   s:`a) Écart : $${b} - ${a} = ${b-a}$. Nombre de graduations : $${b-a} : ${dx} = ${nb}$.<br>b) ${nb} graduations doivent tenir dans ${pl} cm.`+gt4(pl,nb)+`$${pl} * 1 : ${nb} ${Number.isInteger(v*100)?'=':'~='} ${fx(v,2)}$.<br>`+(ex_?`<span class="rep">Une graduation mesure ${fx(c)} cm et vaut ${dx} ${J.u1}.</span>`:`${fx(v,2)} cm n'est pas commode à tracer : on prend la valeur commode juste en dessous.<br><span class="rep">Une graduation mesure ${fx(c)} cm et vaut ${dx} ${J.u1}. L'axe mesure alors $${nb} * ${fx(c)} = ${fx(nb*c)}$ cm, il tient dans les ${pl} cm.</span>`)}}},

{k:'Savoir-faire',t:'Choisir l\'échelle de l\'axe vertical',h:cadre('Méthode',`On procède comme pour l'axe horizontal, avec une précaution : les ordonnées sont rarement des nombres ronds.<br>1. On repère la plus petite et la plus grande ordonnée, puis on <b>élargit à des valeurs rondes</b> : on monte jusqu'à la graduation ronde au-dessus de la plus grande.<br>2. On se demande d'où part l'axe. <b>Dans beaucoup de cas, les deux axes doivent se couper à l'origine du repère, le point $(0 ; 0)$</b> : l'axe vertical part alors de 0, même si la plus petite valeur est 10. On ne peut pas le faire commencer à 10. Si rien n'impose l'origine, on peut partir de la graduation ronde en dessous de la plus petite valeur, pour que la courbe occupe toute la hauteur.<br>3. Écart entre la valeur de départ et la valeur d'arrivée, puis <b>nombre de graduations</b> $=$ écart $:$ pas.<br>4. Place disponible en <b>hauteur</b>, puis tableau à quatre cases pour la longueur d'une graduation.`)
 +ex(`<p>Ordonnées de 37 à 82, graduées de 10 en 10. Place disponible : 9 cm.</p>`+duo(`<p>L'axe va de <b>0</b> à 90. Écart $90 - 0 = 90$, donc $90 : 10 = 9$ graduations.</p>`+gt4(9,9)+`<p>$9 * 1 : 9 = 1$. Une graduation mesure 1 cm, et vaut 10.</p>`,`<p>L'axe va de <b>30</b> à 90. Écart $90 - 30 = 60$, donc $60 : 10 = 6$ graduations.</p>`+gt4(9,6)+`<p>$9 * 1 : 6 = 1,5$. Une graduation mesure 1,5 cm, et vaut 10.</p>`,'Les axes se coupent à l\'origine (0 ; 0)','L\'origine n\'est pas imposée')),
 g(){const J=pick(GJEUX),pas=pick([5,10,20,50]),og=R(0,1),k0=og?R(1,3):R(1,4),n0=og?pick([3,4,5,6,7]):pick([4,5,6,8]),b0=k0*pas,haut=b0+n0*pas,mn=b0+R(1,pas-1),mx=haut-R(1,pas-1),bas=og?0:b0,nb=(haut-bas)/pas,pl=pick([8,9,10,12,14,15,16]),v=pl/nb,c=gcommode(v),ex_=Math.abs(v-c)<1e-9;
  return{q:`Dans un tableau, la grandeur « ${J.l2.toLowerCase()} (${J.u2}) » va de ${mn} à ${mx}. ${og?'Les deux axes doivent se couper à l\'origine du repère, le point $(0 ; 0)$.':'L\'origine du repère n\'est pas imposée : l\'axe vertical peut partir d\'une autre valeur que 0.'} On gradue l'axe vertical de ${pas} en ${pas}, et on dispose de ${pl} cm en hauteur.<br>a) De quelle valeur à quelle valeur faut-il graduer l'axe ?<br>b) Combien de graduations faut-il ?<br>c) Quelle longueur donner à une graduation ?`,
   s:`a) ${og?`Les axes se coupent à l'origine : l'axe vertical part de 0, et non de ${b0}, bien que la plus petite valeur soit ${mn}. La graduation ronde au-dessus de ${mx} est ${haut}.`:`La graduation ronde en dessous de ${mn} est ${bas} ; celle au-dessus de ${mx} est ${haut}.`} L'axe va de ${bas} à ${haut}.<br>b) Écart : $${haut} - ${bas} = ${haut-bas}$. Nombre de graduations : $${haut-bas} : ${pas} = ${nb}$.<br>c) ${nb} graduations doivent tenir dans ${pl} cm.`+gt4(pl,nb)+`$${pl} * 1 : ${nb} ${Number.isInteger(v*100)?'=':'~='} ${fx(v,2)}$.<br>`+(ex_?`<span class="rep">Une graduation mesure ${fx(c)} cm et vaut ${pas} ${J.u2}.</span>`:`${fx(v,2)} cm n'est pas commode à tracer : on prend la valeur commode juste en dessous.<br><span class="rep">Une graduation mesure ${fx(c)} cm et vaut ${pas} ${J.u2}. L'axe mesure alors $${nb} * ${fx(c)} = ${fx(nb*c)}$ cm, il tient dans les ${pl} cm.</span>`)}}}
);
