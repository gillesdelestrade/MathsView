/*
 * pc-caracteristiques-mouvement — trajectoire et vitesse (leçon 2nde
 * « Décrire un mouvement : trajectoire et vitesse », fiche B2 du livre de la
 * classe).
 *
 *   P1  nommer la trajectoire, puis l'évolution de la vitesse, d'après une
 *       chronophotographie ; le vocabulaire (vrai/faux) ;
 *   P2  la vitesse moyenne v = d ÷ Δt, avec les pièges d'unités : km et min,
 *       m/s ↔ km/h, l'automobiliste en infraction ou non ;
 *   P3  la vitesse en un point d'un enregistrement quadrillé (carreaux à
 *       compter, cm → m, ms → s) ; l'échelle des vitesses dans les deux
 *       sens ; la corde qui donne la tangente ;
 *   P4  la nature complète d'un mouvement ; la longueur du vecteur vitesse
 *       à tracer sur un enregistrement ; les caractéristiques du vecteur.
 *
 * Une chronophotographie est faite d'un CHEMIN (droite, cercle, courbe) et
 * d'une ALLURE (écarts qui grandissent, égaux, qui diminuent) : les positions
 * sont placées à des longueurs d'arc calculées, et les réponses viennent du
 * chemin et de l'allure tirés, jamais d'une table.
 */
