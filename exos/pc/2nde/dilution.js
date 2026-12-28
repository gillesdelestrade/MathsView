/*
 * pc-dilution — solution mère, solution fille, conservation de la masse de
 * soluté, facteur de dilution F, volume à prélever et protocole (leçon 2nde
 * « La dilution »).
 *
 * Les formes suivent les trois volets de la leçon :
 *   P1  diluer : nommer la solution mère, la solution fille, l'opération ;
 *       dire ce qui se conserve et ce qui change ; « diluer F fois », c'est
 *       diviser la concentration par F ; des vrai/faux ;
 *   P2  le facteur de dilution : F par les concentrations, F par les volumes,
 *       puis t(fille) = t(mère) ÷ F et V(mère) = V(fille) ÷ F ;
 *   P3  la loi t(mère) × V(mère) = t(fille) × V(fille) : la concentration de
 *       la fille, le volume à prélever, la concentration de la mère, et le
 *       volume d'eau à ajouter (V(fille) est le volume total) ;
 *   P4  les pièges et le protocole : un facteur plus petit que 1, « ajouter
 *       V(fille) d'eau », la pipette jaugée et la fiole jaugée à choisir pour
 *       un facteur donné (ou pour deux concentrations), l'instrument de
 *       chaque geste, le geste suivant.
 *
 * Toutes les dilutions sont tirées d'une table de couples réalistes (pipette
 * jaugée, fiole jaugée) : les volumes existent au laboratoire et les
 * divisions tombent juste. Les volumes restent en millilitres des deux côtés
 * de la loi. Tout est écrit en texte (pas de LaTeX).
 */
