/*
 * image-antecedents — calculer une image, chercher les antécédents (leçon
 * 2nde « Image et antécédents par le calcul »).
 *
 * La fonction est donnée par son expression, qui vient d'un programme de
 * calcul (js/programmes-base.js). Le module sait la calculer exactement, en
 * fractions, et REMONTER le programme : défaire les opérations de la dernière
 * à la première pour trouver les antécédents — deux pour un carré positif, un
 * seul pour 0, aucun pour un carré négatif, un inverse nul ou une racine
 * négative. La correction est ce calcul, ligne à ligne.
 *
 *   — « image »      calculer f(a) (valeur exacte) ;
 *   — « antécédent » quand il est forcément unique : un nombre ;
 *   — « ensemble »   tous les antécédents, écrits {−4 ; 2}, {3} ou ∅ ;
 *   — « combien »    combien d'antécédents ? (QCM) ;
 *   — « vocabulaire » f(a) = b : qui est l'image, qui est l'antécédent ?
 *
 * Les paliers :
 *   P1  chaînes affines, nombres positifs : image entière, antécédent entier ;
 *   P2  nombres négatifs, carré et inverse pour l'image, antécédent en
 *       fraction ;
 *   P3  antécédents avec un carré : deux, un seul, ou aucun ;
 *   P4  racine carrée et inverse : 0 n'a pas d'antécédent par un inverse, un
 *       négatif n'en a pas par une racine.
 *
 * On ne demande d'écrire que ce qui s'écrit : une réponse à saisir est
 * toujours un entier ou une fraction. Les antécédents irrationnels (±√5)
 * n'apparaissent que dans « combien ? », où on les compte sans les écrire.
 */
