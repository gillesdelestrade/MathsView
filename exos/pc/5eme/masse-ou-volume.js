/*
 * Exercices « Masse ou volume ? » (5ème, physique-chimie).
 *
 * Sept familles :
 *   - grandeur : une phrase de la vie courante (« la bouteille contient 1,5 L »)
 *     — parle-t-elle d'une masse ou d'un volume ? ;
 *   - unité : reconnaître, parmi quatre unités, celle de masse (ou de volume) ;
 *   - notion : les deux questions (combien c'est lourd ? quelle place ça
 *     occupe ?), les instruments, et pourquoi 1 L d'eau pèse 1 kg — en QCM et
 *     vrai/faux ;
 *   - eau : passer du volume à la masse (et retour) POUR L'EAU, 1 mL ↔ 1 g,
 *     1 L ↔ 1 kg, 1 m³ ↔ 1 t, puis avec une conversion en plus ;
 *   - comparer : un litre de chaque (même place, pas la même masse) ou un kilo
 *     de chaque (même masse, pas la même place), avec les questions pièges
 *     « lequel est le plus lourd, du kilo de plumes ou du kilo de plomb ? » ;
 *   - seulement l'eau : « 3 L de miel pèsent exactement 3 kg », vrai ou faux ;
 *   - tare : la bouteille vide, la bouteille pleine d'eau, sa contenance.
 *
 * Les paliers :
 *   P1  reconnaître la grandeur et l'unité, les notions, l'eau « même nombre » ;
 *   P2  l'eau avec des décimaux et des m³, un litre ou un kilo de deux matières ;
 *   P3  l'eau avec une conversion (1,5 L → g), le kilo qui prend le plus de
 *       place, la contenance par la tare ;
 *   P4  trois matières à ranger, m³ ↔ kg, L ↔ t, la contenance en litres.
 *
 * Une quantité d'eau est tenue en MILLILITRES entiers — qui sont aussi ses
 * grammes : c'est toute la leçon.
 */
