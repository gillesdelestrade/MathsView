/*
 * La leçon « L'atome » (2nde, physique-chimie), montée avec le VRAI
 * JSXGraph (renderer « no »).
 *
 * Les 118 cases du tableau périodique sont cliquées une à une, et tout ce que
 * la figure montre est RECOMPTÉ sur le dessin puis confronté à ce qu'elle
 * écrit et à des tables indépendantes de la leçon.
 *   Le tableau — 118 cases dans l'ordre des Z, chacune à une place distincte ;
 *   la période et la colonne sont recalculées à partir des gaz nobles, et le
 *   symbole est relu dans une liste recopiée ici.
 *   Le dessin — autant de boules rouges que Z, de boules grises que A − Z, de
 *   boules bleues que Z ; tous les nucléons sont dans le noyau, tous les
 *   électrons dehors, posés sur les cercles des couches ; le nombre
 *   d'électrons compté SUR chaque cercle redonne la ligne « Couches », dont la
 *   somme vaut Z et dont aucune couche ne dépasse 2n² ; rien ne sort du cadre
 *   ni ne passe sous la fiche d'identité.
 *   La fiche — l'écriture conventionnelle porte A en haut et Z en bas ; les
 *   lignes protons / neutrons / nucléons / électrons sont refaites ; la
 *   configuration (Z ≤ 18) est refaite par remplissage 1s 2s 2p 3s 3p ; les
 *   couches d'une quinzaine d'atomes (gaz nobles, Cr, Cu, Pd, Au, U…) sont
 *   comparées à leurs valeurs connues ; la masse du panneau et la charge du
 *   noyau Q = Z × e sont recalculées.
 *   Les électrons de valence (Z ≤ 18) — les boules orange sont comptées : il y
 *   en a autant que d'électrons sur la couche de plus grand n, elles sont
 *   toutes sur le cercle extérieur, seul cercle orange ; la ligne de la fiche
 *   et le panneau donnent ce nombre et cette couche ; dans la formule, les
 *   sous-couches de valence et les sous-couches non saturées sont marquées,
 *   elles et elles seules ; la phrase des sous-couches saturées est refaite.
 *   Au-delà de Z = 18, rien de tout cela ne s'affiche.
 *   Les isotopes — chaque pastille change A et le nombre de neutrons, jamais
 *   Z ni les électrons.
 *   La construction — rien avant la première étape, puis les protons seuls,
 *   puis les neutrons, puis les électrons, puis l'écriture ; la fin redonne
 *   exactement l'écran de « Tout afficher », et le rejeu est identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/atome.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;

var SYMBOLES = ('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd ' +
  'In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm ' +
  'Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' ');
var NOBLES = [2, 10, 18, 36, 54, 86, 118];
var COUCHES_CONNUES = { 2: [2], 10: [2, 8], 18: [2, 8, 8], 36: [2, 8, 18, 8], 54: [2, 8, 18, 18, 8], 86: [2, 8, 18, 32, 18, 8], 118: [2, 8, 18, 32, 32, 18, 8],
  19: [2, 8, 8, 1], 24: [2, 8, 13, 1], 26: [2, 8, 14, 2], 29: [2, 8, 18, 1], 46: [2, 8, 18, 18], 47: [2, 8, 18, 18, 1], 57: [2, 8, 18, 18, 9, 2],
  64: [2, 8, 18, 25, 9, 2], 79: [2, 8, 18, 32, 18, 1], 92: [2, 8, 18, 32, 21, 9, 2], 103: [2, 8, 18, 32, 32, 8, 3] };
var A_CONNUS = { 1: 1, 2: 4, 6: 12, 8: 16, 11: 23, 17: 35, 26: 56, 29: 63, 47: 107, 79: 197, 82: 208, 92: 238 };
var COLONNES_CONNUES = { 1: 1, 6: 14, 13: 13, 26: 8, 29: 11, 53: 17, 72: 4, 79: 11, 82: 14, 112: 12 };
var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';

function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/[\s ]+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? strip(o.plaintext) : null; }
function brut(r) { var o = role(r)[0]; return o && vu(o) ? String(o.plaintext) : ''; }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o) + (o.elType === 'point' && vu(o) ? '@' + o.X().toFixed(2) + ',' + o.Y().toFixed(2) : ''); }).join(','),
          H.textes().map(function (t) { return t.t; }).join('|')].join('§');
}
// la configuration électronique refaite pour Z ≤ 18
function config(Z) {
  var out = [], reste = Z;
  [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]].forEach(function (c) {
    var n = Math.min(reste, c[1]); reste -= n;
    if (n) out.push(c[0] + String(n).split('').map(function (d) { return SUP.charAt(+d); }).join(''));
  });
  return out.join(' ');
}
function sci(v) {
  var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
  if (Number(m.toFixed(2)) >= 10) { m /= 10; e++; }
  return m.toFixed(2).replace('.', ',') + ' × 10⁻' + String(-e).split('').map(function (d) { return SUP.charAt(+d); }).join('');
}
// le remplissage refait pour Z ≤ 18 : [['1s', 2, 2], …] (nom, électrons, maximum)
function remplissage(Z) {
  var out = [], reste = Z;
  [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]].forEach(function (c) { var n = Math.min(reste, c[1]); reste -= n; if (n) out.push([c[0], n, c[1]]); });
  return out;
}
function couleur(o, cle) { var v = o.visProp[cle]; return String(typeof v === 'function' ? v() : v).toLowerCase(); }
var ORANGE = '#ea580c';
/* Les électrons de valence d'un atome dessiné : `rayons` et `parCouche` viennent du recomptage. */
function relireValence(nom, Z, E, C, rayons, d) {
  var oranges = E.filter(function (p) { return couleur(p, 'fillcolor') === ORANGE; }), cerclesOranges = C.filter(function (c) { return couleur(c, 'strokecolor') === ORANGE; });
  var pan = H.panneau(), brutConfig = brut('config');
  if (Z > 18) {
    if (oranges.length || cerclesOranges.length || lu('valence') !== null || lu('legende-valence') !== null || /de valence|saturée/.test(strip(pan))) ko(nom + 'au-delà de Z = 18, pas d\'électrons de valence ni de sous-couches');
    return;
  }
  var R = remplissage(Z), n = +R[R.length - 1][0].charAt(0), nb = R.filter(function (x) { return +x[0].charAt(0) === n; }).reduce(function (t, x) { return t + x[1]; }, 0);
  function s(k, mot) { return k + ' ' + mot + (k > 1 ? 's' : ''); }
  if (oranges.length !== nb) ko(nom + oranges.length + ' électrons orange pour ' + nb + ' électrons de valence');
  if (oranges.some(function (p) { return Math.abs(d(p) - rayons[rayons.length - 1]) > 0.01; })) ko(nom + 'un électron de valence n\'est pas sur la couche externe');
  if (rayons.length !== n || cerclesOranges.length !== 1 || Math.abs(cerclesOranges[0].Radius() - rayons[n - 1]) > 0.01) ko(nom + 'seul le cercle de la couche externe (n = ' + n + ') doit être orange');
  if (lu('valence') !== s(nb, 'électron') + ' de valence · couche n = ' + n) ko(nom + 'ligne de valence : ' + lu('valence'));
  if (lu('legende-valence') !== 'de valence') ko(nom + 'la légende doit expliquer la couleur orange');
  if (strip(pan).indexOf(s(nb, 'électron') + ' de valence : ceux de la dernière couche occupée, la couche n = ' + n + ' (') < 0) ko(nom + 'le panneau ne donne pas les électrons de valence');
  // la formule de la figure : une étiquette par sous-couche, marquée « valence » et « ouverte » à bon escient
  var re = /<span class="atome-sc( atome-sc-valence)?( atome-sc-ouverte)?"[^>]*>([123][sp])[⁰¹²³⁴⁵⁶⁷⁸⁹]+<\/span>/g, m, k = 0;
  while ((m = re.exec(brutConfig))) {
    var x = R[k++];
    if (!x || m[3] !== x[0]) { ko(nom + 'formule de la figure illisible'); break; }
    if (!!m[1] !== (+x[0].charAt(0) === n)) ko(nom + 'la sous-couche ' + x[0] + ' est mal marquée (valence)');
    if (!!m[2] !== (x[1] < x[2])) ko(nom + 'la sous-couche ' + x[0] + ' est mal marquée (saturée ou non)');
  }
  if (k !== R.length) ko(nom + k + ' sous-couches marquées dans la formule pour ' + R.length);
  // la phrase des sous-couches saturées, refaite
  var sat = /class="atome-saturation">(.*?)<\/li>/.exec(pan), pleines = R.filter(function (x) { return x[1] === x[2]; }).map(function (x) { return x[0]; }), ouverte = R.filter(function (x) { return x[1] < x[2]; })[0];
  var attendu = (pleines.length ? 'Sous-couche' + (pleines.length > 1 ? 's saturées' : ' saturée') + ' : ' + pleines.join(', ') : '') +
    (!ouverte ? ' — toutes les sous-couches occupées sont saturées.'
              : pleines.length ? ' — ' + ouverte[0] + ' ne l\'est pas (' + s(ouverte[1], 'électron') + ' sur ' + ouverte[2] + ').'
                               : 'La sous-couche ' + ouverte[0] + ' n\'est pas saturée (' + s(ouverte[1], 'électron') + ' sur ' + ouverte[2] + ').');
  if (!sat || strip(sat[1]) !== attendu) ko(nom + 'sous-couches saturées : « ' + (sat && strip(sat[1])) + ' » au lieu de « ' + attendu + ' »');
  if (R.filter(function (x) { return x[1] < x[2]; }).length > 1) ko(nom + 'le contrôle lui-même trouve deux sous-couches ouvertes');
}
function periodeDe(Z) { var p = 1; while (Z > NOBLES[p - 1]) p++; return p; }

