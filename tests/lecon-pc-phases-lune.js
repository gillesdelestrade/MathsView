/*
 * La leçon « Les phases de la Lune » (5ème, physique-chimie), montée avec le
 * VRAI JSXGraph (renderer « no »).
 *
 * Le contrôle ne lit pas l'état de la leçon : il relit la FIGURE. Du schéma,
 * il tire la place de la Terre, de la Lune et la direction du Soleil, en
 * déduit lui-même l'écart Soleil–Terre–Lune, donc la fraction éclairée que
 * l'on doit voir ((1 − cos écart) / 2), de quel côté, et le nom de la phase.
 * Puis il mesure la Lune dessinée dans le ciel (aire du polygone éclairé sur
 * aire du disque) et compare.
 *
 *   1. les huit phases, pas à pas puis au curseur ; la Lune toujours à moitié
 *      éclairée, côté Soleil ; l'arc violet tourné vers la Terre ;
 *   2. l'ombre de la Terre part à l'opposé du Soleil, la Lune en est loin au
 *      croissant et au quartier ;
 *   3. de profil : hors alignement, pas d'éclipse ; alignée, éclipse de
 *      Soleil (ombre de la Lune sur la Terre) ou de Lune (Lune dans l'ombre) ;
 *   4. après 27,32 jours la Lune a retrouvé sa direction mais pas sa phase ;
 *      à 29,53 jours, Soleil, Lune et Terre sont de nouveau alignés.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var H = monter('lessons/pc/5eme/phases-lune.js');
var L = H.lecon, board = H.board;
var err = [];
function ko(m) { if (err.length < 25 && err.indexOf(m) < 0) err.push(m); }

var NOMS = ['nouvelle lune', 'premier croissant', 'premier quartier', 'gibbeuse croissante', 'pleine lune', 'gibbeuse décroissante', 'dernier quartier', 'dernier croissant'];
var SIDERAL = 27.32, ANNEE = 365.25, LUNAISON = 1 / (1 / SIDERAL - 1 / ANNEE);   // la lunaison se déduit des deux autres
if (Math.abs(LUNAISON - 29.53) > 0.01) ko('le contrôle se trompe sur la lunaison');

if (L.matiere !== 'pc' || L.category !== 'signaux' || L.level !== '5eme') ko('la leçon doit être en physique-chimie (pc), domaine signaux, niveau 5ème');
if (L.subcategory !== 'La lumière') ko('la leçon se range avec « Le système Soleil – Terre – Lune »');
if (avertissements.length) ko('le moteur se plaint de la déclaration : ' + avertissements[0]);
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
if (!L.fiche || L.fiche.figures.length !== 1) ko('la fiche bristol doit avoir une figure');
var ficheTexte = L.fiche ? L.fiche.points.concat(L.fiche.exemples).join(' ') : '';
NOMS.forEach(function (n) { if (ficheTexte.indexOf(n) < 0) ko('la fiche doit nommer : ' + n); if (L.notes.indexOf(n) < 0) ko('les notes doivent nommer : ' + n); });
[/27 j(ours)? ⅓/, /29 j(ours)? ½/, /pas<\/b> l'ombre de la Terre|pas l'ombre de la Terre/, /[ÉE]clipse de Soleil/i, /[ÉE]clipse de Lune/i, /p<\/b>remier/, /d<\/b>ernier/].forEach(function (re) {
  if (!re.test(ficheTexte)) ko('la fiche doit dire : ' + re.source);
  if (!re.test(L.notes.replace(/<\/?strong>/g, function (m) { return m === '<strong>' ? '<b>' : '</b>'; }))) ko('les notes doivent dire : ' + re.source);
});

/* ------------------------------------------------------------------ */
/* Relire la figure                                                    */
/* ------------------------------------------------------------------ */
function objet(role) { return board.objectsList.filter(function (o) { return o.mvRole === role; })[0]; }
function visible(o) { var v = o.visProp.visible; if (typeof v === 'function') v = v(); return !!v; }
function points(role) {
  var o = objet(role), out = [];
  if (!o) { ko('tracé introuvable : ' + role); return out; }
  if (!visible(o)) return out;
  for (var i = 0; i < o.dataX.length; i++) if (!isNaN(o.dataX[i]) && !isNaN(o.dataY[i])) out.push([o.dataX[i], o.dataY[i]]);
  return out;
}
function boite(p) {
  var x = p.map(function (q) { return q[0]; }), y = p.map(function (q) { return q[1]; });
  var b = { x1: Math.min.apply(null, x), x2: Math.max.apply(null, x), y1: Math.min.apply(null, y), y2: Math.max.apply(null, y) };
  b.c = [(b.x1 + b.x2) / 2, (b.y1 + b.y2) / 2]; b.r = (b.y2 - b.y1) / 2;
  return b;
}
function aire(p) { var s = 0; for (var i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1]; } return Math.abs(s) / 2; }
function barycentre(p) { var x = 0, y = 0; p.forEach(function (q) { x += q[0]; y += q[1]; }); return [x / p.length, y / p.length]; }
function texte(role) { var o = objet(role); return o ? String(o.plaintext || '').trim() : ''; }
function panneau() { return H.panneau().replace(/<[^>]+>/g, ''); }
function pastille(nom) { var c = H.chip(nom); if (!c) { ko('pastille introuvable : ' + nom); return { onclick: function () {} }; } return c; }
function degres(a) { a = a * 180 / Math.PI; return ((a % 360) + 360) % 360; }
function ecartAngles(a, b) { var d = Math.abs(degres(a) - degres(b)); return Math.min(d, 360 - d); }