(function () {
  'use strict';

  function fmt(v) {
    var parts = String(Math.round(v * 1e6) / 1e6).replace('.', ',').split(','), e = parts[0], out = '';
    while (e.length > 3) { out = '\u202f' + e.slice(-3) + out; e = e.slice(0, -3); }
    return e + out + (parts[1] ? ',' + parts[1] : '');
  }
  function b(t) { return '<b>' + t + '</b>'; }

  // Les unités : leur grandeur, leur nom, et ce qu'elles valent en mL (ou en g).
  var UNITES = {
    mL: { g: 'volume', nom: 'millilitres', le: 'le millilitre', f: 1 }, cL: { g: 'volume', nom: 'centilitres', le: 'le centilitre', f: 10 },
    L: { g: 'volume', nom: 'litres', le: 'le litre', f: 1000 }, 'cm³': { g: 'volume', nom: 'centimètres cubes', le: 'le centimètre cube', f: 1 },
    'dm³': { g: 'volume', nom: 'décimètres cubes', le: 'le décimètre cube', f: 1000 }, 'm³': { g: 'volume', nom: 'mètres cubes', le: 'le mètre cube', f: 1e6 },
    mg: { g: 'masse', nom: 'milligrammes', le: 'le milligramme', f: 0.001 }, g: { g: 'masse', nom: 'grammes', le: 'le gramme', f: 1 },
    kg: { g: 'masse', nom: 'kilogrammes', le: 'le kilogramme', f: 1000 }, t: { g: 'masse', nom: 'tonnes', le: 'la tonne', f: 1e6 }
  };
  var AUTRES_UNITES = ['le mètre (m)', 'le centimètre (cm)', 'le kilomètre (km)', 'le degré Celsius (°C)', 'la minute (min)', 'le mètre carré (m²)'];
  var QUESTION = { masse: 'combien c\'est lourd ?', volume: 'quelle place ça occupe ?' };
  function q(Q, u) { return fmt(Q / UNITES[u].f) + ' ' + u; }

  // La masse d'un litre, en grammes.
  var EAU = { nom: 'eau', de: 'd\'eau', g: 1000 };
  var MATIERES = [
    { nom: 'huile', de: 'd\'huile', g: 920 }, { nom: 'miel', de: 'de miel', g: 1400 }, { nom: 'sable sec', de: 'de sable sec', g: 1600 },
    { nom: 'essence', de: 'd\'essence', g: 750 }, { nom: 'fer', de: 'de fer', g: 7900 }, { nom: 'plomb', de: 'de plomb', g: 11300 },
    { nom: 'liège', de: 'de liège', g: 240 }, { nom: 'alcool', de: 'd\'alcool', g: 790 }, { nom: 'mercure', de: 'de mercure', g: 13600 }
  ];
  function masse1L(m) { return m.g >= 1000 ? fmt(m.g / 1000) + ' kg' : fmt(m.g) + ' g'; }

  /* ------------------------------------------------------------------ */
  /* Quelle grandeur ?                                                   */
  /* ------------------------------------------------------------------ */
  var PHRASES = [
    ['Cette bouteille contient', '1,5 L', 'de jus d\'orange.'], ['Le paquet de farine pèse', '1 kg', '.'], ['Le coffre de la voiture fait', '400 L', '.'],
    ['Ce comprimé contient', '500 mg', 'de paracétamol.'], ['La piscine contient', '50 m³', 'd\'eau.'], ['Un sac de ciment :', '35 kg', '.'],
    ['Le flacon de sirop fait', '250 mL', '.'], ['La recette demande', '200 g', 'de beurre.'], ['Le camion peut transporter', '12 t', 'de gravier.'],
    ['Le moteur de la moto fait', '125 cm³', '.'], ['Ajoute', '20 cL', 'de lait.'], ['Le bébé pèse', '3,4 kg', 'à la naissance.'],
    ['Le réfrigérateur a une contenance de', '300 L', '.'], ['Une canette :', '33 cL', '.'], ['La lettre ne doit pas dépasser', '20 g', '.'],
    ['Le réservoir contient', '45 L', 'd\'essence.'], ['Une tablette de chocolat de', '100 g', '.'], ['La citerne contient', '2 m³', 'de fioul.'],
    ['Le cartable de Léa fait', '6 kg', '.'], ['Une seringue de', '5 mL', '.']
  ];
  function grandeur(rnd) {
    var p = rnd.choix(PHRASES), u = p[1].split(' ')[1], g = UNITES[u].g;
    var choix = rnd.melange(['une masse', 'un volume', 'une longueur', 'une durée']);
    return { famille: 'grandeur', enonce: '<p>« ' + p[0] + ' ' + b(p[1]) + (p[2] === '.' ? '.' : ' ' + p[2]) + ' »</p><p>De quelle grandeur parle cette phrase ?</p>',
             type: 'qcm', choix: choix, correct: choix.indexOf(g === 'masse' ? 'une masse' : 'un volume'),
             etapes: ['L\'unité est ' + b(UNITES[u].le + ' (' + u + ')') + ' : c\'est une unité de ' + b(g) + '.',
                      'La phrase répond à la question « ' + QUESTION[g] + ' » : elle parle d\'' + b(g === 'masse' ? 'une masse' : 'un volume') + '.'],
             indices: ['Regarde l\'unité. Masse : mg, g, kg, t. Volume : mL, cL, L, cm³, dm³, m³.'], duree: 25 };
  }

  /* ------------------------------------------------------------------ */
  /* Quelle unité ?                                                      */
  /* ------------------------------------------------------------------ */
  function unite(rnd) {
    var g = rnd.choix(['masse', 'volume']), autre = g === 'masse' ? 'volume' : 'masse';
    function de(gr) { return Object.keys(UNITES).filter(function (u) { return UNITES[u].g === gr; }); }
    function ecrit(u) { return UNITES[u].le + ' (' + u + ')'; }
    var bonne = rnd.choix(de(g)), pieges = rnd.melange(de(autre)).slice(0, 2);
    var choix = rnd.melange([ecrit(bonne), ecrit(pieges[0]), ecrit(pieges[1]), rnd.choix(AUTRES_UNITES)]);
    return { famille: 'unite-' + g, enonce: '<p>Parmi ces unités, laquelle est une unité de ' + b(g) + ' ?</p>', type: 'qcm', choix: choix, correct: choix.indexOf(ecrit(bonne)),
             etapes: ['Une ' + (g === 'masse' ? 'masse' : 'unité de volume') + ' répond à la question « ' + QUESTION[g] + ' ». ' +
                      (g === 'masse' ? 'Les unités de masse : mg, g, kg, t.' : 'Les unités de volume : mL, cL, L, et cm³, dm³, m³.'),
                      'Ici, c\'est ' + b(ecrit(bonne)) + '. ' + ecrit(pieges[0]) + ' et ' + ecrit(pieges[1]) + ' sont des unités de ' + autre + '.'],
             indices: ['Masse : ce qu\'affiche une balance. Volume : ce qu\'on lit sur un récipient gradué.'], duree: 25 };
  }

  /* ------------------------------------------------------------------ */
  /* La notion                                                           */
  /* ------------------------------------------------------------------ */
  var NOTION_QCM = [
    { q: 'Quelle question se pose-t-on quand on cherche la <b>masse</b> d\'un objet ?', rep: 'Combien c\'est lourd ?', autres: ['Quelle place ça occupe ?', 'Quelle est sa hauteur ?', 'Est-ce chaud ou froid ?'], why: 'La masse dit <b>combien c\'est lourd</b>. La place occupée, c\'est le volume.' },
    { q: 'Quelle question se pose-t-on quand on cherche le <b>volume</b> d\'un objet ?', rep: 'Quelle place ça occupe ?', autres: ['Combien c\'est lourd ?', 'Quelle est sa couleur ?', 'Est-ce chaud ou froid ?'], why: 'Le volume dit <b>quelle place ça occupe</b>. « Combien c\'est lourd », c\'est la masse.' },
    { q: 'Pour savoir <b>combien c\'est lourd</b>, quel instrument utilise-t-on ?', rep: 'une balance', autres: ['un récipient gradué', 'un thermomètre', 'une règle'], why: '« Combien c\'est lourd », c\'est la masse : elle se lit sur une <b>balance</b>.' },
    { q: 'Pour savoir <b>quelle place occupe</b> un liquide, quel instrument utilise-t-on ?', rep: 'un récipient gradué', autres: ['une balance', 'un thermomètre', 'un chronomètre'], why: '« Quelle place ça occupe », c\'est le volume : il se lit sur un <b>récipient gradué</b> (éprouvette, verre doseur).' },
    { q: 'Pour quelle matière <b>1 L</b> pèse-t-il exactement <b>1 kg</b> ?', rep: 'l\'eau', autres: ['l\'huile', 'le sable', 'toutes les matières'], why: 'C\'est vrai pour <b>l\'eau</b> seulement : un litre d\'huile pèse 920 g, un litre de sable 1,6 kg.' },
    { q: 'Combien pèse <b>1 mL</b> d\'eau ?', rep: '1 g', autres: ['1 kg', '1 mg', '10 g'], why: '1 L d\'eau pèse 1 kg, donc le millième de litre pèse le millième de kilogramme : <b>1 mL ↔ 1 g</b>.' },
    { q: 'Un kilo de plumes et un kilo de plomb : lequel prend le plus de <b>place</b> ?', rep: 'les plumes', autres: ['le plomb', 'ils prennent la même place', 'on ne peut pas le savoir'], why: 'Ils ont la même masse, mais pas le même volume : il faut un énorme tas de plumes (environ 50 L) pour faire 1 kg, et un tout petit bloc de plomb.' },
    { q: 'On remplit deux bouteilles identiques à ras bord, l\'une d\'eau, l\'autre d\'huile. Qu\'ont en commun les deux liquides ?', rep: 'leur volume', autres: ['leur masse', 'leur masse et leur volume', 'ni leur masse ni leur volume'], why: 'Ils occupent la même place : même <b>volume</b>. Mais la balance n\'affiche pas la même masse (l\'huile est plus légère).' },
    { q: 'Pourquoi <b>1 L d\'eau</b> pèse-t-il <b>1 kg</b> ?', rep: 'parce qu\'on a défini le kilogramme comme la masse d\'un litre d\'eau', autres: ['par hasard', 'parce que le litre et le kilogramme sont la même unité', 'parce que tous les liquides pèsent 1 kg par litre'], why: 'En 1795, on a <b>choisi</b> le kilogramme pour ça : la masse d\'un litre d\'eau. Litre et kilogramme restent deux unités différentes.', dur: true },
    { q: 'Combien pèse <b>1 m³</b> d\'eau ?', rep: '1 t', autres: ['1 kg', '100 kg', '10 t'], why: '1 m³ = 1 000 L, et chaque litre d\'eau pèse 1 kg : 1 000 kg, c\'est <b>1 tonne</b>.', dur: true },
    { q: 'Peut-on convertir des <b>litres</b> en <b>kilogrammes</b> avec un tableau de conversion ?', rep: 'non : ce ne sont pas des unités de la même grandeur', autres: ['oui : 1 L = 1 kg', 'oui : 1 L = 1 000 kg', 'oui, mais seulement pour les liquides'], why: 'Le litre mesure un volume, le kilogramme une masse. Pour passer de l\'un à l\'autre, il faut savoir de quelle matière on parle.', dur: true }
  ];
  var NOTION_VF = [
    { q: 'Un litre d\'eau pèse un kilogramme.', vrai: true, why: 'C\'est ainsi qu\'on a choisi le kilogramme : la masse d\'un litre d\'eau.' },
    { q: 'Un litre d\'huile pèse un kilogramme.', vrai: false, why: '« 1 L pèse 1 kg » n\'est vrai que pour l\'eau. Un litre d\'huile pèse 920 g.' },
    { q: 'Un kilo de plomb est plus lourd qu\'un kilo de plumes.', vrai: false, why: 'Un kilo, c\'est un kilo : la même masse. C\'est le <b>volume</b> qui est très différent.' },
    { q: 'Un kilo de plumes prend plus de place qu\'un kilo de plomb.', vrai: true, why: 'Même masse, mais un volume bien plus grand pour les plumes.' },
    { q: 'Le litre est une unité de masse.', vrai: false, why: 'Le litre est une unité de <b>volume</b> : il dit quelle place ça occupe.' },
    { q: 'Le kilogramme est une unité de masse.', vrai: true, why: 'Le kilogramme dit combien c\'est lourd : c\'est une unité de masse.' },
    { q: 'Deux objets qui occupent la même place ont forcément la même masse.', vrai: false, why: 'Même volume ne veut pas dire même masse : un litre de plomb pèse 11,3 kg, un litre d\'eau 1 kg.' },
    { q: 'Deux objets de même masse occupent forcément la même place.', vrai: false, why: 'Même masse ne veut pas dire même volume : 1 kg de plumes occupe bien plus de place que 1 kg de plomb.' },
    { q: 'Un millilitre d\'eau pèse un gramme.', vrai: true, why: '1 L ↔ 1 kg pour l\'eau, donc 1 mL ↔ 1 g.' },
    { q: 'Une balance indique la place qu\'occupe un objet.', vrai: false, why: 'Une balance indique la <b>masse</b> (combien c\'est lourd). La place occupée, c\'est le volume.' },
    { q: 'Un mètre cube d\'eau pèse une tonne.', vrai: true, why: '1 m³ = 1 000 L d\'eau, soit 1 000 kg = 1 t.', dur: true },
    { q: 'Une bouteille d\'un litre remplie de sable pèse un kilogramme (sans compter la bouteille).', vrai: false, why: 'Seul le litre d\'<b>eau</b> pèse 1 kg. Un litre de sable sec pèse environ 1,6 kg.', dur: true },
    { q: 'Le kilogramme a été défini, à l\'origine, comme la masse d\'un litre d\'eau.', vrai: true, why: 'C\'est le choix fait en 1795 : voilà pourquoi 1 L d\'eau pèse 1 kg.', dur: true },
    { q: 'Puisque 1 L d\'eau pèse 1 kg, on peut écrire 1 L = 1 kg.', vrai: false, why: 'On n\'écrit jamais d\'égalité entre un volume et une masse : ce ne sont pas les mêmes grandeurs. On dit « 1 L d\'eau <b>pèse</b> 1 kg ».', dur: true }
  ];
  var INDICE_NOTION = 'Masse : combien c\'est lourd ? (balance, kg). Volume : quelle place ça occupe ? (récipient gradué, L). Et 1 L pèse 1 kg… pour l\'eau seulement.';
  function notion(rnd, palier) {
    if (rnd.booleen(0.5)) {
      var n = rnd.choix(NOTION_QCM.filter(function (x) { return palier >= 3 || !x.dur; })), choix = rnd.melange([n.rep].concat(n.autres));
      return { famille: 'notion-qcm', enonce: '<p>' + n.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(n.rep),
               etapes: [n.why, 'Réponse : <b>' + n.rep + '</b>.'], indices: [INDICE_NOTION], duree: 30 };
    }
    var v = rnd.choix(NOTION_VF.filter(function (x) { return palier >= 3 || !x.dur; }));
    return { famille: 'notion-vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [v.why, 'Donc c\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'], indices: [INDICE_NOTION], duree: 30 };
  }

  /* ------------------------------------------------------------------ */
  /* L'eau : du volume à la masse, et retour                             */
  /* ------------------------------------------------------------------ */
  // Pour l'eau, les unités qui vont ensemble : même nombre des deux côtés.
  var PAIRES = { mL: ['g'], 'cm³': ['g'], L: ['kg'], 'dm³': ['kg'], 'm³': ['t'], g: ['mL', 'cm³'], kg: ['L', 'dm³'], t: ['m³'] };
  var TIRAGES_EAU = {
    1: [['mL', 'g', [50, 100, 150, 200, 250, 330, 500, 750]], ['L', 'kg', [2, 3, 5, 10, 12, 20]], ['g', 'mL', [50, 100, 200, 250, 400, 500, 750]], ['kg', 'L', [2, 4, 6, 15]]],
    2: [['L', 'kg', [1.5, 0.5, 2.5, 0.75, 0.25]], ['kg', 'L', [1.5, 0.5, 3.5, 0.2]], ['m³', 't', [2, 3, 10, 50]], ['t', 'm³', [1, 5, 20]], ['cm³', 'g', [5, 20, 125]], ['dm³', 'kg', [2, 7, 15]], ['g', 'cm³', [8, 30, 250]]],
    3: [['L', 'g', [1.5, 2, 0.5, 0.25]], ['mL', 'kg', [750, 500, 250, 1500]], ['g', 'L', [500, 1500, 250, 2000]], ['kg', 'mL', [0.5, 1.5, 0.2]], ['cL', 'g', [33, 25, 50, 75]], ['m³', 'kg', [1, 2, 3]], ['kg', 'm³', [1000, 5000, 2000]]],
    4: [['m³', 'kg', [0.25, 0.5, 1.5, 0.05]], ['L', 't', [1500, 2000, 500, 12000]], ['t', 'L', [0.5, 1.2, 3]], ['cL', 'kg', [75, 150, 50]], ['kg', 'cm³', [0.25, 1.2, 0.035]], ['kg', 'cL', [0.33, 0.5, 0.75]], ['g', 'dm³', [500, 2500, 750]], ['kg', 'm³', [250, 500, 1500]]]
  };
  function eau(rnd, palier) {
    var t = rnd.choix(TIRAGES_EAU[palier]), u0 = t[0], u1 = t[1], Q = Math.round(rnd.choix(t[2]) * UNITES[u0].f);
    var versMasse = UNITES[u0].g === 'volume', etapes = [], depart = u0;
    if (!PAIRES[depart]) {                      // les centilitres n'ont pas de partenaire : on passe par les millilitres
      etapes.push('On passe d\'abord en millilitres : ' + q(Q, 'cL') + ' = ' + b(q(Q, 'mL')) + ' (1 cL = 10 mL).');
      depart = 'mL';
    }
    var partenaire = PAIRES[depart].indexOf(u1) >= 0 ? u1 : PAIRES[depart][0];
    var vol = versMasse ? depart : partenaire, mas = versMasse ? partenaire : depart;
    etapes.push('Pour l\'eau, ' + b('1 ' + vol + ' ↔ 1 ' + mas) + ' : ' + (versMasse ? q(Q, vol) + ' d\'eau pèsent ' + b(q(Q, mas)) : q(Q, mas) + ' d\'eau occupent ' + b(q(Q, vol))) + '.');
    if (partenaire !== u1) etapes.push('On convertit dans l\'unité demandée : ' + q(Q, partenaire) + ' = ' + b(q(Q, u1)) + '.');
    etapes.push('Réponse : ' + b(q(Q, u1)) + '. Attention, cette correspondance ne marche que pour l\'eau.');
    return { famille: 'eau', enonce: '<p>' + (versMasse ? 'Quelle est la masse de ' : 'Quel est le volume de ') + b(q(Q, u0) + ' d\'eau') + ' ?</p><p>Donne le nombre de ' + UNITES[u1].nom + '.</p>',
             type: 'nombre', reponse: Math.round(Q / UNITES[u1].f * 1e6) / 1e6, unite: u1, etapes: etapes,
             indices: ['Pour l\'eau : 1 mL ↔ 1 g, 1 L ↔ 1 kg, 1 m³ ↔ 1 t.', 'Passe d\'abord du volume à la masse (ou l\'inverse) avec les unités qui vont ensemble, puis convertis si besoin.'],
             duree: palier >= 3 ? 60 : 40 };
  }

  /* ------------------------------------------------------------------ */
  /* Un litre de chaque, un kilo de chaque                               */
  /* ------------------------------------------------------------------ */
  function comparer(rnd, palier) {
    var n = palier >= 4 ? 3 : 2;
    var liste = rnd.melange([EAU].concat(rnd.melange(MATIERES).slice(0, 4))).slice(0, n);
    var genres = palier === 2 ? ['lourd-litre', 'lourd-litre', 'lourd-kilo', 'place-litre'] : ['lourd-litre', 'place-kilo', 'place-kilo', 'lourd-kilo', 'place-litre'];
    var genre = rnd.choix(genres), litre = /litre$/.test(genre), lourd = /^lourd/.test(genre);
    var piege = (litre && !lourd) || (!litre && lourd);          // même volume → même place ; même masse → aussi lourd
    var moins = palier >= 4 && !piege && rnd.booleen(0.4);       // « le moins lourd », « le moins de place »
    function nomme(m) { return (litre ? 'le litre ' : 'le kilo ') + m.de; }
    var egal = lourd ? 'aucun : ils ont la même masse' : 'aucun : ils occupent la même place';
    var choix = rnd.melange(liste.map(nomme)).concat([egal]);
    var tri = liste.slice().sort(function (x, y) { return x.g - y.g; });   // du litre le plus léger au plus lourd
    var gagnant = null;
    if (!piege) gagnant = litre ? (moins ? tri[0] : tri[n - 1])            // un litre : le plus lourd est celui dont le litre pèse le plus
                                : (moins ? tri[n - 1] : tri[0]);           // un kilo : le plus de place pour celui dont le litre pèse le moins
    var donnees = 'Données : ' + liste.map(function (m) { return '1 L ' + m.de + ' pèse ' + masse1L(m); }).join(' ; ') + '.';
    var objets = liste.map(function (m) { return b((litre ? '1 L ' : '1 kg ') + m.de); });
    var question = lourd ? 'Lequel est ' + b(moins ? 'le moins lourd' : 'le plus lourd') + ' ?' : 'Lequel occupe ' + b(moins ? 'le moins de place' : 'le plus de place') + ' ?';
    var etapes;
    if (piege && lourd) etapes = ['Ils pèsent tous ' + b('1 kg') + ' : c\'est écrit dans l\'énoncé. Un kilo, c\'est un kilo, quelle que soit la matière.', 'Aucun n\'est plus lourd : ' + b('même masse') + '. Ce qui change, c\'est la place occupée.'];
    else if (piege) etapes = ['Ils occupent tous ' + b('1 L') + ' : c\'est écrit dans l\'énoncé. Un litre, c\'est un litre, quelle que soit la matière.', 'Aucun ne prend plus de place : ' + b('même volume') + '. Ce qui change, c\'est la masse.'];
    else if (litre) etapes = ['Même volume (1 L), mais pas la même masse : on lit les données. ' + tri.map(function (m) { return '1 L ' + m.de + ' : ' + masse1L(m); }).join(' ; ') + '.',
                              (moins ? 'Le moins lourd' : 'Le plus lourd') + ' est ' + b(nomme(gagnant)) + '.'];
    else etapes = ['Même masse (1 kg), mais pas la même place. Plus un litre d\'une matière est lourd, moins il en faut pour faire 1 kg.',
                   'Le litre le plus ' + (moins ? 'lourd' : 'léger') + ' est celui ' + gagnant.de + ' (' + masse1L(gagnant) + ') : il en faut le ' + (moins ? 'moins' : 'plus') + ' pour faire 1 kg.',
                   'Donc ' + b(nomme(gagnant)) + ' occupe ' + (moins ? 'le moins' : 'le plus') + ' de place.'];
    return { famille: 'comparer-' + genre, enonce: '<p>' + donnees + '</p><p>On a ' + objets.slice(0, -1).join(', ') + ' et ' + objets[n - 1] + '. ' + question + '</p>',
             type: 'qcm', choix: choix, correct: choix.indexOf(piege ? egal : nomme(gagnant)), etapes: etapes,
             indices: [litre ? 'Ils ont tous le même volume : 1 L. La question porte-t-elle sur la place, ou sur la masse ?' : 'Ils ont tous la même masse : 1 kg. La question porte-t-elle sur la masse, ou sur la place ?',
                       'Lourd → masse (balance). Place → volume (récipient gradué).'], duree: palier >= 4 ? 60 : 45 };
  }

  /* ------------------------------------------------------------------ */
  /* « n litres pèsent n kilos » : seulement pour l'eau                  */
  /* ------------------------------------------------------------------ */
  function seulementEau(rnd) {
    var m = rnd.booleen(0.4) ? EAU : rnd.choix(MATIERES), n = rnd.choix([2, 3, 4, 5, 10]);
    var sens = rnd.entier(0, 2), aff, calc;
    if (sens === 0) { aff = n + ' L ' + m.de + ' pèsent exactement ' + n + ' kg.'; calc = n + ' L pèsent ' + n + ' × ' + masse1L(m) + ' = ' + masse1L({ g: n * m.g }) + ', pas ' + n + ' kg.'; }
    else if (sens === 1) { aff = n * 100 + ' mL ' + m.de + ' pèsent exactement ' + n * 100 + ' g.'; calc = n * 100 + ' mL pèsent ' + fmt(n * m.g / 10) + ' g, pas ' + n * 100 + ' g.'; }
    else { aff = n + ' kg ' + m.de + ' occupent exactement ' + n + ' L.'; calc = n + ' L pèseraient ' + masse1L({ g: n * m.g }) + ', pas ' + n + ' kg : ' + n + ' kg occupent donc ' + (m.g > 1000 ? 'moins' : 'plus') + ' de ' + n + ' L.'; }
    var vrai = m === EAU;
    return { famille: 'seulement-eau', enonce: '<p>Vrai ou faux : ' + b(aff) + '</p>', type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: vrai ? ['Pour l\'eau, 1 L ↔ 1 kg et 1 mL ↔ 1 g : le nombre de litres est aussi le nombre de kilogrammes.', 'C\'est de l\'eau : c\'est <b>vrai</b>.']
                          : ['« 1 L pèse 1 kg » n\'est vrai que pour l\'eau. Or 1 L ' + m.de + ' pèse ' + b(masse1L(m)) + ' : ' + calc, 'Ce n\'est pas de l\'eau : c\'est <b>faux</b>.'],
             indices: ['De quelle matière s\'agit-il ? « Un litre, un kilo » ne marche que pour une seule.'], duree: 30 };
  }

  /* ------------------------------------------------------------------ */
  /* La contenance par la tare                                           */
  /* ------------------------------------------------------------------ */
  var RECIPIENTS = [['Une bouteille vide', 'elle'], ['Un bocal vide', 'il'], ['Une gourde vide', 'elle'], ['Un vase vide', 'il'], ['Un flacon vide', 'il']];
  function tare(rnd, palier) {
    var r = rnd.choix(RECIPIENTS), vide = rnd.entier(2, 45) * 10, V = rnd.choix([250, 330, 500, 750, 1000, 1500, 2000]), plein = vide + V;
    var enL = palier >= 4, etapes = ['L\'eau seule pèse : ' + fmt(plein) + ' − ' + vide + ' = ' + b(fmt(V) + ' g') + ' (le plein moins le vide).',
                                     'Pour l\'eau, 1 g ↔ 1 mL : ' + fmt(V) + ' g d\'eau occupent ' + b(fmt(V) + ' mL') + '.'];
    if (enL) etapes.push('En litres : ' + fmt(V) + ' mL = ' + b(fmt(V / 1000) + ' L') + ' (÷ 1 000).');
    etapes.push('La contenance est ' + b(enL ? fmt(V / 1000) + ' L' : fmt(V) + ' mL') + '.');
    return { famille: enL ? 'tare-litres' : 'tare', enonce: '<p>' + r[0] + ' pèse ' + b(vide + ' g') + '. Rempli' + (r[1] === 'elle' ? 'e' : '') + ' d\'eau à ras bord, ' + r[1] + ' pèse ' + b(fmt(plein) + ' g') +
             '. Quelle est sa contenance, en ' + (enL ? 'litres' : 'millilitres') + ' ?</p>',
             type: 'nombre', reponse: enL ? V / 1000 : V, unite: enL ? 'L' : 'mL', etapes: etapes,
             indices: ['Cherche d\'abord la masse de l\'eau seule : plein − vide.', 'Pour l\'eau, autant de grammes que de millilitres.'], duree: 60 };
  }

  /* ------------------------------------------------------------------ */
  MathsExos.register({
    id: 'pc-masse-ou-volume',
    competence: 'pc-masse-ou-volume',
    level: '5eme',
    titre: 'Masse ou volume ?',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 30 ? grandeur(rnd) : r <= 50 ? unite(rnd) : r <= 70 ? notion(rnd, 1) : eau(rnd, 1);
      if (palier === 2) return r <= 10 ? grandeur(rnd) : r <= 20 ? unite(rnd) : r <= 35 ? notion(rnd, 2) : r <= 60 ? eau(rnd, 2) : r <= 90 ? comparer(rnd, 2) : seulementEau(rnd);
      if (palier === 3) return r <= 15 ? notion(rnd, 3) : r <= 45 ? eau(rnd, 3) : r <= 75 ? comparer(rnd, 3) : r <= 90 ? seulementEau(rnd) : tare(rnd, 3);
      return r <= 10 ? notion(rnd, 4) : r <= 40 ? eau(rnd, 4) : r <= 70 ? comparer(rnd, 4) : r <= 85 ? seulementEau(rnd) : tare(rnd, 4);
    }
  });
})();
