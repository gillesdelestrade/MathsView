/*
 * pc-dosage-etalonnage — gamme de solutions étalons, échelle de teinte et
 * encadrement, courbe d'étalonnage (leçon 2nde « Dosage par étalonnage »).
 *
 * Les formes suivent les trois volets de la leçon :
 *   P1  le vocabulaire : doser, solution étalon, gamme d'étalonnage ; la
 *       solution la plus concentrée est la plus foncée ; des vrai/faux ;
 *   P2  la gamme : la concentration d'un étalon après plusieurs dilutions
 *       successives, le facteur de dilution entre deux étalons, le volume à
 *       prélever pour préparer l'étalon suivant ;
 *   P3  exploiter la gamme : encadrer la concentration par l'échelle de
 *       teinte ; sans graphique, utiliser la droite d'étalonnage — par
 *       proportionnalité quand elle passe par l'origine, ou au milieu de deux
 *       étalons ;
 *   P4  les pièges : une solution hors de la gamme, une solution diluée
 *       avant le dosage (on multiplie par F), les conditions de comparaison
 *       des teintes, des vrai/faux.
 *
 * Les exercices n'ont pas de graphique : la gamme est donnée en toutes
 * lettres. Les concentrations sont en mg/L, tout tombe juste. Tout est écrit
 * en texte (pas de LaTeX).
 */
