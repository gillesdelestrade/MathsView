/*
 * factorisation — factoriser une expression (leçon 2nde « Factorisation »).
 *
 * Les paliers suivent la leçon, et les exercices de seconde :
 *   P1  le facteur commun simple — 2x² + 4x, 10x − 5x², 12x − 18 : choisir la
 *       forme factorisée, ou compléter la parenthèse (3x² + 3x = 3x(x + …),
 *       où il reste 1) ;
 *   P2  une parenthèse entière en commun — (2x − 5)(x − 3) − 4(x − 3) — avec
 *       le « − » devant une parenthèse, et des vrai/faux sur le terme qui
 *       vaut 1 fois le facteur commun ;
 *   P3  les identités remarquables lues à l'envers : a² ± 2ab + b² et
 *       a² − b², en QCM, à compléter, et en vrai/faux (le double produit) ;
 *   P4  le facteur commun à faire apparaître — 5x − 20 = 5(x − 4),
 *       3 − x = −(x − 3), 9x² − 81 = (3x − 9)(3x + 9), 4x² + 20x + 25 =
 *       (2x + 5)² — et la différence de carrés (x − 3)² − 16.
 *
 * Tout est calculé sur des facteurs du premier degré L = [k, m] (kx + m),
 * jamais sur du texte. Chaque proposition d'un QCM porte sa fonction de x :
 * un leurre égal à l'expression (une autre écriture juste) est écarté. La
 * correction se termine toujours par le résultat, en gras.
 */