// Le schéma : Terre, Lune, direction du Soleil vue de la Lune et de la Terre.
function schema() {
  var T = boite(points('terre')), M = boite(points('lune')), S = points('soleil');
  var sol = S.length ? boite(S).c : null;
  function versSoleil(P) { return sol ? Math.atan2(sol[1] - P[1], sol[0] - P[0]) : Math.PI; }
  var aLune = Math.atan2(M.c[1] - T.c[1], M.c[0] - T.c[0]);
  // l'écart Soleil–Terre–Lune, compté dans le sens inverse des aiguilles d'une montre à partir du Soleil
  var ecart = degres(aLune - versSoleil(T.c));
  return { T: T, M: M, sol: sol, versSoleil: versSoleil, aLune: aLune, ecart: ecart, d: Math.hypot(M.c[0] - T.c[0], M.c[1] - T.c[1]) };
}
// La Lune dans le ciel : fraction éclairée et côté.
function ciel() {
  var D = boite(points('ciel-disque')), E = points('ciel-eclaire');
  var f = E.length > 3 ? aire(E) / (Math.PI * D.r * D.r) : 0;
  return { D: D, f: f, cote: E.length > 3 ? (boite(E).c[0] > D.c[0] + 1e-6 ? 'droite' : (boite(E).c[0] < D.c[0] - 1e-6 ? 'gauche' : 'tout')) : 'rien' };
}
function nomAttendu(ecart) {
  var q = Math.round(ecart / 90) * 90, e = Math.abs(ecart - q);
  if (e < 3) return NOMS[((q / 90) % 4) * 2];
  if (e > 12) return NOMS[Math.floor(ecart / 90) * 2 + 1];
  return null;                                              // trop près d'une frontière pour trancher
}
// Ce qui doit être vrai partout où l'on regarde de dessus.
function verifier(nom) {
  var s = schema(), c = ciel();
  // la Lune du schéma : moitié éclairée tournée vers le Soleil
  var jour = points('lune-jour'), g = barycentre(jour);
  if (ecartAngles(Math.atan2(g[1] - s.M.c[1], g[0] - s.M.c[0]), s.versSoleil(s.M.c)) > 2) ko(nom + ' : la moitié éclairée de la Lune doit regarder le Soleil');
  var aJ = aire(jour) / (Math.PI * s.M.r * s.M.r);
  if (Math.abs(aJ - 0.5) > 0.02) ko(nom + ' : la Lune doit être éclairée à moitié (' + aJ.toFixed(2) + ')');
  var tj = points('terre-jour'), gt = barycentre(tj);
  if (ecartAngles(Math.atan2(gt[1] - s.T.c[1], gt[0] - s.T.c[0]), s.versSoleil(s.T.c)) > 2) ko(nom + ' : la moitié éclairée de la Terre doit regarder le Soleil');
  // l'arc violet : la moitié de la Lune tournée vers la Terre
  var fv = points('face-vue'), milieu = fv[Math.floor(fv.length / 2)];
  if (!milieu || ecartAngles(Math.atan2(milieu[1] - s.M.c[1], milieu[0] - s.M.c[0]), s.aLune + Math.PI) > 2) ko(nom + ' : l\'arc violet doit être tourné vers la Terre');
  // le ciel : la fraction, le côté, le nom
  var attendu = (1 - Math.cos(s.ecart * Math.PI / 180)) / 2;
  if (Math.abs(c.f - attendu) > 0.012) ko(nom + ' : on devrait voir ' + attendu.toFixed(3) + ' du disque (écart ' + s.ecart.toFixed(1) + '°), le ciel en montre ' + c.f.toFixed(3));
  if (attendu > 0.02 && attendu < 0.98) {
    var cote = s.ecart < 180 ? 'droite' : 'gauche';
    if (c.cote !== cote) ko(nom + ' : la partie éclairée doit être à ' + cote + ' (écart ' + s.ecart.toFixed(1) + '°), elle est à ' + c.cote);
  }
  var n = nomAttendu(s.ecart);
  if (n && texte('phase') !== n) ko(nom + ' : écart ' + s.ecart.toFixed(1) + '° → « ' + n + ' », la figure dit « ' + texte('phase') + ' »');
  return { s: s, c: c, attendu: attendu };
}
function instantane() {
  return ['terre', 'lune', 'lune-jour', 'ciel-eclaire', 'ciel-disque', 'ombre-terre', 'ombre-lune', 'soleil'].map(function (r) {
    return points(r).map(function (p) { return p[0].toFixed(4) + ',' + p[1].toFixed(4); }).join(' ');
  }).join('|') + '|' + texte('phase') + '|' + texte('sous-phase') + '|' + panneau();
}
var joues = 0;

