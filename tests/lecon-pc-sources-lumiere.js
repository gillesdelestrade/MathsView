/*
 * La leçon « Les sources de lumière » (5ème, physique-chimie), montée avec
 * le VRAI JSXGraph (renderer « no »), horloge avancée tic par tic.
 *
 *   La propagation — les cercles partent de la source, leur rayon grandit à
 *   la vitesse annoncée ; les deux rayons émis (vers l'œil, vers l'objet)
 *   s'allongent AVEC le front et s'arrêtent à leur cible.
 *   L'ordre des choses — l'œil voit la source quand le rayon direct est
 *   arrivé ; l'objet reste sombre, sans cercles ni rayon, tant que la lumière
 *   ne l'a pas atteint ; ensuite ses cercles partent de LUI et son rayon va
 *   de l'objet vers l'œil, jamais l'inverse.
 *   La source éteinte — plus rien : ni cercles, ni rayons, objet sombre.
 *   Les quatre scènes, leurs noms, la puce active, le panneau.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/5eme/sources-lumiere.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board, C = board.mvLumiere, P = C.points, V = C.vitesse, T = C.instants;
function tic(n) { for (var i = 0; i < (n || 1); i++) tics[0](); }
function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function trace(o) { return !isNaN(o.dataX[0]); }
function bilan() { return strip(role('bilan')[0].plaintext); }
function panneau() { return strip(H.panneau()); }
function faits() { return (H.panneau().match(/data-fait="1"/g) || []).length; }
function d(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
function pres(a, b, eps) { return Math.abs(a - b) < (eps || 1e-6); }
// un rayon : son origine, son bout, sa longueur
function rayon(r) { var o = role(r)[0]; if (!trace(o)) return null; var a = [o.dataX[0], o.dataY[0]], b = [o.dataX[1], o.dataY[1]]; return { a: a, b: b, l: d(a, b) }; }
// les cercles tracés : leur centre (moyenne des points) et leur rayon
function cercles(r) {
  return role(r).filter(trace).map(function (o) {
    var n = o.dataX.length - 1, cx = 0, cy = 0, i;
    for (i = 0; i < n; i++) { cx += o.dataX[i] / n; cy += o.dataY[i] / n; }
    return { c: [cx, cy], r: d([o.dataX[0], o.dataY[0]], [cx, cy]), o: o };
  });
}
function plusGrand(r) { return cercles(r).reduce(function (m, c) { return Math.max(m, c.r); }, 0); }
// la couleur de la plus grosse pièce de l'objet (celle qui a le plus de sommets tracés)
function couleurObjet() { var p = role('objet-piece').filter(trace).sort(function (a, b) { return b.dataX.length - a.dataX.length; })[0]; return p.visProp.fillcolor; }
var puces = H.parClasse('lumiere-scene');
function puce(nom) { return puces.filter(function (b) { return b.textContent === nom; })[0]; }

var L_SE = d(P.S, P.E), L_SO = d(P.S, P.O), L_OE = d(P.O, P.E);
if (!pres(T.oeil, L_SE / V) || !pres(T.objet, L_SO / V) || !pres(T.objetOeil, (L_SO + L_OE) / V)) ko('les instants d\'arrivée ne correspondent pas aux distances');
if (!(T.oeil < T.objet)) ko('le contrôle suppose que la lumière atteint l\'œil avant l\'objet');
if (puces.length !== 4) ko('quatre scènes attendues');

/* --- Au départ : la lumière n'est pas encore partie --------------------------- */
board.update();
if (C.etape() !== 1 || cercles('onde-source').length || rayon('rayon-direct') || rayon('rayon-diffuse')) ko('au départ : source allumée, encore aucun cercle ni rayon');
if (!/le Soleil émet sa propre lumière/i.test(bilan())) ko('au départ : phrase inattendue « ' + bilan() + ' »');
var sombre = couleurObjet();

