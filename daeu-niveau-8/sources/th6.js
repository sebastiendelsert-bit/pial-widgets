/* ===== PRÉREQUIS DU NIVEAU 8 ===== */
const HD=['Minutes','Heures'],RD=['la durée','une heure'];
/* axe gradué : origine a, pas u, n intervalles, graduations chiffrées tous les k, points [[nom,rang]] */
function axeD(a,u,n,k,pts,d){const X=i=>30+i*(440/n);let g=ln(18,40,482,40,'ax')+'<path d="M482,40 l-9,-5 v10 z" fill="#1c2126"/>';
  for(let i=0;i<=n;i++){g+=ln(X(i),i%k?35:31,X(i),i%k?45:49,'ax');if(i%k===0)g+=tt(X(i),66,fx(a+i*u,d).replace('-','−'),'s')}
  pts.forEach(p=>{g+='<circle cx="'+X(p[1])+'" cy="40" r="4.5" class="pt r"/>'+tt(X(p[1]),22,p[0],'lb r')});return svg(500,74,g)}
const hms=s=>{const h=Math.floor(s/3600),m=Math.floor(s%3600/60),r=s%60;return(h?h+' h ':'')+m+' min '+r+' s'};
const hm=(h,m)=>h+' h '+(m<10?'0':'')+m+' min';
const dec=(x,d)=>rnd(x,d==null?3:d);

CH.push({id:'p-operations',th:'P',t:'Les quatre opérations',d:'Additionner, soustraire, multiplier des nombres entiers et décimaux ; division euclidienne et division décimale.',p:[
{k:'Savoir-faire',t:'Additionner et soustraire des nombres décimaux',h:cadre('Méthode',`On écrit les nombres avec le <b>même nombre de chiffres après la virgule</b> (on complète avec des zéros), puis on calcule en alignant les virgules : unités sous unités, dixièmes sous dixièmes.`)
 +ex(`<p>$417,6 + 58,27 = 417,60 + 58,27 = 475,87$.<br>$530 - 146,3 = 530,0 - 146,3 = 383,7$.</p>`),
 g(){const a=R(1000,9999)/10,b=R(1000,9999)/100,c=R(300,900),e=R(1001,2999)/10;
  return{q:`Calculez, en détaillant :<br>a) $${fx(a)} + ${fx(b)}$<br>b) $${c} - ${fx(e)}$`,s:`a) On écrit les deux nombres avec deux chiffres après la virgule : $${fx(a)}0 + ${eu(b)} = ${eu(dec(a+b))}$.<br><span class="rep">$${fx(a)} + ${fx(b)} = ${fx(dec(a+b))}$</span><br>b) On écrit ${c} avec un chiffre après la virgule : $${c},0 - ${fx(e)} = ${fx(dec(c-e))}$.<br><span class="rep">$${c} - ${fx(e)} = ${fx(dec(c-e))}$</span><br>Contrôle : $${fx(dec(c-e))} + ${fx(e)} = ${c}$.`}}},
{k:'Savoir-faire',t:'Multiplier deux nombres',h:cadre('Méthode',`1. On effectue la multiplication <b>sans tenir compte des virgules</b>.<br>2. On compte le nombre total de chiffres après la virgule dans les deux facteurs.<br>3. On place la virgule dans le résultat pour qu'il ait ce même nombre de chiffres après la virgule.`)
 +ex(`<p>$14,5 * 2,4$ : on calcule $145 * 24 = 3 480$. Il y a un chiffre après la virgule dans chaque facteur, donc deux en tout : $14,5 * 2,4 = 34,80 = 34,8$.</p>`),
 g(){const a=R(12,49),b=R(12,49),c=R(11,99),e=R(11,49);
  return{q:`Calculez, en détaillant :<br>a) $${a} * ${b}$<br>b) $${fx(c/10)} * ${fx(e/10)}$`,s:`a) $${a} * ${b} = ${a} * ${Math.floor(b/10)*10} + ${a} * ${b%10} = ${a*Math.floor(b/10)*10} + ${a*(b%10)}$<br><span class="rep">$${a} * ${b} = ${fx(a*b)}$</span><br>b) Sans les virgules : $${c} * ${e} = ${fx(c*e)}$. Deux chiffres après la virgule en tout dans les facteurs, donc deux dans le résultat.<br><span class="rep">$${fx(c/10)} * ${fx(e/10)} = ${fx(c*e/100)}$</span>`}}},
{k:'Définition',t:'La division euclidienne',h:cadre('Définition',`Effectuer la <b>division euclidienne</b> d'un nombre entier (le dividende) par un autre (le diviseur), c'est trouver deux nombres entiers, le <b>quotient</b> et le <b>reste</b>, tels que :<br>dividende $=$ diviseur $*$ quotient $+$ reste, avec un <b>reste plus petit que le diviseur</b>.`)
 +ex(`<p>247 par 6 : $6 * 41 = 246$ et $247 - 246 = 1$. Le quotient est 41, le reste est 1 : $247 = 6 * 41 + 1$.</p>`),
 g(){const d=R(3,9),q=R(23,160),r=R(1,d-1),n=d*q+r;
  return{q:`Effectuez la division euclidienne de ${n} par ${d}. Donnez le quotient et le reste, puis écrivez l'égalité de contrôle.`,s:`$${d} * ${q} = ${d*q}$ et $${n} - ${d*q} = ${r}$. Le reste ${r} est bien plus petit que ${d}.<br><span class="rep">Quotient : ${q} ; reste : ${r}. $${n} = ${d} * ${q} + ${r}$</span>`}}},
{k:'Savoir-faire',t:'La division décimale',h:cadre('Méthode',`Quand la division euclidienne laisse un reste, on peut <b>continuer après la virgule</b> : on place une virgule au quotient au moment où l'on abaisse le chiffre des dixièmes du dividende, puis on continue de la même façon.<br>On contrôle en multipliant le quotient par le diviseur.`)
 +ex(`<p>$1 263,5 : 5 = 252,7$. Contrôle : $252,7 * 5 = 1 263,5$.</p>`),
 g(){const d=pick([2,4,5,8]),q=R(101,989)/10+pick([0,100,300]),n=dec(q*d);
  return{q:`Calculez le quotient décimal : $${fx(n)} : ${d}$.`,s:`On pose la division et on place la virgule au quotient quand on abaisse le chiffre des dixièmes.<br><span class="rep">$${fx(n)} : ${d} = ${fx(q)}$</span><br>Contrôle : $${fx(q)} * ${d} = ${fx(n)}$.`}}}
]});

