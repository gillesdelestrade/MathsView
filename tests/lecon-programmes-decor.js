/*
 * L'accessoire des contrôles « Programme de calcul et expression » et « Image
 * et antécédents par le calcul » : de quoi RELIRE ce que ces leçons affichent
 * sans passer par js/programmes-base.js, qui les a écrites.
 *
 *   lireExpr(html)    une expression affichée (fractions empilées, racine,
 *                     parenthèses, carrés, produits implicites, morceau
 *                     surligné) → { f, surligne } : la fonction de x, et celle
 *                     du morceau surligné s'il y en a un ;
 *   lireConsigne(t)   « Multiplier par 2 » → la fonction v ↦ 2v ;
 *   lireEtiquette(t)  « × 2 », « ± racine »… → { f } ou { retourCarre: true } ;
 *   racines(g)        les solutions de g(x) = 0 trouvées par balayage, sans
 *                     rien savoir de la façon dont g est fabriquée
 *                     (traversées, contacts, et bords du domaine).
 *
 * Ce fichier n'est pas un contrôle : le lanceur saute les « -decor ».
 */

/* Le HTML d'une expression → une écriture à plat, entièrement parenthésée :
   fraction → ((haut)/(bas)), racine → R(dessous), morceau surligné → H(…). */
function aPlat(html) {
  var s = String(html).replace(/&nbsp;/g, ' '), i = 0;
  function suite(fin) {
    var out = '';
    while (i < s.length) {
      if (s.substr(i, 7) === '</span>') { if (!fin) throw new Error('balise fermante en trop'); i += 7; return out; }
      if (s[i] === '<') {
        var m = /^<span( class="([^"]*)")?( style="[^"]*")?>/.exec(s.slice(i));
        if (!m) throw new Error('balise inattendue : ' + s.slice(i, i + 30));
        i += m[0].length;
        var cls = m[2] || '', dedans = suite(true);
        if (cls === 'eq-frac') out += '(' + dedans + ')';
        else if (cls === 'eq-num') out += '(' + dedans + ')/';
        else if (cls === 'eq-den') out += '(' + dedans + ')';
        else if (cls === 'pg-rac') out += dedans.replace('√', 'R');
        else if (cls === 'pg-sous') out += '(' + dedans + ')';
        else if (cls === 'pg-hl') out += 'H(' + dedans + ')';
        else out += dedans;
        continue;
      }
      out += s[i++];
    }
    if (fin) throw new Error('balise non fermée');
    return out;
  }
  return suite(false);
}

/* L'écriture à plat → { f, surligne }. Grammaire : somme de termes, terme =
   produit (× écrit ou sous-entendu) ou quotient de facteurs, facteur = base
   éventuellement au carré. Un « − » en tête porte sur tout le premier terme. */
