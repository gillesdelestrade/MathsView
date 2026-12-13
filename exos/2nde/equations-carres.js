/*
 * equations-carres — les équations (px + m)² = K (leçon 2nde « Équations
 * x² = k : a² − b² et produit nul »).
 *
 * Trois issues, selon le signe de K :
 *   K > 0  on ramène à 0, on reconnaît a² − b² (b = √K, entier ou non), on
 *          factorise en (a − b)(a + b) = 0, produit nul : DEUX solutions ;
 *   K = 0  un carré est nul seulement si le nombre est nul : UNE solution ;
 *   K < 0  un carré n'est jamais négatif : AUCUNE solution (et x² + 4, une
 *          somme, ne se factorise pas).
 *
 * Les paliers suivent la leçon :
 *   P1  x² − n² = 0 et x² = n², solutions entières ; combien de solutions ;
 *       la forme factorisée de x² − n² ; le nombre manquant ;
 *   P2  (px)² − q² = 0 à solutions fractionnaires (4x² − 25 = 0), x² + c = 0
 *       (∅), x² = 0, et des vrai/faux (x² + 9 = (x − 3)(x + 3) ?) ;
 *   P3  la parenthèse : (x + m)² − n² = 0, (x + m)² = n², (2x − 1)² = 9 —
 *       crochets, puis réduction ;
 *   P4  K qui n'est pas un carré (±√K à saisir ; m ± √K en QCM, la saisie
 *       serait trop délicate), les impossibles avec parenthèse, le carré nul.
 *
 * Le piège que tout le générateur fait payer : oublier la solution négative.
 * La réponse est un ENSEMBLE (type « intervalle », comparé par structure) :
 * {4} à la place de {−4 ; 4} est faux.
 *
 * Tout est calculé sur (p, m, K), jamais sur du texte ; la correction suit la
 * leçon ligne à ligne et se termine par S, en gras.
 */
