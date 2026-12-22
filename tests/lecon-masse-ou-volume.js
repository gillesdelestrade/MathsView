/*
 * La leçon « Masse ou volume ? » (5ème, physique-chimie), montée avec le VRAI
 * JSXGraph (renderer « no »).
 *
 * Tout est relu sur la FIGURE : la masse sur l'afficheur de la balance et sur
 * la carte « Combien c'est lourd ? », le volume sur la carte « Quelle place
 * ça occupe ? » et sur le bloc lui-même (le cube de son côté, à l'échelle du
 * cube repère de 1 L). Le contrôle a ses propres masses d'un litre, et en
 * recalcule le volume d'un kilogramme :
 *   – volet 1 : le litre d'eau fait monter la balance à 1,000 kg, et pas avant ;
 *   – volet 2 : le bloc a la MÊME taille pour toutes les matières, la balance
 *     affiche la masse d'un litre de chacune — toutes différentes ;
 *   – volet 3 : la balance affiche 1,000 kg pour toutes, le bloc a le volume
 *     d'un kilogramme de chacune — plus c'est dense, plus c'est petit.
 * Puis le rejeu à l'identique et la remise à zéro.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var H = monter('lessons/pc/5eme/masse-ou-volume.js');
var L = H.lecon, board = H.board;
var err = [];
function ko(m) { if (err.length < 25 && err.indexOf(m) < 0) err.push(m); }

if (L.matiere !== 'pc' || L.category !== 'chimie' || L.level !== '5eme') ko('la leçon doit être en physique-chimie (pc), domaine chimie, niveau 5ème');
if (L.subcategory !== 'Masse, volume, masse volumique') ko('la leçon se range avec masse, volume et masse volumique');
if (!L.exercices || L.exercices.indexOf('pc-masse-ou-volume') < 0) ko('la leçon doit mener aux exercices pc-masse-ou-volume');
if (avertissements.length) ko('le moteur se plaint de la déclaration : ' + avertissements[0]);
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
if (!L.fiche || !L.fiche.points || L.fiche.figures.length !== 2) ko('la fiche bristol manque (deux figures attendues)');
['combien c\'est lourd', 'quelle place ça occupe', 'que pour l\'eau'].forEach(function (mot) {
  if (L.description.toLowerCase().indexOf(mot) < 0) ko('la description doit dire « ' + mot + ' »');
});

/* La masse d'un litre, en grammes : les valeurs du contrôle, pas celles de la leçon. */
var G1L = { 'eau': 1000, 'huile': 920, 'miel': 1400, 'sable sec': 1600, 'plomb': 11300, 'plumes': 20 };
var NOMS = Object.keys(G1L);
var VOLETS = { eau: '1 · ', volume: '2 · ', masse: '3 · ' };

if (H.chips().length !== 9) ko('trois volets et six matières attendus, ' + H.chips().length + ' pastilles');
NOMS.forEach(function (n) { if (!H.chip(n)) ko('pas de pastille « ' + n + ' »'); });
Object.keys(VOLETS).forEach(function (v) { if (!H.chip(VOLETS[v])) ko('pas de pastille pour le volet ' + v); });
if (!H.controle('rejouer') || !H.controle('reset')) ko('il manque un bouton (rejouer, reset)');
if (!H.steps || H.steps.length !== 4) ko('au chargement, le volet de l\'eau doit être prêt : 4 étapes, ' + (H.steps ? H.steps.length : 'aucune'));