(function () {
  'use strict';

  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  // « 2x^2 », « -x », « 4 »
  function mono(k, deg) {
    if (deg === 0) return String(k);
    var n = Math.abs(k);
    return (k < 0 ? '-' : '') + (n === 1 ? '' : n) + (deg === 2 ? 'x^2' : 'x');
  }
  // une somme de monômes [[k, deg], …], dans l'ordre donné, sans les termes nuls
  function somme(ts) {
    var out = '';
    ts.forEach(function (t) {
      if (t[0] === 0) return;
      out += out === '' ? mono(t[0], t[1]) : (t[0] < 0 ? ' - ' : ' + ') + mono(Math.abs(t[0]), t[1]);
    });
    return out === '' ? '0' : out;
  }
  function suite(ts) { return ts.map(function (t) { return t[0] === 0 ? '' : (t[0] < 0 ? ' - ' : ' + ') + mono(Math.abs(t[0]), t[1]); }).join(''); }
  function lin(L) { return somme([[L[0], 1], [L[1], 0]]); }
  function deux(L) { return L[0] !== 0 && L[1] !== 0; }
  function ent(L) { return '(' + lin(L) + ')'; }
  function br(L) { return deux(L) ? ent(L) : lin(L); }
  function sg(s) { return s < 0 ? ' - ' : ' + '; }
  function val(L, x) { return L[0] * x + L[1]; }
  function memeL(U, V) { return U[0] === V[0] && U[1] === V[1]; }
  function estUn(L) { return L[0] === 0 && L[1] === 1; }
  function gras(t) { return '<b>\\(' + t + '\\)</b>'; }
  function m(t) { return '\\(' + t + '\\)'; }

  /* Une proposition : son écriture et sa fonction de x. */
  function cand(t, f) { return { t: t, f: f }; }
  // le produit K × R, écrit comme on l'attend : 5(x − 3), 3x(x + 2), (x − 3)(2x − 9)
  function cKR(K, R) {
    if (R[0] === 0 && R[1] === 0) return null;
    var Kt = ent(K), t;
    if (R[0] === 0) t = (R[1] === 1 ? '' : R[1] === -1 ? '-' : R[1]) + Kt;
    else if (R[1] === 0) t = mono(R[0], 1) + Kt;
    else if (memeL(R, K)) t = Kt + '^2';
    else t = Kt + ent(R);
    return cand(t, function (x) { return val(K, x) * val(R, x); });
  }
  // le produit de deux facteurs quelconques du premier degré
  function cUV(U, V) {
    if (!deux(U) && !deux(V)) return null;
    if (deux(U) && deux(V)) return cand(memeL(U, V) ? ent(U) + '^2' : ent(U) + ent(V), function (x) { return val(U, x) * val(V, x); });
    return deux(U) ? cKR(U, V) : cKR(V, U);
  }
  var XS = [2, 3, -1, 0.5];
  function memes(f, g) { return XS.every(function (x) { return Math.abs(f(x) - g(x)) < 1e-9; }); }
  // trois leurres parmi les candidats : tous différents, aucun égal à la bonne réponse
  function leurres(rnd, juste, cands) {
    var ok = [];
    rnd.melange(cands.filter(function (c) { return !!c; })).forEach(function (c) {
      if (ok.length === 3 || c.t === juste.t || memes(c.f, juste.f)) return;
      if (ok.some(function (o) { return o.t === c.t; })) return;
      ok.push(c);
    });
    return ok.length === 3 ? ok : null;
  }
  function qcm(rnd, tex, juste, faux, etapes, indices, duree) {
    var choix = rnd.melange([juste.t].concat(faux.map(function (c) { return c.t; })));
    return {
      enonce: 'Factorise cette expression. Quelle est la bonne réponse ?',
      tex: tex,
      type: 'qcm', choix: choix.map(m), correct: choix.indexOf(juste.t),
      etapes: etapes, indices: indices, duree: duree
    };
  }
  function signe(rnd) { return rnd.booleen(0.5) ? 1 : -1; }
  function nz(rnd, lo, hi) { var v; do { v = rnd.entier(lo, hi); } while (v === 0); return v; }

  /* ======================================================================= */
  /* P1 — le facteur commun simple                                           */
  /* ======================================================================= */
  var IND_FC = ['Cherche ce que les deux termes ont en commun : un nombre qui les divise tous les deux, la lettre x, ou les deux.',
                'ka + kb = k(a + b) : le facteur commun s\'écrit une fois, le reste va dans la parenthèse.'];
  function tireMono(rnd, constante) {
    var g, a, b, f;
    do {
      g = rnd.entier(1, 7); a = rnd.entier(1, 5); b = rnd.entier(1, 6);
      f = rnd.choix(constante ? ['x2x', 'x2x', 'xc'] : ['x2x', 'x2x', 'xc', 'cx2']);
    } while (pgcd(a, b) !== 1 || (g === 1 && f === 'xc'));
    var s = signe(rnd), d1 = f === 'x2x' ? 2 : 1, d2 = f === 'x2x' ? 1 : f === 'xc' ? 0 : 2, e = Math.min(d1, d2);
    return { g: g, e: e, s: s, t1: mono(g * a, d1), t2: mono(g * b, d2), A: [a, d1 - e], B: [b, d2 - e], c1: g * a, c2: g * b };
  }
  function cMono(g, e, A, B) {                        // g·x^e × (A + B), B avec son signe
    if (g === 1 && e === 0) return null;
    return cand(mono(g, e) + '(' + somme([A, B]) + ')',
                function (x) { return g * Math.pow(x, e) * (A[0] * Math.pow(x, A[1]) + B[0] * Math.pow(x, B[1])); });
  }
  function etapesMono(v) {
    var K = mono(v.g, v.e), mA = mono(v.A[0], v.A[1]), mB = mono(v.B[0], v.B[1]);
    var un = mA === '1' || mB === '1';
    var quoi = v.g > 1 && v.e > 0 ? 'Le plus grand nombre qui divise ' + v.c1 + ' et ' + v.c2 + ' est ' + v.g + ', et \\(x\\) est dans les deux termes'
             : v.g > 1 ? 'Le plus grand nombre qui divise ' + v.c1 + ' et ' + v.c2 + ' est ' + v.g
             : '\\(x\\) est dans les deux termes';
    return [
      quoi + ' : le facteur commun est ' + m(K) + '.',
      'Chaque terme est un produit par ' + m(K) + (un ? ' — quand un terme est le facteur commun tout entier, il reste 1' : '') + ' : ' +
        m(v.t1 + sg(v.s) + v.t2 + ' = ' + K + ' \\times ' + mA + sg(v.s) + K + ' \\times ' + mB) + '.',
      'On écrit ' + m(K) + ' une seule fois, devant la parenthèse : ' + gras(K + '(' + somme([v.A, [v.s * v.B[0], v.B[1]]]) + ')') + '.'
    ];
  }
  function monoQcm(rnd) {
    var v, juste, faux;
    do {
      v = tireMono(rnd, false);
      var sB = [v.s * v.B[0], v.B[1]];
      juste = cMono(v.g, v.e, v.A, sB);
      faux = leurres(rnd, juste, [
        cMono(v.g, v.e, v.A, [v.s * v.c2, v.B[1]]),                       // le second terme n'a pas été divisé
        cMono(v.g, v.e, v.A, [-sB[0], sB[1]]),                            // faute de signe
        cMono(v.g, v.e === 0 ? 1 : 0, v.A, sB),                           // x oublié (ou en trop) dans le facteur commun
        v.e > 0 && v.A[1] < 2 ? cMono(v.g, v.e, [v.A[0], v.A[1] + 1], sB) // x resté dans le premier terme
                              : cMono(v.g, v.e, [v.c1, v.A[1]], sB),
        mono(v.B[0], v.B[1]) === '1' ? cand(mono(v.g, v.e) + ' \\times ' + mono(v.A[0], v.A[1]),    // le 1 oublié
                                            function (x) { return v.g * Math.pow(x, v.e) * v.A[0] * Math.pow(x, v.A[1]); }) : null
      ]);
    } while (!faux);
    return qcm(rnd, v.t1 + sg(v.s) + v.t2, juste, faux, etapesMono(v), IND_FC, 60);
  }
  function monoComplete(rnd) {
    var v = tireMono(rnd, true), K = mono(v.g, v.e), et = etapesMono(v);
    et.push('Le nombre manquant est ' + gras(String(v.B[0])) + '.');
    return {
      enonce: 'On factorise. <strong>Quel nombre</strong> faut-il écrire à la place des pointillés ?',
      tex: v.t1 + sg(v.s) + v.t2 + ' = ' + K + '(' + mono(v.A[0], v.A[1]) + sg(v.s) + '\\ldots)',
      type: 'nombre', reponse: v.B[0],
      etapes: et,
      indices: ['Divise le second terme par le facteur commun ' + K.replace('^2', '²') + '.', 'Si le second terme est le facteur commun lui-même, il reste 1.'],
      duree: 50
    };
  }

  /* ======================================================================= */
  /* P2 — une parenthèse entière en commun : P·K + s·Q·K                     */
  /* ======================================================================= */
  var IND_PAR = ['Le facteur commun est une parenthèse entière : repère celle qui est dans les deux termes.',
                 'Écris-la une fois, puis entre crochets ce qui reste de chaque terme — attention au « − » devant une parenthèse.'];
  function tireK(rnd) { var c = rnd.choix([1, 1, 2, 3]), d; do { d = nz(rnd, -7, 7); } while (pgcd(c, d) !== 1); return [c, d]; }
  function tireBinome(rnd, K) { var L; do { L = [rnd.choix([1, 2, 3, 4, 5]), nz(rnd, -7, 7)]; } while (L[0] * K[1] === L[1] * K[0]); return L; }
  function reste(o) { return [o.P[0] + o.s * o.Q[0], o.P[1] + o.s * o.Q[1]]; }
  function parenOk(o) {
    var R = reste(o);
    if (R[0] === 0 && Math.abs(R[1]) <= 1) return false;
    if (memeL(R, o.K)) return false;
    return !deux(R) || pgcd(R[0], R[1]) === 1;
  }
  // un terme « L × K » : 4(x − 3), (2x − 5)(x − 3), ou (x − 3) seul quand L = 1
  function terme(L, K, kFirst) {
    if (estUn(L)) return ent(K);
    if (!deux(L)) return lin(L) + ent(K);
    return kFirst ? ent(K) + ent(L) : ent(L) + ent(K);
  }
  function tireParen(rnd) {
    var o;
    do {
      var K = tireK(rnd), f = rnd.choix(['nombre', 'nombre', 'mono', 'binome', 'binome', 'un']);
      o = { K: K, P: tireBinome(rnd, K), s: signe(rnd), k1: rnd.booleen(0.5), k2: rnd.booleen(0.5) };
      o.Q = f === 'nombre' ? [0, rnd.entier(2, 7)] : f === 'mono' ? [rnd.entier(1, 4), 0] : f === 'binome' ? tireBinome(rnd, K) : [0, 1];
    } while (!parenOk(o));
    return o;
  }
  // les lignes de correction à partir de la forme P·K + s·Q·K (écrite `depuis`)
  function etapesParen(o, depuis) {
    var Kt = ent(o.K), R = reste(o), crochets = Kt + '[' + br(o.P) + sg(o.s) + br(o.Q) + ']';
    var un = estUn(o.P) || estUn(o.Q);
    var et = [
      'Le même facteur est dans les deux termes : ' + m(Kt) + '. C\'est le facteur commun' + (un ? ' — et ' + m(Kt) + ' tout seul vaut ' + m(Kt + ' \\times 1') + '.' : '.'),
      'On l\'écrit une seule fois ; entre crochets, ce qui reste de chaque terme : ' + m(depuis + ' = ' + crochets) + '.'
    ];
    if (deux(o.Q)) {
      et.push((o.s < 0 ? 'Le « − » devant la parenthèse change <b>tous</b> ses signes' : 'On supprime les parenthèses') + ' : ' +
              m(crochets + ' = ' + Kt + '(' + somme([[o.P[0], 1], [o.P[1], 0], [o.s * o.Q[0], 1], [o.s * o.Q[1], 0]]) + ')') + '.');
    }
    et.push('On réduit l\'intérieur : ' + gras(cKR(o.K, R).t) + '.');
    return et;
  }
  function leurresParen(rnd, o, juste) {
    var R = reste(o), K = o.K;
    var K2 = cand(ent(K) + '^2' + (deux(R) ? ent(R) : '(' + lin(R) + ')'), function (x) { return val(K, x) * val(K, x) * val(R, x); });
    return leurres(rnd, juste, [
      cKR(K, [R[0], o.P[1] - o.s * o.Q[1]]),             // le signe n'a atteint que le premier terme de la parenthèse
      cKR(K, [o.P[0] - o.s * o.Q[0], o.P[1] - o.s * o.Q[1]]),   // la mauvaise opération entre les deux restes
      cKR(K, o.P),                                       // le second terme oublié (ou le 1 oublié)
      K2,                                                // le facteur commun écrit deux fois
      cKR(K, [R[0], R[1] + (R[1] > 0 ? 1 : -1)])
    ]);
  }
  function parenQcm(rnd) {
    var o, juste, faux;
    do { o = tireParen(rnd); juste = cKR(o.K, reste(o)); faux = leurresParen(rnd, o, juste); } while (!faux);
    var tex = terme(o.P, o.K, o.k1) + sg(o.s) + terme(o.Q, o.K, o.k2);
    return qcm(rnd, tex, juste, faux, etapesParen(o, tex), IND_PAR, 90);
  }
  function parenVraiFaux(rnd) {
    var o;
    do { var K = tireK(rnd); o = { K: K, P: tireBinome(rnd, K), Q: [0, 1], s: signe(rnd), k1: rnd.booleen(0.5) }; } while (!parenOk(o));
    var vrai = rnd.booleen(0.45), R = reste(o);
    var montre = vrai ? cKR(o.K, R) : rnd.booleen(0.6) ? cKR(o.K, o.P) : cKR(o.K, [R[0], o.P[1] - o.s]);
    var tex = terme(o.P, o.K, o.k1) + sg(o.s) + ent(o.K);
    var et = etapesParen(o, tex);
    et.unshift(vrai ? '<b>Vrai.</b> Le terme ' + m(ent(o.K)) + ' tout seul compte pour 1 fois le facteur commun.'
                    : '<b>Faux.</b> Le terme ' + m(ent(o.K)) + ' tout seul vaut ' + m(ent(o.K) + ' \\times 1') + ' : il laisse 1 dans les crochets, pas « rien ».');
    return {
      enonce: 'Vrai ou faux ? Pour tout nombre \\(x\\) :',
      tex: tex + ' = ' + montre.t,
      type: 'vraifaux', correct: vrai ? 0 : 1,
      etapes: et,
      indices: ['Le facteur commun tout seul, c\'est 1 fois lui-même.', 'Tu peux aussi tester avec une valeur simple de x.'],
      duree: 80
    };
  }

  /* ======================================================================= */
  /* P3 — les identités remarquables, lues à l'envers                        */
  /* ======================================================================= */
  var IND_ID = ['Repère les carrés : 9x² = (3x)², 25 = 5². Trois termes : (a ± b)² ; deux termes séparés par « − » : (a − b)(a + b).',
                'Avec trois termes, vérifie le double produit 2ab : c\'est lui qui donne le signe.'];
  function tirePQ(rnd) { var p, q; do { p = rnd.choix([1, 1, 2, 3, 4, 5]); q = rnd.entier(1, 9); } while (pgcd(p, q) !== 1 || (p === 1 && q === 1)); return [p, q]; }
  function trinome(p, q, s) { return somme([[p * p, 2], [s * 2 * p * q, 1], [q * q, 0]]); }
  function cCarre(p, q, s) { return cand('(' + lin([p, s * q]) + ')^2', function (x) { return (p * x + s * q) * (p * x + s * q); }); }
  function cConj(p, q) { return cand('(' + lin([p, -q]) + ')(' + lin([p, q]) + ')', function (x) { return (p * x - q) * (p * x + q); }); }
  // (q − px)(q + px), le nombre en premier
  function cConjInv(q, p) {
    return cand('(' + somme([[q, 0], [-p, 1]]) + ')(' + somme([[q, 0], [p, 1]]) + ')', function (x) { return (q - p * x) * (q + p * x); });
  }
  function carreDe(p) { return p === 1 ? m('x^2') : m(mono(p * p, 2) + ' = (' + mono(p, 1) + ')^2'); }
  function etapesCarre(p, q, s) {
    return [
      'Trois termes, dont deux carrés : ' + carreDe(p) + ' et ' + m(q * q + ' = ' + q + '^2') + '.',
      'On vérifie le double produit : ' + m('2 \\times ' + mono(p, 1) + ' \\times ' + q + ' = ' + mono(2 * p * q, 1)) + ', c\'est bien le terme du milieu' + (s < 0 ? ', précédé de « − »' : '') + '.',
      'Identité a² ' + (s < 0 ? '−' : '+') + ' 2ab + b² = (a ' + (s < 0 ? '−' : '+') + ' b)², avec a = ' + m(mono(p, 1)) + ' et b = ' + m(String(q)) + ' : ' + gras(cCarre(p, q, s).t) + '.'
    ];
  }
  function etapesDiff(p, q, inverse) {
    var juste = inverse ? cConjInv(q, p) : cConj(p, q);
    return [
      'Deux termes séparés par un « − », et deux carrés : ' + carreDe(p) + ' et ' + m(q * q + ' = ' + q + '^2') + '.',
      'Identité a² − b² = (a − b)(a + b), avec a = ' + m(inverse ? String(q) : mono(p, 1)) + ' et b = ' + m(inverse ? mono(p, 1) : String(q)) + '.',
      'Donc ' + gras(juste.t) + '.'
    ];
  }
  function identQcm(rnd) {
    var p, q, s, f, juste, faux, tex, et;
    do {
      var v = tirePQ(rnd); p = v[0]; q = v[1]; s = signe(rnd);
      f = rnd.choix(['carre', 'carre', 'diff', 'diff', 'inverse']);
      if (f === 'carre') {
        tex = trinome(p, q, s); juste = cCarre(p, q, s); et = etapesCarre(p, q, s);
        faux = leurres(rnd, juste, [cCarre(p, q, -s), cConj(p, q), p > 1 ? cCarre(p * p, q, s) : null, q > 1 ? cCarre(p, q * q, s) : null, cCarre(p, 2 * q, s)]);
      } else if (f === 'diff') {
        tex = somme([[p * p, 2], [-q * q, 0]]); juste = cConj(p, q); et = etapesDiff(p, q, false);
        faux = leurres(rnd, juste, [cCarre(p, q, -1), cCarre(p, q, 1), p > 1 || q > 1 ? cConj(p * p, q * q) : null, q > 1 ? cConj(p, q * q) : null, p > 1 ? cConj(p * p, q) : null]);
      } else {
        tex = somme([[q * q, 0], [-p * p, 2]]); juste = cConjInv(q, p); et = etapesDiff(p, q, true);
        faux = leurres(rnd, juste, [cConj(p, q), cCarre(p, q, -1), p > 1 || q > 1 ? cConjInv(q * q, p * p) : null, cand('(' + somme([[q, 0], [-p, 1]]) + ')^2', function (x) { return (q - p * x) * (q - p * x); })]);
      }
    } while (!faux);
    return qcm(rnd, tex, juste, faux, et, IND_ID, 70);
  }
  function identComplete(rnd) {
    var v = tirePQ(rnd), p = v[0], q = v[1], s = signe(rnd), carre = rnd.booleen(0.5);
    var et = carre ? etapesCarre(p, q, s) : etapesDiff(p, q, false);
    et.push('Le nombre manquant est ' + gras(String(q)) + '.');
    return {
      enonce: 'On factorise avec une identité remarquable. <strong>Quel nombre</strong> (positif) faut-il écrire à la place des pointillés ?',
      tex: carre ? trinome(p, q, s) + ' = (' + mono(p, 1) + sg(s) + '\\ldots)^2'
                 : somme([[p * p, 2], [-q * q, 0]]) + ' = (' + mono(p, 1) + ' - \\ldots)(' + mono(p, 1) + ' + \\ldots)',
      type: 'nombre', reponse: q,
      etapes: et,
      indices: ['Le nombre cherché est celui dont le carré est ' + q * q + '.'],
      duree: 50
    };
  }
  function identVraiFaux(rnd) {
    var v = tirePQ(rnd), p = v[0], q = v[1], s = signe(rnd);
    var f = rnd.choix(['ok', 'ok', 'okdiff', 'milieu', 'somme', 'signe', 'diffcarre']);
    var gauche, droite, vrai = f === 'ok' || f === 'okdiff', pourquoi;
    if (f === 'ok') { gauche = trinome(p, q, s); droite = cCarre(p, q, s); pourquoi = 'Deux carrés, et le double produit est le bon.'; }
    else if (f === 'okdiff') { gauche = somme([[p * p, 2], [-q * q, 0]]); droite = cConj(p, q); pourquoi = 'C\'est a² − b² = (a − b)(a + b).'; }
    else if (f === 'milieu') { gauche = somme([[p * p, 2], [s * p * q, 1], [q * q, 0]]); droite = cCarre(p, q, s); pourquoi = 'Le terme du milieu n\'est pas le <b>double</b> produit : il en manque la moitié.'; }
    else if (f === 'somme') { gauche = somme([[p * p, 2], [q * q, 0]]); droite = cCarre(p, q, 1); pourquoi = 'Il manque le double produit : une somme de deux carrés ne se factorise pas ainsi.'; }
    else if (f === 'signe') { gauche = trinome(p, q, -1); droite = cCarre(p, q, 1); pourquoi = 'Le double produit est précédé de « − » : la parenthèse doit porter un « − ».'; }
    else { gauche = somme([[p * p, 2], [-q * q, 0]]); droite = cCarre(p, q, -1); pourquoi = 'Deux termes seulement : c\'est a² − b² = (a − b)(a + b), pas un carré.'; }
    var dev = droite.t + ' = ' + (f === 'okdiff' ? somme([[p * p, 2], [-q * q, 0]]) : trinome(p, q, /-/.test(droite.t) ? -1 : 1));
    return {
      enonce: 'Vrai ou faux ? Pour tout nombre \\(x\\) :',
      tex: gauche + ' = ' + droite.t,
      type: 'vraifaux', correct: vrai ? 0 : 1,
      etapes: [
        (vrai ? '<b>Vrai.</b> ' : '<b>Faux.</b> ') + pourquoi,
        'Pour le voir, on développe le membre de droite avec l\'identité remarquable.',
        'On obtient ' + gras(dev) + (vrai ? ' : c\'est bien le membre de gauche.' : ' : ce n\'est pas le membre de gauche.')
      ],
      indices: ['Développe le membre de droite, ou teste avec x = 1.'],
      duree: 70
    };
  }

  /* ======================================================================= */
  /* P4 — le facteur commun à faire apparaître                               */
  /* ======================================================================= */
  var IND_CACHE = ['Le facteur commun est caché : factorise d\'abord un morceau (un nombre en facteur, une identité remarquable, ou un opposé : 3 − x = −(x − 3)).',
                   'Une fois la même parenthèse visible dans les deux termes, mets-la en facteur.'];
  function cacheQcm(rnd) {
    var o, g, juste, faux;
    do {
      g = rnd.choix(['num1', 'num2', 'opp2', 'diff1', 'carre2']);
      var K = tireK(rnd);
      o = { K: K, s: signe(rnd), k1: rnd.booleen(0.5), k2: rnd.booleen(0.5) };
      if (g === 'num1') { o.P = [0, rnd.entier(2, 6)]; o.Q = tireBinome(rnd, K); }
      else if (g === 'num2') { o.P = rnd.booleen(0.4) ? [1, 0] : tireBinome(rnd, K); o.Q = [0, rnd.entier(2, 6)]; }
      else if (g === 'opp2') { if (K[1] > 0) K[1] = -K[1]; o.P = tireBinome(rnd, K); o.Q = rnd.booleen(0.5) ? [0, rnd.entier(2, 7)] : [rnd.entier(1, 3), 0]; }
      else if (g === 'diff1') { o.P = [K[0], -K[1]]; o.Q = rnd.booleen(0.5) ? [rnd.entier(1, 4), 0] : [0, rnd.entier(2, 7)]; }
      else { o.P = tireBinome(rnd, K); o.Q = [K[0], K[1]]; o.s = 1; }
      juste = parenOk(o) ? cKR(o.K, reste(o)) : null;
      faux = juste ? leurresParen(rnd, o, juste) : null;
    } while (!faux);
    var K0 = o.K, Kt = ent(K0), T1 = terme(o.P, K0, o.k1), T2 = terme(o.Q, K0, o.k2), tex, e0;
    if (g === 'num1') {
      var o1 = lin([o.P[1] * K0[0], o.P[1] * K0[1]]);
      tex = o1 + sg(o.s) + T2;
      e0 = 'On met ' + o.P[1] + ' en facteur dans le premier terme : ' + m(o1 + ' = ' + T1) + '.';
    } else if (g === 'num2') {
      var n2 = o.s * o.Q[1], dev2 = [[n2 * K0[0], 1], [n2 * K0[1], 0]];
      tex = T1 + suite(dev2);
      e0 = 'On met ' + m(String(n2)) + ' en facteur dans la fin de l\'expression : ' + m(somme(dev2) + ' = ' + n2 + Kt) + '.';
    } else if (g === 'opp2') {
      var negT = somme([[-K0[1], 0], [-K0[0], 1]]);
      tex = T1 + sg(-o.s) + br(o.Q) + '(' + negT + ')';
      e0 = m(negT) + ' est l\'<b>opposé</b> de ' + m(lin(K0)) + ' : ' + m(negT + ' = -' + Kt) + '. Le signe devant le terme change.';
    } else if (g === 'diff1') {
      var d1 = somme([[K0[0] * K0[0], 2], [-K0[1] * K0[1], 0]]);
      tex = d1 + sg(o.s) + T2;
      e0 = 'Le début est une différence de deux carrés, a² − b² = (a − b)(a + b) : ' + m(d1 + ' = ' + T1) + '.';
    } else {
      var c2 = somme([[K0[0] * K0[0], 2], [2 * K0[0] * K0[1], 1], [K0[1] * K0[1], 0]]);
      tex = T1 + ' + ' + c2;
      e0 = 'La fin est une identité remarquable : ' + m(c2 + ' = ' + Kt + '^2') + ', c\'est-à-dire ' + m(Kt + Kt) + '.';
    }
    var forme = T1 + sg(o.s) + T2, et = etapesParen(o, forme);
    et.unshift('L\'expression devient ' + m(tex + ' = ' + forme) + '.');
    et.unshift(e0);
    return qcm(rnd, tex, juste, faux, et, IND_CACHE, 120);
  }
  // (x + m)² − n² : a² − b² où a est une parenthèse
  function diffParenthese(rnd) {
    var A, n, U, V, juste, faux;
    do {
      A = [rnd.choix([1, 1, 2]), nz(rnd, -6, 6)]; n = rnd.entier(2, 7);
      U = [A[0], A[1] - n]; V = [A[0], A[1] + n];
      juste = cUV(U, V);
      faux = juste ? leurres(rnd, juste, [
        cUV([A[0], A[1] - n * n], [A[0], A[1] + n * n]),      // n² au lieu de n
        cUV(U, U), cUV(V, V),                                // un carré au lieu d'un produit
        cUV([A[0], -A[1] - n], [A[0], -A[1] + n])            // le signe de la parenthèse perdu
      ]) : null;
    } while (!faux);
    var tex = ent(A) + '^2 - ' + n * n;
    return qcm(rnd, tex, juste, faux, [
      'Deux termes séparés par un « − », et deux carrés : ' + m(ent(A) + '^2') + ' et ' + m(n * n + ' = ' + n + '^2') + '.',
      'Identité a² − b² = (a − b)(a + b), où a est la parenthèse ' + m(ent(A)) + ' tout entière et b = ' + m(String(n)) + ' : ' +
        m(tex + ' = [' + ent(A) + ' - ' + n + '][' + ent(A) + ' + ' + n + ']') + '.',
      'On réduit l\'intérieur de chaque crochet : ' + gras(juste.t) + '.'
    ], ['C\'est a² − b², avec a = la parenthèse entière.', 'a² − b² = (a − b)(a + b), puis réduis chaque facteur.'], 100);
  }

  /* ======================================================================= */
  MathsExos.register({
    id: 'factorisation',
    competence: 'factorisation',
    level: '2nde',
    titre: 'Factorisation',
    paliers: 4,

    genere: function (rnd, palier) {
      if (palier === 1) return rnd.booleen(0.6) ? monoQcm(rnd) : monoComplete(rnd);
      if (palier === 2) return rnd.booleen(0.75) ? parenQcm(rnd) : parenVraiFaux(rnd);
      if (palier === 3) {
        var f3 = rnd.choix(['qcm', 'qcm', 'complete', 'vf']);
        return f3 === 'qcm' ? identQcm(rnd) : f3 === 'complete' ? identComplete(rnd) : identVraiFaux(rnd);
      }
      return rnd.booleen(0.8) ? cacheQcm(rnd) : diffParenthese(rnd);
    }
  });
})();