/* ------------------------------------------------------------------ */
/* 1. Les huit phases                                                  */
/* ------------------------------------------------------------------ */
if (H.chips().length !== 4) ko('quatre volets attendus, ' + H.chips().length + ' pastilles trouvées');
if (!H.steps || H.steps.length !== 9) ko('volet 1 : neuf étapes attendues (les huit phases, puis le tour bouclé)');
board.update();
var d0 = schema().d, vus = [];
if (points('ombre-terre').length || points('ombre-lune').length) ko('volet 1 : aucune ombre ne doit être dessinée');
for (var n = 1; n <= 9 && H.steps; n++) {
  H.jouer(n); joues++;
  var v = verifier('volet 1, étape ' + n);
  if (Math.abs(v.s.ecart - ((n - 1) * 45) % 360) > 0.5 && Math.abs(v.s.ecart - 360) > 0.5) ko('volet 1, étape ' + n + ' : la Lune doit avoir fait ' + (n - 1) + ' huitième(s) de tour');
  if (Math.abs(v.s.d - d0) > 1e-6) ko('volet 1 : la Lune reste à la même distance de la Terre');
  if (texte('phase') !== NOMS[(n - 1) % 8]) ko('volet 1, étape ' + n + ' : « ' + NOMS[(n - 1) % 8] + ' » attendu, « ' + texte('phase') + ' » affiché');
  if (panneau().toLowerCase().indexOf(NOMS[(n - 1) % 8]) < 0) ko('volet 1, étape ' + n + ' : le panneau doit nommer la phase');
  if (n <= 8) vus.push(texte('phase'));
  if ((n === 2 || n === 3) && !/dessines un p, comme premier/.test(panneau())) ko('volet 1, étape ' + n + ' : l\'astuce du « p » manque');
  if ((n === 7 || n === 8) && !/dessines un d, comme dernier/.test(panneau())) ko('volet 1, étape ' + n + ' : l\'astuce du « d » manque');
}
if (vus.join('|') !== NOMS.join('|')) ko('volet 1 : les huit phases doivent défiler dans l\'ordre');
// pendant une étape, la Lune avance sans jamais reculer
if (H.steps) {
  H.jouer(3); var avant = schema().ecart;
  [0.25, 0.5, 0.75].forEach(function (p) { H.steps[3].step(p); board.update(); var e = verifier('volet 1, en chemin').s.ecart; if (e <= avant) ko('volet 1 : la Lune doit avancer pendant l\'étape'); avant = e; });
}
// au curseur : un jour après l'autre
var curseur = H.controle('jour'), precedent = -1, maxi = 0, jourMaxi = 0;
for (var j = 0; j <= 29.5; j += 0.5) {
  curseur.onInput(j); board.update();
  var w = verifier('volet 1, jour ' + j);
  if (Math.abs(w.s.ecart - (360 * j / LUNAISON) % 360) > 0.6) ko('volet 1, jour ' + j + ' : écart ' + w.s.ecart.toFixed(1) + '° pour ' + (360 * j / LUNAISON).toFixed(1) + '° attendus');
  if (w.c.f > maxi) { maxi = w.c.f; jourMaxi = j; }
  if (j <= 14.5 && w.c.f < precedent - 1e-9) ko('volet 1 : la Lune doit croître jusqu\'à la pleine lune (jour ' + j + ')');
  if (j >= 15.5 && w.c.f > precedent + 1e-9) ko('volet 1 : la Lune doit décroître après la pleine lune (jour ' + j + ')');
  precedent = w.c.f;
}
if (Math.abs(jourMaxi - LUNAISON / 2) > 0.5 || maxi < 0.99) ko('volet 1 : la pleine lune doit tomber au milieu de la lunaison');
if (H.steps) ko('volet 1 : bouger le curseur arrête le pas à pas');
curseur.onInput(99); board.update();
if (Math.abs(schema().ecart - 360 * 29.5 / LUNAISON) > 0.6) ko('volet 1 : le curseur ne doit pas dépasser 29,5 jours');

