/*
 * La leçon « La synthèse d'une espèce chimique » (2nde, physique-chimie),
 * montée avec le VRAI JSXGraph (renderer « no »).
 *
 *   Volet 1 — le classement de chaque espèce est confronté à une table
 *   écrite ici ; il doit aussi découler des deux réponses affichées (existe
 *   dans la nature ? fabriquée ?) : artificielle = fabriquée et absente de
 *   la nature, et alors la case « synthétique » est allumée aussi ; rien
 *   n'est annoncé avant l'étape du verdict.
 *   Volet 2 — le montage : toutes les pièces du livre sont légendées ;
 *   l'eau entre par le bas du réfrigérant (flèche vers lui) et sort par le
 *   haut (flèche qui s'en éloigne) ; les vapeurs partent du ballon, montent
 *   dans le réfrigérant SANS en sortir, puis retombent dans le ballon ; le
 *   chauffe-ballon change de couleur quand on chauffe.
 *   Volet 3 — trois étapes dans l'ordre, de gauche à droite ; filtration et
 *   recristallisation pour un solide, extraction liquide-liquide et
 *   distillation fractionnée pour un liquide.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/synthese.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function exp(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function coul(o, cle) { return String(o.visProp[cle]).toLowerCase(); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) {
    return o.mvRole + ':' + vu(o) + (vu(o) && o.visProp.fillcolor ? coul(o, 'fillcolor') : '') + (o.elType === 'point' && vu(o) ? '@' + o.X().toFixed(2) + ',' + o.Y().toFixed(2) : '');
  }).join(','), H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }

var volets = H.parClasse('syn-volet'), especes = H.parClasse('syn-espece'), produits = H.parClasse('syn-produit');
if (volets.length !== 3 || especes.length < 5 || produits.length !== 2) ko('3 volets, au moins 5 espèces et 2 cas attendus');

/* --- Volet 1 : naturelle, synthétique, artificielle ----------------------------------------- */
var CLASSES = { 'vanilline de la gousse': 'naturelle', 'vanilline de synthèse': 'synthetique', 'limonène de l\'orange': 'naturelle', 'paracétamol': 'synthetique,artificielle', 'éthylvanilline': 'synthetique,artificielle', 'nylon': 'synthetique,artificielle' };
var vusClasses = {};
volets[0].onclick();
especes.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[classer ' + lab + '] ', N = H.steps.length, att = CLASSES[lab];
  if (!att) { ko(nom + 'espèce absente de la table du contrôle'); return; }
  if (N !== 5) { ko(nom + '5 étapes attendues'); return; }
  vusClasses[att] = 1;
  var neutre = null;
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var r1 = lu('rep1'), r2 = lu('rep2'), cases = vus('case'), V = lu('verdict');
    if ((lu('espece') !== null) !== (n >= 1) || (cases.length === 3) !== (n >= 1) || (r1 !== null) !== (n >= 2) || (lu('q1') !== null) !== (n >= 2) || (r2 !== null) !== (n >= 3) || (V !== null) !== (n >= 4) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('piece').length || vus('etape').length || vus('ballon').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (!cases.length) continue;
    var allumees = cases.filter(function (c) { return coul(c, 'fillcolor') !== '#f1f5f9'; }).map(function (c) { return c.mvCle; }).sort().reverse().join();
    if (n < 4) { if (allumees) ko(nom + 'étape ' + n + ' : une case est allumée avant le verdict'); if (/espèce (naturelle|synthétique|artificielle)/.test(exp(H.panneau()).split('Le classement')[1])) ko(nom + 'étape ' + n + ' : le panneau classe trop tôt'); continue; }
    if (allumees !== att) ko(nom + 'cases allumées : ' + (allumees || 'aucune') + ' (attendu ' + att + ')');
    // le classement découle des deux réponses affichées
    var nature = r1 === 'OUI', fab = r2 === 'OUI', deduit = !fab ? 'naturelle' : nature ? 'synthetique' : 'synthetique,artificielle';
    if (!/^(OUI|NON)$/.test(r1) || !/^(OUI|NON)$/.test(r2) || deduit !== att) ko(nom + 'réponses ' + r1 + ' / ' + r2 + ' incompatibles avec ' + att);
    if (!nature && !fab) ko(nom + 'une espèce ni naturelle ni fabriquée');
    if (att === 'naturelle' ? !/espèce naturelle\.$/.test(V) : att === 'synthetique' ? !/synthétique, mais pas artificielle/.test(V) : !/synthétique, et même artificielle/.test(V)) ko(nom + 'verdict : ' + V);
    var pn = exp(H.panneau()).split('Le classement')[1];
    if (/naturelle/.test(pn) !== (att === 'naturelle') || /artificielle/.test(pn) !== /artificielle/.test(att) || /synthétique/.test(pn) !== /synthetique/.test(att)) ko(nom + 'panneau : ' + pn);
  }
  rejeu(nom, 3); rejeu(nom, N);
});
if (Object.keys(vusClasses).length !== 3) ko('volet 1 : il faut des espèces naturelles, synthétiques non artificielles et artificielles');