CH.push({id:'p-egalites',th:'P',t:'Égalités à compléter, multiplier par 0,1 ; 0,01 ; 0,001',d:'Compléter une égalité ; multiplier et diviser par 0,1, par 0,01 et par 0,001.',p:[
{k:'Savoir-faire',t:'Compléter une égalité',h:cadre('À retenir',`Le signe $=$ signifie que les deux membres ont <b>la même valeur</b>. Pour compléter une égalité, on calcule d'abord le membre qui est complet, puis on cherche le nombre qui donne la même valeur à l'autre membre.`)
 +ex(`<p>$47 - 12 = 30 + …$ Le membre de gauche vaut 35. On cherche le nombre qui, ajouté à 30, donne 35 : c'est 5.</p>`),
 g(){const f=R(1,4);let q,s;
  if(f===1){const a=R(30,90),b=R(5,25),c=pick([10,20,30].filter(v=>v<a-b).concat([2]));q=`${a} - ${b} = ${c} + …`;s=`Membre de gauche : $${a} - ${b} = ${a-b}$. On cherche le nombre qui, ajouté à ${c}, donne ${a-b} : $${a-b} - ${c} = ${a-b-c}$.<br><span class="rep">$${a} - ${b} = ${c} + ${a-b-c}$</span>`}
  else if(f===2){const a=R(4,9),b=R(4,9),c=a*b+R(3,25);q=`${a} * ${b} = ${c} - …`;s=`Membre de gauche : $${a} * ${b} = ${a*b}$. On cherche le nombre qu'il faut retirer de ${c} pour obtenir ${a*b} : $${c} - ${a*b} = ${c-a*b}$.<br><span class="rep">$${a} * ${b} = ${c} - ${c-a*b}$</span>`}
  else if(f===3){const k=R(3,9),m=R(2,9),b=R(2,9),a=k*m+b;q=`${a} - ${b} = ${k} * …`;s=`Membre de gauche : $${a} - ${b} = ${k*m}$. On cherche le nombre qui, multiplié par ${k}, donne ${k*m} : $${k*m} : ${k} = ${m}$.<br><span class="rep">$${a} - ${b} = ${k} * ${m}$</span>`}
  else{const b=pick([4,5,6,8,12]),v=pick([5,10,15,20]),c=pick([2,3,5,10].filter(x=>x!==b));q=`${b*v} : ${b} = ${c*v} : …`;s=`Membre de gauche : $${b*v} : ${b} = ${v}$. On cherche le nombre par lequel diviser ${c*v} pour obtenir ${v} : $${c*v} : ${v} = ${c}$.<br><span class="rep">$${b*v} : ${b} = ${c*v} : ${c}$</span>`}
  return{q:`Complétez l'égalité : $${q}$`,s}}},
{k:'Règle',t:'Multiplier et diviser par 0,1 ; 0,01 ; 0,001',h:cadre('À retenir',`0,1 est un dixième, 0,01 un centième, 0,001 un millième.`)
 +duo(`<p><b>Multiplier</b> par 0,1, c'est <b>diviser par 10</b> : chaque chiffre recule d'un rang, le nombre devient plus petit.<br>Par 0,01 : on divise par 100. Par 0,001 : on divise par 1 000.</p><p>$84,2 * 0,01 = 0,842$</p>`,`<p><b>Diviser</b> par 0,1, c'est <b>multiplier par 10</b> : chaque chiffre avance d'un rang, le nombre devient plus grand.<br>Par 0,01 : on multiplie par 100. Par 0,001 : on multiplie par 1 000.</p><p>$7,35 : 0,1 = 73,5$</p>`,'× Multiplier','÷ Diviser'),
 g(){const L=[[0.1,10,'un'],[0.01,100,'deux'],[0.001,1000,'trois']],[u,k,n]=pick(L),[u2,k2,n2]=pick(L),a=R(101,9999)/pick([10,100]),b=R(101,999)/pick([10,100]);
  return{q:`Calculez :<br>a) $${fx(a)} * ${fx(u,3)}$<br>b) $${fx(b)} : ${fx(u2,3)}$`,s:duo(`Multiplier par ${fx(u,3)}, c'est diviser par ${fx(k)} : chaque chiffre recule de ${n} rang${k>10?'s':''}.<br><span class="rep">$${fx(a)} * ${fx(u,3)} = ${fx(a/k,5)}$</span>`,`Diviser par ${fx(u2,3)}, c'est multiplier par ${fx(k2)} : chaque chiffre avance de ${n2} rang${k2>10?'s':''}.<br><span class="rep">$${fx(b)} : ${fx(u2,3)} = ${fx(dec(b*k2))}$</span>`,'a) × Multiplier','b) ÷ Diviser')}}}
]});

CH.push({id:'p-nombres',th:'P',t:'Nombres entiers et nombres décimaux',d:'Reconnaître un nombre entier, un nombre décimal ; ranger des nombres, y compris négatifs.',p:[
{k:'Définition',t:'Entier ou décimal ?',h:cadre('Définitions',`Un <b>nombre entier</b> s'écrit sans virgule : 37 ; 0 ; 2 506.<br>Un <b>nombre décimal</b> peut s'écrire avec un nombre <b>fini</b> de chiffres après la virgule : 0,75 ; 12,8. Un nombre entier est aussi un nombre décimal ($37 = 37,0$).<br>Certains quotients ne sont <b>pas</b> des nombres décimaux : leur écriture à virgule ne s'arrête jamais.`)
 +ex(`<p>$12 : 4 = 3$ : entier. &nbsp; $3 : 4 = 0,75$ : décimal. &nbsp; $7 : 3 = 2,333…$ : la division ne s'arrête pas, ce n'est pas un nombre décimal.</p>`),
 g(){const f=R(1,3);let a,b,s;
  if(f===1){b=R(2,9);a=b*R(1,12);s=`$${a} : ${b} = ${a/b}$ : la division tombe juste, sans virgule.<br><span class="rep">C'est un nombre entier (donc aussi un nombre décimal).</span>`}
  else if(f===2){b=pick([2,4,5,8,10]);do a=R(1,30);while(a%b===0);s=`$${a} : ${b} = ${fx(a/b,3)}$ : la division s'arrête, avec ${fx(a/b,3).split(',')[1].length} chiffre${fx(a/b,3).split(',')[1].length>1?'s':''} après la virgule.<br><span class="rep">C'est un nombre décimal, qui n'est pas entier.</span>`}
  else{b=pick([3,6,7,9]);do a=R(1,30);while(a%b===0||(b===6&&a%3===0));s=`$${a} : ${b} = ${fx(Math.floor(a/b*1000)/1000,3)}…$ : la division ne s'arrête jamais.<br><span class="rep">Ce n'est ni un nombre entier ni un nombre décimal.</span>`}
  return{q:`Effectuez la division $${a} : ${b}$. Le résultat est-il un nombre entier ? un nombre décimal ?`,s}}},
{k:'Savoir-faire',t:'Ranger des nombres',h:cadre('À retenir',`• <b>Ordre croissant</b> : du plus petit au plus grand. <b>Ordre décroissant</b> : du plus grand au plus petit.<br>• Un nombre négatif est toujours plus petit qu'un nombre positif.<br>• Entre deux nombres négatifs, le plus petit est celui qui est le <b>plus éloigné de zéro</b> : $-350,2 < -8,75$.`)
 +duo(`<p>$-350,2 < -8,75 < 64 < 2 310$</p>`,`<p>$2 310 > 64 > -8,75 > -350,2$</p>`,'Ordre croissant','Ordre décroissant'),
 g(){let v;do v=[-R(1000,1999)/pick([1,10,100]),-R(100,1999)/100,R(100,999)/pick([1,10]),R(1000,19999)/pick([1,10]),R(1,99)/10];while(new Set(v).size<5);const cr=R(0,1),t=v.slice().sort((a,b)=>cr?a-b:b-a);
  return{q:`Rangez ces nombres dans l'ordre ${cr?'croissant':'décroissant'} : ${shuf(v).map(x=>'$'+fx(x)+'$').join(' ; ')}`,s:`On sépare les négatifs et les positifs. Parmi les négatifs, le plus petit est le plus éloigné de zéro.<br><span class="rep">$${t.map(x=>fx(x)).join(cr?' < ':' > ')}$</span>`}}}
]});