(function () {
  'use strict';

  var SOLUTES = ['de chlorure de sodium', 'de glucose', 'de saccharose', 'de sulfate de cuivre', 'de chlorure de potassium'];
  var PIPETTES = [5, 10, 20, 25, 50], FIOLES = [50, 100, 200, 250, 500, 1000];       // mL
  // tous les couples (pipette, fiole) dont le rapport est un facteur de dilution entier, de 2 à 50
  var COUPLES = [];
  PIPETTES.forEach(function (vm) { FIOLES.forEach(function (vf) { var F = vf / vm; if (F >= 2 && F <= 50 && F === Math.round(F)) COUPLES.push({ vm: vm, vf: vf, F: F }); }); });
  var T_FILLE = [0.5, 1, 2, 4, 5, 8, 9, 10, 12];                                       // g/L
  var F_SIMPLES = [2, 4, 5, 10, 20];

  /* --- Les écritures ---------------------------------------------------- */
  function arr(v) { return Math.round(v * 1e4) / 1e4; }
  function fmt(v) { return String(arr(v)).replace('.', ','); }
  function mL(v) { return v === 1000 ? '1 000' : String(v); }
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  // une dilution complète : un couple de verrerie et deux concentrations, la mère ne dépassant pas 200 g/L
  function dilution(rnd, couples) {
    var c, tf, n = 0;
    do { c = rnd.choix(couples || COUPLES); tf = rnd.choix(T_FILLE); n++; } while (tf * c.F > 200 && n < 200);
    if (tf * c.F > 200) tf = 0.5;
    return { vm: c.vm, vf: c.vf, F: c.F, tf: tf, tm: arr(tf * c.F), solute: rnd.choix(SOLUTES) };
  }

  /* ======================================================================= */
  /* P1 — diluer                                                             */
  /* ======================================================================= */
  function vocabulaire(rnd) {
    var d = dilution(rnd), quoi = rnd.choix(['mère', 'fille', 'opération']);
    var debut = p('On prélève ' + b(d.vm + ' mL') + ' d\'une solution ' + d.solute + ', puis on ajoute de l\'eau distillée jusqu\'à obtenir ' + b(mL(d.vf) + ' mL') + ' de solution.');
    var question, bon, choix;
    if (quoi === 'opération') { question = 'Comment s\'appelle cette opération ?'; bon = 'une dilution'; choix = [bon, 'une dissolution', 'une filtration', 'une évaporation']; }
    else if (quoi === 'mère') { question = 'Comment appelle-t-on la solution de départ, la plus concentrée ?'; bon = 'la solution mère'; choix = [bon, 'la solution fille', 'le solvant', 'la solution saturée']; }
    else { question = 'Comment appelle-t-on la solution obtenue, la moins concentrée ?'; bon = 'la solution fille'; choix = [bon, 'la solution mère', 'le soluté', 'la solution saturée']; }
    choix = rnd.melange(choix);
    return { famille: 'vocabulaire', enonce: debut + p(question), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Diluer, c\'est ajouter du solvant à une solution : on part de la solution mère, on obtient la solution fille, moins concentrée.', 'La réponse est donc : ' + b(bon) + '.'],
             indices: ['La mère vient avant la fille.'], duree: 40 };
  }
  var GRANDEURS = [
    { q: 'Quelle grandeur reste la même', bon: 'la masse de soluté', autres: ['le volume de la solution', 'la concentration en masse', 'la masse de solvant'],
      d: 'L\'eau ajoutée n\'apporte pas de soluté et n\'en retire pas : la masse de soluté prélevée se retrouve entière dans la solution fille.' },
    { q: 'Quelle grandeur diminue', bon: 'la concentration en masse', autres: ['la masse de soluté', 'le volume de la solution', 'la masse de solvant'],
      d: 'La même masse de soluté dans un volume plus grand : t = m ÷ V diminue.' },
    { q: 'Quelle grandeur augmente', bon: 'le volume de la solution', autres: ['la masse de soluté', 'la concentration en masse', 'la quantité de soluté'],
      d: 'On ajoute du solvant : le volume grandit, la masse de soluté ne change pas, la concentration baisse.' }
  ];
  function conserve(rnd) {
    var g = rnd.choix(GRANDEURS), choix = rnd.melange([g.bon].concat(g.autres));
    return { famille: 'conserve', enonce: p('On dilue un prélèvement de solution mère en lui ajoutant de l\'eau distillée.') + p(g.q + ' entre le prélèvement et la solution fille ?'),
             type: 'qcm', choix: choix, correct: choix.indexOf(g.bon),
             etapes: [g.d, 'La réponse est donc : ' + b(g.bon) + '.'],
             indices: ['Demande-toi ce que l\'eau ajoutée apporte, et ce qu\'elle n\'apporte pas.'], duree: 45 };
  }
  function diviser(rnd) {
    var F = rnd.choix(F_SIMPLES), tf = rnd.choix(T_FILLE), tm = arr(tf * F), s = rnd.choix(SOLUTES);
    return { famille: 'diviser', enonce: p('On dilue ' + b(F + ' fois') + ' une solution ' + s + ' de concentration en masse ' + b(fmt(tm) + ' g/L') + '.') + p('Quelle est la concentration en masse de la solution fille ?'),
             type: 'nombre', reponse: tf, unite: 'g/L',
             etapes: ['Diluer ' + F + ' fois, c\'est diviser la concentration par ' + F + '.', 't(fille) = ' + fmt(tm) + ' ÷ ' + F + ' = ' + b(fmt(tf) + ' g/L') + '.'],
             indices: ['La solution fille est moins concentrée que la solution mère.'], duree: 50 };
  }
  var NOTIONS_1 = [
    { q: 'diluer une solution, c\'est lui ajouter du solvant', vrai: true, d: 'On ajoute de l\'eau distillée à un prélèvement de solution mère.' },
    { q: 'la solution fille est plus concentrée que la solution mère', vrai: false, d: 'C\'est l\'inverse : la même masse de soluté dans plus de volume, donc une concentration plus petite.' },
    { q: 'lors d\'une dilution, la masse de soluté prélevée se retrouve entière dans la solution fille', vrai: true, d: 'L\'eau ajoutée ne contient pas de soluté : m(mère) = m(fille).' },
    { q: 'quand on dilue une solution colorée, sa teinte devient plus foncée', vrai: false, d: 'Elle pâlit : il y a moins de soluté dans chaque millilitre.' },
    { q: 'diluer 10 fois une solution, c\'est diviser sa concentration en masse par 10', vrai: true, d: 'Le facteur de dilution est F = t(mère) ÷ t(fille) = 10.' },
    { q: 'diluer une solution, c\'est dissoudre davantage de soluté dedans', vrai: false, d: 'Cela, c\'est une dissolution, qui rend la solution plus concentrée. Diluer, c\'est ajouter du solvant.' }
  ];
  var NOTIONS_4 = [
    { q: 'le facteur de dilution est toujours plus grand que 1', vrai: true, d: 'F = t(mère) ÷ t(fille), et la mère est la plus concentrée.' },
    { q: 'le facteur de dilution s\'exprime en g/L', vrai: false, d: 'C\'est le quotient de deux concentrations (ou de deux volumes) : il n\'a pas d\'unité.' },
    { q: 'dans la loi de la dilution, on peut laisser les deux volumes en millilitres', vrai: true, d: 'Il suffit que V(mère) et V(fille) soient dans la même unité.' },
    { q: 'on prélève la solution mère en plongeant la pipette directement dans son flacon', vrai: false, d: 'On en verse d\'abord un peu dans un bécher, pour ne pas polluer le flacon.' },
    { q: 'pour diluer 5 fois, on prélève un volume de solution mère 5 fois plus petit que le volume de la fiole jaugée', vrai: true, d: 'V(mère) = V(fille) ÷ F.' },
    { q: 'une éprouvette graduée est aussi précise qu\'une pipette jaugée pour prélever la solution mère', vrai: false, d: 'La pipette jaugée est bien plus précise : c\'est elle qu\'on utilise, avec une propipette.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai.') : b('Faux.')) + ' ' + v.d, 'À retenir : la masse de soluté se conserve, t(mère) × V(mère) = t(fille) × V(fille).'],
             indices: ['Diluer : même soluté, plus de solvant.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P2 — le facteur de dilution                                             */
  /* ======================================================================= */
  function facteurT(rnd) {
    var d = dilution(rnd);
    return { famille: 'facteur-t', enonce: p('Une solution mère ' + d.solute + ' a une concentration en masse ' + b('t(mère) = ' + fmt(d.tm) + ' g/L') + '. Après dilution, la solution fille a une concentration ' + b('t(fille) = ' + fmt(d.tf) + ' g/L') + '.') +
             p('Quel est le facteur de dilution F ?'), type: 'nombre', reponse: d.F,
             etapes: ['F = t(mère) ÷ t(fille) : la plus grande concentration divisée par la plus petite.', 'F = ' + fmt(d.tm) + ' ÷ ' + fmt(d.tf) + ' = ' + b('F = ' + d.F) + ' — sans unité : la solution a été diluée ' + d.F + ' fois.'],
             indices: ['F est plus grand que 1.', 'Divise la concentration de la mère par celle de la fille.'], duree: 60 };
  }
  function facteurV(rnd) {
    var d = dilution(rnd);
    return { famille: 'facteur-V', enonce: p('On prélève ' + b('V(mère) = ' + d.vm + ' mL') + ' d\'une solution ' + d.solute + ', qu\'on verse dans une fiole jaugée de ' + b('V(fille) = ' + mL(d.vf) + ' mL') + '. On complète à l\'eau distillée jusqu\'au trait de jauge.') +
             p('Quel est le facteur de dilution F ?'), type: 'nombre', reponse: d.F,
             etapes: ['F = V(fille) ÷ V(mère) : le plus grand volume divisé par le plus petit, tous deux en mL.', 'F = ' + mL(d.vf) + ' ÷ ' + d.vm + ' = ' + b('F = ' + d.F) + ' — sans unité : la solution est diluée ' + d.F + ' fois.'],
             indices: ['F est plus grand que 1.', 'Divise le volume de la fiole par le volume prélevé.'], duree: 60 };
  }
  function filleParF(rnd) {
    var d = dilution(rnd);
    return { famille: 'tf-par-F', enonce: p('Une solution mère ' + d.solute + ' a une concentration en masse ' + b('t(mère) = ' + fmt(d.tm) + ' g/L') + '. Le facteur de dilution est ' + b('F = ' + d.F) + '.') + p('Quelle est la concentration en masse de la solution fille ?'),
             type: 'nombre', reponse: d.tf, unite: 'g/L',
             etapes: ['F = t(mère) ÷ t(fille), donc t(fille) = t(mère) ÷ F.', 't(fille) = ' + fmt(d.tm) + ' ÷ ' + d.F + ' = ' + b(fmt(d.tf) + ' g/L') + '.'],
             indices: ['La fille est F fois moins concentrée que la mère.'], duree: 60 };
  }
  function prelevementParF(rnd) {
    var d = dilution(rnd);
    return { famille: 'Vm-par-F', enonce: p('On veut diluer ' + b(d.F + ' fois') + ' une solution ' + d.solute + ' pour en préparer ' + b('V(fille) = ' + mL(d.vf) + ' mL') + '.') + p('Quel volume de solution mère faut-il prélever ?'),
             type: 'nombre', reponse: d.vm, unite: 'mL',
             etapes: ['F = V(fille) ÷ V(mère), donc V(mère) = V(fille) ÷ F.', 'V(mère) = ' + mL(d.vf) + ' ÷ ' + d.F + ' = ' + b(d.vm + ' mL') + '.'],
             indices: ['Le volume prélevé est F fois plus petit que le volume de la solution fille.'], duree: 60 };
  }

  /* ======================================================================= */
  /* P3 — la loi de la dilution                                              */
  /* ======================================================================= */
  var LOI = 'La masse de soluté se conserve : t(mère) × V(mère) = t(fille) × V(fille), les deux volumes en mL.';
  function loiTf(rnd) {
    var d = dilution(rnd);
    return { famille: 'loi-tf', enonce: p('On prélève ' + b('V(mère) = ' + d.vm + ' mL') + ' d\'une solution ' + d.solute + ' de concentration en masse ' + b('t(mère) = ' + fmt(d.tm) + ' g/L') + '. On les dilue dans une fiole jaugée de ' + b('V(fille) = ' + mL(d.vf) + ' mL') + '.') +
             p('Quelle est la concentration en masse de la solution fille ?'), type: 'nombre', reponse: d.tf, unite: 'g/L',
             etapes: [LOI, 't(fille) = t(mère) × V(mère) ÷ V(fille) = ' + fmt(d.tm) + ' × ' + d.vm + ' ÷ ' + mL(d.vf) + ' = ' + b(fmt(d.tf) + ' g/L') + '.', 'Vérification : F = ' + mL(d.vf) + ' ÷ ' + d.vm + ' = ' + d.F + ', et ' + fmt(d.tm) + ' ÷ ' + d.F + ' = ' + fmt(d.tf) + '.'],
             indices: ['Isole t(fille) dans la loi de la dilution.', 'Ou calcule d\'abord F = V(fille) ÷ V(mère).'], duree: 100 };
  }
  function loiVm(rnd) {
    var d = dilution(rnd);
    return { famille: 'loi-Vm', enonce: p('On dispose d\'une solution mère ' + d.solute + ' de concentration en masse ' + b('t(mère) = ' + fmt(d.tm) + ' g/L') + '. On veut préparer ' + b('V(fille) = ' + mL(d.vf) + ' mL') + ' de solution fille de concentration ' + b('t(fille) = ' + fmt(d.tf) + ' g/L') + '.') +
             p('Quel volume de solution mère faut-il prélever ?'), type: 'nombre', reponse: d.vm, unite: 'mL',
             etapes: [LOI, 'V(mère) = t(fille) × V(fille) ÷ t(mère) = ' + fmt(d.tf) + ' × ' + mL(d.vf) + ' ÷ ' + fmt(d.tm) + ' = ' + b(d.vm + ' mL') + '.', 'Vérification : F = ' + fmt(d.tm) + ' ÷ ' + fmt(d.tf) + ' = ' + d.F + ', et ' + mL(d.vf) + ' ÷ ' + d.F + ' = ' + d.vm + '.'],
             indices: ['Isole V(mère) dans la loi de la dilution.', 'Ou calcule d\'abord F = t(mère) ÷ t(fille).'], duree: 100 };
  }
  function loiTm(rnd) {
    var d = dilution(rnd);
    return { famille: 'loi-tm', enonce: p('On a prélevé ' + b('V(mère) = ' + d.vm + ' mL') + ' d\'une solution mère ' + d.solute + ', dilués dans une fiole jaugée de ' + b('V(fille) = ' + mL(d.vf) + ' mL') + '. La solution fille a une concentration en masse ' + b('t(fille) = ' + fmt(d.tf) + ' g/L') + '.') +
             p('Quelle était la concentration en masse de la solution mère ?'), type: 'nombre', reponse: d.tm, unite: 'g/L',
             etapes: [LOI, 't(mère) = t(fille) × V(fille) ÷ V(mère) = ' + fmt(d.tf) + ' × ' + mL(d.vf) + ' ÷ ' + d.vm + ' = ' + b(fmt(d.tm) + ' g/L') + '.', 'Vérification : F = ' + mL(d.vf) + ' ÷ ' + d.vm + ' = ' + d.F + ', et la mère est ' + d.F + ' fois plus concentrée que la fille.'],
             indices: ['Isole t(mère) dans la loi de la dilution.', 'La mère est plus concentrée que la fille.'], duree: 100 };
  }
  function eauAjoutee(rnd) {
    var d = dilution(rnd), eau = d.vf - d.vm;
    return { famille: 'eau', enonce: p('On veut diluer ' + b(d.F + ' fois') + ' un prélèvement de ' + b('V(mère) = ' + d.vm + ' mL') + ' d\'une solution ' + d.solute + '.') + p('Quel volume d\'eau distillée faut-il ajouter, environ ?'),
             type: 'nombre', reponse: eau, unite: 'mL',
             etapes: ['Le volume de la solution fille : V(fille) = F × V(mère) = ' + d.F + ' × ' + d.vm + ' = ' + mL(d.vf) + ' mL. C\'est le volume total.',
                      'Le prélèvement en occupe déjà ' + d.vm + ' mL : il reste à ajouter ' + mL(d.vf) + ' − ' + d.vm + ' = ' + b(eau + ' mL') + ' d\'eau, environ. En pratique, on complète jusqu\'au trait de jauge d\'une fiole de ' + mL(d.vf) + ' mL.'],
             indices: ['Calcule d\'abord le volume total de la solution fille.', 'Le volume d\'eau ajouté n\'est pas le volume de la solution fille.'], duree: 90 };
  }

  /* ======================================================================= */
  /* P4 — les pièges et le protocole                                         */
  /* ======================================================================= */
  function piegeF(rnd) {
    var d = dilution(rnd), faux = fmt(1 / d.F), choix = rnd.melange([String(d.F), faux, fmt(d.tm - d.tf), fmt(d.tm * d.tf)]);
    // des leurres tous distincts : l'inverse, la différence, le produit
    if (choix.some(function (c, i) { return choix.indexOf(c) !== i; })) return piegeF(rnd);
    return { famille: 'piege-F', enonce: p('Une solution mère a une concentration en masse de ' + b(fmt(d.tm) + ' g/L') + ', la solution fille de ' + b(fmt(d.tf) + ' g/L') + '. Un élève calcule : « F = ' + fmt(d.tf) + ' ÷ ' + fmt(d.tm) + ' = ' + faux + ' ».') +
             p('Quel est en réalité le facteur de dilution ?'), type: 'qcm', choix: choix, correct: choix.indexOf(String(d.F)),
             etapes: ['Un facteur de dilution est toujours plus grand que 1 : l\'élève a inversé le quotient.', 'F = t(mère) ÷ t(fille) = ' + fmt(d.tm) + ' ÷ ' + fmt(d.tf) + ' = ' + b(String(d.F)) + '.'],
             indices: ['F est-il plus grand ou plus petit que 1 ?'], duree: 60 };
  }
  function piegeEau(rnd) {
    var d = dilution(rnd, COUPLES.filter(function (c) { return c.F <= 20; }));
    var bon = 'compléter à l\'eau distillée jusqu\'à un volume total de ' + mL(d.vf) + ' mL';
    var choix = rnd.melange([bon, 'ajouter ' + mL(d.vf) + ' mL d\'eau distillée', 'ajouter ' + d.F + ' mL d\'eau distillée', 'compléter à l\'eau distillée jusqu\'à un volume total de ' + (d.vm + d.F) + ' mL']);
    return { famille: 'piege-eau', enonce: p('On a prélevé ' + b(d.vm + ' mL') + ' de solution mère. On veut la diluer ' + b(d.F + ' fois') + '.') + p('Que faut-il faire ?'),
             type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['V(fille) = F × V(mère) = ' + d.F + ' × ' + d.vm + ' = ' + mL(d.vf) + ' mL : c\'est le volume TOTAL de la solution fille, prélèvement compris.',
                      'Il faut donc ' + b(bon) + '. Ajouter ' + mL(d.vf) + ' mL d\'eau donnerait ' + mL(d.vf + d.vm) + ' mL de solution : la dilution serait trop forte.'],
             indices: ['V(fille) est le volume de toute la solution fille.'], duree: 70 };
  }
  function ecrit(c) { return 'une pipette jaugée de ' + c.vm + ' mL et une fiole jaugée de ' + mL(c.vf) + ' mL'; }
  function materiel(rnd, parConcentrations) {
    var d = dilution(rnd), bon = ecrit(d);
    // deux couples de verrerie jaugée au mauvais facteur, et le bon rapport de volumes avec une verrerie imprécise
    var faux = rnd.melange(COUPLES.filter(function (c) { return c.F !== d.F; })).slice(0, 2).map(ecrit);
    var imprecis = 'une éprouvette graduée de ' + d.vm + ' mL et un bécher de ' + mL(d.vf) + ' mL';
    var choix = rnd.melange([bon, imprecis].concat(faux));
    var debut = parConcentrations
      ? p('On dispose d\'une solution mère ' + d.solute + ' à ' + b(fmt(d.tm) + ' g/L') + '. On veut préparer avec précision une solution fille à ' + b(fmt(d.tf) + ' g/L') + '.')
      : p('On veut diluer ' + b(d.F + ' fois') + ', avec précision, une solution ' + d.solute + '.');
    var et = parConcentrations ? ['Le facteur de dilution : F = t(mère) ÷ t(fille) = ' + fmt(d.tm) + ' ÷ ' + fmt(d.tf) + ' = ' + d.F + '.'] : [];
    et.push('Il faut une pipette jaugée et une fiole jaugée (verrerie précise) telles que V(fille) ÷ V(mère) = ' + d.F + '.');
    et.push(mL(d.vf) + ' ÷ ' + d.vm + ' = ' + d.F + ' : on prend ' + b(bon) + '. L\'éprouvette graduée et le bécher ne sont pas assez précis.');
    return { famille: parConcentrations ? 'materiel-t' : 'materiel-F', enonce: debut + p('Quelle verrerie choisir ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon), etapes: et,
             indices: ['Divise le volume de la fiole par celui de la pipette.', 'La verrerie jaugée est la plus précise.'], duree: parConcentrations ? 100 : 80 };
  }
  var VERRERIE = [
    { pour: 'prélever avec précision le volume de solution mère', bon: 'une pipette jaugée' },
    { pour: 'aspirer le liquide dans la pipette', bon: 'une propipette' },
    { pour: 'contenir la solution fille et fixer son volume', bon: 'une fiole jaugée' },
    { pour: 'ajouter l\'eau distillée', bon: 'une pissette' },
    { pour: 'recevoir un peu de solution mère avant le prélèvement', bon: 'un bécher' }
  ];
  var LEURRES_VERRERIE = ['une balance', 'une spatule', 'un entonnoir à solide', 'une coupelle de pesée'];
  function verrerie(rnd) {
    var v = rnd.choix(VERRERIE);
    var choix = rnd.melange([v.bon].concat(rnd.melange(VERRERIE.filter(function (x) { return x !== v; }).map(function (x) { return x.bon; }).concat(LEURRES_VERRERIE)).slice(0, 3)));
    return { famille: 'verrerie', enonce: p('Lors d\'une dilution, quel instrument utilise-t-on pour ' + b(v.pour) + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(v.bon),
             etapes: ['Chaque geste a son instrument : le bécher pour recevoir la solution mère, la pipette jaugée et sa propipette pour prélever, la fiole jaugée pour le volume final, la pissette pour l\'eau distillée.',
                      'Pour ' + v.pour + ' : ' + b(v.bon) + '.'],
             indices: ['Repense aux cinq gestes du protocole.'], duree: 45 };
  }
  var GESTES = ['verser un peu de solution mère dans un bécher', 'prélever le volume voulu avec une pipette jaugée munie d\'une propipette', 'vider la pipette dans la fiole jaugée',
                'ajouter de l\'eau distillée jusqu\'aux deux tiers de la fiole, puis agiter', 'compléter à l\'eau distillée jusqu\'au trait de jauge', 'boucher la fiole et agiter une dernière fois'];
  function protocoleSuite(rnd) {
    var k = rnd.entier(0, GESTES.length - 2), bon = GESTES[k + 1];
    var choix = rnd.melange([bon].concat(rnd.melange(GESTES.filter(function (g, i) { return i !== k && i !== k + 1; })).slice(0, 3)));
    return { famille: 'protocole-suite', enonce: p('On réalise une dilution. On vient de : ' + b(GESTES[k]) + '.') + p('Que fait-on juste après ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['L\'ordre des gestes : ' + GESTES.map(function (g, i) { return (i + 1) + '. ' + g; }).join(' ; ') + '.', 'Juste après, on doit donc ' + b(bon) + '.'],
             indices: ['On ne complète au trait de jauge qu\'après avoir agité une première fois.'], duree: 60 };
  }

  MathsExos.register({
    id: 'pc-dilution',
    competence: 'pc-dilution',
    level: '2nde',
    titre: 'La dilution',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 25 ? vocabulaire(rnd) : r <= 50 ? conserve(rnd) : r <= 75 ? diviser(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return r <= 25 ? facteurT(rnd) : r <= 50 ? facteurV(rnd) : r <= 75 ? filleParF(rnd) : prelevementParF(rnd);
      if (palier === 3) return r <= 28 ? loiTf(rnd) : r <= 56 ? loiVm(rnd) : r <= 78 ? loiTm(rnd) : eauAjoutee(rnd);
      return r <= 14 ? piegeF(rnd) : r <= 28 ? piegeEau(rnd) : r <= 44 ? materiel(rnd, false) : r <= 60 ? materiel(rnd, true) : r <= 73 ? verrerie(rnd) : r <= 88 ? protocoleSuite(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