/* --- Volet 2 : le chauffage à reflux --------------------------------------------------------- */
volets[1].onclick();
(function () {
  var nom = '[reflux] ', N = H.steps.length;
  if (N !== 6) { ko(nom + '6 étapes attendues'); return; }
  var ref = role('refrigerant')[0].mvBox, ballon = role('ballon')[0], chauffe = role('chauffe')[0], bx = ballon.center.X(), by = ballon.center.Y(), br = ballon.Radius();
  var yBas = Math.min(ref[1], ref[3]), yHaut = Math.max(ref[1], ref[3]), xG = Math.min(ref[0], ref[2]), xD = Math.max(ref[0], ref[2]);
  if (!(yBas >= by + br - 25) || !(by - br >= Math.min(chauffe.mvBox[1], chauffe.mvBox[3]) - 1) || !(Math.max(chauffe.mvBox[1], chauffe.mvBox[3]) < by + br)) ko(nom + 'empilement chauffe-ballon / ballon / réfrigérant incorrect');
  var eIn = role('eau-in')[0], eOut = role('eau-out')[0];
  if (!(eIn.point1.Y() < eOut.point1.Y() && eIn.point1.Y() > yBas && eIn.point1.Y() < (yBas + yHaut) / 2 && eOut.point1.Y() > (yBas + yHaut) / 2 && eOut.point1.Y() < yHaut)) ko(nom + 'l\'eau doit entrer par le bas du réfrigérant et sortir par le haut');
  if (!(Math.abs(eIn.point2.X() - xD) < 8 && eIn.point1.X() > eIn.point2.X() + 20)) ko(nom + 'la flèche d\'arrivée d\'eau doit pointer vers le réfrigérant');
  if (!(Math.abs(eOut.point1.X() - xD) < 8 && eOut.point2.X() > eOut.point1.X() + 20)) ko(nom + 'la flèche de sortie d\'eau doit s\'éloigner du réfrigérant');
  var chaudAvant = null, PIECES = ['sortie', 'refrigerant', 'arrivee', 'ballon', 'chauffe-ballon', 'elevateur', 'potence', 'noix'];
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var P = vus('piece'), Vp = vus('vapeur');
    if (!vu(ballon) || !vu(role('refrigerant')[0])) ko(nom + 'étape ' + n + ' : le montage doit rester dessiné');
    if ((P.length > 0) !== (n >= 1) || (lu('commentaire') !== null) !== (n >= 2) || (lu('ligne1') !== null) !== (n === N) || (Vp.length > 0) !== (n >= 3 && n < 4 || n === 3)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('case').length || vus('etape').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (n === 1) {
      if (P.map(function (p) { return p.mvCle; }).sort().join() !== PIECES.slice().sort().join()) ko(nom + 'pièces légendées : ' + P.map(function (p) { return p.mvCle; }).join(', '));
      var py = {}; P.forEach(function (p) { py[p.mvCle] = p.Y(); });
      if (!(py.sortie > py.refrigerant && py.refrigerant > py.arrivee && py.arrivee > py.ballon && py.ballon > py['chauffe-ballon'] && py['chauffe-ballon'] > py.elevateur)) ko(nom + 'les légendes ne sont pas dans l\'ordre du montage');
      if (Math.abs(py.sortie - eOut.point1.Y()) > 6 || Math.abs(py.arrivee - eIn.point1.Y()) > 6) ko(nom + 'les légendes « arrivée » et « sortie d\'eau » ne sont pas en face de leurs flèches');
      chaudAvant = coul(chauffe, 'fillcolor');
    }
    if (n >= 2 && coul(chauffe, 'fillcolor') === chaudAvant) ko(nom + 'étape ' + n + ' : le chauffe-ballon ne montre pas qu\'il chauffe');
    if (n === 5 && coul(eIn, 'strokecolor') === coul(role('refrigerant')[0].borders[0], 'strokecolor')) ko(nom + 'les flèches d\'eau ne sont pas mises en avant');
  }
  // la course des vapeurs : du ballon vers le réfrigérant, jamais au-dessus, puis retour
  function positions() { return role('vapeur').map(function (p) { return [p.X(), p.Y()]; }); }
  H.jouer(2); H.steps[2].step(0); var p0 = positions();
  H.steps[2].step(0.5); var pm = positions(), visMilieu = vus('vapeur').length;
  H.jouer(3); var p1 = positions(), c1 = coul(role('vapeur')[0], 'fillcolor');
  H.steps[3].step(0.5); var pd = positions(), c2 = coul(role('vapeur')[0], 'fillcolor');
  H.steps[3].step(1); var p2 = positions();
  if (visMilieu !== p0.length || p0.length < 3) ko(nom + 'au moins 3 vapeurs visibles pendant la montée');
  p0.forEach(function (a, k) {
    if (!(Math.abs(a[0] - bx) < br && a[1] > by - br && a[1] < by + br)) ko(nom + 'la vapeur n° ' + (k + 1) + ' ne part pas du ballon');
    if (!(pm[k][1] > a[1] + 20 && p1[k][1] > pm[k][1] + 20)) ko(nom + 'la vapeur n° ' + (k + 1) + ' ne monte pas');
    if (!(p1[k][1] > yBas && p1[k][1] < yHaut - 8 && p1[k][0] > xG && p1[k][0] < xD)) ko(nom + 'la vapeur n° ' + (k + 1) + ' doit s\'arrêter DANS le réfrigérant');
    if (!(pd[k][1] < p1[k][1] - 20 && p2[k][1] < pd[k][1] - 20 && Math.abs(p2[k][1] - a[1]) < 1)) ko(nom + 'la goutte n° ' + (k + 1) + ' ne retombe pas dans le ballon');
    if (!(pm[k][0] > xG - 12 && pm[k][0] < xD + 12)) ko(nom + 'la vapeur n° ' + (k + 1) + ' sort du montage');
  });
  if (c1 === c2) ko(nom + 'une fois condensées, les gouttes doivent changer de couleur');
  H.jouer(N);
  var pn = exp(H.panneau());
  if (!/accélérer la transformation chimique, sans perte de matière/.test(pn) || !/se vaporisent, se condensent dans le réfrigérant et retombent dans le ballon/.test(pn)) ko(nom + 'panneau : ' + pn);
  rejeu(nom, 3); rejeu(nom, N);
})();

