/* ===== COMPLÉMENTS : ce que demande le test d'entrée au niveau suivant ===== */
const apres=(id,titre,...seqs)=>{const c=CH.find(c=>c.id===id),i=c.p.findIndex(p=>p.t===titre);if(i<0)throw new Error('séquence introuvable : '+titre);c.p.splice(i+1,0,...seqs)};
const sortir=(id,titre)=>{const c=CH.find(c=>c.id===id),i=c.p.findIndex(p=>p.t===titre);if(i<0)throw new Error('séquence introuvable : '+titre);return c.p.splice(i,1)[0]};
const p10=n=>'10^{'+n+'}',d10=n=>n>=0?fx(Math.pow(10,n)):fx(Number('1e'+n),9);
const cv=(v,k)=>Number((v*Math.pow(10,k)).toPrecision(10)),f9=x=>fx(x,9);

/* --- Fractions : comparer --- */
apres('fractions','Multiplier et diviser des fractions',
{k:'Savoir-faire',t:'Comparer des fractions, ranger des nombres',h:cadre('Méthode',`• Pour comparer deux fractions, on les écrit avec le <b>même dénominateur</b> : la plus grande est celle qui a le plus grand numérateur.<br>• Pour ranger des nombres écrits sous des formes différentes (fractions, décimaux, négatifs), on les écrit tous sous forme <b>décimale</b>.`)
 +ex(`<p>Comparer $${fr(3,4)}$ et $${fr(7,10)}$ : $${fr(3,4)} = ${fr(15,20)}$ et $${fr(7,10)} = ${fr(14,20)}$. Comme $15 > 14$, on a $${fr(3,4)} > ${fr(7,10)}$.</p>`),
 g(){const[b,d]=pick([[4,6],[6,8],[4,10],[6,9],[8,12],[10,15],[3,4],[5,6],[6,10],[3,5]]),m=lcm(b,d);let a,c;do{a=R(1,b-1);c=R(1,d-1)}while(a*d===c*b||Math.abs(a/b-c/d)>0.3);
  const e=pick([[1,4],[3,4],[1,5],[2,5],[3,5],[1,2],[7,10],[3,8]]),n=R(2,9),ng=-R(11,49)/10,ct=-R(5,95),v=[[e[0]/e[1],fr(e[0],e[1])],[n,''+n],[ng,fx(ng)],[ct/100,'-'+fr(-ct,100)]],t=v.slice().sort((x,y)=>y[0]-x[0]);
  return{q:`a) Comparez $${fr(a,b)}$ et $${fr(c,d)}$.<br>b) Rangez ces nombres par ordre décroissant : ${shuf(v).map(x=>'$'+x[1]+'$').join(' ; ')}`,
   s:`a) Dénominateur commun : ${m}. $${fr(a,b)} = ${fr(a*m/b,m)}$ et $${fr(c,d)} = ${fr(c*m/d,m)}$. Comme $${a*m/b} ${a*m/b>c*m/d?'>':'<'} ${c*m/d}$ :<br><span class="rep">$${fr(a,b)} ${a/b>c/d?'>':'<'} ${fr(c,d)}$</span><br>b) Écritures décimales : $${fr(e[0],e[1])} = ${fx(e[0]/e[1],3)}$ et $-${fr(-ct,100)} = ${fx(ct/100)}$. Entre deux négatifs, le plus petit est le plus éloigné de zéro.<br><span class="rep">$${t.map(x=>x[1]).join(' > ')}$</span>`}}});

