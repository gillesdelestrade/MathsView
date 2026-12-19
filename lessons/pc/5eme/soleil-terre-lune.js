/*
 * Le système Soleil – Terre – Lune (5ème, physique-chimie).
 *
 * Deux volets :
 *
 *   1. L'ÉCHELLE — tout est dessiné à la même échelle, et l'on recule en
 *      quatre temps (pas à pas) :
 *        0. la Terre et la Lune côte à côte : presque 4 Lunes dans la Terre ;
 *        1. la vraie distance Terre–Lune : 30 Terres alignées ;
 *        2. le Soleil, posé à la place de la Terre : 109 Terres de large, il
 *           engloberait toute l'orbite de la Lune ;
 *        3. la vraie distance Terre–Soleil : 107 Soleils alignés — la Terre
 *           et la Lune ne sont plus qu'un point.
 *      Une règle graduée, en bas, donne l'échelle à chaque instant.
 *
 *   2. UNE ANNÉE — vue de dessus, schéma sans échelle mais aux durées justes
 *      (js/astres.js) : la Terre fait le tour du Soleil en 365 jours ¼, la
 *      Lune le tour de la Terre en 27 jours ⅓, dans le même sens.
 *
 * Figure en pixels (640 × 480). Le volet « échelle » est une caméra : une
 * étape u (de 0 à 3) fixe le nombre de km par pixel et la place de chaque
 * astre ; les tracés la relisent à la mise à jour.
 */
