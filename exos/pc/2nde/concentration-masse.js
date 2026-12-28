/*
 * pc-concentration-masse — soluté, solvant, solution moléculaire ou ionique,
 * concentration en masse t = m ÷ V, saturation, et préparation d'une solution
 * par dissolution (leçon 2nde « Concentration en masse et dissolution »).
 *
 * Les formes suivent les trois volets de la leçon :
 *   P1  la solution : nommer le soluté, le solvant, le mélange ; dire si une
 *       solution est moléculaire ou ionique d'après son équation ; choisir la
 *       bonne équation de dissolution ; des vrai/faux de vocabulaire ;
 *   P2  t = m ÷ V : avec le volume en litres, puis en millilitres (à
 *       convertir), et la plus concentrée de trois solutions ;
 *   P3  m = t × V et V = m ÷ t, la saturation (tout se dissout-il ?) et la
 *       masse maximale qu'on peut dissoudre ;
 *   P4  les pièges et le protocole : t n'est pas ρ, l'unité d'un quotient de
 *       grammes par des millilitres, le geste suivant, la verrerie, la masse à
 *       peser pour une fiole jaugée.
 *
 * Les masses sont toujours construites comme t × V à partir de concentrations
 * et de volumes simples : les divisions tombent juste. Tout est écrit en
 * texte (pas de LaTeX), comme les autres générateurs de physique-chimie.
 */
