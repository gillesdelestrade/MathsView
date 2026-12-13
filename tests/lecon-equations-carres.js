/*
 * La leçon « Équations x² = k : a² − b² et produit nul » (2nde), montée avec le
 * VRAI JSXGraph (renderer « no »).
 *
 * Rien n'est relu avec le code qui l'a écrit. Chaque LIGNE de la résolution —
 * carrés, crochets, fractions empilées, racines, « ou » — est relue par un
 * analyseur écrit ici, ramenée à un polynôme du second degré par évaluation,
 * et résolue PAR LE DISCRIMINANT : toutes les lignes doivent avoir exactement
 * les solutions de l'équation de départ (une équivalence fausse, une solution
 * perdue ou un signe retourné changent l'ensemble). Le bilan S = {…} est relu
 * de même, et « impossible » n'est accepté que si le discriminant est négatif.
 *
 * La COURBE est vérifiée contre ses propres graduations : on retrouve l'échelle
 * du repère à partir des nombres écrits sur les axes, puis on exige que chaque
 * point tracé soit sur y = (membre de gauche), que les points verts soient aux
 * solutions et sur l'axe, et que le point rouge soit bien le point le plus bas,
 * au-dessus de l'axe.
 *
 * Les quatorze exemples sont confrontés à une table écrite à la main ; le dé de
 * chaque famille tient sa promesse (deux solutions, ou bien une seule ou
 * aucune) ; la saisie, ses bornes, le pas à pas (rien n'est montré d'avance)
 * et le rejeu sont éprouvés.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/2nde/equations-carres.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;

/* ---------------------------------------------------------------- lecture */
function aPlat(h) {
  var s = String(h), avant;
  s = s.replace(/<span class="pg-ou">ou<\/span>/g, ' § ');
  do {
    avant = s;
    s = s.replace(/<span class="pg-rac">√<span class="pg-sous">([^<]*)<\/span><\/span>/g, '√($1)');
    s = s.replace(/<span class="eq-frac"><span class="eq-num">([^<]*)<\/span><span class="eq-den">([^<]*)<\/span><\/span>/g, '(($1)/($2))');
    s = s.replace(/<span style="[^"]*">([^<]*)<\/span>/g, '$1');
  } while (s !== avant);
  if (/</.test(s)) ko('balise non comprise dans « ' + h + ' »');
  return s.replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}