/* ------------------------------------------------------------------ */
/* Lecture de la figure                                                */
/* ------------------------------------------------------------------ */
function parNom(nom) { var r = null; board.objectsList.forEach(function (o) { if (o.name === nom) r = o; }); return r; }
function visible(o) { var v = o.visProp.visible; if (typeof v === 'function') v = v(); return !!v; }
function texteDe(nom) { var o = parNom(nom); return o && visible(o) ? String(o.plaintext || '').trim() : ''; }
// « 0,920 kg » sur l'afficheur → grammes
function balance() {
  var m = /^(\d+,\d{3}) kg$/.exec(texteDe('afficheur'));
  if (!m) { ko('l\'afficheur de la balance est illisible : « ' + texteDe('afficheur') + ' »'); return NaN; }
  return Math.round(lireNombre(m[1]) * 1000);
}
// « m = 920 g = 0,92 kg » → la première valeur, en grammes ; « V ≈ 88 mL = 0,088 L » → en mL
function carte(nom, unites) {
  var t = texteDe(nom), m = /^[mV] [=≈] ([\d,\s\u202f]+) (kg|g|L|mL)\b/.exec(t);
  if (!m) return { brut: t, v: NaN };
  return { brut: t, v: lireNombre(m[1]) * unites[m[2]] };
}
function carteMasse() { return carte('valeur-masse', { kg: 1000, g: 1 }); }
function carteVolume() { return carte('valeur-volume', { L: 1000, mL: 1 }); }
// la face avant du bloc : sa largeur, sa hauteur ; null s'il n'y a rien sur la balance
function face() {
  var f = parNom('face-avant');
  if (!f || !visible(f) || isNaN(f.dataX[0])) return null;
  var xs = f.dataX, ys = f.dataY;
  return { l: Math.max.apply(null, xs) - Math.min.apply(null, xs), h: Math.max.apply(null, ys) - Math.min.apply(null, ys), bas: Math.min.apply(null, ys) };
}
// le côté du cube de 1 L : le récipient (volets 1 et 2) ou le repère en pointillés (volet 3)
function coteLitre() {
  var c = null;
  ['recipient', 'repere'].forEach(function (n) {
    var o = parNom(n);
    if (o && visible(o) && !isNaN(o.dataX[0])) c = o.dataX[1] - o.dataX[0];
  });
  return c;
}
function instantane() {
  return [texteDe('afficheur'), texteDe('valeur-masse'), texteDe('valeur-volume'), texteDe('verdict'), JSON.stringify(face()), coteLitre(), H.panneau()].join(' § ');
}
function couleurFace() { return parNom('face-avant').visProp.fillcolor; }
var joues = 0;
function jouer(n) { H.jouer(n); joues += n; H.sain('étape ' + n, ko); }

/* ------------------------------------------------------------------ */
/* Volet 1 : l'eau                                                     */
/* ------------------------------------------------------------------ */
H.remiseAZero(); board.update();
if (face()) ko('au repos, rien n\'est posé sur la balance');
if (balance() !== 0) ko('au repos, la balance affiche 0');
if (H.panneau().indexOf('Combien c\'est lourd ?') < 0 || H.panneau().indexOf('Quelle place ça occupe ?') < 0) ko('le panneau d\'accueil doit poser les deux questions');
jouer(1);   // le récipient vide
if (!coteLitre()) ko('étape 1 : le récipient de 1 L doit être posé');
if (face() || balance() !== 0) ko('étape 1 : le récipient est vide, la balance (tarée) affiche 0');
jouer(2);   // sa contenance
if (texteDe('valeur-volume').indexOf('1 dm³ = 1 L') < 0) ko('étape 2 : la carte du volume doit dire 1 dm³ = 1 L, elle dit « ' + texteDe('valeur-volume') + ' »');
if (balance() !== 0) ko('étape 2 : connaître la contenance ne pèse rien, la balance reste à 0');
// à mi-remplissage : un demi-litre, un demi-kilo
H.jouer(2); H.steps[2].step(0.5); board.update(); H.sain('mi-remplissage', ko);
if (balance() !== 500) ko('récipient à moitié plein d\'eau : la balance devrait afficher 0,500 kg, elle affiche ' + texteDe('afficheur'));
if (carteVolume().v !== 500) ko('récipient à moitié plein : V = 500 mL attendu, « ' + carteVolume().brut + ' »');
if (!face() || Math.abs(face().h / coteLitre() - 0.5) > 1e-9) ko('récipient à moitié plein : l\'eau doit monter à mi-hauteur');
jouer(3);   // plein
if (balance() !== 1000) ko('1 L d\'eau : la balance doit afficher 1,000 kg, elle affiche ' + texteDe('afficheur'));
if (carteMasse().v !== 1000) ko('1 L d\'eau : la carte de la masse doit dire 1 kg, « ' + carteMasse().brut + ' »');
if (carteVolume().v !== 1000) ko('1 L d\'eau : la carte du volume doit dire 1 L, « ' + carteVolume().brut + ' »');
if (Math.abs(face().h - coteLitre()) > 1e-9 || Math.abs(face().l - coteLitre()) > 1e-9) ko('1 L d\'eau remplit exactement le récipient');
jouer(4);   // pourquoi
var pan = H.panneau();
if (pan.indexOf('1795') < 0) ko('le dernier panneau doit raconter le choix de 1795');
if (pan.indexOf('pour l\'eau seulement') < 0) ko('le dernier panneau doit dire que ce n\'est vrai que pour l\'eau');
['1 mL ↔ 1 g', '1 L ↔ 1 kg', '1 m³ ↔ 1 t'].forEach(function (e) { if (pan.indexOf(e) < 0) ko('le dernier panneau doit donner « ' + e + ' »'); });
if (texteDe('verdict').indexOf('1 L ↔ 1 kg') < 0) ko('la figure doit afficher l\'échelle de l\'eau à la fin du volet 1');
if (H.parClasse('mov-choix-matiere')[0].style.display !== 'none') ko('volet 1 : les pastilles de matière sont cachées');