(function () {
  'use strict';

  var P = MathsProgrammes, op = P.op;

  function m(t) { return '\\(' + t + '\\)'; }
  function min(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function exprTex(ops) { return P.tex(P.noeuds(ops)[ops.length]); }
  function vTex(V) { return P.tex(V.a); }
  function a(ops, t) { return ops.some(function (o) { return o.t === t; }); }
  function raisonnable(V) { return !!V.q && V.q.d <= 12 && Math.abs(V.q.n) <= 150; }
  function reponseDe(V) { return V.q.d === 1 ? V.q.n : { n: V.q.n, d: V.q.d }; }

  /* ----------------------------------------------------------------------- */
  /* Les fonctions de chaque palier                                           */
  /* ----------------------------------------------------------------------- */
  var AFFINE = ['add', 'sub', 'mul'];
  // une seule barre de fraction par expression : pas de fractions empilées
  function sobre(ops) { return ops.filter(function (o) { return o.t === 'div' || o.t === 'inverse'; }).length <= 1; }
  function tire(rnd, palier, pour) {
    var o = options(palier, pour), garde = o.garde;
    o.garde = function (ops) { return sobre(ops) && (!garde || garde(ops)); };
    return P.alea(rnd, o);
  }
  function options(palier, pour) {
    if (palier <= 1) return { min: 2, max: 3, types: AFFINE, facteurs: [2, 3, 4, 5] };
    if (palier === 2) {
      return pour === 'antecedent'
        ? { min: 2, max: 3, types: ['add', 'sub', 'mul', 'div', 'oppose', 'inverse'] }
        : { min: 2, max: 3, types: ['add', 'sub', 'mul', 'carre', 'oppose', 'inverse'] };
    }
    if (palier === 3) {
      return { min: 2, max: 3, types: ['add', 'sub', 'mul', 'div', 'carre', 'oppose'],
                           garde: function (o) { return a(o, 'carre'); } };
    }
    return { min: 2, max: 3, types: ['add', 'sub', 'mul', 'div', 'carre', 'oppose', 'inverse', 'racine'],
                         garde: function (o) { return a(o, 'racine') || a(o, 'inverse'); } };
  }

  /* ----------------------------------------------------------------------- */
  /* Image                                                                    */
  /* ----------------------------------------------------------------------- */
  var NOMBRES = {
    1: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    2: [-9, -8, -7, -6, -5, -4, -3, -2, -1],
    3: [-9, -8, -7, -6, -5, -4, -3, -2, -1, -5, -4, -3, -2, 2, 3, 4, 5],
    4: [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 18, 20, 25, 27, 32, 36]
  };
  // un nombre dont l'image existe et s'écrit en fraction raisonnable
  function nombreCalculable(rnd, ops, palier) {
    var trouve = null;
    rnd.melange(NOMBRES[palier]).some(function (c) {
      var I = P.image(ops, P.entier(c));
      if (!I.resultat || !I.vals.every(raisonnable)) return false;
      trouve = { x: c, I: I };
      return true;
    });
    return trouve;
  }
  function fImage(rnd, palier) {
    var ops = tire(rnd, palier, 'image'), T = nombreCalculable(rnd, ops, palier);
    if (!T) return null;
    var x0 = T.x, I = T.I, fa = 'f(' + x0 + ')';
    var lignes = [];
    I.lignes.forEach(function (L) { var t = P.tex(L); if (lignes[lignes.length - 1] !== t) lignes.push(t); });
    var etapes = ['Calculer l\'image de ' + m(String(x0)) + ', c\'est calculer ' + m(fa) + ' : on remplace \\(x\\) par ' +
                  (x0 < 0 ? m('(' + x0 + ')') + ' — entre parenthèses, car il est négatif.' : m(String(x0)) + '.')];
    if (lignes.length === 1) etapes.push('On écrit le calcul : ' + m(fa + ' = ' + lignes[0]) + ' — il n\'y a rien de plus à simplifier.');
    lignes.slice(0, -1).forEach(function (t, i) {
      etapes.push((i === 0 ? 'On écrit le calcul : ' : 'On calcule, en respectant les priorités : ') + m(fa + ' = ' + t) + '.');
    });
    etapes.push('<b>\\(' + fa + ' = ' + vTex(I.resultat) + '\\)</b>');
    var fraction = I.resultat.q.d !== 1;
    return {
      enonce: 'Soit \\(f\\) la fonction définie par l\'expression ci-dessous. Calcule l\'image de ' + m(String(x0)) + ' par \\(f\\).' +
              (fraction || palier >= 2 && a(ops, 'inverse') ? ' <em>(Valeur exacte : une fraction si besoin.)</em>' : ''),
      tex: 'f(x) = ' + exprTex(ops),
      type: 'nombre', reponse: reponseDe(I.resultat),
      etapes: etapes,
      indices: ['Remplace \\(x\\) par ' + (x0 < 0 ? '(' + P.ecritK(x0) + '), avec ses parenthèses' : String(x0)) + ' — partout où il apparaît.',
                'Respecte les priorités : parenthèses, puis carrés, puis multiplications et divisions, puis additions.'],
      duree: 45 + 15 * ops.length
    };
  }

  /* ----------------------------------------------------------------------- */
  /* Antécédents : la remontée du programme                                   */
  /* ----------------------------------------------------------------------- */
  function commentDefaire(o) {
    switch (o.t) {
      case 'add': return 'on soustrait ' + o.k;
      case 'sub': return 'on ajoute ' + o.k;
      case 'mul': return 'on divise par ' + (o.k < 0 ? '(' + P.ecritK(o.k) + ')' : o.k);
      case 'div': return 'on multiplie par ' + o.k;
      case 'oppose': return 'on prend l\'opposé';
      case 'inverse': return 'on prend l\'inverse';
      case 'racine': return 'on élève au carré';
    }
    return '';
  }
  /* Les lignes de la résolution de f(x) = k. Chaque ligne défait UNE
     opération et écrit l'équation obtenue. */
  function remontee(ops, K, A) {
    var N = P.noeuds(ops), n = ops.length, kt = vTex(K);
    var et = ['Chercher les antécédents de ' + m(kt) + ', c\'est résoudre l\'équation ' + m(P.tex(N[n]) + ' = ' + kt) +
              '. On <b>défait</b> les opérations, de la dernière à la première.'];
    for (var i = n; i >= 1; i--) {
      if (!A.niveaux[i].length) break;
      var o = ops[i - 1], gauche = P.tex(N[i - 1]);
      var dit = A.pas[i].map(function (d) {
        var w = vTex(d.de);
        if (d.cas === 'deux') return 'deux nombres ont pour carré ' + m(w) + ' : ' + m(vTex(d.vals[0])) + ' et ' + m(vTex(d.vals[1]));
        if (d.cas === 'un') return 'seul 0 a pour carré 0';
        if (d.cas === 'carreNeg') return 'aucun nombre n\'a pour carré ' + m(w) + ', car un carré n\'est jamais négatif';
        if (d.cas === 'inverseNul') return 'aucun nombre n\'a pour inverse 0';
        if (d.cas === 'racineNeg') return 'aucun nombre n\'a pour racine carrée ' + m(w) + ', car une racine carrée n\'est jamais négative';
        return commentDefaire(o);
      }).filter(function (s, j, t) { return t.indexOf(s) === j; });
      var ligne = 'On défait « ' + min(P.phrase(o)) + ' » : ' + dit.join(' ; ') + '.';
      if (A.niveaux[i - 1].length) {
        ligne += ' ' + A.niveaux[i - 1].map(function (V) { return m(gauche + ' = ' + vTex(V)); }).join(' ou ');
      } else ligne += ' L\'équation n\'a pas de solution.';
      et.push(ligne);
    }
    return et;
  }
  function ensembleTex(sols) { return sols.length ? '\\{' + sols.map(vTex).join(' \\,; ') + '\\}' : '\\varnothing'; }
  function ensembleTxt(sols) { return sols.length ? '{' + sols.map(function (V) { return P.txt(V.a); }).join(' ; ') + '}' : '∅'; }
  function conclusion(K, sols) {
    var kt = m(vTex(K));
    if (!sols.length) return kt + ' n\'a aucun antécédent par \\(f\\)';
    if (sols.length === 1) return 'L\'antécédent de ' + kt + ' par \\(f\\) est ' + m(vTex(sols[0]));
    return 'Les antécédents de ' + kt + ' par \\(f\\) sont ' + m(vTex(sols[0])) + ' et ' + m(vTex(sols[1]));
  }
  var IND_ANT = ['Un antécédent de k est un nombre x tel que f(x) = k : écris cette équation.',
                 'Défais les opérations une à une, en commençant par la dernière effectuée.'];

  // P1 et P2 : l'antécédent est unique par construction (pas de carré)
  function fAntecedent(rnd, palier) {
    var ops = tire(rnd, palier, 'antecedent'), K = null, A = null;
    for (var essai = 0; essai < 30 && !K; essai++) {
      var k;
      if (palier <= 1) {
        var I = P.image(ops, P.entier(rnd.entier(1, 9)));
        if (!I.resultat || I.resultat.q.d !== 1) continue;
        k = I.resultat.q.n;
      } else k = rnd.entier(-9, 9);
      var B = P.antecedents(ops, P.entier(k));
      if (B.sols.length !== 1 || !B.niveaux.every(function (L) { return L.every(raisonnable); })) continue;
      if (Math.abs(k) > 99 || Math.abs(B.sols[0].v) > 60) continue;
      K = P.entier(k); A = B;
    }
    if (!K) return null;
    var s = A.sols[0];
    return {
      enonce: 'Soit \\(f\\) la fonction définie par l\'expression ci-dessous. Détermine l\'antécédent de ' + m(vTex(K)) + ' par \\(f\\).' +
              (palier >= 2 ? ' <em>(Valeur exacte : une fraction si besoin.)</em>' : ''),
      tex: 'f(x) = ' + exprTex(ops),
      type: 'nombre', reponse: reponseDe(s),
      etapes: remontee(ops, K, A).concat([
        'On vérifie en calculant l\'image de ' + m(vTex(s)) + ' : on retrouve bien ' + m(vTex(K)) + '.',
        '<b>' + conclusion(K, A.sols) + '.</b>'
      ]),
      indices: IND_ANT, duree: 60 + 15 * ops.length
    };
  }

  /* Un nombre k qui a exactement `combien` antécédents. `exacts` : ils doivent
     tous s'écrire en fraction (on va demander de les saisir). */
  function chercheK(rnd, ops, combien, exacts) {
    var ks = [], trouve = null;
    for (var k = -20; k <= 40; k++) ks.push(k);
    rnd.melange(ks).some(function (k) {
      var A = P.antecedents(ops, P.entier(k));
      if (A.sols.length !== combien) return false;
      if (exacts && !A.niveaux.every(function (L) { return L.every(raisonnable); })) return false;
      if (A.sols.some(function (V) { return Math.abs(V.v) > 60; })) return false;
      trouve = { K: P.entier(k), A: A };
      return true;
    });
    return trouve;
  }
  function cible(rnd, palier) { return rnd.choix(palier === 3 ? [2, 2, 2, 1, 0] : [1, 1, 2, 0, 0]); }

  // P3 et P4 : tous les antécédents, sous forme d'ensemble
  function fEnsemble(rnd, palier) {
    var ops = tire(rnd, palier, 'ensemble'), T = chercheK(rnd, ops, cible(rnd, palier), true);
    if (!T) return null;
    var sols = T.A.sols;
    return {
      enonce: 'Soit \\(f\\) la fonction définie par l\'expression ci-dessous. Détermine <strong>tous</strong> les antécédents de ' +
              m(vTex(T.K)) + ' par \\(f\\), et écris leur ensemble — par exemple {−4 ; 2}, {3}, ou ∅ s\'il n\'y en a aucun.',
      tex: 'f(x) = ' + exprTex(ops),
      type: 'intervalle', reponse: ensembleTxt(sols),
      morceaux: sols.map(function (V) { return { a: V.v, b: V.v, oa: false, ob: false }; }),
      etapes: remontee(ops, T.K, T.A).concat(['<b>' + conclusion(T.K, sols) + ' : \\(S = ' + ensembleTex(sols) + '\\).</b>']),
      indices: IND_ANT.concat(['Un carré se défait en deux nombres opposés… s\'il est positif. Un inverse ne vaut jamais 0, une racine carrée n\'est jamais négative.']),
      duree: 75 + 15 * ops.length
    };
  }

  var COMBIEN = ['Aucun', 'Un seul', 'Deux'];
  function fCombien(rnd, palier) {
    var ops = tire(rnd, palier, 'ensemble'), T = chercheK(rnd, ops, cible(rnd, palier), false);
    if (!T) return null;
    var sols = T.A.sols;
    return {
      enonce: 'Soit \\(f\\) la fonction définie par l\'expression ci-dessous. Combien le nombre ' + m(vTex(T.K)) +
              ' a-t-il d\'antécédents par \\(f\\) ?',
      tex: 'f(x) = ' + exprTex(ops),
      type: 'qcm', choix: COMBIEN, correct: sols.length,
      etapes: remontee(ops, T.K, T.A).concat(['<b>' + conclusion(T.K, sols) + ' : ' + COMBIEN[sols.length].toLowerCase() + '.</b>']),
      indices: IND_ANT.concat(['Un nombre positif est le carré de deux nombres opposés ; 0 d\'un seul ; un négatif d\'aucun.']),
      duree: 75
    };
  }

  /* ----------------------------------------------------------------------- */
  /* Le vocabulaire : f(a) = b                                                */
  /* ----------------------------------------------------------------------- */
  function fVocabulaire(rnd, palier) {
    var ops = tire(rnd, palier, 'image'), T = null;
    rnd.melange([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 25]).some(function (c) {
      var I = P.image(ops, P.entier(c));
      if (!I.resultat || !I.resultat.q || I.resultat.q.d !== 1) return false;
      var b = I.resultat.q.n;
      if (b === c || Math.abs(b) > 99) return false;
      var J = P.image(ops, P.entier(b));                 // f(b) = a rendrait les quatre phrases vraies
      if (J.resultat && Math.abs(J.resultat.v - c) < 1e-9) return false;
      T = { a: c, b: b };
      return true;
    });
    if (!T) return null;
    var A = m(String(T.a)), B = m(String(T.b));
    var PHRASES = [
      { t: B + ' est l\'image de ' + A + ' par \\(f\\).', vrai: true },
      { t: A + ' est l\'image de ' + B + ' par \\(f\\).', vrai: false },
      { t: A + ' est un antécédent de ' + B + ' par \\(f\\).', vrai: true },
      { t: B + ' est un antécédent de ' + A + ' par \\(f\\).', vrai: false }
    ];
    var ph = rnd.choix(PHRASES), eg = m('f(' + T.a + ') = ' + T.b);
    return {
      enonce: 'Pour la fonction \\(f\\) ci-dessous, on a calculé ' + eg + '. Vrai ou faux ? « ' + ph.t + ' »',
      tex: 'f(x) = ' + exprTex(ops),
      type: 'vraifaux', correct: ph.vrai ? 0 : 1,
      etapes: [
        (ph.vrai ? '<b>Vrai.</b> ' : '<b>Faux.</b> ') + 'Dans ' + eg + ', le nombre entre parenthèses est celui dont on part ; le résultat est son image.',
        'L\'<b>image</b> est le résultat du calcul : l\'image de ' + A + ' est ' + B + '.',
        'Un <b>antécédent</b> est un nombre de départ : ' + A + ' est un antécédent de ' + B + '.',
        '<b>' + B + ' est l\'image de ' + A + ', et ' + A + ' est un antécédent de ' + B + '.</b>'
      ],
      indices: ['Dans f(a) = b, a est le nombre de départ et b le résultat.',
                'Image = résultat ; antécédent = nombre de départ.'],
      duree: 40
    };
  }

  var FORMES = {
    1: [fImage, fImage, fAntecedent],
    2: [fImage, fImage, fAntecedent, fAntecedent, fVocabulaire],
    3: [fImage, fEnsemble, fEnsemble, fCombien, fVocabulaire],
    4: [fImage, fEnsemble, fEnsemble, fCombien, fVocabulaire]
  };

  MathsExos.register({
    id: 'image-antecedents',
    competence: 'fn-antecedents',
    level: '2nde',
    titre: 'Image et antécédents par le calcul',
    paliers: 4,

    genere: function (rnd, palier) {
      var p = Math.max(1, Math.min(4, palier || 1));
      for (var essai = 0; essai < 200; essai++) {
        var q = rnd.choix(FORMES[p])(rnd, p);
        if (q) return q;
      }
      // filet, jamais atteint en pratique : l'image de 3 par 2x + 3
      return {
        enonce: 'Soit \\(f\\) la fonction définie par l\'expression ci-dessous. Calcule l\'image de \\(3\\) par \\(f\\).',
        tex: 'f(x) = 2x + 3', type: 'nombre', reponse: 9,
        etapes: ['On remplace \\(x\\) par \\(3\\).', '\\(f(3) = 2 \\times 3 + 3\\)', '<b>\\(f(3) = 9\\)</b>'],
        indices: ['Remplace \\(x\\) par 3.'], duree: 45
      };
    }
  });
})();