/* Tout ce que la figure montre d'un atome, recompté. `nom` situe le message. */
function relire(nom, Z, sym) {
  var e = /atome-A"[^>]*>(\d+)<.*atome-Z"[^>]*>(\d+)<.*<span>([A-Za-z]+)<\/span>/.exec(brut('ecriture'));
  if (!e) { ko(nom + 'écriture conventionnelle illisible : ' + brut('ecriture')); return null; }
  var A = +e[1], N = A - Z;
  if (+e[2] !== Z || e[3] !== sym) ko(nom + 'l\'écriture porte Z = ' + e[2] + ' et ' + e[3]);
  if (brut('ecriture').indexOf('atome-A') > brut('ecriture').indexOf('atome-Z')) ko(nom + 'A doit être écrit au-dessus de Z');
  var P = vus('proton'), Nn = vus('neutron'), E = vus('electron'), C = vus('couche');
  if (P.length !== Z) ko(nom + P.length + ' protons dessinés');
  if (Nn.length !== N) ko(nom + Nn.length + ' neutrons dessinés pour A = ' + A);
  if (E.length !== Z) ko(nom + E.length + ' électrons dessinés');
  // le noyau au centre, les électrons autour, sur les cercles
  var cx = C[0].center.X(), cy = C[0].center.Y();
  function d(p) { return Math.sqrt(Math.pow(p.X() - cx, 2) + Math.pow(p.Y() - cy, 2)); }
  var rNoyau = Math.max.apply(null, P.concat(Nn).map(d)), rayons = C.map(function (c) { return c.Radius(); });
  if (rNoyau + 10 > rayons[0]) ko(nom + 'le noyau (rayon ' + rNoyau.toFixed(1) + ') touche la première couche (' + rayons[0].toFixed(1) + ')');
  for (var i = 1; i < rayons.length; i++) if (rayons[i] - rayons[i - 1] < 12) ko(nom + 'deux couches sont trop proches');
  var parCouche = rayons.map(function () { return 0; });
  E.forEach(function (p) {
    var k = -1; rayons.forEach(function (r, j) { if (Math.abs(d(p) - r) < 0.01) k = j; });
    if (k < 0) ko(nom + 'un électron n\'est sur aucune couche'); else parCouche[k]++;
  });
  var vusPts = {};
  P.concat(Nn).concat(E).forEach(function (p) {
    var cle = p.X().toFixed(2) + ';' + p.Y().toFixed(2);
    if (vusPts[cle]) ko(nom + 'deux particules au même endroit'); vusPts[cle] = true;
    if (p.X() < 6 || p.X() > 352 || p.Y() < 62 || p.Y() > 446) ko(nom + 'une particule sort de sa zone : ' + cle);
  });
  // la ligne « Couches » redonne ce qu'on a compté sur les cercles
  var L = (lu('couches') || '').replace('Couches : ', '').split(' · ').map(Number);
  if (L.join() !== parCouche.join()) ko(nom + 'couches écrites ' + L.join('·') + ', électrons comptés sur les cercles ' + parCouche.join('·'));
  if (L.reduce(function (s, x) { return s + x; }, 0) !== Z) ko(nom + 'la somme des couches ne vaut pas Z');
  L.forEach(function (x, n) { if (!(x >= 1) && !(x === 0 && n < L.length - 1)) ko(nom + 'couche vide en bout'); if (x > 2 * (n + 1) * (n + 1)) ko(nom + 'la couche ' + (n + 1) + ' déborde : ' + x); });
  if (COUCHES_CONNUES[Z] && COUCHES_CONNUES[Z].join() !== L.join()) ko(nom + 'couches ' + L.join('·') + ' au lieu de ' + COUCHES_CONNUES[Z].join('·'));
  if (Z <= 18 ? lu('config') !== config(Z) : lu('config') !== null) ko(nom + 'configuration : ' + lu('config'));
  relireValence(nom, Z, E, C, rayons, d);
  // les lignes de la fiche
  function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  if (lu('ligne-p') !== s(Z, 'proton') + ' · Z = ' + Z) ko(nom + 'ligne des protons : ' + lu('ligne-p'));
  if (lu('ligne-n') !== s(N, 'neutron') + ' · A − Z = ' + A + ' − ' + Z) ko(nom + 'ligne des neutrons : ' + lu('ligne-n'));
  if (lu('ligne-a') !== 'A = ' + A + ' · ' + s(A, 'nucléon')) ko(nom + 'ligne des nucléons : ' + lu('ligne-a'));
  if (lu('ligne-e') !== s(Z, 'électron') + ' · autour du noyau') ko(nom + 'ligne des électrons : ' + lu('ligne-e'));
  if ((lu('neutre') || '').indexOf(s(Z, 'électron') + ' pour ' + s(Z, 'proton')) < 0) ko(nom + 'neutralité : ' + lu('neutre'));
  if (lu('commentaire') !== 'Noyau : ' + s(A, 'nucléon') + ' · autour : ' + s(Z, 'électron')) ko(nom + 'phrase du haut : ' + lu('commentaire'));
  var pan = strip(H.panneau());
  if (lu('ligne-q') !== 'charge Q = Z × e = ' + sci(Z * 1.6e-19) + ' C') ko(nom + 'ligne de la charge : ' + lu('ligne-q'));
  if (pan.indexOf('Q = Z × e = ' + Z + ' × 1,60 × 10⁻¹⁹ = ' + sci(Z * 1.6e-19) + ' C') < 0) ko(nom + 'charge du noyau fausse dans le panneau');
  if (pan.indexOf(A + ' × 1,67 × 10⁻²⁷ = ' + sci(A * 1.67e-27) + ' kg') < 0) ko(nom + 'masse du panneau fausse');
  if (pan.indexOf('Numéro atomique Z = ' + Z + ' ') < 0 || pan.indexOf('Nombre de masse A = ' + A + ' ') < 0 || pan.indexOf('A − Z = ' + A + ' − ' + Z + ' = ' + s(N, 'neutron')) < 0)
    ko(nom + 'le panneau ne reprend pas Z, A et A − Z');
  return { A: A, N: N };
}