CH.push({id:'p-fractions',th:'P',t:'Premiers calculs avec les fractions',d:'Ajouter un entier et une fraction, additionner des fractions, multiplier une fraction par un entier, décomposer une fraction.',p:[
{k:'Savoir-faire',t:'Ajouter un nombre entier et une fraction',h:cadre('Méthode',`On écrit le nombre entier comme une fraction de <b>même dénominateur</b>, puis on additionne les numérateurs.`)
 +ex(`<p>$3 + ${fr(2,5)} = ${fr(15,5)} + ${fr(2,5)} = ${fr(17,5)}$ &nbsp; (car $3 * 5 = 15$).</p>`),
 g(){const b=pick([2,3,4,5,6,10]),n=R(2,6);let a;do a=R(1,b-1);while(gcd(a,b)>1);const o=R(0,1);
  return{q:`Écrivez sous la forme d'une seule fraction : $${o?n+' + '+fr(a,b):fr(a,b)+' + '+n}$`,s:`${n} unités, c'est $${fr(n*b,b)}$ (car $${n} * ${b} = ${n*b}$).<br>$${o?fr(n*b,b)+' + '+fr(a,b):fr(a,b)+' + '+fr(n*b,b)} = ${fr(n*b+' + '+a,b)}$<br><span class="rep">$${fr(n*b+a,b)}$</span>`}}},
{k:'Savoir-faire',t:'Additionner et soustraire deux fractions',h:cadre('Règle',`• <b>Même dénominateur</b> : on additionne (ou on soustrait) les numérateurs et on garde le dénominateur.<br>• <b>Dénominateurs différents</b> : on écrit d'abord les deux fractions avec le même dénominateur.<br>On simplifie le résultat quand c'est possible.`)
 +duo(`<p>$${fr(11,6)} - ${fr(5,6)} = ${fr(6,6)} = 1$</p>`,`<p>$${fr(1,3)} + ${fr(5,6)} = ${fr(2,6)} + ${fr(5,6)} = ${fr(7,6)}$</p>`,'Même dénominateur','Dénominateurs différents'),
 g(){const b=pick([4,5,6,8,10]),c=R(1,b-1),a=c+R(1,b),m=R(0,1),r=m?a-c:a+c;const e=pick([2,3,4,5]),k=pick([2,3]),f=e*k,x=R(1,e-1),y=R(1,f-1);
  return{q:`Écrivez sous la forme d'une seule fraction, simplifiée si possible :<br>a) $${fr(a,b)} ${m?'-':'+'} ${fr(c,b)}$<br>b) $${fr(x,e)} + ${fr(y,f)}$`,s:duo(`$${fr(a,b)} ${m?'-':'+'} ${fr(c,b)} = ${fr(a+(m?' - ':' + ')+c,b)} = ${fr(r,b)}$<br><span class="rep">$${frs(r,b)}$</span>`,`${f} est un multiple de ${e} : $${fr(x,e)} = ${fr(x+' * '+k,e+' * '+k)} = ${fr(x*k,f)}$.<br>$${fr(x*k,f)} + ${fr(y,f)} = ${fr(x*k+y,f)}$<br><span class="rep">$${frs(x*k+y,f)}$</span>`,'a) Même dénominateur','b) Dénominateurs différents')}}},
{k:'Savoir-faire',t:'Multiplier une fraction par un nombre entier',h:cadre('Règle',`Pour multiplier une fraction par un nombre entier, on multiplie le <b>numérateur</b> par ce nombre et on garde le dénominateur.`)
 +ex(`<p>$4 * ${fr(2,7)} = ${fr('4 * 2',7)} = ${fr(8,7)}$ &nbsp;&nbsp; $${fr(3,5)} * 2 = ${fr(6,5)}$</p>`),
 g(){const b=pick([2,3,4,5,7,9]),n=R(2,9);let a;do a=R(1,b+3);while(gcd(a,b)>1||a===b);const o=R(0,1);
  return{q:`Écrivez sous la forme d'une seule fraction, simplifiée si possible : $${o?n+' * '+fr(a,b):fr(a,b)+' * '+n}$`,s:`On multiplie le numérateur par ${n} : $${fr(n+' * '+a,b)} = ${fr(n*a,b)}$${gcd(n*a,b)>1?` ; on simplifie par ${gcd(n*a,b)}`:''}.<br><span class="rep">$${frs(n*a,b)}$</span>`}}},
{k:'Savoir-faire',t:'Décomposer une fraction : un entier et une fraction plus petite que 1',h:cadre('Méthode',`On cherche combien de fois le dénominateur est contenu dans le numérateur (division euclidienne) : le <b>quotient</b> donne le nombre entier, le <b>reste</b> donne le numérateur de la fraction.`)
 +ex(`<p>$${fr(23,10)} = ${fr(20,10)} + ${fr(3,10)} = 2 + ${fr(3,10)} = 2,3$ &nbsp;&nbsp; $${fr(9,4)} = 2 + ${fr(1,4)} = 2 + 0,25 = 2,25$</p>`),
 g(){const b=pick([2,4,5,10]),q=R(1,4);let r;do r=R(1,b-1);while(b===4&&r===2);const a=q*b+r;
  return{q:`Écrivez $${fr(a,b)}$ comme la somme d'un nombre entier et d'une fraction inférieure à 1, puis donnez son écriture décimale.`,s:`$${a} = ${b} * ${q} + ${r}$, donc $${fr(a,b)} = ${fr(b*q,b)} + ${fr(r,b)} = ${q} + ${fr(r,b)}$.<br>$${fr(r,b)} = ${fx(r/b)}$.<br><span class="rep">$${fr(a,b)} = ${q} + ${fr(r,b)} = ${fx(a/b)}$</span>`}}}
]});