(function () {
  'use strict';

  var ESPECES = ['de diiode', 'de sulfate de cuivre', 'de permanganate de potassium', 'de colorant bleu'];
  var GAMMES = [[80, 40, 20, 10, 5], [100, 80, 60, 40, 20], [50, 40, 30, 20, 10], [200, 100, 50, 25, 10]];     // mg/L, de E1 à E5

  /* --- Les écritures ---------------------------------------------------- */
  function arr(v) { return Math.round(v * 1e4) / 1e4; }
  function fmt(v) { return String(arr(v)).replace('.', ','); }
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }

  /* ======================================================================= */
  /* P1 — le vocabulaire                                                     */
  /* ======================================================================= */
  var VOCABULAIRE = [
    { q: 'Comment appelle-t-on une solution dont on connaît précisément la concentration, et qui sert de référence ?', bon: 'une solution étalon', autres: ['une solution saturée', 'une solution à doser', 'un solvant'] },
    { q: 'Comment appelle-t-on l\'ensemble des solutions de concentrations connues auxquelles on compare la solution étudiée ?', bon: 'une gamme d\'étalonnage', autres: ['une solution mère', 'un facteur de dilution', 'une solution saturée'] },
    { q: 'Que cherche-t-on à déterminer quand on dose une espèce dans une solution ?', bon: 'sa concentration', autres: ['sa couleur', 'son volume', 'sa température'] },
    { q: 'Par quelle opération prépare-t-on les solutions étalons à partir d\'une solution mère ?', bon: 'par dilution', autres: ['par filtration', 'par évaporation', 'par chauffage'] }
  ];
  function vocabulaire(rnd) {
    var v = rnd.choix(VOCABULAIRE), choix = rnd.melange([v.bon].concat(v.autres));
    return { famille: 'vocabulaire', enonce: p(v.q), type: 'qcm', choix: choix, correct: choix.indexOf(v.bon),
             etapes: ['Doser par étalonnage, c\'est déterminer une concentration en comparant la solution à une gamme de solutions étalons, de concentrations connues, préparées par dilution d\'une solution mère.',
                      'La réponse est donc : ' + b(v.bon) + '.'],
             indices: ['Un étalon est une référence.'], duree: 40 };
  }
  var NUANCES = ['presque incolore', 'jaune très pâle', 'jaune', 'jaune orangé', 'orange foncé', 'brun'];      // de la plus claire à la plus foncée
  function plusFoncee(rnd) {
    var rangs = rnd.melange([0, 1, 2, 3, 4, 5]).slice(0, 4), lettres = ['A', 'B', 'C', 'D'], veutMax = rnd.booleen();
    var cible = veutMax ? Math.max.apply(null, rangs) : Math.min.apply(null, rangs), bon = 'la solution ' + lettres[rangs.indexOf(cible)];
    var choix = lettres.map(function (l) { return 'la solution ' + l; });
    return { famille: 'teinte', enonce: p('Quatre solutions de diiode sont placées dans des tubes identiques : ' + rangs.map(function (r, i) { return lettres[i] + ' est ' + b(NUANCES[r]); }).join(', ') + '.') +
             p('Laquelle est la ' + b(veutMax ? 'plus' : 'moins') + ' concentrée ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Pour une espèce colorée, plus la solution est concentrée, plus sa teinte est foncée.', 'La ' + (veutMax ? 'plus foncée' : 'plus claire') + ' est ' + NUANCES[cible] + ' : c\'est ' + b(bon) + '.'],
             indices: ['Foncé : beaucoup de soluté. Clair : peu de soluté.'], duree: 45 };
  }
  var NOTIONS_1 = [
    { q: 'une solution étalon est une solution dont la concentration est connue', vrai: true, d: 'C\'est ce qui en fait une référence.' },
    { q: 'doser une espèce dans une solution, c\'est déterminer sa concentration', vrai: true, d: 'Par exemple sa concentration en masse t(X), en g/L ou en mg/L.' },
    { q: 'pour une espèce colorée, plus la solution est concentrée, plus elle est claire', vrai: false, d: 'C\'est l\'inverse : plus elle est concentrée, plus elle est foncée.' },
    { q: 'dans une gamme d\'étalonnage, toutes les solutions étalons ont la même concentration', vrai: false, d: 'Elles ont des concentrations différentes, connues, qui encadrent celle qu\'on cherche.' },
    { q: 'on prépare les solutions étalons en diluant une solution mère', vrai: true, d: 'Chaque dilution divise la concentration par le facteur de dilution.' },
    { q: 'l\'échelle de teinte ne peut servir que pour une espèce colorée', vrai: true, d: 'On compare des couleurs : une espèce incolore demande une mesure avec un appareil.' }
  ];
  var NOTIONS_4 = [
    { q: 'l\'échelle de teinte donne un encadrement de la concentration, pas une valeur précise', vrai: true, d: 'On sait seulement entre quels étalons la solution se place.' },
    { q: 'la méthode par courbe d\'étalonnage est moins précise que l\'échelle de teinte', vrai: false, d: 'Elle est plus précise et plus objective : elle ne dépend pas de l\'œil.' },
    { q: 'sur une courbe d\'étalonnage, la concentration lue a la même unité que celle des étalons', vrai: true, d: 'Si les étalons sont en mg/L, la lecture est en mg/L.' },
    { q: 'on peut comparer les teintes même si les tubes n\'ont pas le même diamètre', vrai: false, d: 'Une plus grande épaisseur de solution paraît plus foncée : il faut des tubes identiques.' },
    { q: 'si la solution à doser est plus foncée que tous les étalons, on la dilue avant de recommencer', vrai: true, d: 'On ramène sa concentration dans la gamme, puis on multiplie le résultat par le facteur de dilution.' },
    { q: 'pour tracer une courbe d\'étalonnage, il suffit de mesurer la solution à doser', vrai: false, d: 'Il faut d\'abord mesurer la grandeur pour chaque solution étalon : ce sont eux qui donnent les points de la courbe.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai.') : b('Faux.')) + ' ' + v.d, 'À retenir : on compare la solution à doser à des solutions étalons, de concentrations connues.'],
             indices: ['Étalon : une référence dont on connaît la concentration.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P2 — la gamme d'étalonnage                                              */
  /* ======================================================================= */
  function gammeT(rnd) {
    var F = rnd.choix([2, 5, 10]), k = rnd.entier(2, F === 10 ? 2 : 3), fin = rnd.choix([1, 2, 4, 5, 8]), mere = fin * Math.pow(F, k), e = rnd.choix(ESPECES);
    var recit = 'On la dilue ' + F + ' fois pour obtenir l\'étalon E1', calc = [], t = mere, i;
    for (i = 2; i <= k; i++) recit += ', puis on dilue E' + (i - 1) + ' ' + F + ' fois pour obtenir E' + i;
    for (i = 1; i <= k; i++) { calc.push('t(E' + i + ') = ' + fmt(t) + ' ÷ ' + F + ' = ' + fmt(t / F) + ' mg/L'); t = t / F; }
    return { famille: 'gamme-t', enonce: p('Une solution mère ' + e + ' a une concentration en masse de ' + b(fmt(mere) + ' mg/L') + '. ' + recit + '.') + p('Quelle est la concentration en masse de l\'étalon ' + b('E' + k) + ' ?'),
             type: 'nombre', reponse: fin, unite: 'mg/L',
             etapes: ['À chaque dilution, la concentration est divisée par le facteur de dilution, ici ' + F + '.', calc.join(' ; ') + '.', 'L\'étalon E' + k + ' a donc une concentration de ' + b(fmt(fin) + ' mg/L') + '.'],
             indices: ['Divise par ' + F + ', autant de fois qu\'il y a de dilutions.'], duree: 80 };
  }
  function gammeF(rnd) {
    var F = rnd.choix([2, 4, 5, 10]), bas = rnd.choix([2, 4, 5, 8, 10, 20]), i = rnd.entier(1, 4), hautT = bas * F;
    return { famille: 'gamme-F', enonce: p('Dans une gamme d\'étalonnage, l\'étalon ' + b('E' + i) + ' a une concentration en masse de ' + b(fmt(hautT) + ' mg/L') + '. L\'étalon ' + b('E' + (i + 1)) + ', obtenu en diluant E' + i + ', a une concentration de ' + b(fmt(bas) + ' mg/L') + '.') +
             p('Quel est le facteur de dilution F entre ces deux étalons ?'), type: 'nombre', reponse: F,
             etapes: ['F = t(solution de départ) ÷ t(solution diluée) : la plus grande concentration divisée par la plus petite.', 'F = ' + fmt(hautT) + ' ÷ ' + fmt(bas) + ' = ' + b('F = ' + F) + ', sans unité.'],
             indices: ['Un facteur de dilution est plus grand que 1.'], duree: 60 };
  }
  var PREPARATIONS = [{ F: 2, vf: 50, v0: 25 }, { F: 2, vf: 100, v0: 50 }, { F: 5, vf: 50, v0: 10 }, { F: 5, vf: 100, v0: 20 }, { F: 10, vf: 50, v0: 5 }, { F: 10, vf: 100, v0: 10 }, { F: 10, vf: 250, v0: 25 }, { F: 4, vf: 100, v0: 25 }];
  function gammeV0(rnd) {
    var c = rnd.choix(PREPARATIONS), i = rnd.entier(1, 4);
    return { famille: 'gamme-V0', enonce: p('Pour préparer l\'étalon ' + b('E' + (i + 1)) + ', on dilue ' + b(c.F + ' fois') + ' l\'étalon E' + i + ' dans une fiole jaugée de ' + b(c.vf + ' mL') + '.') + p('Quel volume de l\'étalon E' + i + ' faut-il prélever ?'),
             type: 'nombre', reponse: c.v0, unite: 'mL',
             etapes: ['F = V(fiole) ÷ V(prélevé), donc V(prélevé) = V(fiole) ÷ F.', 'V(prélevé) = ' + c.vf + ' ÷ ' + c.F + ' = ' + b(c.v0 + ' mL') + ', à prélever à la pipette jaugée.'],
             indices: ['Le volume prélevé est F fois plus petit que celui de la fiole.'], duree: 60 };
  }

  /* ======================================================================= */
  /* P3 — exploiter la gamme                                                 */
  /* ======================================================================= */
  function liste(ts, fn) { return ts.map(function (t, i) { return 'E' + (i + 1) + ' : ' + fn(t); }).join(' ; '); }
  function encadrer(rnd) {
    var g = rnd.choix(GAMMES), i = rnd.entier(0, 3), e = rnd.choix(ESPECES), haut = g[i], bas = g[i + 1], j = i === 0 ? 1 : i === 3 ? 2 : rnd.choix([i - 1, i + 1]);
    var bon = fmt(bas) + ' mg/L < t(X) < ' + fmt(haut) + ' mg/L';
    var choix = rnd.melange([bon, fmt(g[j + 1]) + ' mg/L < t(X) < ' + fmt(g[j]) + ' mg/L', 't(X) = ' + fmt(haut) + ' mg/L', 't(X) < ' + fmt(bas) + ' mg/L']);
    return { famille: 'encadrer', enonce: p('Une gamme d\'étalonnage ' + e + ' contient cinq solutions étalons, de concentrations en masse : ' + liste(g, function (t) { return fmt(t) + ' mg/L'; }) + '.') +
             p('La solution à doser a une teinte comprise entre celles de ' + b('E' + (i + 1)) + ' et de ' + b('E' + (i + 2)) + '. Que peut-on dire de sa concentration en masse t(X) ?'),
             type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Plus claire que E' + (i + 1) + ' (' + fmt(haut) + ' mg/L), elle est moins concentrée ; plus foncée que E' + (i + 2) + ' (' + fmt(bas) + ' mg/L), elle est plus concentrée.',
                      'On obtient un encadrement : ' + b(bon) + '.'],
             indices: ['L\'échelle de teinte donne un encadrement, pas une valeur.', 'La concentration est entre celles des deux étalons voisins.'], duree: 70 };
  }
  function proportion(rnd) {
    var k = rnd.choix([0.01, 0.02, 0.04, 0.05]), t1 = rnd.choix([10, 20, 25, 40, 50]), t, e = rnd.choix(ESPECES);
    do { t = 5 * rnd.entier(1, 10); } while (t === t1);
    var A1 = arr(k * t1), A = arr(k * t);
    return { famille: 'proportion', enonce: p('Pour doser une solution ' + e + ', on mesure l\'absorbance A de solutions étalons. La courbe d\'étalonnage est une droite qui ' + b('passe par l\'origine') + ' : A est proportionnelle à la concentration en masse.') +
             p('Un étalon de concentration ' + b(t1 + ' mg/L') + ' a une absorbance ' + b('A = ' + fmt(A1)) + '. La solution à doser a une absorbance ' + b('A(X) = ' + fmt(A)) + '. Quelle est sa concentration en masse ?'),
             type: 'nombre', reponse: t, unite: 'mg/L',
             etapes: ['Droite passant par l\'origine : la concentration et l\'absorbance sont proportionnelles.', 't(X) = ' + t1 + ' × ' + fmt(A) + ' ÷ ' + fmt(A1) + ' = ' + b(t + ' mg/L') + '.',
                      'Vérification : A(X) est ' + (A > A1 ? 'plus grande' : 'plus petite') + ' que celle de l\'étalon, la solution est bien ' + (A > A1 ? 'plus' : 'moins') + ' concentrée.'],
             indices: ['Fais un tableau de proportionnalité : concentration et absorbance.'], duree: 100 };
  }
  function interpoler(rnd) {
    var d = rnd.choix([10, 20]), k = rnd.choix([0.5, 2, 4]), ts = [1, 2, 3, 4, 5].map(function (n) { return n * d; }), i = rnd.entier(0, 3), e = rnd.choix(ESPECES);
    var t = (ts[i] + ts[i + 1]) / 2, s = arr(k * t);
    return { famille: 'interpoler', enonce: p('Pour doser une solution ' + e + ', on mesure la conductivité σ (en mS/m) de cinq solutions étalons. Concentration en masse → conductivité : ' + liste(ts, function (x) { return x + ' mg/L → ' + fmt(k * x); }) + '. Les points sont alignés.') +
             p('La solution à doser a une conductivité de ' + b(fmt(s) + ' mS/m') + '. Quelle est sa concentration en masse ?'),
             type: 'nombre', reponse: t, unite: 'mg/L',
             etapes: [fmt(s) + ' est entre ' + fmt(k * ts[i]) + ' (E' + (i + 1) + ') et ' + fmt(k * ts[i + 1]) + ' (E' + (i + 2) + '), exactement au milieu.',
                      'Les points étant alignés, la concentration est aussi au milieu : (' + ts[i] + ' + ' + ts[i + 1] + ') ÷ 2 = ' + b(t + ' mg/L') + '.'],
             indices: ['Entre quels étalons la mesure se place-t-elle ?', 'Sur une droite, le milieu des mesures correspond au milieu des concentrations.'], duree: 110 };
  }

  /* ======================================================================= */
  /* P4 — les pièges                                                         */
  /* ======================================================================= */
  function horsGamme(rnd) {
    var visuel = rnd.booleen(), g = rnd.choix(GAMMES), e = rnd.choix(ESPECES);
    var bon = 'diluer la solution à doser, puis recommencer le dosage';
    var choix = rnd.melange([bon, visuel ? 'conclure que sa concentration vaut ' + fmt(g[0]) + ' mg/L' : 'prolonger la droite à vue d\'œil et lire quand même', 'ajouter du soluté dans la solution à doser', 'la comparer seulement à l\'étalon le plus clair']);
    var debut = visuel
      ? 'La solution à doser est ' + b('plus foncée que tous les étalons') + ' d\'une gamme ' + e + ', dont le plus concentré est à ' + fmt(g[0]) + ' mg/L.'
      : 'Sur une courbe d\'étalonnage ' + e + ', la mesure faite sur la solution à doser est ' + b('plus grande que celle de l\'étalon le plus concentré') + ' (' + fmt(g[0]) + ' mg/L).';
    return { famille: 'hors-gamme', enonce: p(debut) + p('Que faut-il faire ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['La solution est plus concentrée que ' + fmt(g[0]) + ' mg/L : elle est hors de la gamme, on ne peut ni l\'encadrer ni lire sa concentration.',
                      'Il faut ' + b(bon) + ', puis multiplier le résultat par le facteur de dilution.'],
             indices: ['Il faut ramener la solution dans la gamme.'], duree: 60 };
  }
  function dilueAvant(rnd) {
    var F = rnd.choix([5, 10, 20]), t = rnd.choix([4, 8, 12, 15, 25, 35]), e = rnd.choix(ESPECES);
    return { famille: 'dilue-avant', enonce: p('Une solution ' + e + ' est trop concentrée pour la gamme d\'étalonnage : on la dilue ' + b(F + ' fois') + ' avant de la doser. Le dosage de la solution diluée donne ' + b(t + ' mg/L') + '.') +
             p('Quelle est la concentration en masse de la solution de départ ?'), type: 'nombre', reponse: F * t, unite: 'mg/L',
             etapes: ['La solution de départ est ' + F + ' fois plus concentrée que la solution diluée.', 't = ' + F + ' × ' + t + ' = ' + b(fmt(F * t) + ' mg/L') + '.'],
             indices: ['La solution de départ est-elle plus ou moins concentrée que la solution diluée ?'], duree: 70 };
  }
  var QUESTIONS_CONDITIONS = ['Quelle précaution faut-il prendre ?', 'Comment s\'assurer que la comparaison est juste ?', 'Que faut-il respecter pour comparer les teintes ?'];
  function conditions(rnd) {
    var bon = 'utiliser des tubes identiques, remplis à la même hauteur, sous le même éclairage';
    var choix = rnd.melange([bon, 'verser la solution à doser dans un tube plus large, pour mieux la voir', 'remplir davantage le tube de la solution à doser', 'éclairer plus fortement les étalons les plus clairs']);
    return { famille: 'conditions', enonce: p('On compare la teinte d\'une solution ' + rnd.choix(ESPECES) + ' à celles d\'une échelle de teinte.') + p(rnd.choix(QUESTIONS_CONDITIONS)), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Une solution paraît plus foncée si on la regarde sur une plus grande épaisseur, ou si elle est moins éclairée.', 'Pour que seule la concentration fasse la différence, il faut ' + b(bon) + '.'],
             indices: ['Seule la concentration doit changer d\'un tube à l\'autre.'], duree: 50 };
  }

  MathsExos.register({
    id: 'pc-dosage-etalonnage',
    competence: 'pc-dosage-etalonnage',
    level: '2nde',
    titre: 'Dosage par étalonnage',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 35 ? vocabulaire(rnd) : r <= 65 ? plusFoncee(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return r <= 40 ? gammeT(rnd) : r <= 70 ? gammeF(rnd) : gammeV0(rnd);
      if (palier === 3) return r <= 35 ? encadrer(rnd) : r <= 70 ? proportion(rnd) : interpoler(rnd);
      return r <= 25 ? horsGamme(rnd) : r <= 55 ? dilueAvant(rnd) : r <= 72 ? conditions(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
