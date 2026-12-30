/*
 * La relativité du mouvement (2nde, physique-chimie — fiche B1 du livre de
 * la classe, thème « Mouvement et interactions »).
 *
 * Trois volets :
 *
 *  1. ENREGISTRER UN MOUVEMENT. Une chronophotographie : des photos à
 *     intervalles de temps réguliers. Le système est réduit à un point, le
 *     point matériel (son centre de gravité).
 *
 *  2. CHANGER DE RÉFÉRENTIEL. La scène de l'exercice résolu du livre : un bus
 *     roule, Alain y est assis, Brigitte marche vers l'arrière et reste à la
 *     hauteur de Claude, sur le trottoir. La même scène est vue depuis la
 *     route, puis depuis le bus.
 *
 *  3. TROIS RÉFÉRENTIELS : terrestre, géocentrique, héliocentrique.
 *
 * Rien n'est écrit en table :
 *   - volet 1 : les positions photographiées sont celles du mouvement, prises
 *     aux dates k × 0,2 s ;
 *   - volet 2 : chaque objet a une vitesse par rapport à la route ; sa
 *     position à l'écran et la case « immobile / en mouvement » du tableau
 *     sont déduites de sa vitesse par rapport au référentiel ;
 *   - volet 3 : chaque astre a un angle au cours du temps ; on lui retranche
 *     celui du référentiel.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, le référentiel, la phase, son avancement) que
 * refresh() traduit en attributs AVANT board.update().
 */