/* --- Le tableau périodique et les 118 atomes ----------------------------- */
var cases = H.parClasse('atome-case'), places = {}, nAtomes = 0, nIsotopes = 0;
if (cases.length !== 118) ko(cases.length + ' cases dans le tableau au lieu de 118');
if (vus('proton').length !== 6 || lu('nom') !== 'Carbone') ko('la leçon doit s\'ouvrir sur le carbone, déjà dessiné');
cases.forEach(function (bt, i) {
  var Z = i + 1, sym = SYMBOLES[i], nom = ' [' + sym + ', Z = ' + Z + '] ';
  if (+bt.dataset.z !== Z || strip(bt.innerHTML) !== Z + sym) ko(nom + 'case : ' + strip(bt.innerHTML));
  var cle = bt.style.gridRow + '/' + bt.style.gridColumn;
  if (places[cle]) ko(nom + 'même case que ' + places[cle]); places[cle] = sym;
  bt.onclick(); board.update(); nAtomes++;
  if (bt.className.indexOf('active') < 0 || H.parClasse('active').filter(function (x) { return x.className.indexOf('atome-case') >= 0; }).length !== 1) ko(nom + 'la case choisie doit être la seule marquée');
  var r = relire(nom, Z, sym);
  if (!r) return;
  if (Z > 1 && (r.N < Z || r.N > Z * 1.6)) ko(nom + 'nombre de masse invraisemblable : A = ' + r.A);
  if (A_CONNUS[Z] && A_CONNUS[Z] !== r.A) ko(nom + 'A = ' + r.A + ' au lieu de ' + A_CONNUS[Z]);
  // la place : période et colonne recalculées à partir des gaz nobles
  var p = periodeDe(Z), pl = lu('place'), f = (Z >= 57 && Z <= 71) || (Z >= 89 && Z <= 103);
  var col = f ? null : Z - (p > 1 ? NOBLES[p - 2] : 0) <= 2 && Z !== 2 ? Z - (p > 1 ? NOBLES[p - 2] : 0) : 18 - (NOBLES[p - 1] - Z);
  if (pl.indexOf('période ' + p + ' ') !== 0 || (col ? pl.indexOf('colonne ' + col + ' ') < 0 : /colonne/.test(pl))) ko(nom + 'place : ' + pl + ' (attendu période ' + p + ', colonne ' + col + ')');
  if (COLONNES_CONNUES[Z] && COLONNES_CONNUES[Z] !== col) ko(nom + 'le contrôle lui-même se trompe de colonne');
  if (!f && (+bt.style.gridRow !== p || +bt.style.gridColumn !== col)) ko(nom + 'case en ligne ' + bt.style.gridRow + ', colonne ' + bt.style.gridColumn);
  if (f && +bt.style.gridRow <= 8) ko(nom + 'un lanthanide ou un actinide va dans les deux lignes du bas');
  if (NOBLES.indexOf(Z) >= 0 && !/gaz noble/.test(pl)) ko(nom + 'c\'est un gaz noble : ' + pl);
  // les isotopes : Z et les électrons ne bougent pas
  var iso = H.parClasse('atome-isotope');
  if ((iso.length > 1) !== (H.parClasse('atome-isotopes')[0].style.display !== 'none')) ko(nom + 'la rangée des isotopes ne se montre que s\'il y a un choix');
  if (iso.length && !iso.some(function (c) { return +c.dataset.a === r.A && c.className.indexOf('active') >= 0; })) ko(nom + 'l\'isotope affiché d\'office doit être marqué');
  (iso.length > 1 ? iso : []).map(function (c) { return +c.dataset.a; }).forEach(function (a) {
    var c = H.parClasse('atome-isotope').filter(function (x) { return +x.dataset.a === a; })[0];
    c.onclick(); board.update(); nIsotopes++;
    var ri = relire(nom + '(isotope ' + a + ') ', Z, sym);
    if (ri && ri.A !== a) ko(nom + 'la pastille ' + a + ' affiche A = ' + ri.A);
    if (c.textContent.indexOf(sym + ' · ' + (a - Z) + ' neutron') < 0) ko(nom + 'pastille : ' + c.textContent);
  });
});