CH.push({id:'p-axe',th:'P',t:'Repérer un nombre sur un axe gradué',d:'Lire l\'abscisse d\'un point sur un axe gradué, avec des nombres entiers ou décimaux.',p:[
{k:'Savoir-faire',t:'Lire l\'abscisse d\'un point',h:cadre('Méthode',`L'<b>abscisse</b> d'un point est le nombre qui repère ce point sur l'axe.<br>1. On repère deux graduations chiffrées qui se suivent et on calcule leur écart.<br>2. On compte le nombre d'intervalles entre elles : écart ÷ nombre d'intervalles donne la valeur d'<b>une graduation</b>.<br>3. On compte les graduations à partir d'un nombre connu.`)
 +ex(`<p>Entre 2 et 3, il y a 10 intervalles : une graduation vaut $1 : 10 = 0,1$. Le point placé 4 graduations après 2 a pour abscisse $2 + 4 * 0,1 = 2,4$.</p>`)+axeD(2,0.1,20,10,[['A',4]],1),
 g(){const[u,k]=pick([[0.1,10],[0.2,5],[0.5,2],[1,5],[2,5],[10,5],[0.25,4]]),n=20,a=pick([0,0,1,2,5,10,-1])*u*k,i=R(1,n-1),j=(()=>{let x;do x=R(1,n-1);while(x===i||x%k===0);return x})(),d=u<1?2:0;
  const dp=(x)=>{const b=Math.floor(x/k)*k;return`${x%k===0?'il est sur une graduation chiffrée':`${x-b} graduation${x-b>1?'s':''} après ${fx(a+b*u,d).replace('-','−')} : $${fx(a+b*u,d)} + ${x-b} * ${fx(u,d)} = ${fx(a+x*u,d)}$`}`};
  return{q:`Donnez l'abscisse des points A et B.`,fig:axeD(a,u,n,k,[['A',i],['B',j]],d),s:`Entre deux graduations chiffrées qui se suivent, l'écart est ${fx(u*k,d)} et il y a ${k} intervalles : une graduation vaut $${fx(u*k,d)} : ${k} = ${fx(u,d)}$.<br>Point A : ${dp(i)}.<br>Point B : ${dp(j)}.<br><span class="rep">Abscisse de A : $${fx(a+i*u,d)}$ ; abscisse de B : $${fx(a+j*u,d)}$</span>`}}}
]});

CH.push({id:'p-ecritures',th:'P',t:'Nombre décimal, fraction, pourcentage',d:'Passer d\'une écriture à l\'autre : écriture décimale, fraction décimale, pourcentage.',p:[
{k:'À retenir',t:'Trois écritures d\'un même nombre',h:cadre('À retenir',`Un même nombre peut s'écrire sous trois formes.<br>• <b>Écriture décimale</b> : 0,07.<br>• <b>Fraction décimale</b> (dénominateur 10, 100, 1 000…) : $${fr(7,100)}$.<br>• <b>Pourcentage</b> : 7 %. « Pour cent » veut dire « sur 100 » : pour obtenir le pourcentage, on <b>multiplie par 100</b> l'écriture décimale.`)
 +tab([['Nombre','0,07','2,5','$-0,12$','1,35','0,208'],['Fraction','$'+fr(7,100)+'$','$'+fr(25,10)+'$','$-'+fr(12,100)+'$','$'+fr(135,100)+'$','$'+fr(208,1000)+'$'],['Pourcentage','7 %','250 %','$-12$ %','135 %','20,8 %']],'h1'),
 g(){const D=pick([10,100,100,1000]),n=R(1,D===10?99:D===100?250:999)*(R(0,5)?1:-1),x=n/D,f=R(1,3),E=x=>fx(x,3),F=`${n<0?'-':''}${fr(Math.abs(n),D)}`,Pc=`${E(dec(x*100))}$ %`;
  const dn=f===1?`l'écriture décimale $${E(x)}$`:f===2?`la fraction $${F}$`:`le pourcentage $${Pc}`;
  return{q:`On donne ${dn}. Écrivez ce nombre sous les deux autres formes (écriture décimale, fraction décimale, pourcentage).`,s:`${f===2?`Diviser par ${fx(D)}, c'est reculer chaque chiffre de ${String(D).length-1} rang${D>10?'s':''}.`:f===1?`On compte les chiffres après la virgule : le dénominateur est ${fx(D)}.`:`« Pour cent » : on divise par 100 pour revenir à l'écriture décimale.`}<br>Pourcentage $=$ écriture décimale $* 100$.<br><span class="rep">$${E(x)} = ${F} = ${Pc}</span>`}}},
{k:'Savoir-faire',t:'Calculer avec des fractions décimales',h:cadre('Méthode',`On écrit le nombre entier avec le même dénominateur que les fractions, on calcule, puis on donne les trois écritures du résultat.`)
 +ex(`<p>$3 - ${fr(5,10)} - ${fr(2,10)} = ${fr(30,10)} - ${fr(5,10)} - ${fr(2,10)} = ${fr(23,10)} = 2,3 = 230$ %.</p>`),
 g(){const D=pick([10,100,1000]),n=R(2,6),a=R(2,D===10?9:49),b=R(1,D===10?8:9),s1=-1,s2=pick([-1,1]),N=n*D+s1*a+s2*b,x=N/D;
  return{q:`Calculez $${n} - ${fr(a,D)} ${s2<0?'-':'+'} ${fr(b,D)}$. Donnez le résultat sous la forme d'une fraction décimale, d'une écriture décimale et d'un pourcentage.`,s:`${n} unités, c'est $${fr(fx(n*D),fx(D))}$.<br>$${fr(fx(n*D),fx(D))} - ${fr(a,fx(D))} ${s2<0?'-':'+'} ${fr(b,fx(D))} = ${fr(fx(n*D)+' - '+a+(s2<0?' - ':' + ')+b,fx(D))} = ${fr(fx(N),fx(D))}$<br><span class="rep">$${fr(fx(N),fx(D))} = ${fx(x,3)} = ${fx(dec(x*100))}$ %</span>`}}}
]});

