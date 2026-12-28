/*
 * pc-composition-melange — corps pur ou mélange, pourcentage volumique et
 * pourcentage massique (leçon 2nde « Corps purs, mélanges et composition »).
 *
 * Les formes suivent les trois volets de la leçon :
 *   P1  corps pur ou mélange : d'après le nom d'une substance, d'après la
 *       liste de ses espèces chimiques ; des vrai/faux ;
 *   P2  utiliser un pourcentage : le volume ou la masse d'un constituant
 *       (V(X) = Pv × V(mélange)), et calculer un pourcentage à partir de deux
 *       volumes ou de deux masses ;
 *   P3  retourner la relation : la quantité de mélange qui contient une
 *       quantité donnée, l'autre constituant (100 % − …), le pourcentage qui
 *       manque quand on connaît les autres, l'écriture décimale ;
 *   P4  les pièges : oublier de diviser par 100, diviser par l'autre
 *       constituant au lieu du mélange entier, deux unités différentes, des
 *       vrai/faux.
 *
 * Les pourcentages sont donnés en % et les réponses en % portent l'unité
 * « % ». Les quantités sont choisies pour que tout tombe juste. Tout est
 * écrit en texte (pas de LaTeX).
 */
(function () {
  'use strict';

  // un mélange et un de ses constituants, avec son pourcentage (en volume ou en masse)
  var VOLUMIQUES = [
    { mel: 'd\'air', X: 'de dioxygène', pct: 21, u: 'L', reste: 'autres gaz' }, { mel: 'd\'air', X: 'de diazote', pct: 78, u: 'L', reste: 'autres gaz' },
    { mel: 'de vin', X: 'd\'éthanol', pct: 12, u: 'mL', reste: 'eau et autres constituants' }, { mel: 'de vinaigre', X: 'd\'acide éthanoïque', pct: 8, u: 'mL', reste: 'eau' },
    { mel: 'de solution hydroalcoolique', X: 'd\'éthanol', pct: 70, u: 'mL', reste: 'eau et autres constituants' }, { mel: 'd\'air expiré', X: 'de dioxyde de carbone', pct: 4, u: 'L', reste: 'autres gaz' }
  ];
  var MASSIQUES = [
    { mel: 'de chocolat noir', X: 'de cacao', pct: 70, u: 'g', reste: 'sucre et autres ingrédients' }, { mel: 'de laiton', X: 'de zinc', pct: 30, u: 'g', reste: 'cuivre' },
    { mel: 'd\'or 18 carats', X: 'd\'or', pct: 75, u: 'g', reste: 'argent et cuivre' }, { mel: 'd\'acier inoxydable', X: 'de chrome', pct: 18, u: 'g', reste: 'fer et autres métaux' },
    { mel: 'de bronze', X: 'd\'étain', pct: 12, u: 'g', reste: 'cuivre' }, { mel: 'de confiture', X: 'de sucre', pct: 55, u: 'g', reste: 'fruits' }, { mel: 'd\'eau salée', X: 'de sel', pct: 3, u: 'g', reste: 'eau' }
  ];
  var TOTAUX = [20, 50, 100, 200, 250, 400, 500];

  /* --- Les écritures ---------------------------------------------------- */
  function arr(v) { return Math.round(v * 1e4) / 1e4; }
  function fmt(v) { return String(arr(v)).replace('.', ','); }
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function tirage(rnd) {
    var enMasse = rnd.booleen(), c = rnd.choix(enMasse ? MASSIQUES : VOLUMIQUES), total = rnd.choix(TOTAUX);
    return { c: c, total: total, part: arr(c.pct * total / 100), P: enMasse ? 'Pm' : 'Pv', g: enMasse ? 'm' : 'V', quoi: enMasse ? 'massique' : 'volumique', grandeur: enMasse ? 'masse' : 'volume', en: enMasse ? 'en masse' : 'en volume' };
  }

  /* ======================================================================= */
  /* P1 — corps pur ou mélange                                               */
  /* ======================================================================= */
  var SUBSTANCES = [
    { nom: 'l\'eau distillée', pur: true, d: 'Elle ne contient que des molécules d\'eau H₂O.' }, { nom: 'le dioxygène', pur: true, d: 'Il ne contient que des molécules O₂.' },
    { nom: 'le diazote', pur: true, d: 'Il ne contient que des molécules N₂.' }, { nom: 'le cuivre', pur: true, d: 'Il ne contient que des atomes de cuivre Cu.' },
    { nom: 'le sucre de table (saccharose)', pur: true, d: 'Il ne contient que des molécules de saccharose.' }, { nom: 'l\'or pur', pur: true, d: 'Il ne contient que des atomes d\'or Au.' },
    { nom: 'l\'air', pur: false, d: 'Il contient du diazote, du dioxygène et d\'autres gaz.' }, { nom: 'l\'eau salée', pur: false, d: 'Elle contient de l\'eau et des ions sodium et chlorure.' },
    { nom: 'l\'eau minérale', pur: false, d: 'Elle contient de l\'eau et des minéraux dissous.' }, { nom: 'le laiton', pur: false, d: 'C\'est un alliage de cuivre et de zinc.' },
    { nom: 'le jus d\'orange', pur: false, d: 'Il contient de l\'eau, des sucres, des vitamines, de la pulpe.' }, { nom: 'le vinaigre', pur: false, d: 'Il contient de l\'eau et de l\'acide éthanoïque.' }
  ];
  function substance(rnd) {
    var s = rnd.choix(SUBSTANCES), dit = rnd.booleen(), juste = dit === s.pur;
    return { famille: 'substance', enonce: p('Vrai ou faux : ' + s.nom + ' est ' + b(dit ? 'un corps pur' : 'un mélange') + '.'), type: 'vraifaux', correct: juste ? 0 : 1,
             etapes: [s.d, (juste ? b('Vrai') : b('Faux')) + ' : c\'est ' + b(s.pur ? 'un corps pur' : 'un mélange') + ' (' + (s.pur ? 'une seule espèce chimique' : 'plusieurs espèces chimiques') + ').'],
             indices: ['Combien d\'espèces chimiques différentes contient-il ?'], duree: 40 };
  }
  var LISTES = [['H₂O'], ['O₂'], ['N₂'], ['Cu'], ['CO₂'], ['N₂', 'O₂'], ['H₂O', 'Na⁺', 'Cl⁻'], ['H₂O', 'C₆H₁₂O₆'], ['Cu', 'Zn'], ['H₂O', 'C₂H₆O'], ['N₂', 'O₂', 'CO₂'], ['H₂O', 'CO₂']];
  function especes(rnd) {
    var l = rnd.choix(LISTES), n = l.length, bon = n === 1 ? 'un corps pur' : 'un mélange de ' + n + ' espèces chimiques';
    var choix = rnd.melange(['un corps pur', 'un mélange de 2 espèces chimiques', 'un mélange de 3 espèces chimiques', 'un mélange de 4 espèces chimiques']);
    return { famille: 'especes', enonce: p('À la loupe, un échantillon ne contient que les entités suivantes, en très grand nombre : ' + b(l.join(', ')) + '.') + p('Cet échantillon est :'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['On compte les formules différentes : ' + n + '. Le nombre d\'entités de chaque sorte ne compte pas.', (n === 1 ? 'Une seule espèce chimique' : n + ' espèces chimiques') + ' : c\'est ' + b(bon) + '.'],
             indices: ['Une formule = une espèce chimique.'], duree: 45 };
  }
  var NOTIONS_1 = [
    { q: 'un corps pur ne contient qu\'une seule espèce chimique', vrai: true, d: 'C\'est sa définition.' },
    { q: 'un mélange contient plusieurs espèces chimiques', vrai: true, d: 'Au moins deux.' },
    { q: 'un mélange homogène est un corps pur', vrai: false, d: 'On n\'y distingue rien à l\'œil nu, mais il contient plusieurs espèces chimiques : l\'eau salée, l\'air.' },
    { q: 'dans un mélange hétérogène, on distingue au moins deux phases à l\'œil nu', vrai: true, d: 'Par exemple deux liquides non miscibles, comme l\'eau et l\'huile.' },
    { q: 'une espèce chimique est représentée par une formule', vrai: true, d: 'Par exemple H₂O pour l\'eau.' },
    { q: 'deux liquides miscibles forment un mélange hétérogène', vrai: false, d: 'Ils forment un mélange homogène, à une seule phase.' }
  ];
  var NOTIONS_4 = [
    { q: 'un pourcentage massique s\'exprime en grammes', vrai: false, d: 'C\'est le quotient de deux masses : il n\'a pas d\'unité.' },
    { q: 'la somme des pourcentages de tous les constituants d\'un mélange vaut 100 %', vrai: true, d: 'Tout le mélange est réparti entre ses constituants.' },
    { q: 'pour calculer un pourcentage volumique, les deux volumes doivent être dans la même unité', vrai: true, d: 'Sinon le quotient n\'a pas de sens.' },
    { q: 'l\'air contient environ 78 % de dioxygène', vrai: false, d: 'C\'est le diazote : 78 % de diazote, 21 % de dioxygène, 1 % d\'autres gaz.' },
    { q: 'un pourcentage de 0,25 s\'écrit aussi 25 %', vrai: true, d: '0,25 = 25 ÷ 100.' },
    { q: 'le pourcentage massique d\'une espèce peut dépasser 100 %', vrai: false, d: 'Un constituant ne peut pas peser plus que le mélange entier.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai.') : b('Faux.')) + ' ' + v.d, 'À retenir : corps pur, une seule espèce ; mélange, plusieurs, dont on donne les proportions en volume ou en masse.'],
             indices: ['Reviens aux définitions.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P2 — utiliser et calculer un pourcentage                                */
  /* ======================================================================= */
  function part(rnd) {
    var t = tirage(rnd), c = t.c;
    return { famille: 'part', enonce: p('Un échantillon ' + c.mel + ' contient, ' + t.en + ', ' + b(c.pct + ' %') + ' ' + c.X + '.') + p((t.g === 'm' ? 'Quelle est la masse ' : 'Quel est le volume ') + c.X + ' dans ' + b(t.total + ' ' + c.u) + ' de ce mélange ?'),
             type: 'nombre', reponse: t.part, unite: c.u,
             etapes: ['Dans un calcul, le pourcentage s\'écrit en décimal : ' + c.pct + ' % = ' + fmt(c.pct / 100) + '.', t.g + '(X) = ' + t.P + '(X) × ' + t.g + '(mélange) = ' + fmt(c.pct / 100) + ' × ' + t.total + ' = ' + b(fmt(t.part) + ' ' + c.u) + '.'],
             indices: ['Commence par écrire ' + c.pct + ' % sous forme décimale.', 'Le constituant est une partie du mélange : le résultat est plus petit que ' + t.total + ' ' + c.u + '.'], duree: 70 };
  }
  function pourcentage(rnd) {
    var t = tirage(rnd), c = t.c;
    return { famille: 'pourcentage', enonce: p(b(t.total + ' ' + c.u) + ' ' + c.mel + ' contiennent ' + b(fmt(t.part) + ' ' + c.u) + ' ' + c.X + '.') + p('Quel est le pourcentage ' + t.quoi + ' ' + c.X + ' ? Réponds en %.'),
             type: 'nombre', reponse: c.pct, unite: '%',
             etapes: [t.P + '(X) = ' + t.g + '(X) ÷ ' + t.g + '(mélange) = ' + fmt(t.part) + ' ÷ ' + t.total + ' = ' + fmt(c.pct / 100) + '.', 'En pourcentage : ' + fmt(c.pct / 100) + ' × 100 = ' + b(c.pct + ' %') + '.'],
             indices: ['Divise la ' + t.grandeur + ' du constituant par celle du mélange.', 'Puis multiplie par 100 pour l\'écrire en %.'], duree: 70 };
  }

  /* ======================================================================= */
  /* P3 — retourner la relation                                              */
  /* ======================================================================= */
  function tout(rnd) {
    var t = tirage(rnd), c = t.c;
    return { famille: 'tout', enonce: p('Un échantillon ' + c.mel + ' contient, ' + t.en + ', ' + b(c.pct + ' %') + ' ' + c.X + '.') + p((t.g === 'm' ? 'Quelle masse' : 'Quel volume') + ' de cet échantillon contient ' + b(fmt(t.part) + ' ' + c.u) + ' ' + c.X + ' ?'),
             type: 'nombre', reponse: t.total, unite: c.u,
             etapes: [c.pct + ' % = ' + fmt(c.pct / 100) + '. De ' + t.P + '(X) = ' + t.g + '(X) ÷ ' + t.g + '(mélange), on tire ' + t.g + '(mélange) = ' + t.g + '(X) ÷ ' + t.P + '(X).',
                      t.g + '(mélange) = ' + fmt(t.part) + ' ÷ ' + fmt(c.pct / 100) + ' = ' + b(t.total + ' ' + c.u) + '.', 'Vérification : ' + fmt(c.pct / 100) + ' × ' + t.total + ' = ' + fmt(t.part) + ' ' + c.u + '.'],
             indices: ['Le mélange entier est plus grand que le constituant.', 'Divise par le pourcentage écrit en décimal.'], duree: 100 };
  }
  var DEUX = [
    { mel: 'de laiton', X: 'de zinc', Y: 'de cuivre', pct: 30, u: 'g', en: 'en masse' }, { mel: 'de bronze', X: 'd\'étain', Y: 'de cuivre', pct: 12, u: 'g', en: 'en masse' },
    { mel: 'de vinaigre', X: 'd\'acide éthanoïque', Y: 'd\'eau', pct: 8, u: 'mL', en: 'en volume' }, { mel: 'd\'eau salée', X: 'de sel', Y: 'd\'eau', pct: 3, u: 'g', en: 'en masse' },
    { mel: 'd\'eau sucrée', X: 'de sucre', Y: 'd\'eau', pct: 15, u: 'g', en: 'en masse' }
  ];
  function reste(rnd) {
    var c = rnd.choix(DEUX), total = rnd.choix(TOTAUX), autre = 100 - c.pct, r = arr(autre * total / 100);
    return { famille: 'reste', enonce: p('Un échantillon ' + c.mel + ' ne contient que deux constituants. Il contient, ' + c.en + ', ' + b(c.pct + ' %') + ' ' + c.X + ' ; le reste est ' + (c.Y === 'd\'eau' ? 'de l\'eau' : 'du cuivre') + '.') +
             p((c.u === 'g' ? 'Quelle masse' : 'Quel volume') + ' ' + c.Y + ' y a-t-il dans ' + b(total + ' ' + c.u) + ' de ce mélange ?'), type: 'nombre', reponse: r, unite: c.u,
             etapes: ['Les pourcentages font 100 % : l\'autre constituant représente 100 % − ' + c.pct + ' % = ' + autre + ' % = ' + fmt(autre / 100) + '.', fmt(autre / 100) + ' × ' + total + ' = ' + b(fmt(r) + ' ' + c.u) + '.'],
             indices: ['Quel est le pourcentage de l\'autre constituant ?'], duree: 90 };
  }
  var TROIS = [[78, 21], [60, 30], [50, 35], [45, 40], [70, 18], [55, 25], [80, 15]];
  function manque(rnd) {
    var d = rnd.choix(TROIS), r = 100 - d[0] - d[1];
    return { famille: 'manque', enonce: p('Un mélange contient trois constituants A, B et C. Le pourcentage massique de A est ' + b(d[0] + ' %') + ', celui de B est ' + b(d[1] + ' %') + '.') + p('Quel est le pourcentage massique de C ? Réponds en %.'),
             type: 'nombre', reponse: r, unite: '%',
             etapes: ['Les pourcentages de tous les constituants font 100 %.', 'Pm(C) = 100 % − ' + d[0] + ' % − ' + d[1] + ' % = ' + b(r + ' %') + '.'],
             indices: ['Que vaut la somme de tous les pourcentages ?'], duree: 60 };
  }
  function decimal(rnd) {
    var pct = rnd.choix([2, 5, 8, 12, 21, 35, 40, 75, 78, 90]), versPct = rnd.booleen(), dec = fmt(pct / 100);
    var bon = versPct ? pct + ' %' : dec, faux = versPct ? [fmt(pct / 10) + ' %', fmt(pct * 10) + ' %', fmt(pct / 100) + ' %'] : [fmt(pct / 10), fmt(pct / 1000), String(pct)];
    var choix = rnd.melange([bon].concat(faux));
    return { famille: 'decimal', enonce: p(versPct ? 'Un calcul donne un pourcentage volumique ' + b('Pv = ' + dec) + '. Comment l\'écrit-on en pourcentage ?' : 'Un mélange contient ' + b(pct + ' %') + ' d\'une espèce. Quelle valeur utilise-t-on dans un calcul ?'),
             type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['« Pour cent » veut dire « divisé par 100 » : ' + pct + ' % = ' + pct + ' ÷ 100 = ' + dec + '.', 'La réponse est donc ' + b(bon) + '.'],
             indices: ['% signifie « sur 100 ».'], duree: 45 };
  }

  /* ======================================================================= */
  /* P4 — les pièges                                                         */
  /* ======================================================================= */
  function piegePct(rnd) {
    var t = tirage(rnd), c = t.c, faux = c.pct * t.total;
    var choix = [fmt(t.part) + ' ' + c.u, fmt(faux) + ' ' + c.u, fmt(arr(t.total / c.pct)) + ' ' + c.u, fmt(arr(t.total - c.pct)) + ' ' + c.u];
    if (choix.some(function (x, i) { return choix.indexOf(x) !== i; }) || t.total <= c.pct) return piegePct(rnd);
    choix = rnd.melange(choix);
    return { famille: 'piege-pct', enonce: p('Un échantillon ' + c.mel + ' contient, ' + t.en + ', ' + b(c.pct + ' %') + ' ' + c.X + '. Pour ' + b(t.total + ' ' + c.u) + ' de mélange, un élève calcule : « ' + c.pct + ' × ' + t.total + ' = ' + fmt(faux) + ' ' + c.u + ' ».') +
             p('Quelle est la bonne valeur ?'), type: 'qcm', choix: choix, correct: choix.indexOf(fmt(t.part) + ' ' + c.u),
             etapes: [fmt(faux) + ' ' + c.u + ', c\'est plus que le mélange entier (' + t.total + ' ' + c.u + ') : impossible. L\'élève a oublié que ' + c.pct + ' % = ' + fmt(c.pct / 100) + '.',
                      fmt(c.pct / 100) + ' × ' + t.total + ' = ' + b(fmt(t.part) + ' ' + c.u) + '.'],
             indices: ['Un constituant ne peut pas dépasser le mélange.', 'Écris le pourcentage en décimal.'], duree: 70 };
  }
  var COUPLES = [[40, 160], [20, 180], [50, 150], [30, 170], [25, 100], [10, 190], [60, 140], [75, 425]];
  var SOLIDES = [{ X: 'de sucre', mel: 'eau sucrée' }, { X: 'de sel', mel: 'eau salée' }, { X: 'de sirop', mel: 'boisson' }];
  function piegeTotal(rnd) {
    var d = rnd.choix(COUPLES), s = rnd.choix(SOLIDES), total = d[0] + d[1], pct = arr(100 * d[0] / total);
    return { famille: 'piege-total', enonce: p('On mélange ' + b(d[0] + ' g') + ' ' + s.X + ' et ' + b(d[1] + ' g') + ' d\'eau.') + p('Quel est le pourcentage massique ' + s.X + ' dans ce mélange ? Réponds en %.'),
             type: 'nombre', reponse: pct, unite: '%',
             etapes: ['La masse du mélange est la somme des deux : ' + d[0] + ' + ' + d[1] + ' = ' + total + ' g. On ne divise pas par la masse d\'eau seule.',
                      'Pm = ' + d[0] + ' ÷ ' + total + ' = ' + fmt(d[0] / total) + ' = ' + b(fmt(pct) + ' %') + '.'],
             indices: ['Quelle est la masse de tout le mélange ?'], duree: 90 };
  }
  var UNITES = [[25, 1], [50, 2], [30, 1.5], [120, 2], [45, 0.5], [80, 4]];
  function piegeUnite(rnd) {
    var d = rnd.choix(UNITES), g = d[1] * 1000, pct = arr(100 * d[0] / g);
    return { famille: 'piege-unite', enonce: p('Un échantillon de ' + b(fmt(d[1]) + ' kg') + ' d\'eau de mer contient ' + b(d[0] + ' g') + ' de sel.') + p('Quel est le pourcentage massique de sel ? Réponds en %.'), type: 'nombre', reponse: pct, unite: '%',
             etapes: ['Les deux masses dans la même unité : ' + fmt(d[1]) + ' kg = ' + g + ' g.', 'Pm = ' + d[0] + ' ÷ ' + g + ' = ' + fmt(d[0] / g) + ' = ' + b(fmt(pct) + ' %') + '.'],
             indices: ['Les deux masses sont-elles dans la même unité ?'], duree: 90 };
  }

  MathsExos.register({
    id: 'pc-composition-melange',
    competence: 'pc-composition-melange',
    level: '2nde',
    titre: 'Corps purs, mélanges et composition',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 35 ? substance(rnd) : r <= 65 ? especes(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return r <= 50 ? part(rnd) : pourcentage(rnd);
      if (palier === 3) return r <= 30 ? tout(rnd) : r <= 55 ? reste(rnd) : r <= 78 ? manque(rnd) : decimal(rnd);
      return r <= 28 ? piegePct(rnd) : r <= 54 ? piegeTotal(rnd) : r <= 76 ? piegeUnite(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
