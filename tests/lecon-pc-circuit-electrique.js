/*
 * La leçon « Le circuit électrique » (5ème, physique-chimie), montée avec le
 * VRAI JSXGraph (renderer « no »). L'atelier est piloté comme le ferait
 * l'élève : des clics sur les tuiles de la banque, sur les pastilles de
 * tension et sur les traits de la grille.
 *
 *   La banque — six tuiles ; les pastilles de tension n'apparaissent que pour
 *   le générateur, la lampe et le moteur ; chaque composant posé porte la
 *   tension choisie ; la gomme enlève, un second clic de fil enlève le fil,
 *   un clic sur l'interrupteur le bascule (quel que soit l'outil), glisser
 *   pose des fils.
 *   Les exemples — interrupteur ouvert : aucun électron ; fermé : la lampe
 *   brille ; pile trop faible : elle brille à peine, sa lueur est plus petite ;
 *   pile trop forte : un éclair, puis la lampe est grillée, le courant
 *   s'arrête, et « Réparer » la remet.
 *   400 boucles en série tirées avec un hasard semé (un ou deux générateurs
 *   dans un sens ou dans l'autre, un à trois récepteurs, un interrupteur) —
 *   le verdict de chaque récepteur est REFAIT à côté : la tension totale se
 *   partage entre les récepteurs en proportion de leur tension nominale ;
 *   moins de 80 % : faible ; plus de 125 % : détruit après l'éclair, et plus
 *   rien ne circule ensuite. Interrupteur ouvert ou piles en opposition : rien.
 *   La dérivation — deux lampes en parallèle sur la même pile brillent
 *   normalement toutes les deux ; un fil en parallèle d'une lampe : court-circuit.
 *   Les électrons — deux par trait parcouru, toujours posés sur un composant,
 *   et ils vont de la borne − vers la borne + : retourner la pile les fait
 *   repartir dans l'autre sens. Le moteur tourne quand le courant passe, et
 *   seulement là.
 */
