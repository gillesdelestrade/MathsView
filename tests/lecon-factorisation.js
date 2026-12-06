/*
 * La leçon « Factorisation » (2nde), montée avec le VRAI JSXGraph (renderer
 * « no »).
 *
 * Rien de ce que la leçon affirme n'est cru sur parole : l'expression de
 * départ et CHAQUE ligne du calcul écrite au panneau sont relues par un
 * petit analyseur (parenthèses, crochets, carrés, produits implicites) et
 * évaluées en plusieurs x — toutes doivent valoir la même chose. La dernière
 * ligne doit être un PRODUIT (un seul terme au premier niveau, au moins deux
 * facteurs ou un carré) : c'est cela, être factorisé. Les préréglages sont
 * confrontés à une table de résultats écrite à la main.
 *
 * Sur la figure : rien n'est rempli avant la première étape ; pour un
 * facteur commun, les deux rectangles ont la même hauteur, sont séparés
 * avant la mise en facteur et se touchent exactement après ; pour une
 * identité, les quatre cases pavent le tableau, les deux carrés arrivent
 * avant les cases croisées, et les côtés affichés redonnent bien, multipliés,
 * le contenu de chaque case. Le résultat de la figure est celui du panneau.
 * La vérification numérique est refaite pour plusieurs x. Quatre méthodes,
 * leurs préréglages, le dé (expressions toutes cohérentes), le rejeu.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/2nde/factorisation.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;

function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }
function proche(u, v) { return Math.abs(u - v) < 1e-6; }
function nb(t) { return parseFloat(String(t).replace(/−/g, '-').replace(/\s/g, '').replace(',', '.')); }

/* « (x − 3)[(2x − 5) − 4] » → { f, termes, facteurs } : la fonction de x, le
   nombre de termes au premier niveau, et le nombre de facteurs du 1er terme. */
function analyse(texte) {
  var s = String(texte).replace(/−/g, '-').replace(/\s/g, ''), i = 0, sommet = { termes: 0, facteurs: 0 };
  function expr(niveau) {
    var fs = [], signes = [];
    var neg = false;
    if (s[i] === '-') { neg = true; i++; } else if (s[i] === '+') i++;
    fs.push(terme(niveau)); signes.push(neg ? -1 : 1);
    while (s[i] === '+' || s[i] === '-') { var sgn = s[i] === '-' ? -1 : 1; i++; fs.push(terme(niveau)); signes.push(sgn); }
    if (niveau === 0) sommet.termes = fs.length;
    return function (x) { var t = 0; for (var k = 0; k < fs.length; k++) t += signes[k] * fs[k](x); return t; };
  }
  function debutFacteur() { return i < s.length && /[\dx(\[]/.test(s[i]); }
  function terme(niveau) {
    var fs = [facteur()], n = 1;
    while (s[i] === '×' || debutFacteur()) { if (s[i] === '×') i++; fs.push(facteur()); n++; }
    if (niveau === 0 && sommet.facteurs === 0) sommet.facteurs = n + (sommet.carre ? 1 : 0);
    return function (x) { var p = 1; for (var k = 0; k < fs.length; k++) p *= fs[k](x); return p; };
  }
  function facteur() {
    var f;
    if (s[i] === '(' || s[i] === '[') {
      var ferme = s[i] === '(' ? ')' : ']'; i++;
      f = expr(1);
      if (s[i] !== ferme) throw new Error('parenthèse non fermée');
      i++;
      if (s[i] === '²') sommet.carre = true;
    } else if (s[i] === 'x') { i++; f = function (x) { return x; }; }
    else {
      var m = /^\d+(,\d+)?/.exec(s.slice(i));
      if (!m) throw new Error('caractère inattendu « ' + s[i] + ' »');
      i += m[0].length; var v = parseFloat(m[0].replace(',', '.')); f = function () { return v; };
    }
    if (s[i] === '²') { i++; var g = f; f = function (x) { return g(x) * g(x); }; }
    return f;
  }
  try {
    var F = expr(0);
    if (i !== s.length) return null;
    return { f: F, termes: sommet.termes, facteurs: sommet.facteurs };
  } catch (e) { return null; }
}
var XS = [-3, -1.5, 0, 0.5, 1, 2, 7];
function egaux(f, g) { return XS.every(function (x) { return proche(f(x), g(x)); }); }

function lignes() {
  var out = [], re = /<div class="eq-line( eq-sol)?">([\s\S]*?)<\/div>/g, m, h = H.parClasse('eq-lines')[0].innerHTML;
  while ((m = re.exec(h))) out.push({ t: strip(m[2]), fin: !!m[1] });
  return out;
}
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function boite(pg) {
  var X = pg.vertices.slice(0, 4).map(function (p) { return p.X(); }), Y = pg.vertices.slice(0, 4).map(function (p) { return p.Y(); });
  return { x0: Math.min.apply(null, X), x1: Math.max.apply(null, X), y0: Math.min.apply(null, Y), y1: Math.max.apply(null, Y) };
}
function pleine(pg) { return pg.visProp.fillopacity > 0; }
function etat() {
  return [H.parClasse('eq-lines')[0].innerHTML, H.panneau(), H.parClasse('eq-note')[0].innerHTML,
          role('bande').concat(role('grille')).map(function (p) { var q = boite(p); return [q.x0, q.x1, q.y0, q.y1, p.visProp.fillopacity].join(','); }).join('|'),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(4) + ',' + t.y.toFixed(4); }).join('|')].join('§');
}

