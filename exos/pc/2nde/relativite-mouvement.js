/*
 * pc-relativite-mouvement — la relativité du mouvement (leçon 2nde
 * « La relativité du mouvement », fiche B1 du livre de la classe).
 *
 *   P1  le vocabulaire (système, point matériel, référentiel,
 *       chronophotographie) : vrai/faux et définitions ;
 *   P2  immobile ou en mouvement par rapport à… : des scènes (train, tapis
 *       roulant, bus…) ;
 *   P3  les trois référentiels : à quoi ils sont liés, lequel est adapté,
 *       le satellite géostationnaire ;
 *   P4  lire une chronophotographie : durée totale, intervalle de temps,
 *       nombre de positions.
 *
 * Dans une scène, chaque objet appartient à un GROUPE (ce qui se déplace
 * ensemble) : deux objets sont immobiles l'un par rapport à l'autre quand
 * ils sont du même groupe. Toutes les réponses de P2 en sont déduites.
 */
(function () {
  'use strict';

  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function nb(x) { return String(Math.round(x * 1000) / 1000).replace('.', ','); }
  function arr(x) { return Math.round(x * 1000) / 1000; }

  /* ======================================================================= */
  /* P1 — le vocabulaire                                                     */
  /* ======================================================================= */
  var NOTIONS = [
    { q: 'le système est le corps dont on étudie le mouvement', vrai: true, d: 'C\'est la définition du système.' },
    { q: 'le référentiel est l\'objet de référence par rapport auquel on étudie le mouvement', vrai: true, d: 'C\'est la définition du référentiel.' },
    { q: 'on associe à un référentiel un repère d\'espace et une horloge', vrai: true, d: 'Le repère sert à repérer les positions, l\'horloge à repérer les dates.' },
    { q: 'sur une chronophotographie, les photos sont prises à intervalles de temps réguliers', vrai: true, d: 'C\'est le principe de la chronophotographie.' },
    { q: 'sur une chronophotographie, deux positions successives sont toujours séparées par la même distance', vrai: false, d: 'C\'est la durée entre deux photos qui est toujours la même, pas la distance.' },
    { q: 'le point matériel est en général le centre de gravité du système', vrai: true, d: 'On décrit le mouvement du système par celui de ce seul point.' },
    { q: 'tous les points d\'un objet en mouvement ont forcément la même trajectoire', vrai: false, d: 'Les points d\'un objet peuvent avoir des trajectoires différentes : c\'est pourquoi on n\'en suit qu\'un.' },
    { q: 'le mouvement d\'un système est le même dans tous les référentiels', vrai: false, d: 'La description du mouvement dépend du référentiel choisi : le mouvement est relatif.' },
    { q: 'un objet immobile dans un référentiel est immobile dans tous les autres', vrai: false, d: 'Un passager assis est immobile par rapport au bus, mais en mouvement par rapport à la route.' },
    { q: 'pour décrire un mouvement, il faut préciser le référentiel choisi', vrai: true, d: 'Toute description d\'un mouvement se fait par rapport à un solide de référence.' },
    { q: 'le référentiel terrestre est lié au sol', vrai: true, d: 'Il est construit à partir de n\'importe quel solide fixe par rapport à la Terre.' },
    { q: 'le référentiel géocentrique est lié au centre du Soleil', vrai: false, d: 'Il est lié au centre de la Terre. C\'est le référentiel héliocentrique qui est lié au centre du Soleil.' }
  ];
  function notion(rnd) {
    var v = rnd.choix(NOTIONS);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d], indices: ['Relis la leçon.'], duree: 30 };
  }
  var MOTS = ['le système', 'le référentiel', 'le point matériel', 'la chronophotographie'];
  var DEFINITIONS = [
    ['le corps dont on étudie le mouvement', 0], ['l\'objet (ou la personne) dont on veut décrire le mouvement', 0],
    ['l\'objet de référence par rapport auquel on étudie le mouvement', 1], ['le solide de référence, muni d\'un repère et d\'une horloge', 1],
    ['le point unique par lequel on décrit le mouvement d\'un objet', 2], ['le point, en général le centre de gravité, auquel on réduit l\'objet étudié', 2],
    ['la technique qui consiste à prendre des photos à intervalles de temps réguliers', 3], ['l\'image qui superpose les positions d\'un objet prises à intervalles de temps réguliers', 3]
  ];
  function definition(rnd) {
    var d = rnd.choix(DEFINITIONS);
    return { famille: 'definition', enonce: p('Comment appelle-t-on ' + d[0] + ' ?'), type: 'qcm', choix: MOTS.slice(), correct: d[1],
             etapes: [maj(MOTS[d[1]]) + ' : ' + d[0] + '.', 'La réponse est ' + b(MOTS[d[1]]) + '.'], indices: ['Système : ce qu\'on étudie. Référentiel : par rapport à quoi on l\'étudie.'], duree: 35 };
  }

  /* ======================================================================= */
  /* P2 — immobile ou en mouvement par rapport à…                            */
  /* ======================================================================= */
  // un objet : [nom, groupe, 'f' si féminin] ; même groupe = immobiles l'un par rapport à l'autre
  var SCENES = [
    { t: 'Un train roule en ligne droite. Léa est assise dans le train. Un contrôleur marche dans le couloir. Sam attend, debout sur le quai.',
      o: [['Léa', 1, 'f'], ['le train', 1], ['le siège de Léa', 1], ['Sam', 0], ['le quai', 0], ['le contrôleur', 2]] },
    { t: 'Dans un aéroport, Inès se tient sans marcher sur un tapis roulant en marche, sa valise posée à côté d\'elle. Tom la regarde passer, debout à côté du tapis.',
      o: [['Inès', 1, 'f'], ['la valise', 1, 'f'], ['le tapis roulant', 1], ['Tom', 0], ['le sol de l\'aéroport', 0]] },
    { t: 'Dans un magasin, Noé monte par l\'escalier mécanique sans marcher. Zoé l\'attend en haut, à côté d\'un banc.',
      o: [['Noé', 1], ['la marche qui porte Noé', 1, 'f'], ['Zoé', 0, 'f'], ['le banc', 0], ['le sol du magasin', 0]] },
    { t: 'Une voiture roule sur une route droite. Le conducteur est attaché à son siège. Un piéton attend à un arrêt de bus, au bord de la route.',
      o: [['le conducteur', 1], ['la voiture', 1, 'f'], ['le piéton', 0], ['l\'arrêt de bus', 0], ['la route', 0, 'f']] },
    { t: 'Un bateau avance sur un lac. Le capitaine tient la barre, sans bouger sur le pont. Un pêcheur est assis sur la rive.',
      o: [['le capitaine', 1], ['le bateau', 1], ['le pêcheur', 0], ['la rive', 0, 'f']] },
    { t: 'Un bus roule lentement. Alain est assis dans le bus. Brigitte marche vers l\'arrière du bus, assez vite pour rester à la hauteur de Claude, qui attend au bord de la route.',
      o: [['Alain', 1], ['le bus', 1], ['Brigitte', 0, 'f'], ['Claude', 0], ['la route', 0, 'f']] },
    { t: 'Un avion vole en ligne droite. Une passagère dort dans son fauteuil. Un steward avance dans l\'allée avec son chariot. Au sol, un berger regarde passer l\'avion.',
      o: [['la passagère', 1, 'f'], ['l\'avion', 1], ['le berger', 0], ['le sol', 0], ['le steward', 2]] }
  ];
  function par(X) { return /^le /.test(X[0]) ? 'au ' + X[0].slice(3) : 'à ' + X[0]; }                                   // « par rapport au train », « à Léa »
  function de(X) { return /^le /.test(X[0]) ? 'du ' + X[0].slice(3) : /^[AEIOUYÉ]/.test(X[0]) ? 'd\'' + X[0] : 'de ' + X[0]; }
  function pourquoi(X, Y, meme) { return 'La position ' + de(X) + ' par rapport ' + par(Y) + (meme ? ' ne change pas' : ' change') + ' au cours du temps.'; }
  function relatifVf(rnd) {
    var S = rnd.choix(SCENES), veutMeme = rnd.booleen(0.5), paires = [];
    S.o.forEach(function (X) { S.o.forEach(function (Y) { if (X !== Y && (X[1] === Y[1]) === veutMeme) paires.push([X, Y]); }); });
    var pr = rnd.choix(paires), X = pr[0], Y = pr[1], meme = X[1] === Y[1], ditImmobile = rnd.booleen(0.5), vrai = ditImmobile === meme;
    return { famille: 'relatif-vf', enonce: p(S.t) + p('Vrai ou faux : par rapport ' + par(Y) + ', ' + X[0] + ' est ' + b(ditImmobile ? 'immobile' : 'en mouvement') + '.'), type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: ['Le système est ' + X[0] + ' ; le référentiel est ' + Y[0] + '.', pourquoi(X, Y, meme), (vrai ? b('Vrai') : b('Faux')) + ' : par rapport ' + par(Y) + ', ' + X[0] + ' est ' + b(meme ? 'immobile' : 'en mouvement') + '.'],
             indices: ['Imagine que tu es fixé au référentiel : vois-tu le système changer de place ?'], duree: 45 };
  }
  function refImmobile(rnd) {
    var S, X, memes, autres;
    do {
      S = rnd.choix(SCENES); X = rnd.choix(S.o);
      memes = S.o.filter(function (Y) { return Y !== X && Y[1] === X[1]; }); autres = S.o.filter(function (Y) { return Y[1] !== X[1]; });
    } while (memes.length < 1 || autres.length < 2);
    var bon = rnd.choix(memes), faux = rnd.melange(autres.slice()).slice(0, 2), choix = rnd.melange([bon].concat(faux)).map(function (Y) { return 'par rapport ' + par(Y); });
    return { famille: 'ref-immobile', enonce: p(S.t) + p('Par rapport à quoi ' + X[0] + ' est-' + (X[2] === 'f' ? 'elle' : 'il') + ' ' + b('immobile') + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf('par rapport ' + par(bon)),
             etapes: [pourquoi(X, bon, true), maj(X[0]) + ' est immobile ' + b('par rapport ' + par(bon)) + '.', 'Par rapport aux deux autres, sa position change : il y a mouvement.'],
             indices: ['Cherche ce qui se déplace en même temps que le système.'], duree: 50 };
  }

  /* ======================================================================= */
  /* P3 — les trois référentiels                                             */
  /* ======================================================================= */
  var REFERENTIELS = ['le référentiel terrestre', 'le référentiel géocentrique', 'le référentiel héliocentrique'];
  var LIES = ['au sol (à un solide fixe par rapport à la Terre)', 'au centre de la Terre', 'au centre du Soleil'];
  var MOUVEMENTS = [
    ['d\'une balle de tennis pendant un échange', 0], ['d\'une voiture sur une route', 0], ['d\'un skieur pendant un saut', 0], ['d\'un ascenseur dans un immeuble', 0], ['d\'un cycliste dans une descente', 0], ['d\'une pomme qui tombe d\'un arbre', 0],
    ['de la Lune autour de la Terre', 1], ['d\'un satellite météo en orbite autour de la Terre', 1], ['de la Station spatiale internationale autour de la Terre', 1], ['d\'un satellite de télécommunication autour de la Terre', 1],
    ['de Mars autour du Soleil', 2], ['de la Terre autour du Soleil', 2], ['de Jupiter autour du Soleil', 2], ['de Vénus autour du Soleil', 2], ['d\'une comète autour du Soleil', 2]
  ];
  var RAISON = ['C\'est un mouvement à la surface de la Terre.', 'C\'est un mouvement autour de la Terre.', 'C\'est un mouvement autour du Soleil.'];
  function adapte(rnd) {
    var k = rnd.entier(0, 2), m = rnd.choix(MOUVEMENTS.filter(function (x) { return x[1] === k; }));
    return { famille: 'adapte', enonce: p('Quel référentiel est le mieux adapté pour étudier le mouvement ' + m[0] + ' ?'), type: 'qcm', choix: REFERENTIELS.slice(), correct: k,
             etapes: [RAISON[k], 'On choisit ' + b(REFERENTIELS[k]) + ', lié ' + LIES[k] + '.'],
             indices: ['Terrestre : sur Terre. Géocentrique : autour de la Terre. Héliocentrique : autour du Soleil.'], duree: 35 };
  }
  function lie(rnd) {
    var k = rnd.entier(0, 2), choix = rnd.melange(LIES.slice());
    return { famille: 'lie', enonce: p('À quoi ' + REFERENTIELS[k] + ' est-il lié ?'), type: 'qcm', choix: choix, correct: choix.indexOf(LIES[k]),
             etapes: [maj(REFERENTIELS[k]) + ' est lié ' + b(LIES[k]) + '.'], indices: ['« Géo » : la Terre. « Hélio » : le Soleil.'], duree: 30 };
  }
  function geostationnaire(rnd) {
    var k = rnd.entier(0, 1), ditImmobile = rnd.booleen(0.5), immobile = k === 0, vrai = ditImmobile === immobile;
    return { famille: 'geostationnaire', enonce: p('Un satellite géostationnaire reste en permanence au-dessus du même point du sol, alors que la Terre tourne sur elle-même.') +
               p('Vrai ou faux : dans ' + REFERENTIELS[k] + ', ce satellite est ' + b(ditImmobile ? 'immobile' : 'en mouvement') + '.'), type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: [immobile ? 'Le référentiel terrestre est lié au sol : vu du sol, le satellite reste toujours au même endroit du ciel.' : 'Le référentiel géocentrique est lié au centre de la Terre, et ses axes pointent vers des étoiles lointaines : il ne tourne pas avec la Terre. Le satellite, lui, fait un tour par jour.',
                      (vrai ? b('Vrai') : b('Faux')) + ' : dans ' + REFERENTIELS[k] + ', le satellite est ' + b(immobile ? 'immobile' : 'en mouvement') + '.'],
             indices: ['Le référentiel terrestre tourne avec la Terre ; le référentiel géocentrique, non.'], duree: 50 };
  }

  /* ======================================================================= */
  /* P4 — lire une chronophotographie                                        */
  /* ======================================================================= */
  var TAUS = [0.02, 0.04, 0.05, 0.1, 0.2, 0.25, 0.5];
  var OBJETS = ['une balle', 'une bille', 'un palet', 'un ballon', 'un mobile sur coussin d\'air'];
  // n positions le long d'une droite, de plus en plus écartées (acc > 0), régulières (0) ou de plus en plus serrées (< 0)
  function dessin(n, acc) {
    var W = 340, g = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="56" viewBox="0 0 ' + W + ' 56" style="display:block;margin:.4rem 0;background:#ffffff;border-radius:8px" font-family="sans-serif">';
    g += '<line x1="12" y1="40" x2="' + (W - 12) + '" y2="40" stroke="#cbd5e1" stroke-width="1"/>';
    for (var k = 0; k < n; k++) {
      var u = k / (n - 1), x = 22 + (W - 44) * (acc > 0 ? 0.35 * u + 0.65 * u * u : acc < 0 ? 1.65 * u - 0.65 * u * u : u);
      g += '<circle cx="' + (Math.round(x * 10) / 10) + '" cy="26" r="5" fill="#2563eb"/>';
    }
    return g + '</svg>';
  }
  function duree(rnd) {
    var n = rnd.entier(5, 11), tau = rnd.choix(TAUS), o = rnd.choix(OBJETS), T = arr((n - 1) * tau);
    return { famille: 'duree', enonce: p('Voici la chronophotographie du mouvement d\'' + o + '. Deux positions successives sont séparées par une durée de ' + nb(tau) + ' s.') + dessin(n, rnd.entier(-1, 1)) +
               p('Quelle durée sépare la première et la dernière position ?'), type: 'nombre', reponse: T, unite: 's',
             etapes: ['On compte ' + n + ' positions, donc ' + (n - 1) + ' intervalles de temps.', (n - 1) + ' × ' + nb(tau) + ' = ' + b(nb(T) + ' s') + '.'],
             indices: ['Compte les positions, puis les intervalles entre elles.', 'Entre n positions, il y a n − 1 intervalles.'], duree: 70 };
  }
  function intervalle(rnd) {
    var n = rnd.entier(5, 11), tau = rnd.choix(TAUS), o = rnd.choix(OBJETS), T = arr((n - 1) * tau);
    return { famille: 'intervalle', enonce: p('Cette chronophotographie montre le mouvement d\'' + o + '. Il s\'est écoulé ' + nb(T) + ' s entre la première et la dernière position.') + dessin(n, rnd.entier(-1, 1)) +
               p('Quelle durée sépare deux positions successives ?'), type: 'nombre', reponse: tau, unite: 's',
             etapes: ['On compte ' + n + ' positions, donc ' + (n - 1) + ' intervalles de temps égaux.', nb(T) + ' ÷ ' + (n - 1) + ' = ' + b(nb(tau) + ' s') + '.'],
             indices: ['Les photos sont prises à intervalles de temps réguliers.', 'Entre n positions, il y a n − 1 intervalles.'], duree: 80 };
  }
  function nbPositions(rnd) {
    var n = rnd.entier(5, 21), tau = rnd.choix(TAUS), o = rnd.choix(OBJETS), T = arr((n - 1) * tau);
    return { famille: 'nb-positions', enonce: p('On réalise la chronophotographie du mouvement d\'' + o + ', qui dure ' + nb(T) + ' s. On prend une photo toutes les ' + nb(tau) + ' s : la première au début du mouvement, la dernière à la fin.') +
               p('Combien de positions voit-on sur la chronophotographie ?'), type: 'nombre', reponse: n,
             etapes: ['Nombre d\'intervalles : ' + nb(T) + ' ÷ ' + nb(tau) + ' = ' + (n - 1) + '.', 'Il y a une position de plus que d\'intervalles : ' + (n - 1) + ' + 1 = ' + b(n + ' positions') + '.'],
             indices: ['Calcule d\'abord le nombre d\'intervalles de temps.', 'N\'oublie pas la première position.'], duree: 80 };
  }

  MathsExos.register({
    id: 'pc-relativite-mouvement',
    competence: 'pc-relativite-mouvement',
    level: '2nde',
    titre: 'La relativité du mouvement',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 62 ? notion(rnd) : definition(rnd);
      if (palier === 2) return r <= 62 ? relatifVf(rnd) : refImmobile(rnd);
      if (palier === 3) return r <= 45 ? adapte(rnd) : r <= 70 ? lie(rnd) : geostationnaire(rnd);
      return r <= 40 ? duree(rnd) : r <= 72 ? intervalle(rnd) : nbPositions(rnd);
    }
  });
})();