/* --- Proportionnalité : quand ce n'est pas proportionnel --- */
CH.find(c=>c.id==='proportionnalite').p.push(
{k:'Attention',t:'Plus de machines, moins de temps : ce n\'est pas proportionnel',h:cadre('À retenir',`Quand une grandeur <b>augmente</b> et que l'autre <b>diminue</b>, la situation n'est pas proportionnelle : le tableau à quatre cases ne s'applique pas.<br>Si le travail total reste le même, c'est le <b>produit</b> qui est constant : on calcule d'abord ce travail total.`)
 +ex(`<p>6 personnes repeignent un bâtiment en 10 jours. Travail total : $6 * 10 = 60$ journées de travail. Avec 4 personnes : $60 : 4 = 15$ jours. Moins de personnes, plus de jours.</p>`),
 g(){const T=pick([60,72,90,120,180]),dv=[3,4,5,6,8,9,10,12,15].filter(x=>T%x===0);let n1,n2;do{n1=pick(dv);n2=pick(dv)}while(n1===n2);const[qui,quoi,u]=pick([['machines','fabriquent une commande','heures'],['personnes','vident un entrepôt','jours'],['pompes','remplissent un bassin','heures'],['peintres','repeignent un immeuble','jours']]);
  return{q:`${n1} ${qui} ${quoi} en ${T/n1} ${u}. Combien de temps faut-il à ${n2} ${qui}, au même rythme ?`,s:`${n2>n1?'Plus':'Moins'} de ${qui}, donc ${n2>n1?'moins':'plus'} de temps : la situation n'est pas proportionnelle.<br>Travail total : $${n1} * ${T/n1} = ${T}$ ${u} de travail pour une seule ${qui==='personnes'?'personne':qui.slice(0,-1)}.<br>$${T} : ${n2} = ${T/n2}$<br><span class="rep">Il faut ${T/n2} ${u}.</span>`}}});

/* --- Calcul littéral : facteur commun x ou parenthèse --- */
apres('litteral','Factoriser avec un facteur commun',
{k:'Savoir-faire',t:'Factoriser : le facteur commun est $x$ ou une parenthèse',h:cadre('À retenir',`Le facteur commun n'est pas toujours un nombre : ce peut être une lettre, ou une <b>parenthèse entière</b>. On l'entoure dans chaque terme, puis on l'écrit devant une parenthèse qui contient ce qui reste.`)
 +duo(`<p>$3x^2 + 12x = ⦅3x⦆ * x + ⦅3x⦆ * 4$<br>$= ⦅3x⦆ ⟮⟪x + 4⟫⟯$</p>`,`<p>$⦅(x + 2)⦆ * (3x - 1) + 5 * ⦅(x + 2)⦆$<br>$= ⦅(x + 2)⦆ ⟮⟪(3x - 1) + 5⟫⟯$<br>$= (x + 2)(3x - 1 + 5)$<br>$= (x + 2)(3x + 4)$</p>`,'Le facteur commun contient $x$','Le facteur commun est une parenthèse'),
 g(){const k=R(2,7),b=R(2,9),a=nz(-7,7),m=R(2,5);let c,j;do{c=nz(-6,6);j=R(2,7)}while(c+j===0);const pa='('+aff(1,a)+')';
  return{q:`Factorisez :<br>a) $${k}x^2 + ${k*b}x$<br>b) $${pa}(${aff(m,c)}) + ${j}${pa}$`,
   s:duo(`$${k}x^2 + ${k*b}x$<br>$= ⦅${k}x⦆ * x + ⦅${k}x⦆ * ${b}$<br>$= ⦅${k}x⦆ ⟮⟪x + ${b}⟫⟯$<br><span class="rep">$${k}x(x + ${b})$</span>`,`$⦅${pa}⦆ * (${aff(m,c)}) + ${j} * ⦅${pa}⦆$<br>$= ⦅${pa}⦆ ⟮⟪(${aff(m,c)}) + ${j}⟫⟯$<br>$= ${pa}(${aff(m,c)} + ${j})$<br><span class="rep">$${pa}(${aff(m,c+j)})$</span>`,'a) Le facteur commun contient $x$','b) Le facteur commun est une parenthèse')}}});

