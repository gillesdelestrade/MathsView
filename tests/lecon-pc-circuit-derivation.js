/*
 * La leçon « Le circuit en dérivation » (5ème, physique-chimie), montée avec
 * le VRAI JSXGraph (renderer « no ») sur l'atelier js/circuit-atelier.js.
 *
 *   Les six exemples — tous reconnus « avec dérivation » : deux nœuds nommés
 *   A et B, marqués d'un gros point, trois branches (quatre avec trois
 *   lampes) dont une seule principale, celle du générateur. Deux lampes en
 *   dérivation brillent normalement, sous la tension du générateur, et la
 *   branche principale débite la somme des courants. Un interrupteur de
 *   branche ne commande que sa branche ; l'interrupteur principal commande
 *   tout ; une lampe grillée ou enlevée laisse l'autre allumée.
 *   200 échelles tirées avec un hasard semé (deux ou trois branches,
 *   récepteurs et tensions quelconques, interrupteurs ouverts ou fermés) —
 *   le verdict de chaque branche est refait à côté à partir de la SEULE
 *   tension du générateur et de la tension nominale de son récepteur : les
 *   autres branches n'y changent rien, même quand l'une d'elles grille.
 *   Une boucle simple, construite dans cette leçon, reste « en série ».
 *   La DEL dans une branche : protégée par sa résistance elle brille,
 *   retournée elle bloque sa seule branche, sans résistance elle grille
 *   pendant que la lampe voisine continue.
 */
