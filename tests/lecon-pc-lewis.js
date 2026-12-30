/*
 * La leçon « Molécules et schéma de Lewis » (2nde, physique-chimie), montée
 * avec le VRAI JSXGraph (renderer « no »).
 *
 * Les schémas sont relus SUR LE DESSIN : chaque trait est rattaché aux atomes
 * dont il est proche (un trait entre deux atomes est un doublet liant, un
 * trait à côté d'un seul atome, perpendiculaire à son rayon, un doublet non
 * liant), puis tout est recompté avec une table des électrons de valence
 * écrite ici.
 *   Volet 1 — deux atomes H ; avant la mise en commun chaque électron est
 *   dans son seul atome, après, les deux électrons sont dans les deux
 *   cercles à la fois ; le trait n'arrive qu'ensuite.
 *   Volet 2 — pour chaque atome : liaisons = électrons manquants pour le duet
 *   ou l'octet, doublets non liants = le reste, groupé par deux ; les traits
 *   dessinés autour du symbole sont comptés (liaisons radiales, doublets en
 *   travers), dans des directions distinctes ; rien avant son étape.
 *   Volet 3 — pour chaque molécule : chaque H est entouré de 2 électrons,
 *   chaque autre atome de 8 ; chaque atome a le nombre de liaisons et de
 *   doublets non liants que sa valence impose ; 2 × (nombre de traits) = somme
 *   des électrons de valence ; la formule brute du titre est celle des atomes
 *   dessinés ; les comptes affichés sont ceux du dessin.
 *   Volet 4 — le niveau « atomes séparés » est au-dessus du niveau
 *   « molécule », la flèche monte ; le nombre de liaisons annoncé est celui
 *   du dessin, elles sont toutes du type annoncé ; E = n × E(liaison) refait.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/lewis.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function exp(h) { return String(h).replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function coul(o) { return String(o.visProp.strokecolor).toLowerCase(); }
function seg(o) { return { x1: o.point1.X(), y1: o.point1.Y(), x2: o.point2.X(), y2: o.point2.Y() }; }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) {
    return o.mvRole + ':' + vu(o) + (vu(o) && o.elType === 'segment' ? '@' + [o.point1.X(), o.point1.Y(), o.point2.X(), o.point2.Y()].map(function (v) { return v.toFixed(1); }).join(',') + coul(o) : '') + (vu(o) && o.elType === 'point' ? '@' + o.X().toFixed(1) : '');
  }).join(','), H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
function dist(x1, y1, x2, y2) { return Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2)); }

// symbole → [Z, électrons de valence]
var T = { H: [1, 1], C: [6, 4], N: [7, 5], O: [8, 6], F: [9, 7], Cl: [17, 7] };
function config(n) { var r = n, o = []; [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]].forEach(function (c) { var k = Math.min(r, c[1]); r -= k; if (k) o.push(c[0] + '^' + k); }); return o.join(' '); }
function plein(sym) { return sym === 'H' ? 2 : 8; }
function nLiaisons(sym) { return plein(sym) - T[sym][1]; }
function nDnl(sym) { return (T[sym][1] - nLiaisons(sym)) / 2; }
function dl(n) { return n + ' doublet' + (n > 1 ? 's' : '') + ' liant' + (n > 1 ? 's' : ''); }
function dnl(n) { return n + ' doublet' + (n > 1 ? 's' : '') + ' non liant' + (n > 1 ? 's' : ''); }
function lc(n) { return n + ' liaison' + (n > 1 ? 's' : '') + ' covalente' + (n > 1 ? 's' : ''); }

var volets = H.parClasse('lew-volet'), cAtomes = H.parClasse('lew-atome'), cSchemas = H.parClasse('lew-schema'), cEnergies = H.parClasse('lew-energie');
if (volets.length !== 4 || cAtomes.length < 5 || cSchemas.length < 6 || cEnergies.length < 4) ko('4 volets, au moins 5 atomes, 6 schémas et 4 calculs d\'énergie attendus');

/* --- Volet 1 : la liaison covalente ---------------------------------------------------- */
volets[0].onclick();
(function () {
  var nom = '[liaison] ', N = H.steps.length;
  if (N !== 6) { ko(nom + '6 étapes attendues, ' + N + ' trouvées'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var A = vus('h-atome'), E = vus('h-electron');
    if (A.length !== (n >= 1 ? 2 : 0) || E.length !== A.length) { ko(nom + 'étape ' + n + ' : ' + A.length + ' atomes et ' + E.length + ' électrons'); continue; }
    if (n >= 1) {
      var dans = E.map(function (e) { return A.filter(function (a) { return dist(e.X(), e.Y(), a.center.X(), a.center.Y()) < a.Radius(); }).length; });
      if (n === 1 && (dans[0] !== 1 || dans[1] !== 1)) ko(nom + 'avant la mise en commun, chaque électron est dans un seul atome');
      if (n >= 2 && (dans[0] !== 2 || dans[1] !== 2)) ko(nom + 'étape ' + n + ' : les deux électrons doivent être dans les deux atomes à la fois');
      if (Math.abs(E[0].X() - E[1].X()) < 6) ko(nom + 'étape ' + n + ' : les deux électrons sont confondus');
    }
    if (vus('h-trait').length !== (n >= 3 ? 1 : 0) || (lu('duet') !== null) !== (n >= 4) || (lu('multiple') !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('mol-atome').length || vus('v2-symbole').length || vus('niveau-haut').length) ko(nom + 'un élément d\'un autre volet est visible');
  }
  if (!/2 électrons/.test(lu('duet')) || !/duet/.test(lu('duet')) || !/simple/.test(lu('multiple')) || !/double/.test(lu('multiple')) || !/triple/.test(lu('multiple'))) ko(nom + 'les textes sont incomplets');
  rejeu(nom, 2); rejeu(nom, N);
})();

/* --- Volet 2 : liaisons et doublets d'un atome ------------------------------------------ */
volets[1].onclick();
var vusAtomes = {};
cAtomes.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[' + lab + '] ', m = /^([A-Z][a-z]?) \(Z = (\d+)\)$/.exec(lab), N = H.steps.length;
  if (!m || !T[m[1]] || T[m[1]][0] !== +m[2]) { ko(nom + 'pastille illisible'); return; }
  var sym = m[1], v = T[sym][1], L = nLiaisons(sym), D = nDnl(sym), p = plein(sym);
  if (2 * L + 2 * D !== p || L + 2 * D !== v) ko(nom + 'la table du contrôle est incohérente');
  vusAtomes[sym] = 1;
  if (N !== 5) { ko(nom + '5 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var S = vus('v2-symbole')[0], Li = vus('v2-liaison').map(seg), Dn = vus('v2-dnl').map(seg);
    if (!S || exp(S.plaintext) !== sym) { ko(nom + 'le symbole n\'est pas affiché'); continue; }
    if (Li.length !== (n >= 4 ? L : 0) || Dn.length !== (n >= 4 ? D : 0)) ko(nom + 'étape ' + n + ' : ' + Li.length + ' liaisons et ' + Dn.length + ' doublets dessinés (attendu ' + L + ' et ' + D + ' à partir de l\'étape 4)');
    // chaque trait part dans sa direction ; une liaison est radiale, un doublet non liant en travers
    var dirs = [];
    Li.concat(Dn).forEach(function (t, i) {
      var mx = (t.x1 + t.x2) / 2 - S.X(), my = (t.y1 + t.y2) / 2 - S.Y(), dx = t.x2 - t.x1, dy = t.y2 - t.y1, r = Math.sqrt(mx * mx + my * my), lg = Math.sqrt(dx * dx + dy * dy);
      var cos = Math.abs(mx * dx + my * dy) / (r * lg), liaison = i < Li.length;
      if (liaison ? cos < 0.99 : cos > 0.01) ko(nom + (liaison ? 'une liaison n\'est pas radiale' : 'un doublet non liant n\'est pas en travers'));
      if (r < 20 || r > 80) ko(nom + 'un trait est trop près ou trop loin du symbole');
      dirs.push(Math.round(Math.atan2(my, mx) * 180 / Math.PI));
    });
    if (dirs.some(function (d, i) { return dirs.some(function (e, j) { return j > i && Math.abs(((d - e) % 360 + 540) % 360 - 180) < 60; }); })) ko(nom + 'deux traits partent dans la même direction');
    var F = lu('a2-formule'), Mq = lu('a2-manque'), R = lu('a2-reste');
    if ((F !== null) !== (n >= 1) || (Mq !== null) !== (n >= 2) || (R !== null) !== (n >= 3) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    if (F !== null && F !== sym + ' (Z = ' + T[sym][0] + ') : ' + config(T[sym][0]) + ' — ' + s(v, 'électron') + ' de valence') ko(nom + 'formule : ' + F);
    if (Mq !== null && Mq !== 'Il manque ' + p + ' − ' + v + ' = ' + s(L, 'électron') + ' pour ' + (p === 2 ? 'le duet' : 'l\'octet') + ' → ' + lc(L)) ko(nom + 'manque : ' + Mq);
    if (R !== null && R !== 'Il reste ' + v + ' − ' + L + ' = ' + s(v - L, 'électron') + ' → ' + (D ? dnl(D) : 'aucun doublet non liant')) ko(nom + 'reste : ' + R);
    if (n < 2 && /liaison/.test(exp(H.panneau()).split('Le résultat')[1] || '')) ko(nom + 'étape ' + n + ' : le panneau donne le résultat trop tôt');
  }
  if (lu('ligne1') !== sym + ' : ' + lc(L) + (D ? ', ' + dnl(D) : ', pas de doublet non liant') + '.') ko(nom + 'bilan : ' + lu('ligne1'));
  rejeu(nom, 4); rejeu(nom, N);
});
['H', 'C', 'N', 'O', 'Cl'].forEach(function (k) { if (!vusAtomes[k]) ko('volet 2 : l\'atome ' + k + ' doit être proposé'); });

/* --- La molécule dessinée, relue sur le dessin ------------------------------------------- */
// renvoie { atomes: [{ sym, x, y, liants, nl }], paires: { 'i-j': ordre }, liants, nl }
function moleculeLue(nom) {
  var At = vus('mol-atome').map(function (t) { return { sym: exp(t.plaintext), x: t.X(), y: t.Y(), liants: 0, nl: 0 }; }), paires = {}, okAll = true;
  At.forEach(function (a, i) { if (!T[a.sym]) { ko(nom + 'atome inconnu : ' + a.sym); okAll = false; } At.forEach(function (b2, j) { if (j > i && dist(a.x, a.y, b2.x, b2.y) < 40) ko(nom + 'deux atomes se chevauchent'); }); });
  function proche(x, y) { var best = -1, d = 1e9; At.forEach(function (a, i) { var dd = dist(x, y, a.x, a.y); if (dd < d) { d = dd; best = i; } }); return d < 30 ? best : -1; }
  var L = vus('mol-liaison').map(seg), D = vus('mol-dnl').map(seg);
  L.forEach(function (t) {
    var i = proche(t.x1, t.y1), j = proche(t.x2, t.y2);
    if (i < 0 || j < 0 || i === j) { ko(nom + 'un trait de liaison ne relie pas deux atomes'); okAll = false; return; }
    var cle = Math.min(i, j) + '-' + Math.max(i, j); paires[cle] = (paires[cle] || 0) + 1; At[i].liants++; At[j].liants++;
  });
  // les traits d'une liaison multiple sont distincts
  L.forEach(function (t, a) { L.forEach(function (u, b2) { if (b2 > a && dist(t.x1, t.y1, u.x1, u.y1) < 3 && dist(t.x2, t.y2, u.x2, u.y2) < 3) ko(nom + 'deux traits de liaison sont confondus'); }); });
  D.forEach(function (t) {
    var mx = (t.x1 + t.x2) / 2, my = (t.y1 + t.y2) / 2, i = proche(mx, my), autres = At.filter(function (a) { return dist(mx, my, a.x, a.y) < 30; }).length;
    if (i < 0 || autres !== 1) { ko(nom + 'un doublet non liant n\'est pas à côté d\'un seul atome'); okAll = false; return; }
    var rx = mx - At[i].x, ry = my - At[i].y, dx = t.x2 - t.x1, dy = t.y2 - t.y1;
    if (Math.abs(rx * dx + ry * dy) > 0.02 * Math.sqrt((rx * rx + ry * ry) * (dx * dx + dy * dy))) ko(nom + 'un doublet non liant n\'est pas en travers');
    // il ne croise aucune liaison
    L.forEach(function (l) { if (dist(mx, my, (l.x1 + l.x2) / 2, (l.y1 + l.y2) / 2) < 14 || dist(mx, my, l.x1, l.y1) < 8 || dist(mx, my, l.x2, l.y2) < 8) ko(nom + 'un doublet non liant est posé sur une liaison'); });
    At[i].nl++;
  });
  D.forEach(function (t, a) { D.forEach(function (u, b2) { if (b2 > a && dist((t.x1 + t.x2) / 2, (t.y1 + t.y2) / 2, (u.x1 + u.x2) / 2, (u.y1 + u.y2) / 2) < 10) ko(nom + 'deux doublets non liants sont confondus'); }); });
  return okAll ? { atomes: At, paires: paires, liants: L.length, nl: D.length } : null;
}
function brute(t) { var out = {}, re = /([A-Z][a-z]?)(?:_(\d))?/g, m; while ((m = re.exec(t))) out[m[1]] = (out[m[1]] || 0) + (m[2] ? +m[2] : 1); return out; }
function verifier(M, nom) {
  var total = 0, nb = {};
  M.atomes.forEach(function (a) {
    var e = 2 * a.liants + 2 * a.nl; total += T[a.sym][1]; nb[a.sym] = (nb[a.sym] || 0) + 1;
    if (e !== plein(a.sym)) ko(nom + 'un atome ' + a.sym + ' est entouré de ' + e + ' électrons');
    if (a.liants !== nLiaisons(a.sym) || a.nl !== nDnl(a.sym)) ko(nom + 'un atome ' + a.sym + ' porte ' + a.liants + ' liaisons et ' + a.nl + ' doublets non liants');
  });
  if (2 * (M.liants + M.nl) !== total) ko(nom + 'le schéma montre ' + 2 * (M.liants + M.nl) + ' électrons pour ' + total + ' électrons de valence');
  return { total: total, nb: nb };
}

/* --- Volet 3 : lire un schéma de Lewis ---------------------------------------------------- */
volets[2].onclick();
var ordres = {}, n3 = 0;
cSchemas.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[' + lab + '] ', N = H.steps.length;
  if (N !== 6) { ko(nom + '6 étapes attendues'); return; }
  H.jouer(0); if (vus('mol-atome').length || vus('mol-liaison').length || vus('mol-dnl').length) ko(nom + 'la molécule est dessinée avant la première étape');
  for (var n = 1; n <= N; n++) {
    H.jouer(n);
    var M = moleculeLue(nom + 'étape ' + n + ' : '); if (!M) continue;
    var V = verifier(M, nom), titre = lu('titre'), fb = brute(titre.split(' ').pop());
    if (JSON.stringify(Object.keys(fb).sort().map(function (k) { return k + fb[k]; })) !== JSON.stringify(Object.keys(V.nb).sort().map(function (k) { return k + V.nb[k]; }))) ko(nom + 'la formule du titre (' + titre.split(' ').pop() + ') n\'est pas celle du dessin');
    Object.keys(M.paires).forEach(function (k) { ordres[M.paires[k]] = 1; if (M.paires[k] > 3) ko(nom + 'liaison d\'ordre ' + M.paires[k]); });
    var cL = vus('mol-liaison').map(coul), cD = vus('mol-dnl').map(coul);
    if (cL.some(function (c) { return c !== cL[0]; }) || cD.some(function (c) { return c !== cD[0]; })) ko(nom + 'les traits d\'une même sorte n\'ont pas tous la même couleur');
    if (n >= 3 && cD.length && cD[0] === cL[0]) ko(nom + 'étape ' + n + ' : liaisons et doublets non liants ont la même couleur');
    if (n === 1 && cD.length && cD[0] !== cL[0]) ko(nom + 'étape 1 : les traits sont déjà coloriés');
    var a = lu('s3-liants'), b = lu('s3-nl'), c = lu('s3-verif'), d = lu('s3-total');
    if ((a !== null) !== (n >= 2) || (b !== null) !== (n >= 3) || (c !== null) !== (n >= 4) || (d !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    if (a !== null && a.indexOf(dl(M.liants) + ' (') !== 0) ko(nom + 'doublets liants : ' + a + ' pour ' + M.liants + ' traits');
    if (b !== null && b !== (M.nl ? dnl(M.nl) : 'aucun doublet non liant')) ko(nom + 'doublets non liants : ' + b + ' pour ' + M.nl + ' traits');
    if (c !== null) {
      var dits = {}; c.split(' · ').forEach(function (x) { var mm = /^([A-Z][a-z]?) : (\d) électrons \((duet|octet)\)$/.exec(x); if (!mm || +mm[2] !== plein(mm[1]) || (mm[3] === 'duet') !== (mm[1] === 'H')) ko(nom + 'vérification : ' + x); else dits[mm[1]] = 1; });
      if (Object.keys(dits).sort().join() !== Object.keys(V.nb).sort().join()) ko(nom + 'la vérification n\'examine pas tous les atomes');
    }
    if (d !== null) {
      var md = /^Électrons de valence : (.+) = (\d+) = 2 × (\d+) doublets$/.exec(d);
      var somme = md && md[1].split(' + ').reduce(function (u, x) { var f = x.split(' × '); return u + (f.length === 2 ? +f[0] * +f[1] : +f[0]); }, 0);
      if (!md || somme !== V.total || +md[2] !== V.total || +md[3] !== M.liants + M.nl) ko(nom + 'total : ' + d);
    }
    if (n === N && lu('ligne1') !== titre.split(' ').pop() + ' : ' + dl(M.liants) + (M.nl ? ', ' + dnl(M.nl) : '') + ', ' + V.total + ' électrons de valence.') ko(nom + 'bilan : ' + lu('ligne1'));
    if (n < 3 && /doublets? liants?, /.test(exp(H.panneau()).split('Le compte')[1] || '')) ko(nom + 'étape ' + n + ' : le panneau donne le compte trop tôt');
  }
  n3++;
  rejeu(nom, 3); rejeu(nom, N);
});
[1, 2, 3].forEach(function (o) { if (!ordres[o]) ko('volet 3 : aucune liaison ' + ['simple', 'double', 'triple'][o - 1]); });

/* --- Volet 4 : l'énergie de liaison -------------------------------------------------------- */
volets[3].onclick();
function sciLu(t) { var m = /^(\d),(\d\d) × 10\^−(\d+)$/.exec(t); return m ? +(m[1] + '.' + m[2]) * Math.pow(10, -m[3]) : NaN; }
var n4 = 0, methane = false;
cEnergies.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[énergie ' + lab + '] ', N = H.steps.length;
  if (N !== 4) { ko(nom + '4 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var haut = vus('niveau-haut')[0], bas = vus('niveau-bas')[0], fl = vus('fleche-energie')[0];
    if (!!haut !== (n >= 1) || !!bas !== (n >= 1) || !!fl !== (n >= 1) || vus('mol-atome').length === 0 !== (n < 1)) { ko(nom + 'étape ' + n + ' : le diagramme ou la molécule arrive trop tôt ou trop tard'); continue; }
    var cpt = lu('e4-compte'), cal = lu('e4-calcul');
    if ((cpt !== null) !== (n >= 2) || (cal !== null) !== (n >= 3) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    if (n < 1) continue;
    if (!(haut.point1.Y() > bas.point1.Y() + 60)) ko(nom + 'le niveau des atomes séparés doit être au-dessus de celui de la molécule');
    var lh = role('label-haut')[0], lb = role('label-bas')[0];
    if (!/atomes séparés/.test(exp(lh.plaintext)) || Math.abs(lh.Y() - haut.point1.Y()) > 30 || !/^molécule /.test(exp(lb.plaintext)) || Math.abs(lb.Y() - bas.point1.Y()) > 30) ko(nom + 'les niveaux sont mal nommés');
    if (!(fl.point2.Y() > fl.point1.Y()) || Math.abs(fl.point1.Y() - bas.point1.Y()) > 10 || Math.abs(fl.point2.Y() - haut.point1.Y()) > 10) ko(nom + 'la flèche doit monter de la molécule aux atomes séparés');
    var M = moleculeLue(nom + 'étape ' + n + ' : '); if (!M) continue;
    verifier(M, nom);
    // la molécule ne déborde pas sur le diagramme
    if (M.atomes.some(function (a) { return a.x > haut.point1.X() - 60; })) ko(nom + 'la molécule chevauche le diagramme');
    if (cpt === null) continue;
    var mc = /^(\d) liaisons? ([A-Z][a-z]?)–([A-Z][a-z]?) à rompre · E_\2–\3 = (\S+ × 10\^−\d+) J$/.exec(cpt);
    if (!mc) { ko(nom + 'compte : ' + cpt); continue; }
    var types = {}; Object.keys(M.paires).forEach(function (k) { var ij = k.split('-'); types[[M.atomes[ij[0]].sym, M.atomes[ij[1]].sym].sort().join('–') + '×' + M.paires[k]] = 1; });
    if (+mc[1] !== M.liants || Object.keys(types).join() !== [mc[2], mc[3]].sort().join('–') + '×1') ko(nom + 'le dessin montre ' + M.liants + ' liaisons ' + Object.keys(types).join() + ', le texte annonce ' + mc[1] + ' ' + mc[2] + '–' + mc[3]);
    if ((+mc[1] > 1) !== /liaisons /.test(cpt)) ko(nom + 'accord de « liaison »');
    var E1 = sciLu(mc[4]); if (!(E1 > 4e-19 && E1 < 9e-19)) ko(nom + 'énergie de liaison invraisemblable : ' + mc[4]);
    if (cal !== null) {
      var fin = /= (\S+ × 10\^−\d+) J$/.exec(cal), E = fin && sciLu(fin[1]);
      if (!fin || Math.abs(E - M.liants * E1) > 0.006e-19 * Math.pow(10, Math.floor(Math.log(M.liants * E1 / 1e-19) / Math.LN10))) ko(nom + 'calcul : ' + cal + ' pour ' + M.liants + ' × ' + mc[4]);
      if (M.liants > 1 && cal.indexOf('E = ' + M.liants + ' × E_' + mc[2] + '–' + mc[3] + ' = ' + M.liants + ' × ' + mc[4] + ' = ') !== 0) ko(nom + 'le calcul n\'est pas posé : ' + cal);
      if (lab === 'CH₄') { methane = true; if (mc[4] !== '6,84 × 10^−19' || fin[1] !== '2,74 × 10^−18') ko(nom + 'l\'exemple du livre donne 4 × 6,84 × 10^−19 = 2,74 × 10^−18 J, pas ' + cal); }
      if (n === N && exp(H.panneau()).indexOf('E = ' + fin[1] + ' J') < 0) ko(nom + 'le panneau ne reprend pas le résultat');
    }
  }
  n4++;
  rejeu(nom, 2); rejeu(nom, N);
});
if (!methane) ko('volet 4 : l\'exemple du méthane doit être proposé');

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('Molécules et schéma de Lewis : mise en commun vérifiée, ' + Object.keys(vusAtomes).length + ' atomes (liaisons et doublets comptés), ' + n3 + ' schémas relus trait par trait (duet, octet, électrons de valence), ' + n4 + ' énergies refaites, rejeu vérifié.');