/* --- Tableaux et graphiques : coordonnées d'un point --- */
apres('donnees','Compléter un tableau à double entrée',
{k:'Vocabulaire',t:'Repère : origine, abscisse, ordonnée',h:cadre('Vocabulaire',`Un <b>repère</b> est formé de deux axes gradués qui se coupent en un point O, l'<b>origine</b>.<br>• L'axe horizontal est l'<b>axe des abscisses</b> ; l'axe vertical est l'<b>axe des ordonnées</b>.<br>• Un point se repère par ses <b>coordonnées</b>, toujours dans cet ordre : $(abscisse ; ordonnée)$.<br>• Un point de l'axe des abscisses a une ordonnée égale à 0 ; un point de l'axe des ordonnées a une abscisse égale à 0.`)
 +ex(`<p>$K(4 ; -2)$ : 4 est l'abscisse (on avance de 4 le long de l'axe horizontal), $-2$ est l'ordonnée (on descend de 2).</p>`),
 g(){const A=[nz(-5,5),nz(-5,5)];let B;do B=[nz(-5,5),nz(-5,5)];while(B[0]*A[0]>0&&B[1]*A[1]>0);const C=[nz(-5,5),0],D=[0,nz(-5,5)];let E;do E=[nz(-5,5),nz(-5,5)];while((E[0]===A[0]&&E[1]===A[1])||(E[0]===B[0]&&E[1]===B[1]));
  const r=repere({x:[-6,6,1],y:[-6,6,1],w:330,h:300,xn:2,yn:2}),P4=[['A',A],['B',B],['C',C],['D',D]],o=shuf(P4),base=o.map(p=>r.pt(p[1][0],p[1][1],p[0])).join('');
  return{q:`a) Lisez les coordonnées des points A, B, C et D.<br>b) Quel point est sur l'axe des abscisses ? Lequel est sur l'axe des ordonnées ?<br>c) Où placer le point $E(${E[0]} ; ${E[1]})$ ?`,fig:r.fin(base),
   s:`a) <span class="rep">${P4.map(p=>`$${p[0]}(${p[1][0]} ; ${p[1][1]})$`).join(' ; ')}</span><br>b) C a une ordonnée nulle : il est sur l'<b>axe des abscisses</b>. D a une abscisse nulle : il est sur l'<b>axe des ordonnées</b>.<br>c) À partir de l'origine, on ${E[0]>0?'avance':'recule'} de ${Math.abs(E[0])} le long de l'axe des abscisses, puis on ${E[1]>0?'monte':'descend'} de ${Math.abs(E[1])}.`,figs:r.fin(base+r.pt(E[0],E[1],'E','r'))}}});

/* --- Formules : un point est-il sur la courbe ? --- */
CH.find(c=>c.id==='formules').p.push(
{k:'Savoir-faire',t:'Un point est-il sur la courbe d\'une formule ?',h:cadre('À retenir',`Une formule comme $y = 2x + 1$ relie l'abscisse $x$ et l'ordonnée $y$ des points de sa courbe.<br>Un point est <b>sur la courbe</b> lorsque ses coordonnées rendent l'égalité vraie : on remplace $x$ par l'abscisse, on calcule, et on compare avec l'ordonnée.<br>Pour une formule de ce type, tous les points sont alignés : la courbe est une <b>droite</b>.`)
 +ex(`<p>Le point $K(4 ; 9)$ est-il sur la courbe de $y = 2x + 1$ ? Pour $x = 4$ : $2 * 4 + 1 = 9$. On retrouve l'ordonnée 9 : K est sur la courbe.</p>`),
 g(){const a=R(2,5),b=nz(-6,6),x=R(1,6),ok=R(0,1),y=a*x+b+(ok?0:pick([-2,-1,1,2])),n=pick(['M','N','P','R']);
  return{q:`On considère la courbe de formule $y = ${aff(a,b)}$ et le point $${n}(${x} ; ${y})$.<br>a) Que représentent les nombres ${x} et $${y}$ pour ce point ?<br>b) Le point ${n} est-il sur la courbe ?`,s:`a) ${x} est l'<b>abscisse</b> du point, $${y}$ est son <b>ordonnée</b>.<br>b) On remplace $x$ par ${x} : $${a} * ${x} ${sg(b)} = ${a*x} ${sg(b)} = ${a*x+b}$.<br><span class="rep">${ok?`On retrouve l'ordonnée $${y}$ : ${n} est sur la courbe.`:`$${a*x+b} != ${y}$ : ${n} n'est pas sur la courbe.`}</span>`}}});