load('tests/lecon-pc-grandeurs-decor.js');
load('js/circuit-atelier.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/5eme/circuit-derivation.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board, C = board.mvCircuit;
function tic(n) { for (var i = 0; i < (n || 1); i++) tics[0](); }
function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function bilan() { return strip(role('bilan')[0].plaintext); }
function S() { return C.etat(); }
function outil(cle) { var t = C.tuiles.filter(function (x) { return x.outil === cle; })[0]; C.clic(t.x, t.y); }
function tension(u) { var p = C.puces.filter(function (x) { return x.U === u; })[0]; C.clic(p.x, p.y); }
function pose(e) { C.clic(C.aretes[e].mx, C.aretes[e].my); }
function lettres() { return role('lettre-noeud').map(function (o) { return strip(o.plaintext); }).filter(Boolean).sort().join(''); }
var GEN = C.areteV(0, 1), PRINC = C.areteV(1, 1);
function INT(c) { return C.areteV(0, c); }
function REC(c) { return C.areteV(1, c); }

/* --- Les exemples --------------------------------------------------------- */
var ex = H.parClasse('circuit-exemple');
if (ex.length !== 8) ko('huit exemples attendus');
function derivation(nom, nBranches, nPoints) {
  var A = C.analyse(), pan = strip(H.panneau());
  if (A.type !== 'derivation' || A.noeuds !== 2 || A.branches.length !== nBranches) ko(nom + A.noeuds + ' nœuds et ' + A.branches.length + ' branches');
  if (vus('noeud').length !== nPoints || lettres().replace(/(.)\1+/g, '$1') !== 'AB') ko(nom + 'les nœuds A et B doivent être marqués : ' + vus('noeud').length + ' points, lettres ' + lettres());
  var principales = A.branches.filter(function (b) { return b.some(function (e) { return S().comp[e].t === 'gen'; }); });
  if (principales.length !== 1 || (pan.match(/Branche principale/g) || []).length !== 1 || (pan.match(/Branche dérivée \d/g) || []).length !== nBranches - 1) ko(nom + 'une branche principale et ' + (nBranches - 1) + ' dérivées attendues au panneau');
  if (pan.indexOf('2 nœuds (A, B) et ' + nBranches + ' branches') < 0 || !/avec dérivation/.test(pan)) ko(nom + 'le panneau doit compter les nœuds et les branches');
}
ex[0].onclick(); derivation(' [deux lampes] ', 3, 2);
var s0 = S();
if (s0.etat[REC(3)] !== 'normal' || s0.etat[REC(5)] !== 'normal' || Math.abs(s0.U[REC(3)] - 4.5) > 0.05 || Math.abs(s0.U[REC(5)] - 4.5) > 0.05) ko('deux lampes en dérivation : chacune sous 4,5 V, éclat normal');
if (Math.abs(Math.abs(s0.I[GEN]) - Math.abs(s0.I[REC(3)]) - Math.abs(s0.I[REC(5)])) > 0.005) ko('la branche principale débite la somme des courants des branches dérivées');
if (!/Les 2 récepteurs fonctionnent normalement/.test(bilan())) ko('bilan : ' + bilan());
// les électrons vont plus vite dans la branche principale
function pas(e) { var o = role('electron').filter(function (x) { return x.mvArete === e; })[0], y1 = o.Y(); tic(); return Math.abs(o.Y() - y1); }
tic(2);
var vPrincipale = pas(PRINC), vBranche = pas(REC(5));
if (!(vPrincipale > 1.5 * vBranche)) ko('les électrons doivent aller plus vite dans la branche principale (' + vPrincipale.toFixed(2) + ' contre ' + vBranche.toFixed(2) + ')');
// une lampe enlevée : l'autre continue
outil('gomme'); pose(REC(5));
if (S().etat[REC(3)] !== 'normal') ko('une lampe enlevée : l\'autre reste allumée');

ex[1].onclick(); derivation(' [un interrupteur par branche] ', 3, 2);
if (S().etat[REC(3)] !== 'normal' || S().etat[REC(5)] !== 'eteint') ko('interrupteur ouvert dans une branche : seule sa lampe est éteinte');
outil('fil'); pose(INT(5));
if (S().etat[REC(3)] !== 'normal' || S().etat[REC(5)] !== 'normal') ko('les deux interrupteurs fermés : les deux lampes brillent');
pose(INT(3));
if (S().etat[REC(3)] !== 'eteint' || S().etat[REC(5)] !== 'normal') ko('l\'interrupteur d\'une branche ne commande que cette branche');

ex[2].onclick(); derivation(' [interrupteur principal] ', 3, 2);
if (vus('electron').length || S().etat[REC(3)] !== 'eteint' || S().etat[REC(5)] !== 'eteint' || !/Circuit ouvert/.test(bilan())) ko('interrupteur principal ouvert : tout est éteint');
pose(PRINC);
if (S().etat[REC(3)] !== 'normal' || S().etat[REC(5)] !== 'normal') ko('interrupteur principal fermé : tout fonctionne');

ex[3].onclick(); derivation(' [lampe grillée] ', 3, 2);
if (S().etat[REC(3)] !== 'normal' || S().etat[REC(5)] !== 'grille' || !/1 en fonctionnement normal, 1 grillé/.test(bilan())) ko('une lampe grillée en dérivation : l\'autre brille — ' + bilan());
ex[4].onclick(); derivation(' [lampe et moteur] ', 3, 2);
if (S().comp[REC(5)].t !== 'moteur' || S().etat[REC(5)] !== 'normal' || S().etat[REC(3)] !== 'normal') ko('lampe et moteur en dérivation : normaux tous les deux');
ex[5].onclick(); derivation(' [trois branches] ', 4, 4);
if ([2, 4, 6].some(function (c) { return S().etat[REC(c)] !== 'normal'; }) || S().court) ko('trois lampes en dérivation : normales toutes les trois');
if (Math.abs(Math.abs(S().I[GEN]) - 3 * Math.abs(S().I[REC(2)])) > 0.01) ko('trois branches : la pile débite trois fois le courant d\'une lampe');

/* --- 200 échelles refaites à côté ------------------------------------------ */
var graine = 1789;
function alea(n) { graine = (graine * 16807) % 2147483647; return graine % n; }
var nEchelles = 0, nGrilles = 0;
for (var essai = 0; essai < 200; essai++) {
  H.controle('effacer').onClick();
  var cols = alea(2) ? [3, 5] : [2, 4, 6], fin = cols[cols.length - 1], E = [1.5, 4.5, 9][alea(3)], plan = [];
  outil('gen'); tension(E); pose(GEN);
  cols.forEach(function (c) {
    var p = { c: c, t: alea(2) ? 'lampe' : 'moteur', U: [1.5, 4.5, 9][alea(3)], inter: alea(3), ferme: alea(4) > 0 };   // inter : 0 = pas d'interrupteur
    plan.push(p);
    outil(p.t); tension(p.U); pose(REC(c));
    if (p.inter) { outil('int'); pose(INT(c)); if (p.ferme) pose(INT(c)); }
  });
  outil('fil'); pose(PRINC);
  for (var c = 1; c < fin; c++) { pose(C.areteH(0, c)); pose(C.areteH(2, c)); }
  plan.forEach(function (p) { if (!p.inter) pose(INT(p.c)); });
  nEchelles++;
  var nom = ' [échelle ' + essai + ' : ' + E + ' V, ' + plan.map(function (p) { return p.t + ' ' + p.U + (p.inter ? (p.ferme ? ' fermé' : ' ouvert') : ''); }).join(' | ') + '] ';
  function attendu(p) { var q = p.inter && !p.ferme ? 0 : E / p.U; return q < 0.05 ? 'eteint' : q < 0.8 ? 'faible' : q <= 1.25 ? 'normal' : 'surtension'; }
  var st = S();
  plan.forEach(function (p) { if (st.etat[REC(p.c)] !== attendu(p)) ko(nom + 'branche ' + p.c + ' : ' + st.etat[REC(p.c)] + ' au lieu de ' + attendu(p)); });
  if (st.court) ko(nom + 'faux court-circuit');
  if (C.analyse().type !== 'derivation' || C.analyse().noeuds !== 2) ko(nom + 'échelle non reconnue comme une dérivation à deux nœuds');
  // après l'éclair : les branches en surtension sont grillées, les autres n'ont pas bougé
  tic(30); st = S();
  plan.forEach(function (p) {
    var a = attendu(p);
    if (a === 'surtension') { nGrilles++; if (!st.comp[REC(p.c)].casse) ko(nom + 'branche ' + p.c + ' : le récepteur devait griller'); }
    else if (st.etat[REC(p.c)] !== a) ko(nom + 'branche ' + p.c + ' : ' + st.etat[REC(p.c)] + ' après qu\'une autre branche a grillé, au lieu de ' + a);
  });
}
if (nGrilles < 20) ko('le tirage ne fait pas assez griller : ' + nGrilles);

/* --- Une boucle simple reste « en série » ----------------------------------- */
H.controle('effacer').onClick();
outil('gen'); tension(4.5); pose(GEN); outil('lampe'); tension(4.5); pose(REC(3));
outil('fil'); pose(PRINC); pose(INT(3)); [1, 2].forEach(function (c) { pose(C.areteH(0, c)); pose(C.areteH(2, c)); });
if (C.analyse().type !== 'serie' || vus('noeud').length || lettres() || !/en série/.test(strip(H.panneau()))) ko('une boucle simple, même dans cette leçon, est en série et n\'a pas de nœud');
// un bout de fil qui ne mène nulle part ne crée pas de nœud
pose(C.areteH(0, 3));
if (C.analyse().type !== 'serie' || vus('noeud').length) ko('un fil en cul-de-sac ne crée pas de nœud');

/* --- La DEL et sa résistance, dans une branche ------------------------------ */
ex[6].onclick(); derivation(' [DEL protégée] ', 3, 2);
if (S().comp[INT(5)].t !== 'res' || S().comp[REC(5)].t !== 'del' || S().etat[REC(5)] !== 'normal' || S().etat[REC(3)] !== 'normal') ko('lampe, et DEL protégée par 100 Ω : les deux brillent');
if (Math.abs(Math.abs(S().I[GEN]) - Math.abs(S().I[REC(3)]) - Math.abs(S().I[REC(5)])) > 0.002) ko('avec la DEL aussi, le courant principal est la somme des courants des branches');
if (!/résistance 100 Ω, DEL/.test(strip(H.panneau()))) ko('le panneau doit décrire la branche « résistance, DEL »');
outil('del'); pose(REC(5));
if (S().etat[REC(5)] !== 'bloquee' || S().etat[REC(3)] !== 'normal') ko('DEL retournée : sa branche est bloquée, la lampe continue');
ex[7].onclick(); derivation(' [DEL sans résistance] ', 3, 2);
outil('fil'); pose(PRINC);
if (S().etat[REC(5)] !== 'surtension' || S().etat[REC(3)] !== 'normal' || S().court) ko('DEL sans résistance en dérivation : trop de courant dans sa branche seulement');
tic(30);
if (S().etat[REC(5)] !== 'grille' || S().etat[REC(3)] !== 'normal') ko('la DEL grille, la lampe de l\'autre branche continue de briller');
H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Circuit en dérivation : 8 exemples (nœuds A et B, branches, interrupteurs, lampe grillée, DEL et résistance), ' + nEchelles + ' échelles refaites branche par branche, ' + nGrilles + ' récepteurs grillés sans gêner les autres.');
