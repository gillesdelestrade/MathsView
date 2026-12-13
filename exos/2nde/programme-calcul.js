/*
 * programme-calcul — du programme de calcul à l'expression de f(x), et retour
 * (leçon 2nde « Programme de calcul et expression de f(x) »).
 *
 * Un programme est une chaîne d'opérations appliquées l'une après l'autre au
 * nombre choisi ; js/programmes-base.js sait en écrire l'expression, avec les
 * parenthèses là où il en faut. Ce générateur ne fait que poser la question :
 *
 *   — « expression »  le programme est donné, on choisit f(x) (QCM) ;
 *   — « programme »   f(x) est donnée, on choisit le programme (QCM, écrit en
 *                     toutes lettres) ;
 *   — « applique »    on applique le programme à un nombre (valeur exacte) ;
 *   — « ordre »       quelle est la première, ou la dernière, opération ?
 *   — « vraifaux »    ce programme correspond-il à cette expression ?
 *
 * Les paliers :
 *   P1  deux opérations parmi + − × ;
 *   P2  le carré et l'opposé entrent, 2 ou 3 opérations, nombres négatifs ;
 *   P3  l'inverse et la division (barre de fraction), résultats en fractions ;
 *   P4  la racine carrée, 3 ou 4 opérations.
 *
 * Les leurres sont de VRAIS programmes : les mêmes opérations dans un autre
 * ordre (ce sont les parenthèses oubliées : 2x + 3 au lieu de 2(x + 3)), ou
 * une opération confondue avec sa voisine (opposé / inverse, carré / double,
 * ajouter / soustraire). Chacun porte sa fonction : un leurre égal à la bonne
 * réponse — « × 2 puis opposé » et « × (−2) » — est écarté, et deux leurres
 * ne sont jamais la même fonction.
 */
