/*
 * La leçon « Le circuit en série » (5ème, physique-chimie), montée avec le
 * VRAI JSXGraph (renderer « no ») sur l'atelier js/circuit-atelier.js.
 *
 *   Les six exemples — tous reconnus « en série » (une boucle, aucun nœud,
 *   aucun gros point sur le schéma) ; deux lampes sur la même pile reçoivent
 *   chacune la moitié de la tension et brillent moins qu'une seule, trois
 *   encore moins ; avec 9 V, deux lampes 4,5 V brillent normalement ; une
 *   lampe grillée, et l'autre s'éteint.
 *   Enlever une lampe à la gomme : la boucle est ouverte, tout s'arrête.
 *   150 boucles tirées avec un hasard semé (deux ou trois récepteurs à des
 *   places quelconques, l'interrupteur n'importe où) — les tensions des
 *   récepteurs s'ajoutent pour redonner celle du générateur ; mélanger
 *   l'ORDRE des composants ne change la tension d'aucun ; ouvrir
 *   l'interrupteur, où qu'il soit, arrête tout.
 *   La résistance et la DEL — une résistance fait moins briller la lampe ;
 *   la DEL protégée par 100 Ω brille (23 mA), faiblement avec 330 Ω, et
 *   grille avec 10 Ω ou seule ; à l'envers elle bloque tout, un clic la
 *   retourne ; sous 1,5 V elle reste éteinte.
 */
load('tests/lecon-pc-grandeurs-decor.js');
load('js/circuit-atelier.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/5eme/circuit-serie.js');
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
function recepteurs() { var s = S(), out = []; s.comp.forEach(function (c, e) { if (c && (c.t === 'lampe' || c.t === 'moteur')) out.push({ e: e, c: c, U: s.U[e], etat: s.etat[e] }); }); return out; }
function lueurs() { return vus('lueur').map(function (l) { return l.visProp.size; }); }

/* --- Les exemples --------------------------------------------------------- */
var ex = H.parClasse('circuit-exemple');
if (ex.length !== 10) ko('dix exemples attendus');
function serie(nom) {
  var A = C.analyse();
  if (A.type !== 'serie' || A.noeuds || A.branches.length || A.boucles.length !== 1 || vus('noeud').length) ko(nom + 'doit être reconnu en série, sans nœud');
  if (!/en série/.test(strip(H.panneau())) || !/aucun nœud/.test(strip(H.panneau()))) ko(nom + 'le panneau doit dire « en série, aucun nœud »');
}
ex[1].onclick(); serie(' [une lampe] ');
var seule = lueurs()[0];
if (recepteurs().length !== 1 || recepteurs()[0].etat !== 'normal') ko('une seule lampe 4,5 V sur 4,5 V : éclat normal');
ex[0].onclick(); serie(' [deux lampes] ');
var deux = recepteurs();
if (deux.length !== 2 || deux.some(function (r) { return r.etat !== 'faible' || Math.abs(r.U - 2.25) > 0.05; })) ko('deux lampes en série sur 4,5 V : 2,25 V chacune, faibles');
if (lueurs().length !== 2 || lueurs().some(function (l) { return !(l < seule); })) ko('deux lampes en série brillent moins qu\'une seule');
if (!/se partage/.test(strip(H.panneau())) || !/faiblement/.test(bilan())) ko('le partage de la tension doit être dit : ' + bilan());
var aDeux = lueurs()[0];
ex[2].onclick(); serie(' [trois lampes] ');
if (recepteurs().length !== 3 || recepteurs().some(function (r) { return r.etat !== 'faible' || Math.abs(r.U - 1.5) > 0.05; })) ko('trois lampes en série sur 4,5 V : 1,5 V chacune');
if (lueurs().some(function (l) { return !(l < aDeux); })) ko('trois lampes brillent moins que deux');
ex[3].onclick(); serie(' [9 V] ');
if (recepteurs().some(function (r) { return r.etat !== 'normal'; }) || !/fonctionnent normalement/.test(bilan())) ko('9 V pour deux lampes 4,5 V : éclat normal — ' + bilan());
ex[4].onclick(); serie(' [lampe et moteur] ');
if (recepteurs().map(function (r) { return r.c.t + ':' + r.etat; }).sort().join() !== 'lampe:normal,moteur:normal') ko('lampe et moteur 4,5 V en série sur 9 V : normaux');
ex[5].onclick(); serie(' [lampe grillée] ');
var g = recepteurs();
if (g.filter(function (r) { return r.c.casse; }).length !== 1 || g.filter(function (r) { return r.etat === 'eteint'; }).length !== 1 || vus('electron').length || lueurs().length) ko('une lampe grillée en série : l\'autre s\'éteint, plus de courant');
H.controle('reparer').onClick();
if (recepteurs().some(function (r) { return r.etat !== 'normal'; })) ko('réparée, les deux lampes brillent');
// on enlève une lampe à la gomme
ex[0].onclick(); outil('gomme'); pose(recepteurs()[0].e);
if (recepteurs().length !== 1 || recepteurs()[0].etat !== 'eteint' || vus('electron').length || C.analyse().type !== 'aucune') ko('une lampe enlevée : la boucle est ouverte, l\'autre s\'éteint');
if (!/Circuit ouvert/.test(bilan())) ko('lampe enlevée : ' + bilan());