(function () {
  'use strict';

  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function arr(x) { return Math.round(x * 1e6) / 1e6; }
  function nb(x) { return String(arr(x)).replace('.', ','); }
  function r1(x) { return Math.round(x * 10) / 10; }
  function M(k) { return 'M<sub>' + k + '</sub>'; }

  var TRAJS = ['rectiligne', 'circulaire', 'curviligne'], FORMES = ['une portion de droite', 'une portion de cercle', 'une courbe quelconque'];
  var ALLURES = ['accéléré', 'uniforme', 'ralenti'];
  var CONSTATS = ['Les positions sont de plus en plus écartées : en des durées égales, le point parcourt des distances de plus en plus grandes. La vitesse augmente.',
                  'Les positions sont régulièrement espacées : en des durées égales, le point parcourt des distances égales. La vitesse est constante.',
                  'Les positions sont de plus en plus serrées : en des durées égales, le point parcourt des distances de plus en plus petites. La vitesse diminue.'];
  var POIDS = [[1, 1.5, 2, 2.5, 3], [1, 1, 1, 1, 1], [3, 2.5, 2, 1.5, 1]];

  /* ======================================================================= */
  /* Les dessins                                                             */
  /* ======================================================================= */
  // un chemin : t de 0 à 1 → [x, y] dans un cadre de 340 × 132
  function chemin(rnd, k) {
    if (k === 0) {
      var e = rnd.choix([[28, 104, 312, 36], [28, 36, 312, 100], [28, 70, 312, 70], [312, 100, 28, 40]]);
      return function (t) { return [e[0] + (e[2] - e[0]) * t, e[1] + (e[3] - e[1]) * t]; };
    }
    if (k === 1) {
      var a0 = rnd.choix([0, 1, 2, 3]) * Math.PI / 2, s = rnd.booleen(0.5) ? 1 : -1;
      return function (t) { var a = a0 + s * t * 5 * Math.PI / 3; return [170 + 48 * Math.cos(a), 66 - 48 * Math.sin(a)]; };
    }
    var forme = rnd.entier(0, 2), sens = rnd.booleen(0.5);
    return function (t) {
      var u = sens ? 1 - t : t, x = 28 + 284 * u;
      if (forme === 0) return [x, 66 - 34 * Math.sin(2 * Math.PI * u)];
      if (forme === 1) return [x, 66 + 34 * Math.sin(2 * Math.PI * u)];
      return [x, 66 - 30 * Math.sin(3 * Math.PI * u)];
    };
  }
  // six positions le long du chemin, aux longueurs d'arc données par les poids de l'allure
  function positions(f, poids) {
    var K = 800, cumul = [0], prec = f(0), total = 0, cibles = [0], pts = [], somme = 0, j = 0;
    for (var i = 1; i <= K; i++) { var q = f(i / K); total += Math.sqrt(Math.pow(q[0] - prec[0], 2) + Math.pow(q[1] - prec[1], 2)); cumul.push(total); prec = q; }
    poids.forEach(function (w) { somme += w; });
    poids.forEach(function (w) { cibles.push(cibles[cibles.length - 1] + total * w / somme); });
    cibles.forEach(function (c) {
      while (j < K && cumul[j + 1] < c) j++;
      var reste = cumul[j + 1] - cumul[j], t = (j + (reste > 0 ? Math.min(1, (c - cumul[j]) / reste) : 0)) / K;
      pts.push(f(Math.min(1, t)));
    });
    return pts;
  }
  function chrono(rnd, kTraj, kAllure) {
    var f = chemin(rnd, kTraj), pts = positions(f, POIDS[kAllure]), W = 340, H = 132, trace = [];
    var g = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="display:block;margin:.4rem 0;background:#ffffff;border-radius:8px;max-width:100%;height:auto" font-family="sans-serif">';
    // la trajectoire, en trait fin sous les positions
    for (var i = 0; i <= 80; i++) { var c = f(i / 80); trace.push(r1(c[0]) + ',' + r1(c[1])); }
    g += '<polyline class="traj" points="' + trace.join(' ') + '" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>';
    pts.forEach(function (q) { g += '<circle class="pos" cx="' + r1(q[0]) + '" cy="' + r1(q[1]) + '" r="5" fill="#2563eb"/>'; });
    // « départ » : près de la première position, du côté le plus dégagé des autres
    var d = pts[0], mieux = null;
    [[0, 19], [0, -11], [-32, 4], [32, 4], [-26, 17], [26, 17], [-26, -9], [26, -9]].forEach(function (o) {
      var x = d[0] + o[0], y = d[1] + o[1], libre = Infinity;
      if (x < 26 || x > W - 26 || y < 14 || y > H - 5) return;
      pts.slice(1).forEach(function (q) { libre = Math.min(libre, Math.sqrt(Math.pow(q[0] - x, 2) / 4 + Math.pow(q[1] - (y - 4), 2))); });
      if (!mieux || libre > mieux.libre) mieux = { x: x, y: y, libre: libre };
    });
    g += '<text class="depart" x="' + r1(mieux.x) + '" y="' + r1(mieux.y) + '" font-size="11" text-anchor="middle" fill="#64748b">départ</text>';
    return g + '</svg>';
  }
  var INTRO = 'Voici la chronophotographie du mouvement d\'un point, avec sa trajectoire en trait fin : ses positions sont relevées à intervalles de temps réguliers, à partir de la position marquée « départ ».';

  // un enregistrement rectiligne sur papier quadrillé : les écarts sont donnés en carreaux
  var CARREAU = 24;
  function grille(ecarts) {
    var W = 14 * CARREAU + 20, H = 3 * CARREAU + 20, x = 10 + CARREAU, k;
    var g = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" style="display:block;margin:.4rem 0;background:#ffffff;border-radius:8px;max-width:100%;height:auto" font-family="sans-serif">';
    for (k = 0; k <= 14; k++) g += '<line class="qv" x1="' + (10 + k * CARREAU) + '" y1="10" x2="' + (10 + k * CARREAU) + '" y2="' + (H - 10) + '" stroke="#cbd5e1" stroke-width="1"/>';
    for (k = 0; k <= 3; k++) g += '<line class="qh" x1="10" y1="' + (10 + k * CARREAU) + '" x2="' + (W - 10) + '" y2="' + (10 + k * CARREAU) + '" stroke="#cbd5e1" stroke-width="1"/>';
    for (k = 0; k <= ecarts.length; k++) {
      g += '<circle class="pos" cx="' + x + '" cy="' + (10 + CARREAU) + '" r="4" fill="#1e293b"/>';
      g += '<text class="nom" x="' + x + '" y="' + (10 + CARREAU + 18) + '" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">M<tspan font-size="9" dy="3">' + k + '</tspan></text>';
      if (k < ecarts.length) x += ecarts[k] * CARREAU;
    }
    return g + '</svg>';
  }
  var ECARTS = [[1, 2, 3, 4], [1.5, 2.5, 3.5, 4.5], [2, 2.5, 3, 3.5], [1, 1.5, 2, 2.5], [0.5, 1.5, 2.5, 3.5],
                [2, 2, 2, 2], [2.5, 2.5, 2.5, 2.5], [3, 3, 3, 3], [1.5, 1.5, 1.5, 1.5],
                [4, 3, 2, 1], [4.5, 3.5, 2.5, 1.5], [3.5, 3, 2.5, 2], [2.5, 2, 1.5, 1]];
  var OBJETS = ['un palet', 'une bille', 'un mobile autoporteur', 'un chariot', 'une balle'];
  // un enregistrement tiré : écarts, échelle (cm par carreau), Δt (ms), point étudié ; la vitesse reste entre 0,05 et 12 m/s
  function enregistrement(rnd, iMin) {
    var E, c, dt, i, v;
    do {
      E = rnd.choix(ECARTS); c = rnd.choix([1, 2, 5, 10]); dt = rnd.choix([20, 40, 50, 100, 200, 500]); i = rnd.entier(iMin, 3);
      v = arr(E[i] * c * 10 / dt);
    } while (v < 0.05 || v > 12);
    return { E: E, c: c, dt: dt, i: i, v: v, dcm: arr(E[i] * c), objet: rnd.choix(OBJETS) };
  }
  function enonceGrille(R) {
    return p('Voici l\'enregistrement du mouvement d\'' + R.objet + '. Un carreau représente ' + b(R.c + ' cm') + '. La durée entre deux positions successives est ' + b('Δt = ' + R.dt + ' ms') + '.') + grille(R.E);
  }
  function etapesVitesse(R) {
    return ['On compte ' + nb(R.E[R.i]) + ' carreau' + (R.E[R.i] >= 2 ? 'x' : '') + ' entre ' + M(R.i) + ' et ' + M(R.i + 1) + ' : ' + M(R.i) + M(R.i + 1) + ' = ' + nb(R.E[R.i]) + ' × ' + R.c + ' = ' + nb(R.dcm) + ' cm = ' + nb(R.dcm / 100) + ' m.',
            'Δt = ' + R.dt + ' ms = ' + nb(R.dt / 1000) + ' s.',
            'v<sub>' + R.i + '</sub> = ' + M(R.i) + M(R.i + 1) + ' ÷ Δt = ' + nb(R.dcm / 100) + ' ÷ ' + nb(R.dt / 1000) + ' = ' + b(nb(R.v) + ' m/s') + '.'];
  }

  /* ======================================================================= */
  /* P1 — trajectoire, évolution de la vitesse, vocabulaire                  */
  /* ======================================================================= */
  function trajectoire(rnd) {
    var k = rnd.entier(0, 2);
    return { famille: 'trajectoire', enonce: p(INTRO) + chrono(rnd, k, rnd.entier(0, 2)) + p('D\'après sa trajectoire, ce mouvement est…'), type: 'qcm', choix: TRAJS.slice(), correct: k,
             etapes: ['Les positions dessinent ' + FORMES[k] + '.', 'Le mouvement est ' + b(TRAJS[k]) + '.'],
             indices: ['Relie les positions dans ta tête : quelle forme obtiens-tu ?', 'Droite : rectiligne. Cercle : circulaire. Autre courbe : curviligne.'], duree: 35 };
  }
  function evolutionQ(rnd) {
    var k = rnd.entier(0, 2);
    return { famille: 'evolution', enonce: p(INTRO) + chrono(rnd, rnd.entier(0, 2), k) + p('D\'après l\'évolution de sa vitesse, ce mouvement est…'), type: 'qcm', choix: ALLURES.slice(), correct: k,
             etapes: [CONSTATS[k], 'Le mouvement est ' + b(ALLURES[k]) + (k === 2 ? ' (on dit aussi décéléré).' : '.')],
             indices: ['Entre deux positions, il s\'écoule toujours la même durée.', 'Compare les écarts entre les positions, en partant du départ.'], duree: 40 };
  }
  var NOTIONS = [
    { q: 'la trajectoire d\'un point est l\'ensemble des positions successives qu\'il occupe au cours du mouvement', vrai: true, d: 'C\'est la définition de la trajectoire.' },
    { q: 'si la trajectoire est une portion de droite, le mouvement est rectiligne', vrai: true, d: 'Droite : rectiligne.' },
    { q: 'si la trajectoire est une portion de cercle, le mouvement est curviligne', vrai: false, d: 'Il est circulaire. Curviligne se dit d\'une courbe quelconque.' },
    { q: 'un mouvement uniforme est un mouvement dont la vitesse reste constante', vrai: true, d: 'Uniforme : la valeur de la vitesse ne change pas.' },
    { q: 'dans un mouvement accéléré, la vitesse diminue', vrai: false, d: 'Dans un mouvement accéléré, la vitesse augmente.' },
    { q: 'un mouvement ralenti est aussi appelé mouvement décéléré', vrai: true, d: 'Ralenti et décéléré veulent dire la même chose : la vitesse diminue.' },
    { q: 'sur une chronophotographie, des positions de plus en plus écartées indiquent que la vitesse augmente', vrai: true, d: 'En des durées égales, le point parcourt des distances de plus en plus grandes.' },
    { q: 'sur une chronophotographie, des positions régulièrement espacées indiquent un mouvement uniforme', vrai: true, d: 'En des durées égales, le point parcourt des distances égales : la vitesse est constante.' },
    { q: 'pour décrire un mouvement, il suffit de donner sa trajectoire', vrai: false, d: 'Il faut aussi donner l\'évolution de la vitesse : « rectiligne accéléré », par exemple.' },
    { q: 'la trajectoire d\'un point dépend du référentiel choisi', vrai: true, d: 'Le mouvement est relatif : sa description dépend du référentiel.' },
    { q: 'un mouvement rectiligne est forcément uniforme', vrai: false, d: 'Il peut être accéléré ou ralenti : la trajectoire ne dit rien de la vitesse.' },
    { q: 'un mouvement circulaire peut être uniforme', vrai: true, d: 'Exemple : une nacelle de grande roue qui tourne à vitesse constante.' }
  ];
  function vf(famille, liste, rnd) {
    var v = rnd.choix(liste);
    return { famille: famille, enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d], indices: ['Relis la leçon.'], duree: 30 };
  }

  /* ======================================================================= */
  /* P2 — la vitesse moyenne                                                 */
  /* ======================================================================= */
  var V_MS = [1.5, 2, 2.5, 4, 5, 6, 7.5, 8, 10, 12.5, 15, 20, 25, 30];
  function qui(v) { return v <= 2.5 ? 'Une marcheuse' : v <= 8 ? 'Un coureur' : v <= 15 ? 'Une cycliste' : 'Une voiture'; }
  function vmoy(rnd) {
    var v = rnd.choix(V_MS), t = rnd.choix([4, 5, 8, 10, 12, 20, 25, 40, 50, 80]), d = arr(v * t);
    return { famille: 'vmoy', enonce: p(qui(v) + ' parcourt ' + nb(d) + ' m en ' + t + ' s.') + p('Calcule sa vitesse moyenne, en m/s.'), type: 'nombre', reponse: v, unite: 'm/s',
             etapes: ['v<sub>moy</sub> = d ÷ Δt, avec d en mètres et Δt en secondes.', 'v<sub>moy</sub> = ' + nb(d) + ' ÷ ' + t + ' = ' + b(nb(v) + ' m/s') + '.'],
             indices: ['La vitesse moyenne est la distance parcourue divisée par la durée du parcours.'], duree: 60 };
  }
  function vmoyConv(rnd) {
    var sorte = rnd.entier(0, 2), v, k;
    if (sorte === 0) {
      v = rnd.choix([12, 15, 18, 24, 30, 36, 45, 60, 90, 120]); var t = rnd.choix([10, 15, 20, 30, 40, 45]), d = arr(v * t / 60);
      return { famille: 'vmoy-conv', enonce: p((v <= 18 ? 'Un coureur' : v <= 36 ? 'Une cycliste' : 'Une voiture') + ' parcourt ' + nb(d) + ' km en ' + t + ' min.') + p('Calcule sa vitesse moyenne, en km/h.'), type: 'nombre', reponse: v, unite: 'km/h',
               etapes: ['Pour obtenir des km/h, la durée doit être en heures : ' + t + ' min = ' + t + ' ÷ 60 h.', 'v<sub>moy</sub> = ' + nb(d) + ' ÷ (' + t + ' ÷ 60) = ' + nb(d) + ' × 60 ÷ ' + t + ' = ' + b(nb(v) + ' km/h') + '.'],
               indices: ['Attention à l\'unité de la durée : on veut des kilomètres par HEURE.', 'Convertis les minutes en heures en divisant par 60.'], duree: 90 };
    }
    v = rnd.choix(V_MS.filter(function (x) { return x >= 2.5; })); k = arr(v * 3.6);
    if (sorte === 1) {
      return { famille: 'vmoy-conv', enonce: p(qui(v) + ' se déplace à la vitesse de ' + nb(v) + ' m/s.') + p('Exprime cette vitesse en km/h.'), type: 'nombre', reponse: k, unite: 'km/h',
               etapes: ['Pour passer des m/s aux km/h, on multiplie par 3,6.', nb(v) + ' × 3,6 = ' + b(nb(k) + ' km/h') + '.'],
               indices: ['En une heure, il y a 3 600 secondes ; dans un kilomètre, 1 000 mètres.', '1 m/s = 3,6 km/h.'], duree: 60 };
    }
    return { famille: 'vmoy-conv', enonce: p(qui(v) + ' se déplace à la vitesse de ' + nb(k) + ' km/h.') + p('Exprime cette vitesse en m/s.'), type: 'nombre', reponse: v, unite: 'm/s',
             etapes: ['Pour passer des km/h aux m/s, on divise par 3,6.', nb(k) + ' ÷ 3,6 = ' + b(nb(v) + ' m/s') + '.'],
             indices: ['En une heure, il y a 3 600 secondes ; dans un kilomètre, 1 000 mètres.', '1 m/s = 3,6 km/h.'], duree: 60 };
  }
  function infraction(rnd) {
    var L = rnd.choix([50, 80, 90, 110, 130]), v = L + rnd.choix([-12, -8, -5, -2, 2, 5, 8, 12]), t = rnd.choix([0.25, 0.4, 0.5, 0.75, 0.8, 1.5]), d = arr(v * t), trop = v > L;
    return { famille: 'infraction', enonce: p('Sur une route, la vitesse maximale autorisée est ' + L + ' km/h. Une automobiliste y parcourt ' + nb(d) + ' km en ' + nb(t) + ' h, en roulant toujours à la même vitesse.') +
               p('Vrai ou faux : elle est en infraction.'), type: 'vraifaux', correct: trop ? 0 : 1,
             etapes: ['v = d ÷ Δt = ' + nb(d) + ' ÷ ' + nb(t) + ' = ' + nb(v) + ' km/h.', nb(v) + ' km/h ' + (trop ? '>' : '<') + ' ' + L + ' km/h.', (trop ? b('Vrai') + ' : elle roule trop vite.' : b('Faux') + ' : elle respecte la limitation.')],
             indices: ['Calcule sa vitesse en km/h, puis compare à la limite.'], duree: 70 };
  }

  /* ======================================================================= */
  /* P3 — la vitesse en un point, l'échelle, la corde                        */
  /* ======================================================================= */
  function vPoint(rnd) {
    var R = enregistrement(rnd, 0);
    return { famille: 'v-point', enonce: enonceGrille(R) + p('Calcule la vitesse v<sub>' + R.i + '</sub> au point ' + M(R.i) + ', en m/s.'), type: 'nombre', reponse: R.v, unite: 'm/s',
             etapes: etapesVitesse(R),
             indices: ['v<sub>i</sub> = M<sub>i</sub>M<sub>i+1</sub> ÷ Δt : la distance jusqu\'au point SUIVANT.', 'Convertis la distance en mètres et la durée en secondes avant de diviser.'], duree: 120 };
  }
  var ECHELLES = [0.1, 0.2, 0.25, 0.5, 2, 5], LONGUEURS = [1.2, 1.5, 2, 2.4, 3, 3.5, 4, 4.8, 5, 6];
  function longueurVecteur(rnd) {
    var e = rnd.choix(ECHELLES), L = rnd.choix(LONGUEURS), v = arr(L * e);
    return { famille: 'longueur-vecteur', enonce: p('On veut représenter un vecteur vitesse de valeur ' + b(nb(v) + ' m/s') + ' avec l\'échelle : 1 cm représente ' + nb(e) + ' m/s.') + p('Quelle longueur faut-il donner au vecteur, en cm ?'), type: 'nombre', reponse: L, unite: 'cm',
             etapes: ['Chaque centimètre représente ' + nb(e) + ' m/s : on cherche combien de fois ' + nb(e) + ' est contenu dans ' + nb(v) + '.', nb(v) + ' ÷ ' + nb(e) + ' = ' + b(nb(L) + ' cm') + '.'],
             indices: ['La longueur du vecteur est proportionnelle à la valeur de la vitesse.', 'Divise la vitesse par ce que représente 1 cm.'], duree: 70 };
  }
  function valeurVecteur(rnd) {
    var e = rnd.choix(ECHELLES), L = rnd.choix(LONGUEURS), v = arr(L * e);
    return { famille: 'valeur-vecteur', enonce: p('Sur un schéma, un vecteur vitesse mesure ' + b(nb(L) + ' cm') + '. L\'échelle est : 1 cm représente ' + nb(e) + ' m/s.') + p('Quelle est la valeur de cette vitesse, en m/s ?'), type: 'nombre', reponse: v, unite: 'm/s',
             etapes: ['Chaque centimètre représente ' + nb(e) + ' m/s.', nb(L) + ' × ' + nb(e) + ' = ' + b(nb(v) + ' m/s') + '.'],
             indices: ['La longueur du vecteur est proportionnelle à la valeur de la vitesse.', 'Multiplie la longueur par ce que représente 1 cm.'], duree: 60 };
  }
  function corde(rnd) {
    var i = rnd.entier(2, 6);
    function c(a, d) { return 'la corde ' + M(a) + M(d); }
    var bon = c(i - 1, i + 1), choix = rnd.melange([bon, c(i, i + 1), c(i - 2, i), c(i + 1, i + 2)]);
    return { famille: 'corde', enonce: p('Sur un enregistrement, on veut tracer la tangente à la trajectoire au point ' + M(i) + ', pour y dessiner le vecteur vitesse.') + p('À quelle corde cette tangente est-elle parallèle ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['On trace la corde qui passe par les deux voisins de ' + M(i) + ' : le point d\'avant, ' + M(i - 1) + ', et le point d\'après, ' + M(i + 1) + '.', 'La tangente en ' + M(i) + ' est la parallèle à ' + b(bon) + ' qui passe par ' + M(i) + '.'],
             indices: ['La corde relie le point qui précède et le point qui suit.'], duree: 45 };
  }

  /* ======================================================================= */
  /* P4 — la nature du mouvement, le vecteur à tracer                        */
  /* ======================================================================= */
  function natureQ(rnd) {
    var kt = rnd.entier(0, 2), ka = rnd.entier(0, 2), kt2 = (kt + rnd.entier(1, 2)) % 3, ka2 = (ka + rnd.entier(1, 2)) % 3;
    function n(a, c) { return TRAJS[a] + ' ' + ALLURES[c]; }
    var bon = n(kt, ka), choix = rnd.melange([bon, n(kt2, ka), n(kt, ka2), n(kt2, ka2)]);
    return { famille: 'nature', enonce: p(INTRO) + chrono(rnd, kt, ka) + p('Quelle est la nature de ce mouvement ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Les positions dessinent ' + FORMES[kt] + ' : le mouvement est ' + TRAJS[kt] + '.', CONSTATS[ka], 'Le mouvement est ' + b(bon) + '.'],
             indices: ['Donne d\'abord la trajectoire, puis l\'évolution de la vitesse.', 'Compare les écarts entre les positions, en partant du départ.'], duree: 60 };
  }
  function vecteurPoint(rnd) {
    var R = enregistrement(rnd, 1), f = rnd.choix([0.5, 1, 2]), e = arr(R.c * 10 / R.dt * f), L = arr(R.v / e);
    return { famille: 'vecteur-point', enonce: enonceGrille(R) + p('On veut tracer le vecteur vitesse au point ' + M(R.i) + ', avec l\'échelle : 1 cm représente ' + nb(e) + ' m/s.') + p('Quelle longueur faut-il donner à ce vecteur, en cm ?'), type: 'nombre', reponse: L, unite: 'cm',
             etapes: etapesVitesse(R).concat(['Longueur du vecteur : ' + nb(R.v) + ' ÷ ' + nb(e) + ' = ' + b(nb(L) + ' cm') + '.']),
             indices: ['Calcule d\'abord la valeur de la vitesse en ' + M(R.i) + ', en m/s.', 'Puis divise cette vitesse par ce que représente 1 cm.'], duree: 150 };
  }
  var VECTEUR = [
    { q: 'le point d\'application du vecteur vitesse au point M est le point M', vrai: true, d: 'Le vecteur vitesse part du point où l\'on étudie la vitesse.' },
    { q: 'la direction du vecteur vitesse en un point est celle de la tangente à la trajectoire en ce point', vrai: true, d: 'C\'est l\'une de ses quatre caractéristiques.' },
    { q: 'le sens du vecteur vitesse est celui du mouvement', vrai: true, d: 'Le vecteur pointe vers là où va le point.' },
    { q: 'le sens du vecteur vitesse est opposé à celui du mouvement', vrai: false, d: 'Son sens est celui du mouvement.' },
    { q: 'la longueur du vecteur vitesse est proportionnelle à la valeur de la vitesse', vrai: true, d: 'C\'est pourquoi il faut une échelle pour le tracer.' },
    { q: 'pour représenter un vecteur vitesse, on a besoin d\'une échelle', vrai: true, d: 'L\'échelle dit ce que représente 1 cm, par exemple 0,5 m/s.' },
    { q: 'dans un mouvement rectiligne uniforme, tous les vecteurs vitesse ont la même longueur', vrai: true, d: 'La valeur de la vitesse est constante : même longueur, et même direction.' },
    { q: 'dans un mouvement circulaire uniforme, le vecteur vitesse garde toujours la même direction', vrai: false, d: 'Sa valeur est constante, mais sa direction change : il reste tangent au cercle.' },
    { q: 'dans un mouvement rectiligne accéléré, les vecteurs vitesse sont de plus en plus longs', vrai: true, d: 'La valeur de la vitesse augmente, donc la longueur du vecteur aussi.' },
    { q: 'dans un mouvement rectiligne, le vecteur vitesse est perpendiculaire à la trajectoire', vrai: false, d: 'Il est porté par la trajectoire : la tangente à une droite est cette droite.' },
    { q: 'la valeur d\'une vitesse peut s\'exprimer en mètres par seconde', vrai: true, d: 'C\'est l\'unité du système international.' },
    { q: 'deux vecteurs vitesse de même longueur représentent la même vitesse, même si les échelles sont différentes', vrai: false, d: 'La longueur ne se traduit en vitesse qu\'avec l\'échelle du schéma.' }
  ];

  MathsExos.register({
    id: 'pc-caracteristiques-mouvement',
    competence: 'pc-caracteristiques-mouvement',
    level: '2nde',
    titre: 'Décrire un mouvement : trajectoire et vitesse',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 35 ? trajectoire(rnd) : r <= 70 ? evolutionQ(rnd) : vf('notion-vf', NOTIONS, rnd);
      if (palier === 2) return r <= 35 ? vmoy(rnd) : r <= 75 ? vmoyConv(rnd) : infraction(rnd);
      if (palier === 3) return r <= 45 ? vPoint(rnd) : r <= 63 ? longueurVecteur(rnd) : r <= 80 ? valeurVecteur(rnd) : corde(rnd);
      return r <= 35 ? natureQ(rnd) : r <= 75 ? vecteurPoint(rnd) : vf('vecteur-vf', VECTEUR, rnd);
    }
  });
})();