/* Un analyseur d'expressions : nombres, x, + − / , produit implicite, ( ) [ ], ², √. Rend une fonction de x. */
function expr(src) {
  var s = src.replace(/\s+/g, ''), i = 0;
  function somme() {
    var t = [terme()], sg = [1];
    while (s[i] === '+' || s[i] === '−') { sg.push(s[i] === '+' ? 1 : -1); i++; t.push(terme()); }
    return function (x) { var v = 0; for (var k = 0; k < t.length; k++) v += sg[k] * t[k](x); return v; };
  }
  function terme() {
    if (s[i] === '−') { i++; var u = terme(); return function (x) { return -u(x); }; }
    var f = facteur();
    for (;;) {
      if (s[i] === '/') { i++; f = (function (a, b) { return function (x) { return a(x) / b(x); }; })(f, facteur()); }
      else if (i < s.length && /[0-9x(\[√]/.test(s[i])) f = (function (a, b) { return function (x) { return a(x) * b(x); }; })(f, facteur());
      else return f;
    }
  }
  function facteur() {
    var b = base();
    while (s[i] === '²') { i++; b = (function (a) { return function (x) { var v = a(x); return v * v; }; })(b); }
    return b;
  }
  function base() {
    var c = s[i];
    if (c === '(' || c === '[') { i++; var e = somme(); if (s[i] !== (c === '(' ? ')' : ']')) throw new Error('fermante attendue dans ' + src); i++; return e; }
    if (c === '√') { i++; var r = base(); return function (x) { return Math.sqrt(r(x)); }; }
    if (c === 'x') { i++; return function (x) { return x; }; }
    var m = /^[0-9]+(,[0-9]+)?/.exec(s.slice(i));
    if (!m) throw new Error('illisible : « ' + src + ' » en ' + i);
    i += m[0].length; var v = parseFloat(m[0].replace(',', '.'));
    return function () { return v; };
  }
  var e = somme();
  if (i !== s.length) throw new Error('reste illisible : « ' + src + ' » en ' + i);
  return e;
}
/* « gauche = droite » → la fonction gauche − droite */
function equation(t) {
  var p = t.split('=');
  if (p.length !== 2) throw new Error('une équation a un seul « = » : ' + t);
  var g = expr(p[0]), d = expr(p[1]);
  return function (x) { return g(x) - d(x); };
}
/* Les zéros d'un polynôme de degré ≤ 2 donné par sa fonction : coefficients par évaluation, puis discriminant. */
function zeros(g, nom) {
  var c = g(0), a = (g(1) + g(-1)) / 2 - c, b = (g(1) - g(-1)) / 2;
  [2, -3.5, 7.25].forEach(function (x) { if (Math.abs(a * x * x + b * x + c - g(x)) > 1e-7 * (1 + Math.abs(g(x)))) ko(nom + 'n\'est pas un polynôme de degré ≤ 2'); });
  if (Math.abs(a) < 1e-12) return Math.abs(b) < 1e-12 ? (Math.abs(c) < 1e-12 ? null : []) : [-c / b];
  var d = b * b - 4 * a * c;
  if (Math.abs(d) < 1e-9 * (1 + b * b)) return [-b / (2 * a)];
  if (d < 0) return [];
  return [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)];
}
function trie(t) { return t.slice().sort(function (u, v) { return u - v; }); }
function unique(t) { var o = []; trie(t).forEach(function (v) { if (!o.length || Math.abs(v - o[o.length - 1]) > 1e-9) o.push(v); }); return o; }
function memes(a, b) { a = unique(a); b = unique(b); return a.length === b.length && a.every(function (v, i) { return Math.abs(v - b[i]) < 1e-9; }); }
/* Les solutions d'une ligne « éq § éq » : la réunion. */
function solsLigne(t, nom) {
  var tout = [];
  t.split('§').forEach(function (e) { var z = zeros(equation(e), nom); if (z === null) ko(nom + 'une équation toujours vraie : ' + e); else tout = tout.concat(z); });
  return unique(tout);
}

/* --------------------------------------------------------------- la figure */
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function visibles(r) { return role(r).filter(vu); }
function txt(o) { return String(o.plaintext); }
function lignesVues() { return visibles('ligne').map(function (o) { return { brut: txt(o), t: aPlat(txt(o)), y: o.Y() }; }); }
function nombre(t) { return parseFloat(t.replace('−', '-').replace(',', '.')); }
function etat() {
  return [H.panneau(), H.parClasse('eq-note')[0].innerHTML, H.parClasse('eq-form-txt')[0].textContent,
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|'),
          board.objectsList.filter(function (o) { return o.elType === 'point'; }).map(function (o) { return vu(o) ? o.X().toFixed(3) + ',' + o.Y().toFixed(3) : '-'; }).join('|')].join('¤');
}
/* L'échelle du repère, retrouvée à partir des nombres écrits sur les axes. */
function echelle(nom) {
  var gx = visibles('grad-x').map(function (o) { return { v: nombre(txt(o)), p: o.X(), y: o.Y() }; });
  var gy = visibles('grad-y').map(function (o) { return { v: nombre(txt(o)), p: o.Y() }; });
  if (gx.length < 2 || gy.length < 1) { ko(nom + 'au moins deux graduations en x et une en y attendues'); return null; }
  var a = gx[0], b = gx[gx.length - 1], kx = (b.p - a.p) / (b.v - a.v), y0 = a.y + 14;
  gx.forEach(function (g) { if (Math.abs(a.p + (g.v - a.v) * kx - g.p) > 1e-6) ko(nom + 'graduations en x irrégulières'); if (Math.abs(g.y - a.y) > 1e-9) ko(nom + 'graduations en x désalignées'); });
  var ky = (gy[0].p - y0) / gy[0].v;
  gy.forEach(function (g) { if (g.v === 0 || Math.abs(y0 + g.v * ky - g.p) > 1e-6) ko(nom + 'graduations en y irrégulières'); });
  if (!(kx > 0) || !(ky > 0)) ko(nom + 'axes retournés');
  return { x: function (p) { return a.v + (p - a.p) / kx; }, y: function (p) { return (p - y0) / ky; }, y0: y0 };
}

var n = 0, vus = { deux: 0, une: 0, aucune: 0, racine: 0, fraction: 0, crochets: 0, ramene: 0, neuf: 0 };

/* Vérifie l'équation affichée, de la première à la dernière étape. `attendu` : les solutions écrites à la main. */
function verifier(attendu, famille) {
  var titre = H.parClasse('eq-form-txt')[0].textContent, nom = ' [' + titre + '] ';
  n++;
  var N = H.steps ? H.steps.length : 0;
  if (N < 3 || N > 9) return ko(nom + '3 à 9 étapes attendues, ' + N + ' trouvées');
  var g, vraies;
  try { g = equation(titre); vraies = zeros(g, nom); } catch (e) { return ko(nom + String(e.message)); }
  if (vraies === null) return ko(nom + 'équation toujours vraie');
  if (attendu && !memes(attendu, vraies)) ko(nom + 'la table attend ' + attendu.join(' ; ') + ', le discriminant donne ' + vraies.join(' ; '));
  if (famille === 0 || famille === 1) { if (vraies.length !== 2) ko(nom + 'cette famille promet deux solutions'); }
  if (famille === 2 && vraies.length === 2) ko(nom + 'cette famille promet une solution ou aucune');
  vus[['aucune', 'une', 'deux'][vraies.length]]++;

  // --- avant de lancer : l'énoncé seul
  H.jouer(0);
  var L = lignesVues();
  if (L.length !== 1 || L[0].t !== titre) ko(nom + 'au départ, seule l\'équation doit être écrite');
  if (visibles('courbe').length || visibles('solution').length || visibles('sommet').length || visibles('grad-x').length) ko(nom + 'au départ, pas de courbe');
  if (H.panneau().indexOf('S = …') < 0) ko(nom + 'le panneau annonce S avant l\'animation');
  var e0 = etat();

  // --- étape par étape
  var avant = 1, ech = null;
  for (var k = 1; k <= N; k++) {
    H.jouer(k);
    H.sain(nom, ko);
    L = lignesVues();
    if (k === 1) {
      if (L.length !== 1) ko(nom + 'la première étape montre la courbe, pas une ligne');
      if (visibles('courbe').length !== 1) ko(nom + 'la courbe doit apparaître à la première étape');
      ech = echelle(nom);
    } else if (L.length !== avant + 1 && !(k === N && L.length === avant + 1)) ko(nom + 'étape ' + k + ' : une ligne de plus attendue (' + avant + ' → ' + L.length + ')');
    avant = L.length;
    for (var j = 1; j < L.length; j++) if (!(L[j].y < L[j - 1].y)) ko(nom + 'les lignes doivent descendre');
    var leg = visibles('legende')[0];
    if (!leg || aPlat(txt(leg)).length < 20) ko(nom + 'étape ' + k + ' : légende absente');
    if (H.parClasse('eq-note')[0].innerHTML.length < 30) ko(nom + 'étape ' + k + ' : explication absente');
    var bilanVu = L.some(function (l) { return /^S = /.test(l.t); });
    if (k < N) {
      if (bilanVu || visibles('solution').length || visibles('solution-nom').length) ko(nom + 'étape ' + k + ' : les solutions sont montrées d\'avance');
      if (H.panneau().indexOf('S = …') < 0 || H.panneau().indexOf('Vérification') >= 0) ko(nom + 'étape ' + k + ' : le panneau annonce le résultat d\'avance');
    }
  }
  if (etat() === e0) ko(nom + 'l\'animation ne change rien');

  // --- les lignes : toutes équivalentes à l'équation de départ
  L = lignesVues();
  if (L.length === 9) vus.neuf++;
  var impossible = false;
  L.forEach(function (l, j) {
    var t = l.t;
    if (j === 0) { if (/⟺/.test(t)) ko(nom + 'pas de ⟺ devant l\'énoncé'); return; }
    if (j === L.length - 1) return;
    if (/^impossible/.test(t)) {
      impossible = true;
      if (vraies.length) ko(nom + '« impossible » alors qu\'il y a des solutions');
      // la ligne d'avant : un carré égal à un nombre strictement négatif
      var p = L[j - 1].t.replace('⟺', '').split('=');
      try {
        var d = expr(p[1])(0), c = expr(p[0]);
        if (!(d < 0)) ko(nom + 'avant « impossible », le carré doit être égal à un nombre négatif');
        [-7, -1, 0, 0.5, 3, 11].forEach(function (x) { if (c(x) < 0) ko(nom + 'le membre de gauche devrait être un carré, jamais négatif'); });
      } catch (e) { ko(nom + String(e.message)); }
      return;
    }
    if (t.indexOf('⟺') !== 0) return ko(nom + 'ligne ' + (j + 1) + ' sans ⟺ : ' + t);
    try {
      var z = solsLigne(t.slice(1), nom);
      if (!memes(z, vraies)) ko(nom + 'la ligne « ' + t + ' » n\'a pas les solutions de l\'énoncé (' + z.join(' ; ') + ' au lieu de ' + vraies.join(' ; ') + ')');
    } catch (e) { ko(nom + String(e.message)); }
    if (/√/.test(t)) vus.racine += j === 1 ? 1 : 0;
    if (/\[/.test(t)) vus.crochets++;
  });
  if (vraies.length === 0 && !impossible) ko(nom + 'aucune solution : la ligne « impossible » manque');
  if (L.length > 1 && / = 0$/.test(L[1].t) && !/ = 0$/.test(L[0].t) && vraies.length === 2) vus.ramene++;
  // une différence de deux carrés passe par un produit, puis par « ou »
  if (vraies.length === 2) {
    if (!L.some(function (l) { return /^⟺ [(\[].*[)\]] = 0$/.test(l.t) && l.t.indexOf('§') < 0; })) ko(nom + 'la forme factorisée manque');
    if (L.filter(function (l) { return l.t.indexOf('§') > 0; }).length < 2) ko(nom + 'deux lignes « … ou … » attendues');
    if (!L.some(function (l) { return /²[^=]*−[^=]*² = 0$/.test(l.t); })) ko(nom + 'la ligne a² − b² manque');
  }

  // --- le bilan
  var fin = L[L.length - 1].t, m = /^S = (?:\{(.*)\}|(∅))$/.exec(fin);
  if (!m) ko(nom + 'bilan illisible : ' + fin);
  else {
    var S = m[2] ? [] : m[1].split(' ; ').map(function (s) { try { return expr(s)(0); } catch (e) { ko(nom + String(e.message)); return NaN; } });
    if (!memes(S, vraies) || S.length !== vraies.length) ko(nom + 'S annonce ' + S.join(' ; ') + ', le discriminant donne ' + vraies.join(' ; '));
    for (var q = 1; q < S.length; q++) if (!(S[q] > S[q - 1])) ko(nom + 'S doit être écrit dans l\'ordre croissant');
    if (/\(\(/.test(fin)) vus.fraction++;
    if (/[0-9],[0-9]/.test(fin)) ko(nom + 'une solution est donnée en valeur approchée : ' + fin);
  }

  // --- le panneau
  var P = aPlat(H.panneau().replace(/<\/?(div|p|b|br)[^>]*>/g, ' '));
  var mot = ['aucune solution', 'une seule solution', 'deux solutions'][vraies.length];
  if (P.indexOf(mot) < 0) ko(nom + 'le panneau devrait dire « ' + mot + ' »');
  var nv = (H.panneau().match(/✓/g) || []).length;
  if (nv !== vraies.length) ko(nom + vraies.length + ' vérification(s) attendue(s), ' + nv + ' trouvée(s)');

  // --- la courbe, contre ses propres graduations
  if (ech) {
    var C = visibles('courbe')[0], pts = 0;
    for (var i = 0; i < C.dataX.length; i++) {
      var x = ech.x(C.dataX[i]), y = ech.y(C.dataY[i]);
      if (Math.abs(y - g(x)) > 1e-6 * (1 + Math.abs(y))) { ko(nom + 'la courbe ne passe pas par y = ' + titre + ' en x = ' + x); break; }
      pts++;
    }
    if (pts < 40) ko(nom + 'courbe trop pauvre');
    var xs = C.dataX.map(ech.x), ys = C.dataY.map(ech.y), xmin = Math.min.apply(null, xs), xmax = Math.max.apply(null, xs);
    try { if (Math.abs(expr(aPlat(txt(visibles('courbe-nom')[0])).replace('y =', ''))(1.7) - g(1.7)) > 1e-9) ko(nom + 'le nom de la courbe ne correspond pas'); }
    catch (e) { ko(nom + String(e.message)); }
    var sp = visibles('solution'), sn = visibles('solution-nom');
    if (sp.length !== vraies.length || sn.length !== vraies.length) ko(nom + vraies.length + ' point(s) solution attendu(s) sur la courbe');
    else {
      if (!memes(sp.map(function (o) { return ech.x(o.X()); }), vraies)) ko(nom + 'les points verts ne sont pas aux solutions');
      sp.forEach(function (o) { if (Math.abs(o.Y() - ech.y0) > 1e-6) ko(nom + 'un point solution n\'est pas sur l\'axe'); if (ech.x(o.X()) <= xmin || ech.x(o.X()) >= xmax) ko(nom + 'une solution sort du cadre'); });
      sn.forEach(function (o, i2) { try { if (Math.abs(expr(aPlat(txt(o)))(0) - ech.x(sp[i2].X())) > 1e-9) ko(nom + 'étiquette de solution fausse'); } catch (e) { ko(nom + String(e.message)); } });
    }
    var so = visibles('sommet'), st = visibles('sommet-nom');
    if (vraies.length === 0) {
      if (so.length !== 1 || st.length !== 1) ko(nom + 'aucune solution : le point le plus bas doit être marqué');
      else {
        var sx = ech.x(so[0].X()), sy = ech.y(so[0].Y()), bas = Math.min.apply(null, ys);
        if (Math.abs(sy - g(sx)) > 1e-6 || sy > bas + 1e-6 || !(sy > 0)) ko(nom + 'le point rouge n\'est pas le point le plus bas, au-dessus de l\'axe');
        var mm = /jamais en dessous de (.+)$/.exec(aPlat(txt(st[0])));
        if (!mm || Math.abs(nombre(mm[1]) - sy) > 1e-9) ko(nom + 'la hauteur du point le plus bas est mal annoncée');
      }
    } else if (so.length || st.length) ko(nom + 'le point le plus bas n\'a pas à être marqué quand il y a des solutions');
    if (ech.y(Math.max.apply(null, C.dataY)) < 0 || xmin > unique(vraies.concat([xmin]))[0]) ko(nom + 'cadre de la courbe incohérent');
  }

  // --- rejeu : mêmes étapes, même écran
  var kk = 1 + (n % (N - 1)), a1, a2;
  H.jouer(kk); a1 = etat(); H.jouer(N); H.jouer(kk); a2 = etat();
  if (a1 !== a2) ko(nom + 'rejouer l\'étape ' + kk + ' ne redonne pas le même écran');
  H.jouer(0);
  if (etat() !== e0) ko(nom + 'la remise à zéro ne revient pas à l\'énoncé');
}

/* ---------------------------------------------------------------- la table */
var R = Math.sqrt;
var TABLE = [
  ['x² = k', [['x² − 9 = 0', [-3, 3]], ['x² = 49', [-7, 7]], ['4x² − 25 = 0', [-2.5, 2.5]], ['x² − 5 = 0', [-R(5), R(5)]], ['9x² = 16', [-4 / 3, 4 / 3]]]],
  ['(x + m)² = k', [['(x − 3)² − 16 = 0', [-1, 7]], ['(x + 1)² = 9', [-4, 2]], ['(2x − 1)² − 25 = 0', [-2, 3]], ['(x + 2)² − 3 = 0', [-2 - R(3), -2 + R(3)]]]],
  ['Une solution, ou aucune', [['x² + 4 = 0', []], ['x² = −9', []], ['(x − 1)² + 5 = 0', []], ['x² = 0', [0]], ['(x + 4)² = 0', [-4]]]]
];
var fam = H.parClasse('ec-famille');
if (fam.length !== 3) ko('trois familles attendues');
function de() { return H.parClasse('eq-rand').filter(function (b) { return b.className.indexOf('ec-ok') < 0; })[0]; }
var TIRAGES = 60;
TABLE.forEach(function (F, fi) {
  if (!fam[fi] || fam[fi].textContent !== F[0]) return ko('famille attendue : ' + F[0]);
  fam[fi].onclick();
  if (H.parClasse('ec-famille').filter(function (b) { return b.className.indexOf('active') >= 0; }).length !== 1) ko('une seule famille allumée');
  var b = H.parClasse('ec-expr');
  if (b.length !== F[1].length) ko(F[0] + ' : ' + F[1].length + ' exemples attendus');
  if (H.parClasse('eq-form-txt')[0].textContent !== F[1][0][0]) ko(F[0] + ' : la famille s\'ouvre sur son premier exemple');
  F[1].forEach(function (ex, i) {
    if (!b[i] || b[i].textContent !== ex[0]) return ko('exemple attendu : ' + ex[0] + ', trouvé : ' + (b[i] && b[i].textContent));
    b[i].onclick();
    if (H.parClasse('eq-form-txt')[0].textContent !== ex[0]) ko('l\'exemple ' + ex[0] + ' ne s\'installe pas');
    if (H.parClasse('ec-expr').filter(function (x) { return x.className.indexOf('active') >= 0; }).length !== 1) ko(ex[0] + ' : un seul exemple allumé');
    verifier(ex[1], fi);
  });
  if (!de()) return ko('le dé manque');
  var differents = {};
  for (var t = 0; t < TIRAGES; t++) { de().onclick(); differents[H.parClasse('eq-form-txt')[0].textContent] = 1; verifier(null, fi); }
  if (Object.keys(differents).length < Math.min(12, TIRAGES / 3)) ko(F[0] + ' : le dé tourne en rond');
});

/* ---------------------------------------------------------------- la saisie */
var inP = H.parClasse('ec-p')[0], inM = H.parClasse('ec-m')[0], inK = H.parClasse('ec-k')[0], ok = H.parClasse('ec-ok')[0];
if (!inP || !inM || !inK || !ok) ko('la saisie (p, m, k et son bouton) est attendue');
else {
  [[1, -2, 25, '(x − 2)² = 25', [-3, 7]], [2, -1, 25, '(2x − 1)² = 25', [-2, 3]], [3, 0, 16, '9x² = 16', [-4 / 3, 4 / 3]], [1, 0, 7, 'x² = 7', [-R(7), R(7)]],
   [1, 5, 0, '(x + 5)² = 0', [-5]], [1, 0, -4, 'x² = −4', []], [2, 3, -1, '(2x + 3)² = −1', []], [5, -9, 100, '(5x − 9)² = 100', [-0.2, 3.8]],
   [3, 2, 7, '(3x + 2)² = 7', [(-2 - R(7)) / 3, (-2 + R(7)) / 3]],
   ['', 'abc', '', 'x² = 9', [-3, 3]], [99, -99, 999, '(5x − 9)² = 100', [-0.2, 3.8]], [0, 99, -999, '(x + 9)² = −50', []]
  ].forEach(function (c) {
    inP.value = String(c[0]); inM.value = String(c[1]); inK.value = String(c[2]); ok.onclick();
    var t = H.parClasse('eq-form-txt')[0].textContent;
    if (t !== c[3]) return ko('saisie ' + c.slice(0, 3).join(' / ') + ' : « ' + c[3] + ' » attendu, « ' + t + ' » trouvé');
    verifier(c[4], null);
  });
}

['deux', 'une', 'aucune', 'racine', 'fraction', 'crochets', 'ramene', 'neuf'].forEach(function (k) { if (!vus[k]) ko('cas jamais rencontré : ' + k); });
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Équations x² = k : ' + n + ' équations résolues, chaque ligne relue et résolue par le discriminant (' + vus.deux + ' à deux solutions, ' +
           vus.une + ' à une seule, ' + vus.aucune + ' impossibles ; ' + vus.racine + ' avec racine, ' + vus.fraction + ' à solutions fractionnaires, ' +
           vus.crochets + ' lignes à crochets) ; courbe vérifiée contre ses graduations, pas à pas, saisie, rejeu.');