(function () {
  'use strict';

  // un soluté : ses noms, sa formule, la nature de sa solution, ses ions [nombre, formule], sa solubilité (g/L)
  var SOLUTES = [
    { nom: 'sel', le: 'le sel', du: 'du sel', de: 'de sel', f: 'NaCl', nature: 'ionique', ions: [[1, 'Na⁺'], [1, 'Cl⁻']], s: 360 },
    { nom: 'glucose', le: 'le glucose', du: 'du glucose', de: 'de glucose', f: 'C₆H₁₂O₆', nature: 'moléculaire', s: 900 },
    { nom: 'saccharose', le: 'le saccharose', du: 'du saccharose', de: 'de saccharose', f: 'C₁₂H₂₂O₁₁', nature: 'moléculaire', s: 2000 },
    { nom: 'sulfate de cuivre', le: 'le sulfate de cuivre', du: 'du sulfate de cuivre', de: 'de sulfate de cuivre', f: 'CuSO₄', nature: 'ionique', ions: [[1, 'Cu²⁺'], [1, 'SO₄²⁻']], s: 200 },
    { nom: 'chlorure de potassium', le: 'le chlorure de potassium', du: 'du chlorure de potassium', de: 'de chlorure de potassium', f: 'KCl', nature: 'ionique', ions: [[1, 'K⁺'], [1, 'Cl⁻']], s: 340 },
    { nom: 'chlorure de calcium', le: 'le chlorure de calcium', du: 'du chlorure de calcium', de: 'de chlorure de calcium', f: 'CaCl₂', nature: 'ionique', ions: [[1, 'Ca²⁺'], [2, 'Cl⁻']] },
    { nom: 'chlorure de magnésium', le: 'le chlorure de magnésium', du: 'du chlorure de magnésium', de: 'de chlorure de magnésium', f: 'MgCl₂', nature: 'ionique', ions: [[1, 'Mg²⁺'], [2, 'Cl⁻']] },
    { nom: 'sulfate de sodium', le: 'le sulfate de sodium', du: 'du sulfate de sodium', de: 'de sulfate de sodium', f: 'Na₂SO₄', nature: 'ionique', ions: [[2, 'Na⁺'], [1, 'SO₄²⁻']] }
  ];
  var AVEC_SOLUBILITE = SOLUTES.filter(function (e) { return e.s; });
  var IONIQUES = SOLUTES.filter(function (e) { return e.nature === 'ionique'; }), MOLECULAIRES = SOLUTES.filter(function (e) { return e.nature === 'moléculaire'; });
  var T_LISTE = [2, 4, 5, 8, 10, 12, 20, 25, 40, 50, 80, 100];      // g/L
  var V_ML = [50, 100, 200, 250, 500], V_L = [0.5, 1, 1.5, 2];

  /* --- Les écritures ---------------------------------------------------- */
  function arr(v, dec) { var k = Math.pow(10, dec === undefined ? 4 : dec); return Math.round(v * k) / k; }
  function fmt(v) { return String(arr(v)).replace('.', ','); }
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function sansNeutre(f) { return f.replace(/[²³]?[⁺⁻]/g, ''); }
  function membre(ions, charge) { return ions.map(function (i) { return (i[0] > 1 ? i[0] + ' ' : '') + (charge ? i[1] : sansNeutre(i[1])) + '(aq)'; }).join(' + '); }
  function equation(e) { return e.f + '(s) → ' + (e.nature === 'ionique' ? membre(e.ions, true) : e.f + '(aq)'); }
  function litres(mL) { return fmt(mL / 1000); }

  /* ======================================================================= */
  /* P1 — la solution                                                        */
  /* ======================================================================= */
  function vocabulaire(rnd) {
    var e = rnd.choix(SOLUTES), m = rnd.choix([2, 5, 10, 20]), quoi = rnd.choix(['soluté', 'solvant', 'mélange']);
    var debut = p('On dissout ' + b(m + ' g ' + e.de) + ' dans de l\'eau : le solide disparaît, le liquide reste limpide.');
    var choix, bon, question;
    if (quoi === 'mélange') { question = 'Comment appelle-t-on le mélange homogène obtenu ?'; bon = 'une solution aqueuse'; choix = [bon, 'un soluté', 'un solvant', 'un corps pur']; }
    else { question = 'Quel est le ' + quoi + ' ?'; bon = quoi === 'soluté' ? e.le : 'l\'eau'; choix = [e.le, 'l\'eau', 'la solution', 'le bécher']; }
    choix = rnd.melange(choix);
    return { famille: 'vocabulaire', enonce: debut + p(question), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Le soluté est l\'espèce que l\'on dissout (ici ' + e.le + ') ; le solvant est le liquide dans lequel on dissout (ici l\'eau).',
                      'Le mélange homogène obtenu est une solution — aqueuse, puisque le solvant est l\'eau. Réponse : ' + b(bon) + '.'],
             indices: ['Qu\'est-ce qui est dissous ? Dans quoi ?'], duree: 40 };
  }
  function nature(rnd) {
    var e = rnd.choix(SOLUTES), dite = rnd.choix(['ionique', 'moléculaire']), vrai = dite === e.nature;
    return { famille: 'nature', enonce: p('L\'équation de dissolution ' + e.du + ' dans l\'eau est : ' + b(equation(e)) + '.') + p('Vrai ou faux : la solution obtenue est une solution ' + b(dite) + '.'),
             type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: [e.nature === 'ionique' ? 'À droite de la flèche, les espèces dissoutes portent des charges : ce sont des ions.' : 'À droite de la flèche, la molécule est restée entière, sans charge.',
                      (vrai ? b('Vrai.') : b('Faux.')) + ' La solution est ' + b(e.nature) + '.'],
             indices: ['Regarde les espèces notées (aq) : portent-elles une charge ?'], duree: 45 };
  }
  function choisirEquation(rnd) {
    var e = rnd.choix(SOLUTES), bon = equation(e), choix, enonce;
    if (e.nature === 'ionique') {
      var seuls = e.ions.map(function (i) { return [1, i[1]]; }), inverses = e.ions.map(function (i) { return [i[0], i[1].replace('⁺', '#').replace('⁻', '⁺').replace('#', '⁻')]; });
      var stoechio = e.ions.some(function (i) { return i[0] > 1; });
      choix = [bon, e.f + '(s) → ' + e.f + '(aq)', e.f + '(s) → ' + membre(e.ions, false), e.f + '(s) → ' + membre(stoechio ? seuls : inverses, true)];
      enonce = p(b(e.le.charAt(0).toUpperCase() + e.le.slice(1)) + ', de formule ' + b(e.f) + ', est un solide ionique constitué d\'ions ' + e.ions.map(function (i) { return i[1]; }).join(' et ') + '.');
    } else {
      choix = [bon, e.f + '(s) → ' + e.f + '(l)', e.f + '(aq) → ' + e.f + '(s)', e.f + '(s) → ' + e.f + '⁺(aq) + e⁻(aq)'];
      enonce = p(b(e.le.charAt(0).toUpperCase() + e.le.slice(1)) + ', de formule ' + b(e.f) + ', se dissout dans l\'eau sous forme de molécules.');
    }
    choix = rnd.melange(choix);
    return { famille: 'equation', enonce: enonce + p('Quelle est l\'équation de sa dissolution dans l\'eau ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: [e.nature === 'ionique' ? 'Un solide ionique se sépare en ses ions : on les écrit avec leur charge, suivis de (aq), en gardant autant d\'atomes de chaque sorte et une charge totale égale à zéro.'
                                             : 'Une molécule reste entière en se dissolvant : seul son état change, de solide (s) à dissous dans l\'eau (aq).',
                      'L\'équation est ' + b(bon) + '.'],
             indices: ['(s) : solide. (aq) : en solution aqueuse.', e.nature === 'ionique' ? 'Compte les atomes et les charges de chaque côté de la flèche.' : 'La molécule ne se casse pas.'], duree: 70 };
  }
  var NOTIONS_1 = [
    { q: 'dans l\'eau salée, le sel est le soluté et l\'eau est le solvant', vrai: true, d: 'Le sel est dissous (soluté) dans l\'eau (solvant).' },
    { q: 'une solution aqueuse est une solution dont le solvant est l\'eau', vrai: true, d: '« Aqueuse » vient de aqua, l\'eau.' },
    { q: 'dans une solution ionique, le soluté est dissous sous forme d\'ions', vrai: true, d: 'Par exemple NaCl(s) → Na⁺(aq) + Cl⁻(aq).' },
    { q: 'l\'eau sucrée est une solution ionique', vrai: false, d: 'Le sucre se dissout sous forme de molécules entières : c\'est une solution moléculaire.' },
    { q: 'on peut toujours dissoudre davantage de soluté dans une solution', vrai: false, d: 'Au-delà de la solubilité, le soluté ne se dissout plus : la solution est saturée.' },
    { q: 'la solubilité est la concentration en masse d\'une solution saturée', vrai: true, d: 'C\'est la plus grande concentration en masse que l\'on puisse atteindre.' }
  ];
  var NOTIONS_4 = [
    { q: 'la concentration en masse s\'exprime en g/L', vrai: true, d: 'Des grammes de soluté par litre de solution.' },
    { q: 'la concentration en masse est la masse de solvant contenue dans un litre de solution', vrai: false, d: 'C\'est la masse de soluté, pas de solvant, par litre de solution.' },
    { q: 'si l\'on double le volume d\'une solution en ajoutant de l\'eau, sa concentration en masse double', vrai: false, d: 'La masse de soluté n\'a pas changé et le volume a doublé : t = m ÷ V est divisée par deux.' },
    { q: 'deux solutions de même concentration en masse contiennent forcément la même masse de soluté', vrai: false, d: 'm = t × V : cela dépend aussi du volume.' },
    { q: 'la concentration en masse et la masse volumique d\'une solution sont la même grandeur', vrai: false, d: 't = m(soluté) ÷ V, alors que ρ = m(solution) ÷ V : la masse de toute la solution.' },
    { q: 'pour ajuster le niveau dans une fiole jaugée, on place le bas du ménisque sur le trait de jauge', vrai: true, d: 'L\'œil à hauteur du trait, le bas du ménisque posé dessus.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai.') : b('Faux.')) + ' ' + v.d, 'À retenir : t = m ÷ V, avec m la masse de soluté en g, V le volume de solution en L, t en g/L.'],
             indices: ['Soluté : ce qu\'on dissout. Solvant : ce dans quoi on dissout.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P2 — t = m ÷ V                                                          */
  /* ======================================================================= */
  function calculerT(rnd, enMl) {
    var e = rnd.choix(SOLUTES), t = rnd.choix(T_LISTE), mL = enMl ? rnd.choix(V_ML) : rnd.choix(V_L) * 1000, m = arr(t * mL / 1000);
    var et = enMl ? ['D\'abord le volume en litres : V = ' + mL + ' mL = ' + litres(mL) + ' L.'] : ['Le volume est déjà en litres : on peut diviser directement.'];
    et.push('t = m ÷ V = ' + fmt(m) + ' ÷ ' + litres(mL) + ' = ' + b(fmt(t) + ' g/L') + '.');
    return { famille: enMl ? 'calculer-t-mL' : 'calculer-t', enonce: p('On dissout ' + b(fmt(m) + ' g ' + e.de) + ' dans de l\'eau et on obtient ' + b(enMl ? mL + ' mL' : litres(mL) + ' L') + ' de solution.') +
             p('Quelle est la concentration en masse de cette solution ?'),
             type: 'nombre', reponse: t, unite: 'g/L', etapes: et,
             indices: [enMl ? 'Convertis d\'abord le volume en litres : divise par 1 000.' : 'Dans le triangle, cache t : il reste m ÷ V.', 't = m ÷ V, avec V en litres.'], duree: enMl ? 80 : 60 };
  }
  function comparer(rnd) {
    var e = rnd.choix(SOLUTES), ts, vs, ms, k;
    do {
      ts = rnd.melange(T_LISTE).slice(0, 3); vs = [rnd.choix(V_ML), rnd.choix(V_ML), rnd.choix(V_ML)];
      ms = ts.map(function (t, i) { return arr(t * vs[i] / 1000); });
      k = ts.indexOf(Math.max.apply(null, ts));
    } while (ms[k] === Math.max.apply(null, ms) || vs[0] === vs[1] && vs[1] === vs[2]);      // la plus concentrée n'est pas celle qui contient le plus de soluté
    var noms = ['A', 'B', 'C'];
    return { famille: 'comparer', enonce: p('Trois solutions ' + e.de + ' :') + noms.map(function (n, i) { return p('Solution ' + n + ' : ' + b(fmt(ms[i]) + ' g') + ' dans ' + b(vs[i] + ' mL')); }).join('') +
             p('Laquelle est la plus concentrée ?'),
             type: 'qcm', choix: noms.map(function (n) { return 'Solution ' + n; }), correct: k,
             etapes: ['On calcule chaque concentration en masse, volume en litres : ' + noms.map(function (n, i) { return n + ' : ' + fmt(ms[i]) + ' ÷ ' + litres(vs[i]) + ' = ' + fmt(ts[i]) + ' g/L'; }).join(' ; ') + '.',
                      'La plus concentrée est la ' + b('solution ' + noms[k]) + ' (' + fmt(ts[k]) + ' g/L) — ce n\'est pas celle qui contient le plus de soluté.'],
             indices: ['La plus grande masse ne suffit pas : il faut la rapporter au volume.', 't = m ÷ V pour chacune.'], duree: 110 };
  }

  /* ======================================================================= */
  /* P3 — m = t × V, V = m ÷ t, la saturation                                */
  /* ======================================================================= */
  function calculerM(rnd) {
    var e = rnd.choix(SOLUTES), t = rnd.choix(T_LISTE), mL = rnd.choix(V_ML), m = arr(t * mL / 1000);
    return { famille: 'calculer-m', enonce: p('Une solution ' + e.de + ' a une concentration en masse ' + b('t = ' + fmt(t) + ' g/L') + '.') + p('Quelle masse ' + e.de + ' contient un volume ' + b('V = ' + mL + ' mL') + ' de cette solution ?'),
             type: 'nombre', reponse: m, unite: 'g',
             etapes: ['D\'abord le volume en litres : V = ' + mL + ' mL = ' + litres(mL) + ' L.', 'm = t × V = ' + fmt(t) + ' × ' + litres(mL) + ' = ' + b(fmt(m) + ' g') + '.'],
             indices: ['Dans le triangle, cache m : il reste t × V.', 'Le volume doit être en litres.'], duree: 80 };
  }
  function calculerV(rnd) {
    var e = rnd.choix(SOLUTES), t = rnd.choix(T_LISTE), mL = rnd.choix(V_ML), m = arr(t * mL / 1000), enMl = rnd.booleen();
    var et = ['V = m ÷ t = ' + fmt(m) + ' ÷ ' + fmt(t) + ' = ' + b(litres(mL) + ' L') + ' (des g divisés par des g/L donnent des L).'];
    et.push(enMl ? 'En millilitres : ' + litres(mL) + ' × 1 000 = ' + b(mL + ' mL') + '.' : 'Vérification : t × V = ' + fmt(t) + ' × ' + litres(mL) + ' = ' + fmt(m) + ' g.');
    return { famille: 'calculer-V', enonce: p('Une solution ' + e.de + ' a une concentration en masse ' + b('t = ' + fmt(t) + ' g/L') + '.') +
             p('Quel volume de cette solution contient ' + b('m = ' + fmt(m) + ' g') + ' ' + e.de + ' ? Réponds en ' + b(enMl ? 'mL' : 'L') + '.'),
             type: 'nombre', reponse: enMl ? mL : arr(mL / 1000), unite: enMl ? 'mL' : 'L', etapes: et,
             indices: ['Dans le triangle, cache V : il reste m ÷ t.', 'Le calcul donne des litres.'], duree: 90 };
  }
  function tirageSature(rnd) {
    var e = rnd.choix(AVEC_SOLUBILITE), mL = rnd.choix(V_ML), k = rnd.choix([0.5, 0.75, 1.25, 1.5, 2]);
    return { e: e, mL: mL, max: arr(e.s * mL / 1000), m: arr(e.s * k * mL / 1000) };
  }
  function debutSature(x) { return p('À 20 °C, la solubilité ' + x.e.du + ' dans l\'eau est ' + b('s = ' + x.e.s + ' g/L') + '.'); }
  function saturee(rnd) {
    var x = tirageSature(rnd), tout = x.m < x.max;
    return { famille: 'saturee', enonce: debutSature(x) + p('On veut dissoudre ' + b(fmt(x.m) + ' g ' + x.e.de) + ' pour obtenir ' + b(x.mL + ' mL') + ' de solution.') + p('Vrai ou faux : tout le soluté se dissout.'),
             type: 'vraifaux', correct: tout ? 0 : 1,
             etapes: ['La masse maximale que ' + x.mL + ' mL de solution peuvent contenir : m = s × V = ' + x.e.s + ' × ' + litres(x.mL) + ' = ' + fmt(x.max) + ' g.',
                      (tout ? b('Vrai.') + ' ' + fmt(x.m) + ' g, c\'est moins que ' + fmt(x.max) + ' g : tout se dissout.'
                            : b('Faux.') + ' ' + fmt(x.m) + ' g, c\'est plus que ' + fmt(x.max) + ' g : la solution est saturée et ' + fmt(arr(x.m - x.max)) + ' g restent au fond.')],
             indices: ['La solubilité est la concentration en masse maximale.', 'Calcule la masse maximale : s × V, avec V en litres.'], duree: 90 };
  }
  function masseMax(rnd) {
    var x = tirageSature(rnd);
    return { famille: 'm-max', enonce: debutSature(x) + p('Quelle masse maximale ' + x.e.de + ' peut-on dissoudre pour obtenir ' + b(x.mL + ' mL') + ' de solution ?'),
             type: 'nombre', reponse: x.max, unite: 'g',
             etapes: ['La solubilité est la concentration en masse d\'une solution saturée : au mieux, t = s. Le volume en litres : ' + x.mL + ' mL = ' + litres(x.mL) + ' L.',
                      'm = s × V = ' + x.e.s + ' × ' + litres(x.mL) + ' = ' + b(fmt(x.max) + ' g') + '.'],
             indices: ['Au maximum, la concentration en masse vaut la solubilité.', 'm = s × V, avec V en litres.'], duree: 80 };
  }

  /* ======================================================================= */
  /* P4 — les pièges et le protocole                                         */
  /* ======================================================================= */
  function piegeRho(rnd) {
    var t = rnd.choix([20, 40, 50, 80, 100]), mL = rnd.choix([100, 200, 250, 500]), m = arr(t * mL / 1000), ms = arr(mL * (1 + 0.0007 * t), 1);
    return { famille: 'piege-rho', enonce: p(b(mL + ' mL') + ' d\'eau salée ont une masse de ' + b(fmt(ms) + ' g') + ' et contiennent ' + b(fmt(m) + ' g') + ' de sel dissous.') + p('Quelle est la concentration en masse en sel de cette eau salée ?'),
             type: 'nombre', reponse: t, unite: 'g/L',
             etapes: ['La concentration en masse ne regarde que le soluté : t = m(sel) ÷ V = ' + fmt(m) + ' ÷ ' + litres(mL) + ' = ' + b(fmt(t) + ' g/L') + '.',
                      'Le piège : ' + fmt(ms) + ' ÷ ' + litres(mL) + ' = ' + fmt(arr(ms / mL * 1000, 1)) + ' g/L est la masse volumique ρ de la solution (la masse de toute la solution par litre), pas t.'],
             indices: ['Quelle masse faut-il prendre : celle du sel, ou celle de toute la solution ?', 't = m(soluté) ÷ V(solution), V en litres.'], duree: 90 };
  }
  function piegeFormule(rnd) {
    var quoi = rnd.choix(['t', 'rho']), choix = ['m(soluté) ÷ V(solution)', 'm(solution) ÷ V(solution)', 'm(soluté) ÷ m(solution)', 'V(solution) ÷ m(soluté)'];
    var bon = quoi === 't' ? choix[0] : choix[1];
    choix = rnd.melange(choix);
    return { famille: 'piege-formule', enonce: p('Une solution de volume V(solution) a une masse m(solution). Elle contient une masse m(soluté) de soluté dissous.') +
             p('Quel quotient donne ' + b(quoi === 't' ? 'la concentration en masse du soluté' : 'la masse volumique de la solution') + ' ?'),
             type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['La concentration en masse : t = m(soluté) ÷ V(solution). La masse volumique : ρ = m(solution) ÷ V(solution).',
                      'Les deux s\'expriment en g/L, mais ce ne sont pas les mêmes masses. Ici : ' + b(bon) + '.'],
             indices: ['Soluté seul, ou solution entière ?'], duree: 50 };
  }
  function piegeUnite(rnd) {
    var e = rnd.choix(SOLUTES), t = rnd.choix(T_LISTE), mL = rnd.choix(V_ML), m = arr(t * mL / 1000), q = arr(m / mL, 6);
    var choix = rnd.melange(['g/mL', 'g/L', 'mL/g', 'L/g']);
    return { famille: 'piege-unite', enonce: p('Un élève dissout ' + b(fmt(m) + ' g ' + e.de) + ' dans une fiole jaugée de ' + b(mL + ' mL') + '. Il écrit : « t = ' + fmt(m) + ' ÷ ' + mL + ' = ' + String(q).replace('.', ',') + ' ».') +
             p('Quelle unité doit-il écrire après ce nombre ?'),
             type: 'qcm', choix: choix, correct: choix.indexOf('g/mL'),
             etapes: ['Il a divisé des grammes par des millilitres : son résultat est en ' + b('g/mL') + '.',
                      'Pour des g/L, on convertit d\'abord : ' + mL + ' mL = ' + litres(mL) + ' L, puis t = ' + fmt(m) + ' ÷ ' + litres(mL) + ' = ' + fmt(t) + ' g/L — mille fois plus.'],
             indices: ['L\'unité du résultat suit le calcul : des g divisés par des…'], duree: 60 };
  }
  var GESTES = ['calculer la masse de soluté à peser', 'peser le soluté dans une coupelle', 'verser le soluté dans la fiole jaugée avec un entonnoir', 'ajouter de l\'eau distillée jusqu\'aux deux tiers de la fiole',
                'boucher et agiter jusqu\'à dissolution complète', 'compléter à l\'eau distillée jusqu\'au trait de jauge', 'boucher et agiter une dernière fois'];
  function protocoleSuite(rnd) {
    var k = rnd.entier(0, GESTES.length - 2), bon = GESTES[k + 1];
    var autres = GESTES.filter(function (g, i) { return i !== k && i !== k + 1 && !(/^boucher/.test(g) && /^boucher/.test(bon)); });
    var choix = rnd.melange([bon].concat(rnd.melange(autres).slice(0, 3)));
    return { famille: 'protocole-suite', enonce: p('On prépare une solution par dissolution d\'un solide. On vient de : ' + b(GESTES[k]) + '.') + p('Que fait-on juste après ?'),
             type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['L\'ordre des gestes : ' + GESTES.map(function (g, i) { return (i + 1) + '. ' + g; }).join(' ; ') + '.', 'Juste après, on doit donc ' + b(bon) + '.'],
             indices: ['On ne complète au trait de jauge qu\'une fois le soluté entièrement dissous.'], duree: 60 };
  }
  var VERRERIE = [
    { pour: 'peser le soluté', bon: 'une balance' },
    { pour: 'prélever le solide dans son flacon', bon: 'une spatule' },
    { pour: 'verser le solide dans la fiole sans en perdre', bon: 'un entonnoir à solide' },
    { pour: 'obtenir précisément le volume de solution voulu', bon: 'une fiole jaugée' },
    { pour: 'ajouter l\'eau distillée', bon: 'une pissette' }
  ];
  var LEURRES_VERRERIE = ['un thermomètre', 'un tube à essai', 'un bec électrique', 'une éprouvette graduée', 'un bécher'];
  function verrerie(rnd) {
    var v = rnd.choix(VERRERIE);
    // l'éprouvette et le bécher mesurent ou contiennent un volume : on ne les propose pas face à la fiole jaugée ou à la pissette
    var pool = VERRERIE.filter(function (x) { return x !== v; }).map(function (x) { return x.bon; }).concat(LEURRES_VERRERIE.slice(0, 3));
    var choix = rnd.melange([v.bon].concat(rnd.melange(pool).slice(0, 3)));
    return { famille: 'verrerie', enonce: p('Pour préparer une solution par dissolution, quel instrument utilise-t-on pour ' + b(v.pour) + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(v.bon),
             etapes: ['Chaque geste a son instrument : la balance pour peser, la spatule pour prélever, l\'entonnoir pour verser, la fiole jaugée pour le volume, la pissette pour l\'eau distillée.',
                      'Pour ' + v.pour + ' : ' + b(v.bon) + '.'],
             indices: ['Repense aux cinq gestes du protocole.'], duree: 45 };
  }
  function preparer(rnd) {
    var e = rnd.choix(SOLUTES), t = rnd.choix(T_LISTE), mL = rnd.choix([50, 100, 250, 500]), m = arr(t * mL / 1000);
    return { famille: 'preparer', enonce: p('On veut préparer, dans une fiole jaugée de ' + b('V = ' + mL + ' mL') + ', une solution ' + e.de + ' de concentration en masse ' + b('t = ' + fmt(t) + ' g/L') + '.') + p('Quelle masse ' + e.de + ' faut-il peser ?'),
             type: 'nombre', reponse: m, unite: 'g',
             etapes: ['Le volume de la solution est celui de la fiole : V = ' + mL + ' mL = ' + litres(mL) + ' L.', 'm = t × V = ' + fmt(t) + ' × ' + litres(mL) + ' = ' + b(fmt(m) + ' g') + '.',
                      'On pèse cette masse, on la verse dans la fiole, on ajoute de l\'eau distillée aux deux tiers, on agite, puis on complète jusqu\'au trait de jauge.'],
             indices: ['m = t × V.', 'Le volume de la fiole doit être en litres.'], duree: 80 };
  }

  /* ======================================================================= */
  MathsExos.register({
    id: 'pc-concentration-masse',
    competence: 'pc-concentration-masse',
    level: '2nde',
    titre: 'Concentration en masse et dissolution',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 25 ? vocabulaire(rnd) : r <= 45 ? nature(rnd) : r <= 75 ? choisirEquation(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return r <= 35 ? calculerT(rnd, false) : r <= 75 ? calculerT(rnd, true) : comparer(rnd);
      if (palier === 3) return r <= 30 ? calculerM(rnd) : r <= 55 ? calculerV(rnd) : r <= 78 ? saturee(rnd) : masseMax(rnd);
      return r <= 18 ? piegeRho(rnd) : r <= 30 ? piegeFormule(rnd) : r <= 45 ? piegeUnite(rnd) : r <= 60 ? protocoleSuite(rnd) : r <= 72 ? verrerie(rnd) : r <= 90 ? preparer(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