(function () {
  'use strict';

  var P = MathsProgrammes, op = P.op;

  function m(t) { return '\\(' + t + '\\)'; }
  function min(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function exprTex(ops) { return P.tex(P.noeuds(ops)[ops.length]); }
  // « Multiplier par 2, puis ajouter 3 »
  function progLigne(ops) {
    return ops.map(function (o, i) { return i ? min(P.phrase(o)) : P.phrase(o); }).join(', puis ');
  }
  // le programme en liste, comme dans un énoncé
  function progListe(ops) {
    return '<br>• Choisir un nombre' + ops.map(function (o) { return '<br>• ' + P.phrase(o); }).join('');
  }
  function a(ops, t) { return ops.some(function (o) { return o.t === t; }); }

  /* ----------------------------------------------------------------------- */
  /* Deux programmes donnent-ils la même fonction ?                           */
  /* ----------------------------------------------------------------------- */
  // Là où l'un des deux n'est pas défini, on ne tranche pas : (√x)² et x sont
  // tenus pour égaux, et ne seront donc jamais opposés dans un QCM.
  var XS = [-3.5, -1.25, 0.5, 1.75, 2.5, 4.25, 7.5];
  function memes(o1, o2) {
    var f = P.fonction(o1), g = P.fonction(o2);
    for (var i = 0; i < XS.length; i++) {
      var u = f(XS[i]), v = g(XS[i]);
      if (isNaN(u) || isNaN(v)) continue;
      if (Math.abs(u - v) > 1e-9 * Math.max(1, Math.abs(u))) return false;
    }
    return true;
  }

  /* ----------------------------------------------------------------------- */
  /* Les leurres                                                              */
  /* ----------------------------------------------------------------------- */
  var TYPES = {
    1: ['add', 'sub', 'mul'],
    2: ['add', 'sub', 'mul', 'carre', 'oppose'],
    3: ['add', 'sub', 'mul', 'div', 'carre', 'oppose', 'inverse'],
    4: ['add', 'sub', 'mul', 'div', 'carre', 'oppose', 'inverse', 'racine']
  };
  function groupe(t) { return t === 'add' || t === 'sub' ? 'A' : t === 'mul' || t === 'div' ? 'M' : t; }
  // un programme qui s'écrit proprement : ni deux additions de suite, ni
  // fractions empilées, ni deux fois la même opération d'affilée
  function propre(ops) {
    for (var i = 1; i < ops.length; i++) {
      var p = ops[i - 1].t, t = ops[i].t;
      if (groupe(p) === groupe(t)) return false;
      if ((p === 'inverse' && t === 'div') || (p === 'div' && t === 'inverse')) return false;
    }
    return true;
  }
  function permutations(ops) {
    var out = [];
    (function rec(reste, pris) {
      if (!reste.length) { out.push(pris); return; }
      reste.forEach(function (o, i) { rec(reste.slice(0, i).concat(reste.slice(i + 1)), pris.concat([o])); });
    })(ops, []);
    return out;
  }
  // l'opération que l'on confond avec o
  function voisines(o) {
    switch (o.t) {
      case 'add': return [op('sub', o.k)].concat(o.k >= 2 ? [op('mul', o.k)] : []);
      case 'sub': return [op('add', o.k)].concat(o.k >= 2 ? [op('div', o.k)] : []);
      case 'mul': return [op('mul', -o.k), op('add', Math.abs(o.k)), op('div', Math.abs(o.k))];
      case 'div': return [op('mul', o.k), op('sub', o.k)];
      case 'carre': return [op('mul', 2), op('racine')];
      case 'oppose': return [op('inverse')];
      case 'inverse': return [op('oppose')];
      case 'racine': return [op('carre'), op('div', 2)];
    }
    return [];
  }
  function confusions(ops, palier) {
    var out = [];
    ops.forEach(function (o, i) {
      voisines(o).forEach(function (v) {
        if (TYPES[palier].indexOf(v.t) < 0) return;
        var c = ops.slice(); c[i] = v;
        out.push(c);
      });
    });
    return out;
  }
  /* Trois leurres : d'abord les autres ordres (deux au plus, pour laisser la
     place à une confusion), puis les confusions, puis ce qui reste. */
  function leurres(rnd, ops, palier) {
    var ok = [];
    function essaie(c) {
      if (ok.length === 3 || !propre(c) || memes(c, ops)) return false;
      if (ok.some(function (d) { return memes(c, d); })) return false;
      ok.push(c);
      return true;
    }
    var perms = rnd.melange(permutations(ops)), conf = rnd.melange(confusions(ops, palier)), n = 0;
    perms.forEach(function (c) { if (n < 2 && essaie(c)) n++; });
    conf.forEach(essaie);
    perms.forEach(essaie);
    conf.forEach(function (c) { rnd.melange(permutations(c)).forEach(essaie); });
    return ok.length === 3 ? ok : null;
  }

  /* ----------------------------------------------------------------------- */
  /* La correction : le résultat après chaque opération                       */
  /* ----------------------------------------------------------------------- */
  function remarque(N, i) {
    var o = N[i], prec = N[i - 1];
    var somme = prec.t === 'add' || prec.t === 'sub';
    var moins = prec.t === 'oppose' || (prec.t === 'mul' && prec.k < 0);
    if (o.t === 'mul' && (somme || moins)) return ' — on multiplie <b>tout</b> le résultat précédent : il faut des parenthèses.';
    if (o.t === 'carre' && prec.t !== 'x') return ' — c\'est <b>tout</b> le résultat précédent qui est élevé au carré : il faut des parenthèses.';
    if (o.t === 'oppose' && (somme || moins)) return ' — l\'opposé de <b>tout</b> le résultat précédent : il faut des parenthèses.';
    if (o.t === 'div') return ' — tout le résultat précédent passe au-dessus de la barre de fraction.';
    if (o.t === 'inverse') return ' — l\'inverse de A, c\'est 1 divisé par A : tout le résultat précédent passe sous la barre.';
    if (o.t === 'racine') return ' — tout le résultat précédent passe sous la racine.';
    return '.';
  }
  function construction(ops) {
    var N = P.noeuds(ops);
    return ops.map(function (o, i) { return P.phrase(o) + ' : ' + m(P.tex(N[i + 1])) + remarque(N, i + 1); });
  }
  var IND = ['Écris le résultat après chaque opération, une par une, en partant de x.',
             'Une opération porte sur <b>tout</b> le résultat précédent : d\'où les parenthèses, ou la barre de fraction.'];

  /* ----------------------------------------------------------------------- */
  /* Les cinq formes                                                          */
  /* ----------------------------------------------------------------------- */
  function fExpression(rnd, ops, palier) {
    var L = leurres(rnd, ops, palier);
    if (!L) return null;
    var juste = exprTex(ops), choix = rnd.melange([juste].concat(L.map(exprTex)));
    if (choix.some(function (c, i) { return choix.indexOf(c) !== i; })) return null;
    return {
      enonce: 'On considère ce programme de calcul :' + progListe(ops) +
              '<br>On note \\(x\\) le nombre choisi et \\(f(x)\\) le résultat. Quelle est l\'expression de \\(f(x)\\) ?',
      type: 'qcm', choix: choix.map(m), correct: choix.indexOf(juste),
      etapes: ['On part du nombre choisi, \\(x\\), et on écrit le résultat après chaque opération.']
        .concat(construction(ops)).concat(['<b>\\(f(x) = ' + juste + '\\)</b>']),
      indices: IND, duree: 50 + 15 * ops.length
    };
  }

  function fProgramme(rnd, ops, palier) {
    var L = leurres(rnd, ops, palier);
    if (!L) return null;
    var juste = progLigne(ops) + '.', choix = rnd.melange([juste].concat(L.map(function (c) { return progLigne(c) + '.'; })));
    return {
      enonce: 'On choisit un nombre \\(x\\). Quel programme de calcul donne ce résultat ?',
      tex: 'f(x) = ' + exprTex(ops),
      type: 'qcm', choix: choix, correct: choix.indexOf(juste),
      etapes: ['Pour calculer \\(f(x)\\), on part de \\(x\\) et on suit les priorités : ce qui est le plus « à l\'intérieur » se calcule en premier.']
        .concat(construction(ops)).concat(['<b>' + juste + '</b>']),
      indices: ['Imagine que tu remplaces x par un nombre : quel calcul fais-tu en premier ?',
                'La dernière opération effectuée est la plus « à l\'extérieur » de l\'expression.'],
      duree: 50 + 15 * ops.length
    };
  }

  function fApplique(rnd, ops, palier) {
    var cands = palier === 1 ? [1, 2, 3, 4, 5, 6, 7, 8, 9]
              : palier === 2 ? [-6, -5, -4, -3, -2, -1, -6, -5, -4, -3, -2, -1, 2, 3, 5]
              : [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 20, 25];
    var x0 = null, I = null;
    rnd.melange(cands).some(function (c) {
      var J = P.image(ops, P.entier(c)), r = J.resultat;
      if (!r || !r.q || r.q.d > 30 || Math.abs(r.q.n) > 500) return false;
      if (J.vals.some(function (V) { return !V.q || V.q.d > 30 || Math.abs(V.q.n) > 500; })) return false;
      x0 = c; I = J;
      return true;
    });
    if (x0 === null) return null;
    var r = I.resultat.q, etapes = ['On part de ' + m(String(x0)) + ' et on effectue les opérations dans l\'ordre du programme.'];
    ops.forEach(function (o, i) {
      var calc = P.tex({ t: o.t, k: o.k, e: I.vals[i].a }), res = P.tex(I.vals[i + 1].a);
      etapes.push(P.phrase(o) + ' : ' + m(calc === res ? res : calc + ' = ' + res) + '.');
    });
    etapes.push('<b>Le résultat est ' + m(P.tex(I.resultat.a)) + '.</b>');
    return {
      enonce: 'On applique ce programme de calcul au nombre ' + m(String(x0)) + ' :' + progListe(ops) +
              '<br>Quel résultat obtient-on ?' + (palier >= 3 ? ' <em>(Valeur exacte : une fraction si besoin.)</em>' : ''),
      type: 'nombre', reponse: r.d === 1 ? r.n : { n: r.n, d: r.d },
      etapes: etapes,
      indices: ['Fais une opération à la fois, et repars toujours du dernier résultat.',
                x0 < 0 ? 'Le nombre de départ est négatif : attention aux signes.'
                       : 'Chaque opération s\'applique au résultat précédent tout entier.'],
      duree: 40 + 15 * ops.length
    };
  }

  /* « Première » ou « dernière » opération. La question n'a de sens que si
     l'ordre est imposé : −1/x se lit aussi bien « inverse puis opposé »
     qu'« opposé puis inverse », et l'on ne pose alors pas la question. */
  function fOrdre(rnd, ops, palier) {
    var derniere = rnd.booleen(0.6), rang = derniere ? ops.length - 1 : 0;
    var cible = P.phrase(ops[rang]);
    var ambigu = permutations(ops).some(function (c) { return memes(c, ops) && P.phrase(c[rang]) !== cible; });
    if (ambigu) return null;
    var autres = [];
    function ajoute(s) { if (s !== cible && autres.indexOf(s) < 0) autres.push(s); }
    ops.forEach(function (o) { ajoute(P.phrase(o)); });
    rnd.melange(voisines(ops[rang]).filter(function (v) { return TYPES[palier].indexOf(v.t) >= 0; })).forEach(function (v) {
      if (autres.length < 3) ajoute(P.phrase(v));
    });
    rnd.melange(['Élever au carré', 'Prendre l\'opposé', 'Prendre l\'inverse']).forEach(function (s) { if (autres.length < 3) ajoute(s); });
    var choix = rnd.melange([cible].concat(autres.slice(0, 3)));
    return {
      enonce: 'Pour calculer l\'image d\'un nombre \\(x\\) par cette fonction, quelle est la <strong>' +
              (derniere ? 'dernière' : 'première') + '</strong> opération effectuée ?',
      tex: 'f(x) = ' + exprTex(ops),
      type: 'qcm', choix: choix, correct: choix.indexOf(cible),
      etapes: ['On retrouve le programme de calcul : on part de \\(x\\) et on suit les priorités.']
        .concat(construction(ops))
        .concat([(derniere ? 'La dernière opération est la plus « à l\'extérieur » de l\'expression : '
                           : 'La première opération est celle qui touche directement \\(x\\) : ') + '<b>' + min(cible) + '</b>.']),
      indices: ['Remplace x par un nombre simple, et regarde dans quel ordre tu fais les calculs.',
                derniere ? 'La dernière opération porte sur tout le reste de l\'expression.'
                         : 'La première opération est celle qui est collée à x.'],
      duree: 60
    };
  }

  function fVraiFaux(rnd, ops, palier) {
    var L = leurres(rnd, ops, palier);
    if (!L) return null;
    var vrai = rnd.booleen(0.5), juste = exprTex(ops), montre = vrai ? juste : exprTex(L[0]);
    if (!vrai && montre === juste) return null;
    return {
      enonce: 'Vrai ou faux ? Ce programme de calcul :' + progListe(ops) + '<br>correspond à la fonction :',
      tex: 'f(x) = ' + montre,
      type: 'vraifaux', correct: vrai ? 0 : 1,
      etapes: [(vrai ? '<b>Vrai.</b>' : '<b>Faux.</b>') + ' On écrit le résultat après chaque opération, en partant de \\(x\\).']
        .concat(construction(ops))
        .concat(['Le programme donne <b>\\(f(x) = ' + juste + '\\)</b>' +
                 (vrai ? ' : c\'est bien l\'expression proposée.' : ', et non l\'expression proposée.')]),
      indices: IND.concat(['Tu peux aussi tester avec un nombre : le programme et l\'expression doivent donner le même résultat.']),
      duree: 50 + 15 * ops.length
    };
  }

  /* ----------------------------------------------------------------------- */
  /* Les paliers                                                              */
  /* ----------------------------------------------------------------------- */
  function tire(rnd, palier) {
    if (palier <= 1) return P.alea(rnd, { min: 2, max: 2, types: TYPES[1], facteurs: [2, 3, 4, 5, 6] });
    if (palier === 2) return P.alea(rnd, { min: 2, max: 3, types: TYPES[2],
      garde: function (o) { return a(o, 'carre') || a(o, 'oppose'); } });
    if (palier === 3) return P.alea(rnd, { min: 2, max: 3, types: TYPES[3],
      garde: function (o) { return a(o, 'inverse') || a(o, 'div'); } });
    return P.alea(rnd, { min: 3, max: 4, types: TYPES[4], garde: function (o) { return a(o, 'racine'); } });
  }
  var FORMES = {
    1: [fExpression, fExpression, fProgramme, fApplique],
    2: [fExpression, fProgramme, fApplique, fVraiFaux],
    3: [fExpression, fProgramme, fApplique, fOrdre],
    4: [fExpression, fProgramme, fApplique, fOrdre, fVraiFaux]
  };

  MathsExos.register({
    id: 'programme-calcul',
    competence: 'fn-programme',
    level: '2nde',
    titre: 'Programme de calcul et expression',
    paliers: 4,

    genere: function (rnd, palier) {
      var p = Math.max(1, Math.min(4, palier || 1));
      for (var essai = 0; essai < 200; essai++) {
        var q = rnd.choix(FORMES[p])(rnd, tire(rnd, p), p);
        if (q) return q;
      }
      return fExpression(rnd, [op('mul', 2), op('add', 3)], 1);     // filet, jamais atteint en pratique
    }
  });
})();