/* ------------------------------------------------------------------ */
/* 2. Ce n'est pas l'ombre de la Terre                                 */
/* ------------------------------------------------------------------ */
pastille('2').onclick(); board.update();
if (!H.steps || H.steps.length !== 3) ko('volet 2 : trois étapes attendues');
if (points('ombre-terre').length) ko('volet 2 : au départ, l\'ombre n\'est pas encore montrée');
function horsOmbre(nom, doitEtreLoin) {
  var s = schema(), o = boite(points('ombre-terre'));
  if (o.x1 < s.T.c[0] - 1e-6) ko(nom + ' : l\'ombre de la Terre doit partir à l\'opposé du Soleil');
  if (Math.abs((o.y2 - o.y1) / 2 - s.T.r) > 1e-6 || Math.abs(o.c[1] - s.T.c[1]) > 1e-6) ko(nom + ' : l\'ombre a la largeur de la Terre');
  var dedansX = s.M.c[0] + s.M.r > o.x1 && s.M.c[0] - s.M.r < o.x2, dedansY = s.M.c[1] + s.M.r > o.y1 && s.M.c[1] - s.M.r < o.y2;
  if (doitEtreLoin && dedansX && dedansY) ko(nom + ' : la Lune ne doit pas toucher l\'ombre de la Terre');
  return dedansX && dedansY;
}
if (H.steps) {
  H.jouer(1); joues++; var v1 = verifier('volet 2, étape 1'); horsOmbre('volet 2, étape 1', true);
  if (texte('phase') !== 'premier croissant') ko('volet 2, étape 1 : on part d\'un croissant');
  if (!/à l'opposé du Soleil/.test(panneau())) ko('volet 2, étape 1 : le panneau doit dire où part l\'ombre');
  H.jouer(2); joues++; var v2 = verifier('volet 2, étape 2'); horsOmbre('volet 2, étape 2', true);
  if (texte('phase') !== 'premier quartier' || Math.abs(v2.c.f - 0.5) > 0.012) ko('volet 2, étape 2 : premier quartier, à moitié sombre');
  if (!/nuit sur la Lune/.test(panneau()) || !/loin de l'ombre de la Terre/.test(panneau())) ko('volet 2, étape 2 : la partie sombre, c\'est la nuit sur la Lune, loin de l\'ombre');
  H.jouer(3); joues++; var v3 = verifier('volet 2, étape 3');
  if (!horsOmbre('volet 2, étape 3', false)) ko('volet 2, étape 3 : vue de dessus, la Lune est du côté de l\'ombre');
  if (texte('phase') !== 'pleine lune' || v3.c.f < 0.99) ko('volet 2, étape 3 : du côté de l\'ombre, la Lune est pleine');
  if (!/entièrement éclairée/.test(panneau()) || !/au-dessus ou au-dessous/.test(panneau())) ko('volet 2, étape 3 : pleine près de l\'ombre, et elle passe au-dessus ou au-dessous');
}
// Les méridiens de la Lune dans le ciel : cinq lignes de pôle à pôle, dans le disque, courbées sauf celle du milieu.
function meridiens(nom) {
  var o = objet('ciel-meridiens'), D = ciel().D, lignes = [[]];
  if (!o || !visible(o)) { ko(nom + ' : les méridiens doivent être tracés sur la Lune du ciel'); return []; }
  for (var i = 0; i < o.dataX.length; i++) { if (isNaN(o.dataX[i])) lignes.push([]); else lignes[lignes.length - 1].push([o.dataX[i], o.dataY[i]]); }
  if (lignes.length !== 5) ko(nom + ' : cinq méridiens attendus, ' + lignes.length + ' tracés');
  var fleches = lignes.map(function (l) {
    var a = l[0], z = l[l.length - 1], m = l[(l.length - 1) / 2];
    [a, z].forEach(function (q, k) { if (Math.abs(q[0] - D.c[0]) > 1e-6 || Math.abs(q[1] - (D.c[1] + (k ? 1 : -1) * D.r)) > 1e-6) ko(nom + ' : un méridien va d\'un pôle à l\'autre'); });
    l.forEach(function (q) {
      var x = (q[0] - D.c[0]) / D.r, y = (q[1] - D.c[1]) / D.r, f = (m[0] - D.c[0]) / D.r;
      if (x * x + y * y > 1 + 1e-9) ko(nom + ' : un méridien sort du disque');
      // sur la boule, à la longitude L : x = sin L · cos(latitude), y = sin(latitude)
      if (Math.abs(x - f * Math.sqrt(Math.max(0, 1 - y * y))) > 1e-6) ko(nom + ' : un méridien n\'a pas la forme d\'un méridien de sphère');
    });
    return (m[0] - D.c[0]) / D.r;
  });
  [-60, -30, 0, 30, 60].forEach(function (d, k) { if (Math.abs(fleches[k] - Math.sin(d * Math.PI / 180)) > 1e-6) ko(nom + ' : le méridien ' + d + '° est mal placé'); });
  return fleches;
}
// Les parallèles : cinq cercles vus par la tranche, donc cinq cordes horizontales du disque, à la hauteur sin(latitude).
function paralleles(nom) {
  var o = objet('ciel-paralleles'), D = ciel().D, lignes = [[]];
  if (!o || !visible(o)) { ko(nom + ' : les parallèles doivent être tracés sur la Lune du ciel'); return ''; }
  for (var i = 0; i < o.dataX.length; i++) { if (isNaN(o.dataX[i])) lignes.push([]); else lignes[lignes.length - 1].push([o.dataX[i], o.dataY[i]]); }
  if (lignes.length !== 5) ko(nom + ' : cinq parallèles attendus, ' + lignes.length + ' tracés');
  [-60, -30, 0, 30, 60].forEach(function (d, k) {
    var l = lignes[k] || [], lat = d * Math.PI / 180;
    if (l.length !== 2) { ko(nom + ' : un parallèle vu par la tranche est un trait droit'); return; }
    l.forEach(function (q, c) {
      var x = (q[0] - D.c[0]) / D.r, y = (q[1] - D.c[1]) / D.r;
      if (Math.abs(y - Math.sin(lat)) > 1e-6) ko(nom + ' : le parallèle ' + d + '° n\'est pas à sa hauteur');
      if (Math.abs(x - (c ? 1 : -1) * Math.cos(lat)) > 1e-6) ko(nom + ' : le parallèle ' + d + '° doit aller d\'un bord du disque à l\'autre');
    });
  });
  return JSON.stringify(lignes);
}
var par1 = paralleles('volet 2, pleine lune');
if (!/parallèles/.test(panneau()) || !/par la tranche/.test(panneau())) ko('volet 2 : le panneau doit dire pourquoi les parallèles paraissent droits');
var m1 = meridiens('volet 2, pleine lune');
if (!/méridiens/.test(panneau()) || !/boule/.test(panneau())) ko('volet 2 : le panneau doit dire ce que sont les lignes sur la Lune');
// la Lune montre toujours la même face : le quadrillage ne bouge pas quand la phase change
curseur.onInput(5); board.update();
if (paralleles('volet 2, jour 5') !== par1) ko('volet 2 : les parallèles ne doivent pas bouger avec la phase');
if (JSON.stringify(meridiens('volet 2, jour 5')) !== JSON.stringify(m1)) ko('volet 2 : les méridiens ne doivent pas bouger avec la phase');
// au premier quartier, la limite jour/nuit est le méridien du milieu ; elle part du bord droit (croissant) et gagne
// la gauche : un sixième de lunaison → méridien +30°, un tiers → méridien −30°
[[LUNAISON / 4, 0], [LUNAISON / 6, 30], [LUNAISON / 3, -30]].forEach(function (c) {
  curseur.onInput(c[0]); board.update();
  var D = ciel().D, E = points('ciel-eclaire'), xs = E.filter(function (q) { return Math.abs(q[1] - D.c[1]) < 1e-9; }).map(function (q) { return (q[0] - D.c[0]) / D.r; });
  var cible = Math.sin(c[1] * Math.PI / 180);
  if (!xs.some(function (x) { return Math.abs(x - cible) < 0.03; })) ko('volet 2, jour ' + c[0].toFixed(1) + ' : la limite jour/nuit devrait suivre le méridien ' + c[1] + '°');
});
curseur.onInput(22); board.update(); verifier('volet 2, jour 22'); horsOmbre('volet 2, jour 22', true);
if (!/nuit sur la Lune/.test(panneau())) ko('volet 2, au curseur : le panneau doit suivre');