var methodes = H.parClasse('fac-methode'), inX = H.parClasse('fac-x')[0];
if (methodes.length !== 4 || !inX) ko('4 méthodes et la valeur de x attendues');
var n = 0, vus = { bande: 0, grille: 0, prep: 0, reduit: 0, moins: 0, un: 0 };

function verifier(attendu) {
  var depart = strip(H.parClasse('eq-form-txt')[0].textContent), nom = ' [' + depart + '] ';
  n++;
  var D0 = analyse(depart);
  if (!D0) return ko(nom + 'expression de départ illisible');
  if (/undefined|NaN|null|\[object|\+ −|− −|\b1x|(^|[^\d])0x|\(\)/.test(depart)) ko(nom + 'écriture douteuse');
  if (!H.steps || H.steps.length < 3 || H.steps.length > 5) return ko(nom + '3 à 5 étapes attendues');
  var N = H.steps.length;

  // avant la première étape : rien de rempli, une seule ligne, rien à droite
  H.remiseAZero(); board.update();
  var bandes = role('bande'), cases = role('grille');
  if (bandes.length !== 2 || cases.length !== 4) return ko(nom + '2 rectangles et 4 cases attendus');
  if (bandes.concat(cases).some(pleine)) ko(nom + 'rien ne doit être rempli avant la première étape');
  var L = lignes();
  if (L.length !== 1 || L[0].t !== depart) ko(nom + 'au départ, une seule ligne : l\'expression');
  if (role('droite').some(vu) || vu(role('final')[0])) ko(nom + 'la colonne de droite doit être vide au départ');
  if (/=\s*…/.test(strip(H.panneau())) === false) ko(nom + 'le panneau ne doit pas donner le résultat avant la fin');

  // étape par étape : chaque ligne écrite vaut l'expression de départ
  var estBande = false, ecartAvant = null;
  for (var k = 1; k <= N; k++) {
    H.jouer(k);
    L = lignes();
    L.forEach(function (l, j) {
      var a = analyse(l.t.replace(/^= /, ''));
      if (!a) return ko(nom + 'ligne illisible : ' + l.t);
      if (!egaux(a.f, D0.f)) ko(nom + 'cette ligne ne vaut pas l\'expression de départ : ' + l.t);
      if (j > 0 && !/^= /.test(l.t)) ko(nom + 'une ligne de calcul commence par « = » : ' + l.t);
      if (l.fin !== (k === N && j === L.length - 1)) ko(nom + 'seule la dernière ligne de la dernière étape est le résultat : ' + l.t);
      if (/undefined|NaN|null|\[object|\+ −|− −|\b1x|(^|[^\d])0x|\(\)|\[\]/.test(l.t)) ko(nom + 'écriture douteuse : ' + l.t);
    });
    if (k === 1) {
      estBande = bandes.some(pleine);
      if (estBande === cases.some(pleine)) ko(nom + 'une seule des deux figures doit être montrée');
      if (estBande) {
        var b = bandes.map(boite);
        ecartAvant = b[1].x0 - b[0].x1;
        if (ecartAvant <= 5) ko(nom + 'avant la mise en facteur, les deux rectangles sont séparés');
        if (!proche(b[0].y0, b[1].y0) || !proche(b[0].y1, b[1].y1)) ko(nom + 'les deux rectangles n\'ont pas la même hauteur');
        if (role('haut').some(vu) || vu(role('cote-k')[0])) ko(nom + 'les côtés ne sont pas encore connus à la première étape');
      } else {
        if (!pleine(cases[0]) || !pleine(cases[3]) || pleine(cases[1]) || pleine(cases[2])) ko(nom + 'les deux carrés d\'abord, les cases croisées ensuite');
        if (role('haut-grille').concat(role('gauche-grille')).some(vu)) ko(nom + 'les côtés du tableau arrivent à la fin');
      }
    }
  }
  if (bandes.some(pleine) !== estBande || cases.some(pleine) === estBande) ko(nom + 'la figure change de nature en route');
  vus[estBande ? 'bande' : 'grille']++;

  // la fin : un produit, le même sur la figure et au panneau
  var fin = L[L.length - 1], A = analyse(fin.t.replace(/^= /, ''));
  if (!fin.fin || !A) return ko(nom + 'pas de résultat final');
  if (A.termes !== 1 || A.facteurs < 2) ko(nom + 'le résultat n\'est pas un produit : ' + fin.t);
  if (L.length < 3) ko(nom + 'au moins deux lignes de calcul attendues');
  var F = role('final')[0];
  if (!vu(F) || strip(F.plaintext) !== fin.t) ko(nom + 'le résultat de la figure n\'est pas celui du panneau');
  if (attendu && fin.t !== '= ' + attendu) ko(nom + fin.t + ' au lieu de = ' + attendu);
  if (strip(H.panneau()).indexOf(depart + ' ' + fin.t) < 0) ko(nom + 'le panneau doit afficher l\'égalité complète');
  if (N === 5) vus.prep++;
  if (/\[/.test(L.map(function (l) { return l.t; }).join(' '))) vus.reduit++;
  if (/ × 1( |$)/.test(L.map(function (l) { return l.t; }).join(' | '))) vus.un++;

  if (estBande) {
    var b2 = bandes.map(boite);
    if (!proche(b2[1].x0, b2[0].x1)) ko(nom + 'après la mise en facteur, les deux rectangles se touchent exactement');
    if (b2[0].x0 < 0 || b2[1].x1 > 640 || b2[0].y0 < 0 || b2[0].y1 > 480) ko(nom + 'le rectangle sort de la figure');
    // côté × dessus = le contenu de chaque rectangle
    var K = analyse(strip(role('cote-k')[0].plaintext)), hauts = role('haut'), cel = role('cellule');
    if (!K || !vu(role('cote-k')[0])) return ko(nom + 'le côté commun n\'est pas affiché');
    var total = null;
    [0, 1].forEach(function (i) {
      var h = strip(hauts[i].plaintext), signe = i === 1 && /^− /.test(h) ? -1 : 1;
      if (i === 1 && !/^[+−] /.test(h)) ko(nom + 'le second côté porte son signe : ' + h);
      if (signe < 0) vus.moins++;
      var hf = analyse(h.replace(/^[+−] /, '')), c = analyse(strip(cel[i].plaintext));
      if (!hf || !c || !vu(hauts[i]) || !vu(cel[i])) return ko(nom + 'rectangle ' + (i + 1) + ' illisible : ' + h + ' / ' + strip(cel[i].plaintext));
      if (!egaux(c.f, function (x) { return K.f(x) * hf.f(x); })) ko(nom + 'le rectangle ' + (i + 1) + ' (' + strip(cel[i].plaintext) + ') n\'est pas ' + strip(role('cote-k')[0].plaintext) + ' × ' + h);
      var bx = b2[i];
      if (cel[i].X() < bx.x0 || cel[i].X() > bx.x1 || cel[i].Y() < bx.y0 || cel[i].Y() > bx.y1) ko(nom + 'le texte ' + (i + 1) + ' n\'est pas dans son rectangle');
      var part = function (x) { return signe * K.f(x) * hf.f(x); };
      total = total ? (function (t0) { return function (x) { return t0(x) + part(x); }; })(total) : part;
    });
    if (total && !egaux(total, D0.f)) ko(nom + 'les deux rectangles, avec leur signe, ne redonnent pas l\'expression');
  } else {
    var g = cases.map(boite);
    if (!proche(g[0].x1, g[1].x0) || !proche(g[2].x1, g[3].x0) || !proche(g[0].y0, g[2].y1) || !proche(g[1].y0, g[3].y1)) ko(nom + 'les cases du tableau ne se touchent pas');
    if (!proche(g[0].x0, g[2].x0) || !proche(g[1].x1, g[3].x1) || !proche(g[0].y1, g[1].y1) || !proche(g[2].y0, g[3].y0)) ko(nom + 'le tableau n\'est pas aligné');
    if (!proche(g[0].x1 - g[0].x0, g[0].y1 - g[0].y0) || !proche(g[3].x1 - g[3].x0, g[3].y1 - g[3].y0)) ko(nom + 'a² et b² doivent être dessinés carrés');
    if (!cases.every(pleine)) ko(nom + 'à la fin, les quatre cases sont remplies');
    function cote(o) { var t = strip(o.plaintext); var a = analyse(t.replace(/^[+−] /, '')); return a ? (function (s) { return function (x) { return s * a.f(x); }; })(/^− /.test(t) ? -1 : 1) : null; }
    var ht = role('haut-grille').map(cote), ga = role('gauche-grille').map(cote), ct = role('case-grille');
    if (ht.concat(ga).some(function (f) { return !f; }) || role('haut-grille').concat(role('gauche-grille')).some(function (o) { return !vu(o); })) return ko(nom + 'côtés du tableau illisibles');
    var somme4 = function (x) { return 0; };
    [0, 1, 2, 3].forEach(function (i) {
      var c = analyse(strip(ct[i].plaintext).replace(/^\+/, ''));
      if (!c || !vu(ct[i])) return ko(nom + 'case ' + (i + 1) + ' illisible : ' + strip(ct[i].plaintext));
      var fc = ht[i % 2], fl = ga[i < 2 ? 0 : 1];
      if (!egaux(c.f, function (x) { return fc(x) * fl(x); })) ko(nom + 'la case ' + (i + 1) + ' (' + strip(ct[i].plaintext) + ') n\'est pas le produit de ses côtés');
      somme4 = (function (s0) { return function (x) { return s0(x) + c.f(x); }; })(somme4);
    });
    if (!egaux(somme4, D0.f)) ko(nom + 'les quatre cases ne redonnent pas l\'expression');
  }

  // la vérification numérique
  [2, -3, 0].forEach(function (x) {
    inX.value = String(x); inX.onchange();
    var P = strip(H.panneau()), m = /Expression de départ : (.+?)\. ?Forme factorisée : (.+?) = (.+?) : le même nombre/.exec(P);
    if (!m) return ko(nom + 'vérification illisible : ' + P.slice(-160));
    var vals = m[2].split(' × ').map(function (v) { return nb(v.replace(/[()]/g, '')); });
    if (!proche(nb(m[1]), D0.f(x)) || !proche(nb(m[3]), D0.f(x)) || !proche(vals.reduce(function (a, v) { return a * v; }, 1), D0.f(x))) ko(nom + 'vérification fausse en x = ' + x + ' : ' + m[0]);
    if (vals.length < 2) ko(nom + 'la vérification montre les facteurs');
  });
  inX.value = '2'; inX.onchange();
  var e1 = etat(); H.jouer(N);
  if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran');
  H.sain(nom, ko);
}

/* Les préréglages, contre une table écrite à la main. */
var TABLE = [
  [['2x² + 4x', '2x(x + 2)'], ['10x − 5x²', '5x(2 − x)'], ['3x² + 3x', '3x(x + 1)'], ['12x − 18', '6(2x − 3)']],
  [['2x(5x + 1) + 3(5x + 1)', '(5x + 1)(2x + 3)'], ['(2x − 5)(x − 3) − 4(x − 3)', '(x − 3)(2x − 9)'],
   ['(4x − 7)(x + 2) − (3x − 5)(4x − 7)', '(4x − 7)(−2x + 7)'], ['(x + 2)(3x − 1) + (x + 2)', '3x(x + 2)']],
  [['5x − 20 − (2x + 3)(x − 4)', '(x − 4)(−2x + 2)'], ['x(2x + 1) − 6x − 3', '(2x + 1)(x − 3)'], ['(x − 3)(2x + 1) + 5(3 − x)', '(x − 3)(2x − 4)'],
   ['9x² − 81 − 2x(3x − 9)', '(3x − 9)(x + 9)'], ['(x − 1)(2x + 5) + 4x² + 20x + 25', '(2x + 5)(3x + 4)']],
  [['x² − 10x + 25', '(x − 5)²'], ['4x² + 12x + 9', '(2x + 3)²'], ['x² − 100', '(x − 10)(x + 10)'], ['16 − 36x²', '(4 − 6x)(4 + 6x)'], ['(x − 3)² − 16', '(x − 7)(x + 1)']]
];
TABLE.forEach(function (T, mi) {
  methodes[mi].onclick();
  if (methodes[mi].className.indexOf('active') < 0) ko('la méthode ' + (mi + 1) + ' ne s\'allume pas');
  var chips = H.parClasse('fac-expr');
  if (chips.length !== T.length) return ko('méthode ' + (mi + 1) + ' : ' + chips.length + ' préréglages au lieu de ' + T.length);
  if (chips[0].className.indexOf('active') < 0) ko('méthode ' + (mi + 1) + ' : le premier préréglage doit être allumé');
  T.forEach(function (p, i) {
    chips = H.parClasse('fac-expr');
    if (chips[i].textContent !== p[0]) return ko('méthode ' + (mi + 1) + ', préréglage ' + (i + 1) + ' : « ' + chips[i].textContent + ' » au lieu de « ' + p[0] + ' »');
    chips[i].onclick();
    if (H.parClasse('fac-expr')[i].className.indexOf('active') < 0) ko('le préréglage « ' + p[0] + ' » ne s\'allume pas');
    verifier(p[1]);
  });
  // le dé : des expressions variées, toutes vérifiées
  var tirees = {};
  for (var r = 0; r < 60; r++) {
    H.parClasse('eq-rand')[0].onclick();
    tirees[H.parClasse('eq-form-txt')[0].textContent] = 1;
    verifier(null);
  }
  if (Object.keys(tirees).length < 25) ko('méthode ' + (mi + 1) + ' : le dé ne varie pas assez (' + Object.keys(tirees).length + ' expressions sur 60)');
});
['bande', 'grille', 'prep', 'reduit', 'moins', 'un'].forEach(function (k) { if (!vus[k]) ko('cas jamais rencontré : ' + k); });
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Factorisation : ' + n + ' factorisations relues ligne à ligne (toutes égales à l\'expression de départ, résultat en produit), ' +
           vus.bande + ' par facteur commun dont ' + vus.prep + ' à faire apparaître, ' + vus.grille + ' par identité ; rectangles recollés, tableau pavé, vérification numérique et rejeu.');