/* --- La construction pas à pas ------------------------------------------- */
var nConstructions = 0;
[1, 2, 11, 17, 26, 92].forEach(function (Z) {
  var sym = SYMBOLES[Z - 1], nom = ' [construction, ' + sym + '] ';
  cases[Z - 1].onclick(); board.update();
  var complet = etat(), A = relire(nom, Z, sym).A, N = A - Z;
  H.controle('construire').onClick(); nConstructions++;
  if (!H.steps || H.steps.length !== 4) return ko(nom + '4 étapes attendues');
  H.remiseAZero(); board.update();
  if (vus('proton').length || vus('neutron').length || vus('electron').length || vus('couche').length || lu('ecriture') || lu('ligne-p')) ko(nom + 'rien ne doit être dessiné avant la première étape');
  if (lu('nom') === null) ko(nom + 'le nom de l\'atome reste affiché');
  H.jouer(1);
  if (vus('proton').length !== Z || vus('neutron').length || vus('electron').length) ko(nom + 'étape 1 : les ' + Z + ' protons seuls');
  if (!lu('ligne-p') || lu('ligne-n') || lu('ligne-e') || lu('ecriture')) ko(nom + 'étape 1 : seule la ligne des protons');
  if (!lu('ligne-q') || lu('valence') || lu('legende-valence')) ko(nom + 'étape 1 : la charge du noyau, pas encore les électrons de valence');
  if (!/Z = \d+ proton/.test(lu('commentaire'))) ko(nom + 'étape 1, phrase : ' + lu('commentaire'));
  H.jouer(2);
  if (vus('proton').length !== Z || vus('neutron').length !== N || vus('electron').length) ko(nom + 'étape 2 : les neutrons rejoignent le noyau');
  if (!lu('ligne-n') || !lu('ligne-a') || lu('ligne-e') || lu('ecriture')) ko(nom + 'étape 2 : les lignes des neutrons et de A');
  if (N > 0 && lu('commentaire').indexOf('A = ' + Z + ' + ' + N + ' = ' + A) < 0) ko(nom + 'étape 2, phrase : ' + lu('commentaire'));
  H.jouer(3);
  if (vus('electron').length !== Z || !vus('couche').length || lu('ecriture')) ko(nom + 'étape 3 : les électrons, pas encore l\'écriture');
  if (!/neutre/.test(lu('commentaire'))) ko(nom + 'étape 3 : l\'atome est neutre');
  if ((lu('valence') !== null) !== (Z <= 18)) ko(nom + 'étape 3 : les électrons de valence arrivent avec les électrons (Z ≤ 18 seulement)');
  H.jouer(4);
  if (!lu('ecriture')) ko(nom + 'étape 4 : l\'écriture conventionnelle');
  if (etat() !== complet) ko(nom + 'la construction terminée ne redonne pas l\'écran complet');
  H.jouer(2); var e2 = etat(); H.jouer(4); H.jouer(2);
  if (etat() !== e2) ko(nom + 'le rejeu ne redonne pas le même écran');
  H.controle('complet').onClick(); board.update();
  if (etat() !== complet || H.steps) ko(nom + '« Tout afficher » doit rendre l\'atome entier et arrêter la construction');
});
H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('L\'atome : ' + nAtomes + ' atomes recomptés boule par boule (protons, neutrons, électrons par couche), ' + nIsotopes + ' isotopes, ' + nConstructions + ' constructions pas à pas rejouées.');
