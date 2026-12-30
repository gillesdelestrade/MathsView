/*
 * La leçon « Stabilité et ions monoatomiques » (2nde, physique-chimie),
 * montée avec le VRAI JSXGraph (renderer « no »).
 *
 * Tout ce que la figure montre est relu et REFAIT à côté, avec une table des
 * ions écrite ici (symbole → Z, colonne, charge de l'ion, nom de l'ion),
 * alors que la leçon calcule tout à partir de Z.
 *   Volet 1 — He, Ne, Ar dans cet ordre, un par étape ; chaque formule
 *   électronique est relue, sa couche de valence (la partie en couleur) est
 *   recomptée : 2 électrons = duet, 8 = octet ; la règle n'arrive qu'après.
 *   Volet 2 — pour chaque atome : formule et électrons de valence refaits ;
 *   l'axe va d'un gaz noble au suivant, gradué de 1 en 1, l'atome est posé
 *   sur son nombre d'électrons ; « perdre k » et « gagner m » sont les deux
 *   distances, k + m = l'écart entre les deux gaz nobles ; le chemin retenu
 *   est le plus court, l'autre pâlit ; l'ion a la charge de la table, la
 *   formule électronique du gaz noble visé, et Z − q électrons ; rien n'est
 *   annoncé avant son étape.
 *   Volet 3 — chaque case sous l'en-tête de sa colonne ; la charge écrite
 *   au-dessus d'une colonne est celle de la table ; cations coloriés d'une
 *   couleur, anions d'une autre, colonnes 14 et 18 à part et sans charge.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/stabilite-ions.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function exp(h) { return String(h).replace(/<sup>/g, '^').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function coul(o, cle) { return String(o.visProp[cle]).toLowerCase(); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o) + (o.elType === 'point' && vu(o) ? '@' + o.X().toFixed(2) : '') + (o.mvRole === 'case' ? coul(o, 'fillcolor') : '') + (/^fleche/.test(o.mvRole) ? coul(o, 'strokecolor') : ''); }).join(','),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
function config(n) { var r = n, o = []; [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]].forEach(function (c) { var k = Math.min(r, c[1]); r -= k; if (k) o.push(c[0] + '^' + k); }); return o.join(' '); }
// la partie en couleur d'une formule (la couche de valence) : ses sous-couches, recomptées
function enCouleur(html) {
  var out = [], re = /<span style="color:[^"]+">(\d)([sp])<sup>(\d)<\/sup><\/span>/g, m;
  while ((m = re.exec(html))) out.push({ n: +m[1], nb: +m[3] });
  return out;
}

// symbole → [Z, colonne, charge de l'ion (0 : pas d'ion), nom de l'ion]
var T = { H: [1, 1, 1], He: [2, 18, 0], Li: [3, 1, 1, 'lithium'], Be: [4, 2, 2], B: [5, 13, 3], C: [6, 14, 0], N: [7, 15, -3, 'nitrure'], O: [8, 16, -2, 'oxyde'], F: [9, 17, -1, 'fluorure'], Ne: [10, 18, 0],
          Na: [11, 1, 1, 'sodium'], Mg: [12, 2, 2, 'magnésium'], Al: [13, 13, 3, 'aluminium'], Si: [14, 14, 0], P: [15, 15, -3], S: [16, 16, -2, 'sulfure'], Cl: [17, 17, -1, 'chlorure'], Ar: [18, 18, 0] };
var SYM = {}; Object.keys(T).forEach(function (k) { SYM[T[k][0]] = k; });
var NOM_NOBLE = { 2: 'à l\'hélium', 10: 'au néon', 18: 'à l\'argon' };
function ecrit(sym, q) { return sym + '^' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−'); }

var volets = H.parClasse('sta-volet'), atomes = H.parClasse('sta-atome');
if (volets.length !== 3 || atomes.length < 6) ko('3 volets et au moins 6 atomes attendus');

/* --- Volet 1 : les gaz nobles --------------------------------------------------------- */
volets[0].onclick();
(function () {
  var nom = '[gaz nobles] ', N = H.steps.length;
  if (N !== 6) { ko(nom + '6 étapes attendues, ' + N + ' trouvées'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var F = vus('noble-formule'), Cn = vus('noble-compte');
    if (F.length !== Math.min(n, 3) || Cn.length !== F.length) ko(nom + 'étape ' + n + ' : ' + F.length + ' gaz nobles affichés');
    F.forEach(function (f, i) {
      var Z = [2, 10, 18][i], t = exp(f.plaintext), val = enCouleur(f.plaintext), nb = val.reduce(function (u, x) { return u + x.nb; }, 0);
      if (f.mvZ !== Z || t !== SYM[Z] + ' : ' + config(Z)) ko(nom + 'formule du gaz noble n° ' + (i + 1) + ' : ' + t);
      var nMax = Math.max.apply(null, config(Z).split(' ').map(function (x) { return +x.charAt(0); }));
      if (!val.length || val.some(function (x) { return x.n !== nMax; }) || nb !== (Z === 2 ? 2 : 8)) ko(nom + SYM[Z] + ' : la couche de valence mise en couleur compte ' + nb + ' électrons');
      var c = Cn.filter(function (x) { return x.mvZ === Z; })[0], ct = c && strip(c.plaintext);
      if (ct !== nb + ' électrons de valence : ' + (nb === 2 ? 'duet' : 'octet')) ko(nom + SYM[Z] + ' : ' + ct);
    });
    if ((lu('regle') !== null) !== (n >= 4) || (lu('regle2') !== null) !== (n >= 4) || (lu('moyens') !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    if (n < 4 && /gaz noble le plus proche/.test(strip(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau énonce la règle trop tôt');
    if (vus('case').length || vus('marque').length || vus('graduation').length) ko(nom + 'un élément d\'un autre volet est visible');
  }
  if (!/gaz noble le plus proche/.test(lu('regle2')) || !/ion/.test(lu('moyens')) || !/molécule/.test(lu('moyens'))) ko(nom + 'la règle ou ses deux moyens manquent');
  rejeu(nom, 2); rejeu(nom, N);
})();

/* --- Volet 2 : prévoir l'ion d'un atome ---------------------------------------------- */
volets[1].onclick();
var n2 = 0, sensVus = {}, duet = false;
atomes.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[' + lab + '] ', m = /^([A-Z][a-z]?) \(Z = (\d+)\)$/.exec(lab), N = H.steps.length;
  if (!m || !T[m[1]] || T[m[1]][0] !== +m[2] || !T[m[1]][2] || !T[m[1]][3]) { ko(nom + 'pastille illisible, ou atome sans ion nommé dans la table'); return; }
  var sym = m[1], Z = +m[2], q = T[sym][2], avant = [2, 10].filter(function (z) { return z < Z; }).pop(), apres = [2, 10, 18].filter(function (z) { return z > Z; })[0];
  var perdre = Z - avant, gagner = apres - Z, vers = q > 0 ? avant : apres, f = config(Z);
  var valence = f.split(' ').filter(function (x) { return x.charAt(0) === f.charAt(f.length - 4); }).reduce(function (u, x) { return u + +x.split('^')[1]; }, 0);
  if ((q > 0 ? perdre : gagner) !== Math.abs(q) || (q > 0) !== (perdre < gagner) || perdre === gagner) ko(nom + 'la table du contrôle ne suit pas le chemin le plus court');
  n2++; sensVus[q > 0] = 1; if (vers === 2) duet = true;
  if (N !== 5) { ko(nom + '5 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var A = lu('atome'), Ch = lu('choix'), I = lu('ion'), axe = n >= 2;
    if ((A !== null) !== (n >= 1) || (Ch !== null) !== (n >= 3) || (I !== null) !== (n >= 4) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    if (A !== null && A !== sym + ' (Z = ' + Z + ') : ' + f + ' — ' + s(valence, 'électron') + ' de valence') ko(nom + 'atome : ' + A);
    if (A !== null) { var val = enCouleur(role('atome')[0].plaintext); if (val.reduce(function (u, x) { return u + x.nb; }, 0) !== valence) ko(nom + 'la couche de valence mise en couleur ne compte pas ' + valence + ' électrons'); }
    var G = vus('graduation'), Gn = vus('graduation-nombre').map(function (t) { return +strip(t.plaintext); });
    if (G.length !== (axe ? apres - avant + 1 : 0) || Gn.length !== G.length) { ko(nom + 'étape ' + n + ' : ' + G.length + ' graduations'); continue; }
    if (vus('marque').length !== (axe ? 1 : 0) || vus('noble-avant').length !== (axe ? 1 : 0) || vus('fleche-perdre').length !== (axe ? 1 : 0) || vus('fleche-gagner').length !== (axe ? 1 : 0)) ko(nom + 'étape ' + n + ' : l\'axe est incomplet ou arrive trop tôt');
    // avant le résultat, ni la charge ni le nom de l'ion ne sont écrits
    if (n < 4 && new RegExp(ecrit(sym, q).replace(/[\^+]/g, '\\$&') + '|Ion ').test([lu('titre'), lu('legende'), A, Ch, exp(H.panneau())].join(' '))) ko(nom + 'étape ' + n + ' : l\'ion est dévoilé trop tôt');
    if (!axe) continue;
    if (Gn.join() !== G.map(function (x, i) { return avant + i; }).join()) ko(nom + 'graduations : ' + Gn.join(' '));
    var xs = G.map(function (p) { return p.X(); }), pas = xs[1] - xs[0];
    if (xs.some(function (x, i) { return i && Math.abs(x - xs[i - 1] - pas) > 0.01; }) || pas <= 0) ko(nom + 'les graduations ne sont pas régulières');
    var mq = vus('marque')[0], lm = vus('marque-symbole')[0];
    if (Math.abs(mq.X() - xs[Z - avant]) > 0.01) ko(nom + 'l\'atome n\'est pas posé sur ' + Z + ' électrons');
    if (!lm || strip(lm.plaintext) !== sym || Math.abs(lm.X() - mq.X()) > 0.01) ko(nom + 'le symbole n\'est pas au-dessus de la marque');
    if (lu('noble-avant') !== SYM[avant] + ' : ' + config(avant) || lu('noble-apres') !== SYM[apres] + ' : ' + config(apres)) ko(nom + 'gaz nobles voisins : ' + lu('noble-avant') + ' / ' + lu('noble-apres'));
    if (lu('perdre') !== 'perdre ' + s(perdre, 'électron') || lu('gagner') !== 'gagner ' + s(gagner, 'électron')) ko(nom + 'distances : ' + lu('perdre') + ' / ' + lu('gagner'));
    if (perdre + gagner !== apres - avant) ko(nom + 'les deux distances ne font pas l\'écart entre les gaz nobles');
    // les flèches partent de l'atome et vont jusqu'au gaz noble, dans le bon sens
    var fp = vus('fleche-perdre')[0], fg = vus('fleche-gagner')[0];
    if (!(fp.point2.X() < fp.point1.X() && fp.point1.X() <= mq.X() && Math.abs(fp.point2.X() - xs[0]) < 8)) ko(nom + 'la flèche « perdre » ne va pas vers ' + SYM[avant]);
    if (!(fg.point2.X() > fg.point1.X() && fg.point1.X() >= mq.X() && Math.abs(fg.point2.X() - xs[xs.length - 1]) < 8)) ko(nom + 'la flèche « gagner » ne va pas vers ' + SYM[apres]);
    var retenue = q > 0 ? fp : fg, autre = q > 0 ? fg : fp;
    if (n >= 3) {
      if (!(retenue.visProp.strokewidth > autre.visProp.strokewidth) || coul(autre, 'strokecolor') === coul(retenue, 'strokecolor')) ko(nom + 'étape ' + n + ' : le chemin retenu n\'est pas mis en avant');
      if (coul(role(q > 0 ? 'gagner' : 'perdre')[0], 'color') !== coul(autre, 'strokecolor')) ko(nom + 'le libellé du chemin écarté ne pâlit pas');
      if (Ch !== 'Le plus court : ' + (q > 0 ? 'perdre ' : 'gagner ') + s(Math.abs(q), 'électron') + ', pour ressembler ' + NOM_NOBLE[vers] + '.') ko(nom + 'choix : ' + Ch);
    } else if (fp.visProp.strokewidth !== fg.visProp.strokewidth) ko(nom + 'étape ' + n + ' : un chemin est mis en avant trop tôt');
    if (I !== null) {
      if (I !== 'Ion ' + T[sym][3] + ' ' + ecrit(sym, q) + ' : ' + config(vers) + ' (' + (vers === 2 ? 'duet' : 'octet') + ')') ko(nom + 'ion : ' + I);
      if (config(Z - q) !== config(vers)) ko(nom + 'l\'ion n\'a pas la configuration du gaz noble');
    }
    if (n === N) {
      if (lu('ligne1') !== Z + ' protons et ' + s(Z - q, 'électron') + ' : charge ' + (q > 0 ? '+' : '−') + Math.abs(q) + '.') ko(nom + 'bilan : ' + lu('ligne1'));
      var pn = exp(H.panneau());
      if (pn.indexOf((q > 0 ? 'perd ' : 'gagne ') + s(Math.abs(q), 'électron') + ' : ion ' + T[sym][3] + ' ' + ecrit(sym, q)) < 0) ko(nom + 'le panneau ne reprend pas le résultat');
    }
  }
  rejeu(nom, 3); rejeu(nom, N);
});
if (!sensVus[true] || !sensVus[false]) ko('volet 2 : des cations et des anions doivent être proposés');
if (!duet) ko('volet 2 : un atome qui vise le duet de l\'hélium doit être proposé');

/* --- Volet 3 : la charge selon la colonne --------------------------------------------- */
volets[2].onclick();
(function () {
  var nom = '[colonnes] ', N = H.steps.length;
  if (N !== 4) { ko(nom + '4 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var ent = {}; vus('entete').forEach(function (t) { ent[+strip(t.plaintext)] = t.X(); });
    var Cs = vus('case');
    if (Cs.length !== 18 || vus('symbole').length !== 18 || Object.keys(ent).join() !== '1,2,13,14,15,16,17,18') { ko(nom + 'le tableau doit montrer 18 cases et 8 colonnes'); continue; }
    Cs.forEach(function (c) { var k = SYM[c.mvZ]; if (Math.abs(ent[T[k][1]] - c.mvX) > 0.5) ko(nom + k + ' n\'est pas sous l\'en-tête de la colonne ' + T[k][1]); });
    // les charges écrites, par colonne
    var ecrites = {}; vus('charge-colonne').forEach(function (t) { var x = strip(t.plaintext), mm = /^(\d)([+−])$/.exec(x); if (!mm || Math.abs(t.X() - ent[t.mvCol]) > 0.5) { ko(nom + 'charge illisible ou mal placée : ' + x); return; } ecrites[t.mvCol] = +mm[1] * (mm[2] === '+' ? 1 : -1); });
    var attendues = {}; Object.keys(T).forEach(function (k) { var t = T[k]; if (t[2] && ((t[2] > 0 && n >= 1) || (t[2] < 0 && n >= 2))) attendues[t[1]] = t[2]; });
    if (JSON.stringify(ecrites) !== JSON.stringify(attendues)) ko(nom + 'étape ' + n + ' : charges ' + JSON.stringify(ecrites) + ' au lieu de ' + JSON.stringify(attendues));
    // les teintes : une par sorte (cations, anions, à part), et rien avant l'étape
    var teinte = {}; Cs.forEach(function (c) { var k = SYM[c.mvZ], sorte = T[k][2] > 0 ? 'cat' : T[k][2] < 0 ? 'an' : 'sans'; (teinte[sorte] = teinte[sorte] || {})[coul(c, 'fillcolor')] = 1; });
    ['cat', 'an', 'sans'].forEach(function (k, i) {
      var cs = Object.keys(teinte[k]);
      if (cs.length !== 1 || (cs[0] !== '#ffffff') !== (n >= i + 1)) ko(nom + 'étape ' + n + ' : coloriage des cases « ' + k + ' »');
    });
    if (n >= 3 && Object.keys(teinte.cat)[0] === Object.keys(teinte.an)[0]) ko(nom + 'cations et anions ont la même couleur');
    if ((lu('cations') !== null) !== (n >= 1) || (lu('anions') !== null) !== (n >= 2) || (lu('sans') !== null) !== (n >= 3) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
  }
  var lc = lu('cations'), la = lu('anions');
  [['Na', lc], ['Mg', lc], ['Al', lc], ['P', la], ['S', la], ['Cl', la]].forEach(function (x) { if (lc === null || la === null || x[1].indexOf(ecrit(x[0], T[x[0]][2])) < 0) ko(nom + 'exemple manquant ou faux : ' + ecrit(x[0], T[x[0]][2])); });
  if (!/perd 1, 2 ou 3 électrons/.test(lc) || !/gagne 3, 2 ou 1 électrons/.test(la) || !/Colonne 18/.test(lu('sans')) || !/Colonne 14/.test(lu('sans'))) ko(nom + 'les lignes d\'explication sont incomplètes');
  rejeu(nom, 2); rejeu(nom, N);
})();

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('Stabilité et ions monoatomiques : 3 gaz nobles recomptés (duet, octet), ' + n2 + ' ions prévus (axe, distances, chemin le plus court, charge), charges des 8 colonnes vérifiées, rejeu vérifié.');
