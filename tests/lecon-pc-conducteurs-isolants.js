/*
 * La leçon « Conducteurs et isolants » (5ème, physique-chimie), montée avec
 * le VRAI JSXGraph (renderer « no »).
 *
 *   Les onze objets — chacun est glissé entre les pinces ; la lampe témoin,
 *   les électrons, la phrase et le tableau des résultats doivent s'accorder
 *   avec une table tenue ICI (métaux et graphite conducteurs, eau salée
 *   faiblement, le reste isolant). Le tableau complet affiche le bilan.
 *   Les électrons vont de la borne − vers la borne + et ne sont jamais
 *   dessinés dans l'eau salée.
 *   Le câble électrique — pinces sur le cuivre dénudé la lampe brille, pinces
 *   sur la gaine elle reste éteinte ; la gaine dessinée s'arrête avant les
 *   pinces dans le premier cas, les recouvre dans le second ; le panneau dit
 *   pourquoi : le cuivre conduit, la gaine isole, on peut toucher sans danger.
 *   L'interrupteur — ouvert il arrête le courant, fermé il le laisse passer ;
 *   un clic sur lui ou le bouton le fait basculer, un clic ailleurs non.
 *   La diode — passante puis bloquante quand on la retourne, avec son anneau
 *   et le triangle de son symbole qui changent de côté.
 */