(function () {
  'use strict';

  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function racineEntiere(n) { var r = Math.round(Math.sqrt(n)); return r * r === n ? r : null; }
  function fr(v) { return String(v).replace('-', '−'); }
  function m(t) { return '\\(' + t + '\\)'; }

  /* ---- les écritures (LaTeX) ---------------------------------------------- */
  // « 2x − 5 », « x + 3 », « 2x » (p ⩾ 1)
  function lin(p, c) { return (p === 1 ? '' : p) + 'x' + (c === 0 ? '' : (c < 0 ? ' - ' : ' + ') + Math.abs(c)); }
  // le carré tel qu'on le donne : x², 4x², (x − 3)², (2x + 1)²
  function carreTex(p, c) { return c === 0 ? (p === 1 ? '' : p * p) + 'x^2' : '(' + lin(p, c) + ')^2'; }
  // a, la base du carré : x, 2x, x − 3
  function baseTex(p, c) { return lin(p, c); }
  // un facteur : son écriture, et s'il n'a qu'un terme (alors pas de parenthèses)
  function facteur(p, c) { return { t: lin(p, c), seul: c === 0 }; }
  function facteurRac(p, c, s, K) {                       // x + m ± √K
    return { t: lin(p, c) + (s < 0 ? ' - ' : ' + ') + '\\sqrt{' + K + '}', seul: false };
  }
  function produit(f, g) {
    if (f.seul && g.seul) return f.t + ' \\times ' + g.t;
    if (g.seul) return g.t + '(' + f.t + ')';
    return (f.seul ? f.t : '(' + f.t + ')') + '(' + g.t + ')';
  }

  /* ---- les valeurs exactes : { v, txt, tex } -------------------------------- */
  function frac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    var g = pgcd(n, d); n /= g; d /= g;
    if (d === 1) return { v: n, txt: fr(n), tex: String(n) };
    return { v: n / d, txt: (n < 0 ? '−' : '') + Math.abs(n) + '/' + d, tex: (n < 0 ? '-' : '') + '\\dfrac{' + Math.abs(n) + '}{' + d + '}' };
  }
  // c + s√K (c entier, éventuellement nul)
  function avecRacine(c, s, K) {
    var v = c + s * Math.sqrt(K);
    if (c === 0) return { v: v, txt: (s < 0 ? '−' : '') + '√' + K, tex: (s < 0 ? '-' : '') + '\\sqrt{' + K + '}' };
    return { v: v, txt: fr(c) + (s < 0 ? ' − ' : ' + ') + '√' + K, tex: c + (s < 0 ? ' - ' : ' + ') + '\\sqrt{' + K + '}' };
  }
  function ensemble(vals) {
    if (!vals.length) return { vals: vals, txt: '∅', tex: '\\varnothing', morceaux: [] };
    return {
      vals: vals,
      txt: '{' + vals.map(function (z) { return z.txt; }).join(' ; ') + '}',
      tex: '\\{' + vals.map(function (z) { return z.tex; }).join('\\,;\\ ') + '\\}',
      morceaux: vals.map(function (z) { return { a: z.v, b: z.v, oa: false, ob: false }; })
    };
  }

  /* ---- une équation E = { p, m, K, forme } : (px + m)² = K ------------------- */
  // forme 'zero' : tout à gauche, « = 0 » ; forme 'egal' : le carré seul à gauche
  function eqTex(E) {
    var A = carreTex(E.p, E.m);
    if (E.forme === 'egal' || E.K === 0) return A + ' = ' + E.K;
    return A + (E.K > 0 ? ' - ' + E.K : ' + ' + (-E.K)) + ' = 0';
  }
  function resout(E) {
    if (E.K < 0) return ensemble([]);
    if (E.K === 0) return ensemble([frac(-E.m, E.p)]);
    var r = racineEntiere(E.K);
    if (r !== null) return ensemble([frac(-E.m - r, E.p), frac(-E.m + r, E.p)]);
    return ensemble([avecRacine(-E.m, -1, E.K), avecRacine(-E.m, 1, E.K)]);       // p = 1 obligatoirement
  }

  var REGLE = 'Un produit est nul si, et seulement si, l\'un de ses facteurs est nul';
  var IDENTITE = 'a² − b² = (a − b)(a + b)';

  /* La résolution, ligne à ligne, comme dans la leçon. La dernière ligne est S. */
  function corrige(E) {
    var p = E.p, c = E.m, K = E.K, A = carreTex(p, c), S = resout(E), L = [];
    if (K < 0) {
      if (E.forme === 'zero') L.push('On isole le carré : ' + m(A + ' = ' + K) + '.');
      L.push('Un carré n\'est <b>jamais négatif</b> : ' + m(A) + ' ne peut pas valoir ' + m(String(K)) + '.');
      L.push(m(A + ' + ' + (-K)) + ' est une <b>somme</b>, pas une différence : ce n\'est pas a² − b², aucune identité remarquable ne la factorise. ' +
             'Elle vaut d\'ailleurs toujours au moins ' + (-K) + '.');
      L.push('<b>' + m('S = ' + S.tex) + '</b> — aucune solution.');
      return L;
    }
    if (K === 0) {
      L.push('Un carré est nul <b>seulement si</b> le nombre lui-même est nul : ' + m(A + ' = 0 \\iff ' + baseTex(p, c) + ' = 0') + '.');
      if (p !== 1 || c !== 0) L.push('Donc ' + m('x = ' + S.vals[0].tex) + '.');
      L.push('<b>' + m('S = ' + S.tex) + '</b> — une seule solution.');
      return L;
    }
    var r = racineEntiere(K), a = baseTex(p, c);
    if (E.forme === 'egal') L.push('On ramène tout dans le membre de gauche, pour avoir 0 à droite : ' + m(A + ' - ' + K + ' = 0') + '.');
    var f1, f2;
    if (r !== null) {
      L.push('On reconnaît une <b>différence de deux carrés</b> : ' + m(K + ' = ' + r + '^2') +
             (c === 0 && p > 1 ? ' et ' + m(p * p + 'x^2 = (' + p + 'x)^2') : '') +
             '. C\'est a² − b², où a est ' + m(a) + ' et b est ' + m(String(r)) + '.');
      f1 = facteur(p, c - r); f2 = facteur(p, c + r);
      if (c === 0) L.push('On factorise avec ' + IDENTITE + ' : ' + m(produit(f1, f2) + ' = 0') + '.');
      else {
        L.push('On factorise avec ' + IDENTITE + ', où a est la parenthèse tout entière : ' +
               m('[(' + a + ') - ' + r + '][(' + a + ') + ' + r + '] = 0') + '.');
        L.push('On réduit chaque crochet : ' + m(produit(f1, f2) + ' = 0') + '.');
      }
    } else {
      L.push(K + ' n\'est pas le carré d\'un entier, mais c\'est le carré de ' + m('\\sqrt{' + K + '}') + ' : ' + m(K + ' = (\\sqrt{' + K + '})^2') +
             '. C\'est encore a² − b², où a est ' + m(a) + ' et b est ' + m('\\sqrt{' + K + '}') + '.');
      f1 = facteurRac(p, c, -1, K); f2 = facteurRac(p, c, 1, K);
      if (c === 0) L.push('On factorise avec ' + IDENTITE + ' : ' + m(produit(f1, f2) + ' = 0') + '.');
      else {
        L.push('On factorise avec ' + IDENTITE + ', où a est la parenthèse tout entière : ' +
               m('[(' + a + ') - \\sqrt{' + K + '}][(' + a + ') + \\sqrt{' + K + '}] = 0') + '.');
        L.push('Les crochets ne se réduisent pas davantage, on enlève seulement les parenthèses : ' + m(produit(f1, f2) + ' = 0') + '.');
      }
    }
    if (f2.seul && !f1.seul) { var ft = f1; f1 = f2; f2 = ft; }       // 3x(3x − 8) : les facteurs dans l'ordre où ils sont écrits
    L.push(REGLE + ' : ' + m(f1.t + ' = 0\\ \\text{ou}\\ ' + f2.t + ' = 0') + '.');
    L.push('Donc ' + m('x = ' + S.vals[0].tex + '\\ \\text{ou}\\ x = ' + S.vals[1].tex) + '.');
    L.push('<b>' + m('S = ' + S.tex) + '</b>' + (c === 0 ? ' — deux solutions <b>opposées</b> : ne pas oublier la négative.' : ' — deux solutions.'));
    return L;
  }

  var CONSIGNE = 'Résous dans \\(\\mathbb{R}\\), puis donne l\'<strong>ensemble des solutions</strong>, par exemple {−3 ; 3}, {5} ou ∅.';
  var INDICES = [
    'Ramène l\'équation à « … = 0 », puis cherche une différence de deux carrés.',
    IDENTITE + ', puis : un produit est nul si l\'un de ses facteurs est nul. Cela donne deux solutions.',
    'Un carré n\'est jamais négatif : il peut ne pas y avoir de solution du tout.'
  ];

  /* ======================================================================= */
  /* Les tirages d'équations                                                 */
  /* ======================================================================= */
  var NON_CARRES = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19];
  function forme(rnd) { return rnd.booleen(0.5) ? 'zero' : 'egal'; }
  function entieres(rnd) { var n = rnd.entier(1, 12); return { p: 1, m: 0, K: n * n, forme: forme(rnd) }; }
  function fractionnaires(rnd) {
    var p, q; do { p = rnd.entier(2, 5); q = rnd.entier(1, 9); } while (pgcd(p, q) !== 1);
    return { p: p, m: 0, K: q * q, forme: forme(rnd) };
  }
  function sansSolution(rnd) { return { p: 1, m: 0, K: -rnd.entier(1, 20), forme: forme(rnd) }; }
  function carreNul(rnd) { return { p: rnd.choix([1, 1, 2, 3]), m: 0, K: 0, forme: 'egal' }; }
  function parenthese(rnd) {
    var p = rnd.booleen(0.7) ? 1 : rnd.choix([2, 3]), r = rnd.entier(1, p === 1 ? 9 : 7);
    return { p: p, m: rnd.entierNonNul(p === 1 ? -9 : -5, p === 1 ? 9 : 5), K: r * r, forme: forme(rnd) };
  }
  function irrationnelle(rnd) { return { p: 1, m: 0, K: rnd.choix(NON_CARRES), forme: forme(rnd) }; }
  function irrationnelleParenthese(rnd) { return { p: 1, m: rnd.entierNonNul(-6, 6), K: rnd.choix(NON_CARRES), forme: forme(rnd) }; }
  function impossibleParenthese(rnd) { return { p: rnd.choix([1, 1, 2]), m: rnd.entierNonNul(-6, 6), K: -rnd.entier(1, 12), forme: forme(rnd) }; }
  function nulParenthese(rnd) { return { p: rnd.choix([1, 1, 2, 3]), m: rnd.entierNonNul(-7, 7), K: 0, forme: 'egal' }; }

  /* ======================================================================= */
  /* Les formes de question                                                  */
  /* ======================================================================= */
  function resoudre(E, duree) {
    var S = resout(E);
    return { enonce: CONSIGNE, tex: eqTex(E), type: 'intervalle', reponse: S.txt, morceaux: S.morceaux,
             etapes: corrige(E), indices: INDICES, duree: duree };
  }

  var COMBIEN = ['Aucune', 'Une seule', 'Deux'];
  function combien(E) {
    var S = resout(E), n = S.vals.length;
    return {
      enonce: 'Combien de solutions l\'équation ' + m(eqTex(E)) + ' a-t-elle ?',
      type: 'qcm', choix: COMBIEN, correct: n,
      etapes: corrige(E).concat(['<b>' + (n === 0 ? 'Aucune solution.' : n === 1 ? 'Une seule solution.' : 'Deux solutions.') + '</b>']),
      indices: ['Regarde le signe du nombre auquel le carré doit être égal : positif, nul ou négatif ?',
                'Positif : deux solutions. Nul : une seule. Négatif : aucune, un carré n\'est jamais négatif.'],
      duree: 45
    };
  }

  /* Une proposition : son écriture et sa fonction de x. */
  function cand(t, f) { return { t: t, f: f }; }
  function cProd(p, c1, c2) {
    var t = c1 === c2 ? '(' + lin(p, c1) + ')^2' : produit(facteur(p, c1), facteur(p, c2));
    return cand(t, function (x) { return (p * x + c1) * (p * x + c2); });
  }
  var XS = [2, 3, -1, 0.5];
  function memes(f, g) { return XS.every(function (x) { return Math.abs(f(x) - g(x)) < 1e-9; }); }
  function leurres(rnd, juste, cands) {
    var ok = [];
    rnd.melange(cands).forEach(function (c) {
      if (ok.length === 3 || memes(c.f, juste.f)) return;
      if (ok.some(function (o) { return o.t === c.t || memes(o.f, c.f); })) return;
      ok.push(c);
    });
    return ok.length === 3 ? ok : null;
  }
  // « Quelle est la forme factorisée de (px + m)² − r² ? »
  function factorisee(rnd, E) {
    var p = E.p, c = E.m, r = racineEntiere(E.K), K = E.K;
    var juste = cProd(p, c - r, c + r);
    var faux = leurres(rnd, juste, [
      cProd(p, c - r, c - r), cProd(p, c + r, c + r),                      // un carré au lieu du produit
      cProd(p, c - K, c + K),                                              // b = K au lieu de √K
      cProd(p, c - r, c + r + 1), cProd(p, c - r - 1, c + r),
      c === 0 && p > 1 ? cProd(p * p, -r, r) : cProd(p, -r, r),            // a² mal lu, ou la parenthèse oubliée
      c === 0 && p > 1 ? cProd(1, -r, r) : cProd(p, c - r, -c + r)
    ]);
    if (!faux) return null;
    var choix = rnd.melange([juste.t].concat(faux.map(function (f) { return f.t; })));
    var etapes = corrige({ p: p, m: c, K: K, forme: 'zero' }).slice(0, c === 0 ? 2 : 3).map(function (l) { return l.replace(/ = 0\\\)/g, '\\)'); });
    etapes.push('<b>' + m(carreTex(p, c) + ' - ' + K + ' = ' + juste.t) + '</b>');
    return {
      enonce: 'Quelle est la <strong>forme factorisée</strong> de cette expression ?', tex: carreTex(p, c) + ' - ' + K,
      type: 'qcm', choix: choix.map(m), correct: choix.indexOf(juste.t),
      etapes: etapes,
      indices: ['C\'est une différence de deux carrés : de quel nombre ' + K + ' est-il le carré ?', IDENTITE + '.'],
      duree: 60
    };
  }

  // « Quel est l'ensemble des solutions ? » — pour −m ± √K, trop délicat à saisir
  function quelEnsemble(rnd, E) {
    var S = resout(E), c = -E.m, K = E.K;
    var faux = [ensemble([avecRacine(-c, -1, K), avecRacine(-c, 1, K)]),    // le signe de m
                ensemble([avecRacine(c, 1, K)]),                            // la solution « − » oubliée
                ensemble([avecRacine(0, -1, K), avecRacine(0, 1, K)])];     // m oublié
    var choix = rnd.melange([S.tex].concat(faux.map(function (f) { return f.tex; })));
    return {
      enonce: 'Quel est l\'<strong>ensemble des solutions</strong> de cette équation ?', tex: eqTex(E),
      type: 'qcm', choix: choix.map(m), correct: choix.indexOf(S.tex),
      etapes: corrige(E), indices: INDICES.slice(0, 2), duree: 90
    };
  }

  // le nombre manquant
  function manquant(rnd, palier) {
    var n = rnd.entier(2, 12), f = rnd.choix(palier === 1 ? ['b', 'b', 'k'] : ['b', 'a', 'k']);
    if (f === 'k') {
      return {
        enonce: 'L\'équation \\(x^2 = k\\) a pour solutions \\(' + (-n) + '\\) et \\(' + n + '\\). Combien vaut \\(k\\) ?',
        type: 'nombre', reponse: n * n,
        etapes: ['Si ' + m(String(n)) + ' est solution, alors ' + m(n + '^2 = ' + n * n) + ' : c\'est la valeur de k.',
                 'On vérifie avec l\'autre solution : ' + m('(' + (-n) + ')^2 = ' + n * n) + ' aussi — deux nombres opposés ont le même carré.',
                 '<b>' + m('k = ' + n * n) + '</b>'],
        indices: ['Remplace x par l\'une des solutions.'], duree: 40
      };
    }
    var p = palier === 1 ? 1 : rnd.entier(2, 5);
    if (pgcd(p, n) !== 1) n = n + 1;
    if (pgcd(p, n) !== 1) p = 1;
    var gauche = carreTex(p, 0) + ' - ' + n * n, a = p === 1 ? 'x' : p + 'x';
    if (f === 'a' && p > 1) {
      return {
        enonce: 'Complète la factorisation. Quel nombre <strong>positif</strong> remplace les pointillés (le même deux fois) ?',
        tex: gauche + ' = (\\ldots x - ' + n + ')(\\ldots x + ' + n + ')',
        type: 'nombre', reponse: p,
        etapes: [m(p * p + 'x^2 = (' + p + 'x)^2') + ' et ' + m(n * n + ' = ' + n + '^2') + ' : c\'est a² − b², où a est ' + m(a) + ' et b est ' + m(String(n)) + '.',
                 IDENTITE + ' : ' + m(gauche + ' = (' + a + ' - ' + n + ')(' + a + ' + ' + n + ')') + '.',
                 '<b>Le nombre manquant est ' + m(String(p)) + '.</b>'],
        indices: [p * p + 'x² est le carré de quoi ?'], duree: 50
      };
    }
    return {
      enonce: 'Complète la factorisation. Quel nombre <strong>positif</strong> remplace les pointillés (le même deux fois) ?',
      tex: gauche + ' = (' + a + ' - \\ldots)(' + a + ' + \\ldots)',
      type: 'nombre', reponse: n,
      etapes: [m(n * n + ' = ' + n + '^2') + (p > 1 ? ' et ' + m(p * p + 'x^2 = (' + p + 'x)^2') : '') + ' : c\'est a² − b², où a est ' + m(a) + ' et b est ' + m(String(n)) + '.',
               IDENTITE + ' : ' + m(gauche + ' = (' + a + ' - ' + n + ')(' + a + ' + ' + n + ')') + '.',
               '<b>Le nombre manquant est ' + m(String(n)) + '.</b>'],
      indices: [n * n + ' est le carré de quel nombre ?'], duree: 50
    };
  }

  /* Vrai ou faux : une égalité « pour tout x », ou une affirmation sur les solutions. */
  function vfIdentite(rnd) {
    var n = rnd.entier(2, 9), n2 = n * n, cas = rnd.choix(['juste', 'somme', 'carre', 'sommeCarre', 'kk']);
    var diff = 'x^2 - ' + n2, som = 'x^2 + ' + n2, pm = '(x - ' + n + ')(x + ' + n + ')';
    var T = {
      juste: [diff + ' = ' + pm, true, 'C\'est l\'identité ' + IDENTITE + ', où a est ' + m('x') + ' et b est ' + m(String(n)) + ' : ' + m(n2 + ' = ' + n + '^2') + '.'],
      somme: [som + ' = ' + pm, false, m(pm + ' = ' + diff) + ' : une <b>différence</b>. ' + m(som) + ' est une <b>somme</b> de deux carrés : elle ne se factorise pas.'],
      carre: [diff + ' = (x - ' + n + ')^2', false, m('(x - ' + n + ')^2 = x^2 - ' + 2 * n + 'x + ' + n2) + ' : il y a un double produit. La différence de deux carrés donne ' + m(diff + ' = ' + pm) + '.'],
      sommeCarre: [som + ' = (x + ' + n + ')^2', false, m('(x + ' + n + ')^2 = x^2 + ' + 2 * n + 'x + ' + n2) + ' : il manque le double produit. Une somme de deux carrés ne se factorise pas.'],
      kk: [diff + ' = (x - ' + n2 + ')(x + ' + n2 + ')', false, 'Il faut le nombre dont ' + n2 + ' est le <b>carré</b> : ' + m(n2 + ' = ' + n + '^2') + ', donc ' + m(diff + ' = ' + pm) + '.']
    }[cas];
    return {
      enonce: 'Vrai ou faux ? Pour tout nombre \\(x\\) :', tex: T[0],
      type: 'vraifaux', correct: T[1] ? 0 : 1,
      etapes: [(T[1] ? '<b>Vrai.</b> ' : '<b>Faux.</b> ') + T[2]],
      indices: ['Teste avec x = 0, ou redéveloppe le membre de droite.'], duree: 40
    };
  }
  function vfSolutions(rnd, E) {
    var S = resout(E), n = S.vals.length, eq = 'L\'équation ' + m(eqTex(E)), t, ok, pq;
    var cas = n === 2 ? rnd.choix(['deux', 'seule', 'seule', 'aucune']) : n === 0 ? rnd.choix(['aucune', 'deux']) : rnd.choix(['seule', 'aucune']);
    if (cas === 'deux') {
      if (n === 2) { t = eq + ' a pour solutions ' + m(S.vals[0].tex) + ' et ' + m(S.vals[1].tex) + '.'; ok = true; pq = 'Les deux nombres conviennent, et ce sont les seuls.'; }
      else {
        var r = racineEntiere(-E.K) || 2, c = -E.m;       // l'élève qui « résout » x² + 9 = 0 comme x² − 9 = 0
        t = eq + ' a pour solutions ' + m(String(c - r)) + ' et ' + m(String(c + r)) + '.'; ok = false;
        pq = 'Le carré devrait valoir ' + m(String(E.K)) + ', un nombre négatif : c\'est impossible.';
      }
    } else if (cas === 'seule') {
      var z = S.vals[n - 1];
      t = eq + ' a pour seule solution ' + m(z.tex) + '.'; ok = n === 1;
      pq = ok ? 'Un carré nul : une seule solution.' : m(z.tex) + ' est bien solution, mais ' + m(S.vals[0].tex) + ' aussi : il y en a <b>deux</b>.';
    } else {
      t = eq + ' n\'a aucune solution.'; ok = n === 0;
      pq = ok ? 'Un carré n\'est jamais négatif.' : n === 1 ? 'Un carré peut être nul : il y a une solution.' : 'Le carré doit valoir un nombre positif : il y a deux solutions.';
    }
    return {
      enonce: 'Vrai ou faux ?<br>' + t, type: 'vraifaux', correct: ok ? 0 : 1,
      etapes: [(ok ? '<b>Vrai.</b> ' : '<b>Faux.</b> ') + pq].concat(corrige(E)),
      indices: ['Résous l\'équation : combien de solutions trouves-tu ?'], duree: 50
    };
  }

  /* ======================================================================= */
  MathsExos.register({
    id: 'equations-carres',
    competence: 'eq-carres',
    level: '2nde',
    titre: 'Équations x² = k et a² − b²',
    paliers: 4,

    genere: function (rnd, palier) {
      var u = rnd.brut(), q;
      if (palier === 1) {
        if (u < 0.5) return resoudre(entieres(rnd), 60);
        if (u < 0.7) return combien(rnd.choix([entieres, entieres, sansSolution, function () { return { p: 1, m: 0, K: 0, forme: 'egal' }; }])(rnd));
        if (u < 0.85) { q = factorisee(rnd, entieres(rnd)); if (q) return q; }
        return manquant(rnd, 1);
      }
      if (palier === 2) {
        if (u < 0.5) return resoudre(rnd.choix([fractionnaires, fractionnaires, fractionnaires, sansSolution, sansSolution, carreNul])(rnd), 80);
        if (u < 0.58) return vfIdentite(rnd);
        if (u < 0.68) return vfSolutions(rnd, rnd.choix([entieres, sansSolution, carreNul, fractionnaires])(rnd));
        if (u < 0.79) { q = factorisee(rnd, fractionnaires(rnd)); if (q) return q; }
        if (u < 0.9) return manquant(rnd, 2);
        return combien(rnd.choix([fractionnaires, sansSolution, carreNul])(rnd));
      }
      if (palier === 3) {
        if (u < 0.62) return resoudre(parenthese(rnd), 110);
        if (u < 0.75) return vfSolutions(rnd, rnd.choix([parenthese, parenthese, impossibleParenthese, nulParenthese])(rnd));
        if (u < 0.88) return combien(rnd.choix([parenthese, impossibleParenthese, nulParenthese])(rnd));
        q = factorisee(rnd, parenthese(rnd));
        return q || resoudre(parenthese(rnd), 110);
      }
      if (u < 0.3) return resoudre(irrationnelle(rnd), 90);
      if (u < 0.5) return quelEnsemble(rnd, irrationnelleParenthese(rnd));
      if (u < 0.7) return resoudre(impossibleParenthese(rnd), 70);
      if (u < 0.8) return resoudre(nulParenthese(rnd), 70);
      return resoudre(rnd.booleen(0.5) ? parenthese(rnd) : fractionnaires(rnd), 110);
    }
  });
})();