/* ------------------------------------------------------------------ */
/* Volet 2 : même volume                                               */
/* ------------------------------------------------------------------ */
H.chip(VOLETS.volume).onclick();
if (H.parClasse('mov-choix-matiere')[0].style.display === 'none') ko('volet 2 : les pastilles de matière doivent être montrées');
var masses = {}, tailles = {}, couleurs = {};
NOMS.forEach(function (n) {
  H.chip(n).onclick();
  if (!H.steps || H.steps.length !== 3) { ko('volet 2, ' + n + ' : 3 étapes attendues'); return; }
  jouer(1);
  if (face() || balance() !== 0) ko('volet 2, ' + n + ' : le récipient commence vide, balance à 0');
  // la balance monte avec le remplissage
  var avant = 0;
  [0.25, 0.5, 0.75].forEach(function (p) {
    H.jouer(1); H.steps[1].step(p); board.update(); H.sain(n + ' à ' + p, ko);
    if (balance() <= avant) ko('volet 2, ' + n + ' : la balance doit monter pendant le remplissage');
    avant = balance();
  });
  jouer(3);
  masses[n] = balance(); tailles[n] = face().l * face().h; couleurs[n] = couleurFace();
  if (balance() !== G1L[n]) ko('1 L de ' + n + ' : ' + G1L[n] + ' g attendus sur la balance, elle affiche ' + texteDe('afficheur'));
  if (carteMasse().v !== G1L[n]) ko('1 L de ' + n + ' : la carte de la masse dit « ' + carteMasse().brut + ' »');
  if (carteVolume().v !== 1000) ko('1 L de ' + n + ' : la carte du volume doit rester à 1 L, « ' + carteVolume().brut + ' »');
  if (Math.abs(face().h - coteLitre()) > 1e-9 || Math.abs(face().l - coteLitre()) > 1e-9) ko('1 L de ' + n + ' doit remplir exactement le récipient');
  var p2 = H.panneau();
  if (p2.indexOf('Même volume') < 0 || p2.indexOf('masses différentes') < 0) ko('volet 2, ' + n + ' : le bilan doit dire « même volume, masses différentes »');
  if (n !== 'eau') {
    var sens = G1L[n] > 1000 ? 'plus lourd' : 'plus léger';
    if (p2.indexOf(sens) < 0) ko('1 L de ' + n + ' est ' + sens + ' qu\'un litre d\'eau : le panneau doit le dire');
  }
  if (!/class="actif"[^>]*><td[^>]*>/.test(p2) || p2.split('class="actif"').length !== 2) ko('volet 2, ' + n + ' : une ligne du tableau, et une seule, doit être surlignée');
  else if (p2.split('class="actif"')[1].split('</td>')[0].replace(/^.*>/, '') !== n) ko('volet 2 : la ligne surlignée doit être celle de ' + n);
});
NOMS.forEach(function (a, i) {
  NOMS.slice(i + 1).forEach(function (c) {
    if (masses[a] === masses[c]) ko('volet 2 : ' + a + ' et ' + c + ' ne doivent pas avoir la même masse');
    if (Math.abs(tailles[a] - tailles[c]) > 1e-9) ko('volet 2 : ' + a + ' et ' + c + ' doivent occuper la même place');
    if (couleurs[a] === couleurs[c]) ko('volet 2 : ' + a + ' et ' + c + ' doivent se distinguer par la couleur');
  });
});