load('tests/lecon-pc-grandeurs-decor.js');
load('js/circuit-atelier.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/5eme/conducteurs-isolants.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board, C = board.mvConducteurs;
function tic(n) { for (var i = 0; i < (n || 1); i++) tics[0](); }
function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function bilan() { return strip(role('bilan')[0].plaintext); }
function panneau() { return strip(H.panneau()); }
function colonnes() { var p = H.panneau(), i = p.indexOf('Isolants —'); return [strip(p.slice(p.indexOf('Conducteurs —'), i)), strip(p.slice(i, p.indexOf('</div></div>', i)))]; }
var puces = H.parClasse('conducteurs-objet');
function puce(nom) { return puces.filter(function (b) { return b.textContent === nom; })[0]; }

var ATTENDU = { 'Fil de cuivre': ['bon', 'Cuivre'], 'Clou en fer': ['bon', 'Fer'], 'Papier d\'aluminium': ['bon', 'Aluminium'], 'Mine de crayon': ['bon', 'Graphite'], 'Eau salée': ['faible', 'Eau salée'],
                'Règle en plastique': ['non', 'Plastique'], 'Tige de verre': ['non', 'Verre'], 'Bâtonnet en bois': ['non', 'Bois sec'], 'Bande de papier': ['non', 'Papier'],
                'Air (rien)': ['non', 'Air'], 'Eau distillée': ['non', 'Eau distillée'] };

if (puces.length !== 14) ko('quatorze objets attendus : onze matières, le câble, l\'interrupteur et la diode');
if (!/Choisis un objet/.test(bilan()) || vus('lueur').length || vus('electron').length) ko('au départ : rien entre les pinces, lampe éteinte');
if (!/Il te reste 11 objets/.test(panneau())) ko('au départ : onze objets à tester');

/* --- Les onze matières ------------------------------------------------------ */
var faits = 0;
Object.keys(ATTENDU).forEach(function (nom) {
  var b = puce(nom), a = ATTENDU[nom];
  if (!b) { ko('objet absent : ' + nom); return; }
  b.onclick(); faits++;
  if (C.passage() !== a[0]) ko(nom + ' : passage « ' + C.passage() + ' », attendu « ' + a[0] + ' »');
  if ((vus('lueur').length === 1) !== (a[0] !== 'non')) ko(nom + ' : la lampe témoin ne dit pas la même chose');
  tic(3);
  if ((vus('electron').length > 0) !== (a[0] !== 'non')) ko(nom + ' : les électrons ne disent pas la même chose');
  if (vus('electron').length !== vus('halo').length) ko(nom + ' : un halo par électron');
  var att = a[0] === 'bon' ? /brille : .* est un conducteur/ : a[0] === 'faible' ? /brille faiblement : .* conduit/ : /reste éteinte : .* est un isolant/;
  if (!att.test(bilan())) ko(nom + ' : phrase inattendue « ' + bilan() + ' »');
  var col = colonnes();
  if (col[a[0] === 'non' ? 1 : 0].indexOf(a[1]) < 0 || col[a[0] === 'non' ? 0 : 1].indexOf(a[1]) >= 0) ko(nom + ' : mal rangé dans le tableau');
  if (b.className.indexOf('active') < 0 || puces.filter(function (x) { return x.className.indexOf('active') >= 0; }).length !== 1) ko(nom + ' : une seule puce active, celle de l\'objet');
  if (faits < 11 && panneau().indexOf('Il te reste ' + (11 - faits) + ' objet') < 0) ko(nom + ' : le compte des objets restants est faux');
  // cliquer sur une matière ne la transforme pas
  C.clic(C.zone[0], C.zone[1]);
  if (C.passage() !== a[0]) ko(nom + ' : un clic sur l\'objet ne doit rien changer');
});
if (!/Bilan\./.test(panneau()) || /Il te reste/.test(panneau()) || !/tous les métaux/.test(panneau())) ko('tableau complet : le bilan doit s\'afficher');
var forts = vus('lueur').length; puce('Fil de cuivre').onclick(); var fort = role('lueur')[0].visProp.size; puce('Eau salée').onclick();
if (!(role('lueur')[0].visProp.size < fort)) ko('avec l\'eau salée, la lampe brille moins qu\'avec le cuivre');

/* --- Les électrons : de − vers +, et jamais dans le liquide ------------------- */
puce('Fil de cuivre').onclick(); tic(2);
var e0 = role('electron').filter(function (o) { return Math.abs(o.Y() - C.zone[1]) < 1e-6 && o.X() > 120 && o.X() < 200; })[0], x0 = e0.X(); tic();
if (!(e0.X() > x0)) ko('sur le fil du bas, les électrons partent de la borne − (à gauche) vers la droite');
puce('Eau salée').onclick();
for (var i = 0; i < 300; i++) { tic(); if (vus('electron').some(function (o) { return Math.abs(o.Y() - C.zone[1]) < 1e-6 && o.X() > 262 && o.X() < 378; })) { ko('des électrons sont dessinés dans l\'eau salée'); break; } }
if (!vus('electron').length) ko('eau salée : des électrons doivent circuler dans les fils');

/* --- Le câble électrique ------------------------------------------------------ */
var PINCES = [235, 405];
function etendue(r) { var o = role(r)[0], xs = o.dataX.filter(function (x) { return !isNaN(x); }); return xs.length ? [Math.min.apply(null, xs), Math.max.apply(null, xs)] : null; }
if (/on peut toucher le câble sans danger/.test(panneau())) ko('le panneau ne doit expliquer le câble qu\'une fois essayé');
if (!/Essaie aussi le câble électrique/.test(panneau())) ko('le panneau doit inviter à essayer le câble');
puce('Câble électrique').onclick(); tic(2);
if (C.passage() !== 'bon' || vus('lueur').length !== 1 || !vus('electron').length || !/Pinces sur le cuivre : .* la lampe brille/.test(bilan())) ko('câble, pinces sur le cuivre : le courant passe, la lampe brille');
var g = etendue('gaine'), a = etendue('ame');
if (!a || a[0] > PINCES[0] || a[1] < PINCES[1]) ko('le cuivre du câble doit aller d\'une pince à l\'autre');
if (!g || !(g[0] > PINCES[0] + 10 && g[1] < PINCES[1] - 10)) ko('pinces sur le cuivre : la gaine doit s\'arrêter avant les pinces (bouts dénudés)');
if (role('lueur')[0].visProp.size !== fort) ko('par le cuivre du câble, la lampe brille autant qu\'avec le fil de cuivre');
C.clic(C.zone[0], C.zone[1]); tic(2);
if (C.passage() !== 'non' || vus('lueur').length || vus('electron').length || !/Pinces sur la gaine : le plastique arrête le courant, la lampe reste éteinte/.test(bilan())) ko('câble, pinces sur la gaine : le plastique arrête le courant');
g = etendue('gaine');
if (!(g[0] <= PINCES[0] && g[1] >= PINCES[1])) ko('pinces sur la gaine : la gaine doit recouvrir le câble jusqu\'aux pinces');
C.clic(40, 440);
if (C.passage() !== 'non') ko('un clic ailleurs ne doit pas déplacer les pinces');
H.controle('cable').onClick();
if (C.passage() !== 'bon') ko('le bouton remet les pinces sur le cuivre');
[/Au centre, du cuivre/, /conducteur, le courant y passe/, /gaine de plastique de couleur/, /isolant/, /on peut toucher le câble sans danger/, /En ce moment : pinces sur le cuivre/].forEach(function (re) {
  if (!re.test(panneau())) ko('le panneau doit expliquer le câble : ' + re.source);
});
if (!/Il te reste|Bilan\./.test(panneau()) || colonnes().join(' ').indexOf('âble') >= 0) ko('le câble n\'est pas une matière : il ne se range pas dans le tableau');
puce('Fil de cuivre').onclick(); H.controle('cable').onClick();
if (C.etat().objet !== 'cable' || C.passage() !== 'bon') ko('le bouton « câble » amène d\'abord le câble, pinces sur le cuivre');
if (role('sens').filter(vu).length) ko('le câble n\'a pas de symbole : pas d\'étiquette « ouvert / fermé »');

/* --- L'interrupteur ----------------------------------------------------------- */
puce('Interrupteur').onclick();
if (C.passage() !== 'non' || vus('lueur').length || !/ouvert : de l'air/.test(bilan()) || strip(role('sens')[0].plaintext) !== 'ouvert') ko('interrupteur ouvert au départ : le courant ne passe pas');
var y0 = role('lame')[0].dataY[1]; board.update();
C.clic(C.zone[0], C.zone[1]); tic(2);
if (C.passage() !== 'bon' || vus('lueur').length !== 1 || !vus('electron').length || !/fermé : ses lames de métal se touchent/.test(bilan()) || strip(role('sens')[0].plaintext) !== 'fermé') ko('un clic ferme l\'interrupteur : la lampe brille');
if (Math.abs(role('lame')[0].dataY[1] - C.zone[1]) > 1e-6 || !(y0 > C.zone[1] + 20)) ko('la lame doit être levée quand il est ouvert, à plat quand il est fermé');
C.clic(40, 440);
if (C.passage() !== 'bon') ko('un clic ailleurs ne doit pas actionner l\'interrupteur');
H.controle('interrupteur').onClick();
if (C.passage() !== 'non' || vus('electron').length) ko('le bouton rouvre l\'interrupteur');
if (!/comme un conducteur/.test(panneau()) || !/comme un isolant/.test(panneau()) || !/En ce moment : ouvert/.test(panneau())) ko('le panneau doit expliquer l\'interrupteur');

/* --- La diode ------------------------------------------------------------------ */
function triangle() { var s = board.objectsList.filter(function (o) { return o.elType === 'curve' && o.dataX && o.dataX.length > 20 && o.visProp.strokewidth === 2 && Math.abs(o.dataY[0] - 92) < 12; })[0]; return s ? s.dataX.filter(function (x) { return !isNaN(x); }) : []; }
puce('Diode').onclick(); tic(2);
if (C.passage() !== 'bon' || vus('lueur').length !== 1 || !/Sens passant/.test(bilan()) || strip(role('sens')[0].plaintext) !== 'sens passant') ko('diode dans le sens passant au départ : la lampe brille');
var xa = role('anneau')[0].dataX[0];
H.controle('diode').onClick(); tic(2);
if (C.passage() !== 'non' || vus('lueur').length || vus('electron').length || !/Sens bloquant/.test(bilan()) || strip(role('sens')[0].plaintext) !== 'sens bloquant') ko('diode retournée : sens bloquant, la lampe s\'éteint');
if (!(role('anneau')[0].dataX[0] > xa + 20)) ko('retournée, la diode doit montrer son anneau de l\'autre côté');
C.clic(C.zone[0], C.zone[1]);
if (C.passage() !== 'bon') ko('un clic sur la diode la retourne');
if (!/sens passant/.test(panneau()) || !/interrupteur fermé/.test(panneau()) || !/interrupteur ouvert/.test(panneau())) ko('le panneau doit comparer la diode à un interrupteur');
// depuis une matière, les boutons amènent d'abord l'objet sans le basculer
puce('Fil de cuivre').onclick(); H.controle('diode').onClick();
if (C.etat().objet !== 'diode' || C.passage() !== 'bon') ko('le bouton « diode » amène d\'abord la diode, sans la retourner');

/* --- Vider ---------------------------------------------------------------------- */
H.controle('vider').onClick();
if (!/Il te reste 11 objets/.test(panneau()) || !/Choisis un objet/.test(bilan()) || vus('lueur').length || vus('electron').length || !/Essaie aussi le câble/.test(panneau())) ko('« Vider le tableau » doit tout remettre à zéro');

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Conducteurs et isolants : 11 matières triées (lampe, électrons, phrase, tableau), électrons de − vers + et jamais dans l\'eau salée, câble (cuivre : la lampe brille ; gaine : éteinte), interrupteur ouvert/fermé, diode passante/bloquante.');