CH.push({id:'p-problemes',th:'P',t:'Résoudre un problème',d:'Choisir la bonne opération, convertir les unités, rédiger une phrase réponse.',p:[
{k:'Méthode',t:'Rendre la monnaie',h:cadre('Méthode',`1. On repère ce que l'on cherche et les données utiles.<br>2. On choisit l'opération : ce que l'on rend $=$ ce que l'on donne $-$ ce que l'on doit.<br>3. On calcule, puis on <b>rédige une phrase réponse</b> avec l'unité.`)
 +ex(`<p>Je dois 7,35 € et je donne un billet de 20 €. $20,00 - 7,35 = 12,65$. On me rend 12,65 €.</p>`),
 g(){const b=pick([10,20,50]),p=R(105,b*100-200)/100,[ou]=pick([['À la papeterie'],['À la librairie'],['Au marché'],['À la pharmacie']]);
  return{q:`${ou}, je dois payer ${eu(p)} €. Je donne un billet de ${b} €. Combien me rend-on ?`,s:`Ce que l'on me rend $=$ ce que je donne $-$ ce que je dois.<br>$${b},00 - ${eu(p)} = ${eu(dec(b-p))}$<br><span class="rep">On me rend ${eu(dec(b-p))} €.</span><br>Contrôle : $${eu(p)} + ${eu(dec(b-p))} = ${b}$.`}}},
{k:'Méthode',t:'« De plus que », « de moins que »',h:cadre('Méthode',`1. On met toutes les grandeurs dans la <b>même unité</b> (1 kg $=$ 1 000 g ; 500 g $=$ 0,5 kg).<br>2. On se demande <b>qui a le plus</b> : c'est cela qui donne l'opération, pas le mot « plus » ou « moins » de l'énoncé.`)
 +duo(`<p>Léa a 2,8 kg de fruits. Elle en a 300 g <b>de moins que</b> Tom.<br>Tom en a donc <b>plus</b> que Léa : $2,8 + 0,3 = 3,1$ kg.</p>`,`<p>Léa a 2,8 kg de fruits. Elle en a 300 g <b>de plus que</b> Tom.<br>Tom en a donc <b>moins</b> que Léa : $2,8 - 0,3 = 2,5$ kg.</p>`,'« de moins que »','« de plus que »'),
 g(){const[A,B]=pick([['Nadia','Karim'],['Sophie','Marc'],['Hugo','Inès'],['Claire','Yanis']]),m=R(21,69)/10,g=pick([200,300,400,500,600,800]),moins=R(0,1),r=dec(moins?m+g/1000:m-g/1000),[ou,quoi]=pick([['Chez le primeur','de fruits'],['Au marché','de légumes'],['À la coopérative','de farine']]);
  return{q:`${ou}, ${A} a acheté ${fx(m)} kg ${quoi}. C'est ${g} g de ${moins?'moins':'plus'} que ${B}. Quelle masse ${quoi} ${B} a-t-il ou a-t-elle achetée ?`,s:`Même unité : ${g} g $= ${fx(g/1000)}$ kg.<br>${A} en a ${moins?'moins':'plus'} que ${B}, donc ${B} en a <b>${moins?'plus':'moins'}</b> que ${A} : on ${moins?'ajoute':'retire'} ${fx(g/1000)} kg.<br>$${fx(m)} ${moins?'+':'-'} ${fx(g/1000)} = ${fx(r)}$<br><span class="rep">${B} a acheté ${fx(r)} kg ${quoi}.</span>`}}}
]});

function figDroites(){const L=(x1,y1,x2,y2,n,tx,ty)=>ln(x1,y1,x2,y2,'tr')+tt(tx,ty,n,'s');
  return svg(380,250,L(20,70,360,70,'(d1)',350,62)+L(20,170,360,170,'(d2)',350,162)+L(120,15,120,235,'(d3)',138,26)+L(20,120,360,30,'(d4)',36,104)+L(250,15,250,235,'(d5)',268,26)
   +'<path d="M120,58 h12 v12" class="tr"/><path d="M120,158 h12 v12" class="tr"/><path d="M250,58 h12 v12" class="tr"/>'
   +cx(120,70,'A',-18,-8)+cx(250,70,'B',8,-8)+cx(120,170,'C',-18,20)+cx(250,170,'D',8,20)+cx(209,70,'E',-4,22))}