function lireExpr(html) {
  var s, i = 0, surligne = null;
  try { s = aPlat(html).replace(/≈\s*−?[\d,]+/g, '').replace(/−/g, '-').replace(/\s/g, ''); } catch (e) { return null; }
  function expr() {
    var fs = [], sg = [], neg = false;
    if (s[i] === '-') { neg = true; i++; }
    fs.push(terme()); sg.push(neg ? -1 : 1);
    while (s[i] === '+' || s[i] === '-') { var g = s[i] === '-' ? -1 : 1; i++; fs.push(terme()); sg.push(g); }
    return function (x) { var t = 0; for (var k = 0; k < fs.length; k++) t += sg[k] * fs[k](x); return t; };
  }
  function debut() { return i < s.length && /[\dx(RH]/.test(s[i]); }
  function terme() {
    var f = facteur();
    for (;;) {
      if (s[i] === '×') { i++; f = (function (a, b) { return function (x) { return a(x) * b(x); }; })(f, facteur()); }
      else if (s[i] === '/') { i++; f = (function (a, b) { return function (x) { var d = b(x); return d === 0 ? NaN : a(x) / d; }; })(f, facteur()); }
      else if (debut()) { f = (function (a, b) { return function (x) { return a(x) * b(x); }; })(f, facteur()); }
      else return f;
    }
  }
  function facteur() {
    var f;
    if (s[i] === '(') { i++; f = expr(); if (s[i] !== ')') throw new Error('parenthèse non fermée'); i++; }
    else if (s[i] === 'R') {
      i++; if (s[i] !== '(') throw new Error('racine sans contenu'); i++;
      var g = expr(); if (s[i] !== ')') throw new Error('racine non fermée'); i++;
      f = function (x) { var v = g(x); return v < 0 ? NaN : Math.sqrt(v); };
    } else if (s[i] === 'H') {
      i++; if (s[i] !== '(') throw new Error('surlignage vide'); i++;
      f = expr(); if (s[i] !== ')') throw new Error('surlignage non fermé'); i++;
      surligne = f;
    } else if (s[i] === 'x') { i++; f = function (x) { return x; }; }
    else {
      var m = /^\d+(,\d+)?/.exec(s.slice(i));
      if (!m) throw new Error('caractère inattendu « ' + s[i] + ' » dans ' + s);
      i += m[0].length; var v = parseFloat(m[0].replace(',', '.')); f = function () { return v; };
    }
    if (s[i] === '²') { i++; var h = f; f = function (x) { var w = h(x); return w * w; }; }
    return f;
  }
  try {
    var F = expr();
    if (i !== s.length) return null;
    return { f: F, surligne: surligne, plat: s };
  } catch (e) { return null; }
}
// une valeur affichée (« −14/5 » empilé, « √5 ≈ 2,24 », « 9 ») → un nombre
function lireValeur(html) { var a = lireExpr(html); return a ? a.f(0) : NaN; }

function nbFr(t) { return parseFloat(String(t).replace(/−/g, '-').replace(/\s/g, '').replace(',', '.')); }

/* Les consignes, telles qu'un énoncé les écrit. */
function lireConsigne(t) {
  var m;
  t = String(t).replace(/<[^>]+>/g, '').trim();
  if ((m = /^Ajouter (\d+)$/.exec(t))) return (function (k) { return function (v) { return v + k; }; })(+m[1]);
  if ((m = /^Soustraire (\d+)$/.exec(t))) return (function (k) { return function (v) { return v - k; }; })(+m[1]);
  if ((m = /^Multiplier par (−?\d+)$/.exec(t))) return (function (k) { return function (v) { return v * k; }; })(nbFr(m[1]));
  if ((m = /^Diviser par (−?\d+)$/.exec(t))) return (function (k) { return function (v) { return v / k; }; })(nbFr(m[1]));
  if (t === 'Élever au carré') return function (v) { return v * v; };
  if (t === 'Prendre l\'inverse') return function (v) { return v === 0 ? NaN : 1 / v; };
  if (t === 'Prendre l\'opposé') return function (v) { return -v; };
  if (t === 'Prendre la racine carrée') return function (v) { return v < 0 ? NaN : Math.sqrt(v); };
  return null;
}
/* Les étiquettes des flèches. */
function lireEtiquette(t) {
  var m;
  t = String(t).replace(/<[^>]+>/g, '').trim();
  if ((m = /^\+ (\d+)$/.exec(t))) return { f: (function (k) { return function (v) { return v + k; }; })(+m[1]) };
  if ((m = /^− (\d+)$/.exec(t))) return { f: (function (k) { return function (v) { return v - k; }; })(+m[1]) };
  if ((m = /^× \(?(−?\d+)\)?$/.exec(t))) return { f: (function (k) { return function (v) { return v * k; }; })(nbFr(m[1])) };
  if ((m = /^÷ \(?(−?\d+)\)?$/.exec(t))) return { f: (function (k) { return function (v) { return v / k; }; })(nbFr(m[1])) };
  if (t === 'carré') return { f: function (v) { return v * v; } };
  if (t === 'inverse') return { f: function (v) { return v === 0 ? NaN : 1 / v; } };
  if (t === 'opposé') return { f: function (v) { return -v; } };
  if (t === 'racine') return { f: function (v) { return v < 0 ? NaN : Math.sqrt(v); } };
  if (t === '± racine') return { retourCarre: true };
  return null;
}

function memeNombre(u, v) { return (isNaN(u) && isNaN(v)) || Math.abs(u - v) < 1e-7 * Math.max(1, Math.abs(u), Math.abs(v)); }
var XS_PROG = [-7, -2.5, -1, -0.5, 0, 0.5, 1, 2, 3, 4.5, 9];
function memeFonction(f, g) { return XS_PROG.every(function (x) { return memeNombre(f(x), g(x)); }); }

/* Les solutions de g(x) = 0 sur [−lim ; lim], par balayage, sans rien savoir de g.
   Une cellule où g change de signe est affinée par dichotomie (un saut
   par-dessus une valeur interdite n'est pas une solution) ; une cellule
   « délicate » — un bord du domaine, ou une variation brutale comme près
   d'une valeur interdite — est d'abord redécoupée 400 fois plus fin, pour ne
   pas enjamber une solution collée à une asymptote ; au bord du domaine, on
   regarde si la courbe y arrive à 0 (√ d'une quantité qui s'annule) ; enfin
   les minimums de |g| qui touchent 0 sans traverser sont affinés à part. */
function racines(g, lim) {
  var pas = 0.004, out = [];
  function note(r) { if (!out.some(function (u) { return Math.abs(u - r) < 1e-5; })) out.push(r); }
  function cellule(x0, y0, x1, y1, fine) {
    var n0 = isNaN(y0), n1 = isNaN(y1);
    if (n0 && n1) return;
    if (!fine && (n0 || n1 || Math.abs(y1 - y0) > 0.2 * Math.max(Math.abs(y0), Math.abs(y1)))) {
      var px = x0, py = y0;
      for (var j = 1; j <= 400; j++) { var qx = j === 400 ? x1 : x0 + (x1 - x0) * j / 400, qy = j === 400 ? y1 : g(qx); cellule(px, py, qx, qy, true); px = qx; py = qy; }
      return;
    }
    if (y1 === 0) { note(x1); return; }
    if (n0 !== n1) {                                       // un bord du domaine
      var dehors = n0 ? x0 : x1, dedans = n0 ? x1 : x0;
      for (var b = 0; b < 70; b++) { var mi = (dehors + dedans) / 2; if (isNaN(g(mi))) dehors = mi; else dedans = mi; }
      var yb = g(dedans);
      if (Math.abs(yb) < 1e-6) { note(dedans); return; }
      if (n0) { x0 = dedans; y0 = yb; } else { x1 = dedans; y1 = yb; }   // il reste le morceau qui est dans le domaine
    }
    if (y0 * y1 < 0) {
      var a = x0, c = x1, ya = y0;
      for (var it = 0; it < 70; it++) { var m = (a + c) / 2, ym = g(m); if (isNaN(ym)) break; if (ya * ym <= 0) c = m; else { a = m; ya = ym; } }
      var r = (a + c) / 2;
      if (Math.abs(g(r)) < 1e-6) note(r);
    }
  }
  var x0 = -lim, y0 = g(x0), yPrec = NaN;
  if (y0 === 0) note(x0);
  for (var k = 1; k <= Math.round(2 * lim / pas); k++) {
    var x1 = -lim + k * pas, y1 = g(x1);
    cellule(x0, y0, x1, y1, false);
    if (!isNaN(yPrec) && !isNaN(y0) && !isNaN(y1) && y0 !== 0 && Math.abs(y0) <= Math.abs(yPrec) && Math.abs(y0) <= Math.abs(y1) && Math.abs(y0) < 1) {
      var lo = x0 - pas, hi = x1;                         // un minimum de |g| : touche-t-il 0 ?
      for (var j2 = 0; j2 < 80; j2++) { var u = lo + (hi - lo) / 3, w = hi - (hi - lo) / 3; if (Math.abs(g(u)) < Math.abs(g(w))) hi = w; else lo = u; }
      var c2 = (lo + hi) / 2;
      if (Math.abs(g(c2)) < 1e-9) note(c2);
    }
    yPrec = y0; x0 = x1; y0 = y1;
  }
  return out.sort(function (u, v) { return u - v; });
}
