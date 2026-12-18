/*
 * La leçon « Le rayon de lumière et les ombres » (5ème, physique-chimie),
 * montée avec le VRAI JSXGraph (renderer « no »).
 *
 *   La propagation, tic par tic — chaque rayon part de la lampe, s'allonge à
 *   la vitesse annoncée, en ligne droite, flèche tournée vers l'avant ; pas de
 *   cône avant que la lumière ait dépassé la balle, pas d'ombre portée avant
 *   qu'elle ait atteint l'écran.
 *   300 dispositions tirées avec un hasard semé (lampe, balle, œil, taille,
 *   écran), toute la géométrie refaite ICI par une autre voie — la distance
 *   d'un point à un segment : aucun rayon ne traverse la balle ni l'écran (il
 *   peut passer au-dessus ou en dessous), les
 *   rayons limites sont tangents, l'ombre portée est exactement la partie de
 *   l'écran d'où la lampe est cachée, l'ombre propre la face que la lampe ne
 *   « voit » pas, et l'œil voit la lampe si et seulement si rien ne coupe le
 *   segment qui les joint.
 *   Les tendances — lampe plus proche, écran plus loin, balle plus grosse :
 *   l'ombre portée grandit. Lampe éteinte : plus aucune ombre.
 */
load('tests/lecon-pc-grandeurs-decor.js');
load('js/alea.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/5eme/rayon-ombres.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board, C = board.mvOmbres, V = C.vitesse, YB = C.ecran[0], YT = C.ecran[1];
function tic(n) { for (var i = 0; i < (n || 1); i++) tics[0](); }
function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function trace(o) { return !isNaN(o.dataX[0]); }
function pts(o) { var p = []; for (var i = 0; i < o.dataX.length; i++) p.push([o.dataX[i], o.dataY[i]]); return p; }
function traces(r) { return role(r).filter(trace).map(pts); }
function dit(r) { var o = role(r)[0]; return strip(o.plaintext); }
function panneau() { return strip(H.panneau()); }
function d(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
// la distance du point p au segment [a ; b]
function dSeg(p, a, b) {
  var vx = b[0] - a[0], vy = b[1] - a[1], l2 = vx * vx + vy * vy, t = l2 ? ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / l2 : 0;
  t = Math.max(0, Math.min(1, t));
  return d(p, [a[0] + t * vx, a[1] + t * vy]);
}
// le segment [a ; b] passe-t-il de l'autre côté de l'écran en le coupant ? (il peut passer au-dessus ou en dessous)
function traverse(a, b, XE) {
  if (b[0] <= XE + 1e-6) return false;
  var y = a[1] + (b[1] - a[1]) * (XE - a[0]) / (b[0] - a[0]);
  return y > YB - 1e-6 && y < YT + 1e-6;
}
function borne(q, x, y) { var z = C.zone(q); return [Math.max(z[0], Math.min(z[1], x)), Math.max(z[2], Math.min(z[3], y))]; }
function yRect(p) { var ys = p.map(function (q) { return q[1]; }); return [Math.min.apply(null, ys), Math.max.apply(null, ys)]; }

/* --- La propagation, tic par tic (disposition de départ) ---------------------- */
board.update();
var g0 = C.geo(), S0 = g0.s.slice(), C0 = g0.c.slice(), R0 = g0.R, XE0 = g0.XE;
if (traces('rayon').length || traces('cone').length || traces('ombre-portee').length || traces('ombre-propre').length) ko('au départ : la lumière n\'est pas encore partie');
if (!/se propage en ligne droite/.test(dit('bilan'))) ko('au départ : phrase inattendue « ' + dit('bilan') + ' »');
var finales = null, prec = [], etapes = {};
for (var n = 0; n < 215; n++) {
  tic();
  var t = C.temps(), front = V * t, rs = role('rayon').map(function (o) { return trace(o) ? pts(o) : null; });
  if (rs.some(function (r) { return !r; }) || rs.length !== 36) { ko('36 rayons doivent partir de la lampe'); break; }
  rs.forEach(function (r, i) {
    var l = d(r[0], r[1]);
    if (d(r[0], S0) > 1e-9) ko('un rayon ne part pas de la lampe');
    if (l > front + 1e-6) ko('un rayon va plus vite que la lumière (t = ' + t.toFixed(2) + ')');
    if (prec[i] != null && l < prec[i] - 1e-9) ko('un rayon raccourcit');
    if (prec[i] != null && l - prec[i] > V * 0.04 + 1e-6) ko('un rayon saute en avant');
    if (dSeg(C0, r[0], r[1]) < R0 - 1e-6) ko('un rayon traverse la balle (t = ' + t.toFixed(2) + ')');
    if (traverse(r[0], r[1], XE0)) ko('un rayon traverse l\'écran');
    prec[i] = l;
  });
  // les flèches : la pointe (premier sommet) est plus loin de la lampe que la base
  traces('rayon-fleche').forEach(function (f) { if (!(d(f[0], S0) > d(f[1], S0) && d(f[0], S0) > d(f[2], S0))) ko('une flèche de rayon pointe vers la lampe'); });
  var dBalle = d(S0, C0);
  if (front < dBalle - R0 - 1e-6 && (traces('ombre-propre').length || traces('cone').length)) ko('une ombre apparaît avant que la lumière ait atteint la balle');
  if (front < Math.sqrt(dBalle * dBalle - R0 * R0) - 1e-6 && traces('cone').length) ko('le cône d\'ombre apparaît avant que la lumière ait dépassé la balle');
  if (front < XE0 - S0[0] - 1e-6 && (traces('ombre-portee').length || traces('ecran-eclaire').length)) ko('l\'écran change avant que la lumière l\'ait atteint');
  var ge = C.geo();
  if ((dit('oeil-dit') !== 'œil') !== (front >= d(S0, ge.e) - 1e-6)) ko('l\'œil ne voit la lampe qu\'à l\'arrivée du rayon');
  etapes[ge.etape] = dit('bilan');
}
if (!etapes[1] || !etapes[2] || !etapes[3]) ko('la propagation doit passer par les étapes 1, 2 et 3');
if (!/arrête les rayons/.test(etapes[2] || '') || !/cône d'ombre/.test(etapes[3] || '') || !/ombre portée/.test(etapes[3] || '')) ko('les phrases doivent nommer ce qui se passe');
if (dit('nom-cone') !== 'cône d\'ombre' || dit('nom-portee') !== 'ombre portée' || !/ombre propre/.test(dit('nom-propre'))) ko('à la fin, les trois ombres doivent être nommées sur la figure');
tic(50);
var tFin = C.temps(); tic(20);
if (C.temps() !== tFin) ko('une fois la lumière arrivée partout, l\'horloge doit s\'arrêter');

/* --- 300 dispositions, la géométrie refaite à côté ------------------------------ */
var totalEcran = 0, totalBalle = 0;
function verifier(nom, S, B, E, R, XE) {
  var g = C.geo();
  if (d(g.s, S) > 1e-9 || d(g.c, B) > 1e-9 || d(g.e, E) > 1e-9 || g.R !== R || g.XE !== XE) { ko(nom + ' : les poignées ne sont pas où on les a mises'); return; }
  // les rayons
  var rs = traces('rayon'), surBalle = 0, surEcran = 0;
  if (rs.length !== 36) ko(nom + ' : 36 rayons attendus');
  rs.forEach(function (r) {
    if (d(r[0], S) > 1e-9) ko(nom + ' : un rayon ne part pas de la lampe');
    var b = r[1], dc = d(b, B);
    if (dSeg(B, r[0], b) < R - 1e-6) ko(nom + ' : un rayon traverse la balle');
    if (traverse(r[0], b, XE)) ko(nom + ' : un rayon traverse l\'écran');
    if (Math.abs(dc - R) < 1e-6) surBalle++;
    else if (Math.abs(b[0] - XE) < 1e-6 && b[1] >= YB - 1e-6 && b[1] <= YT + 1e-6) surEcran++;
    else if (!(b[0] < 1e-6 || b[0] > 640 - 1e-6 || b[1] < 1e-6 || b[1] > 480 - 1e-6)) ko(nom + ' : un rayon s\'arrête au milieu de nulle part');
    else {
      // arrêté au bord : en le prolongeant tout droit, il ne devait rencontrer ni la balle ni l'écran
      var u = [(b[0] - r[0][0]) / d(r[0], b), (b[1] - r[0][1]) / d(r[0], b)], loin = [S[0] + u[0] * 2000, S[1] + u[1] * 2000];
      if (dSeg(B, S, loin) < R - 1e-6) ko(nom + ' : un rayon devait être arrêté par la balle');
    }
  });
  totalEcran += surEcran; totalBalle += surBalle;
  // les rayons limites : tangents à la balle, jusqu'à l'écran
  var lim = traces('rayon-limite');
  if (lim.length !== 2) { ko(nom + ' : deux rayons limites attendus'); return; }
  lim.forEach(function (r) {
    if (d(r[0], S) > 1e-9 || Math.abs(r[1][0] - XE) > 1e-6) ko(nom + ' : un rayon limite va de la lampe à l\'écran');
    if (Math.abs(dSeg(B, r[0], r[1]) - R) > 1e-6) ko(nom + ' : un rayon limite n\'est pas tangent à la balle (écart ' + (dSeg(B, r[0], r[1]) - R).toFixed(4) + ')');
  });
  // l'ombre portée : la partie de l'écran d'où la lampe est cachée par la balle
  var y, bas = null, haut = null;
  for (y = YB; y <= YT + 1e-9; y += 0.25) if (dSeg(B, S, [XE, y]) < R) { if (bas === null) bas = y; haut = y; }
  var op = traces('ombre-portee'), ecl = traces('ecran-eclaire'), somme = 0;
  if ((bas === null) !== (op.length === 0)) ko(nom + ' : ombre portée ' + (bas === null ? 'dessinée alors que la lampe éclaire tout l\'écran' : 'absente'));
  if (op.length) {
    var yo = yRect(op[0]);
    if (Math.abs(yo[0] - bas) > 0.3 || Math.abs(yo[1] - haut) > 0.3) ko(nom + ' : ombre portée de ' + yo[0].toFixed(1) + ' à ' + yo[1].toFixed(1) + ', attendu de ' + bas + ' à ' + haut);
    somme += yo[1] - yo[0];
    if (Math.abs(op[0][0][0] - XE) > 1e-6) ko(nom + ' : l\'ombre portée est sur l\'écran');
  }
  ecl.forEach(function (p) {
    var ye = yRect(p); somme += ye[1] - ye[0];
    // un point éclairé de l'écran voit la lampe
    if (dSeg(B, S, [XE, (ye[0] + ye[1]) / 2]) < R - 1e-6) ko(nom + ' : une partie « éclairée » de l\'écran est dans l\'ombre');
  });
  if (Math.abs(somme - (YT - YB)) > 1e-6) ko(nom + ' : ombre portée et parties éclairées doivent couvrir tout l\'écran');
  // le cône d'ombre : ses sommets sur la balle sont les points de tangence ; son intérieur ne voit pas la lampe
  var cone = traces('cone');
  if (cone.length !== 1) ko(nom + ' : un cône d\'ombre attendu');
  else {
    var k = cone[0];
    if (Math.abs(d(k[0], B) - R) > 1e-6 || Math.abs(d(k[3], B) - R) > 1e-6) ko(nom + ' : le cône d\'ombre part des points où les rayons limites touchent la balle');
    var mil = [(k[0][0] + k[1][0] + k[2][0] + k[3][0]) / 4, (k[0][1] + k[1][1] + k[2][1] + k[3][1]) / 4];
    if (!(dSeg(B, S, mil) < R)) ko(nom + ' : l\'intérieur du cône d\'ombre voit la lampe');
    if (Math.abs(k[1][0] - XE) > 1e-6 || Math.abs(k[2][0] - XE) > 1e-6) ko(nom + ' : le cône d\'ombre va jusqu\'à l\'écran');
  }
  // l'ombre propre : les points de la balle que la lampe ne voit pas — (S − p)·(p − B) ≤ 0
  var pr = traces('ombre-propre');
  if (pr.length !== 1) ko(nom + ' : une ombre propre attendue');
  else {
    var arc = pr[0].slice(0, -1), pire = -Infinity, bords = [arc[0], arc[arc.length - 1]];
    arc.forEach(function (p) {
      if (Math.abs(d(p, B) - R) > 1e-6) ko(nom + ' : l\'ombre propre est sur la balle');
      pire = Math.max(pire, (S[0] - p[0]) * (p[0] - B[0]) + (S[1] - p[1]) * (p[1] - B[1]));
    });
    if (pire > 1e-6) ko(nom + ' : un point de l\'ombre propre est éclairé par la lampe');
    bords.forEach(function (p) { if (Math.abs((S[0] - p[0]) * (p[0] - B[0]) + (S[1] - p[1]) * (p[1] - B[1])) > 1e-6) ko(nom + ' : l\'ombre propre s\'arrête là où les rayons frôlent la balle'); });
    // le point de la balle le plus éloigné de la lampe en fait partie
    var loinB = [B[0] + R * (B[0] - S[0]) / d(S, B), B[1] + R * (B[1] - S[1]) / d(S, B)];
    if (Math.min.apply(null, arc.map(function (p) { return d(p, loinB); })) > R * 0.15) ko(nom + ' : l\'ombre propre est du mauvais côté de la balle');
  }
  // l'œil
  var cache = dSeg(B, S, E) < R, ro = traces('rayon-oeil')[0], mot = dit('oeil-dit');
  if (cache !== /ne voit pas la lampe/.test(mot) || !cache !== /: voit la lampe/.test(mot)) ko(nom + ' : l\'œil est ' + (cache ? 'caché' : 'en vue') + ' de la lampe, il dit « ' + mot + ' »');
  if (!ro || d(ro[0], S) > 1e-9) ko(nom + ' : le rayon vers l\'œil part de la lampe');
  else if (cache ? Math.abs(d(ro[1], B) - R) > 1e-6 : d(ro[1], E) > 1e-6) ko(nom + ' : le rayon vers l\'œil ' + (cache ? 'doit s\'arrêter sur la balle' : 'doit arriver à l\'œil'));
  if (cache !== /L'œil est dans le cône d'ombre/.test(panneau()) || !cache !== /L'œil est dans la lumière/.test(panneau())) ko(nom + ' : le panneau ne dit pas la même chose que la figure pour l\'œil');
  // le rapport annoncé : hauteur de l'ombre (hors limites de l'écran) sur le diamètre de la balle
  var b2 = null, h2 = null;
  for (y = -3000; y <= 3500; y += 0.25) if (dSeg(B, S, [XE, y]) < R) { if (b2 === null) b2 = y; h2 = y; }
  var m = /elle est ([\d,]+) fois plus haute/.exec(panneau());
  if (!m) ko(nom + ' : le panneau doit comparer l\'ombre portée à la balle');
  else if (Math.abs(+m[1].replace(',', '.') - (h2 - b2) / (2 * R)) > 0.07) ko(nom + ' : rapport annoncé ' + m[1] + ', mesuré ' + ((h2 - b2) / (2 * R)).toFixed(2));
  if (!(h2 - b2 > 2 * R)) ko(nom + ' : avec une source ponctuelle, l\'ombre portée est plus grande que la balle');
}
function disposer(S, B, E, R, XE) {
  H.controle('taille').onInput(R); H.controle('ecran').onInput(XE);
  C.placer('lampe', S[0], S[1]); C.placer('balle', B[0], B[1]); C.placer('oeil', E[0], E[1]);
}
var rnd = MathsAlea(20261218), caches = 0, vus = 0;
for (var i = 0; i < 300; i++) {
  var R = 20 + 2 * rnd.entier(0, 15), XE = 470 + 5 * rnd.entier(0, 15);
  var S = [rnd.entier(40, 180), rnd.entier(150, 330)], B = [rnd.entier(270, 400), rnd.entier(150, 330)];
  // une fois sur trois, l'œil est visé derrière la balle, pour être souvent dans le cône
  var E = rnd.entier(1, 3) === 1 ? [Math.min(XE - 25, B[0] + rnd.entier(30, 120)), Math.max(45, Math.min(435, Math.round(B[1] + (B[1] - S[1]) * 0.4 + rnd.entier(-15, 15))))] : [rnd.entier(30, XE - 25), rnd.entier(45, 435)];
  disposer(S, B, E, R, XE);
  if (dSeg(B, S, E) < R) caches++; else vus++;
  verifier('disposition ' + i + ' (lampe ' + S + ', balle ' + B + ' r=' + R + ', œil ' + E + ', écran ' + XE + ')', S, B, E, R, XE);
}
if (totalEcran < 900 || totalBalle < 300) ko('sur 300 dispositions, des rayons doivent atteindre l\'écran et d\'autres la balle (' + totalEcran + ' / ' + totalBalle + ')');
if (caches < 40 || vus < 40) ko('le tirage doit mettre l\'œil souvent dans l\'ombre et souvent dans la lumière (' + caches + ' / ' + vus + ')');

/* --- Les poignées restent dans leur zone ------------------------------------------ */
disposer([90, 240], [300, 240], [430, 110], 36, 540);
C.placer('lampe', 600, -50); C.placer('balle', 0, 900); C.placer('oeil', 700, 240);
var g = C.geo();
if (d(g.s, borne('lampe', 600, -50)) > 1e-9 || d(g.c, borne('balle', 0, 900)) > 1e-9 || d(g.e, borne('oeil', 700, 240)) > 1e-9) ko('les poignées doivent rester dans leur zone');
if (!(g.e[0] < g.XE)) ko('l\'œil reste devant l\'écran');
H.controle('ecran').onInput(470);
if (!(C.geo().e[0] <= 470 - 25 + 1e-9)) ko('quand l\'écran avance, l\'œil recule avec lui');
H.sain('poignées aux limites', ko);

/* --- Les tendances -------------------------------------------------------------------- */
function rapport() { var m = /elle est ([\d,]+) fois/.exec(panneau()); return m ? +m[1].replace(',', '.') : NaN; }
function hauteur() { var g2 = C.geo(); return g2.y2 - g2.y1; }
disposer([60, 240], [300, 240], [430, 110], 30, 500);
var r0 = rapport(), h0 = hauteur();
C.placer('lampe', 170, 240);
if (!(rapport() > r0 + 0.3)) ko('lampe plus proche de la balle : l\'ombre portée doit grandir (' + r0 + ' → ' + rapport() + ')');
C.placer('lampe', 60, 240); H.controle('ecran').onInput(545);
if (!(rapport() > r0 + 0.1)) ko('écran plus loin : l\'ombre portée doit grandir');
H.controle('ecran').onInput(500); H.controle('taille').onInput(46);
if (!(hauteur() > h0 * 1.4)) ko('balle plus grosse : ombre portée plus haute');
// l'œil juste derrière la balle, puis bien au-dessus
C.placer('oeil', 400, 240);
if (!/ne voit pas la lampe/.test(dit('oeil-dit'))) ko('derrière la balle, l\'œil ne voit pas la lampe');
C.placer('oeil', 400, 420);
if (!/: voit la lampe/.test(dit('oeil-dit'))) ko('hors du cône, l\'œil voit la lampe');

/* --- Lampe éteinte, puis relancée --------------------------------------------------------- */
H.controle('source').onClick(); tic(20);
if (traces('rayon').length || traces('rayon-limite').length || traces('cone').length || traces('ombre-portee').length || traces('ombre-propre').length || traces('ecran-eclaire').length || traces('rayon-oeil').length)
  ko('lampe éteinte : ni rayons ni ombres');
if (!/Lampe éteinte/.test(dit('bilan')) || !/ni ombre propre, ni cône d'ombre, ni ombre portée/.test(panneau()) || dit('oeil-dit') !== 'œil' || dit('nom-cone') || dit('nom-portee')) ko('lampe éteinte : la figure et le panneau doivent le dire');
H.controle('source').onClick();
if (C.temps() !== 0 || C.geo().etape !== 1 || traces('rayon').length) ko('rallumée, la lumière repart de la lampe');
tic(250);
if (C.geo().etape !== 3 || traces('ombre-portee').length !== 1) ko('rallumée : les ombres reviennent');
H.controle('relancer').onClick();
if (C.temps() !== 0) ko('« Relancer » remet la lumière au départ');
if (!/en ligne droite/.test(panneau()) || !/rayons limites/.test(panneau()) || !/opaque/.test(panneau())) ko('le panneau doit présenter le modèle du rayon');

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Rayon et ombres : propagation suivie tic par tic, puis 300 dispositions refaites à côté (' + caches + ' œil caché, ' + vus + ' en vue) — rayons droits sans traverser la balle, rayons limites tangents, ombre portée, cône et ombre propre exacts.');
