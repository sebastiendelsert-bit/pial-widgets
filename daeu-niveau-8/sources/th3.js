/* ===== TRONC COMMUN 3 : calcul littéral, équations, systèmes, fonctions affines ===== */
const aff=(a,b,v='x')=>a===0?fx(b):tx(a,v)+(b===0?'':' '+sg(b));               /* ax + b */
const tri=(a,b,c)=>tx(a,'x^2')+(b===0?'':' '+stx(b))+(c===0?'':' '+sg(c));     /* ax² + bx + c */
const opn=b=>b>0?`On soustrait ${fx(b)} aux deux membres`:`On ajoute ${fx(-b)} aux deux membres`;
const opx=(c,v='x')=>c>0?`On soustrait $${tx(c,v)}$ aux deux membres`:`On ajoute $${tx(-c,v)}$ aux deux membres`;
/* fin de résolution de kx = r */
const finx=(k,r,v='x')=>k===1?'':(k===-1?`On multiplie les deux membres par $-1$ : `:`On divise les deux membres par $${fx(k)}$ : `)+`$${v} = ${frs(r,k)}$<br>`;
const REGLE=cadre('Règle',`On ne modifie pas une égalité :<br>• en <b>ajoutant ou en soustrayant un même nombre</b> à ses deux membres ;<br>• en <b>multipliant ou en divisant ses deux membres par un même nombre non nul</b>.`);
/* double distributivité : le match, tableau à double entrée avec les signes */
const sgt=(k,v)=>'$'+(k<0?'- ':'+ ')+(v?tx(Math.abs(k),v):fx(Math.abs(k)))+'$';
const match=(a,b,c,d)=>tab([['$*$',sgt(c,'x'),sgt(d)],[sgt(a,'x'),sgt(a*c,'x^2'),sgt(a*d,'x')],[sgt(b),sgt(b*c,'x'),sgt(b*d)]],'h1');
const match1=(k,a,b)=>tab([['$*$',sgt(a,'x'),sgt(b)],[sgt(k),sgt(k*a,'x'),sgt(k*b)]],'h1');
CH.push({id:'litteral',th:'C',t:'Calcul littéral',d:'Réduire, développer, factoriser une expression ; identités remarquables.',p:[
{k:'Savoir-faire',t:'Réduire une expression',h:cadre('À retenir',`Réduire une expression, c'est regrouper les termes <b>de même nature</b> : les termes en $x$ ensemble, les nombres ensemble, les termes en $x^2$ ensemble. On ne peut pas ajouter $3x$ et 5.`)
 +cadre('Des choux et des fleurs',`Des choux plus des fleurs, ça ne fait pas des choux-fleurs : 3 choux $+$ 5 fleurs restent 3 choux et 5 fleurs. De même, $3x + 5$ ne se réduit pas.<br>En revanche, 3 choux $+$ 2 choux font 5 choux : $3x + 2x = 5x$.`)
 +ex(calc('A',['3x - 5 + 2x + 8','3x + 2x - 5 + 8','5x + 3'])),
 g(){const a=nz(-9,9),b=nz(-12,12),c=nz(-9,9),d=nz(-12,12);
  return{q:`Réduisez : $A = ${tx(a)} ${sg(b)} ${stx(c)} ${sg(d)}$.`,s:calc('A',[`${tx(a)} ${sg(b)} ${stx(c)} ${sg(d)}`,`${tx(a)} ${stx(c)} ${sg(b)} ${sg(d)}`,aff(a+c,b+d)])+`<span class="rep">$A = ${aff(a+c,b+d)}$</span>`}}},
{k:'Savoir-faire',t:'Développer avec la distributivité simple',h:cadre('Propriété',`$k(a + b) = ka + kb$ et $k(a - b) = ka - kb$.<br>Développer, c'est transformer un <b>produit</b> en <b>somme</b>.`)
 +cadre('Le match',`La première équipe n'a qu'<b>un seul joueur</b>, $k$. Dans la deuxième équipe, on a $a$ et $b$. Le joueur $k$ joue contre $a$, puis contre $b$ : 2 matchs, donc 2 produits.`
  +tab([['$*$','$a$','$b$'],['$k$','$k * a$','$k * b$']],'h1')
  +`Ensuite, chaque joueur entre sur le terrain <b>avec son signe</b>. À chaque intersection, on écrit le produit en appliquant la règle des signes. Pour $-3(2x - 5)$ :`
  +match1(-3,2,-5)+`On additionne les deux cases : $-6x + 15$.`)
 +ex(calc('B',['-3(2x - 5)','-3 * 2x - 3 * (-5)','-6x + 15'])),
 g(){const k=pick([-9,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8]),a=nz(-9,9),b=nz(-9,9);
  return{q:`Développez : $B = ${fx(k)}(${aff(a,b)})$.`,s:calc('B',[`${fx(k)}(${aff(a,b)})`,`${fx(k)} * ${a<0?'('+tx(a)+')':tx(a)} ${k<0?'-':'+'} ${Math.abs(k)} * ${P(b)}`,aff(k*a,k*b)])+`<span class="rep">$B = ${aff(k*a,k*b)}$</span><br>Le match, avec les signes :`+match1(k,a,b)}}},
{k:'Savoir-faire',t:'Développer avec la double distributivité',h:cadre('Propriété',`$(a + b)(c + d) = ac + ad + bc + bd$.<br>Chaque terme de la première parenthèse multiplie chaque terme de la seconde : 4 produits, puis on réduit.`)
 +cadre('Le match',`Chaque parenthèse est une équipe. Dans la première équipe, on a $a$ et $b$ ; dans la deuxième, $c$ et $d$. Chaque joueur de la première équipe rencontre chaque joueur de la deuxième : $a$ joue contre $c$, $a$ joue contre $d$, $b$ joue contre $c$, $b$ joue contre $d$. Cela fait 4 matchs, donc 4 produits.`
  +tab([['$*$','$c$','$d$'],['$a$','$a * c$','$a * d$'],['$b$','$b * c$','$b * d$']],'h1')
  +`Ensuite, chaque joueur entre sur le terrain <b>avec son signe</b>. À chaque intersection d'une ligne et d'une colonne, on écrit le produit en appliquant la règle des signes. Pour $(2x + 3)(x - 4)$ :`
  +match(2,3,1,-4)+`On additionne les quatre cases : $2x^2 - 8x + 3x - 12 = 2x^2 - 5x - 12$.`)
 +ex(calc('C',['(2x + 3)(x - 4)','2x * x + 2x * (-4) + 3 * x + 3 * (-4)','2x^2 - 8x + 3x - 12','2x^2 - 5x - 12'])),
 g(){const a=R(1,5),b=nz(-9,9),c=R(1,4),d=nz(-9,9);
  return{q:`Développez et réduisez : $C = (${aff(a,b)})(${aff(c,d)})$.`,s:calc('C',[`(${aff(a,b)})(${aff(c,d)})`,`${tx(a)} * ${tx(c)} + ${tx(a)} * ${P(d)} ${sg(b)} * ${tx(c)} ${sg(b)} * ${P(d)}`,`${tx(a*c,'x^2')} ${stx(a*d)} ${stx(b*c)} ${sg(b*d)}`,tri(a*c,a*d+b*c,b*d)])+`<span class="rep">$C = ${tri(a*c,a*d+b*c,b*d)}$</span><br>Le match, avec les signes :`+match(a,b,c,d)}}},
{k:'Savoir-faire',t:'Factoriser avec un facteur commun',h:cadre('Propriété',`$ka + kb = k(a + b)$.<br>Factoriser, c'est transformer une <b>somme</b> en <b>produit</b>. On repère le facteur commun à tous les termes. On contrôle en redéveloppant.`)
 +cadre('Méthode',`1. Dans chaque terme, on écrit le facteur commun suivi du signe $*$ et on l'<b>entoure</b>.<br>2. Le facteur entouré s'écrit une seule fois, devant des parenthèses.<br>3. Dans les parenthèses, on recopie ce qui n'était pas entouré.`)
 +ex(calc('A',['12x + 18','⦅6 *⦆ ⟪2x⟫ + ⦅6 *⦆ ⟪3⟫','⦅6 *⦆ ⟮⟪2x + 3⟫⟯'])+calc('B',['5x^2 - 3x','⦅x *⦆ ⟪5x⟫ - ⦅x *⦆ ⟪3⟫','⦅x *⦆ ⟮⟪5x - 3⟫⟯'])+`On écrit ensuite $A = 6(2x + 3)$ et $B = x(5x - 3)$.`),
 g(){if(R(0,1)){let a,b;do{a=R(1,7);b=nz(-9,9)}while(gcd(a,b)>1);const k=R(2,9);return{q:`Factorisez : $D = ${aff(k*a,k*b)}$.`,s:calc('D',[aff(k*a,k*b),`⦅${k} *⦆ ⟪${tx(a)}⟫ ${b<0?'-':'+'} ⦅${k} *⦆ ⟪${Math.abs(b)}⟫`,`⦅${k} *⦆ ⟮⟪${aff(a,b)}⟫⟯`])+`<span class="rep">$D = ${k}(${aff(a,b)})$</span><br>Contrôle : en développant, on retrouve $${aff(k*a,k*b)}$.`}}
  const a=R(2,9),b=nz(-9,9);return{q:`Factorisez : $D = ${tx(a,'x^2')} ${stx(b)}$.`,s:calc('D',[`${tx(a,'x^2')} ${stx(b)}`,`⦅x *⦆ ⟪${tx(a)}⟫ ${b<0?'-':'+'} ⦅x *⦆ ⟪${Math.abs(b)}⟫`,`⦅x *⦆ ⟮⟪${aff(a,b)}⟫⟯`])+`<span class="rep">$D = x(${aff(a,b)})$</span><br>Contrôle : en développant, on retrouve $${tx(a,'x^2')} ${stx(b)}$.`}}},
{k:'Formules',t:'Les identités remarquables',h:cadre('À connaître',`$(a + b)^2 = a^2 + 2ab + b^2$<br>$(a - b)^2 = a^2 - 2ab + b^2$<br>$(a + b)(a - b) = a^2 - b^2$`)
 +ex(calc('E',['(3x - 4)^2','(3x)^2 - 2 * 3x * 4 + 4^2','9x^2 - 24x + 16'])+`Le terme du milieu, le <b>double produit</b>, est celui qu'on oublie le plus souvent.`),
 g(){const a=R(1,6),b=R(1,9),f=R(1,3),A=a===1?'x':`(${a}x)`;
  if(f===3)return{q:`Développez : $E = (${aff(a,b)})(${aff(a,-b)})$.`,s:`On reconnaît $(a + b)(a - b) = a^2 - b^2$ avec $a = ${tx(a)}$ et $b = ${b}$.`+calc('E',[`(${aff(a,b)})(${aff(a,-b)})`,`${A}^2 - ${b}^2`,`${tx(a*a,'x^2')} - ${b*b}`])+`<span class="rep">$E = ${tx(a*a,'x^2')} - ${b*b}$</span>`};
  const s=f===1?'+':'-';return{q:`Développez : $E = (${tx(a)} ${s} ${b})^2$.`,s:`On reconnaît $(a ${s} b)^2 = a^2 ${s} 2ab + b^2$ avec $a = ${tx(a)}$ et $b = ${b}$.`+calc('E',[`(${tx(a)} ${s} ${b})^2`,`${A}^2 ${s} 2 * ${tx(a)} * ${b} + ${b}^2`,`${tx(a*a,'x^2')} ${s} ${2*a*b}x + ${b*b}`])+`<span class="rep">$E = ${tx(a*a,'x^2')} ${s} ${2*a*b}x + ${b*b}$</span>`}}},
{k:'Savoir-faire',t:'Factoriser avec une identité remarquable',h:cadre('Méthode',`On lit les identités de droite à gauche :<br>$a^2 - b^2 = (a + b)(a - b)$ ; &nbsp; $a^2 + 2ab + b^2 = (a + b)^2$ ; &nbsp; $a^2 - 2ab + b^2 = (a - b)^2$.<br>On cherche d'abord les deux carrés, puis on vérifie le double produit.`)
 +ex(`<p>$25x^2 - 9 = (5x)^2 - 3^2 = (5x + 3)(5x - 3)$.<br>$x^2 + 10x + 25 = x^2 + 2 * x * 5 + 5^2 = (x + 5)^2$.</p>`),
 g(){const a=R(1,7),b=R(1,9),A=a===1?'x':`(${a}x)`;
  if(R(0,1))return{q:`Factorisez : $F = ${tx(a*a,'x^2')} - ${b*b}$.`,s:calc('F',[`${tx(a*a,'x^2')} - ${b*b}`,`${A}^2 - ${b}^2`,`(${aff(a,b)})(${aff(a,-b)})`])+`<span class="rep">$F = (${aff(a,b)})(${aff(a,-b)})$</span>`};
  const s=pick(['+','-']);return{q:`Factorisez : $F = ${tx(a*a,'x^2')} ${s} ${2*a*b}x + ${b*b}$.`,s:`Les carrés : $${tx(a*a,'x^2')} = ${A}^2$ et $${b*b} = ${b}^2$. Double produit : $2 * ${tx(a)} * ${b} = ${2*a*b}x$, c'est bien le terme du milieu.`+calc('F',[`${A}^2 ${s} 2 * ${tx(a)} * ${b} + ${b}^2`,`(${tx(a)} ${s} ${b})^2`])+`<span class="rep">$F = (${tx(a)} ${s} ${b})^2$</span>`}}}
]});