CH.push({id:'p-droites',th:'P',t:'Parallèles, perpendiculaires, longueurs',d:'Reconnaître des droites parallèles ou perpendiculaires, nommer un point d\'intersection, comparer des longueurs.',p:[
{k:'Définitions',t:'Droites perpendiculaires, droites parallèles',h:cadre('Définitions',`• Deux droites <b>sécantes</b> se coupent en un point : leur <b>point d'intersection</b>.<br>• Deux droites <b>perpendiculaires</b> se coupent en formant un <b>angle droit</b> (codé par un petit carré).<br>• Deux droites <b>parallèles</b> ne se coupent jamais, même si on les prolonge.`)
 +cadre('Propriété',`Si deux droites sont perpendiculaires à une même troisième, alors elles sont <b>parallèles</b> entre elles.`),
 g(){const[q,s]=pick([['Quelles droites sont perpendiculaires à la droite (d3) ?','Les angles droits codés sur la figure montrent que <span class="rep">(d1) et (d2) sont perpendiculaires à (d3)</span>.'],
   ['Quelles droites sont parallèles à la droite (d1) ?','(d1) et (d2) sont toutes deux perpendiculaires à (d3) : <span class="rep">(d2) est parallèle à (d1)</span>.'],
   ['Quelles droites sont parallèles à la droite (d3) ?','(d3) et (d5) sont toutes deux perpendiculaires à (d1) : <span class="rep">(d5) est parallèle à (d3)</span>.'],
   ['Quel est le point d\'intersection des droites (d2) et (d5) ?','On suit (d2) et (d5) : elles se coupent au <span class="rep">point D</span>.'],
   ['Quel est le point d\'intersection des droites (d1) et (d3) ?','On suit (d1) et (d3) : elles se coupent au <span class="rep">point A</span>.'],
   ['La droite (d4) est-elle perpendiculaire à (d1) ? parallèle à (d3) ?','(d4) coupe (d1) sans former d\'angle droit, et elle coupe (d3). <span class="rep">Elle n\'est ni perpendiculaire à (d1) ni parallèle à (d3) : elle est seulement sécante à ces droites.</span>'],
   ['La droite (d5) est-elle perpendiculaire à (d2) ? Justifiez.','(d5) est perpendiculaire à (d1), et (d2) est parallèle à (d1). <span class="rep">Oui : (d5) est aussi perpendiculaire à (d2).</span>']]);
  return{q,fig:figDroites(),s}}},
{k:'Propriété',t:'Comparer des longueurs : le plus court chemin',h:cadre('Propriété',`Le plus court chemin entre deux points est la <b>ligne droite</b>.`)
 +duo(`<p>Si B <b>n'est pas</b> sur le segment $[AC]$, passer par B allonge le chemin :<br>$AC < AB + BC$</p>`,`<p>Si B <b>est</b> sur le segment $[AC]$, passer par B ne change rien :<br>$AC = AB + BC$</p>`,'B hors du segment','B sur le segment'),
 g(){const n=shuf(['A','B','C','D','E','M']).slice(0,3),[a,b,c]=n,al=R(0,1);
  if(R(0,1))return{q:`Les points ${a}, ${b} et ${c} sont placés de sorte que ${b} ${al?'appartient':'n\'appartient pas'} au segment $[${a}${c}]$. Comparez $${a}${c}$ et $${a}${b} + ${b}${c}$ avec le signe qui convient ($<$, $>$ ou $=$).`,s:`${al?`${b} est sur le segment : aller de ${a} à ${c} en passant par ${b}, c'est suivre la ligne droite.`:`${b} n'est pas sur le segment : passer par ${b} est un détour, et la ligne droite est le plus court chemin.`}<br><span class="rep">$${a}${c} ${al?'=':'<'} ${a}${b} + ${b}${c}$</span>`};
  const x=R(3,9),y=R(3,9),z=pick([x+y,x+y-R(1,2),x+y+R(1,3)]);
  return{q:`On donne $${a}${b} = ${x}$ cm et $${b}${c} = ${y}$ cm. La longueur $${a}${c}$ peut-elle être égale à ${z} cm ? Si oui, où se trouve le point ${b} ?`,s:`$${a}${b} + ${b}${c} = ${x} + ${y} = ${x+y}$ cm. La ligne droite est le plus court chemin : $${a}${c}$ ne peut pas dépasser ${x+y} cm.<br><span class="rep">${z>x+y?`Non : ${z} cm dépasse ${x+y} cm.`:z===x+y?`Oui : $${a}${c} = ${a}${b} + ${b}${c}$, le point ${b} est sur le segment $[${a}${c}]$.`:`Oui : ${z} cm est inférieur à ${x+y} cm, le point ${b} n'est pas sur le segment $[${a}${c}]$.`}</span>`}}}
]});

const figRect=(L,l,u)=>svg(300,150,poly([[40,25],[250,25],[250,115],[40,115]])+tt(145,138,L+' '+u,'lb')+tt(258,75,l+' '+u,'s d'));
const figTri=(b,h,c,u)=>svg(300,170,poly([[40,140],[240,140],[40,30]])+'<path d="M40,128 h12 v12" class="tr"/>'+tt(140,162,b+' '+u,'lb')+tt(34,90,h+' '+u,'lb e')+tt(160,78,c+' '+u,'s d'));
const figDisq=(r,u)=>svg(220,170,'<circle cx="110" cy="85" r="70" class="pg"/>'+ln(110,85,180,85,'tr')+cx(110,85,'O',-18,-6)+tt(145,78,r+' '+u,'lb'));
CH.push({id:'p-aires',th:'P',t:'Périmètre et aire',d:'Calculer le périmètre et l\'aire d\'un rectangle, d\'un carré, d\'un triangle rectangle, d\'un disque.',p:[
{k:'Formules',t:'Rectangle et carré',h:cadre('À retenir',`Le <b>périmètre</b> est la longueur du contour (en cm, m…). L'<b>aire</b> est la mesure de la surface (en cm², m²…).`)
 +tab([['Figure','Périmètre','Aire'],['Rectangle de longueur $L$ et de largeur $l$','$2 * (L + l)$','$L * l$'],['Carré de côté $c$','$4 * c$','$c * c$']])
 +ex(`<p>Rectangle de 7 cm sur 4 cm : périmètre $2 * (7 + 4) = 22$ cm ; aire $7 * 4 = 28$ cm².</p>`),
 g(){const u=pick(['cm','m']);if(R(0,2)===0){const c=R(3,12);return{q:`Calculez le périmètre et l'aire d'un carré de côté ${c} ${u}.`,fig:svg(200,150,poly([[50,20],[150,20],[150,120],[50,120]])+tt(100,142,c+' '+u,'lb')),s:`Périmètre : $4 * ${c} = ${4*c}$.<br>Aire : $${c} * ${c} = ${c*c}$.<br><span class="rep">Périmètre : ${4*c} ${u} ; aire : ${c*c} ${u}².</span>`}}
  const l=R(2,9),L=l+R(1,8);return{q:`Calculez le périmètre et l'aire de ce rectangle.`,fig:figRect(L,l,u),s:`Périmètre : $2 * (${L} + ${l}) = 2 * ${L+l} = ${2*(L+l)}$.<br>Aire : $${L} * ${l} = ${L*l}$.<br><span class="rep">Périmètre : ${2*(L+l)} ${u} ; aire : ${L*l} ${u}².</span>`}}},
{k:'Formules',t:'Triangle rectangle',h:cadre('À retenir',`• <b>Périmètre</b> : on additionne les longueurs des trois côtés.<br>• <b>Aire</b> : un triangle rectangle est la <b>moitié d'un rectangle</b>. Aire $= ${fr('produit des deux côtés de l\'angle droit',2)}$.`)
 +ex(`<p>Côtés de l'angle droit 3 cm et 4 cm, troisième côté 5 cm : périmètre $3 + 4 + 5 = 12$ cm ; aire $${fr('3 * 4',2)} = 6$ cm².</p>`),
 g(){const[a,b,c]=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]]),u=pick(['cm','m']);
  return{q:`Calculez le périmètre et l'aire de ce triangle rectangle.`,fig:figTri(b,a,c,u),s:`Périmètre : $${a} + ${b} + ${c} = ${a+b+c}$.<br>Aire : $${fr(a+' * '+b,2)} = ${fr(a*b,2)} = ${a*b/2}$.<br><span class="rep">Périmètre : ${a+b+c} ${u} ; aire : ${fx(a*b/2)} ${u}².</span>`}}},
{k:'Formules',t:'Cercle et disque',h:cadre('À retenir',`Pour un cercle de rayon $r$ :<br>• <b>Périmètre</b> (longueur du cercle) $= 2 * π * r$.<br>• <b>Aire</b> du disque $= π * r * r$.<br>Le nombre $π$ vaut environ 3,14. On donne d'abord la valeur exacte, avec $π$, puis une valeur approchée.`)
 +ex(`<p>Rayon 5 cm : périmètre $2 * π * 5 = 10π ~= 31,4$ cm ; aire $π * 5 * 5 = 25π ~= 78,5$ cm².</p>`),
 g(){const r=pick([1,2,3,4,5,10,20]),u=pick(['cm','m']);
  return{q:`Calculez le périmètre et l'aire de ce disque de rayon ${r} ${u} : valeur exacte, puis valeur approchée avec $π ~= 3,14$.`,fig:figDisq(r,u),s:`Périmètre : $2 * π * ${r} = ${2*r}π ~= ${2*r} * 3,14 = ${fx(dec(2*r*3.14))}$.<br>Aire : $π * ${r} * ${r} = ${r*r===1?'':r*r}π ~= ${r*r} * 3,14 = ${fx(dec(r*r*3.14))}$.<br><span class="rep">Périmètre : environ ${fx(dec(2*r*3.14))} ${u} ; aire : environ ${fx(dec(r*r*3.14))} ${u}².</span>`}}}
]});