MathsView.register({
  id: 'relativite-mouvement',
  title: 'La relativité du mouvement',
  level: '2nde',
  matiere: 'pc',
  category: 'mouvement',
  subcategory: 'Décrire un mouvement',
  exercices: ['pc-relativite-mouvement'],
  theme: 'Mouvement, chronophotographie, système, point matériel, centre de gravité, référentiel, repère, horloge, référentiel terrestre, géocentrique, héliocentrique, relativité du mouvement, immobile, en mouvement',
  description:
    'Un passager assis dans un bus est-il immobile ? Par rapport au bus, oui ; par rapport à la route, non. ' +
    'Pour décrire un mouvement, il faut dire <strong>de quel système</strong> on parle et <strong>par rapport à quel référentiel</strong> on l\'étudie.' +
    '<br>Trois volets : <strong>enregistrer un mouvement</strong> (la chronophotographie), <strong>changer de référentiel</strong>, et les <strong>trois référentiels</strong> à connaître.' +
    '<br>Choisis un volet, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Chronophotographie</strong> : technique qui consiste à prendre des photos à intervalles de temps réguliers. On repère un point sur les photos et on suit son évolution au cours du mouvement.</li>' +
    '<li><strong>Système</strong> : le corps (objet, personne…) dont on étudie le mouvement. Il faut toujours le préciser.</li>' +
    '<li>Les points d\'un objet peuvent avoir des trajectoires différentes. On décrit alors le mouvement du système par celui d\'<strong>un seul point</strong>, le <strong>point matériel</strong> : en général son centre de gravité.</li>' +
    '<li><strong>Référentiel</strong> : l\'objet de référence par rapport auquel on étudie le mouvement (l\'objet auquel l\'observateur est lié). On lui associe un <strong>repère</strong> d\'espace, pour repérer les positions, et une <strong>horloge</strong>, pour repérer les dates.</li>' +
    '<li><strong>Référentiel terrestre</strong> : lié à la Terre, c\'est-à-dire à n\'importe quel solide fixe par rapport au sol. Adapté à l\'étude des mouvements sur Terre.</li>' +
    '<li><strong>Référentiel géocentrique</strong> : lié au centre de la Terre, ses axes pointent vers des étoiles lointaines. Adapté à l\'étude des mouvements autour de la Terre (la Lune, les satellites).</li>' +
    '<li><strong>Référentiel héliocentrique</strong> : lié au centre du Soleil, ses axes pointent vers des étoiles lointaines. Adapté à l\'étude des mouvements autour du Soleil (les planètes).</li>' +
    '<li><strong>Relativité du mouvement</strong> : la description du mouvement d\'un système dépend du référentiel choisi. On dit que le mouvement est <strong>relatif</strong>. ' +
    'Exemple : le conducteur d\'une voiture est immobile par rapport à la voiture, en mouvement par rapport à la route.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'La relativité du mouvement',
    figures: [{
      legende: 'Le passager A : immobile ou en mouvement ?',
      boundingbox: [0, 6, 10, 0],
      keepaspectratio: false,
      largeur: 62, hauteur: 36,
      dessine: function (board) {
        function t(x, y, s, c, taille, g) { board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 9, color: c || '#1e293b', cssStyle: 'font-weight:' + (g ? 800 : 400), fixed: true, highlight: false }); }
        function p(x, y, c, s) { board.create('point', [x, y], { name: '', size: s, fillColor: c, strokeColor: c, fixed: true, highlight: false }); }
        board.create('polygon', [[2.2, 3.6], [6.6, 3.6], [6.6, 5.2], [2.2, 5.2]], { fillColor: '#bbf7d0', fillOpacity: 0.9, borders: { strokeColor: '#15803d', strokeWidth: 1.5, fixed: true, highlight: false }, vertices: { visible: false }, fixed: true, highlight: false });
        p(3.1, 3.45, '#1e293b', 3.5); p(5.7, 3.45, '#1e293b', 3.5);
        board.create('segment', [[0.3, 3.2], [9.7, 3.2]], { strokeColor: '#64748b', strokeWidth: 1.5, fixed: true, highlight: false });
        board.create('arrow', [[6.9, 4.4], [8.6, 4.4]], { strokeColor: '#ea580c', strokeWidth: 2, fixed: true, highlight: false });
        p(4.4, 4.5, '#2563eb', 3); t(4.9, 4.5, 'A', '#2563eb', 10, true);
        t(5, 2.2, 'par rapport au bus : A est immobile', '#16a34a', 8.8, true);
        t(5, 1.1, 'par rapport à la route : A est en mouvement', '#ea580c', 8.8, true);
      }
    }],
    points: [
      '<b>Système</b> : le corps dont on étudie le mouvement. On le réduit à un point, le <b>point matériel</b> (son centre de gravité).',
      '<b>Chronophotographie</b> : des photos prises à intervalles de temps réguliers.',
      '<b>Référentiel</b> : l\'objet de référence par rapport auquel on étudie le mouvement, muni d\'un repère et d\'une horloge.',
      'Le mouvement dépend du référentiel choisi : il est <b>relatif</b>.',
      '<b>Terrestre</b> : mouvements sur Terre. <b>Géocentrique</b> : autour de la Terre. <b>Héliocentrique</b> : autour du Soleil.'
    ],
    exemples: [
      'Le conducteur d\'une voiture : immobile par rapport à la voiture, en mouvement par rapport à la route.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    var VOLETS = [{ cle: 'enregistrer', nom: '1 · Enregistrer un mouvement' }, { cle: 'referentiel', nom: '2 · Changer de référentiel' }, { cle: 'trois', nom: '3 · Trois référentiels' }];
    var DUREE = { mouvement: 3200, photos: 3200 };

    // volet 1 : le saut d'un skieur ; u va de 0 à 1 pendant le saut
    var N_PHOTOS = 7, TAU = 0.2, L_CORPS = 16;
    function posG(u) { return [90 + 380 * u, 250 + 440 * u * (1 - u) - 100 * u]; }
    function angle(u) { return 2 * Math.PI * u; }                      // le skieur fait un tour sur lui-même
    function posTete(u) { var g = posG(u), a = angle(u); return [g[0] - L_CORPS * Math.sin(a), g[1] + L_CORPS * Math.cos(a)]; }
    function posPieds(u) { var g = posG(u), a = angle(u); return [g[0] + L_CORPS * Math.sin(a), g[1] - L_CORPS * Math.cos(a)]; }
    function posSki(u, s) { var q = posPieds(u), a = angle(u); return [q[0] + s * 15 * Math.cos(a), q[1] + s * 15 * Math.sin(a)]; }

    // volet 2 : la vitesse de chacun par rapport à la route (1 = celle du bus), sa position de départ
    var AVANCE = 120;
    var OBJETS = {
      A: { nom: 'Alain (A)', court: 'A', phrase: 'Alain', v: 1, x0: 320 },
      B: { nom: 'Brigitte (B)', court: 'B', phrase: 'Brigitte', v: 0, x0: 300 },
      C: { nom: 'Claude (C)', court: 'C', phrase: 'Claude', v: 0, x0: 300 },
      bus: { nom: 'Bus', court: 'Bus', phrase: 'le bus', v: 1, x0: 260 },
      route: { nom: 'Route', court: 'Route', phrase: 'la route', v: 0, x0: 0 }
    };
    var ORDRE = ['A', 'B', 'C', 'bus', 'route'];
    var REFS = [{ cle: 'route', chip: 'la route', nom: 'la route', par: 'à la route', decal: 0 }, { cle: 'bus', chip: 'le bus', nom: 'le bus', par: 'au bus', decal: -60 }];
    // immobile par rapport à un référentiel : même vitesse que lui
    function immobile(sys, r) { return OBJETS[sys].v === OBJETS[r].v; }

    // volet 3 : l'angle de chaque astre au cours de l'animation (p de 0 à 1), dans un repère aux axes fixes
    var VUES = [
      { cle: 'terrestre', chip: 'terrestre', lie: 'lié au sol (à tout solide fixe par rapport à la Terre)', duree: '1 jour', tourne: 1,
        axes: 'axes fixes par rapport au sol', adapte: 'Adapté à l\'étude des mouvements sur Terre.' },
      { cle: 'geocentrique', chip: 'géocentrique', lie: 'lié au centre de la Terre', duree: '1 jour', tourne: 0,
        axes: 'axes vers des étoiles lointaines', adapte: 'Adapté à l\'étude des mouvements autour de la Terre (Lune, satellites).' },
      { cle: 'heliocentrique', chip: 'héliocentrique', lie: 'lié au centre du Soleil', duree: '1 an', tourne: 0,
        axes: 'axes vers des étoiles lointaines', adapte: 'Adapté à l\'étude des mouvements autour du Soleil (planètes).' }
    ];
    var PERIODE_MARS = 1.88;     // en années terrestres

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'enregistrer', phase = 'repos', frac = 0, ref = REFS[0], vue = VUES[0];
    function seq() {
      if (volet === 'enregistrer') return ['repos', 'mouvement', 'photos', 'point', 'bilan'];
      if (volet === 'referentiel') return ['repos', 'scene', 'mouvement', 'tableau', 'bilan'];
      return ['repos', 'solide', 'mouvement', 'adapte', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    function av(ph) { var i = idx(ph); return i <= 0 || rang() < i ? 0 : rang() > i ? 1 : frac; }

    /* ==================================================================== */
    /* Les outils de dessin                                                  */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_G = '#dc2626', C_OK = '#16a34a', C_MVT = '#ea580c', C_A = '#2563eb', C_B = '#7c3aed', C_C = '#ea580c', C_BUS = '#15803d';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function nb(x) { return String(Math.round(x * 10) / 10).replace('.', ','); }
    function attr(o, key, val) {
      if (!o._mv) o._mv = {};
      if (o._mv[key] !== val) { o._mv[key] = val; var t = {}; t[key] = val; o.setAttribute(t); }
    }
    function show(o, v) { attr(o, 'visible', !!v); }
    function texte(x, y, contenu, couleurT, taille, opts) {
      var o = { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 13, color: couleurT || C_INK,
                cssStyle: 'font-weight:700;white-space:nowrap', fixed: true, highlight: false, layer: 9, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('text', [x, y, contenu], o);
    }
    function pt(x, y) { return board.create('point', [x, y], { visible: false, name: '', fixed: true }); }
    function rond(x, y, taille, couleur, opts) {
      var o = { name: '', size: taille, fillColor: couleur, strokeColor: couleur, fixed: true, highlight: false, layer: 7, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('point', [x, y], o);
    }
    function trait(p1, p2, couleur, epaisseur, opts) {
      var o = { strokeColor: couleur, strokeWidth: epaisseur || 2, fixed: true, highlight: false, layer: 5, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('segment', [p1, p2], o);
    }
    function poly(points, couleur, opacite, bord) {
      return board.create('polygon', points, { fillColor: couleur, fillOpacity: opacite, highlight: false, fixed: true, layer: 2, visible: false, hasInnerPoints: false,
        vertices: { visible: false, fixed: true }, borders: { strokeColor: bord || couleur, strokeWidth: bord ? 1.5 : 0, highlight: false, fixed: true, visible: false, layer: 2 } });
    }
    function showPoly(pg, v) { show(pg, v); pg.borders.forEach(function (s) { show(s, v); }); }
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' }, GAUCHE = { anchorX: 'left' };

    /* ==================================================================== */
    /* Volet 1 : la chronophotographie d'un saut                             */
    /* ==================================================================== */
    var neige = poly([[0, 118], [0, 150], [30, 218], [62, 233], [104, 233], [140, 214], [230, 176], [340, 150], [480, 132], [640, 124], [640, 118]].map(function (c) { return pt(c[0], c[1]); }), '#e2e8f0', 1, '#cbd5e1');
    // un skieur : la tête, le corps, les skis, et son centre de gravité G ; uf() donne l'instant du saut
    function skieur(uf, couleur, estompe) {
      function f(pos, k, s) { return function () { return pos(uf(), s)[k]; }; }
      var pT = pt(f(posTete, 0), f(posTete, 1)), pP = pt(f(posPieds, 0), f(posPieds, 1)), s1 = pt(f(posSki, 0, -1), f(posSki, 1, -1)), s2 = pt(f(posSki, 0, 1), f(posSki, 1, 1));
      var S = { uf: uf,
        corps: trait(pT, pP, couleur, 3, { strokeOpacity: estompe ? 0.45 : 1 }),
        skis: trait(s1, s2, couleur, 2.5, { strokeOpacity: estompe ? 0.45 : 1 }),
        tete: rond(f(posTete, 0), f(posTete, 1), 4.5, couleur, { fillOpacity: estompe ? 0.45 : 1, strokeOpacity: estompe ? 0.45 : 1 }),
        g: rond(f(posG, 0), f(posG, 1), 3, C_G, { layer: 8 }) };
      return S;
    }
    function uMobile() { return phase === 'mouvement' || phase === 'photos' ? frac : depuis('photos') ? 1 : 0; }
    var mobile = skieur(uMobile, C_INK, false);
    mobile.g.mvRole = 'mobile-g'; mobile.tete.mvRole = 'mobile-tete';
    var PHOTOS = [];
    for (var kPh = 0; kPh < N_PHOTOS; kPh++) (function (k) {
      var u = k / (N_PHOTOS - 1), S = skieur(function () { return u; }, '#475569', true);
      S.k = k; S.u = u; S.date = k * TAU;
      S.g.mvRole = 'photo-g'; S.tete.mvRole = 'photo-tete'; S.corps.mvRole = 'photo-corps'; S.g.mvK = S.tete.mvK = S.corps.mvK = k;
      S.tic = trait(pt(posG(u)[0], 100), pt(posG(u)[0], 92), C_GR, 1.5);
      S.labDate = texte(posG(u)[0], 80, nb(S.date) + ' s', C_GR, 11.5, FIN);
      S.labDate.mvRole = 'date'; S.labDate.mvK = k;
      PHOTOS.push(S);
    })(kPh);
    var axeT = board.create('arrow', [pt(70, 96), pt(520, 96)], { strokeColor: C_GR, strokeWidth: 1.5, fixed: true, highlight: false, layer: 4, visible: false });
    var labAxeT = texte(538, 96, 'date', C_GR, 12, FIN);
    var trajG = board.create('curve', [function (t) { return posG(t)[0]; }, function (t) { return posG(t)[1]; }, 0, 1], { strokeColor: C_G, strokeWidth: 1.5, dash: 2, fixed: true, highlight: false, layer: 4, visible: false });
    var trajT = board.create('curve', [function (t) { return posTete(t)[0]; }, function (t) { return posTete(t)[1]; }, 0, 1], { strokeColor: C_GR, strokeWidth: 1.2, dash: 2, fixed: true, highlight: false, layer: 4, visible: false });
    var labG = texte(350, 356, 'le centre de gravité : une trajectoire simple', C_G, 12.5, GAUCHE);
    var labT = texte(350, 334, 'la tête : une autre trajectoire', C_GR, 12.5, { anchorX: 'left', cssStyle: 'font-weight:400;white-space:nowrap' });
    labG.mvRole = 'lab-g';
    var labTau = texte(320, 388, nb(TAU) + ' s entre deux photos', C_INK, 13.5, ENCADRE);
    labTau.mvRole = 'tau';

    /* ==================================================================== */
    /* Volet 2 : le bus, vu depuis la route ou depuis le bus                  */
    /* ==================================================================== */
    function xAff(cle, dx) { return function () { var o = OBJETS[cle], p = av('mouvement'); return o.x0 + (o.v - OBJETS[ref.cle].v) * AVANCE * p - ref.decal + (dx || 0); }; }
    var Y_SOL = 327;
    var sol = trait(pt(0, Y_SOL), pt(640, Y_SOL), C_GR, 2);
    var BORNES = [];
    for (var kB = -2; kB <= 10; kB++) {
      var bo = trait(pt(xAff('route', kB * 80 + 20), Y_SOL), pt(xAff('route', kB * 80 + 20), Y_SOL - 9), C_GR, 3);
      BORNES.push(bo);
    }
    var repRoute = pt(xAff('route', 20), Y_SOL); repRoute.mvRole = 'objet'; repRoute.mvCle = 'route';
    var caisse = poly([pt(xAff('bus', -100), 341), pt(xAff('bus', 100), 341), pt(xAff('bus', 100), 406), pt(xAff('bus', -100), 406)], '#bbf7d0', 0.85, C_BUS);
    var vitres = poly([pt(xAff('bus', -92), 368), pt(xAff('bus', 92), 368), pt(xAff('bus', 92), 398), pt(xAff('bus', -92), 398)], '#f0fdf4', 1, '#86efac');
    var roues = [rond(xAff('bus', -62), 336, 8, C_INK, { layer: 6 }), rond(xAff('bus', 62), 336, 8, C_INK, { layer: 6 })];
    var repBus = pt(xAff('bus'), 341); repBus.mvRole = 'objet'; repBus.mvCle = 'bus';
    var labBus = texte(xAff('bus', -78), 354, 'bus', C_BUS, 12, GRAS);
    function perso(cle, yTete, couleur, cote) {
      var P = { cle: cle,
        corps: trait(pt(xAff(cle), yTete - 6), pt(xAff(cle), yTete - 24), couleur, 3.5, { layer: 6 }),
        tete: rond(xAff(cle), yTete, 5.5, couleur),
        lab: texte(xAff(cle, cote * 13), yTete + 1, OBJETS[cle].court, couleur, 13.5, GRAS) };
      P.tete.mvRole = 'objet'; P.tete.mvCle = cle;
      return P;
    }
    var PERSOS = [perso('A', 386, C_A, 1), perso('B', 386, C_B, -1), perso('C', 314, C_C, -1)];
    // une flèche sur ce qui bouge dans le référentiel choisi : elle indique le sens du mouvement
    function sens(cle) { var d = OBJETS[cle].v - OBJETS[ref.cle].v; return d > 0 ? 1 : d < 0 ? -1 : 0; }
    function fleche(cle, xf, y, couleur) {
      var F = board.create('arrow', [pt(function () { return xf() - 17 * sens(cle); }, y), pt(function () { return xf() + 17 * (sens(cle) || 1); }, y)],
        { strokeColor: couleur, strokeWidth: 2.5, fixed: true, highlight: false, layer: 8, visible: false });
      F.mvRole = 'fleche'; F.mvCle = cle;
      return F;
    }
    var FLECHES = [fleche('A', xAff('A', 46), 386, C_A), fleche('B', xAff('B', -46), 386, C_B), fleche('C', xAff('C'), 281, C_C), fleche('bus', xAff('bus'), 419, C_BUS),
                   fleche('route', function () { return 70; }, 313, C_GR)];
    var labRoute = texte(70, 300, 'route', C_GR, 11.5, FIN);
    var labVu = texte(600, 300, function () { return 'vu depuis ' + ref.nom; }, C_INK, 12.5, { anchorX: 'right', cssStyle: 'font-weight:800;white-space:nowrap;background:#fef9c3;padding:2px 8px;border-radius:8px' });
    labVu.mvRole = 'vu';

    // le tableau de l'exercice résolu : une ligne par référentiel, une colonne par système
    var X_COL = [70, 180, 280, 380, 480, 580], Y_TETE = 250, H_LIG = 28;
    function yLig(i) { return Y_TETE - (i + 1) * H_LIG; }
    var coin = texte(X_COL[0], Y_TETE, 'référentiel ↓ · système →', C_GR, 10.5, FIN);
    var TETES = ORDRE.map(function (s, j) { return texte(X_COL[j + 1], Y_TETE, OBJETS[s].court, C_INK, 13, GRAS); });
    var FILETS = [];
    for (var kF = 0; kF <= ORDRE.length + 1; kF++) FILETS.push(trait(pt(10, Y_TETE + H_LIG / 2 - kF * H_LIG), pt(630, Y_TETE + H_LIG / 2 - kF * H_LIG), '#cbd5e1', 1, { layer: 3 }));
    var LIGNES = ORDRE.map(function (r, i) {
      var y = yLig(i);
      var L = { r: r,
        fond: poly([pt(10, y - H_LIG / 2), pt(630, y - H_LIG / 2), pt(630, y + H_LIG / 2), pt(10, y + H_LIG / 2)], '#fef9c3', 0.9),
        nom: texte(X_COL[0], y, OBJETS[r].nom, C_INK, 12.5, GRAS),
        cases: ORDRE.map(function (s, j) {
          var c = texte(X_COL[j + 1], y, function () { return s === r ? '—' : immobile(s, r) ? 'immobile' : 'en mouvement'; }, s === r ? '#94a3b8' : immobile(s, r) ? C_OK : C_MVT, 12, GRAS);
          c.mvRole = 'case'; c.mvR = r; c.mvS = s;
          return c;
        }) };
      L.nom.mvRole = 'ligne-nom'; L.nom.mvR = r;
      return L;
    });

    /* ==================================================================== */
    /* Volet 3 : terrestre, géocentrique, héliocentrique                      */
    /* ==================================================================== */
    var OX = 320, OY = 238, R_TERRE = 44, R_SAT = 112, R_ORB_TERRE = 80, R_ORB_MARS = 135;
    function p3() { return av('mouvement'); }
    // l'angle d'un objet à l'écran : son angle dans un repère aux axes fixes, moins celui du référentiel
    function angleSol() { return Math.PI / 2 + 2 * Math.PI * p3() * (1 - vue.tourne); }        // un point du sol, et le satellite au-dessus de lui
    function angleEtoile(a0) { return a0 - 2 * Math.PI * p3() * vue.tourne; }
    function polaire(r, af) { return [function () { return OX + r * Math.cos(af()); }, function () { return OY + r * Math.sin(af()); }]; }
    var centre = pt(OX, OY); centre.mvRole = 'astre'; centre.mvCle = 'centre';
    var terre = board.create('circle', [centre, R_TERRE], { strokeColor: '#1d4ed8', strokeWidth: 1.5, fillColor: '#93c5fd', fillOpacity: 0.9, fixed: true, highlight: false, layer: 3, visible: false });
    var cSol = polaire(R_TERRE, angleSol), cSat = polaire(R_SAT, angleSol);
    var sol3 = rond(cSol[0], cSol[1], 5, C_MVT); sol3.mvRole = 'astre'; sol3.mvCle = 'sol';
    var rayon3 = trait(centre, sol3, '#1d4ed8', 1.5, { dash: 2 });
    var sat = rond(cSat[0], cSat[1], 5, C_INK); sat.mvRole = 'astre'; sat.mvCle = 'satellite';
    var labSat = texte(function () { return sat.X() + 12; }, function () { return sat.Y() + 2; }, 'satellite géostationnaire', C_INK, 12, { anchorX: 'left', cssStyle: 'font-weight:700;white-space:nowrap' });
    var labSol = texte(function () { return sol3.X() + 10; }, function () { return sol3.Y() + 12; }, 'un point du sol', C_MVT, 11.5, { anchorX: 'left', cssStyle: 'font-weight:400;white-space:nowrap' });
    var labTerre = texte(OX, OY - 14, 'Terre', '#1e3a8a', 12.5, GRAS);
    var orbiteSat = board.create('circle', [centre, R_SAT], { strokeColor: C_GR, strokeWidth: 1, dash: 2, fillOpacity: 0, fixed: true, highlight: false, layer: 3, visible: false });
    var ETOILES = [0, Math.PI / 2].map(function (a0, i) {
      var c = polaire(146, function () { return vue.cle === 'heliocentrique' ? a0 : angleEtoile(a0); });
      var e = texte(c[0], c[1], '★', '#ca8a04', 17, GRAS);
      e.mvRole = 'astre'; e.mvCle = 'etoile' + (i + 1);
      return e;
    });
    var AXES = [board.create('arrow', [centre, pt(OX + 104, OY)], { strokeColor: '#0f766e', strokeWidth: 2, fixed: true, highlight: false, layer: 4, visible: false }),
                board.create('arrow', [centre, pt(OX, OY + 100)], { strokeColor: '#0f766e', strokeWidth: 2, fixed: true, highlight: false, layer: 4, visible: false })];
    var labAxes = texte(16, 122, function () { return vue.axes; }, '#0f766e', 12, GAUCHE);
    labAxes.mvRole = 'axes';
    // l'héliocentrique : le Soleil au centre, la Terre et Mars autour
    var soleil = board.create('circle', [centre, 18], { strokeColor: '#ca8a04', strokeWidth: 1.5, fillColor: '#fde047', fillOpacity: 1, fixed: true, highlight: false, layer: 3, visible: false });
    var labSoleil = texte(OX, OY - 30, 'Soleil', '#a16207', 12.5, GRAS);
    var orbiteTerre = board.create('circle', [centre, R_ORB_TERRE], { strokeColor: C_GR, strokeWidth: 1, dash: 2, fillOpacity: 0, fixed: true, highlight: false, layer: 3, visible: false });
    var orbiteMars = board.create('circle', [centre, R_ORB_MARS], { strokeColor: C_GR, strokeWidth: 1, dash: 2, fillOpacity: 0, fixed: true, highlight: false, layer: 3, visible: false });
    var cT = polaire(R_ORB_TERRE, function () { return 2 * Math.PI * p3(); }), cM = polaire(R_ORB_MARS, function () { return 0.9 + 2 * Math.PI * p3() / PERIODE_MARS; });
    var planeteT = rond(cT[0], cT[1], 6, '#2563eb'); planeteT.mvRole = 'astre'; planeteT.mvCle = 'terre';
    var planeteM = rond(cM[0], cM[1], 5, '#dc2626'); planeteM.mvRole = 'astre'; planeteM.mvCle = 'mars';
    var labPT = texte(function () { return planeteT.X() + 11; }, function () { return planeteT.Y() + 11; }, 'Terre', '#1d4ed8', 12, { anchorX: 'left', cssStyle: 'font-weight:700;white-space:nowrap' });
    var labPM = texte(function () { return planeteM.X() + 10; }, function () { return planeteM.Y() + 11; }, 'Mars', '#b91c1c', 12, { anchorX: 'left', cssStyle: 'font-weight:700;white-space:nowrap' });
    var labLie = texte(320, 406, function () { return 'Référentiel ' + vue.chip + ' : ' + vue.lie; }, C_INK, 13, GRAS);
    labLie.mvRole = 'lie';
    var labDuree = texte(16, 100, function () { return 'durée de l\'animation : ' + vue.duree; }, C_GR, 11.5, { anchorX: 'left', cssStyle: 'font-weight:400;white-space:nowrap' });
    labDuree.mvRole = 'duree';
    var labAdapte = texte(320, 60, function () { return vue.adapte; }, C_OK, 13.5, GRAS);
    labAdapte.mvRole = 'adapte';

    /* ==================================================================== */
    /* Les textes communs                                                    */
    /* ==================================================================== */
    function titreDe() { return volet === 'enregistrer' ? 'La chronophotographie d\'un saut' : volet === 'referentiel' ? 'Immobile ou en mouvement ?' : 'Le référentiel ' + vue.chip; }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function constat() {
      if (vue.cle === 'terrestre') return 'Vu du sol, le satellite géostationnaire est immobile ; ce sont les étoiles qui tournent.';
      if (vue.cle === 'geocentrique') return 'La Terre tourne sur elle-même ; le même satellite décrit un cercle autour de son centre.';
      return 'Les planètes décrivent des cercles autour du Soleil ; Mars met presque deux ans.';
    }
    function legende() {
      if (volet === 'enregistrer') {
        if (depuis('bilan')) return 'Système : le skieur. On suit un seul de ses points, le point matériel.';
        if (depuis('point')) return 'Chaque point du skieur a sa trajectoire : on ne garde que le centre de gravité.';
        if (depuis('photos')) return 'On photographie le skieur à intervalles de temps réguliers.';
        return 'Le skieur est en mouvement : sa position change au cours du temps.';
      }
      if (volet === 'referentiel') {
        if (depuis('bilan')) return 'Le tableau complet : chaque ligne est un référentiel.';
        if (depuis('tableau')) return 'Par rapport ' + ref.par + ' : ce qui n\'a pas bougé à l\'écran est immobile.';
        if (depuis('mouvement')) return ref.cle === 'route' ? 'Vu depuis la route : le bus avance, Brigitte reste à la hauteur de Claude.' : 'Vu depuis le bus : c\'est la route qui défile, et Claude et Brigitte avec elle.';
        return 'Alain est assis ; Brigitte marche vers l\'arrière du bus ; Claude est sur le trottoir.';
      }
      if (depuis('mouvement')) return constat();
      return 'Un référentiel : un solide de référence, un repère et une horloge.';
    }
    var labLegende = texte(320, 432, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'enregistrer') return 'Chronophotographie : des photos à intervalles de temps réguliers';
      if (volet === 'referentiel') return 'Le mouvement dépend du référentiel choisi : il est relatif';
      return 'Terrestre : sur Terre   ·   Géocentrique : autour de la Terre   ·   Héliocentrique : autour du Soleil';
    }
    var labLigne1 = texte(320, function () { return volet === 'enregistrer' ? 44 : volet === 'referentiel' ? 58 : 30; }, ligne1, C_INK, 13.5, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'enregistrer', V2 = volet === 'referentiel', V3 = volet === 'trois';
      // volet 1
      showPoly(neige, V1);
      var seul = V1 && depuis('point');
      [mobile.corps, mobile.skis, mobile.tete].forEach(function (o) { show(o, V1 && !seul); });
      show(mobile.g, V1 && !seul);
      PHOTOS.forEach(function (S) {
        var prise = V1 && (depuis('point') || (phase === 'photos' && frac >= S.u - 1e-9));
        show(S.corps, prise && !seul); show(S.skis, prise && !seul); show(S.tete, prise); show(S.g, prise && seul);
        attr(S.tete, 'size', seul ? 2.5 : 4.5);
        show(S.tic, prise); show(S.labDate, prise);
      });
      show(axeT, V1 && depuis('photos')); show(labAxeT, V1 && depuis('photos')); show(labTau, V1 && fini('photos'));
      show(trajG, seul); show(trajT, seul); show(labG, seul); show(labT, seul);
      // volet 2
      var sc = V2 && depuis('scene');
      show(sol, sc); BORNES.forEach(function (o) { show(o, sc); });
      showPoly(caisse, sc); showPoly(vitres, sc); roues.forEach(function (o) { show(o, sc); }); show(labBus, sc);
      PERSOS.forEach(function (P) { show(P.corps, sc); show(P.tete, sc); show(P.lab, sc); });
      FLECHES.forEach(function (F) { show(F, V2 && depuis('mouvement') && sens(F.mvCle) !== 0); });
      show(labRoute, V2 && depuis('mouvement') && sens('route') !== 0); show(labVu, sc);
      var tb = V2 && depuis('tableau');
      show(coin, tb); TETES.forEach(function (o) { show(o, tb); }); FILETS.forEach(function (o) { show(o, tb); });
      LIGNES.forEach(function (L) {
        var v = tb && (depuis('bilan') || L.r === ref.cle);
        showPoly(L.fond, tb && L.r === ref.cle); show(L.nom, tb); L.cases.forEach(function (c) { show(c, v); });
      });
      // volet 3
      var so = V3 && depuis('solide'), helio = vue.cle === 'heliocentrique', mvt = V3 && depuis('mouvement');
      [terre, sol3, rayon3, sat, labSat, labSol, labTerre].forEach(function (o) { show(o, so && !helio); });
      show(orbiteSat, mvt && vue.cle === 'geocentrique');
      [soleil, labSoleil, planeteT, planeteM, labPT, labPM].forEach(function (o) { show(o, so && helio); });
      show(orbiteTerre, mvt && helio); show(orbiteMars, mvt && helio);
      ETOILES.forEach(function (e) { show(e, so); }); AXES.forEach(function (a) { show(a, so); });
      show(labAxes, so); show(labLie, so); show(labDuree, mvt); show(labAdapte, V3 && depuis('adapte'));
      show(labLigne1, depuis('bilan'));
      show(titre, true); show(labLegende, true);
      ecrirePanneau();
      board.update();
    }

    /* ==================================================================== */
    /* Le panneau                                                            */
    /* ==================================================================== */
    var panel = document.createElement('div');
    panel.className = 'props-panel';
    function ecrirePanneau() {
      var t;
      if (volet === 'enregistrer') {
        t = '<div class="props-label">Le système</div>' +
            '<p style="margin:.2rem 0 .5rem">Le corps dont on étudie le mouvement : ici, ' + b('le skieur') + '. On le réduit à un seul point, le ' + b('point matériel') + ' (son centre de gravité).</p>' +
            '<div class="props-label">La chronophotographie</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('photos') ? N_PHOTOS + ' photos, prises toutes les ' + nb(TAU) + ' s : le saut dure ' + (N_PHOTOS - 1) + ' × ' + nb(TAU) + ' = ' + b(nb((N_PHOTOS - 1) * TAU) + ' s') + '.' : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'referentiel') {
        var im = ORDRE.filter(function (s) { return s !== ref.cle && immobile(s, ref.cle); }), mo = ORDRE.filter(function (s) { return !immobile(s, ref.cle); });
        function liste(a) { return a.map(function (x) { return OBJETS[x].phrase; }).join(', '); }
        t = '<div class="props-label">Le référentiel</div>' +
            '<p style="margin:.2rem 0 .5rem">L\'objet de référence par rapport auquel on étudie le mouvement. Ici : ' + b(ref.nom) + '.</p>' +
            '<div class="props-label">Par rapport ' + ref.par + '</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('mouvement') ? col(C_OK, b('Immobiles')) + ' : ' + liste(im) + '. ' + col(C_MVT, b('En mouvement')) + ' : ' + liste(mo) + '.' : 'Lance l\'animation.') + '</p>';
      } else {
        t = '<div class="props-label">Le référentiel ' + vue.chip + '</div>' +
            '<p style="margin:.2rem 0 .5rem">Il est ' + vue.lie + '.</p>' +
            '<div class="props-label">Ce qu\'on y voit</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('mouvement') ? constat() + ' ' + b(vue.adapte) : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = t;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, refs: {}, vues: {} }, rowRefs, rowVues;
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset rmv-volet' + (v.cle === volet ? ' active' : ''); });
      REFS.forEach(function (r) { chips.refs[r.cle].className = 'ineq-preset rmv-ref' + (r === ref ? ' active' : ''); });
      VUES.forEach(function (v) { chips.vues[v.cle].className = 'ineq-preset rmv-vue' + (v === vue ? ' active' : ''); });
      rowRefs.style.display = volet === 'referentiel' ? '' : 'none';
      rowVues.style.display = volet === 'trois' ? '' : 'none';
    }
    function lancer() {
      anim.cancel(); marquer();
      var steps = seq().slice(1).map(function (ph) {
        return { dur: DUREE[ph] || 1000, step: function (p) { pose(ph, p); refresh(); }, after: function () { pose(ph, 1); refresh(); } };
      });
      raz();
      anim.runSteps(steps, raz);
    }
    function rangee(cls, libelle) {
      var d = document.createElement('div'); d.className = 'ineq-presets ' + cls;
      if (libelle) { var sp = document.createElement('span'); sp.textContent = libelle; sp.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem'; d.appendChild(sp); }
      return d;
    }
    function pastille(rangeeEl, registre, cle, libelle, onclick) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset'; bt.textContent = libelle; bt.onclick = onclick;
      rangeeEl.appendChild(bt); registre[cle] = bt;
    }
    var rowVolets = rangee('rmv-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rowRefs = rangee('rmv-refs', 'Vu depuis :');
    REFS.forEach(function (r) { pastille(rowRefs, chips.refs, r.cle, r.chip, function () { ref = r; lancer(); }); });
    rowVues = rangee('rmv-vues', 'Référentiel :');
    VUES.forEach(function (v) { pastille(rowVues, chips.vues, v.cle, v.chip, function () { vue = v; lancer(); }); });
    [rowVolets, rowRefs, rowVues].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