/* --- La propagation, tic par tic ---------------------------------------------- */
function suivre(nom) {
  var vuOeil = false, vuObjet = false, prev = { rd: 0, re: 0, rf: 0 }, n = 0;
  while (C.temps() < T.objetOeil + 1 && n++ < 2000) {
    tic();
    var t = C.temps(), rd = rayon('rayon-direct'), re = rayon('rayon-eclaire'), rf = rayon('rayon-diffuse'), o1 = cercles('onde-source'), o2 = cercles('onde-objet');
    if (!rd || !re) { ko(nom + ' : les deux rayons émis doivent partir dès que la source éclaire'); return; }
    // les rayons partent de la source, vers leur cible, et suivent le front
    if (!pres(d(rd.a, P.S), 0) || !pres(d(re.a, P.S), 0)) ko(nom + ' : les rayons émis partent de la source');
    if (!pres(rd.l, Math.min(V * t, L_SE), 1e-4) || !pres(re.l, Math.min(V * t, L_SO), 1e-4)) ko(nom + ' : un rayon émis ne suit pas le front (t = ' + t.toFixed(2) + ')');
    if (!pres(d(rd.a, rd.b) + d(rd.b, P.E), L_SE, 1e-4) || !pres(d(re.a, re.b) + d(re.b, P.O), L_SO, 1e-4)) ko(nom + ' : un rayon émis ne va pas droit vers sa cible');
    if (rd.l < prev.rd - 1e-9 || re.l < prev.re - 1e-9) ko(nom + ' : un rayon raccourcit');
    // les cercles de la source : centrés sur elle, le premier est le front
    if (!o1.length || o1.some(function (c) { return d(c.c, P.S) > 0.01; })) ko(nom + ' : les cercles émis sont centrés sur la source');
    if (V * t < 600 && !pres(plusGrand('onde-source'), V * t, 0.01)) ko(nom + ' : le front n\'est pas à la distance V × t (t = ' + t.toFixed(2) + ')');
    // l'objet : rien tant que la lumière ne l'a pas atteint
    var eclaire = t >= T.objet;
    if (!eclaire && (rf || o2.length || couleurObjet() !== sombre)) ko(nom + ' : l\'objet ne peut rien renvoyer avant d\'être éclairé (t = ' + t.toFixed(2) + ')');
    if (eclaire && t > T.objet + 0.05) {
      if (!rf || !o2.length) { ko(nom + ' : éclairé, l\'objet doit diffuser (cercles et rayon)'); return; }
      if (couleurObjet() === sombre) ko(nom + ' : éclairé, l\'objet doit prendre sa couleur');
      if (o2.some(function (c) { return d(c.c, P.O) > 0.01; })) ko(nom + ' : les cercles diffusés sont centrés sur l\'objet');
      if (!pres(plusGrand('onde-objet'), V * (t - T.objet), 0.01) && V * (t - T.objet) < 470) ko(nom + ' : le front diffusé n\'est pas à la bonne distance');
      if (!pres(d(rf.a, P.O), 0)) ko(nom + ' : le rayon diffusé part de l\'objet, pas de l\'œil');
      if (!pres(rf.l, Math.min(V * (t - T.objet), L_OE), 1e-4) || !pres(d(rf.a, rf.b) + d(rf.b, P.E), L_OE, 1e-4)) ko(nom + ' : le rayon diffusé ne suit pas son front vers l\'œil');
      if (rf.l < prev.rf - 1e-9) ko(nom + ' : le rayon diffusé raccourcit');
      prev.rf = rf.l;
    }
    prev.rd = rd.l; prev.re = re.l;
    // ce que voit l'œil
    var vs = vu(role('voit-source')[0]), vo = vu(role('voit-objet')[0]);
    if (vs !== (t >= T.oeil)) ko(nom + ' : l\'œil voit la source quand le rayon direct est arrivé, pas avant');
    if (vo !== (t >= T.objetOeil)) ko(nom + ' : l\'œil voit l\'objet quand le rayon diffusé est arrivé, pas avant');
    if (vs && !pres(rd.l, L_SE)) ko(nom + ' : « voit la source » alors que le rayon n\'est pas arrivé');
    if (vo && !(rf && pres(rf.l, L_OE))) ko(nom + ' : « voit l\'objet » alors que le rayon n\'est pas arrivé');
    vuOeil = vuOeil || vs; vuObjet = vuObjet || vo;
    // la flèche de chaque rayon n'apparaît qu'une fois le milieu dépassé
    [['rayon-direct', rd, L_SE], ['rayon-eclaire', re, L_SO], ['rayon-diffuse', rf, L_OE]].forEach(function (x) {
      var f = trace(role(x[0] + '-fleche')[0]);
      if (f && !(x[1] && x[1].l > x[2] / 2)) ko(nom + ' : une flèche sans son rayon');
    });
    var attendu = t >= T.objetOeil ? 4 : t >= T.objet ? 3 : t >= T.oeil ? 2 : 1;
    if (C.etape() !== attendu || faits() !== attendu) ko(nom + ' : étape ' + C.etape() + ', ' + faits() + ' lignes cochées au panneau, attendu ' + attendu);
  }
  if (!vuOeil || !vuObjet) ko(nom + ' : la lumière n\'est jamais arrivée dans l\'œil');
}
suivre('Soleil et planète');
if (!/diffusée par la planète entre dans l'œil : on voit la planète/.test(bilan())) ko('à la fin : phrase inattendue « ' + bilan() + ' »');
// les flèches pointent dans le sens de la lumière : la pointe (premier sommet) est plus près de la cible que la base
[['rayon-direct', P.E], ['rayon-eclaire', P.O], ['rayon-diffuse', P.E]].forEach(function (x) {
  var f = role(x[0] + '-fleche')[0];
  if (!trace(f)) { ko(x[0] + ' : flèche absente à la fin'); return; }
  if (!(d([f.dataX[0], f.dataY[0]], x[1]) < d([f.dataX[1], f.dataY[1]], x[1]))) ko(x[0] + ' : la flèche pointe à l\'envers');
});
// longtemps après, les cercles continuent de partir et restent dans les limites
tic(600);
if (!cercles('onde-source').length || !cercles('onde-objet').length || plusGrand('onde-source') > 641 || plusGrand('onde-objet') > 481) ko('la lumière doit continuer de se propager, sans cercle démesuré');
if (C.etape() !== 4) ko('longtemps après : toujours à l\'étape 4');

/* --- La source éteinte ---------------------------------------------------------- */
H.controle('source').onClick(); tic(30);
if (C.etape() !== 0 || cercles('onde-source').length || cercles('onde-objet').length || rayon('rayon-direct') || rayon('rayon-eclaire') || rayon('rayon-diffuse')) ko('source éteinte : ni cercles ni rayons');
if (couleurObjet() !== sombre || vu(role('voit-source')[0]) || vu(role('voit-objet')[0])) ko('source éteinte : l\'objet redevient sombre, l\'œil ne voit rien');
if (!/Source éteinte/.test(bilan()) || !/ne produit aucune lumière/.test(panneau()) || strip(role('type-source')[0].plaintext) !== 'source éteinte') ko('source éteinte : la figure et le panneau doivent le dire');
if (C.temps() !== 0) ko('source éteinte : l\'horloge ne tourne pas');
H.controle('source').onClick();
if (C.etape() !== 1 || C.temps() !== 0) ko('rallumée, la lumière repart de la source');
tic(Math.ceil(T.oeil / 0.04) + 2);
if (C.etape() !== 2 || !/entre dans l'œil : on voit le Soleil/.test(bilan())) ko('rallumée : la lumière arrive d\'abord dans l\'œil');
H.controle('relancer').onClick();
if (C.temps() !== 0 || rayon('rayon-direct')) ko('« Relancer » remet la lumière au départ');
H.controle('source').onClick(); H.controle('relancer').onClick();
if (!C.etat().allumee) ko('« Relancer » rallume une source éteinte');

/* --- Les quatre scènes ----------------------------------------------------------- */
var NOMS = { 'Soleil et planète': ['le Soleil', 'la planète'], 'Soleil et Lune': ['le Soleil', 'la Lune'], 'Ampoule et vase': ['l\'ampoule', 'le vase'], 'Bougie et table': ['la bougie', 'la table'] };
var teintes = {};
Object.keys(NOMS).forEach(function (nom) {
  var b = puce(nom), a = NOMS[nom];
  if (!b) { ko('scène absente : ' + nom); return; }
  H.controle('source').onClick();                       // on part d'une source éteinte : choisir une scène la rallume
  b.onclick();
  if (!C.etat().allumee || C.temps() !== 0) ko(nom + ' : choisir une scène relance la lumière');
  if (b.className.indexOf('active') < 0 || puces.filter(function (x) { return x.className.indexOf('active') >= 0; }).length !== 1) ko(nom + ' : une seule puce active');
  var t = H.textes().map(function (x) { return x.t; });
  if (t.indexOf(a[0]) < 0 || t.indexOf(a[1]) < 0 || t.indexOf('source primaire') < 0 || t.indexOf('objet diffusant') < 0) ko(nom + ' : la source et l\'objet doivent être nommés sur la figure');
  if (!role('source-piece').filter(trace).length || !role('objet-piece').filter(trace).length) ko(nom + ' : source ou objet non dessiné');
  sombre = couleurObjet();
  if (nom !== 'Soleil et planète') suivre(nom);
  else tic(Math.ceil(T.objetOeil / 0.04) + 5);
  if (strip(role('voit-source')[0].plaintext) !== 'voit ' + a[0] || strip(role('voit-objet')[0].plaintext) !== 'voit ' + a[1]) ko(nom + ' : l\'œil doit dire ce qu\'il voit');
  if (panneau().indexOf('on voit ' + a[0]) < 0 || panneau().indexOf('on voit ' + a[1]) < 0 || !/source primaire/.test(panneau()) || !/objet diffusant/.test(panneau())) ko(nom + ' : le panneau doit raconter le trajet');
  if (/éclairée?, (il|elle)/i.test(panneau()) && /le vase/.test(a[1]) !== /Éclairé, il/.test(panneau())) ko(nom + ' : accord de « éclairé »');
  teintes[role('rayon-diffuse')[0].visProp.strokecolor] = 1;
  if (role('rayon-diffuse')[0].visProp.strokecolor === role('rayon-direct')[0].visProp.strokecolor) ko(nom + ' : la lumière diffusée doit se distinguer de la lumière émise');
  // la flamme et le halo disparaissent quand on éteint
  var allume = role('source-piece').filter(trace).length;
  H.controle('source').onClick();
  if (!(role('source-piece').filter(trace).length < allume)) ko(nom + ' : éteinte, la source doit perdre son halo');
  H.controle('source').onClick();
});
if (Object.keys(teintes).length !== 4) ko('chaque objet diffuse sa propre teinte');

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Sources de lumière : 4 scènes suivies tic par tic — cercles centrés sur la source puis sur l\'objet, rayons collés au front, l\'objet ne diffuse qu\'une fois éclairé, l\'œil voit la source puis l\'objet, source éteinte = plus rien.');
