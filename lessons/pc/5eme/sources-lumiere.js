/*
 * Les sources de lumière (5ème, physique-chimie).
 *
 * Une scène dans le noir : une SOURCE PRIMAIRE (Soleil, ampoule, bougie), un
 * OBJET DIFFUSANT (planète, Lune, vase, table) et un ŒIL.
 *
 *   1. La source émet sa propre lumière dans toutes les directions : des
 *      cercles s'élargissent autour d'elle. Sur ce front, deux rayons se
 *      tracent en même temps : l'un vers l'œil, l'autre vers l'objet.
 *   2. Le premier rayon entre dans l'œil : on voit la source.
 *   3. Le second atteint l'objet. Éclairé, l'objet renvoie cette lumière dans
 *      toutes les directions : de nouveaux cercles partent de lui, et un
 *      troisième rayon se trace de l'objet vers l'œil.
 *   4. Ce rayon entre dans l'œil : on voit l'objet.
 *
 * Source éteinte, tout disparaît : l'objet diffusant ne produit rien.
 *
 * La figure est mise en page en pixels (640 × 480). Tout découle de l'ÉTAT
 * (la scène, la source allumée ou non, l'horloge) que refresh() traduit en
 * attributs AVANT board.update().
 */
MathsView.register({
  id: 'sources-lumiere',
  title: 'Les sources de lumière',
  level: '5eme',
  matiere: 'pc',
  exercices: ['pc-sources-lumiere'],
  category: 'signaux',
  subcategory: 'La lumière',
  theme: 'Source primaire, objet diffusant et œil : la lumière se propage en cercles, les rayons se tracent jusqu\'à l\'œil',
  description:
    'Pour <strong>voir</strong> un objet, il faut que de la lumière venue de lui <strong>entre dans l\'œil</strong>.' +
    '<br><strong>Regarde.</strong> La <strong>source primaire</strong> produit sa lumière et l\'émet dans toutes les directions : ' +
    'les cercles s\'élargissent, et deux <strong>rayons</strong> se tracent — l\'un vers l\'œil, l\'autre vers l\'objet.' +
    '<br><strong>Puis.</strong> L\'objet éclairé renvoie la lumière autour de lui : c\'est un <strong>objet diffusant</strong>. ' +
    'Un nouveau rayon part de l\'objet vers l\'œil. Éteins la source pour voir ce qu\'il reste.',
  notes:
    '<ul>' +
    '<li><strong>Une source primaire</strong> produit la lumière qu\'elle émet : le Soleil et les étoiles, une flamme, une lampe ' +
    'allumée, un écran, un éclair, la lave, un ver luisant.</li>' +
    '<li><strong>Un objet diffusant</strong> ne produit pas de lumière. Quand il est éclairé, il <strong>renvoie dans toutes les ' +
    'directions</strong> une partie de la lumière qu\'il reçoit : la Lune, les planètes, un mur, une feuille, une table, toi-même.</li>' +
    '<li><strong>On voit un objet</strong> quand de la lumière venue de lui entre dans l\'œil. On voit une source primaire ' +
    'par sa propre lumière ; on voit un objet diffusant par la lumière qu\'il renvoie.</li>' +
    '<li><strong>Dans le noir complet</strong>, on ne voit aucun objet diffusant : sans source primaire, il n\'a aucune lumière à renvoyer.</li>' +
    '<li><strong>La Lune et les planètes</strong> brillent dans le ciel, mais ce ne sont pas des sources primaires : elles diffusent la lumière du Soleil.</li>' +
    '<li><strong>Un rayon de lumière</strong> se dessine par un trait droit avec une flèche, dans le sens où la lumière se propage : ' +
    'de la source vers l\'objet, de l\'objet vers l\'œil. <strong>Jamais de l\'œil vers l\'objet</strong> : l\'œil reçoit la lumière, il n\'en envoie pas.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Les sources de lumière',
    figures: [{
      legende: 'La lumière va de la source à l\'œil, et de la source à l\'objet puis à l\'œil.',
      boundingbox: [0, 210, 320, 0],
      keepaspectratio: false,
      largeur: 66, hauteur: 44,
      dessine: function (board) {
        var S = [50, 150], O = [270, 150], E = [160, 45], ENCRE = '#1e293b';
        function cercle(c, r) { var x = [], y = []; for (var i = 0; i <= 40; i++) { x.push(c[0] + r * Math.cos(i * Math.PI / 20)); y.push(c[1] + r * Math.sin(i * Math.PI / 20)); } return [x, y]; }
        function trace(d, attrs) { var o = { strokeColor: ENCRE, strokeWidth: 1.5, fixed: true, highlight: false }; for (var k in attrs) o[k] = attrs[k]; return board.create('curve', d, o); }
        function rayon(a, b, coul, ra, rb) {
          var dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l;
          var p = [a[0] + ux * ra, a[1] + uy * ra], q = [b[0] - ux * rb, b[1] - uy * rb], m = [(p[0] + q[0]) / 2 + ux * 6, (p[1] + q[1]) / 2 + uy * 6];
          trace([[p[0], q[0]], [p[1], q[1]]], { strokeColor: coul, strokeWidth: 2 });
          trace([[m[0], m[0] - 12 * ux + 5 * uy, m[0] - 12 * ux - 5 * uy, m[0]], [m[1], m[1] - 12 * uy - 5 * ux, m[1] - 12 * uy + 5 * ux, m[1]]], { strokeColor: coul, fillColor: coul, fillOpacity: 1, strokeWidth: 1 });
        }
        rayon(S, E, '#d97706', 20, 20); rayon(S, O, '#d97706', 20, 20); rayon(O, E, '#2563eb', 20, 20);
        trace(cercle(S, 17), { fillColor: '#fde047', fillOpacity: 1, strokeColor: '#d97706' });
        for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; trace([[S[0] + 21 * Math.cos(a), S[0] + 27 * Math.cos(a)], [S[1] + 21 * Math.sin(a), S[1] + 27 * Math.sin(a)]], { strokeColor: '#d97706' }); }
        trace(cercle(O, 17), { fillColor: '#bae6fd', fillOpacity: 1, strokeColor: '#2563eb' });
        var ex = [], ey = [], j;
        for (j = -10; j <= 10; j++) { ex.push(E[0] + 1.8 * j); ey.push(E[1] + 9 * (1 - j * j / 100)); }
        for (j = 10; j >= -10; j--) { ex.push(E[0] + 1.8 * j); ey.push(E[1] - 9 * (1 - j * j / 100)); }
        trace([ex, ey], { fillColor: '#fff', fillOpacity: 1 });
        trace(cercle(E, 5), { fillColor: ENCRE, fillOpacity: 1 });
        function t(x, y, txt, opts) {
          var o = { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: '#475569', fixed: true, highlight: false };
          for (var k in (opts || {})) o[k] = opts[k];
          board.create('text', [x, y, txt], o);
        }
        t(S[0] + 4, 196, 'source primaire', { color: '#b45309' }); t(S[0] + 4, 184, '(Soleil)');
        t(O[0] - 6, 196, 'objet diffusant', { color: '#1d4ed8' }); t(O[0] - 6, 184, '(planète)');
        t(E[0], 22, 'œil');
        t(160, 160, 'lumière émise', { color: '#b45309' });
        t(86, 88, 'lumière émise', { color: '#b45309', anchorX: 'right' });
        t(234, 88, 'lumière diffusée', { color: '#1d4ed8', anchorX: 'left' });
      }
    }],
    points: [
      'Une <b>source primaire</b> produit la lumière qu\'elle émet : Soleil, étoiles, flamme, lampe allumée, écran.',
      'Un <b>objet diffusant</b> ne produit pas de lumière : éclairé, il en renvoie une partie dans toutes les directions. Lune, planètes, mur, table…',
      'On <b>voit</b> un objet quand de la lumière venue de lui <b>entre dans l\'œil</b>.',
      'Sans source primaire (dans le noir), un objet diffusant est invisible.',
      'Un <b>rayon</b> : un trait droit fléché, dans le sens de la lumière — source → objet → œil.'
    ],
    exemples: [
      'La Lune brille la nuit, mais elle ne fait que diffuser la lumière du Soleil.',
      'Jamais de flèche de l\'œil vers l\'objet : l\'œil reçoit la lumière.'
    ]
  },

  setup: function (board, mv) {
    var S = [120, 340], O = [520, 340], E = [320, 112];
    var V = 110;                                   // la vitesse du front sur la figure, en pixels par seconde
    var CLAIR = '#f8fafc', JAUNE = '#fbbf24';
    function dist(a, b) { return Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1])); }
    var L_SE = dist(S, E), L_SO = dist(S, O), L_OE = dist(O, E);
    var T_E = L_SE / V, T_O = L_SO / V, T_OE = T_O + L_OE / V;   // la lumière arrive à l'œil, à l'objet, puis de l'objet à l'œil

    /* ================================================================== */
    /* Les scènes                                                          */
    /* ================================================================== */
    var SCENES = [
      { cle: 'soleil-planete', puce: 'Soleil et planète', source: { cle: 'soleil', nom: 'le Soleil' }, objet: { cle: 'planete', nom: 'la planète', e: 'e', pron: 'elle', teinte: '#7dd3fc' },
        remarque: 'Une planète brille dans le ciel comme une étoile, mais elle ne produit aucune lumière : elle diffuse celle du Soleil.' },
      { cle: 'soleil-lune', puce: 'Soleil et Lune', source: { cle: 'soleil', nom: 'le Soleil' }, objet: { cle: 'lune', nom: 'la Lune', e: 'e', pron: 'elle', teinte: '#e5e7eb' },
        remarque: 'La Lune n\'est pas une source primaire : le « clair de lune » est de la lumière du Soleil, diffusée par la Lune.' },
      { cle: 'ampoule-vase', puce: 'Ampoule et vase', source: { cle: 'ampoule', nom: 'l\'ampoule' }, objet: { cle: 'vase', nom: 'le vase', e: '', pron: 'il', teinte: '#fca5a5' },
        remarque: 'Une ampoule n\'est une source primaire que lorsqu\'elle est allumée. Éteinte, on ne la voit que si autre chose l\'éclaire.' },
      { cle: 'bougie-table', puce: 'Bougie et table', source: { cle: 'bougie', nom: 'la bougie' }, objet: { cle: 'table', nom: 'la table', e: 'e', pron: 'elle', teinte: '#e0b074' },
        remarque: 'C\'est la flamme de la bougie qui produit la lumière. La table, les murs, les visages autour la diffusent.' }
    ];
    function sceneDe(cle) { return SCENES.filter(function (s) { return s.cle === cle; })[0]; }
    function maj(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

    /* ================================================================== */
    /* L'état                                                              */
    /* ================================================================== */
    var etat = { scene: 'soleil-planete', allumee: true };
    var temps = 0;
    // 0 : source éteinte ; 1 : la lumière part ; 2 : elle est entrée dans l'œil ; 3 : l'objet est éclairé ; 4 : sa lumière est entrée dans l'œil
    function etape() { return !etat.allumee ? 0 : temps >= T_OE ? 4 : temps >= T_O ? 3 : temps >= T_E ? 2 : 1; }
    function bilan() {
      var sc = sceneDe(etat.scene), n = etape();
      if (n === 0) return 'Source éteinte : aucune lumière n\'entre dans l\'œil, on ne voit rien.';
      if (n === 1) return maj(sc.source.nom) + ' émet sa propre lumière, dans toutes les directions.';
      if (n === 2) return 'La lumière émise par ' + sc.source.nom + ' entre dans l\'œil : on voit ' + sc.source.nom + '.';
      if (n === 3) return maj(sc.objet.nom) + ' est éclairé' + sc.objet.e + ' : ' + sc.objet.pron + ' renvoie la lumière dans toutes les directions.';
      return 'La lumière diffusée par ' + sc.objet.nom + ' entre dans l\'œil : on voit ' + sc.objet.nom + '.';
    }

    /* ================================================================== */
    /* La figure                                                           */
    /* ================================================================== */
    function attr(o, key, val) {
      if (!o._mv) o._mv = {};
      if (o._mv[key] !== val) { o._mv[key] = val; var t = {}; t[key] = val; o.setAttribute(t); }
    }
    function show(o, v) { attr(o, 'visible', !!v); }
    function texte(x, y, contenu, couleur, taille, opts) {
      var o = { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 12, color: couleur || CLAIR,
                cssStyle: 'font-weight:700;white-space:nowrap;pointer-events:none', fixed: true, highlight: false, transitionDuration: 0, layer: 9 };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('text', [x, y, contenu], o);
    }
    // une forme dont les sommets sont recalculés à chaque mise à jour ; rien à dessiner : un seul NaN
    function forme(sommets, attrs) {
      var o = { strokeColor: '#334155', strokeWidth: 1.5, fillColor: '#fff', fillOpacity: 1, fixed: true, highlight: false, transitionDuration: 0, layer: 5 };
      for (var k in attrs) o[k] = attrs[k];
      var cv = board.create('curve', [[0], [0]], o);
      cv.updateDataArray = function () {
        var p = sommets() || [];
        this.dataX = p.length ? p.map(function (q) { return q[0]; }) : [NaN];
        this.dataY = p.length ? p.map(function (q) { return q[1]; }) : [NaN];
      };
      return cv;
    }
    function rect(x1, y1, x2, y2) { return [[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]]; }
    function cercle(c, r, n) { var p = []; n = n || 48; for (var i = 0; i <= n; i++) p.push([c[0] + r * Math.cos(2 * Math.PI * i / n), c[1] + r * Math.sin(2 * Math.PI * i / n)]); return p; }
    function decale(c, pts) { return pts.map(function (q) { return [c[0] + q[0], c[1] + q[1]]; }); }

    // --- La nuit ------------------------------------------------------------
    board.create('curve', [[0, 640, 640, 0, 0], [0, 0, 480, 480, 0]], { strokeWidth: 0, fillColor: '#0f172a', fillOpacity: 1, fixed: true, highlight: false, layer: 0 });

    // --- Les cercles de lumière ------------------------------------------------
    // Un cercle part toutes les ECART unités de distance ; arrivé à `portee`, il s'efface et repart du centre.
    var ECART = 80;
    function ondes(centre, nombre, role, depart, force) {
      var portee = nombre * ECART, liste = [];
      for (var k = 0; k < nombre; k++) (function (i) {
        var o = { r: 0 };
        o.cv = forme(function () { return o.r > 0 ? cercle(centre, o.r, 72) : null; }, { fillOpacity: 0, strokeWidth: 2, strokeColor: JAUNE, layer: 2 });
        o.cv.mvRole = role;
        o.regle = function () {
          var d = etat.allumee ? V * (temps - depart()) - i * ECART : 0;
          o.r = d > 0 ? d % portee : 0;
          if (o.r > 0) attr(o.cv, 'strokeOpacity', Math.max(0.05, Math.round(force * (1 - o.r / portee) * 20) / 20));
        };
        liste.push(o);
      })(k);
      return liste;
    }
    var ONDES1 = ondes(S, 8, 'onde-source', function () { return 0; }, 0.7);
    var ONDES2 = ondes(O, 6, 'onde-objet', function () { return T_O; }, 0.6);

    // --- Les rayons : un trait qui suit le front, puis sa flèche -----------------
    function rayon(a, b, role, depart, etiquette, xe, ye, ancre) {
      var l = dist(a, b), ux = (b[0] - a[0]) / l, uy = (b[1] - a[1]) / l, r = { long: 0, l: l };
      r.trait = forme(function () { return r.long > 0 ? [a, [a[0] + ux * r.long, a[1] + uy * r.long]] : null; }, { fillOpacity: 0, strokeWidth: 3, strokeColor: JAUNE, lineCap: 'round', layer: 3 });
      r.trait.mvRole = role;
      r.fleche = forme(function () {
        if (r.long < l / 2 + 10) return null;
        var m = [a[0] + ux * (l / 2 + 10), a[1] + uy * (l / 2 + 10)];
        return [m, [m[0] - 18 * ux + 7 * uy, m[1] - 18 * uy - 7 * ux], [m[0] - 18 * ux - 7 * uy, m[1] - 18 * uy + 7 * ux], m];
      }, { fillColor: JAUNE, strokeColor: JAUNE, strokeWidth: 1, layer: 3 });
      r.fleche.mvRole = role + '-fleche';
      r.nom = texte(xe, ye, etiquette, JAUNE, 11, { anchorX: ancre, cssStyle: 'font-weight:400;font-style:italic;white-space:nowrap;pointer-events:none' });
      r.regle = function (couleur) {
        r.long = etat.allumee ? Math.max(0, Math.min(l, V * (temps - depart()))) : 0;
        attr(r.trait, 'strokeColor', couleur); attr(r.fleche, 'strokeColor', couleur); attr(r.fleche, 'fillColor', couleur); attr(r.nom, 'color', couleur);
        show(r.nom, r.long >= l);
      };
      return r;
    }
    var R_DIRECT = rayon(S, E, 'rayon-direct', function () { return 0; }, 'lumière émise', 194, 226, 'right');
    var R_ECLAIRE = rayon(S, O, 'rayon-eclaire', function () { return 0; }, 'lumière émise', 320, 356, 'middle');
    var R_DIFFUSE = rayon(O, E, 'rayon-diffuse', function () { return T_O; }, 'lumière diffusée', 446, 226, 'left');

    // --- Les sources et les objets : des pièces, visibles dans leur scène --------
    // allume / eteint : les couleurs [fond, bord] ; `flamme` : la pièce disparaît quand la source est éteinte
    var PIECES = [];
    function piece(quoi, cle, sommets, allume, eteint, opts) {
      var p = { quoi: quoi, cle: cle, allume: allume, eteint: eteint || allume, opts: opts || {} };
      p.cv = forme(function () {
        var sc = sceneDe(etat.scene);
        if (sc[quoi].cle !== cle) return null;
        if (p.opts.flamme && !etat.allumee) return null;
        return sommets;
      }, { layer: p.opts.layer || 5, strokeWidth: p.opts.trait != null ? p.opts.trait : 1.5, fillOpacity: p.opts.opacite != null ? p.opts.opacite : 1, lineCap: 'round' });
      p.cv.mvRole = quoi + '-piece';
      PIECES.push(p);
      return p;
    }
    var NOIR = ['#1e293b', '#334155'];
    // le Soleil
    piece('source', 'soleil', cercle(S, 44), ['#fde047', '#fde047'], null, { flamme: true, opacite: 0.22, trait: 0, layer: 4 });
    piece('source', 'soleil', cercle(S, 30), ['#fde047', '#f59e0b'], ['#3f3f46', '#52525b']);
    // l'ampoule : le culot en bas, le verre, un filament
    piece('source', 'ampoule', cercle(S, 38), ['#fef08a', '#fef08a'], null, { flamme: true, opacite: 0.22, trait: 0, layer: 4 });
    piece('source', 'ampoule', rect(S[0] - 10, S[1] - 40, S[0] + 10, S[1] - 18), ['#94a3b8', '#64748b'], ['#64748b', '#475569']);
    piece('source', 'ampoule', cercle(S, 23), ['#fef9c3', '#facc15'], ['#475569', '#94a3b8']);
    piece('source', 'ampoule', decale(S, [[-5, -18], [-7, -2], [-3, 5], [0, -2], [3, 5], [7, -2], [5, -18]]), ['#fef9c3', '#f59e0b'], ['#475569', '#94a3b8'], { opacite: 0, trait: 2, layer: 6 });
    // la bougie : la cire, la mèche, la flamme
    piece('source', 'bougie', cercle(S, 36), ['#fdba74', '#fdba74'], null, { flamme: true, opacite: 0.22, trait: 0, layer: 4 });
    piece('source', 'bougie', rect(S[0] - 10, S[1] - 58, S[0] + 10, S[1] - 14), ['#fef3c7', '#d6d3d1'], ['#78716c', '#57534e']);
    piece('source', 'bougie', [[S[0], S[1] - 14], [S[0], S[1] - 6]], ['#1c1917', '#44403c'], ['#a8a29e', '#a8a29e'], { opacite: 0, trait: 2 });
    piece('source', 'bougie', decale(S, [[0, 22], [-6, 9], [-10, -1], [-8, -9], [0, -13], [8, -9], [10, -1], [6, 9], [0, 22]]), ['#fb923c', '#f97316'], null, { flamme: true, layer: 6 });
    piece('source', 'bougie', decale(S, [[0, 10], [-3, 3], [-5, -3], [-4, -8], [0, -10], [4, -8], [5, -3], [3, 3], [0, 10]]), ['#fde047', '#fde047'], null, { flamme: true, trait: 0, layer: 7 });
    // la planète : un disque bleu, deux continents
    piece('objet', 'planete', cercle(O, 30), ['#38bdf8', '#0ea5e9'], NOIR);
    piece('objet', 'planete', decale(O, [[-18, 6], [-10, 16], [0, 12], [-2, 2], [-10, -4], [-18, 6]]), ['#4ade80', '#16a34a'], NOIR, { layer: 6 });
    piece('objet', 'planete', decale(O, [[6, -6], [16, -2], [18, -12], [10, -20], [4, -14], [6, -6]]), ['#4ade80', '#16a34a'], NOIR, { layer: 6 });
    // la Lune : un disque gris, trois cratères
    piece('objet', 'lune', cercle(O, 29), ['#e5e7eb', '#9ca3af'], NOIR);
    piece('objet', 'lune', cercle([O[0] - 9, O[1] + 8], 7, 24), ['#cbd5e1', '#9ca3af'], NOIR, { layer: 6 });
    piece('objet', 'lune', cercle([O[0] + 10, O[1] - 4], 5, 24), ['#cbd5e1', '#9ca3af'], NOIR, { layer: 6 });
    piece('objet', 'lune', cercle([O[0] - 2, O[1] - 15], 4, 24), ['#cbd5e1', '#9ca3af'], NOIR, { layer: 6 });
    // le vase
    piece('objet', 'vase', decale(O, [[-10, 36], [-8, 28], [-16, 16], [-22, 0], [-20, -16], [-12, -30], [12, -30], [20, -16], [22, 0], [16, 16], [8, 28], [10, 36], [-10, 36]]), ['#f87171', '#b91c1c'], NOIR);
    piece('objet', 'vase', decale(O, [[-22, 0], [22, 0]]), ['#b91c1c', '#b91c1c'], NOIR, { opacite: 0, trait: 2, layer: 6 });
    // la table : un plateau, deux pieds
    piece('objet', 'table', rect(O[0] - 40, O[1] - 46, O[0] - 31, O[1] - 2), ['#b98652', '#92613a'], NOIR);
    piece('objet', 'table', rect(O[0] + 31, O[1] - 46, O[0] + 40, O[1] - 2), ['#b98652', '#92613a'], NOIR);
    piece('objet', 'table', rect(O[0] - 48, O[1] - 4, O[0] + 48, O[1] + 8), ['#d6a36a', '#92613a'], NOIR, { layer: 6 });

    // --- L'œil ------------------------------------------------------------------
    var amande = [], j;
    for (j = -12; j <= 12; j++) amande.push([E[0] + 2.6 * j, E[1] + 15 * (1 - j * j / 144)]);
    for (j = 12; j >= -12; j--) amande.push([E[0] + 2.6 * j, E[1] - 15 * (1 - j * j / 144)]);
    forme(function () { return amande; }, { fillColor: '#fff', strokeColor: '#cbd5e1', layer: 6 });
    forme(function () { return cercle(E, 10, 32); }, { fillColor: '#3b82f6', strokeColor: '#1d4ed8', layer: 7 });
    forme(function () { return cercle(E, 4.5, 24); }, { fillColor: '#020617', strokeWidth: 0, layer: 8 });
    texte(E[0], E[1] - 30, 'œil', '#94a3b8', 11.5, { cssStyle: 'font-weight:400;white-space:nowrap;pointer-events:none' });
    var voitSource = texte(E[0] - 44, E[1] - 4, function () { return 'voit ' + sceneDe(etat.scene).source.nom; }, JAUNE, 12, { anchorX: 'right' });
    var voitObjet = texte(E[0] + 44, E[1] - 4, function () { return 'voit ' + sceneDe(etat.scene).objet.nom; }, CLAIR, 12, { anchorX: 'left' });
    voitSource.mvRole = 'voit-source'; voitObjet.mvRole = 'voit-objet';

    // --- Les noms ---------------------------------------------------------------
    texte(S[0], 262, function () { return sceneDe(etat.scene).source.nom; }, CLAIR, 13);
    var typeSource = texte(S[0], 244, function () { return etat.allumee ? 'source primaire' : 'source éteinte'; }, JAUNE, 12);
    texte(O[0], 262, function () { return sceneDe(etat.scene).objet.nom; }, CLAIR, 13);
    var typeObjet = texte(O[0], 244, 'objet diffusant', CLAIR, 12);
    typeSource.mvRole = 'type-source'; typeObjet.mvRole = 'type-objet';
    var labBilan = texte(320, 456, bilan, CLAIR, 13.5);
    labBilan.mvRole = 'bilan';

    var derniere = -1;
    function refresh() {
      var sc = sceneDe(etat.scene), n = etape(), eclaire = n >= 3, teinte = sc.objet.teinte;
      ONDES1.forEach(function (o) { o.regle(); attr(o.cv, 'strokeColor', JAUNE); });
      ONDES2.forEach(function (o) { o.regle(); attr(o.cv, 'strokeColor', teinte); });
      R_DIRECT.regle(JAUNE); R_ECLAIRE.regle(JAUNE); R_DIFFUSE.regle(teinte);
      PIECES.forEach(function (p) {
        var c = (p.quoi === 'source' ? etat.allumee : eclaire) ? p.allume : p.eteint;
        attr(p.cv, 'fillColor', c[0]); attr(p.cv, 'strokeColor', c[1]);
      });
      show(voitSource, n >= 2); show(voitObjet, n >= 4);
      attr(voitObjet, 'color', teinte); attr(typeObjet, 'color', eclaire ? teinte : '#64748b');
      attr(typeSource, 'color', etat.allumee ? JAUNE : '#64748b');
      if (n !== derniere) { derniere = n; ecrirePanneau(); }
      board.update();
    }

    /* ================================================================== */
    /* Les gestes                                                          */
    /* ================================================================== */
    function relancer() { temps = 0; derniere = -1; refresh(); }
    function choisir(cle) { etat.scene = cle; etat.allumee = true; relancer(); }
    function basculer() { etat.allumee = !etat.allumee; relancer(); }
    function tic() { if (!etat.allumee) return; temps += 0.04; refresh(); }
    if (typeof setInterval === 'function') {
      var horloge = setInterval(function () { try { tic(); } catch (err) { clearInterval(horloge); } }, 40);
      mv.onCleanup(function () { clearInterval(horloge); });
    }

    /* ================================================================== */
    /* Les scènes à choisir, et le panneau                                  */
    /* ================================================================== */
    var rangee = document.createElement('div');
    rangee.className = 'ineq-presets lumiere-scenes';
    var intitule = document.createElement('span');
    intitule.textContent = 'Scène :';
    intitule.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem';
    rangee.appendChild(intitule);
    var PUCES = SCENES.map(function (sc) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset lumiere-scene'; bt.textContent = sc.puce; bt.onclick = function () { choisir(sc.cle); };
      bt.setAttribute('data-scene', sc.cle);
      rangee.appendChild(bt);
      return { cle: sc.cle, bt: bt };
    });

    var panel = document.createElement('div');
    panel.className = 'props-panel lumiere-panel';
    function b(s) { return '<strong>' + s + '</strong>'; }
    function ecrirePanneau() {
      PUCES.forEach(function (p) { p.bt.className = 'ineq-preset lumiere-scene' + (p.cle === etat.scene ? ' active' : ''); });
      var sc = sceneDe(etat.scene), n = etape(), s = sc.source.nom, o = sc.objet.nom;
      var lignes = [
        maj(s) + ' produit sa propre lumière et l\'émet dans toutes les directions : c\'est une ' + b('source primaire') + '.',
        'Un rayon arrive dans l\'œil : ' + b('on voit ' + s) + '.',
        'Un autre rayon atteint ' + o + '. Éclairé' + sc.objet.e + ', ' + sc.objet.pron + ' renvoie cette lumière dans toutes les directions : c\'est un ' + b('objet diffusant') + '.',
        'Un rayon diffusé arrive dans l\'œil : ' + b('on voit ' + o) + '.'
      ];
      var h = '<div class="props-label">Le trajet de la lumière</div>';
      if (n === 0) h += '<p class="lumiere-noir" style="margin:.3rem 0">' + b('Source éteinte.') + ' ' + maj(o) + ' ne produit aucune lumière : sans source primaire, ' + sc.objet.pron +
                        ' n\'a rien à renvoyer. Plus rien n\'entre dans l\'œil : on ne voit ni ' + s + ', ni ' + o + '.</p>';
      else h += '<ol class="lumiere-etapes" style="margin:.3rem 0 .4rem;padding-left:1.4rem">' + lignes.map(function (x, i) {
        var fait = i < n;
        return '<li data-fait="' + (fait ? 1 : 0) + '" style="margin:.15rem 0;color:' + (fait ? 'inherit' : '#94a3b8') + '">' + x + '</li>';
      }).join('') + '</ol>';
      h += '<div class="props-label">À retenir</div><ul class="props-list">' +
           '<li>' + sc.remarque + '</li>' +
           '<li>Les rayons vont toujours ' + b('vers l\'œil') + ', jamais de l\'œil vers l\'objet : l\'œil reçoit la lumière, il n\'en envoie pas.</li>' +
           '<li>La lumière va si vite que tout paraît instantané ; ici elle est ralentie pour qu\'on puisse la suivre.</li></ul>';
      panel.innerHTML = h;
    }

    // pour les contrôles : faire avancer l'horloge, lire l'état
    board.mvLumiere = { tic: tic, scenes: SCENES, etat: function () { return etat; }, temps: function () { return temps; }, etape: etape,
                        points: { S: S, O: O, E: E }, vitesse: V, instants: { oeil: T_E, objet: T_O, objetOeil: T_OE } };

    mv.extras.appendChild(rangee);
    mv.addControls([
      { type: 'button', id: 'relancer', label: 'Relancer la lumière', onClick: function () { etat.allumee = true; relancer(); } },
      { type: 'button', id: 'source', label: 'Éteindre / allumer la source', onClick: basculer }
    ]);
    mv.extras.appendChild(panel);
    refresh();
  }
});