/* --- 150 boucles : additivité, ordre, interrupteur -------------------------- */
var BOUCLE = [];
[1, 2, 3, 4].forEach(function (c) { BOUCLE.push(C.areteH(0, c)); });
[0, 1].forEach(function (r) { BOUCLE.push(C.areteV(r, 5)); });
[4, 3, 2, 1].forEach(function (c) { BOUCLE.push(C.areteH(2, c)); });
[1, 0].forEach(function (r) { BOUCLE.push(C.areteV(r, 1)); });
var graine = 5150;
function alea(n) { graine = (graine * 16807) % 2147483647; return graine % n; }
function monte(E, recs, places) {            // places : où vont le générateur, l'interrupteur (fermé), puis les récepteurs
  H.controle('effacer').onClick();
  outil('gen'); tension(E); pose(BOUCLE[places[0]]);
  outil('int'); pose(BOUCLE[places[1]]); pose(BOUCLE[places[1]]);
  recs.forEach(function (r, i) { outil(r[0]); tension(r[1]); pose(BOUCLE[places[2 + i]]); });
  outil('fil'); BOUCLE.forEach(function (e, k) { if (places.indexOf(k) < 0) pose(e); });
}
function tirePlaces(n) { var p = BOUCLE.map(function (_, i) { return i; }), out = []; for (var i = 0; i < n; i++) out.push(p.splice(alea(p.length), 1)[0]); return out; }
var nBoucles = 0;
for (var essai = 0; essai < 150; essai++) {
  var E = [4.5, 9][alea(2)], nRec = 2 + alea(2), recs = [], somme = 0;
  for (var i = 0; i < nRec; i++) { var r = [alea(2) ? 'lampe' : 'moteur', [1.5, 4.5, 9][alea(3)]]; recs.push(r); somme += r[1]; }
  if (E / somme > 1.2) continue;                         // pas de surtension ici : c'est l'affaire de l'autre contrôle
  var places = tirePlaces(2 + nRec), nom = ' [boucle ' + essai + '] ';
  monte(E, recs, places); nBoucles++;
  var R = recepteurs(), total = R.reduce(function (s, x) { return s + x.U; }, 0);
  if (R.length !== nRec || Math.abs(total - E) > 0.03 * E) ko(nom + 'les tensions des récepteurs (' + total.toFixed(2) + ' V) ne redonnent pas celle du générateur (' + E + ' V)');
  if (C.analyse().type !== 'serie') ko(nom + 'boucle non reconnue en série');
  var avant = recs.map(function (r, i) { return S().U[BOUCLE[places[2 + i]]]; });
  // les mêmes composants, dans un autre ordre
  var autres = tirePlaces(2 + nRec);
  monte(E, recs, autres);
  recs.forEach(function (r, i) { if (Math.abs(S().U[BOUCLE[autres[2 + i]]] - avant[i]) > 0.01) ko(nom + 'changer l\'ordre a changé la tension d\'un récepteur'); });
  if (vus('electron').length !== 24) ko(nom + 'le courant doit parcourir toute la boucle');
  // l'interrupteur, où qu'il soit, arrête tout
  pose(BOUCLE[autres[1]]);
  if (vus('electron').length || recepteurs().some(function (x) { return x.etat !== 'eteint'; })) ko(nom + 'interrupteur ouvert : tout doit s\'arrêter');
  tic(3);
}
if (nBoucles < 100) ko('trop peu de boucles éprouvées : ' + nBoucles);
/* --- La résistance et la DEL ----------------------------------------------- */
function valeur(i) { C.clic(C.puces[i].x, C.puces[i].y); }                    // 10 Ω, 100 Ω ou 330 Ω quand l'outil est la résistance
function mA(e) { return Math.abs(S().I[e]) * 1000; }
var RES = C.areteH(2, 2), DEL = C.areteH(2, 4), INTER = C.areteV(1, 5);
if (C.tuiles.map(function (t) { return t.outil; }).join() !== 'fil,gen,int,lampe,moteur,del,res,gomme') ko('la banque doit offrir la DEL et la résistance');
// une lampe derrière une résistance brille moins que seule
ex[1].onclick(); var lueurSeule = lueurs()[0];
ex[6].onclick(); serie(' [lampe et résistance] ');
if (recepteurs()[0].etat !== 'faible' || !(lueurs()[0] < lueurSeule) || !/limite le courant/.test(strip(H.panneau()))) ko('une résistance en série avec la lampe : elle brille moins');
var i10 = mA(RES); outil('res'); valeur(2); pose(RES);
if (S().comp[RES].R !== 330 || !(mA(RES) < i10 / 5)) ko('330 Ω au lieu de 10 Ω : le courant doit chuter');
if (strip(role('etiquette').map(function (o) { return o.plaintext; }).join(' ')).indexOf('330 Ω') < 0 && !board.objectsList.some(function (o) { return typeof o.plaintext === 'string' && o.plaintext.indexOf('330 Ω') >= 0 && vu(o); })) ko('la valeur de la résistance doit être écrite sur le schéma');
// la DEL protégée : (4,5 − 2) V sur 110 Ω, une vingtaine de milliampères
ex[7].onclick(); serie(' [DEL et résistance] ');
if (S().etat[DEL] !== 'normal' || Math.abs(mA(DEL) - 22.7) > 1 || Math.abs(S().U[DEL] - 2.23) > 0.1 || lueurs().length !== 1) ko('DEL et 100 Ω sous 4,5 V : environ 23 mA, la DEL brille (' + mA(DEL).toFixed(1) + ' mA)');
if (Math.abs(S().U[DEL] + S().U[RES] - 4.5) > 0.05) ko('les tensions de la résistance et de la DEL redonnent celle de la pile');
outil('res'); valeur(2); pose(RES);
if (S().etat[DEL] !== 'faible' || !/faiblement/.test(bilan())) ko('DEL et 330 Ω : elle brille faiblement — ' + bilan());
valeur(0); pose(RES);
if (S().etat[DEL] !== 'surtension') ko('DEL et 10 Ω seulement : trop de courant');
tic(30);
if (!S().comp[DEL].casse || vus('electron').length || !/protéger par une résistance/.test(bilan())) ko('mal protégée, la DEL grille : ' + bilan());
// à l'envers : rien ne passe ; retournée, elle s'allume
ex[8].onclick(); serie(' [DEL à l\'envers] ');
if (S().etat[DEL] !== 'bloquee' || vus('electron').length || lueurs().length || !/à l'envers/.test(bilan())) ko('DEL à l\'envers : aucun courant — ' + bilan());
outil('del'); pose(DEL);
if (S().etat[DEL] !== 'normal' || vus('electron').length !== 24) ko('recliquer sur la DEL la retourne : elle s\'allume');
pose(DEL);
if (S().etat[DEL] !== 'bloquee') ko('un second clic la remet à l\'envers');
// retourner la pile revient au même
outil('gen'); tension(4.5); pose(C.areteH(0, 2));
if (S().etat[DEL] !== 'normal') ko('pile retournée : la DEL à l\'envers redevient passante');
// seule sur la pile, elle grille
ex[9].onclick();
if (vus('electron').length) ko('DEL sans résistance : l\'interrupteur est ouvert au départ');
outil('fil'); pose(INTER);
var seuleDel = C.areteH(2, 3);
if (S().etat[seuleDel] !== 'surtension' || S().court) ko('DEL seule sur la pile : beaucoup trop de courant (et ce n\'est pas un court-circuit)');
tic(30);
if (S().etat[seuleDel] !== 'grille') ko('DEL seule sur la pile : elle grille');
// une pile de 1,5 V ne suffit pas à l'allumer
ex[7].onclick(); outil('gen'); tension(1.5); pose(C.areteH(0, 2));
if (S().comp[C.areteH(0, 2)].U !== 1.5 || S().etat[DEL] !== 'eteint' || vus('electron').length) ko('sous 1,5 V, la DEL reste éteinte : il lui faut environ 2 V');
H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Circuit en série : 10 exemples (partage de la tension, lampe grillée, lampe enlevée), ' + nBoucles + ' boucles — tensions additionnées, ordre indifférent, interrupteur n\'importe où ; résistance et DEL (protégée, à l\'envers, grillée).');