/* ------------------------------------------------------------------ */
/* 3. Les éclipses                                                     */
/* ------------------------------------------------------------------ */
pastille('3').onclick(); board.update();
if (!H.steps || H.steps.length !== 4) ko('volet 3 : quatre étapes attendues');
if (points('visee').length || points('face-vue').length) ko('volet 3 : de profil, pas de ligne de visée');
if (points('ciel-meridiens').length || points('ciel-paralleles').length) ko('volet 3 : méridiens et parallèles ne sont montrés qu\'au volet 2');
function profil() {
  var s = schema(), ot = points('ombre-terre'), ol = points('ombre-lune'), cs = points('ciel-soleil'), c = ciel();
  return { s: s, dy: s.M.c[1] - s.T.c[1], coteSoleil: s.M.c[0] < s.T.c[0], ot: ot.length ? boite(ot) : null, ol: ol.length ? boite(ol) : null,
    cs: cs.length ? boite(cs) : null, c: c, couleur: String(objet('ciel-eclaire').visProp.fillcolor).toLowerCase() };
}
if (H.steps) {
  H.jouer(1); joues++; var p1 = profil();
  if (!p1.coteSoleil || p1.dy <= p1.s.T.r + p1.s.M.r) ko('volet 3, étape 1 : nouvelle lune, la Lune passe au-dessus de l\'alignement');
  if (!p1.ol || p1.ol.y1 < p1.s.T.c[1] + p1.s.T.r) ko('volet 3, étape 1 : l\'ombre de la Lune doit passer au-dessus de la Terre');
  if (!p1.cs || Math.hypot(p1.c.D.c[0] - p1.cs.c[0], p1.c.D.c[1] - p1.cs.c[1]) < p1.cs.r + p1.c.D.r) ko('volet 3, étape 1 : dans le ciel, la Lune ne cache pas le Soleil');
  if (texte('phase') !== 'nouvelle lune' || !/pas d'éclipse/.test(panneau())) ko('volet 3, étape 1 : nouvelle lune ordinaire, pas d\'éclipse');
  H.jouer(2); joues++; var p2 = profil();
  if (!p2.coteSoleil || Math.abs(p2.dy) > 1e-6) ko('volet 3, étape 2 : Soleil, Lune et Terre alignés');
  if (!p2.ol || Math.abs(p2.ol.x2 - p2.s.T.c[0]) > p2.s.T.r || Math.abs(p2.ol.c[1] - p2.s.T.c[1]) > 1e-6) ko('volet 3, étape 2 : l\'ombre de la Lune doit toucher la Terre');
  if (!p2.cs || Math.hypot(p2.c.D.c[0] - p2.cs.c[0], p2.c.D.c[1] - p2.cs.c[1]) > 1e-6 || p2.c.D.r < p2.cs.r - 1e-6) ko('volet 3, étape 2 : dans le ciel, la Lune cache le Soleil');
  if (p2.c.f > 0.001) ko('volet 3, étape 2 : la Lune qui cache le Soleil nous montre sa moitié sombre');
  if (texte('phase') !== 'éclipse de Soleil' || !/Soleil, Lune, Terre/.test(panneau()) || !/nouvelle lune/.test(panneau())) ko('volet 3, étape 2 : éclipse de Soleil, à la nouvelle lune');
  if (!/jamais le Soleil sans lunettes/.test(panneau())) ko('volet 3, étape 2 : rappeler de ne pas regarder le Soleil');
  H.jouer(3); joues++; var p3 = profil();
  if (p3.coteSoleil || p3.dy >= -(p3.s.T.r + p3.s.M.r)) ko('volet 3, étape 3 : pleine lune, la Lune passe au-dessous de l\'ombre');
  if (!p3.ot || p3.s.M.c[1] + p3.s.M.r > p3.ot.y1) ko('volet 3, étape 3 : la Lune ne doit pas toucher l\'ombre de la Terre');
  if (p3.cs || p3.ol) ko('volet 3, étape 3 : ni Soleil dans le ciel de nuit, ni ombre de la Lune');
  if (texte('phase') !== 'pleine lune' || p3.c.f < 0.99 || p3.couleur !== '#fef9c3') ko('volet 3, étape 3 : pleine lune ordinaire, claire');
  H.jouer(4); joues++; var p4 = profil();
  if (p4.coteSoleil || Math.abs(p4.dy) > 1e-6) ko('volet 3, étape 4 : Soleil, Terre et Lune alignés');
  if (!p4.ot || p4.s.M.c[0] - p4.s.M.r < p4.ot.x1 || p4.s.M.c[0] + p4.s.M.r > p4.ot.x2 || p4.s.M.r > p4.s.T.r) ko('volet 3, étape 4 : la Lune doit être tout entière dans l\'ombre de la Terre');
  if (p4.couleur === '#fef9c3') ko('volet 3, étape 4 : dans l\'ombre, la Lune s\'assombrit');
  if (texte('phase') !== 'éclipse de Lune' || !/Soleil, Terre, Lune/.test(panneau()) || !/pleine lune/.test(panneau())) ko('volet 3, étape 4 : éclipse de Lune, à la pleine lune');
  var a3 = instantane(); curseur.onInput(7); board.update();
  if (a3 !== instantane() || !H.steps) ko('volet 3 : le curseur ne doit rien changer (on avance par étapes)');
}