/* ------------------------------------------------------------------ */
/* Volet 3 : même masse                                                */
/* ------------------------------------------------------------------ */
H.chip(VOLETS.masse).onclick();
var volumes = {};
NOMS.forEach(function (n) {
  H.chip(n).onclick();
  if (!H.steps || H.steps.length !== 3) { ko('volet 3, ' + n + ' : 3 étapes attendues'); return; }
  var attendu = 1e6 / G1L[n];   // mL occupés par 1 kg
  jouer(1);   // le repère : 1 kg d'eau
  if (balance() !== 1000 || carteVolume().v !== 1000) ko('volet 3, ' + n + ' : on part de 1 kg d\'eau, qui occupe 1 L');
  if (!coteLitre() || Math.abs(face().l - coteLitre()) > 1e-9) ko('volet 3 : le kilo d\'eau doit remplir exactement le cube repère de 1 L');
  H.jouer(1); H.steps[1].step(0.5); board.update(); H.sain(n + ' en transformation', ko);
  if (balance() !== 1000) ko('volet 3, ' + n + ' : la balance ne doit pas bouger pendant la transformation');
  jouer(3);
  if (balance() !== 1000) ko('1 kg de ' + n + ' : la balance doit afficher 1,000 kg, elle affiche ' + texteDe('afficheur'));
  if (carteMasse().v !== 1000) ko('1 kg de ' + n + ' : la carte de la masse dit « ' + carteMasse().brut + ' »');
  var lu = carteVolume().v;
  if (!(Math.abs(lu - attendu) <= 0.5 + 1e-9)) ko('1 kg de ' + n + ' : ' + attendu.toFixed(1) + ' mL attendus, la carte dit « ' + carteVolume().brut + ' »');
  // le dessin : un cube dont le volume, à l'échelle du repère, est celui annoncé
  var f = face(), dessine = Math.pow(f.l / coteLitre(), 3) * 1000;
  if (Math.abs(f.l - f.h) > 1e-9) ko('1 kg de ' + n + ' : le bloc doit être un cube');
  if (Math.abs(dessine / attendu - 1) > 0.01) ko('1 kg de ' + n + ' : le bloc dessiné fait ' + dessine.toFixed(1) + ' mL, pas ' + attendu.toFixed(1));
  if (Math.abs(f.bas - (-1.68)) > 1e-9) ko('1 kg de ' + n + ' : le bloc doit reposer sur le plateau');
  volumes[n] = dessine;
  var p3 = H.panneau();
  if (p3.indexOf('Même masse') < 0 || p3.indexOf('volumes différents') < 0) ko('volet 3, ' + n + ' : le bilan doit dire « même masse, volumes différents »');
  if (n !== 'eau') {
    var sens = attendu > 1000 ? 'plus de place' : 'moins de place';
    if (p3.indexOf(sens) < 0) ko('1 kg de ' + n + ' prend ' + sens + ' qu\'un kilo d\'eau : le panneau doit le dire');
  }
});
// plus un litre est lourd, moins un kilo prend de place
NOMS.forEach(function (a) {
  NOMS.forEach(function (c) {
    if (G1L[a] > G1L[c] && !(volumes[a] < volumes[c])) ko('volet 3 : 1 kg de ' + a + ' doit prendre moins de place que 1 kg de ' + c);
  });
});
// tout tient dans le cadre, à gauche des cartes
H.chip('plumes').onclick(); jouer(3);
board.objectsList.forEach(function (o) {
  if (!/^face-/.test(o.name || '')) return;
  for (var i = 0; i < o.dataX.length; i++) {
    if (o.dataX[i] < -7.9 || o.dataX[i] > -1.0 || o.dataY[i] > 5.3) ko('le kilo de plumes déborde : ' + o.name + ' passe par (' + o.dataX[i].toFixed(2) + ' ; ' + o.dataY[i].toFixed(2) + ')');
  }
});

/* ------------------------------------------------------------------ */
/* Rejeu, remise à zéro                                                */
/* ------------------------------------------------------------------ */
H.chip('plomb').onclick(); H.jouer(3);
var a = instantane();
H.chip('miel').onclick(); H.jouer(2);
H.chip('plomb').onclick(); H.jouer(3);
if (a !== instantane()) ko('rejouer le kilo de plomb ne redonne pas la même figure');
H.jouer(1); H.jouer(3);
if (a !== instantane()) ko('revenir en arrière puis rejouer ne redonne pas la même figure');
H.controle('reset').onClick();
if (H.steps) ko('réinitialiser doit annuler l\'animation');
if (face() || balance() !== 0) ko('réinitialisé, la balance est vide et affiche 0');
H.controle('rejouer').onClick();
if (!H.steps || H.steps.length !== 3) ko('« Rejouer » doit recharger les étapes du volet en cours');

if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('1 L D\'EAU PÈSE 1 KG ; MÊME LITRE, SIX MASSES ; MÊME KILO, SIX VOLUMES — LUS SUR LA BALANCE, LES CARTES ET LE BLOC (' + joues + ' ÉTAPES JOUÉES)');