load('tests/lecon-pc-grandeurs-decor.js');
load('js/circuit-atelier.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/5eme/circuit-electrique.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board, C = board.mvCircuit;
if (tics.length !== 1) ko('une horloge attendue, ' + tics.length);
function tic(n) { for (var i = 0; i < (n || 1); i++) tics[0](); }

function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function bilan() { return strip(role('bilan')[0].plaintext); }
function etiquettes() { return vus('etiquette').map(function (o) { return strip(o.plaintext); }); }
function S() { return C.etat(); }
function outil(cle) { var t = C.tuiles.filter(function (x) { return x.outil === cle; })[0]; C.clic(t.x, t.y); if (S().outil !== cle) ko('la tuile ' + cle + ' ne se choisit pas'); }
function tension(u) { var p = C.puces.filter(function (x) { return x.U === u; })[0]; C.clic(p.x, p.y); }
function pose(e) { C.clic(C.aretes[e].mx, C.aretes[e].my); }
function vider() { H.controle('effacer').onClick(); }
function nb(v) { return String(v).replace('.', ',') + ' V'; }

// La boucle des essais : douze traits, parcourus dans le sens des aiguilles d'une montre.
// `sens` vaut +1 quand le trait est parcouru de son nœud a (gauche ou haut) vers son nœud b.
var BOUCLE = [];
[1, 2, 3, 4].forEach(function (c) { BOUCLE.push({ e: C.areteH(0, c), sens: 1 }); });
[0, 1].forEach(function (r) { BOUCLE.push({ e: C.areteV(r, 5), sens: 1 }); });
[4, 3, 2, 1].forEach(function (c) { BOUCLE.push({ e: C.areteH(2, c), sens: -1 }); });
[1, 0].forEach(function (r) { BOUCLE.push({ e: C.areteV(r, 1), sens: -1 }); });

/* --- La banque ----------------------------------------------------------- */
if (C.tuiles.length !== 6 || role('tuile').length !== 6) ko('six tuiles attendues dans la banque');
vider();
if (S().comp.some(function (c) { return c; }) || vus('electron').length || !/Choisis un composant/.test(bilan())) ko('« Tout effacer » doit vider la grille');
['fil', 'int', 'gomme'].forEach(function (o) { outil(o); if (vus('puce').length) ko('pas de choix de tension pour ' + o); });
['gen', 'lampe', 'moteur'].forEach(function (o, i) {
  outil(o);
  if (vus('puce').length !== 3) ko('trois tensions à choisir pour ' + o);
  [1.5, 4.5, 9].forEach(function (u, j) {
    tension(u);
    var e = C.areteH(3, j + (i % 2));
    pose(e);
    var c = S().comp[e];
    if (!c || c.t !== o || c.U !== u) ko('poser ' + o + ' ' + u + ' V : ' + JSON.stringify(c));
    if (etiquettes().indexOf(nb(u)) < 0) ko('l\'étiquette ' + nb(u) + ' manque');
    outil('gomme'); pose(e);
    if (S().comp[e]) ko('la gomme n\'enlève pas ' + o);
    outil(o);
  });
});
outil('fil');
var e0 = C.areteH(1, 2);
pose(e0); if (!S().comp[e0] || S().comp[e0].t !== 'fil') ko('un clic pose un fil');
C.glisser(C.aretes[e0 + 1].mx, C.aretes[e0 + 1].my); C.glisser(C.aretes[e0 + 2].mx, C.aretes[e0 + 2].my);
if (!S().comp[e0 + 1] || !S().comp[e0 + 2]) ko('glisser doit poser des fils');
pose(e0); if (S().comp[e0]) ko('un second clic enlève le fil');
outil('int'); pose(e0);
if (!S().comp[e0] || S().comp[e0].t !== 'int' || S().comp[e0].ferme) ko('un interrupteur se pose ouvert');
pose(e0); if (!S().comp[e0].ferme) ko('un clic ferme l\'interrupteur');
outil('lampe'); pose(e0); if (S().comp[e0].t !== 'int' || S().comp[e0].ferme) ko('quel que soit l\'outil en main, un clic sur l\'interrupteur le bascule');
outil('gomme'); pose(e0); if (S().comp[e0]) ko('la gomme enlève l\'interrupteur');
outil('fil');

/* --- Les exemples --------------------------------------------------------- */
var ex = H.parClasse('circuit-exemple'), INT = C.areteV(1, 5), REC = C.areteH(2, 3), GEN = C.areteH(0, 2);
if (ex.length !== 5) ko('cinq exemples attendus');
function lueur() { var l = vus('lueur'); return l.length === 1 ? l[0].visProp.size : 0; }
ex[0].onclick();
if (vus('electron').length || lueur() || !/Circuit ouvert/.test(bilan()) || !/Circuit ouvert/.test(strip(H.panneau()))) ko('exemple 1 : interrupteur ouvert, rien ne circule');
pose(INT);
var lueurNormale = lueur();
if (vus('electron').length !== 24 || vus('halo').length !== 24 || !lueurNormale || !/brille normalement/.test(bilan())) ko('exemple 1 fermé : la lampe brille, deux électrons par trait : ' + bilan());
if (!/Circuit fermé/.test(strip(H.panneau()))) ko('le panneau doit dire que le circuit est fermé');
// les électrons vont de la borne − vers la borne + : sur le rang du haut, à droite de la pile (+ à gauche), ils partent vers la droite
function xElectron(e) { return role('electron').filter(function (o) { return o.mvArete === e; })[0].X(); }
var temoin = C.areteH(0, 4), x1 = xElectron(temoin); tic(); var x2 = xElectron(temoin);
if (!(x2 > x1)) ko('les électrons doivent sortir par la borne − (de ' + x1 + ' à ' + x2 + ')');
outil('gen'); tension(4.5); pose(GEN);
if (S().comp[GEN].pol !== -1) ko('recliquer sur la pile la retourne');
tic(); x1 = xElectron(temoin); tic(); x2 = xElectron(temoin);
if (!(x2 < x1)) ko('pile retournée : les électrons repartent dans l\'autre sens');
vus('electron').forEach(function (o) { if (!S().comp[o.mvArete]) ko('un électron hors du circuit'); });
pose(INT);
if (vus('electron').length || lueur()) ko('interrupteur rouvert : tout s\'arrête');

ex[2].onclick();
if (!/brille à peine/.test(bilan()) || !(lueur() > 0 && lueur() < lueurNormale)) ko('pile trop faible : une lueur plus petite (' + lueur() + ' contre ' + lueurNormale + ') — ' + bilan());
ex[3].onclick(); pose(INT);
if (S().etat[REC] !== 'surtension' || !/trop forte/.test(bilan()) || !(lueur() > lueurNormale)) ko('pile trop forte : d\'abord l\'éclair — ' + bilan());
tic(30);
if (!S().comp[REC].casse || vus('electron').length || lueur() || !/grillée/.test(bilan()) || etiquettes().indexOf('grillée') < 0) ko('pile trop forte : la lampe grille et le courant s\'arrête — ' + bilan());
if (!/Réparer/.test(strip(H.panneau()))) ko('le panneau doit proposer de réparer');
pose(INT); H.controle('reparer').onClick();
if (S().comp[REC].casse || vus('electron').length) ko('« Réparer » remet une lampe neuve (interrupteur ouvert : pas de courant)');

// le moteur tourne quand le courant passe, et seulement là
function helice() { var h = board.objectsList.filter(function (o) { return o.elType === 'curve' && o.visProp.strokecolor === '#0ea5e9'; }).pop(); return h.dataX.join(); }
ex[1].onclick();
var h1 = helice(); tic(3); var h2 = helice();
if (h1 === h2 || !/tourne normalement/.test(bilan())) ko('le moteur 9 V sous 9 V doit tourner');
pose(INT); h1 = helice(); tic(3);
if (helice() !== h1 || !/Circuit ouvert/.test(bilan())) ko('interrupteur ouvert : le moteur s\'arrête');
ex[4].onclick();
if (!/tourne normalement/.test(bilan())) ko('deux piles de 4,5 V en série alimentent un moteur 9 V : ' + bilan());

/* --- 400 boucles en série, refaites à côté -------------------------------- */
var graine = 20261218;
function alea(n) { graine = (graine * 16807) % 2147483647; return graine % n; }
var TENSIONS = [1.5, 4.5, 9], nBoucles = 0, vusEtats = { eteint: 0, faible: 0, normal: 0, grille: 0 };
for (var essai = 0; essai < 400; essai++) {
  vider();
  var places = BOUCLE.map(function (_, i) { return i; }), plan = [];
  function tire() { return places.splice(alea(places.length), 1)[0]; }
  var nGen = 1 + alea(2), nRec = 1 + alea(3), i;
  for (i = 0; i < nGen; i++) plan.push({ k: tire(), t: 'gen', U: TENSIONS[alea(3)], retourne: alea(2) === 1 });
  for (i = 0; i < nRec; i++) plan.push({ k: tire(), t: alea(2) ? 'lampe' : 'moteur', U: TENSIONS[alea(3)] });
  var avecInt = alea(3) > 0, ferme = alea(4) > 0;
  if (avecInt) plan.push({ k: tire(), t: 'int' });
  plan.forEach(function (p) {
    var e = BOUCLE[p.k].e;
    outil(p.t); if (p.U) tension(p.U);
    pose(e);
    if (p.t === 'gen' && p.retourne) pose(e);
    if (p.t === 'int' && ferme) pose(e);
  });
  outil('fil'); places.forEach(function (k) { pose(BOUCLE[k].e); });
  nBoucles++;
  var nom = ' [boucle ' + essai + ' : ' + plan.map(function (p) { return p.t + (p.U ? ' ' + p.U : '') + (p.retourne ? '↺' : ''); }).join(', ') + (avecInt ? (ferme ? ' fermé' : ' ouvert') : '') + '] ';
  // à côté : la tension totale (les piles en opposition se retranchent), partagée en proportion des tensions nominales
  var E = 0, somme = 0;
  plan.forEach(function (p) {
    if (p.t === 'gen') E += (p.retourne ? -1 : 1) * BOUCLE[p.k].sens * p.U;
    if (p.t === 'lampe' || p.t === 'moteur') somme += p.U;
  });
  E = Math.abs(E);
  var q = avecInt && !ferme ? 0 : E / somme, limite = [0.05, 0.8, 1.25].some(function (s) { return Math.abs(q - s) < 0.03; });
  if (limite) continue;
  var attendu = q < 0.05 ? 'eteint' : q < 0.8 ? 'faible' : q <= 1.25 ? 'normal' : 'surtension';
  var st = S();
  plan.forEach(function (p) {
    if (p.t !== 'lampe' && p.t !== 'moteur') return;
    var e = BOUCLE[p.k].e;
    if (st.etat[e] !== attendu) ko(nom + p.t + ' ' + p.U + ' V : ' + st.etat[e] + ' au lieu de ' + attendu + ' (' + (q * 100).toFixed(0) + ' % de sa tension)');
    if (q > 0 && Math.abs(st.U[e] - q * p.U) > 0.03 * q * p.U) ko(nom + 'tension aux bornes : ' + st.U[e].toFixed(2) + ' V au lieu de ' + (q * p.U).toFixed(2));
  });
  if ((vus('electron').length === 24) !== (q > 0)) ko(nom + vus('electron').length + ' électrons visibles');
  if (st.court) ko(nom + 'faux court-circuit');
  if (attendu === 'surtension') {
    tic(30); st = S();
    plan.forEach(function (p) { if ((p.t === 'lampe' || p.t === 'moteur') && !st.comp[BOUCLE[p.k].e].casse) ko(nom + 'un récepteur en surtension doit finir grillé'); });
    if (vus('electron').length || st.passe) ko(nom + 'récepteur grillé : le courant doit s\'arrêter');
    vusEtats.grille++;
  } else { tic(30); if (S().comp.some(function (c) { return c && c.casse; })) ko(nom + 'rien ne doit griller'); vusEtats[attendu]++; }
}
['eteint', 'faible', 'normal', 'grille'].forEach(function (k) { if (vusEtats[k] < 20) ko('le tirage ne couvre pas assez le cas « ' + k + ' » : ' + vusEtats[k]); });

/* --- La dérivation et le court-circuit ------------------------------------ */
ex[0].onclick(); pose(INT);
// une seconde lampe 4,5 V en parallèle de la première : un pont entre le rang du milieu et celui du bas
outil('fil'); pose(C.areteV(2, 2)); pose(C.areteV(2, 4)); pose(C.areteH(3, 2));
outil('lampe'); tension(4.5); pose(C.areteH(3, 3));
var st2 = S();
if (st2.etat[REC] !== 'normal' || st2.etat[C.areteH(3, 3)] !== 'normal' || st2.court) ko('deux lampes en dérivation sur la même pile brillent normalement toutes les deux');
if (!/Les 2 récepteurs fonctionnent normalement/.test(bilan())) ko('bilan de la dérivation : ' + bilan());
if (Math.abs(Math.abs(st2.I[GEN]) - 2 * Math.abs(st2.I[REC])) > 0.01) ko('en dérivation, la pile débite la somme des deux courants');
// un fil à la place de la seconde lampe : il court-circuite la pile
outil('gomme'); pose(C.areteH(3, 3)); outil('fil'); pose(C.areteH(3, 3));
var st3 = S();
if (!st3.court || !/Court-circuit/.test(bilan()) || !/Court-circuit/.test(strip(H.panneau()))) ko('un fil en parallèle de la lampe : court-circuit — ' + bilan());
if (st3.etat[REC] !== 'eteint') ko('lampe court-circuitée : elle s\'éteint');
var rouge = vus('etiquette').filter(function (o) { return /⚠/.test(o.plaintext); })[0];
if (!rouge || String(rouge.visProp.strokecolor || rouge.visProp.color).toLowerCase() !== '#dc2626') ko('la pile en court-circuit doit être signalée en rouge');
tic(40);
if (S().comp.some(function (c) { return c && c.casse; })) ko('un court-circuit ne grille pas la lampe qu\'il contourne');
// sans générateur
vider(); outil('lampe'); pose(REC);
if (!/manque un générateur/.test(bilan())) ko('sans générateur : ' + bilan());

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Circuit électrique : banque et gestes vérifiés, 5 exemples joués, ' + nBoucles + ' boucles en série refaites (' + vusEtats.normal + ' normales, ' + vusEtats.faible + ' faibles, ' +
           vusEtats.grille + ' grillées, ' + vusEtats.eteint + ' éteintes), dérivation, court-circuit, sens des électrons.');