/* ------------------------------------------------------------------ */
/* 4. 27 jours ⅓, 29 jours ½                                           */
/* ------------------------------------------------------------------ */
pastille('4').onclick(); board.update();
if (!H.steps || H.steps.length !== 2) ko('volet 4 : deux étapes attendues');
if (String(objet('ciel-eclaire').visProp.fillcolor).toLowerCase() !== '#fef9c3') ko('volet 4 : la Lune a retrouvé sa couleur');
var s0 = schema();
if (!s0.sol) ko('volet 4 : le Soleil doit être dessiné');
else if (H.steps) {
  var rT = Math.hypot(s0.T.c[0] - s0.sol[0], s0.T.c[1] - s0.sol[1]), aT0 = Math.atan2(s0.T.c[1] - s0.sol[1], s0.T.c[0] - s0.sol[0]);
  var q0 = verifier('volet 4, jour 0');
  if (q0.c.f > 0.001 || texte('phase') !== 'nouvelle lune') ko('volet 4 : on part de la nouvelle lune');
  var et = points('etoile');
  if (et.length !== 4 || ecartAngles(Math.atan2(et[1][1] - et[0][1], et[1][0] - et[0][0]), s0.aLune) > 0.5) ko('volet 4 : le repère pointe, au départ, vers la Lune (direction d\'une étoile lointaine)');
  H.jouer(1); joues++; var q1 = verifier('volet 4, étape 1'), et1 = points('etoile');
  if (ecartAngles(q1.s.aLune, s0.aLune) > 0.2) ko('volet 4, étape 1 : après 27,32 jours, la Lune a retrouvé sa direction (un tour complet)');
  if (et1.length !== 4 || ecartAngles(Math.atan2(et1[3][1] - et1[2][1], et1[3][0] - et1[2][0]), s0.aLune) > 0.2) ko('volet 4 : la direction de l\'étoile ne change pas quand la Terre avance');
  var avance = degres(Math.atan2(q1.s.T.c[1] - s0.sol[1], q1.s.T.c[0] - s0.sol[0]) - aT0);
  if (Math.abs(avance - 360 * SIDERAL / ANNEE) > 0.2) ko('volet 4, étape 1 : la Terre doit avoir avancé de ' + (360 * SIDERAL / ANNEE).toFixed(1) + '°, elle a avancé de ' + avance.toFixed(1) + '°');
  if (Math.abs(Math.hypot(q1.s.T.c[0] - s0.sol[0], q1.s.T.c[1] - s0.sol[1]) - rT) > 1e-6 || Math.abs(q1.s.d - s0.d) > 1e-6) ko('volet 4 : les distances ne changent pas');
  if (q1.c.f < 0.02 || texte('phase') !== 'dernier croissant') ko('volet 4, étape 1 : un tour complet, mais pas encore la nouvelle lune');
  if (!/27 jours ⅓/.test(panneau()) || !/Terre a avancé/.test(panneau()) || !/pas encore la nouvelle lune/.test(panneau())) ko('volet 4, étape 1 : le panneau doit expliquer le tour complet et l\'avance de la Terre');
  if (!/^jour 27,3$/.test(texte('sous-phase'))) ko('volet 4, étape 1 : le jour affiché doit être 27,3 (« ' + texte('sous-phase') + ' »)');
  H.jouer(2); joues++; var q2 = verifier('volet 4, étape 2');
  if (Math.min(q2.s.ecart, 360 - q2.s.ecart) > 0.3 || q2.c.f > 0.001 || texte('phase') !== 'nouvelle lune') ko('volet 4, étape 2 : à 29,53 jours, la Lune est de nouveau entre la Terre et le Soleil (écart ' + q2.s.ecart.toFixed(2) + '°)');
  if (!/29 jours ½/.test(panneau()) || !/lunaison/.test(panneau()) || !/2 jours/.test(panneau())) ko('volet 4, étape 2 : 29 jours ½, la lunaison, 2 jours de plus');
  for (var k = 0; k <= 29.5; k += 0.5) {
    curseur.onInput(k); board.update();
    var u = verifier('volet 4, jour ' + k);
    if (Math.abs(u.s.ecart - (360 * k / LUNAISON) % 360) > 0.6) ko('volet 4, jour ' + k + ' : écart Soleil–Terre–Lune ' + u.s.ecart.toFixed(1) + '° pour ' + (360 * k / LUNAISON).toFixed(1) + '° attendus');
    if (ecartAngles(u.s.aLune - s0.aLune, 2 * Math.PI * k / SIDERAL) > 0.2) ko('volet 4, jour ' + k + ' : la Lune doit tourner d\'un tour en 27,32 jours');
  }
}