CH.push({id:'p-durees',th:'P',t:'Durées',d:'Additionner des durées, convertir des secondes, passer des heures et minutes aux heures décimales.',p:[
{k:'Savoir-faire',t:'Additionner des durées',h:cadre('À retenir',`1 h $=$ 60 min ; 1 min $=$ 60 s. On additionne les heures entre elles et les minutes entre elles. Si l'on obtient <b>60 minutes ou plus</b>, on les échange contre 1 heure.`)
 +duo(`<p>2 h 20 min $+$ 1 h 25 min<br>$= 3$ h 45 min</p>`,`<p>1 h 45 min $+$ 2 h 35 min $= 3$ h 80 min<br>80 min $=$ 1 h 20 min, donc 4 h 20 min</p>`,'Moins de 60 minutes','60 minutes ou plus'),
 g(){const h1=R(1,5),h2=R(1,5),m1=pick([10,15,20,25,30,35,40,45,50,55]),m2=pick([10,15,20,25,30,35,40,45,50,55]),t=m1+m2;
  return{q:`Calculez : ${hm(h1,m1)} $+$ ${hm(h2,m2)}`,s:`Heures : $${h1} + ${h2} = ${h1+h2}$. Minutes : $${m1} + ${m2} = ${t}$.<br>${t>=60?`${t} min $=$ 60 min $+$ ${t-60} min $=$ 1 h ${t-60} min : on ajoute 1 heure.<br>`:''}<span class="rep">${hm(h1+h2+(t>=60?1:0),t%60)}</span>`}}},
{k:'Savoir-faire',t:'Convertir des secondes en heures, minutes, secondes',h:cadre('Méthode',`On fait des <b>divisions euclidiennes par 60</b>.<br>1. Secondes ÷ 60 : le quotient donne les minutes, le reste les secondes.<br>2. Si les minutes dépassent 60, minutes ÷ 60 : le quotient donne les heures, le reste les minutes.`)
 +ex(`<p>1 517 s : $1 517 = 60 * 25 + 17$, soit 25 min 17 s.</p>`),
 g(){const h=R(0,2),m=R(1,59),s=R(1,59),T=h*3600+m*60+s,M=h*60+m;
  return{q:`Convertissez ${fx(T)} s en ${h?'heures, ':''}minutes et secondes.`,s:`$${fx(T)} = 60 * ${M} + ${s}$ : ${M} min ${s} s.${h?`<br>$${M} = 60 * ${h} + ${m}$ : ${h} h ${m} min.`:''}<br><span class="rep">${fx(T)} s $=$ ${hms(T)}</span>`}}},
{k:'Savoir-faire',t:'Heures et minutes, heures décimales',h:cadre('Attention',`Une heure compte <b>60 minutes</b>, pas 100 : 1 h 30 min ne s'écrit pas 1,3 h, et 1,5 h ne vaut pas 1 h 50 min.<br>On utilise le tableau à quatre cases : 60 minutes en face de 1 heure.`)
 +duo(t4([[12,null],[60,1]],HD,RD)+`<p>$${fr('12 * 1',60)} = 0,2$ : 2 h 12 min $= 2,2$ h.</p>`,t4([[null,0.4],[60,1]],HD,RD)+`<p>$${fr('0,4 * 60',1)} = 24$ : 0,4 h $=$ 24 min.</p>`,'Des minutes vers les heures','Des heures vers les minutes'),
 g(){const L=[[6,0.1],[12,0.2],[15,0.25],[18,0.3],[24,0.4],[30,0.5],[36,0.6],[45,0.75],[48,0.8],[54,0.9]],[m,x]=pick(L),h=R(1,6),[m2,x2]=pick(L),h2=R(0,3);
  return{q:`a) Écrivez ${hm(h,m)} en heures, sous la forme d'un nombre décimal.<br>b) Écrivez $${fx(h2+x2)}$ h en ${h2?'heures et ':''}minutes.`,s:duo(t4([[m,null],[60,1]],HD,RD)+`$${fr(m+' * 1',60)} = ${fx(x)}$ : ${m} min $= ${fx(x)}$ h.<br><span class="rep">${hm(h,m)} $= ${fx(h+x)}$ h</span>`,t4([[null,x2],[60,1]],HD,RD)+`$${fr(fx(x2)+' * 60',1)} = ${m2}$ : $${fx(x2)}$ h $=$ ${m2} min.<br><span class="rep">$${fx(h2+x2)}$ h $=$ ${h2?hm(h2,m2):m2+' min'}</span>`,'a) Des minutes vers les heures','b) Des heures vers les minutes')}}}
]});