/* --- Triangles : angles, triangles particuliers --- */
{const c=CH.find(c=>c.id==='thales');c.t='Triangles : angles, triangles semblables, théorème de Thalès';c.d='Somme des angles, triangles particuliers, agrandissement et réduction, calcul de longueurs avec Thalès, droites parallèles.';
c.p.unshift(
{k:'Propriété',t:'La somme des angles d\'un triangle',h:cadre('Propriété',`Dans un triangle, la somme des mesures des trois angles est égale à <b>180°</b>.<br>Quand on connaît deux angles, on trouve le troisième en retirant leur somme de 180°.`)
 +ex(`<p>Deux angles mesurent 48° et 77° : $48 + 77 = 125$ et $180 - 125 = 55$. Le troisième angle mesure 55°.</p>`),
 g(){const f=R(1,4);
  if(f===1){const a=R(20,85),b=R(20,150-a);return{q:`Dans un triangle, deux angles mesurent ${a}° et ${b}°. Calculez le troisième angle.`,s:`$${a} + ${b} = ${a+b}$ et $180 - ${a+b} = ${180-a-b}$.<br><span class="rep">Le troisième angle mesure ${180-a-b}°.</span>`}}
  if(f===2){const b=R(15,75);return{q:`Le triangle RST est rectangle en R et l'angle en S mesure ${b}°. Calculez l'angle en T.`,s:`L'angle droit mesure 90°. $90 + ${b} = ${90+b}$ et $180 - ${90+b} = ${90-b}$.<br><span class="rep">L'angle en T mesure ${90-b}°.</span><br>Dans un triangle rectangle, les deux angles aigus ont pour somme 90°.`}}
  if(f===3){const s=2*R(10,70);return{q:`Un triangle isocèle a un angle au sommet de ${s}°. Calculez les deux angles à la base.`,s:`Les deux angles à la base sont égaux et leur somme vaut $180 - ${s} = ${180-s}$.<br>$${180-s} : 2 = ${(180-s)/2}$<br><span class="rep">Chaque angle à la base mesure ${(180-s)/2}°.</span>`}}
  const a=R(30,80),b=R(30,80),ok=R(0,1),c=180-a-b+(ok?0:pick([-10,-5,5,10]));return{q:`Peut-on construire un triangle dont les angles mesurent ${a}°, ${b}° et ${c}° ?`,s:`$${a} + ${b} + ${c} = ${a+b+c}$.<br><span class="rep">${ok?'Oui : la somme vaut 180°.':`Non : la somme vaut ${a+b+c}°, et non 180°.`}</span>`}}},
{k:'Vocabulaire',t:'Les triangles particuliers',h:tab([['Triangle','Côtés','Angles'],['<b>rectangle</b>','le plus long côté est l\'hypoténuse','un angle droit ; les deux autres ont pour somme 90°'],['<b>isocèle</b>','deux côtés de même longueur','deux angles égaux (les angles à la base)'],['<b>équilatéral</b>','trois côtés de même longueur','trois angles de 60°'],['<b>quelconque</b>','aucune particularité','aucune particularité']])
 +cadre('Remarques',`Un triangle équilatéral est un cas particulier de triangle isocèle. Un triangle peut être à la fois rectangle et isocèle : ses angles mesurent alors 90°, 45° et 45°.`),
 g(){const[q,s]=pick([['Combien mesure chaque angle d\'un triangle équilatéral ? Justifiez.','Les trois angles sont égaux et leur somme vaut 180° : $180 : 3 = 60$. <span class="rep">Chaque angle mesure 60°.</span>'],
   ['Un triangle est rectangle et isocèle. Combien mesurent ses deux angles aigus ?','Ils sont égaux et leur somme vaut $180 - 90 = 90$ : $90 : 2 = 45$. <span class="rep">Chacun mesure 45°.</span>'],
   ['Un triangle peut-il avoir deux angles obtus (plus grands que 90°) ?','La somme de ces deux angles dépasserait déjà 180°. <span class="rep">Non, c\'est impossible.</span>'],
   ['Un triangle a trois côtés de 5 cm. Quelle est sa nature ? Que peut-on dire de ses angles ?','<span class="rep">Il est équilatéral : ses trois angles mesurent 60°.</span> Il est aussi isocèle.'],
   ['Un triangle a deux angles de 70°. Quelle est sa nature ?','Deux angles égaux : <span class="rep">il est isocèle.</span> Son troisième angle mesure $180 - 140 = 40$°.'],
   ['Un triangle a des angles de 35° et 55°. Quelle est sa nature ?','$35 + 55 = 90$, donc le troisième angle mesure $180 - 90 = 90$°. <span class="rep">Il est rectangle.</span>'],
   ['Un triangle équilatéral peut-il être rectangle ?','Ses trois angles mesurent 60° : aucun n\'est droit. <span class="rep">Non.</span>'],
   ['Dans un triangle rectangle, où se trouve l\'hypoténuse ?','<span class="rep">En face de l\'angle droit.</span> C\'est le plus long des trois côtés.'],
   ['Un triangle isocèle a un angle à la base de 50°. Combien mesure l\'angle au sommet ?','Les deux angles à la base sont égaux : $50 + 50 = 100$ et $180 - 100 = 80$. <span class="rep">L\'angle au sommet mesure 80°.</span>']]);return{q,s}}})}

