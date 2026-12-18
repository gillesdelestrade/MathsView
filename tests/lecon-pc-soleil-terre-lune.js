/*
 * La leçon « Le système Soleil – Terre – Lune » (5ème, physique-chimie),
 * montée avec le VRAI JSXGraph (renderer « no »).
 *
 *   L'échelle — à chacun des quatre arrêts, les disques tracés sont mesurés
 *   (centre, rayon) et comparés aux vraies valeurs tenues ICI : rapport des
 *   diamètres, distances comptées en diamètres, files de 29 Terres, 109
 *   Terres et 106 Soleils exactement bout à bout. La règle graduée est
 *   remesurée contre la Terre ou le Soleil dessinés. Ce qui est trop petit
 *   pour être à l'échelle est signalé. Pendant les reculs, l'échelle ne fait
 *   que grandir.
 *   Une année — la Terre reste à distance constante du Soleil, la Lune de la
 *   Terre ; en 365,25 jours la Terre revient à son point de départ et la Lune
 *   a fait 13,37 tours, dans le même sens ; elle repasse 12 fois entre la
 *   Terre et le Soleil. La moitié éclairée de chacune regarde le Soleil.
 */
load('tests/lecon-pc-grandeurs-decor.js');
load('js/astres.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/5eme/soleil-terre-lune.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board, C = board.mvAstres;
// les vraies valeurs, tenues par le contrôle
var V = { dS: 1392000, dT: 12742, dL: 3474, TL: 384400, TS: 149600000, an: 365.25, mois: 27.32 };
function tic(n) { for (var i = 0; i < (n || 1); i++) tics[0](); }
function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function trace(o) { return o && !isNaN(o.dataX[0]); }
function dit(r) { return strip(role(r)[0].plaintext); }
function panneau() { return strip(H.panneau()); }
function d(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
function pres(a, b, tol) { return Math.abs(a / b - 1) < (tol || 0.01); }
// un disque tracé : son centre (moyenne des sommets) et son rayon
function disque(r) {
  var o = role(r)[0]; if (!trace(o)) return null;
  var n = o.dataX.length - 1, cx = 0, cy = 0, i;
  for (i = 0; i < n; i++) { cx += o.dataX[i] / n; cy += o.dataY[i] / n; }
  return { c: [cx, cy], r: d([o.dataX[0], o.dataY[0]], [cx, cy]) };
}
// une file de cercles tracée d'un seul trait : la liste des cercles (centre, rayon)
function file(r) {
  var o = role(r)[0], out = [], cur = [];
  if (!trace(o)) return out;
  function clos() { if (!cur.length) return; var n = cur.length - 1, cx = 0, cy = 0; for (var i = 0; i < n; i++) { cx += cur[i][0] / n; cy += cur[i][1] / n; } out.push({ c: [cx, cy], r: d(cur[0], [cx, cy]) }); cur = []; }
  for (var i = 0; i < o.dataX.length; i++) { if (isNaN(o.dataX[i])) clos(); else cur.push([o.dataX[i], o.dataY[i]]); }
  clos();
  return out;
}
function regle() {
  var o = role('regle')[0], xs = o.dataX.filter(function (x) { return !isNaN(x); }), px = Math.max.apply(null, xs) - Math.min.apply(null, xs), t = dit('regle-nom');
  var m = /^([\d\s  ]+) (millions? de km|km)$/.exec(t);
  if (!m) { ko('règle illisible : « ' + t + ' »'); return null; }
  return { px: px, km: lireNombre(m[1]) * (/million/.test(m[2]) ? 1e6 : 1) };
}
var puces = H.parClasse('astres-vue');
function puce(nom) { return puces.filter(function (b) { return b.textContent.indexOf(nom) >= 0; })[0]; }

/* --- Volet 1 : l'échelle ------------------------------------------------------- */
if (C.etat().vue !== 'echelle' || !H.steps || H.steps.length !== 3) ko('au départ : le volet « échelle », avec trois reculs à jouer pas à pas');
if (puces.length !== 2 || puce('échelle').className.indexOf('active') < 0) ko('deux volets, « L\'échelle » actif au départ');
function arret(n) {
  H.jouer(n);
  var T = disque('terre'), L = disque('lune'), S = disque('soleil'), g = regle(), nom = 'arrêt ' + n;
  if (!T || !L) { ko(nom + ' : la Terre et la Lune doivent être dessinées'); return {}; }
  if (Math.abs(T.c[1] - C.Y) > 1e-6 || Math.abs(L.c[1] - C.Y) > 1e-6) ko(nom + ' : les astres sont alignés');
  if (!(T.c[0] - T.r >= 0 && L.c[0] + L.r <= 640 && T.c[0] < L.c[0])) ko(nom + ' : la Terre et la Lune doivent tenir dans la figure');
  if (!/km/.test(dit('legende')) || !dit('legende-2')) ko(nom + ' : la légende doit donner les nombres');
  // la règle, remesurée contre l'astre le plus gros dessiné à l'échelle
  if (g) {
    var kmParPx = S && C.aLEchelle('soleil') && n >= 2 ? V.dS / (2 * S.r) : V.dT / (2 * T.r);
    if (C.aLEchelle('terre') || n >= 2) { if (!pres(g.km / g.px, kmParPx, 0.012)) ko(nom + ' : la règle annonce ' + g.km + ' km pour ' + g.px.toFixed(1) + ' px, les astres disent ' + (kmParPx * g.px).toFixed(0) + ' km'); }
    if (g.px < 40 || g.px > 171) ko(nom + ' : la règle doit rester lisible (' + g.px.toFixed(0) + ' px)');
    if ([1, 2, 5].indexOf(+String(g.km).charAt(0)) < 0 || !/^[125]0*$/.test(String(g.km))) ko(nom + ' : la règle doit porter un nombre rond (' + g.km + ')');
  }
  return { T: T, L: L, S: S, g: g };
}
var a0 = arret(0);
if (a0.T) {
  if (!pres(a0.T.r / a0.L.r, V.dT / V.dL)) ko('arrêt 0 : la Terre doit être ' + (V.dT / V.dL).toFixed(2) + ' fois plus large que la Lune (dessiné ' + (a0.T.r / a0.L.r).toFixed(2) + ')');
  if (a0.S) ko('arrêt 0 : pas encore de Soleil');
  if (a0.T.r < 60 || a0.L.c[0] - a0.L.r < a0.T.c[0] + a0.T.r) ko('arrêt 0 : deux gros disques côte à côte, sans se chevaucher');
  if (!/12 700 km/.test(dit('legende')) || !/3 500 km/.test(dit('legende')) || !/presque 4 fois/.test(dit('legende-2'))) ko('arrêt 0 : diamètres et rapport attendus dans la légende');
  if (!H.textes().some(function (t) { return /posée ici pour comparer/.test(t.t); })) ko('arrêt 0 : dire que la Lune n\'est pas à sa vraie distance');
}
var a1 = arret(1);
if (a1.T) {
  if (!pres(a1.T.r / a1.L.r, V.dT / V.dL, 0.02)) ko('arrêt 1 : la Terre et la Lune gardent leurs proportions');
  if (!pres((a1.L.c[0] - a1.T.c[0]) / (2 * a1.T.r), V.TL / V.dT)) ko('arrêt 1 : la Lune doit être à ' + (V.TL / V.dT).toFixed(1) + ' diamètres terrestres (dessiné ' + ((a1.L.c[0] - a1.T.c[0]) / (2 * a1.T.r)).toFixed(1) + ')');
  var f1 = file('file-terres');
  if (f1.length !== 29) ko('arrêt 1 : 29 Terres entre la Terre et la Lune (' + f1.length + ')');
  else {
    f1.forEach(function (c, i) { if (Math.abs(c.r - a1.T.r) > 0.05 || Math.abs(c.c[0] - (a1.T.c[0] + 2 * a1.T.r * (i + 1))) > 0.05) ko('arrêt 1 : les Terres de la file sont de la taille de la Terre, bout à bout'); });
    if (!(f1[28].c[0] + f1[28].r < a1.L.c[0] && a1.L.c[0] - (f1[28].c[0] + f1[28].r) < 2 * a1.T.r)) ko('arrêt 1 : la file s\'arrête juste avant la Lune');
  }
  if (!/384 000 km/.test(dit('legende')) || !/30 Terres/.test(dit('legende'))) ko('arrêt 1 : distance et « 30 Terres » attendus');
  if (a1.S || H.textes().some(function (t) { return /pour comparer/.test(t.t); })) ko('arrêt 1 : tout est à sa vraie place, pas de Soleil');
}
var a2 = arret(2);
if (a2.T) {
  if (!a2.S) ko('arrêt 2 : le Soleil doit apparaître');
  else {
    if (!pres(a2.S.r / a2.T.r, V.dS / V.dT, 0.02)) ko('arrêt 2 : le Soleil doit être ' + (V.dS / V.dT).toFixed(0) + ' fois plus large que la Terre (dessiné ' + (a2.S.r / a2.T.r).toFixed(1) + ')');
    if (d(a2.S.c, a2.T.c) > 0.01) ko('arrêt 2 : le Soleil est posé à la place de la Terre');
    if (!(a2.S.c[1] + a2.S.r < 480 && a2.S.c[1] - a2.S.r > 0)) ko('arrêt 2 : le Soleil tient dans la figure');
    if (!pres((a2.L.c[0] - a2.T.c[0]) / a2.S.r, V.TL / (V.dS / 2))) ko('arrêt 2 : l\'orbite de la Lune doit être à l\'échelle du Soleil');
    if (!(a2.L.c[0] - a2.T.c[0] < a2.S.r)) ko('arrêt 2 : l\'orbite de la Lune tient dans le Soleil');
    var orb = disque('orbite-lune-echelle');
    if (!orb || !pres(orb.r, a2.L.c[0] - a2.T.c[0]) || d(orb.c, a2.T.c) > 0.01) ko('arrêt 2 : l\'orbite de la Lune doit être tracée autour de la Terre');
    var f2 = file('file-109');
    if (f2.length !== 109) ko('arrêt 2 : 109 Terres sur le diamètre du Soleil (' + f2.length + ')');
    else {
      var bas = f2[0].c[1] - f2[0].r, haut = f2[108].c[1] + f2[108].r;
      if (!pres(haut - bas, 2 * a2.S.r, 0.01)) ko('arrêt 2 : les 109 Terres couvrent le diamètre du Soleil (' + (haut - bas).toFixed(1) + ' px pour ' + (2 * a2.S.r).toFixed(1) + ')');
      if (Math.abs(f2[1].c[1] - f2[0].c[1] - 2 * f2[0].r) > 0.01 || !pres(f2[0].r, a2.T.r, 0.02)) ko('arrêt 2 : des Terres à l\'échelle, bout à bout');
    }
  }
  if (!/1 400 000 km/.test(dit('legende')) || !/109 fois/.test(dit('legende')) || !/orbite de la Lune/.test(dit('legende-2'))) ko('arrêt 2 : légende attendue');
  if (!H.textes().some(function (t) { return /posé ici pour comparer/.test(t.t); })) ko('arrêt 2 : dire que le Soleil n\'est pas à sa vraie distance');
}
var a3 = arret(3);
if (a3.T) {
  if (!a3.S) ko('arrêt 3 : le Soleil doit être là');
  else {
    if (!pres((a3.T.c[0] - a3.S.c[0]) / (2 * a3.S.r), V.TS / V.dS)) ko('arrêt 3 : la Terre doit être à ' + (V.TS / V.dS).toFixed(1) + ' diamètres solaires (dessiné ' + ((a3.T.c[0] - a3.S.c[0]) / (2 * a3.S.r)).toFixed(1) + ')');
    if (!(a3.S.c[0] - a3.S.r > 0 && a3.T.c[0] < 640)) ko('arrêt 3 : le Soleil et la Terre tiennent dans la figure');
    var f3 = file('file-soleils');
    if (f3.length !== 106) ko('arrêt 3 : 106 Soleils entre le Soleil et la Terre (' + f3.length + ')');
    else if (!pres(f3[0].r, a3.S.r) || Math.abs(f3[0].c[0] - a3.S.c[0] - 2 * a3.S.r) > 0.01 || !(f3[105].c[0] < a3.T.c[0] && a3.T.c[0] - f3[105].c[0] < 3 * a3.S.r)) ko('arrêt 3 : des Soleils à l\'échelle, bout à bout, jusqu\'à la Terre');
  }
  // la Terre et la Lune ne peuvent plus être à l'échelle : c'est dit
  if (C.aLEchelle('terre') || C.aLEchelle('lune')) ko('arrêt 3 : la Terre et la Lune sont plus petites qu\'un pixel');
  if (!trace(role('repere')[0]) || dit('nom-terre') !== 'Terre et Lune' || dit('nom-lune') || !/trop petites/.test(dit('trop-petit'))) ko('arrêt 3 : signaler que la Terre et la Lune sont trop petites pour l\'échelle');
  if (!(a3.L.c[0] - a3.T.c[0] < 3)) ko('arrêt 3 : la Lune est collée à la Terre à cette échelle');
  if (!/150 millions de km/.test(dit('legende')) || !/107 Soleils/.test(dit('legende')) || !/8 min 20/.test(dit('legende-2'))) ko('arrêt 3 : légende attendue');
}
[0, 1, 2].forEach(function (n) { if (trace(role('repere')[0]) && n < 3) { H.jouer(n); if (trace(role('repere')[0])) ko('arrêt ' + n + ' : pas de repère « trop petit » tant que la Terre est à l\'échelle'); } });
// pendant les reculs : l'échelle ne fait que grandir, tout reste fini, le Soleil apparaît en fondu
H.remiseAZero(); board.update();
var kPrec = 0;
[0, 1, 2].forEach(function (n) {
  for (var p = 0; p <= 1.0001; p += 0.05) {
    H.steps[n].step(Math.min(1, p)); board.update();
    var c = C.camera();
    if (!(c.k > kPrec - 1e-9)) ko('recul ' + n + ' : l\'échelle doit grandir sans cesse');
    kPrec = c.k;
    if (p > 0.01 && p < 0.99 && dit('legende') !== 'On recule…') ko('recul ' + n + ' : la légende attend l\'arrêt');
    if (p > 0.01 && p < 0.99 && (trace(role('file-terres')[0]) || trace(role('file-109')[0]) || trace(role('file-soleils')[0]))) ko('recul ' + n + ' : les files ne sont dessinées qu\'aux arrêts');
    var g = regle(); if (g && (g.px < 30 || g.px > 171)) ko('recul ' + n + ' : la règle sort des bornes');
  }
  if (H.steps[n].after) H.steps[n].after();
});
H.sain('échelle', ko);
if (!/bille de 1 cm/.test(panneau()) || !/117 m/.test(panneau()) || !/109 fois/.test(panneau()) || !/30 Terres/.test(panneau())) ko('le panneau du volet « échelle » doit donner les nombres et la maquette');
// la maquette annoncée : Terre = 1 cm
if (Math.abs(V.dL / V.dT * 10 - 3) > 0.35 || Math.abs(V.TL / V.dT - 30) > 0.5 || Math.abs(V.dS / V.dT / 100 - 1.10) > 0.02 || Math.abs(V.TS / V.dT / 100 - 117) > 1) ko('la maquette « bille de 1 cm » ne correspond pas aux vraies valeurs');

/* --- Volet 2 : une année ------------------------------------------------------------ */
puce('année').onclick();
if (C.etat().vue !== 'annee' || puce('année').className.indexOf('active') < 0) ko('la puce « Une année » ouvre le second volet');
if (trace(role('terre')[0]) || trace(role('regle')[0]) || dit('legende') || dit('regle-nom')) ko('volet « année » : plus rien du volet « échelle »');
if (!trace(role('astre-soleil')[0]) || !trace(role('terre-jour')[0]) || !trace(role('lune-jour')[0])) ko('volet « année » : Soleil, Terre et Lune dessinés');
if (!/ligne ondulée/.test(panneau())) ko('le panneau doit expliquer la trajectoire de la Lune');
if (!/365 jours ¼/.test(panneau()) || !/27 jours ⅓/.test(panneau()) || !/13 tours/.test(panneau()) || !/même sens/.test(panneau()) || !/pas à l'échelle/.test(panneau())) ko('le panneau du volet « année » doit donner les durées');
function centreDe(r) { var o = role(r)[0], n = o.dataX.length - 1, cx = 0, cy = 0; for (var i = 0; i < n; i++) { cx += o.dataX[i] / n; cy += o.dataY[i] / n; } return [cx, cy]; }
// le centre d'un astre : le milieu du diamètre qui ferme son demi-disque éclairé (premier et avant-dernier sommets)
function astre(r) { var o = role(r)[0], n = o.dataX.length - 2; return [(o.dataX[0] + o.dataX[n]) / 2, (o.dataY[0] + o.dataY[n]) / 2]; }
H.controle('lancer').onClick();
if (C.etat().jour !== 0 || !C.etat().enMarche) ko('« Lancer une année » part du jour 0');
board.update();
var S0 = centreDe('astre-soleil'), T0 = astre('terre-jour'), RT = d(S0, T0), RL = d(astre('lune-jour'), T0);
var tourT = 0, tourL = 0, aT = Math.atan2(T0[1] - S0[1], T0[0] - S0[0]), L0 = astre('lune-jour'), aL = Math.atan2(L0[1] - T0[1], L0[0] - T0[0]);
var conj = 0, ecartPrec = null, n = 0;
if (!(d(L0, S0) < d(T0, S0))) ko('au jour 0, la Lune est entre la Terre et le Soleil');
function ecartAngle(a, b) { var e = a - b; while (e > Math.PI) e -= 2 * Math.PI; while (e < -Math.PI) e += 2 * Math.PI; return e; }
while (C.etat().enMarche && n++ < 2000) {
  tic();
  var T = astre('terre-jour'), L = astre('lune-jour'), j = C.etat().jour;
  if (Math.abs(d(T, S0) - RT) > 1e-6 || Math.abs(d(L, T) - RL) > 1e-6) ko('la Terre reste à la même distance du Soleil, la Lune à la même distance de la Terre');
  var bT = Math.atan2(T[1] - S0[1], T[0] - S0[0]), bL = Math.atan2(L[1] - T[1], L[0] - T[0]), dT = ecartAngle(bT, aT), dL = ecartAngle(bL, aL);
  if (dT < 0 || dL < 0) ko('la Terre et la Lune tournent dans le même sens, sans jamais reculer');
  tourT += dT; tourL += dL; aT = bT; aL = bL;
  // la moitié éclairée regarde le Soleil, la moitié sombre lui tourne le dos
  var cj = centreDe('terre-jour'), cn = centreDe('terre-nuit'), lj = centreDe('lune-jour'), ln = centreDe('lune-nuit');
  if (!(d(cj, S0) < d(cn, S0)) || !(d(lj, S0) < d(ln, S0))) ko('jour ' + j.toFixed(0) + ' : la moitié éclairée doit être tournée vers le Soleil');
  // la Lune repasse entre la Terre et le Soleil quand sa direction croise celle du Soleil vu de la Terre
  var e = ecartAngle(bL, Math.atan2(S0[1] - T[1], S0[0] - T[0]));
  if (ecartPrec !== null && ecartPrec < 0 && e >= 0 && Math.abs(e) < 1) conj++;
  ecartPrec = e;
  if (!new RegExp('^(Jour ' + Math.floor(j) + ' |Une année)').test(dit('compteur'))) ko('le compteur doit suivre le jour (« ' + dit('compteur') + ' »)');
  if (H.refs.jour.value !== String(Math.floor(j))) ko('le curseur doit suivre l\'animation');
}
if (Math.abs(C.etat().jour - V.an) > 1e-9) ko('l\'année s\'arrête à 365,25 jours (' + C.etat().jour + ')');
if (Math.abs(tourT / (2 * Math.PI) - 1) > 1e-6) ko('en une année, la Terre fait un tour (mesuré ' + (tourT / (2 * Math.PI)).toFixed(4) + ')');
if (Math.abs(tourL / (2 * Math.PI) - V.an / V.mois) > 0.01) ko('en une année, la Lune fait ' + (V.an / V.mois).toFixed(2) + ' tours (mesuré ' + (tourL / (2 * Math.PI)).toFixed(2) + ')');
if (d(astre('terre-jour'), T0) > 1e-6) ko('au bout d\'un an, la Terre est revenue à son point de départ');
if (conj !== 12) ko('en une année, la Lune repasse 12 fois entre la Terre et le Soleil (compté ' + conj + ')');
if (!/Une année : la Terre a bouclé son tour/.test(dit('compteur')) || !/13 tours/.test(dit('compteur'))) ko('à la fin : le compteur conclut');
var av = C.etat().jour; tic(5);
if (C.etat().jour !== av) ko('l\'année finie, l\'horloge s\'arrête');
// le chemin parcouru par la Terre : un tour complet
var ch = role('chemin-terre')[0];
if (!trace(ch) || d([ch.dataX[0], ch.dataY[0]], [ch.dataX[ch.dataX.length - 1], ch.dataY[ch.dataY.length - 1]]) > 0.5) ko('à la fin, le chemin de la Terre fait le tour complet');
// la trajectoire de la Lune : elle part de sa position du jour 0, finit sur la Lune, et serpente autour de l'orbite de la Terre
var cl = role('chemin-lune')[0];
if (!trace(cl)) ko('à la fin, la trajectoire de la Lune doit être tracée');
else {
  var pl = []; for (var i2 = 0; i2 < cl.dataX.length; i2++) pl.push([cl.dataX[i2], cl.dataY[i2]]);
  if (d(pl[0], L0) > 1e-6 || d(pl[pl.length - 1], astre('lune-jour')) > 1e-6) ko('la trajectoire de la Lune va de son point de départ à la Lune');
  var dedans = 0, dehors = 0, vagues = 0, precDedans = null, saut = 0;
  pl.forEach(function (q2, k2) {
    var e2 = d(q2, S0) - RT;
    if (Math.abs(e2) > RL + 1e-6) ko('la trajectoire de la Lune ne s\'éloigne jamais de l\'orbite de la Terre de plus que le rayon de son orbite');
    var dd = e2 < 0; if (dd) dedans++; else dehors++;
    if (precDedans !== null && precDedans && !dd) vagues++;
    precDedans = dd;
    if (k2) saut = Math.max(saut, d(q2, pl[k2 - 1]));
  });
  if (vagues < 12 || vagues > 13) ko('la trajectoire de la Lune fait une vague par lunaison (comptées : ' + vagues + ')');
  if (saut > 8) ko('la trajectoire de la Lune doit être lisse (saut de ' + saut.toFixed(1) + ' px)');
}
H.controle('jour').onInput(0); board.update();
if (trace(role('chemin-lune')[0])) ko('au jour 0, pas encore de trajectoire');
// le curseur, la pause
H.controle('jour').onInput(91);
if (C.etat().jour !== 91 || C.etat().enMarche) ko('le curseur place la Terre au jour demandé, à l\'arrêt');
board.update();
var q = astre('terre-jour'), quart = Math.atan2(q[1] - S0[1], q[0] - S0[0]);
if (Math.abs(quart - 2 * Math.PI * 91 / V.an) > 1e-6) ko('jour 91 : la Terre a fait un quart de tour, dans le sens inverse des aiguilles d\'une montre');
H.controle('pause').onClick(); tic(10);
if (Math.abs(C.etat().jour - 95) > 1e-9) ko('« reprendre » relance l\'horloge : 10 tics = 4 jours');
H.controle('pause').onClick(); tic(10);
if (Math.abs(C.etat().jour - 95) > 1e-9) ko('« pause » arrête l\'horloge');
H.sain('année', ko);

/* --- Retour à l'échelle ------------------------------------------------------------------ */
puce('échelle').onclick(); board.update();
if (C.etat().vue !== 'echelle' || C.etat().u !== 0 || !trace(role('terre')[0]) || trace(role('astre-soleil')[0]) || dit('compteur')) ko('retour au volet « échelle » : arrêt 0, plus rien du volet « année »');
if (!H.steps || H.steps.length !== 3) ko('retour au volet « échelle » : les reculs sont de nouveau prêts');
tic(10);
if (Math.abs(C.etat().jour - 95) > 1e-9) ko('dans le volet « échelle », l\'année ne tourne pas');
H.controle('lancer').onClick();
if (C.etat().vue !== 'annee' || C.etat().jour !== 0) ko('« Lancer une année » ouvre le volet « année »');

if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Soleil – Terre – Lune : 4 arrêts à l\'échelle mesurés (rapports, distances, files de 29 Terres, 109 Terres, 106 Soleils, règle), puis une année suivie tic par tic — 1 tour de Terre, 13,37 tours de Lune, 12 passages entre Terre et Soleil.');
