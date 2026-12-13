/*
 * Le décor commun aux contrôles « programme de calcul » et « image et
 * antécédents » : de quoi REFAIRE À CÔTÉ tout ce que les générateurs
 * affirment, sans rien emprunter à js/programmes-base.js.
 *
 *   lireTex(tex)      le LaTeX d'une expression → un arbre (fractions \dfrac,
 *                     racines \sqrt, carrés, parenthèses \left( \right),
 *                     produits implicites) ;
 *   vaut(arbre, x)    sa valeur en x (NaN hors du domaine) ;
 *   chaine(arbre)     l'expression relue comme une chaîne d'opérations
 *                     partant de x : c'est le programme de calcul, retrouvé
 *                     d'après la seule écriture ;
 *   lirePhrase(s)     « Multiplier par −2 » → l'opération ;
 *   dire(op)          l'inverse : l'opération → sa phrase ;
 *   applique(op, v)   une opération sur un nombre ;
 *   remonte(ops, k)   les antécédents de k, en défaisant les opérations.
 *
 * Ce fichier n'est pas un contrôle : le lanceur saute les « -decor ».
 */
function lireTex(tex) {
  var s = String(tex).replace(/\\left\(/g, '(').replace(/\\right\)/g, ')').replace(/\\times/g, '×').replace(/\\div/g, '÷')
    .replace(/\\dfrac/g, 'F').replace(/\\sqrt/g, 'R').replace(/\^2/g, '²').replace(/\\,/g, '').replace(/\s/g, '');
  if (s === '' || /[\\^]/.test(s)) return null;
  var i = 0;
  function expr() {
    var neg = false;
    if (s[i] === '-') { neg = true; i++; }
    var a = terme();
    if (neg) a = { t: 'neg', a: a };
    while (s[i] === '+' || s[i] === '-') { var o = s[i++], b = terme(); a = { t: o === '+' ? 'plus' : 'moins', a: a, b: b }; }
    return a;
  }
  function debut() { return i < s.length && /[\dx(FR]/.test(s[i]); }
  function terme() {
    var a = facteur();
    for (;;) {
      if (s[i] === '×') { i++; a = { t: 'fois', a: a, b: facteur() }; }
      else if (s[i] === '÷') { i++; a = { t: 'quot', a: a, b: facteur() }; }
      else if (debut()) a = { t: 'fois', a: a, b: facteur() };
      else break;
    }
    return a;
  }
  function accolade() {
    if (s[i] !== '{') throw new Error('accolade attendue');
    i++;
    var a = expr();
    if (s[i] !== '}') throw new Error('accolade non fermée');
    i++;
    return a;
  }
  function facteur() {
    var a;
    if (s[i] === '(') {
      i++; a = expr();
      if (s[i] !== ')') throw new Error('parenthèse non fermée');
      i++;
    } else if (s[i] === 'x') { i++; a = { t: 'x' }; }
    else if (s[i] === 'F') { i++; var h = accolade(), b = accolade(); a = { t: 'quot', a: h, b: b }; }
    else if (s[i] === 'R') { i++; a = { t: 'rac', a: accolade() }; }
    else {
      var m = /^\d+/.exec(s.slice(i));
      if (!m) throw new Error('caractère inattendu « ' + s[i] + ' »');
      i += m[0].length; a = { t: 'num', v: +m[0] };
    }
    if (s[i] === '²') { i++; a = { t: 'carre', a: a }; }
    return a;
  }
  try { var A = expr(); return i === s.length ? A : null; } catch (e) { return null; }
}

function vaut(a, x) {
  var u, v;
  switch (a.t) {
    case 'x': return x;
    case 'num': return a.v;
    case 'neg': return -vaut(a.a, x);
    case 'plus': return vaut(a.a, x) + vaut(a.b, x);
    case 'moins': return vaut(a.a, x) - vaut(a.b, x);
    case 'fois': return vaut(a.a, x) * vaut(a.b, x);
    case 'quot': u = vaut(a.a, x); v = vaut(a.b, x); return v === 0 ? NaN : u / v;
    case 'carre': u = vaut(a.a, x); return u * u;
    case 'rac': u = vaut(a.a, x); return u < 0 ? NaN : Math.sqrt(u);
  }
  return NaN;
}
function avecX(a) { return a.t === 'x' || (!!a.a && avecX(a.a)) || (!!a.b && avecX(a.b)); }

/* L'expression relue comme une chaîne : [opération sur x, …, dernière
   opération]. null si ce n'en est pas une. « −3(…) » se lit « multiplier par
   −3 » ; « −(…)² » et « −1/x » se lisent « prendre l'opposé ». */
function chaine(a) {
  var c;
  function suite(b, o) { c = chaine(b); return c ? c.concat([o]) : null; }
  switch (a.t) {
    case 'x': return [];
    case 'plus': return a.b.t === 'num' ? suite(a.a, { t: 'add', k: a.b.v }) : null;
    case 'moins': return a.b.t === 'num' ? suite(a.a, { t: 'sub', k: a.b.v }) : null;
    case 'neg':
      if (a.a.t === 'fois' && a.a.a.t === 'num' && avecX(a.a.b)) return suite(a.a.b, { t: 'mul', k: -a.a.a.v });
      return suite(a.a, { t: 'oppose' });
    case 'fois': return a.a.t === 'num' ? suite(a.b, { t: 'mul', k: a.a.v }) : null;
    case 'quot':
      if (a.a.t === 'num' && a.a.v === 1) return suite(a.b, { t: 'inverse' });
      return a.b.t === 'num' ? suite(a.a, { t: 'div', k: a.b.v }) : null;
    case 'carre': return suite(a.a, { t: 'carre' });
    case 'rac': return suite(a.a, { t: 'racine' });
  }
  return null;
}

function lirePhrase(p) {
  var s = String(p).trim().replace(/\.$/, ''), m;
  s = s.charAt(0).toUpperCase() + s.slice(1);
  function k(t) { return parseInt(t.replace('−', '-'), 10); }
  if ((m = /^Ajouter (\d+)$/.exec(s))) return { t: 'add', k: k(m[1]) };
  if ((m = /^Soustraire (\d+)$/.exec(s))) return { t: 'sub', k: k(m[1]) };
  if ((m = /^Multiplier par (−?\d+)$/.exec(s))) return { t: 'mul', k: k(m[1]) };
  if ((m = /^Diviser par (\d+)$/.exec(s))) return { t: 'div', k: k(m[1]) };
  if (s === 'Élever au carré') return { t: 'carre' };
  if (s === 'Prendre l\'inverse') return { t: 'inverse' };
  if (s === 'Prendre l\'opposé') return { t: 'oppose' };
  if (s === 'Prendre la racine carrée') return { t: 'racine' };
  return null;
}
function dire(o) {
  switch (o.t) {
    case 'add': return 'Ajouter ' + o.k;
    case 'sub': return 'Soustraire ' + o.k;
    case 'mul': return 'Multiplier par ' + String(o.k).replace('-', '−');
    case 'div': return 'Diviser par ' + o.k;
    case 'carre': return 'Élever au carré';
    case 'inverse': return 'Prendre l\'inverse';
    case 'oppose': return 'Prendre l\'opposé';
    case 'racine': return 'Prendre la racine carrée';
  }
  return '?';
}
function applique(o, v) {
  switch (o.t) {
    case 'add': return v + o.k;
    case 'sub': return v - o.k;
    case 'mul': return v * o.k;
    case 'div': return v / o.k;
    case 'carre': return v * v;
    case 'inverse': return v === 0 ? NaN : 1 / v;
    case 'oppose': return -v;
    case 'racine': return v < 0 ? NaN : Math.sqrt(v);
  }
  return NaN;
}
function calcule(ops, x) { var v = x; ops.forEach(function (o) { v = applique(o, v); }); return v; }

/* Les antécédents de k : on défait les opérations, de la dernière à la
   première. Un carré positif se défait en deux nombres, un carré nul en un
   seul, un carré négatif en aucun ; un inverse ne vaut jamais 0 ; une racine
   carrée n'est jamais négative. */
function remonte(ops, k) {
  var vals = [k], EPS = 1e-9;
  for (var i = ops.length - 1; i >= 0; i--) {
    var o = ops[i], suite = [];
    vals.forEach(function (v) {
      switch (o.t) {
        case 'add': suite.push(v - o.k); break;
        case 'sub': suite.push(v + o.k); break;
        case 'mul': suite.push(v / o.k); break;
        case 'div': suite.push(v * o.k); break;
        case 'oppose': suite.push(-v); break;
        case 'inverse': if (Math.abs(v) > EPS) suite.push(1 / v); break;
        case 'racine': if (v > -EPS) suite.push(v * v); break;
        case 'carre':
          if (Math.abs(v) <= EPS) suite.push(0);
          else if (v > 0) { suite.push(-Math.sqrt(v)); suite.push(Math.sqrt(v)); }
          break;
      }
    });
    vals = suite;
  }
  return vals.sort(function (u, v) { return u - v; });
}

function proche(u, v) { return Math.abs(u - v) <= 1e-7 * Math.max(1, Math.abs(u), Math.abs(v)); }
/* Deux fonctions sont tenues pour égales si elles ne se contredisent nulle
   part où elles sont définies toutes les deux. La grille contient les points
   d'essai des générateurs : ce qu'ils ont jugé différent l'est ici aussi. */
var GRILLE = [-3.5, -1.25, 0.5, 1.75, 2.5, 4.25, 7.5];
(function () { for (var x = -12.13; x < 40; x += 0.71) GRILLE.push(x); })();
function memeFonction(f, g) {
  for (var i = 0; i < GRILLE.length; i++) {
    var u = f(GRILLE[i]), v = g(GRILLE[i]);
    if (isNaN(u) || isNaN(v)) continue;
    if (!proche(u, v)) return false;
  }
  return true;
}
function permutations(t) {
  var out = [];
  (function rec(reste, pris) {
    if (!reste.length) { out.push(pris); return; }
    reste.forEach(function (o, i) { rec(reste.slice(0, i).concat(reste.slice(i + 1)), pris.concat([o])); });
  })(t, []);
  return out;
}
// les blocs \( … \) d'un texte
function blocs(h) { var out = [], re = /\\\((.*?)\\\)/g, m; while ((m = re.exec(h))) out.push(m[1]); return out; }
var DOUTEUX = /undefined|NaN|null|\[object|\+ -|- -|\+-|--|\b1x|[^\d,.]0x|\(\)|\{\}|\\left\(\\right\)/;