/* --- Puissances de dix et écriture scientifique : pour tous --- */
CH.push({id:'puissances10',th:'C',t:'Puissances de dix et écriture scientifique',d:'Écrire un nombre comme une puissance de dix, calculer avec les puissances de dix, écriture scientifique et écriture décimale.',p:[
{k:'Définition',t:'Écrire un nombre comme une puissance de dix',h:cadre('À retenir',`• Pour $n$ positif, $10^n$ s'écrit avec un 1 suivi de <b>$n$ zéros</b> : $10^5 = 100 000$.<br>• $10^{-n}$ est l'inverse de $10^n$ : il s'écrit avec <b>$n$ chiffres après la virgule</b>, le dernier étant un 1 : $10^{-3} = 0,001$.<br>• $10^0 = 1$ et $10^1 = 10$.`)
 +tab([['$10^{-3}$','$10^{-2}$','$10^{-1}$','$10^0$','$10^1$','$10^2$','$10^3$'],['0,001','0,01','0,1','1','10','100','1 000']],'nh'),
 g(){const a=R(2,9),b=R(1,6),c=pick([-5,-4,-3,-2,4,5,6,7].filter(x=>x!==a&&x!==-b));
  return{q:`a) Écrivez ${d10(a)} sous la forme d'une puissance de dix.<br>b) Écrivez ${d10(-b)} sous la forme d'une puissance de dix.<br>c) Donnez l'écriture décimale de $${p10(c)}$.`,s:`a) Un 1 suivi de ${a} zéros : <span class="rep">$${d10(a)} = ${p10(a)}$</span><br>b) ${b} chiffre${b>1?'s':''} après la virgule : <span class="rep">$${d10(-b)} = ${p10(-b)}$</span><br>c) ${c>0?`Un 1 suivi de ${c} zéros`:`${-c} chiffres après la virgule`} : <span class="rep">$${p10(c)} = ${d10(c)}$</span>`}}},
 sortir('formules-sciences','Calculer avec les puissances de dix'),
 sortir('formules-sciences','L\'écriture scientifique')
]});
{const c=CH.find(c=>c.id==='formules-sciences');c.d='Isoler une grandeur dans une formule, préfixes des unités, application d\'une formule.'}

