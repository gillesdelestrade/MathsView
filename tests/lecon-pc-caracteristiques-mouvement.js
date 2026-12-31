/*
 * La leçon « Décrire un mouvement : trajectoire et vitesse » (2nde,
 * physique-chimie), montée avec le VRAI JSXGraph (renderer « no »). Tout est
 * MESURÉ sur la figure, puis refait à côté.
 *
 *   Volet 1 — la trajectoire : les positions du point pendant l'animation
 *   sont alignées, à égale distance d'un centre, ou ni l'un ni l'autre ; le
 *   nom du mouvement affiché est celui de la forme mesurée.
 *   Volet 2 — la vitesse moyenne : distance et durée relues sur la figure,
 *   v = d ÷ Δt refait, « = » ou « ≈ » selon que le quotient tombe juste,
 *   l'autre unité par 3,6, verdict comparé à la limite ; l'automobiliste du
 *   livre (50,5 km en 0,55 h, limite 90) est en infraction.
 *   Vitesse en un point et volet 3 — pour chaque enregistrement et chaque
 *   point : l'échelle du papier est lue sur la barre « 1,0 cm », la distance
 *   M_iM_{i+1} mesurée entre les points, Δt relu, v refait. La corde passe
 *   par M_{i−1} et M_{i+1} ; la tangente part de la corde, finit sur M_i et
 *   lui reste parallèle ; le vecteur part de M_i, suit la tangente, dans le
 *   sens du mouvement, et sa longueur vaut v ÷ échelle des vitesses. Les
 *   quatre vecteurs donnent l'évolution de la vitesse ; la forme vient des
 *   positions ; la nature affichée est la réunion des deux, et celle
 *   attendue pour chaque enregistrement est écrite ici.
 * Rien n'est montré avant son étape ; rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/caracteristiques-mouvement.js');
if (H.erreurSetup) { print('ÉCHEC'); print('   setup() plante : ' + H.erreurSetup); quit(); }
var board = H.board;
function exp(h) { return String(h).replace(/<[^>]+>/g, '').replace(/[\s\u2003]+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function parK(r, k) { return role(r).filter(function (o) { return o.mvK === k; })[0]; }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) {
    return o.mvRole + ':' + vu(o) + (typeof o.X === 'function' && vu(o) ? '@' + o.X().toFixed(2) + ',' + o.Y().toFixed(2) : '');
  }).join(','), H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function pres(a, b2, tol) { return Math.abs(a - b2) <= (tol || 1e-6); }
function xy(o) { return [o.X(), o.Y()]; }
function sub(a, c) { return [a[0] - c[0], a[1] - c[1]]; }
function dist(a, c) { return Math.sqrt(Math.pow(a[0] - c[0], 2) + Math.pow(a[1] - c[1], 2)); }
function unit(a) { var n = Math.sqrt(a[0] * a[0] + a[1] * a[1]); return [a[0] / n, a[1] / n]; }
function croix(a, c) { return a[0] * c[1] - a[1] * c[0]; }
function scal(a, c) { return a[0] * c[0] + a[1] * c[1]; }
function num(t) { return +String(t).replace(/\s/g, '').replace(',', '.'); }
function fr(x) { return String(Math.round(x * 1000) / 1000).replace('.', ','); }
function fr1(x) { return x.toFixed(1).replace('.', ','); }
function fr3(x) { return x.toFixed(3).replace('.', ','); }
function mille(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' '); }
// l'écart d'une liste de points à la droite qui joint ses extrémités, et au cercle passant par trois d'entre eux
function devDroite(pts) { var A = pts[0], B = pts[pts.length - 1], u = unit(sub(B, A)), m = 0; pts.forEach(function (q) { m = Math.max(m, Math.abs(croix(u, sub(q, A)))); }); return m; }
function devCercle(pts) {
  var P1 = pts[0], P2 = pts[Math.floor(pts.length / 2)], P3 = pts[pts.length - 1], D = 2 * (P1[0] * (P2[1] - P3[1]) + P2[0] * (P3[1] - P1[1]) + P3[0] * (P1[1] - P2[1]));
  if (Math.abs(D) < 1) return Infinity;
  var s1 = scal(P1, P1), s2 = scal(P2, P2), s3 = scal(P3, P3), C = [(s1 * (P2[1] - P3[1]) + s2 * (P3[1] - P1[1]) + s3 * (P1[1] - P2[1])) / D, (s1 * (P3[0] - P2[0]) + s2 * (P1[0] - P3[0]) + s3 * (P2[0] - P1[0])) / D], R = dist(C, P1), m = 0;
  pts.forEach(function (q) { m = Math.max(m, Math.abs(dist(C, q) - R)); }); return m;
}
function forme(pts) { return devDroite(pts) < 0.01 ? 'rectiligne' : devCercle(pts) < 0.01 ? 'circulaire' : devDroite(pts) > 20 && devCercle(pts) > 5 ? 'curviligne' : '?'; }
function intrus(nom, roles) { roles.forEach(function (r) { if (vus(r).length) ko(nom + 'un élément d\'un autre volet est visible (' + r + ')'); }); }

var volets = H.parClasse('cmv-volet'), cTraj = H.parClasse('cmv-traj'), cEx = H.parClasse('cmv-ex'), cEnr = H.parClasse('cmv-enr'), cPt = H.parClasse('cmv-pt');
if (volets.length !== 3 || cTraj.length !== 3 || cEx.length !== 3 || cEnr.length !== 4 || cPt.length !== 4) { print('ÉCHEC'); print('   3 volets, 3 trajectoires, 3 exemples, 4 enregistrements et 4 points attendus'); quit(); }
var ENREG = ['pos', 'pos-nom', 'dt', 'barre', 'distance', 'dist', 'corde', 'tangente', 'vecteur', 'vecteur-nom', 'echelle', 'calc1', 'calc2'], MOY = ['coureur', 'donnee-d', 'donnee-t', 'formule', 'calcul-moy', 'conv-moy', 'verdict', 'limite'], TRAJ = ['mobile', 'forme', 'nom-mvt'];

/* --- Volet 1 : la trajectoire ---------------------------------------------------------------- */
volets[0].onclick();
cTraj.forEach(function (chip, it) {
  chip.onclick();
  var att = ['rectiligne', 'circulaire', 'curviligne'][it], mot = ['droite', 'cercle', 'courbe'][it], nom = '[trajectoire ' + mot + '] ', N = H.steps.length;
  if (chip.textContent.indexOf(mot) < 0) ko(nom + 'pastille : ' + chip.textContent);
  if (N !== 4) { ko(nom + '4 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    if ((lu('forme') !== null) !== (n >= 2) || (lu('nom-mvt') !== null) !== (n >= 3) || (lu('ligne1') !== null) !== (n === N) || vus('mobile').length !== 1) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if ((n < 3) !== /Lance l'animation/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau répond trop tôt ou trop tard');
    intrus(nom, ENREG.concat(MOY));
  }
  H.jouer(0);
  var pts = [], mob = role('mobile')[0], long = 0;
  for (var k = 0; k <= 20; k++) {
    H.steps[0].step(k / 20); pts.push(xy(mob));
    if (k) long += dist(pts[k], pts[k - 1]);
    if (!(mob.X() > 30 && mob.X() < 610 && mob.Y() > 140 && mob.Y() < 400)) ko(nom + 'le point sort de la figure');
  }
  if (!(long > 250)) ko(nom + 'le point doit se déplacer nettement');
  if (forme(pts) !== att) ko(nom + 'les positions du point dessinent un mouvement ' + forme(pts));
  H.jouer(N);
  if (lu('forme').indexOf(mot) < 0 || lu('nom-mvt') !== 'Mouvement ' + att || exp(H.panneau()).indexOf('le mouvement est ' + att) < 0) ko(nom + 'forme « ' + lu('forme') + ' », nom « ' + lu('nom-mvt') + ' »');
  if (!/rectiligne.*circulaire.*curviligne/.test(lu('ligne1'))) ko(nom + 'bilan : ' + lu('ligne1'));
  rejeu(nom, 2); rejeu(nom, N);
});

/* --- Volet 2 : la vitesse moyenne --------------------------------------------------------------- */
volets[1].onclick();
[0, 1].forEach(function (ie) {
  cEx[ie].onclick();
  var nom = '[vitesse moyenne ' + cEx[ie].textContent + '] ', N = H.steps.length;
  if (N !== 5) { ko(nom + '5 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    if ((lu('donnee-d') !== null) !== (n >= 1) || (lu('formule') !== null) !== (n >= 2) || (lu('calcul-moy') !== null) !== (n >= 3) || (lu('conv-moy') !== null) !== (n >= 4) || (lu('verdict') !== null) !== (n === N) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if ((n < 3) !== /Lance l'animation/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau répond trop tôt ou trop tard');
    intrus(nom, ENREG.concat(TRAJ));
  }
  H.jouer(0);
  var c = role('coureur')[0], x0, x1, prec = -1;
  [0, 0.25, 0.5, 0.75, 1].forEach(function (p) { H.steps[0].step(p); if (p === 0) x0 = c.X(); if (p === 1) x1 = c.X(); if (c.X() < prec) ko(nom + 'le mobile recule'); prec = c.X(); });
  if (!(x1 - x0 > 300 && x0 > 40 && x1 < 600)) ko(nom + 'le mobile doit aller du départ à l\'arrivée');
  H.jouer(N);
  var md = /^d = ([\d, ]+) (km|m)$/.exec(lu('donnee-d')), mt = /Δt = ([\d,]+) (h|s)$/.exec(lu('donnee-t'));
  if (!md || !mt || (md[2] === 'km') !== (mt[2] === 'h')) { ko(nom + 'données : ' + lu('donnee-d') + ' / ' + lu('donnee-t')); return; }
  var d = num(md[1]), t = num(mt[1]), km = md[2] === 'km', v = d / t, autre = km ? v / 3.6 : v * 3.6;
  function signe(x) { return pres(x, Math.round(x * 10) / 10, 1e-9) ? '=' : '≈'; }
  if (lu('formule') !== 'vmoy = d ÷ Δt') ko(nom + 'formule : ' + lu('formule'));
  if (lu('calcul-moy') !== 'vmoy = ' + md[1] + ' ' + md[2] + ' ÷ ' + mt[1] + ' ' + mt[2] + ' ' + signe(v) + ' ' + fr(Math.round(v * 10) / 10) + ' ' + (km ? 'km/h' : 'm·s−1')) ko(nom + 'calcul : ' + lu('calcul-moy'));
  var conv = lu('conv-moy'), attConv = km ? mille(d * 1000) + ' m ÷ ' + mille(t * 3600) + ' s ' + signe(autre) + ' ' + fr(Math.round(autre * 10) / 10) + ' m·s−1' : fr(Math.round(v * 10) / 10) + ' × 3,6 ' + signe(autre) + ' ' + fr(Math.round(autre * 10) / 10) + ' km/h';
  if (conv.indexOf(attConv) < 0) ko(nom + 'conversion : « ' + conv + ' », attendu « ' + attConv + ' »');
  var lim = lu('limite'), ver = lu('verdict');
  if (lim) {
    if (!km) ko(nom + 'une limite en km/h demande une vitesse en km/h');
    if (ver.indexOf(fr(Math.round(v * 10) / 10) + ' km/h ' + (v > +lim ? '>' : '≤') + ' ' + lim + ' km/h') < 0 || /n'est pas en infraction/.test(ver) !== !(v > +lim) || !/en infraction/.test(ver)) ko(nom + 'verdict : ' + ver);
  }
  if (ie === 0 && (d !== 50.5 || t !== 0.55 || lim !== '90' || !/est en infraction/.test(ver) || /n'est pas/.test(ver) || !/livre/.test(cEx[0].textContent))) ko(nom + 'ce doit être l\'exercice résolu du livre : 50,5 km, 0,55 h, limite 90, en infraction');
  var pn = exp(H.panneau());
  if (pn.indexOf(fr(Math.round(v * 10) / 10) + (km ? ' km/h' : ' m·s−1')) < 0 || pn.indexOf(fr(Math.round(autre * 10) / 10) + (km ? ' m·s−1' : ' km/h')) < 0) ko(nom + 'panneau : ' + pn);
  if (!/× 3,6/.test(lu('ligne1')) || !/÷ 3,6/.test(lu('ligne1'))) ko(nom + 'bilan : ' + lu('ligne1'));
  rejeu(nom, 3); rejeu(nom, N);
});

/* --- Les enregistrements : vitesse en un point (volet 2) et vecteur vitesse (volet 3) ------------- */
// ce qu'on attend de chaque enregistrement : la lettre des points, Δt (ms), la nature du mouvement
var ATTENDU = [['B', 60, 'rectiligne accéléré'], ['M', 40, 'rectiligne uniforme'], ['M', 50, 'rectiligne ralenti (décéléré)'], ['M', 40, 'circulaire uniforme']];
var IND = ['₀', '₁', '₂', '₃', '₄', '₅'];
function mesures(nom, ie) {
  var pos = [0, 1, 2, 3, 4, 5].map(function (k) { return parK('pos', k); }), L = ATTENDU[ie][0];
  var bt = role('barre-trait')[0], cm = dist(xy(bt.point1), xy(bt.point2)), mdt = /^Δt = (\d+) ms/.exec(lu('dt') || '');
  if (lu('barre') !== '1,0 cm' || !(cm > 20) || !mdt || +mdt[1] !== ATTENDU[ie][1]) { ko(nom + 'barre d\'échelle ou Δt : ' + lu('barre') + ' / ' + lu('dt')); return null; }
  var P = pos.map(xy), d = [], v = [];
  for (var k = 0; k < 6; k++) {
    if (!vu(pos[k]) || exp(parK('pos-nom', k).plaintext) !== L + k) ko(nom + 'position ' + k + ' absente ou mal nommée');
    if (!(P[k][0] > 60 && P[k][0] < 580 && P[k][1] > 205 && P[k][1] < 365)) ko(nom + 'la position ' + k + ' sort du papier');
    if (dist(xy(parK('pos-nom', k)), P[k]) > 40 || dist(xy(parK('pos-nom', k)), P[k]) < 12) ko(nom + 'le nom de la position ' + k + ' est mal placé');
    if (k < 5) { d.push(dist(P[k + 1], P[k]) / cm); v.push(d[k] / 100 / (+mdt[1] / 1000)); if (!pres(d[k] * 10, Math.round(d[k] * 10), 1e-6)) ko(nom + 'la distance ' + k + ' n\'est pas un nombre rond de millimètres'); }
  }
  return { pos: pos, P: P, cm: cm, dt: +mdt[1], d: d, v: v, L: L };
}
cEnr.forEach(function (chipE, ie) {
  cPt.forEach(function (chipP, ipt) {
    var i = ipt + 1, deroule = ipt === ie;          // le déroulé étape par étape : sur un point par enregistrement, différent à chaque fois
    /* la vitesse en un point */
    volets[1].onclick(); cEx[2].onclick(); chipE.onclick(); chipP.onclick();
    var nom = '[vitesse au point, ' + chipE.textContent + ' ' + i + '] ', N = H.steps.length;
    if (chipP.textContent !== ATTENDU[ie][0] + IND[i]) ko(nom + 'pastille du point : ' + chipP.textContent);
    if (N !== 4) { ko(nom + '4 étapes attendues'); return; }
    for (var n = 0; n <= N && deroule; n++) {
      H.jouer(n);
      if (vus('pos').length !== (n >= 1 ? 6 : 0) || vus('distance').length !== (n >= 2 ? 1 : 0) || (lu('dist') !== null) !== (n >= 2) || (lu('calc1') !== null) !== (n >= 2) || (lu('calc2') !== null) !== (n >= 3) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
      if ((n < 3) !== /Lance l'animation/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau répond trop tôt ou trop tard');
      intrus(nom, MOY.concat(TRAJ, ['corde', 'tangente', 'vecteur', 'echelle']));
    }
    H.jouer(N);
    var m = mesures(nom, ie); if (!m) return;
    var L = m.L, Mi = L + i, Mj = L + (i + 1), sd = role('distance')[0];
    if (dist(xy(sd.point1), m.P[i]) > 0.01 || dist(xy(sd.point2), m.P[i + 1]) > 0.01) ko(nom + 'le segment mesuré doit joindre ' + Mi + ' et ' + Mj);
    if (lu('dist') !== Mi + Mj + ' = ' + fr1(m.d[i]) + ' cm') ko(nom + 'distance affichée « ' + lu('dist') + ' », mesurée ' + fr1(m.d[i]) + ' cm');
    if (lu('calc1').indexOf(fr1(m.d[i]) + ' cm = ' + fr3(m.d[i] / 100) + ' m') < 0 || lu('calc1').indexOf(m.dt + ' ms = ' + fr3(m.dt / 1000) + ' s') < 0) ko(nom + 'conversions : ' + lu('calc1'));
    var ligneV = 'v' + i + ' = ' + Mi + Mj + ' ÷ Δt = ' + fr3(m.d[i] / 100) + ' m ÷ ' + fr3(m.dt / 1000) + ' s = ' + fr(m.v[i]) + ' m·s−1';
    if (lu('calc2') !== ligneV) ko(nom + 'calcul « ' + lu('calc2') + ' », attendu « ' + ligneV + ' »');
    if (exp(H.panneau()).indexOf('v' + i + ' = ' + fr(m.v[i]) + ' m·s−1') < 0 || lu('titre') !== 'La vitesse au point ' + Mi) ko(nom + 'panneau ou titre : ' + exp(H.panneau()));
    if (deroule) rejeu(nom, N);

    /* le vecteur vitesse */
    volets[2].onclick();
    nom = '[vecteur vitesse, ' + chipE.textContent + ' ' + i + '] '; N = H.steps.length;
    if (N !== 7) { ko(nom + '7 étapes attendues'); return; }
    for (n = 0; n <= N && deroule; n++) {
      H.jouer(n);
      var nv = vus('vecteur');
      if (vus('pos').length !== (n >= 1 ? 6 : 0) || vus('corde').length !== (n >= 2 && n <= 5 ? 1 : 0) || vus('tangente').length !== (n >= 3 && n <= 5 ? 1 : 0) || vus('distance').length !== (n === 4 ? 1 : 0) ||
          nv.length !== (n >= 6 ? 4 : n === 5 ? 1 : 0) || (n === 5 && nv[0].mvK !== i) || (lu('echelle') !== null) !== (n >= 5) || (lu('calc1') !== null) !== (n >= 4) || (lu('calc2') !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
      if (n < 4 && exp(H.panneau()).indexOf('m·s−1') >= 0) ko(nom + 'étape ' + n + ' : le panneau donne la vitesse trop tôt');
      if ((n >= 6) !== /mouvement (rectiligne|circulaire)/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau nomme le mouvement trop tôt ou trop tard');
      intrus(nom, MOY.concat(TRAJ));
    }
    // la corde, puis la tangente qui s'en détache
    H.jouer(2);
    var co = role('corde')[0], tg = role('tangente')[0], A = xy(co.point1), B = xy(co.point2), u = unit(sub(B, A));
    [i - 1, i + 1].forEach(function (k) {
      var w = sub(m.P[k], A);
      if (Math.abs(croix(u, w)) > 0.01 || scal(u, w) < 5 || scal(u, w) > dist(A, B) - 5) ko(nom + 'la corde doit passer par ' + L + k);
    });
    if (scal(u, sub(m.P[i + 1], m.P[i - 1])) <= 0) ko(nom + 'la corde est orientée à l\'envers');
    H.steps[2].step(0);
    if (Math.abs(croix(u, sub(xy(tg.point1), A))) > 0.01 || Math.abs(croix(u, sub(xy(tg.point2), A))) > 0.01) ko(nom + 'la tangente doit partir de la corde');
    H.steps[2].step(0.5);
    if (Math.abs(croix(u, unit(sub(xy(tg.point2), xy(tg.point1))))) > 1e-9) ko(nom + 'en glissant, la tangente doit rester parallèle à la corde');
    H.jouer(3);
    var T1 = xy(tg.point1), T2 = xy(tg.point2), ut = unit(sub(T2, T1));
    if (Math.abs(croix(ut, sub(m.P[i], T1))) > 0.01) ko(nom + 'la tangente doit passer par ' + L + i);
    if (Math.abs(croix(ut, u)) > 1e-9) ko(nom + 'la tangente doit être parallèle à la corde');
    [T1, T2].forEach(function (q) { if (!(q[0] > 20 && q[0] < 620 && q[1] > 150 && q[1] < 400)) ko(nom + 'la tangente sort de la figure'); });
    if (ie < 3 && !/tangente est la droite elle-même/.test(lu('legende'))) ko(nom + 'légende de la tangente : ' + lu('legende'));
    if (ie === 3 && !/parallèle à la corde/.test(lu('legende'))) ko(nom + 'légende de la tangente : ' + lu('legende'));
    // le vecteur du point choisi
    H.jouer(5);
    var me = /1 cm ↔ ([\d,]+) m·s−1$/.exec(lu('echelle') || ''); if (!me) { ko(nom + 'échelle des vitesses : ' + lu('echelle')); return; }
    var eV = num(me[1]);
    function vecteur(k, complet) {
      var F = parK('vecteur', k), O = xy(F.point1), Q = xy(F.point2), lg = dist(O, Q) / m.cm, dk = unit(sub(m.P[k + 1], m.P[k - 1]));
      if (dist(O, m.P[k]) > 0.01) ko(nom + 'le vecteur ' + k + ' ne part pas de ' + L + k);
      if (Math.abs(croix(unit(sub(Q, O)), dk)) > 1e-6) ko(nom + 'le vecteur ' + k + ' n\'est pas parallèle à la corde ' + L + (k - 1) + L + (k + 1));
      if (scal(sub(Q, O), sub(m.P[k + 1], m.P[k])) <= 0) ko(nom + 'le vecteur ' + k + ' est dans le sens contraire du mouvement');
      if (complet && !pres(lg * eV, m.v[k], 1e-6)) ko(nom + 'le vecteur ' + k + ' mesure ' + fr(lg) + ' cm, soit ' + fr(lg * eV) + ' m·s−1 au lieu de ' + fr(m.v[k]));
      if (complet && !(lg * m.cm < dist(m.P[k], m.P[k + 1]) - 4)) ko(nom + 'le vecteur ' + k + ' atteint la position suivante : échelle des vitesses mal choisie');
      if (complet && !(lg >= 0.5)) ko(nom + 'le vecteur ' + k + ' est trop court pour être lu');
      return lg;
    }
    var lg = vecteur(i, true);
    if (lu('calc1') !== ligneV.replace(/^v/, 'v')) ko(nom + 'calcul « ' + lu('calc1') + ' », attendu « ' + ligneV + ' »');
    if (lu('calc2') !== 'longueur du vecteur : ' + fr(m.v[i]) + ' ÷ ' + fr(eV) + ' = ' + fr1(lg) + ' cm') ko(nom + 'longueur « ' + lu('calc2') + ' », mesurée ' + fr1(lg) + ' cm');
    if (exp(parK('vecteur-nom', i).plaintext) !== 'v→' + i || lu('titre') !== 'Le vecteur vitesse au point ' + L + i) ko(nom + 'nom du vecteur ou titre');
    var pn = exp(H.panneau());
    if (pn.indexOf('Point d\'application : ' + L + i) < 0 || pn.indexOf('parallèle à la corde ' + L + (i - 1) + L + (i + 1)) < 0 || pn.indexOf('v' + i + ' = ' + fr(m.v[i]) + ' m·s−1, soit un vecteur de ' + fr1(lg) + ' cm') < 0 || !/Sens : celui du mouvement/.test(pn)) ko(nom + 'panneau : ' + pn);
    H.jouer(4); H.steps[4].step(0.5);
    var mi = dist(xy(parK('vecteur', i).point1), xy(parK('vecteur', i).point2)) / m.cm;
    if (!(mi > 0.3 * lg && mi < 0.7 * lg)) ko(nom + 'le vecteur doit grandir pendant son étape');
    // tous les vecteurs, puis la nature du mouvement
    H.jouer(N);
    var croit = true, decroit = true;
    [1, 2, 3, 4].forEach(function (k) {
      vecteur(k, true);
      if (exp(parK('vecteur-nom', k).plaintext) !== fr(m.v[k])) ko(nom + 'valeur écrite sur le vecteur ' + k + ' : ' + exp(parK('vecteur-nom', k).plaintext) + ' au lieu de ' + fr(m.v[k]));
      if (k > 1) { if (m.v[k] > m.v[k - 1] + 1e-6) decroit = false; if (m.v[k] < m.v[k - 1] - 1e-6) croit = false; }
    });
    var nat = forme(m.P) + ' ' + (croit && decroit ? 'uniforme' : croit ? 'accéléré' : 'ralenti (décéléré)');
    if (nat !== ATTENDU[ie][2]) ko(nom + 'les mesures donnent un mouvement ' + nat + ', on attendait ' + ATTENDU[ie][2]);
    if (lu('ligne1').slice(-('mouvement ' + nat).length) !== 'mouvement ' + nat || exp(H.panneau()).indexOf('mouvement ' + nat + '.') < 0) ko(nom + 'nature affichée : ' + lu('ligne1'));
    if (!new RegExp(croit && decroit ? 'constante' : croit ? 'augmente' : 'diminue').test(lu('ligne1'))) ko(nom + 'constat : ' + lu('ligne1'));
    if (ie === 0 && i === 2 && (!pres(m.d[2], 2.1) || !pres(m.v[2], 0.35) || !pres(lg, 1.4) || !/livre/.test(chipE.textContent))) ko(nom + 'le palet du livre : 2,1 cm en 60 ms, soit 0,35 m·s−1 et un vecteur de 1,4 cm');
    if (deroule) { rejeu(nom, 3); rejeu(nom, 5); rejeu(nom, N); }
  });
});

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('Trajectoire et vitesse : 3 trajectoires mesurées, 2 vitesses moyennes refaites (le livre : en infraction), 4 enregistrements × 4 points — distance, vitesse, corde, tangente, vecteur à l\'échelle, nature du mouvement — rejeu vérifié.');
