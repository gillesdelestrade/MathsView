/*
 * pc-chromatographie — la chromatographie sur couche mince (leçon 2nde
 * « La chromatographie sur couche mince », fiche A11 (2) du livre de la classe).
 *
 *   P1  le vocabulaire (éluant, phase fixe, ligne de dépôt, front,
 *       révélation, élution), des vrai/faux sur le principe ;
 *   P2  lecture verticale d'un chromatogramme : mélange ou non, nombre
 *       d'espèces d'un dépôt ;
 *   P3  lecture horizontale : quelles références contient l'échantillon,
 *       le produit d'une synthèse est-il pur et est-ce le bon ;
 *   P4  le rapport frontal : calculer R_f, retrouver h, identifier une
 *       espèce par son R_f.
 *
 * Un chromatogramme est décrit par les rapports frontaux de ses taches ;
 * le dessin et les réponses en sont CALCULÉS. Les distances sont comptées
 * en dixièmes de centimètre et les rapports frontaux en centièmes (des
 * entiers), pour que h = R_f × H tombe juste.
 */
(function () {
  'use strict';

  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function s(n) { return n > 1 ? 's' : ''; }
  function et(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1]; }
  function cm(dixiemes) { return (dixiemes / 10).toFixed(1).replace('.', ','); }
  function rfEcrit(centiemes) { return (centiemes / 100).toFixed(2).replace('.', ','); }
  var RF = 'R<sub>f</sub>';

  /* ======================================================================= */
  /* P1 — le vocabulaire et le principe                                      */
  /* ======================================================================= */
  var VOCABULAIRE = [
    ['le solvant qui monte le long de la plaque', 'l\'éluant'],
    ['la plaque sur laquelle on fait les dépôts', 'la phase fixe'],
    ['le trait de crayon sur lequel on dépose les échantillons', 'la ligne de dépôt'],
    ['la limite atteinte par le solvant à la fin de l\'expérience', 'le front de l\'éluant'],
    ['l\'opération qui fait apparaître les taches incolores', 'la révélation'],
    ['la montée du solvant, qui entraîne les espèces déposées', 'l\'élution']
  ];
  function vocabulaire(rnd) {
    var v = rnd.choix(VOCABULAIRE), autres = rnd.melange(VOCABULAIRE).filter(function (x) { return x !== v; }).slice(0, 3);
    var choix = rnd.melange(autres.concat([v])).map(function (x) { return x[1]; });
    return { famille: 'vocabulaire', enonce: p('En chromatographie sur couche mince, comment appelle-t-on ' + b(v[0]) + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(v[1]),
             etapes: [maj(v[0]) + ' : c\'est ' + b(v[1]) + '.', 'L\'éluant (phase mobile) monte sur la plaque (phase fixe), de la ligne de dépôt jusqu\'au front.'],
             indices: ['Phase fixe : la plaque. Phase mobile : l\'éluant.'], duree: 35 };
  }
  var NOTIONS = [
    { q: 'la chromatographie permet de séparer les espèces d\'un mélange', vrai: true, d: 'Et de les identifier par comparaison avec des références.' },
    { q: 'l\'éluant est la phase fixe', vrai: false, d: 'L\'éluant est la phase mobile ; la phase fixe est la plaque.' },
    { q: 'la ligne de dépôt doit être au-dessus du niveau de l\'éluant dans la cuve', vrai: true, d: 'Sinon les dépôts se dissoudraient dans l\'éluant de la cuve.' },
    { q: 'on trace la ligne de dépôt au stylo à encre', vrai: false, d: 'On la trace au crayon : l\'encre serait entraînée par l\'éluant.' },
    { q: 'l\'éluant monte le long de la plaque par capillarité', vrai: true, d: 'C\'est l\'élution.' },
    { q: 'toutes les espèces montent à la même hauteur sur la plaque', vrai: false, d: 'Chaque espèce est plus ou moins entraînée : c\'est ce qui les sépare.' },
    { q: 'on révèle un chromatogramme quand les espèces sont incolores', vrai: true, d: 'La révélation fait apparaître les taches.' },
    { q: 'une lampe UV permet de révéler certaines taches incolores', vrai: true, d: 'On peut aussi utiliser un révélateur chimique (diiode, permanganate de potassium).' },
    { q: 'un dépôt qui donne plusieurs taches est une espèce pure', vrai: false, d: 'Plusieurs taches : le dépôt est un mélange.' },
    { q: 'deux taches à la même hauteur, sur une même plaque, correspondent à la même espèce', vrai: true, d: 'C\'est la lecture horizontale du chromatogramme.' }
  ];
  var NOTIONS_RF = [
    { q: 'le rapport frontal s\'exprime en centimètres', vrai: false, d: 'C\'est le quotient de deux longueurs : il n\'a pas d\'unité.' },
    { q: 'un rapport frontal peut valoir 1,2', vrai: false, d: 'Une espèce ne monte pas plus haut que l\'éluant : R_f ≤ 1.' },
    { q: 'le rapport frontal est le quotient h ÷ H', vrai: true, d: 'h : distance parcourue par l\'espèce ; H : distance parcourue par l\'éluant.' },
    { q: 'la distance h se mesure à partir de la ligne de dépôt', vrai: true, d: 'Jusqu\'au centre de la tache.' },
    { q: 'deux espèces de même rapport frontal, sur la même plaque, sont identiques', vrai: true, d: 'Elles ont migré à la même hauteur.' },
    { q: 'H est la distance entre le bas de la plaque et le front de l\'éluant', vrai: false, d: 'H se mesure à partir de la ligne de dépôt, pas du bas de la plaque.' }
  ];
  function vf(rnd, banque, famille) {
    var v = rnd.choix(banque);
    return { famille: famille, enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d.replace('R_f', RF)], indices: ['Relis la leçon.'], duree: 30 };
  }

  /* ======================================================================= */
  /* Un chromatogramme dessiné                                               */
  /* ======================================================================= */
  var NIVEAUX = [20, 35, 50, 65, 80];                      // rapports frontaux possibles, en centièmes
  var Y_BASE = 196, Y_FRONT = 36;
  // depots : [{ n, rf: [centièmes] }]
  function plaque(depots) {
    var pas = 56, W = 40 + pas * (depots.length + 1) + 90, x2 = 20 + pas * (depots.length + 1);
    var g = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="236" viewBox="0 0 ' + W + ' 236" style="display:block;margin:.4rem 0;background:#ffffff;border-radius:8px" font-family="sans-serif">';
    g += '<rect x="20" y="14" width="' + (x2 - 20) + '" height="212" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>';
    g += '<line data-l="base" x1="20" y1="' + Y_BASE + '" x2="' + x2 + '" y2="' + Y_BASE + '" stroke="#475569" stroke-width="1.2"/>';
    g += '<line data-l="front" x1="20" y1="' + Y_FRONT + '" x2="' + x2 + '" y2="' + Y_FRONT + '" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 4"/>';
    g += '<text x="' + (x2 + 8) + '" y="' + (Y_FRONT + 4) + '" font-size="11" fill="#7c3aed">front de l\'éluant</text><text x="' + (x2 + 8) + '" y="' + (Y_BASE + 4) + '" font-size="11" fill="#64748b">ligne de dépôt</text>';
    depots.forEach(function (d, i) {
      var x = 20 + pas * (i + 1);
      g += '<text x="' + x + '" y="' + (Y_BASE + 20) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">' + d.n + '</text>';
      d.rf.forEach(function (r) { g += '<circle data-d="' + d.n + '" cx="' + x + '" cy="' + (Y_BASE - r / 100 * (Y_BASE - Y_FRONT)) + '" r="7" fill="#6d28d9"/>'; });
    });
    return g + '</svg>';
  }
  // un échantillon M et des références : M contient certaines références, plus d'éventuelles espèces inconnues
  function tirage(rnd, nbRefs, forcer) {
    var niveaux = rnd.melange(NIVEAUX), refs = 'ABC'.split('').slice(0, nbRefs).map(function (n, i) { return { n: n, rf: [niveaux[i]] }; });
    var dedans = refs.filter(function () { return rnd.booleen(0.55); }), libres = niveaux.slice(nbRefs);
    var extra = rnd.entier(0, Math.min(libres.length, 3 - dedans.length > 1 ? 1 : 3 - dedans.length));
    if (dedans.length + extra === 0) { if (rnd.booleen(0.6)) dedans = [refs[rnd.entier(0, nbRefs - 1)]]; else extra = 1; }
    if (forcer === 'melange' && dedans.length + extra < 2) extra = 2 - dedans.length;
    var rf = dedans.map(function (r) { return r.rf[0]; }).concat(libres.slice(0, extra)).sort(function (x, y) { return x - y; });
    return { M: { n: 'M', rf: rf }, refs: refs, dedans: dedans, depots: [{ n: 'M', rf: rf }].concat(refs) };
  }
  function presente(T) {
    return p('On a réalisé la chromatographie d\'un échantillon ' + b('M') + ' et de ' + (T.refs.length === 2 ? 'deux' : 'trois') + ' espèces de référence ' + et(T.refs.map(function (r) { return r.n; })) + '. Voici le chromatogramme après révélation :') + plaque(T.depots);
  }

  /* ======================================================================= */
  /* P2 — lecture verticale                                                  */
  /* ======================================================================= */
  function melangeVf(rnd) {
    var T = tirage(rnd, rnd.entier(2, 3), rnd.booleen(0.5) ? 'melange' : null), n = T.M.rf.length, ditMelange = rnd.booleen(0.5), vrai = ditMelange === (n > 1);
    return { famille: 'melange-vf', enonce: presente(T) + p('Vrai ou faux : l\'échantillon M ' + (ditMelange ? 'est un mélange' : 'ne contient qu\'une seule espèce chimique') + '.'), type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: ['Lecture verticale : au-dessus du dépôt M, on compte ' + n + ' tache' + s(n) + '.', (vrai ? b('Vrai') : b('Faux')) + ' : ' + (n > 1 ? 'plusieurs taches, M est ' + b('un mélange') + '.' : 'une seule tache, M ne contient qu\'' + b('une seule espèce') + '.')],
             indices: ['Compte les taches à la verticale du dépôt M.', 'Une tache : une espèce. Plusieurs taches : un mélange.'], duree: 40 };
  }
  function nbEspeces(rnd) {
    var T = tirage(rnd, rnd.entier(2, 3), 'melange'), n = T.M.rf.length;
    return { famille: 'nb-especes', enonce: presente(T) + p('Combien d\'espèces chimiques, au moins, l\'échantillon ' + b('M') + ' contient-il ?'), type: 'nombre', reponse: n,
             etapes: ['Lecture verticale : on compte les taches à la verticale du dépôt M.', 'Il y a ' + n + ' taches : M contient au moins ' + b(n + ' espèces') + '.'],
             indices: ['Chaque tache correspond à une espèce chimique.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P3 — lecture horizontale                                                */
  /* ======================================================================= */
  function identifier(rnd) {
    var T = tirage(rnd, 2, null), a = T.dedans.indexOf(T.refs[0]) >= 0, bb = T.dedans.indexOf(T.refs[1]) >= 0;
    var choix = ['A seulement', 'B seulement', 'A et B', 'ni A ni B'], bon = a && bb ? 2 : a ? 0 : bb ? 1 : 3;
    return { famille: 'identifier', enonce: presente(T) + p('Quelles espèces de référence l\'échantillon M contient-il ?'), type: 'qcm', choix: choix, correct: bon,
             etapes: T.refs.map(function (r) { var d = T.dedans.indexOf(r) >= 0; return 'M ' + (d ? 'a une tache' : 'n\'a pas de tache') + ' à la hauteur de celle de ' + r.n + ' : il ' + (d ? 'contient ' : 'ne contient pas ') + r.n + '.'; })
               .concat(['M contient donc ' + b(choix[bon]) + '.']),
             indices: ['Lecture horizontale : deux taches à la même hauteur correspondent à la même espèce.'], duree: 55 };
  }
  function contientVf(rnd) {
    var T = tirage(rnd, 3, null), r = rnd.choix(T.refs), d = T.dedans.indexOf(r) >= 0;
    return { famille: 'contient-vf', enonce: presente(T) + p('Vrai ou faux : l\'échantillon M contient l\'espèce ' + b(r.n) + '.'), type: 'vraifaux', correct: d ? 0 : 1,
             etapes: ['Lecture horizontale : on cherche, à la verticale de M, une tache à la même hauteur que celle de ' + r.n + '.', (d ? b('Vrai') : b('Faux')) + ' : M ' + (d ? 'a une tache à cette hauteur, il contient ' + r.n + '.' : 'n\'a aucune tache à cette hauteur, il ne contient pas ' + r.n + '.')],
             indices: ['Trace mentalement une horizontale passant par la tache de ' + r.n + '.'], duree: 45 };
  }
  var VERDICTS = ['P est pur et c\'est bien l\'espèce attendue', 'P contient R, mais il reste du réactif', 'P contient R et une impureté inconnue', 'P ne contient pas l\'espèce attendue'];
  function purete(rnd) {
    var niveaux = rnd.melange(NIVEAUX), R = niveaux[0], A = niveaux[1], X = niveaux[2], cas = rnd.entier(0, 3);
    var rfP = [[R], [R, A], [R, X], rnd.choix([[A], [X]])][cas].slice().sort(function (x, y) { return x - y; });
    var depots = [{ n: 'P', rf: rfP }, { n: 'R', rf: [R] }, { n: 'A', rf: [A] }];
    return { famille: 'purete', enonce: p('Après une synthèse, on réalise la chromatographie du produit obtenu ' + b('P') + ', de l\'espèce attendue de référence ' + b('R') + ' et du réactif ' + b('A') + ' :') + plaque(depots) + p('Que peut-on conclure ?'),
             type: 'qcm', choix: VERDICTS.slice(), correct: cas,
             etapes: ['P donne ' + rfP.length + ' tache' + s(rfP.length) + ' : ' + (rfP.length > 1 ? 'c\'est un mélange, le produit n\'est pas pur.' : 'il ne contient qu\'une espèce.'),
                      'P ' + (rfP.indexOf(R) >= 0 ? 'a' : 'n\'a pas de') + ' tache à la hauteur de R, et ' + (rfP.indexOf(A) >= 0 ? 'a une' : 'n\'a pas de') + ' tache à la hauteur de A.',
                      'Conclusion : ' + b(VERDICTS[cas]) + '.'],
             indices: ['Combien de taches donne P ?', 'Compare la hauteur des taches de P à celles de R et de A.'], duree: 60 };
  }

  /* ======================================================================= */
  /* P4 — le rapport frontal                                                 */
  /* ======================================================================= */
  // H en cm, et les rapports frontaux (centièmes) pour lesquels h tombe juste au dixième de cm
  function mesures(rnd) {
    var H = rnd.choix([4, 5, 8, 10]), pasRf = H === 10 ? 1 : H === 5 ? 2 : 5, rf = pasRf * rnd.entier(Math.ceil(15 / pasRf), Math.floor(90 / pasRf));
    return { H: H * 10, rf: rf, h: rf * H / 10, pasRf: pasRf };
  }
  function calculRf(rnd) {
    var m = mesures(rnd);
    return { famille: 'rf', enonce: p('Sur un chromatogramme, l\'éluant a parcouru ' + b('H = ' + cm(m.H) + ' cm') + ' depuis la ligne de dépôt. Une espèce a parcouru ' + b('h = ' + cm(m.h) + ' cm') + '.') + p('Calculer le rapport frontal ' + RF + ' de cette espèce.'),
             type: 'nombre', reponse: m.rf / 100,
             etapes: ['Le rapport frontal est ' + RF + ' = h ÷ H.', RF + ' = ' + cm(m.h) + ' ÷ ' + cm(m.H) + ' = ' + b(rfEcrit(m.rf)) + ' (sans unité).'],
             indices: ['Divise la distance parcourue par l\'espèce par celle parcourue par l\'éluant.', 'Le résultat est inférieur à 1 et n\'a pas d\'unité.'], duree: 60 };
  }
  function calculH(rnd) {
    var m = mesures(rnd);
    return { famille: 'h', enonce: p('Dans les conditions de l\'expérience, une espèce a pour rapport frontal ' + b(RF + ' = ' + rfEcrit(m.rf)) + '. L\'éluant a parcouru ' + b('H = ' + cm(m.H) + ' cm') + ' depuis la ligne de dépôt.') + p('À quelle distance h de la ligne de dépôt se trouve la tache de cette espèce, en cm ?'),
             type: 'nombre', reponse: m.h / 10, unite: 'cm',
             etapes: [RF + ' = h ÷ H, donc h = ' + RF + ' × H.', 'h = ' + rfEcrit(m.rf) + ' × ' + cm(m.H) + ' = ' + b(cm(m.h) + ' cm') + '.'],
             indices: ['Pars de la formule ' + RF + ' = h ÷ H.', 'h = ' + RF + ' × H.'], duree: 70 };
  }
  function identifierRf(rnd) {
    var m = mesures(rnd), connue = rnd.booleen(0.75), dispo = [], r;
    for (r = 15; r <= 90; r += 5) if (Math.abs(r - m.rf) >= 10) dispo.push(r);
    var autres = rnd.melange(dispo).slice(0, connue ? 2 : 3), refs = rnd.melange(connue ? autres.concat([m.rf]) : autres).map(function (v, i) { return { n: 'ABC'.charAt(i), rf: v }; });
    var choix = refs.map(function (x) { return 'l\'espèce ' + x.n; }).concat(['aucune des trois']), bon = connue ? refs.map(function (x) { return x.rf; }).indexOf(m.rf) : 3;
    return { famille: 'identifier-rf', enonce: p('Sur une plaque, l\'éluant a parcouru ' + b('H = ' + cm(m.H) + ' cm') + ' et une espèce inconnue ' + b('h = ' + cm(m.h) + ' cm') + '.') +
               p('Dans les mêmes conditions, on connaît les rapports frontaux de trois espèces : ' + refs.map(function (x) { return x.n + ' : ' + RF + ' = ' + rfEcrit(x.rf); }).join(' ; ') + '.') + p('Quelle est l\'espèce inconnue ?'),
             type: 'qcm', choix: choix, correct: bon,
             etapes: ['On calcule le rapport frontal de l\'espèce inconnue : ' + RF + ' = ' + cm(m.h) + ' ÷ ' + cm(m.H) + ' = ' + rfEcrit(m.rf) + '.',
                      connue ? 'C\'est le rapport frontal de ' + refs[bon].n + ' : l\'espèce inconnue est ' + b('l\'espèce ' + refs[bon].n) + '.' : 'Aucune des trois espèces n\'a ce rapport frontal : ' + b('aucune des trois') + '.'],
             indices: ['Calcule d\'abord ' + RF + ' = h ÷ H.', 'Deux espèces de même rapport frontal, dans les mêmes conditions, sont identiques.'], duree: 80 };
  }

  MathsExos.register({
    id: 'pc-chromatographie',
    competence: 'pc-chromatographie',
    level: '2nde',
    titre: 'La chromatographie sur couche mince',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 45 ? vocabulaire(rnd) : vf(rnd, NOTIONS, 'notion-vf');
      if (palier === 2) return r <= 50 ? melangeVf(rnd) : nbEspeces(rnd);
      if (palier === 3) return r <= 38 ? identifier(rnd) : r <= 68 ? contientVf(rnd) : purete(rnd);
      return r <= 38 ? calculRf(rnd) : r <= 62 ? calculH(rnd) : r <= 85 ? identifierRf(rnd) : vf(rnd, NOTIONS_RF, 'rf-vf');
    }
  });
})();