/* --- Volet 3 : les étapes d'une synthèse ----------------------------------------------------- */
volets[2].onclick();
var TECH = { 'le produit est solide': ['filtration', 'recristallisation', 'solide', 'température de fusion'], 'le produit est liquide': ['extraction liquide-liquide', 'distillation fractionnée', 'liquide', 'température d\'ébullition'] };
produits.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[étapes ' + lab + '] ', N = H.steps.length, T = TECH[lab];
  if (!T) { ko(nom + 'cas absent de la table du contrôle'); return; }
  if (N !== 6) { ko(nom + '6 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var E = vus('etape').sort(function (a, b) { return a.mvK - b.mvK; });
    if (E.length !== [0, 1, 2, 2, 2, 3, 3][n] || vus('fleche-etape').length !== Math.max(0, E.length - 1) || (lu('d1') !== null) !== (n >= 1) || (lu('d2') !== null) !== (n >= 2) || (lu('sep') !== null) !== (n >= 3) || (lu('pur') !== null) !== (n >= 4) || (lu('d3') !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('case').length || vus('piece').length || vus('ballon').length) ko(nom + 'un élément d\'un autre volet est visible');
    E.forEach(function (e, k) { if (e.mvK !== k || (k && !(e.X() > E[k - 1].X() + 100))) ko(nom + 'les étapes ne sont pas dans l\'ordre, de gauche à droite'); });
    if (n < 4 && exp(H.panneau()).indexOf('Purification :') >= 0) ko(nom + 'étape ' + n + ' : le panneau donne les techniques trop tôt');
  }
  var noms = vus('etape').sort(function (a, b) { return a.mvK - b.mvK; }).map(function (e) { return exp(e.plaintext); });
  if (!/^1 · Transformation/.test(noms[0]) || !/^2 · Séparation, purification/.test(noms[1]) || !/^3 · Analyse/.test(noms[2])) ko(nom + 'noms des étapes : ' + noms.join(' | '));
  if (lu('sep').indexOf('Séparation : ' + T[0]) !== 0 || lu('pur').indexOf('Purification : ' + T[1]) !== 0 || lu('d2').indexOf('il est ' + T[2]) < 0 || lu('d3b').indexOf(T[3]) < 0 || !/chromatographie/.test(lu('d3b'))) ko(nom + 'techniques : ' + lu('sep') + ' / ' + lu('pur') + ' / ' + lu('d3b'));
  if (!/reflux/.test(lu('d1'))) ko(nom + 'la première étape doit citer le chauffage à reflux');
  var pn = exp(H.panneau());
  if (pn.indexOf('Séparation : ' + T[0] + '. Purification : ' + T[1] + '.') < 0) ko(nom + 'panneau : ' + pn);
  rejeu(nom, 3); rejeu(nom, N);
});

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('La synthèse d\'une espèce chimique : ' + especes.length + ' espèces classées, montage à reflux mesuré (pièces, sens de l\'eau, course des vapeurs), 2 enchaînements d\'étapes, rejeu vérifié.');