/* --- Unités et conversions : pour tous --- */
const FAM=[['m',['km','hm','dam','m','dm','cm','mm']],['g',['kg','hg','dag','g','dg','cg','mg']],['L',['hL','daL','L','dL','cL','mL']]];
const UG=[['m','longueur'],['kg','masse'],['L','capacité'],['s','durée'],['m²','aire'],['m³','volume'],['km/h','vitesse'],['°C','température'],['A','intensité électrique'],['V','tension électrique'],['W','puissance'],['J','énergie'],['N','force'],['Pa','pression'],['Hz','fréquence'],['mol','quantité de matière']];
CH.push({id:'unites',th:'C',t:'Unités et conversions',d:'Associer une unité à sa grandeur ; convertir des longueurs, des masses, des capacités, des aires et des volumes.',p:[
{k:'À connaître',t:'Grandeurs et unités',h:cadre('À retenir',`Une <b>grandeur</b> est ce que l'on mesure (une longueur, une masse, une durée…). Une <b>unité</b> sert à l'exprimer (le mètre, le kilogramme, la seconde…).`)
 +tab([['Unité',...UG.slice(0,8).map(u=>u[0])],['Grandeur',...UG.slice(0,8).map(u=>u[1])]],'h1')+tab([['Unité',...UG.slice(8).map(u=>u[0])],['Grandeur',...UG.slice(8).map(u=>u[1])]],'h1'),
 g(){const l=shuf(UG).slice(0,5);return{q:`Quelle grandeur mesure-t-on avec chacune de ces unités ? ${l.map(u=>'<b>'+u[0]+'</b>').join(' ; ')}`,s:`<span class="rep">${l.map(u=>u[0]+' : '+u[1]).join(' ; ')}</span>`}}},
{k:'Savoir-faire',t:'Convertir des longueurs, des masses, des capacités',h:cadre('Méthode',`Dans le tableau des unités, chaque unité vaut <b>10 fois</b> celle qui est à sa droite.<br>• Vers une unité <b>plus petite</b> : le nombre devient plus grand, on <b>multiplie</b> par 10 à chaque rang.<br>• Vers une unité <b>plus grande</b> : le nombre devient plus petit, on <b>divise</b> par 10 à chaque rang.`)
 +tab([['km','hm','dam','m','dm','cm','mm'],['kg','hg','dag','g','dg','cg','mg'],['','hL','daL','L','dL','cL','mL']],'nh')
 +duo(`<p>2,6 km en m : 3 rangs vers la droite, on multiplie par 1 000.<br>2,6 km $=$ 2 600 m</p>`,`<p>3 150 mg en g : 3 rangs vers la gauche, on divise par 1 000.<br>3 150 mg $=$ 3,15 g</p>`,'Vers une unité plus petite','Vers une unité plus grande')
 +`<p>À connaître aussi : 1 tonne (t) $=$ 1 000 kg.</p>`,
 g(){const un=()=>{const[,U]=pick(FAM),i=R(0,U.length-1);let j;do j=R(Math.max(0,i-3),Math.min(U.length-1,i+3));while(j===i);return[U,i,j]},fa=(U,i,j,v)=>{const k=j-i,r=cv(v,k);return`De ${U[i]} à ${U[j]} : ${Math.abs(k)} rang${Math.abs(k)>1?'s':''} vers la ${k>0?'droite, on multiplie':'gauche, on divise'} par ${fx(Math.pow(10,Math.abs(k)))}.<br><span class="rep">${f9(v)} ${U[i]} $=$ ${f9(r)} ${U[j]}</span>`};
  let A,B;do{A=un();B=un()}while((A[2]>A[1])===(B[2]>B[1]));if(A[2]<A[1])[A,B]=[B,A];const va=R(11,999)/pick([10,100]),vb=R(101,9999)/pick([1,10]);
  return{q:`Convertissez :<br>a) ${f9(va)} ${A[0][A[1]]} en ${A[0][A[2]]}<br>b) ${f9(vb)} ${B[0][B[1]]} en ${B[0][B[2]]}`,s:duo(fa(A[0],A[1],A[2],va),fa(B[0],B[1],B[2],vb),'a) Vers une unité plus petite','b) Vers une unité plus grande')}}},
{k:'Savoir-faire',t:'Convertir des aires et des volumes',h:cadre('À retenir',`• <b>Aires</b> : chaque unité vaut <b>100 fois</b> la suivante. 1 m² $=$ 100 dm² $=$ 10 000 cm².<br>• <b>Volumes</b> : chaque unité vaut <b>1 000 fois</b> la suivante. 1 m³ $=$ 1 000 dm³ ; 1 dm³ $=$ 1 000 cm³.<br>• <b>Volume et capacité</b> : 1 dm³ $=$ 1 L ; 1 cm³ $=$ 1 mL ; 1 m³ $=$ 1 000 L.`)
 +duo(`<p>1,5 m² en cm² : 2 rangs, on multiplie par $100 * 100 = 10 000$.<br>1,5 m² $=$ 15 000 cm²</p>`,`<p>0,25 m³ en L : 0,25 m³ $=$ 250 dm³, et 1 dm³ $=$ 1 L.<br>0,25 m³ $=$ 250 L</p>`,'Une aire','Un volume'),
 g(){const AU=['m²','dm²','cm²','mm²'],VU=['m³','dm³','cm³','mm³'],i=R(0,2),j=R(i+1,Math.min(3,i+2)),up=R(0,1),k=2*(j-i),va=up?R(2,99)*pick([10,100,1000]):R(11,99)/pick([10,100]),ra=cv(va,up?-k:k);
  const f=R(1,4);let qb,sb;
  if(f===1){const v=R(11,95)/100;qb=`${fx(v)} m³ en dm³`;sb=`1 m³ $=$ 1 000 dm³ : on multiplie par 1 000.<br><span class="rep">${fx(v)} m³ $=$ ${fx(cv(v,3))} dm³</span>`}
  else if(f===2){const v=R(2,95)/1000;qb=`${fx(v,3)} m³ en L`;sb=`${fx(v,3)} m³ $=$ ${fx(cv(v,3))} dm³, et 1 dm³ $=$ 1 L.<br><span class="rep">${fx(v,3)} m³ $=$ ${fx(cv(v,3))} L</span>`}
  else if(f===3){const v=R(12,98)*1000;qb=`${fx(v)} mm³ en cm³`;sb=`1 cm³ $=$ 1 000 mm³ : on divise par 1 000.<br><span class="rep">${fx(v)} mm³ $=$ ${fx(v/1000)} cm³</span>`}
  else{const v=R(11,95)/10;qb=`${fx(v)} L en cm³`;sb=`1 L $=$ 1 dm³ et 1 dm³ $=$ 1 000 cm³ : on multiplie par 1 000.<br><span class="rep">${fx(v)} L $=$ ${fx(cv(v,3))} cm³</span>`}
  return{q:`Convertissez :<br>a) ${f9(va)} ${up?AU[j]:AU[i]} en ${up?AU[i]:AU[j]}<br>b) ${qb}`,s:duo(`${j-i} rang${j-i>1?'s':''} : on ${up?'divise':'multiplie'} par ${fx(Math.pow(10,k))}.<br><span class="rep">${f9(va)} ${up?AU[j]:AU[i]} $=$ ${f9(ra)} ${up?AU[i]:AU[j]}</span>`,sb,'a) Une aire','b) Un volume')}}},
{k:'Savoir-faire',t:'Comparer des grandeurs données dans des unités différentes',h:cadre('Méthode',`On ne compare jamais des nombres qui n'ont pas la même unité. On convertit d'abord toutes les mesures dans <b>la même unité</b>, puis on range les nombres.`)
 +ex(`<p>0,4 m ; 38 cm ; 415 mm. En centimètres : 40 cm ; 38 cm ; 41,5 cm. Donc 38 cm $<$ 0,4 m $<$ 415 mm.</p>`),
 g(){const x=shuf([52,55,58,61,64,67,71,74,78,83,86,91,94,97]).slice(0,4),v=[[x[0],fx(x[0]/100)+' m'],[x[1],x[1]+' cm'],[x[2],x[2]*10+' mm'],[x[3],fx(x[3]/100000,5)+' km']],t=v.slice().sort((a,b)=>a[0]-b[0]);
  return{q:`Rangez ces longueurs de la plus petite à la plus grande : ${shuf(v).map(a=>a[1]).join(' ; ')}`,s:`On convertit tout en centimètres : ${v.map(a=>a[1]+' $=$ '+a[0]+' cm').join(' ; ')}.<br><span class="rep">${t.map(a=>a[1]).join(' $<$ ')}</span>`}}}
]});