CH.push({id:'p-tableaux',th:'P',t:'Lire et remplir un tableau',d:'Lire des données dans un tableau, remplir un tableau à double entrée à partir d\'un texte, calculer les totaux.',p:[
{k:'Savoir-faire',t:'Lire des données dans un tableau',h:cadre('Méthode',`Un tableau met en face deux séries de données : chaque <b>colonne</b> associe une valeur de la première ligne à une valeur de la deuxième. Pour répondre, on cherche la valeur dans une ligne et on lit ce qui se trouve dans la même colonne.`),
 g(){const J=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];let v;do v=shuf([24,27,31,35,38,42,46,49,53,57,61,64,68,72]).slice(0,7);while(false);const mx=Math.max(...v),mn=Math.min(...v),i=R(0,6);
  return{q:`Une boutique a noté le nombre de clients de chaque jour d'une semaine.`+tab([['Jour',...J],['Clients',...v.map(String)]],'h1')+`a) Quel jour a-t-on compté ${v[i]} clients ?<br>b) Quel jour y a-t-il eu le plus de clients ?<br>c) Quel jour y en a-t-il eu le moins ?`,s:`a) ${v[i]} se trouve dans la colonne du <b>${J[i]}</b>.<br>b) La plus grande valeur est ${mx} : c'est le <b>${J[v.indexOf(mx)]}</b>.<br>c) La plus petite valeur est ${mn} : c'est le <b>${J[v.indexOf(mn)]}</b>.`}}},
{k:'Savoir-faire',t:'Remplir un tableau à double entrée',h:cadre('Méthode',`1. On lit le texte phrase par phrase et on range chaque nombre dans la case qui croise <b>la bonne ligne et la bonne colonne</b>. Une information absente du texte vaut 0.<br>2. On calcule le total de chaque ligne et de chaque colonne.<br>3. Contrôle : la somme des totaux des lignes est égale à la somme des totaux des colonnes.`),
 g(){const N=shuf(['Claire','Yanis','Sophie','Karim','Nadia','Hugo']).slice(0,3),F=['poires','oranges','kiwis','pêches'],v=N.map(()=>F.map(()=>R(1,10)));v[2][R(0,3)]=0;
  const ph=N.map((n,i)=>n+' rapporte '+shuf(F.map((f,j)=>[v[i][j],f])).filter(x=>x[0]>0).map(x=>x[0]+' '+(x[0]>1?x[1]:x[1].slice(0,-1))).join(', ')+'.').join(' ');
  const tl=v.map(l=>l.reduce((a,b)=>a+b,0)),tc=F.map((f,j)=>v[0][j]+v[1][j]+v[2][j]),tot=tl.reduce((a,b)=>a+b,0),H=['',...F.map(f=>f[0].toUpperCase()+f.slice(1)),'TOTAL'];
  const mxl=Math.max(...tl),mxc=Math.max(...tc);
  return{q:`Trois amis reviennent du verger. ${ph}<br>a) Remplissez le tableau.`+tab([H,...N.map(n=>[n,'…','…','…','…','…']),['TOTAL','…','…','…','…','…']],'h1')+`b) Combien de fruits ont-ils rapportés en tout ?<br>c) Qui a rapporté le plus de fruits ? Quel fruit a été rapporté en plus grande quantité ?`,
   s:`a)`+tab([H,...N.map((n,i)=>[n,...v[i].map(String),''+tl[i]]),['TOTAL',...tc.map(String),''+tot]],'h1')+`b) <span class="rep">${tot} fruits en tout.</span> Contrôle : $${tl.join(' + ')} = ${tot}$ et $${tc.join(' + ')} = ${tot}$.<br>c) Le plus grand total de ligne est ${mxl} : <b>${N.filter((n,i)=>tl[i]===mxl).join(' et ')}</b>. Le plus grand total de colonne est ${mxc} : <b>les ${F.filter((f,j)=>tc[j]===mxc).join(' et les ')}</b>.`}}}
]});

CH.push({id:'p-proportionnalite',th:'P',t:'Proportionnalité : première approche',d:'Comprendre une situation de proportionnalité sur des exemples simples, et reconnaître une situation qui n\'en est pas une.',p:[
{k:'À comprendre',t:'Deux fois plus, trois fois plus, prix d\'un kilogramme',h:cadre('À retenir',`Quand le prix est <b>proportionnel</b> à la quantité :<br>• si l'on achète <b>2 fois plus</b>, on paie 2 fois plus ; 3 fois plus, on paie 3 fois plus ;<br>• on peut toujours chercher le prix d'<b>une</b> unité (1 kg, 1 litre, 1 objet), puis le multiplier par la quantité voulue.`)
 +ex(`<p>4 kg de pommes de terre coûtent 6 €.<br>8 kg, c'est 2 fois plus : $6 * 2 = 12$ €.<br>1 kg coûte $6 : 4 = 1,50$ €. Donc 3 kg coûtent $3 * 1,50 = 4,50$ €.</p>`),
 g(){const n=pick([2,3,4,5]),pu=pick([1.2,1.5,1.8,2,2.4,2.5,3,3.5,4]),m=pick([2,3]),[quoi,u]=pick([['de tomates','kg'],['de poires','kg'],['de farine','kg'],['de jus de fruits','L'],['de lessive','L']]),P=dec(n*pu);let a,b;do{a=R(2,7);b=R(2,9)}while(a===n||b===n||a===b||a===n*m||b===n*m);
  return{q:`${n} ${u} ${quoi} coûtent ${eu(P)} €. Le prix est proportionnel à la quantité.<br>a) Combien coûtent ${n*m} ${u} ?<br>b) Combien coûte 1 ${u} ?<br>c) Combien coûtent ${a} ${u} ? et ${b} ${u} ?`,s:`a) ${n*m} ${u}, c'est ${m} fois plus que ${n} ${u} : $${eu(P)} * ${m} = ${eu(dec(P*m))}$. <span class="rep">${eu(dec(P*m))} €</span><br>b) $${eu(P)} : ${n} = ${eu(pu)}$. <span class="rep">1 ${u} coûte ${eu(pu)} €.</span><br>c) $${a} * ${eu(pu)} = ${eu(dec(a*pu))}$ et $${b} * ${eu(pu)} = ${eu(dec(b*pu))}$. <span class="rep">${eu(dec(a*pu))} € et ${eu(dec(b*pu))} €</span>`}}},
{k:'Attention',t:'Proportionnel ou pas ? Le piège de la carte',h:cadre('À retenir',`Une situation est proportionnelle seulement si <b>doubler</b> la quantité <b>double</b> le prix (et de même pour tripler, etc.).<br>Dès qu'il y a une <b>somme fixe</b> à payer au départ (une carte, un abonnement, des frais), le prix n'est <b>plus proportionnel</b> au nombre de séances.`)
 +duo(`<p>Une entrée coûte 3 €.<br>2 entrées : 6 € ; 4 entrées : 12 €.<br>Deux fois plus d'entrées, prix deux fois plus grand.</p>`,`<p>Une carte à 8 €, puis 3 € par entrée.<br>2 entrées : $8 + 6 = 14$ € ; 4 entrées : $8 + 12 = 20$ €.<br>Deux fois plus d'entrées, mais 20 n'est pas le double de 14.</p>`,'Proportionnel','Pas proportionnel'),
 g(){const c=pick([5,8,10,12,15,20]),s=pick([2,3,4,5]),k=R(2,3),[lieu,sea]=pick([['une salle de sport','séance'],['une piscine','entrée'],['un cinéma','séance'],['une patinoire','entrée'],['un mur d\'escalade','séance']]),f=n=>c+s*n;
  return{q:`Pour aller dans ${lieu}, j'achète une carte à ${c} €, puis je paie ${s} € par ${sea}.<br>a) Combien ai-je payé en tout si j'y vais ${k} fois ? ${k+1} fois ? ${2*k} fois ?<br>b) Est-ce une situation de proportionnalité ? Justifiez.`,s:`a) ${[k,k+1,2*k].map(n=>`${n} fois : $${c} + ${n} * ${s} = ${f(n)}$ €`).join(' ; ')}.<br>b) ${2*k} fois, c'est 2 fois plus que ${k} fois. Si le prix était proportionnel, on paierait $${f(k)} * 2 = ${2*f(k)}$ €, or on paie ${f(2*k)} €.<br><span class="rep">Ce n'est pas une situation de proportionnalité, à cause de la carte à ${c} €, payée une seule fois.</span>`}}}
]});