CH.push({id:'equations',th:'C',t:'Mettre un problème en équation',d:'Traduire une situation par une équation : choisir l\'inconnue, écrire les expressions, écrire l\'égalité, vérifier un nombre.',p:[
{k:'Savoir-faire',t:'Traduire une phrase par une expression',h:cadre('À retenir',`On choisit une lettre, souvent $x$, pour le nombre que l'on ne connaît pas. Chaque morceau de phrase se traduit par une opération.`)
 +tab([['En français','En mathématiques'],['le double de $x$','$2x$'],['le triple de $x$','$3x$'],['la moitié de $x$',`$${fr('x',2)}$`],['$x$ augmenté de 5','$x + 5$'],['$x$ diminué de 5','$x - 5$'],['la somme de $x$ et de 5, multipliée par 3','$3(x + 5)$'],['le prix de $x$ articles à 4 € l\'un','$4x$']])
 +ex(`<p>« Le triple d'un nombre, diminué de 7 » : si $x$ est ce nombre, on écrit $3x - 7$.</p><p>« Le triple de la différence entre un nombre et 7 » : on écrit $3(x - 7)$. Les parenthèses changent tout.</p>`),
 g(){const f=R(1,7),k=R(2,9),b=R(2,15),M=['','','le double','le triple','le quadruple','le quintuple','six fois','sept fois','huit fois','neuf fois'],mul=k=>k<=5?M[k]+' de $x$':M[k]+' $x$';
  const fin=(e,c)=>`<span class="rep">$${e}$</span>`+(c?'<br>'+c:'');
  if(f===1)return{q:`$x$ désigne un nombre. Traduisez par une expression : « ${mul(k)}, augmenté de ${b} ».`,s:`${mul(k)[0].toUpperCase()+mul(k).slice(1)} : $${tx(k)}$. Augmenté de ${b} : on ajoute ${b}.<br>`+fin(`${tx(k)} + ${b}`)};
  if(f===2)return{q:`$x$ désigne un nombre. Traduisez par une expression : « ${mul(k)}, diminué de ${b} ».`,s:`${mul(k)[0].toUpperCase()+mul(k).slice(1)} : $${tx(k)}$. Diminué de ${b} : on soustrait ${b}.<br>`+fin(`${tx(k)} - ${b}`)};
  if(f===3)return{q:`$x$ désigne un nombre. Traduisez par une expression : « la somme de $x$ et de ${b}, multipliée par ${k} ».`,s:`La somme se calcule d'abord : on la met entre parenthèses, $(x + ${b})$.<br>`+fin(`${k}(x + ${b})`,`Sans les parenthèses, $${k}x + ${b}$ voudrait dire « ${mul(k)}, augmenté de ${b} ».`)};
  if(f===4)return{q:`$x$ désigne un nombre. Traduisez par une expression : « la différence entre $x$ et ${b}, multipliée par ${k} ».`,s:`La différence se calcule d'abord : on la met entre parenthèses, $(x - ${b})$.<br>`+fin(`${k}(x - ${b})`)};
  if(f===5)return{q:`Un article coûte $x$ euros. Exprimez en fonction de $x$ le prix de ${k} articles, auquel on ajoute ${b} € de livraison.`,s:`${k} articles à $x$ € : $${tx(k)}$. On ajoute la livraison.<br>`+fin(`${tx(k)} + ${b}`)};
  if(f===6)return{q:`La largeur d'un rectangle mesure $x$ mètres. Sa longueur mesure ${b} m de plus. Exprimez son périmètre en fonction de $x$.`,s:`Longueur : $x + ${b}$. Périmètre : $2 * (x + x + ${b})$.<br>`+fin(`2(2x + ${b})`,`En développant : $4x + ${2*b}$.`)};
  return{q:`Léa a $x$ ans. Son père a ${b+20} ans de plus qu'elle. Exprimez en fonction de $x$ la somme de leurs deux âges.`,s:`Âge du père : $x + ${b+20}$. Somme : $x + (x + ${b+20})$.<br>`+fin(`2x + ${b+20}`)}}},
{k:'Méthode',t:'Écrire l\'équation d\'un problème',h:cadre('Les trois étapes',`1. <b>Choisir l'inconnue</b> : écrire ce que représente $x$, avec son unité.<br>2. <b>Écrire les expressions</b> : traduire chaque quantité de l'énoncé en fonction de $x$.<br>3. <b>Écrire l'égalité</b> : repérer dans l'énoncé les deux quantités qui sont égales. On obtient l'équation.`)
 +ex(`<p>Un père a 30 ans de plus que sa fille ; à eux deux ils ont 54 ans.</p><p>1. Soit $x$ l'âge de la fille, en années.<br>2. L'âge du père est $x + 30$. La somme des âges est $x + (x + 30)$.<br>3. Cette somme vaut 54 : $x + (x + 30) = 54$, soit $2x + 30 = 54$.</p>`),
 g(){const f=R(1,5),C=' Écrivez une équation qui traduit cette situation. On ne demande pas de la résoudre.',eq=e=>`<span class="rep">$${e}$</span>`;
  if(f===1){const l=R(4,25),k=R(2,15),P2=2*(2*l+k);return{q:`Un terrain rectangulaire a un périmètre de ${P2} m. Sa longueur mesure ${k} m de plus que sa largeur.`+C,s:`1. Soit $x$ la largeur, en mètres.<br>2. La longueur est $x + ${k}$. Le périmètre est $2(x + x + ${k})$.<br>3. Le périmètre vaut ${P2} : $2(x + x + ${k}) = ${P2}$.<br>`+eq(`4x + ${2*k} = ${P2}`)}}
  if(f===2){const a=pick([18,20,24,25,30]),u=pick([3,4,5,6]),v=u+pick([3,4,5,6]);return{q:`Un club propose deux formules. Formule A : ${v} € la séance. Formule B : une carte à ${a} € puis ${u} € la séance. On cherche le nombre de séances pour lequel on paie le même prix avec les deux formules.`+C,s:`1. Soit $x$ le nombre de séances.<br>2. Prix avec la formule A : $${v}x$. Prix avec la formule B : $${u}x + ${a}$.<br>3. Les deux prix sont égaux.<br>`+eq(`${v}x = ${u}x + ${a}`)}}
  if(f===3){const n=R(8,60),S=3*n+3;return{q:`La somme de trois nombres entiers consécutifs est ${S}.`+C,s:`1. Soit $x$ le plus petit des trois nombres.<br>2. Les deux autres sont $x + 1$ et $x + 2$. Leur somme est $x + (x + 1) + (x + 2)$.<br>3. Cette somme vaut ${S}.<br>`+eq(`3x + 3 = ${S}`)}}
  if(f===4){const k=R(22,34),x0=R(5,20),S=2*x0+k;return{q:`Une mère a ${k} ans de plus que son fils. À eux deux, ils ont ${S} ans.`+C,s:`1. Soit $x$ l'âge du fils, en années.<br>2. L'âge de la mère est $x + ${k}$. La somme des âges est $x + (x + ${k})$.<br>3. Cette somme vaut ${S}.<br>`+eq(`2x + ${k} = ${S}`)}}
  const k=R(2,6),b=R(3,12),x0=R(3,15),r=k*x0+b;return{q:`Je pense à un nombre. Je le multiplie par ${k}, puis j'ajoute ${b}. Je trouve ${r}.`+C,s:`1. Soit $x$ le nombre auquel je pense.<br>2. Je le multiplie par ${k} : $${tx(k)}$. J'ajoute ${b} : $${tx(k)} + ${b}$.<br>3. Le résultat vaut ${r}.<br>`+eq(`${tx(k)} + ${b} = ${r}`)}}},
{k:'Savoir-faire',t:'Vérifier qu\'un nombre convient',h:cadre('Définition',`Un nombre est <b>solution</b> d'une équation s'il rend l'égalité vraie. Pour le savoir, on remplace $x$ par ce nombre dans <b>chaque membre</b>, séparément, et on compare les deux résultats.`)
 +duo(ex(`<p>$3x + 7 = 19$ et $x = 4$.</p><p>Membre de gauche : $3 * 4 + 7 = 19$.<br>Membre de droite : 19.</p><p>Les deux membres sont égaux : 4 est solution.</p>`),
  ex(`<p>$3x + 7 = 19$ et $x = 5$.</p><p>Membre de gauche : $3 * 5 + 7 = 22$.<br>Membre de droite : 19.</p><p>$22 != 19$ : 5 n'est pas solution.</p>`),'Le nombre convient','Le nombre ne convient pas'),
 g(){let a,b,c,d,x0;do{a=R(2,9);c=R(1,8);x0=nz(-6,9);b=nz(-12,12);d=(a-c)*x0+b}while(a===c||d===0||Math.abs(d)>40);let x1;do x1=x0+pick([-3,-2,-1,1,2,3]);while(x1===0);
  const un=v=>{const g=a*v+b,dr=c*v+d;return`Membre de gauche : $${a} * ${P(v)} ${sg(b)} = ${fx(g)}$.<br>Membre de droite : $${c} * ${P(v)} ${sg(d)} = ${fx(dr)}$.<br><span class="rep">${g===dr?`Les deux membres sont égaux : $${fx(v)}$ est solution.`:`$${fx(g)} != ${fx(dr)}$ : $${fx(v)}$ n'est pas solution.`}</span>`};
  const inv=R(0,1),v1=inv?x1:x0,v2=inv?x0:x1;
  return{q:`On considère l'équation $${aff(a,b)} = ${aff(c,d)}$. Les nombres $${fx(v1)}$ et $${fx(v2)}$ sont-ils solutions de cette équation ?`,s:duo(un(v1),un(v2),'Pour $x = '+fx(v1)+'$','Pour $x = '+fx(v2)+'$')}}}
]});