MathsView.register({
  id: 'soleil-terre-lune',
  title: 'Le système Soleil – Terre – Lune',
  level: '5eme',
  matiere: 'pc',
  exercices: ['pc-soleil-terre-lune'],
  category: 'signaux',
  subcategory: 'La lumière',
  theme: 'Tailles et distances à l\'échelle, par reculs successifs ; puis une année : la Terre autour du Soleil, la Lune autour de la Terre',
  description:
    'Le <strong>Soleil</strong> est une étoile, la <strong>Terre</strong> une planète qui tourne autour de lui, la <strong>Lune</strong> ' +
    'un satellite qui tourne autour de la Terre.' +
    '<br><strong>1. L\'échelle.</strong> Tout est dessiné à la même échelle. Clique sur <strong>Suivante ▶</strong> pour reculer : ' +
    'les tailles d\'abord, puis les vraies distances. Regarde la règle en bas de la figure.' +
    '<br><strong>2. Une année.</strong> Lance l\'année et suis la Terre autour du Soleil, et la Lune autour de la Terre : ' +
    'combien de tours la Lune fait-elle pendant que la Terre en fait un seul ?',
  notes:
    '<ul>' +
    '<li><strong>Le Soleil</strong> est une étoile : une source primaire de lumière. <strong>La Terre</strong> (une planète) et ' +
    '<strong>la Lune</strong> (son satellite naturel) sont des objets diffusants : on les voit parce que le Soleil les éclaire.</li>' +
    '<li><strong>Diamètres.</strong> Soleil : environ 1 400 000 km. Terre : 12 700 km. Lune : 3 500 km. ' +
    'Le Soleil est 109 fois plus large que la Terre ; la Terre, presque 4 fois plus large que la Lune.</li>' +
    '<li><strong>Distances.</strong> Terre–Lune : 384 000 km, soit 30 fois le diamètre de la Terre. ' +
    'Terre–Soleil : 150 millions de km, près de 400 fois plus.</li>' +
    '<li><strong>La lumière</strong> met un peu plus d\'une seconde pour aller de la Lune à la Terre, et 8 minutes 20 secondes pour venir du Soleil.</li>' +
    '<li><strong>La Terre tourne autour du Soleil</strong> en 365 jours ¼ : c\'est une année. Elle tourne aussi sur elle-même en 24 heures : c\'est un jour.</li>' +
    '<li><strong>La Lune tourne autour de la Terre</strong> en 27 jours ⅓, dans le même sens : un peu plus de 13 tours par an.</li>' +
    '<li><strong>À chaque instant</strong>, le Soleil éclaire la moitié de la Terre (il y fait jour) et la moitié de la Lune.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Le système Soleil – Terre – Lune',
    figures: [{
      legende: 'Vu de dessus, sans échelle : la Terre autour du Soleil, la Lune autour de la Terre.',
      boundingbox: [0, 210, 320, 0],
      keepaspectratio: false,
      largeur: 66, hauteur: 44,
      dessine: function (board) {
        var S = [172, 105], RT = 78, aT = 0.5, T = [S[0] + RT * Math.cos(aT), S[1] + RT * Math.sin(aT)], RL = 24, aL = 2.2, L = [T[0] + RL * Math.cos(aL), T[1] + RL * Math.sin(aL)], ENCRE = '#1e293b';
        function arc(c, r, a0, a1) { var x = [], y = []; for (var i = 0; i <= 60; i++) { var a = a0 + (a1 - a0) * i / 60; x.push(c[0] + r * Math.cos(a)); y.push(c[1] + r * Math.sin(a)); } return [x, y]; }
        function trace(d, attrs) { var o = { strokeColor: ENCRE, strokeWidth: 1.3, fixed: true, highlight: false }; for (var k in attrs) o[k] = attrs[k]; return board.create('curve', d, o); }
        trace(arc(S, RT, 0, 2 * Math.PI), { dash: 2, strokeColor: '#64748b' });
        trace(arc(T, RL, 0, 2 * Math.PI), { dash: 2, strokeColor: '#64748b' });
        // le sens du mouvement : une petite flèche sur chaque orbite
        function fleche(c, r, a, coul) { var p = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], t = [-Math.sin(a), Math.cos(a)], n = [Math.cos(a), Math.sin(a)];
          trace([[p[0] + 5 * t[0], p[0] - 4 * t[0] + 3.5 * n[0], p[0] - 4 * t[0] - 3.5 * n[0], p[0] + 5 * t[0]], [p[1] + 5 * t[1], p[1] - 4 * t[1] + 3.5 * n[1], p[1] - 4 * t[1] - 3.5 * n[1], p[1] + 5 * t[1]]], { strokeColor: coul, fillColor: coul, fillOpacity: 1, strokeWidth: 1 }); }
        fleche(S, RT, 2.2, '#2563eb'); fleche(S, RT, 4.4, '#2563eb'); fleche(T, RL, 0.6, '#475569');
        trace(arc(S, 15, 0, 2 * Math.PI), { fillColor: '#fde047', fillOpacity: 1, strokeColor: '#d97706' });
        trace(arc(T, 8, 0, 2 * Math.PI), { fillColor: '#bae6fd', fillOpacity: 1, strokeColor: '#2563eb' });
        trace(arc(L, 3.5, 0, 2 * Math.PI), { fillColor: '#e2e8f0', fillOpacity: 1 });
        function t(x, y, txt, opts) {
          var o = { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: '#475569', fixed: true, highlight: false };
          for (var k in (opts || {})) o[k] = opts[k];
          board.create('text', [x, y, txt], o);
        }
        t(S[0], S[1] - 24, 'Soleil', { color: '#b45309' }); t(T[0] + 4, T[1] - 33, 'Terre', { color: '#1d4ed8' }); t(L[0] - 15, L[1] + 7, 'Lune');
        t(4, 11, 'Terre : 1 tour en 365 j ¼', { color: '#1d4ed8', anchorX: 'left' });
        t(316, 11, 'Lune : 1 tour en 27 j ⅓', { anchorX: 'right' });
      }
    }],
    points: [
      'Le <b>Soleil</b> est une étoile (source primaire). La <b>Terre</b>, une planète, et la <b>Lune</b>, son satellite, sont des objets diffusants.',
      '<b>Diamètres</b> : Soleil 1 400 000 km (109 Terres) ; Terre 12 700 km (presque 4 Lunes) ; Lune 3 500 km.',
      '<b>Distances</b> : Terre–Lune 384 000 km (30 Terres) ; Terre–Soleil 150 millions de km, près de 400 fois plus.',
      'La Terre tourne autour du Soleil en <b>365 jours ¼</b> : une année.',
      'La Lune tourne autour de la Terre en <b>27 jours ⅓</b>, dans le même sens : un peu plus de 13 tours par an.'
    ],
    exemples: [
      'Terre = bille de 1 cm → Lune : perle de 3 mm à 30 cm ; Soleil : boule de 1,10 m à 117 m.',
      'La lumière du Soleil met 8 min 20 s pour arriver sur Terre.'
    ]
  },

  setup: function (board, mv) {
    var D = MathsAstres.DONNEES;
    var CLAIR = '#f8fafc', BLEU = '#38bdf8', GRIS = '#cbd5e1', OR = '#fde047';
    var Y = 236;                                   // la ligne sur laquelle s'alignent les astres du volet « échelle »
    var etat = { vue: 'echelle', u: 0, jour: 0, enMarche: false };
    var refs = null, anim = null;

    /* ================================================================== */
    /* Volet 1 — la caméra                                                 */
    /* ================================================================== */
    // Les quatre arrêts : k km par pixel ; la Terre à l'abscisse xT ; la Lune et le Soleil à dxL et dxS pixels d'elle ;
    // aS l'opacité du Soleil. Aux arrêts 1 et 3 les distances sont les vraies ; aux arrêts 0 et 2, un astre est « posé là pour comparer ».
    var K0 = D.dTerre / 200, K1 = D.dTerre / 16, K2 = D.dSoleil / 372, K3 = D.terreSoleil / 540;
    var ARRETS = [
      { k: K0, xT: 250, dxL: 100 + 40 + D.dLune / 2 / K0, dxS: 0, aS: 0 },
      { k: K1, xT: 70, dxL: D.terreLune / K1, dxS: 0, aS: 0 },
      { k: K2, xT: 320, dxL: D.terreLune / K2, dxS: 0, aS: 0.4 },
      { k: K3, xT: 590, dxL: D.terreLune / K3, dxS: -D.terreSoleil / K3, aS: 1 }
    ];
    var MIN = { terre: 1.5, lune: 1.2, soleil: 1.5 };
    var memo = { u: -1, c: null };
    function camera() {
      if (memo.u === etat.u) return memo.c;
      var u = Math.max(0, Math.min(3, etat.u)), n = Math.min(2, Math.floor(u)), p = u - n, a = ARRETS[n], b = ARRETS[n + 1];
      function mix(q) { return a[q] + (b[q] - a[q]) * p; }
      var c = { u: u, k: Math.exp(Math.log(a.k) + (Math.log(b.k) - Math.log(a.k)) * p), xT: mix('xT'), dxL: mix('dxL'), dxS: mix('dxS'), aS: mix('aS') };
      c.xL = c.xT + c.dxL; c.xS = c.xT + c.dxS;
      c.vrai = { terre: D.dTerre / 2 / c.k, lune: D.dLune / 2 / c.k, soleil: D.dSoleil / 2 / c.k };     // les rayons à l'échelle, en pixels
      c.r = { terre: Math.max(MIN.terre, c.vrai.terre), lune: Math.max(MIN.lune, c.vrai.lune), soleil: Math.max(MIN.soleil, c.vrai.soleil) };
      c.arret = u === Math.round(u) ? u : -1;        // à l'arrêt, ou en train de reculer
      memo.u = etat.u; memo.c = c;
      return c;
    }
    function aLEchelle(q) { var c = camera(); return c.vrai[q] >= MIN[q]; }
    // la règle : la plus grande longueur « ronde » qui tient en 170 pixels
    function regle() {
      var k = camera().k, rondes = [], e, best = null;
      for (e = 2; e <= 9; e++) [1, 2, 5].forEach(function (m) { rondes.push(m * Math.pow(10, e)); });
      rondes.forEach(function (v) { if (v / k <= 170) best = v; });
      return { km: best, px: best / k };
    }
    function espace(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }   // 384 000, avec des espaces insécables
    function enKm(v) { return v >= 1e6 ? espace(v / 1e6) + (v >= 2e6 ? ' millions de km' : ' million de km') : espace(v) + ' km'; }
    var LEGENDES = [
      ['La Terre : 12 700 km de diamètre. La Lune : 3 500 km.', 'La Terre est presque 4 fois plus large que la Lune.'],
      ['Distance Terre–Lune : 384 000 km. On pourrait aligner 30 Terres entre les deux.', 'La lumière met un peu plus d\'une seconde pour faire le trajet.'],
      ['Le Soleil : 1 400 000 km de diamètre, 109 fois celui de la Terre.', 'Posé à la place de la Terre, il engloberait toute l\'orbite de la Lune.'],
      ['Distance Terre–Soleil : 150 millions de km. On pourrait y aligner 107 Soleils.', 'C\'est près de 400 fois la distance Terre–Lune. La lumière met 8 min 20 s.']
    ];

    /* ================================================================== */
    /* La figure                                                           */
    /* ================================================================== */
    function attr(o, key, val) {
      if (!o._mv) o._mv = {};
      if (o._mv[key] !== val) { o._mv[key] = val; var t = {}; t[key] = val; o.setAttribute(t); }
    }
    function ech() { return etat.vue === 'echelle'; }
    function texte(x, y, contenu, couleur, taille, opts) {
      var o = { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 12, color: couleur || CLAIR,
                cssStyle: 'font-weight:700;white-space:nowrap;pointer-events:none', fixed: true, highlight: false, transitionDuration: 0, layer: 9 };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('text', [x, y, contenu], o);
    }
    var FIN = 'font-weight:400;white-space:nowrap;pointer-events:none', ITAL = 'font-weight:400;font-style:italic;white-space:nowrap;pointer-events:none';
    // une forme du volet « échelle », recalculée à chaque mise à jour ; rien à dessiner : un seul NaN
    function forme(sommets, attrs, role) {
      var o = { strokeColor: '#334155', strokeWidth: 1.5, fillColor: '#fff', fillOpacity: 1, fixed: true, highlight: false, transitionDuration: 0, layer: 5 };
      for (var k in attrs) o[k] = attrs[k];
      var cv = board.create('curve', [[0], [0]], o);
      cv.updateDataArray = function () {
        var p = ech() ? (sommets(camera()) || []) : [];
        this.dataX = p.length ? p.map(function (q) { return q[0]; }) : [NaN];
        this.dataY = p.length ? p.map(function (q) { return q[1]; }) : [NaN];
      };
      if (role) cv.mvRole = role;
      return cv;
    }
    function cercle(c, r, n) { var p = []; n = n || 64; for (var i = 0; i <= n; i++) p.push([c[0] + r * Math.cos(2 * Math.PI * i / n), c[1] + r * Math.sin(2 * Math.PI * i / n)]); return p; }
    // une file de n cercles de rayon r, du centre a au centre b, d'un seul trait
    function file(a, pas, n, r) {
      var p = [];
      for (var i = 0; i < n; i++) { if (i) p.push([NaN, NaN]); p = p.concat(cercle([a[0] + pas[0] * i, a[1] + pas[1] * i], r, 12)); }
      return p;
    }

    // --- Le ciel, et quelques étoiles ------------------------------------------
    board.create('curve', [[0, 640, 640, 0, 0], [0, 0, 480, 480, 0]], { strokeWidth: 0, fillColor: '#0b1020', fillOpacity: 1, fixed: true, highlight: false, layer: 0 });
    (function () {
      var x = [], y = [], g = 12345;
      function h() { g = (g * 1103515245 + 12345) % 2147483648; return g / 2147483648; }
      for (var i = 0; i < 70; i++) { var a = 8 + 624 * h(), b2 = 8 + 464 * h(); x.push(a, a + 0.5, NaN); y.push(b2, b2, NaN); }
      board.create('curve', [x, y], { strokeColor: '#94a3b8', strokeWidth: 1.4, strokeOpacity: 0.55, lineCap: 'round', fixed: true, highlight: false, layer: 0 });
    })();

    // --- Volet 1 : le Soleil, l'orbite de la Lune, les files, la Terre, la Lune ----
    var soleil = forme(function (c) { return c.aS > 0 ? cercle([c.xS, Y], c.r.soleil, 120) : null; }, { fillColor: OR, strokeColor: '#f59e0b', strokeWidth: 1.5, layer: 2 }, 'soleil');
    forme(function (c) { return c.u > 1.02 && c.dxL > 4 ? cercle([c.xT, Y], c.dxL, 96) : null; }, { fillOpacity: 0, strokeColor: '#94a3b8', strokeWidth: 1, dash: 2, layer: 4 }, 'orbite-lune-echelle');
    // 29 Terres entre la Terre et la Lune (30 diamètres de centre à centre)
    forme(function (c) { return c.arret === 1 ? file([c.xT + 2 * c.vrai.terre, Y], [2 * c.vrai.terre, 0], 29, c.vrai.terre) : null; }, { fillOpacity: 0, strokeColor: BLEU, strokeWidth: 1, strokeOpacity: 0.55, layer: 3 }, 'file-terres');
    // 109 Terres sur le diamètre du Soleil (la Terre, au centre, en fait partie)
    forme(function (c) { return c.arret === 2 ? file([c.xT, Y - 108 * c.vrai.terre], [0, 2 * c.vrai.terre], 109, c.vrai.terre) : null; }, { fillOpacity: 0, strokeColor: '#0369a1', strokeWidth: 1, layer: 3 }, 'file-109');
    // 106 Soleils entre le Soleil et la Terre (107 diamètres de centre à centre)
    forme(function (c) { return c.arret === 3 ? file([c.xS + 2 * c.vrai.soleil, Y], [2 * c.vrai.soleil, 0], 106, c.vrai.soleil) : null; }, { fillOpacity: 0, strokeColor: OR, strokeWidth: 1, strokeOpacity: 0.6, layer: 3 }, 'file-soleils');
    forme(function (c) { return cercle([c.xT, Y], c.r.terre); }, { fillColor: BLEU, strokeColor: '#0ea5e9', strokeWidth: 1, layer: 5 }, 'terre');
    // deux continents, tant que la Terre est assez grosse pour qu'on les voie
    forme(function (c) { var r = c.r.terre; return r > 12 ? [[-0.55, 0.2], [-0.3, 0.55], [0.02, 0.4], [-0.05, 0.05], [-0.3, -0.15], [-0.55, 0.2]].map(function (q) { return [c.xT + q[0] * r, Y + q[1] * r]; }) : null; }, { fillColor: '#4ade80', strokeColor: '#16a34a', strokeWidth: 1, layer: 6 });
    forme(function (c) { var r = c.r.terre; return r > 12 ? [[0.2, -0.2], [0.52, -0.08], [0.6, -0.4], [0.32, -0.66], [0.12, -0.46], [0.2, -0.2]].map(function (q) { return [c.xT + q[0] * r, Y + q[1] * r]; }) : null; }, { fillColor: '#4ade80', strokeColor: '#16a34a', strokeWidth: 1, layer: 6 });
    forme(function (c) { return cercle([c.xL, Y], c.r.lune, 40); }, { fillColor: '#e5e7eb', strokeColor: '#9ca3af', strokeWidth: 1, layer: 6 }, 'lune');
    // un repère autour de ce qui est trop petit pour être dessiné à l'échelle
    forme(function (c) { return c.vrai.terre < MIN.terre ? cercle([c.xT, Y], 10, 32) : null; }, { fillOpacity: 0, strokeColor: BLEU, strokeWidth: 1.2, layer: 6 }, 'repere');

    // la règle graduée
    forme(function () { var g = regle(); return [[30, 30], [30, 22], [30, 26], [30 + g.px, 26], [30 + g.px, 30], [30 + g.px, 22]]; }, { fillOpacity: 0, strokeColor: CLAIR, strokeWidth: 2, layer: 8 }, 'regle');
    var labRegle = texte(30, 42, function () { return ech() ? enKm(regle().km) : ''; }, CLAIR, 12, { anchorX: 'left' });
    labRegle.mvRole = 'regle-nom';
    texte(632, 26, function () { return ech() ? 'Tout est dessiné à la même échelle.' : ''; }, '#94a3b8', 11, { anchorX: 'right', cssStyle: FIN });

    // les noms
    function sousTerre(c) { return Y - c.r.terre - 15; }
    texte(function () { return camera().xT; }, function () { return sousTerre(camera()); },
          function () { var c = camera(); if (!ech() || (c.u > 1.5 && c.u < 2.5)) return ''; return c.dxL < 12 ? 'Terre et Lune' : 'Terre'; }, BLEU, 12.5).mvRole = 'nom-terre';
    texte(function () { return camera().xT - 9; }, Y + 10, function () { var c = camera(); return ech() && c.u > 1.5 && c.u < 2.5 ? 'Terre' : ''; }, '#e0f2fe', 12, { anchorX: 'right' });
    texte(function () { return camera().xL; }, function () { var c = camera(); return Y - c.r.lune - 14; }, function () { var c = camera(); return ech() && c.dxL >= 12 ? 'Lune' : ''; }, GRIS, 12).mvRole = 'nom-lune';
    texte(function () { return camera().xS; }, function () { var c = camera(); return c.r.soleil > 60 ? Y + c.r.soleil * 0.72 : Y - c.r.soleil - 15; },
          function () { var c = camera(); return ech() && c.aS > 0.25 ? 'Soleil' : ''; }, OR, 13).mvRole = 'nom-soleil';
    // ce qui n'est pas à sa vraie place, ou pas à sa vraie taille, est signalé
    texte(function () { return camera().xL; }, function () { var c = camera(); return Y - c.r.lune - 30; }, function () { return ech() && camera().arret === 0 ? '(posée ici pour comparer)' : ''; }, '#94a3b8', 10.5, { cssStyle: ITAL });
    texte(function () { return camera().xS; }, function () { var c = camera(); return Y + c.r.soleil * 0.72 - 16; }, function () { return ech() && camera().arret === 2 ? '(posé ici pour comparer)' : ''; }, '#fef9c3', 10.5, { cssStyle: ITAL });
    texte(function () { return camera().xT + 10; }, Y - 120, function () { return ech() && camera().arret === 2 ? '109 Terres alignées' : ''; }, '#e0f2fe', 11, { anchorX: 'left', cssStyle: FIN });
    var labPetit = texte(632, Y - 46, function () { return ech() && camera().arret === 3 ? 'trop petites pour être dessinées à cette échelle' : ''; }, '#94a3b8', 10.5, { anchorX: 'right', cssStyle: ITAL });
    labPetit.mvRole = 'trop-petit';
    var leg1 = texte(320, 464, function () { var c = camera(); return !ech() ? '' : c.arret >= 0 ? LEGENDES[c.arret][0] : 'On recule…'; }, CLAIR, 12.5);
    var leg2 = texte(320, 446, function () { var c = camera(); return ech() && c.arret >= 0 ? LEGENDES[c.arret][1] : ''; }, GRIS, 12, { cssStyle: FIN });
    leg1.mvRole = 'legende'; leg2.mvRole = 'legende-2';

    /* ================================================================== */
    /* Volet 2 — une année                                                 */
    /* ================================================================== */
    var systeme = MathsAstres.orbites(board, { centre: [320, 232], rOrbiteTerre: 165, rOrbiteLune: 42, traceLune: true, jour: function () { return etat.jour; }, visible: function () { return etat.vue === 'annee'; } });
    function fr(v, n) { return v.toFixed(n).replace('.', ','); }
    var compteur = texte(320, 464, function () {
      if (etat.vue !== 'annee') return '';
      if (etat.jour >= D.annee) return 'Une année : la Terre a bouclé son tour du Soleil. La Lune a fait un peu plus de 13 tours.';
      return 'Jour ' + Math.floor(etat.jour) + ' — la Terre a fait ' + fr(etat.jour / D.annee, 2) + ' tour du Soleil ; la Lune, ' + fr(etat.jour / D.moisSideral, 1) + ' tour' + (etat.jour / D.moisSideral >= 2 ? 's' : '') + ' de la Terre.';
    }, CLAIR, 12.5);
    compteur.mvRole = 'compteur';
    texte(320, 16, function () { return etat.vue === 'annee' ? 'Schéma vu de dessus, sans échelle : les tailles et les distances sont très exagérées.' : ''; }, '#94a3b8', 11, { cssStyle: FIN });

    /* ================================================================== */
    /* Le panneau                                                          */
    /* ================================================================== */
    var rangee = document.createElement('div');
    rangee.className = 'ineq-presets astres-vues';
    var PUCES = [['echelle', '1. L\'échelle'], ['annee', '2. Une année']].map(function (v) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset astres-vue'; bt.textContent = v[1];
      bt.onclick = function () { if (v[0] === 'echelle') voirEchelle(); else voirAnnee(); };
      rangee.appendChild(bt);
      return { cle: v[0], bt: bt };
    });
    var panel = document.createElement('div');
    panel.className = 'props-panel astres-panel';
    function b(s) { return '<strong>' + s + '</strong>'; }
    var dernier = '';
    function ecrirePanneau() {
      if (dernier === etat.vue) return;
      dernier = etat.vue;
      PUCES.forEach(function (p) { p.bt.className = 'ineq-preset astres-vue' + (p.cle === etat.vue ? ' active' : ''); });
      var h;
      if (ech()) {
        h = '<div class="props-label">Les tailles</div><ul class="props-list">' +
            '<li>' + b('Soleil') + ' : 1 400 000 km de diamètre — ' + b('109 fois') + ' la Terre.</li>' +
            '<li>' + b('Terre') + ' : 12 700 km de diamètre — presque ' + b('4 fois') + ' la Lune.</li>' +
            '<li>' + b('Lune') + ' : 3 500 km de diamètre.</li></ul>' +
            '<div class="props-label">Les distances</div><ul class="props-list">' +
            '<li>' + b('Terre–Lune') + ' : 384 000 km, soit ' + b('30 Terres') + ' alignées. La lumière met un peu plus d\'une seconde.</li>' +
            '<li>' + b('Terre–Soleil') + ' : 150 millions de km, soit ' + b('107 Soleils') + ' alignés — près de 400 fois la distance Terre–Lune. La lumière met 8 min 20 s.</li></ul>' +
            '<div class="props-label">Avec des objets</div>' +
            '<p style="margin:.3rem 0">Si la Terre était une ' + b('bille de 1 cm') + ', la Lune serait une perle de 3 mm à 30 cm d\'elle, et le Soleil une boule de 1,10 m… à ' + b('117 m') + ' de là.</p>' +
            '<p style="margin:.3rem 0;color:#64748b">Clique sur « Suivante ▶ » pour reculer d\'un cran, et regarde la règle en bas de la figure.</p>';
      } else {
        h = '<div class="props-label">Une année</div><ul class="props-list">' +
            '<li>' + b('La Terre tourne autour du Soleil') + ' : un tour en ' + b('365 jours ¼') + '. C\'est une année.</li>' +
            '<li>' + b('La Lune tourne autour de la Terre') + ' : un tour en ' + b('27 jours ⅓') + '. Pendant une année, elle fait un peu plus de ' + b('13 tours') + '.</li>' +
            '<li>Le trait bleu est le chemin de la Terre ; le trait clair, celui de la Lune : entraînée par la Terre, elle dessine une ' + b('ligne ondulée') + ' autour du Soleil, une vague par tour.</li>' +
            '<li>Les deux tournent ' + b('dans le même sens') + ' (le sens inverse des aiguilles d\'une montre, vu du nord).</li>' +
            '<li>À chaque instant, le Soleil éclaire ' + b('la moitié') + ' de la Terre et la moitié de la Lune : celle qui est tournée vers lui.</li>' +
            '<li>La Terre tourne aussi sur elle-même, en 24 heures (ce mouvement n\'est pas montré ici).</li></ul>' +
            '<p style="margin:.3rem 0;color:#64748b">Ce schéma n\'est pas à l\'échelle : pour les vraies tailles et les vraies distances, reviens au volet « 1. L\'échelle ».</p>';
      }
      panel.innerHTML = h;
    }

    /* ================================================================== */
    /* Les gestes                                                          */
    /* ================================================================== */
    function applique() { attr(soleil, 'fillOpacity', +camera().aS.toFixed(3)); }
    function refresh() { applique(); ecrirePanneau(); board.update(); }
    var ETAPES = [0, 1, 2].map(function (n) {
      return { dur: 2800, step: function (p) { etat.u = n + p; applique(); }, after: function () { etat.u = n + 1; applique(); } };
    });
    function raz() { etat.u = 0; applique(); }
    function voirEchelle() { etat.vue = 'echelle'; etat.enMarche = false; etat.u = 0; anim.runSteps(ETAPES, raz); refresh(); }
    function voirAnnee() { if (etat.vue !== 'annee') { etat.vue = 'annee'; anim.cancel(); } refresh(); }
    function curseur() { if (refs && refs.jour) { refs.jour.value = String(Math.floor(etat.jour)); if (refs.jour.nextSibling) refs.jour.nextSibling.textContent = refs.jour.value; } }
    function tic() {
      if (etat.vue !== 'annee' || !etat.enMarche) return;
      etat.jour = Math.min(D.annee, etat.jour + 0.4);
      if (etat.jour >= D.annee) etat.enMarche = false;
      curseur(); board.update();
    }
    if (typeof setInterval === 'function') {
      var horloge = setInterval(function () { try { tic(); } catch (err) { clearInterval(horloge); } }, 40);
      mv.onCleanup(function () { clearInterval(horloge); });
    }

    // pour les contrôles : avancer l'horloge, lire l'état et la caméra
    board.mvAstres = { tic: tic, etat: function () { return etat; }, camera: camera, aLEchelle: aLEchelle, regle: regle, systeme: systeme, Y: Y };

    mv.extras.appendChild(rangee);
    refs = mv.addControls([
      { type: 'button', id: 'lancer', label: '▶ Lancer une année', onClick: function () { voirAnnee(); etat.jour = 0; etat.enMarche = true; curseur(); refresh(); } },
      { type: 'button', id: 'pause', label: 'Pause / reprendre', onClick: function () { voirAnnee(); if (etat.jour >= D.annee) etat.jour = 0; etat.enMarche = !etat.enMarche; refresh(); } },
      { type: 'slider', id: 'jour', label: 'Jour de l\'année', min: 0, max: 365, step: 1, value: 0, onInput: function (v) { voirAnnee(); etat.enMarche = false; etat.jour = Math.max(0, Math.min(365, v)); refresh(); } }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    voirEchelle();
  }
});