/* ------------------------------------------------------------------ */
/* Rejeu, remise à zéro                                                */
/* ------------------------------------------------------------------ */
pastille('1').onclick(); H.jouer(4);
var a = instantane();
pastille('3').onclick(); H.jouer(4);
pastille('4').onclick(); H.jouer(2);
pastille('1').onclick(); H.jouer(4);
if (a !== instantane()) ko('rejouer le volet 1 après les autres ne redonne pas la même figure');
H.jouer(7); H.jouer(4);
if (a !== instantane()) ko('revenir en arrière puis rejouer ne redonne pas la même figure');
H.controle('reset').onClick(); board.update();
if (H.steps) ko('réinitialiser doit annuler le pas à pas');
if (texte('phase') !== 'nouvelle lune' || ciel().f > 0.001) ko('réinitialisé, on revient à la nouvelle lune');
H.controle('rejouer').onClick();
if (!H.steps || H.steps.length !== 9) ko('« Rejouer » doit recharger les neuf étapes');

if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('LES HUIT PHASES RETROUVÉES SUR LE SCHÉMA (FRACTION, CÔTÉ, NOM), OMBRE DE LA TERRE À L\'OPPOSÉ DU SOLEIL, DEUX ÉCLIPSES SEULEMENT À L\'ALIGNEMENT, 27,32 ET 29,53 JOURS (' + joues + ' ÉTAPES JOUÉES)');
