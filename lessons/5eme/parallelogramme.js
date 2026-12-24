/*
 * Le parallélogramme : ses propriétés et son aire (5ème).
 *
 * UNE SEULE FIGURE, DEUX VOLETS. On déplace trois sommets, A, B et C ; le
 * quatrième, D, se place tout seul : c'est le symétrique de B par rapport au
 * milieu O de [AC]. Autrement dit la figure est TOUJOURS un parallélogramme —
 * on ne peut pas la casser, et c'est voulu : ce qui reste vrai quand tout
 * bouge, ce sont justement ses propriétés.
 *
 *   Volet 1 — les propriétés. Les trois premières étapes sont le rappel de la
 *   leçon « Les quadrilatères » de 6ème : côtés opposés parallèles (c'est la
 *   définition), côtés opposés de même longueur, diagonales qui se coupent en
 *   leur milieu. La quatrième est ce que la 5ème ajoute : O est un CENTRE DE
 *   SYMÉTRIE. Un demi-tour autour de O pose le triangle ABC sur le triangle
 *   CDA, et c'est lui qui explique les trois propriétés d'un coup. La
 *   cinquième regarde les parallélogrammes particuliers : rectangle, losange,
 *   carré, reconnus à leurs diagonales.
 *
 *   Volet 2 — l'aire. On choisit [AB] pour base, on trace la hauteur, on
 *   découpe le triangle qui dépasse d'un côté et on le fait glisser de l'autre
 *   côté : le parallélogramme est devenu un rectangle de même base et de même
 *   hauteur, sans rien ajouter ni enlever. D'où aire = base × hauteur. Une
 *   dernière étape coupe le parallélogramme par une diagonale : deux triangles
 *   superposables, donc l'aire du triangle vaut (base × hauteur) ÷ 2.
 *
 * LE DÉCOUPAGE NE MARCHE PAS TOUJOURS D'UN SEUL COUP DE CISEAUX, et la leçon
 * le dit au lieu de dessiner une image fausse. Soit t la position du pied de
 * la hauteur issue de D sur la droite (AB), comptée en « longueurs de base »
 * à partir de A :
 *
 *     0 < t ⩽ 1   le pied H est sur [AB] : on découpe le triangle AHD ;
 *    -1 ⩽ t < 0   c'est le pied de la hauteur issue de C qui est sur [AB] :
 *                 on découpe le triangle de l'autre côté ;
 *     t = 0       c'est déjà un rectangle, il n'y a rien à découper ;
 *     |t| > 1     le parallélogramme est trop penché : aucune des deux
 *                 hauteurs ne tombe sur la base. La formule reste vraie, la
 *                 hauteur est tracée sur le prolongement de la base, mais on
 *                 ne montre pas de découpage.
 *
 * LES NOMBRES. Les sommets s'accrochent à un quadrillage de 0,5 : avec une
 * base horizontale, base et hauteur tombent juste et le produit s'écrit avec
 * « = ». Dès qu'une des deux longueurs est arrondie, la ligne passe à « ≈ »
 * et donne l'aire calculée sur les vraies longueurs, pas sur leurs arrondis.
 * Près d'un angle droit ou de deux côtés égaux, le sommet est aimanté : on
 * obtient alors un VRAI rectangle, un vrai losange, et pas un « presque ».
 */
MathsView.register({
  id: 'parallelogramme',
  title: 'Le parallélogramme : propriétés et aire',
  level: '5eme',
  category: 'geometrie',
  subcategory: 'Figures planes',
  theme: 'Géométrie — le parallélogramme',
  exercices: ['parallelogramme'],
  description:
    'Tu connais le <strong>parallélogramme</strong> depuis la 6ème : ses côtés opposés sont ' +
    'parallèles. Ici tu déplaces trois sommets, <strong>A, B et C</strong>, et le quatrième se ' +
    'place tout seul : la figure reste toujours un parallélogramme.' +
    '<br><strong>① Les propriétés</strong> : clique sur <strong>Suivante</strong> pour revoir ce ' +
    'que disent les côtés et les diagonales, puis découvrir le <strong>centre de symétrie</strong>. ' +
    'Les boutons Rectangle, Losange, Carré montrent les parallélogrammes particuliers.' +
    '<br><strong>② L\'aire</strong> : on découpe un triangle, on le fait glisser, et le ' +
    'parallélogramme devient un rectangle. D\'où la formule ' +
    '<strong>aire = base × hauteur</strong>.',
  notes:
    '<p><strong>Ce que tu savais déjà (6ème).</strong></p>' +
    '<ul>' +
    '<li><strong>Définition</strong> : un parallélogramme est un quadrilatère dont les côtés ' +
    'opposés sont parallèles deux à deux.</li>' +
    '<li>Ses côtés opposés ont la <strong>même longueur</strong>.</li>' +
    '<li>Ses diagonales se coupent en leur <strong>milieu</strong>.</li>' +
    '</ul>' +
    '<p><strong>Ce que la 5ème ajoute.</strong> Le point \\( O \\) où se coupent les diagonales ' +
    'est le <strong>centre de symétrie</strong> du parallélogramme : un demi-tour autour de ' +
    '\\( O \\) envoie \\( A \\) sur \\( C \\) et \\( B \\) sur \\( D \\). Un demi-tour transforme ' +
    'une droite en une droite parallèle et conserve les longueurs : voilà pourquoi les côtés ' +
    'opposés sont parallèles et de même longueur.</p>' +
    '<p><strong>Pour reconnaître un parallélogramme</strong>, une seule de ces propriétés ' +
    'suffit : si un quadrilatère a ses diagonales qui se coupent en leur milieu, <em>alors</em> ' +
    'c\'est un parallélogramme. De même s\'il a ses côtés opposés de même longueur.</p>' +
    '<p><strong>Les parallélogrammes particuliers</strong> se reconnaissent à leurs diagonales : ' +
    'de même longueur, c\'est un <strong>rectangle</strong> ; perpendiculaires, c\'est un ' +
    '<strong>losange</strong> ; les deux à la fois, c\'est un <strong>carré</strong>.</p>' +
    '<p><strong>L\'aire.</strong> \\( \\mathcal{A} = b \\times h \\), où \\( b \\) est un côté ' +
    'choisi comme base et \\( h \\) la hauteur associée : la distance entre ce côté et le côté ' +
    'opposé. Attention, la hauteur est <em>perpendiculaire</em> à la base : ce n\'est pas ' +
    'l\'autre côté, sauf dans un rectangle. Une diagonale coupe le parallélogramme en deux ' +
    'triangles superposables, d\'où l\'aire du triangle : ' +
    '\\( \\dfrac{b \\times h}{2} \\).</p>',
  board: { boundingbox: [-7, 5.25, 7, -5.25], keepaspectratio: true, axis: false },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Le parallélogramme : propriétés et aire',
    figures: [{
      legende: 'O, milieu des diagonales, est le centre de symétrie.',
      boundingbox: [-1.3, 4.1, 8.3, -1.1],
      largeur: 56, hauteur: 30,
      dessine: function (board) {
        var S = { A: [0, 0], B: [5, 0], C: [7, 3], D: [2, 3] };
        board.create('polygon', [S.A, S.B, S.C, S.D], {
          fillColor: '#bfdbfe', fillOpacity: .35, borders: { strokeColor: '#334155', strokeWidth: 2 },
          vertices: { visible: false }, highlight: false, fixed: true
        });
        function trait(p, q, col, w, dash) {
          board.create('segment', [p, q], { strokeColor: col, strokeWidth: w, dash: dash || 0,
            fixed: true, highlight: false });
        }
        trait(S.A, S.C, '#ea580c', 1.4, 2);
        trait(S.B, S.D, '#7c3aed', 1.4, 2);
        board.create('point', [3.5, 1.5], { name: 'O', size: 2, color: '#dc2626', fixed: true,
          highlight: false, showInfobox: false,
          label: { offset: [-3, 11], fontSize: 11, strokeColor: '#dc2626', cssStyle: 'font-weight:700' } });
        function nom(x, y, s) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 12,
            color: '#2563eb', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        }
        nom(-0.45, -0.35, 'A'); nom(5.45, -0.35, 'B'); nom(7.45, 3.35, 'C'); nom(1.55, 3.35, 'D');
        // Le codage : un trait sur [OA] et [OC], deux sur [OB] et [OD].
        function coche(p, q, col, k) {
          var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
          var dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy);
          dx /= n; dy /= n;
          mx += dx * k; my += dy * k;
          trait([mx - dy * .2, my + dx * .2], [mx + dy * .2, my - dx * .2], col, 1.8);
        }
        coche(S.A, [3.5, 1.5], '#ea580c', 0); coche(S.C, [3.5, 1.5], '#ea580c', 0);
        [-.09, .09].forEach(function (k) {
          coche(S.B, [3.5, 1.5], '#7c3aed', k); coche(S.D, [3.5, 1.5], '#7c3aed', k);
        });
      }
    }, {
      legende: 'Aire = base × hauteur. La hauteur est perpendiculaire à la base.',
      boundingbox: [-1.3, 4.1, 8.3, -1.3],
      largeur: 56, hauteur: 31,
      dessine: function (board) {
        board.create('polygon', [[0, 0], [5, 0], [7, 3], [2, 3]], {
          fillColor: '#bfdbfe', fillOpacity: .35, borders: { strokeColor: '#334155', strokeWidth: 2 },
          vertices: { visible: false }, highlight: false, fixed: true
        });
        board.create('segment', [[0, 0], [5, 0]], { strokeColor: '#059669', strokeWidth: 3.5,
          fixed: true, highlight: false });
        board.create('segment', [[2, 3], [2, 0]], { strokeColor: '#dc2626', strokeWidth: 1.8, dash: 2,
          fixed: true, highlight: false });
        board.create('polygon', [[2, 0], [2.35, 0], [2.35, .35], [2, .35]], {
          fillColor: '#dc2626', fillOpacity: .3, borders: { strokeColor: '#dc2626', strokeWidth: 1 },
          vertices: { visible: false }, highlight: false, fixed: true
        });
        function mot(x, y, s, col) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 12,
            color: col, cssStyle: 'font-weight:700', fixed: true, highlight: false });
        }
        mot(2.5, -0.6, 'base b', '#059669');
        mot(2.75, 1.6, 'h', '#dc2626');
      }
    }],
    points: [
      '<b>Définition</b> : un parallélogramme est un quadrilatère dont les côtés opposés sont <b>parallèles</b>.',
      'Ses côtés opposés ont la <b>même longueur</b> : AB = DC et BC = AD.',
      'Ses diagonales se coupent en leur <b>milieu</b> O, qui est son <b>centre de symétrie</b>.',
      'Réciproque : des diagonales qui se coupent en leur milieu, <b>donc</b> un parallélogramme.',
      'Diagonales de même longueur : <b>rectangle</b>. Perpendiculaires : <b>losange</b>. Les deux : <b>carré</b>.',
      '<b>Aire = base × hauteur</b>. Triangle : \\( \\dfrac{b \\times h}{2} \\), la moitié d\'un parallélogramme.'
    ],
    exemples: [
      'Base 6 cm, hauteur 4 cm : aire = 6 × 4 = 24 cm². Le côté penché ne sert pas.',
      'ABCD parallélogramme avec AB = 5 cm et BC = 3 cm : alors DC = 5 cm et AD = 3 cm.',
      'O milieu de [AC] et de [BD] : ABCD est un parallélogramme, sans rien mesurer d\'autre.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Palette : chaque couleur dit quelque chose                           */
    /* ==================================================================== */
    var INK = '#334155';     // le contour
    var SOM = '#2563eb';     // les sommets qu'on déplace
    var SUIT = '#64748b';    // le sommet D, qui suit
    var PAIR1 = '#2563eb';   // les côtés [AB] et [DC]
    var PAIR2 = '#059669';   // les côtés [BC] et [AD]
    var DIAG1 = '#ea580c';   // la diagonale [AC]
    var DIAG2 = '#7c3aed';   // la diagonale [BD]
    var CENTRE = '#dc2626';  // le centre O, les angles droits, la hauteur
    var TOUR = '#f59e0b';    // le triangle qui fait son demi-tour
    var BASE = '#059669';    // la base
    var COUPE = '#7c3aed';   // le triangle découpé
    var GUIDE = '#94a3b8';   // prolongements et ancienne forme

    /* ==================================================================== */
    /* Petite algèbre vectorielle                                            */
    /* ==================================================================== */
    function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
    function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
    function mul(a, k) { return [a[0] * k, a[1] * k]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
    function cross(a, b) { return a[0] * b[1] - a[1] * b[0]; }
    function len(a) { return Math.sqrt(dot(a, a)); }
    function unit(a) { var n = len(a); return n < 1e-9 ? [1, 0] : [a[0] / n, a[1] / n]; }
    function rot90(a) { return [-a[1], a[0]]; }
    function mil(a, b) { return mul(add(a, b), 0.5); }
    function fr(v) { return (Math.round(v * 10) / 10).toString().replace('.', ','); }
    // Jusqu'à deux décimales, pour un produit comme 6,5 × 3,5 = 22,75.
    function fr2(v) { return (Math.round(v * 100) / 100).toString().replace('.', ','); }
    function juste(v) { return Math.abs(v * 10 - Math.round(v * 10)) < 1e-6; }

    /* ==================================================================== */
    /* Moteur d'animation partagé + mode « pas à pas » (voir app.js)         */
    /* ==================================================================== */
    // Un point caché qui suit une fonction : la brique de tout ce qui bouge.
    function cache(f) {
      return board.create('point', [function () { return f()[0]; }, function () { return f()[1]; }],
        { visible: false, fixed: true, name: '', withLabel: false });
    }
    // Un trait qui se trace : de p0 jusqu'à la fraction prog.v du chemin vers p1.
    // (Un segment entre deux points cachés, et pas une courbe : JSXGraph
    // échantillonne une courbe sur des centaines de points à chaque image.)
    function trace(p0, p1, style) {
      var prog = { v: 0 };
      function bout() {
        var a = p0(), b = p1();
        return [a[0] + (b[0] - a[0]) * prog.v, a[1] + (b[1] - a[1]) * prog.v];
      }
      var t = board.create('segment', [cache(p0), cache(bout)],
        Object.assign({ highlight: false, fixed: true }, style));
      return { trait: t, prog: prog };
    }
    // Un segment entre les deux points que rend ptsFn.
    function segment(ptsFn, style) {
      return board.create('segment',
        [cache(function () { return ptsFn()[0]; }), cache(function () { return ptsFn()[1]; })],
        Object.assign({ highlight: false, fixed: true }, style));
    }
    // Un polygone dont les n sommets suivent ptsFn.
    function forme(ptsFn, n, style) {
      var pts = [];
      for (var k = 0; k < n; k++) {
        (function (k) { pts.push(cache(function () { return ptsFn()[k]; })); })(k);
      }
      return board.create('polygon', pts,
        Object.assign({ highlight: false, fixed: true, withLabel: false, vertices: { visible: false } }, style));
    }
    // Afficher / masquer, en mémorisant l'état : setAttribute relance à lui
    // seul une mise à jour du tableau, et l'animation repasse ici à chaque image.
    // Un polygone emmène ses côtés avec lui.
    function show(o, v) {
      v = !!v;
      if (o.__vu === v) return;
      o.__vu = v;
      o.setAttribute({ visible: v });
      if (o.borders) o.borders.forEach(function (b) { b.setAttribute({ visible: v }); });
    }
    /* ==================================================================== */
    /* Les trois sommets libres, et D qui suit                               */
    /* ==================================================================== */
    var FORMES = {
      quelconque: [[-4, -2], [2, -2], [4, 2]],       // base 6, hauteur 4, aire 24
      rectangle:  [[-4, -2], [3, -2], [3, 2]],
      losange:    [[-4, -2], [1, -2], [4, 2]],       // quatre côtés de 5 (3-4-5)
      carre:      [[-2.5, -2.5], [2.5, -2.5], [2.5, 2.5]]
    };
    var NOMS = ['A', 'B', 'C'];
    var S = FORMES.quelconque.map(function (p, i) {
      return board.create('point', p, {
        name: NOMS[i], size: 4, color: SOM, withLabel: false, showInfobox: false
      });
    });
    function P(i) { return [S[i].X(), S[i].Y()]; }          // 0 = A, 1 = B, 2 = C
    // D est le symétrique de B par rapport au milieu O de [AC] : D = A + C − B.
    function O() { return mil(P(0), P(2)); }
    function Dp() { return sub(add(P(0), P(2)), P(1)); }
    function Q(i) { return i === 3 ? Dp() : P(i); }         // les quatre sommets

    var ptD = board.create('point',
      [function () { return Dp()[0]; }, function () { return Dp()[1]; }],
      { name: 'D', size: 4, color: SUIT, fixed: true, withLabel: false, showInfobox: false,
        highlight: false });

    // Les noms des sommets, poussés vers l'extérieur : ils ne recouvrent jamais
    // la figure, où qu'on emmène les points.
    ['A', 'B', 'C', 'D'].forEach(function (nom, i) {
      board.create('text', [
        function () { return add(Q(i), mul(unit(sub(Q(i), O())), 0.6))[0]; },
        function () { return add(Q(i), mul(unit(sub(Q(i), O())), 0.6))[1]; },
        nom
      ], { fontSize: 16, color: i === 3 ? SUIT : SOM, cssStyle: 'font-weight:700',
           anchorX: 'middle', anchorY: 'middle', fixed: true, highlight: false });
    });

    // Aplati : les trois points sont presque alignés, il n'y a plus de figure.
    function aplati() { return Math.abs(cross(sub(P(0), P(1)), sub(P(2), P(1)))) < 0.6; }

    /* ---- Quelle sorte de parallélogramme ? ------------------------------ */
    var TOL = 0.004;
    function angleDroit() {
      var u = sub(P(0), P(1)), v = sub(P(2), P(1));
      return Math.abs(dot(u, v)) / (len(u) * len(v) + 1e-12) < TOL;
    }
    function cotesEgaux() {
      var a = len(sub(P(0), P(1))), b = len(sub(P(2), P(1)));
      return Math.abs(a - b) / Math.max(a, b, 1e-9) < TOL;
    }
    function nature() {
      var d = angleDroit(), e = cotesEgaux();
      return d && e ? 'carre' : d ? 'rectangle' : e ? 'losange' : 'quelconque';
    }

    /* ==================================================================== */
    /* Aimantation : le quadrillage, et les formes remarquables               */
    /* ==================================================================== */
    var PRISE = 0.32;
    // Où poser le sommet i, que la souris tient en p ? Un carré s'il est tout
    // près, sinon l'angle droit ou les côtés égaux le plus proche, sinon le
    // nœud de quadrillage voisin.
    function cible(i, p) {
      var cands = [], carres = [];
      function proche(q) { return len(sub(q, p)) < PRISE; }
      if (i === 1) {
        // B : angle droit ⇔ B sur le cercle de diamètre [AC] ;
        //     côtés égaux ⇔ B sur la médiatrice de [AC].
        var m = O(), d = sub(P(2), P(0)), demi = len(d) / 2, n = rot90(unit(d));
        carres = [add(m, mul(n, demi)), add(m, mul(n, -demi))];
        if (len(sub(p, m)) > 1e-6) cands.push(add(m, mul(unit(sub(p, m)), demi)));
        var surMed = add(m, mul(n, dot(sub(p, m), n)));
        if (len(sub(surMed, m)) > 0.8) cands.push(surMed);
      } else {
        // A ou C : angle droit ⇔ sur la perpendiculaire à l'autre côté en B ;
        //          côtés égaux ⇔ sur le cercle de centre B passant par l'autre.
        var b = P(1), w = sub(P(i === 0 ? 2 : 0), b), L = len(w), nn = rot90(unit(w));
        carres = [add(b, mul(nn, L)), add(b, mul(nn, -L))];
        var surPerp = add(b, mul(nn, dot(sub(p, b), nn)));
        if (len(sub(surPerp, b)) > 0.8) cands.push(surPerp);
        if (len(sub(p, b)) > 1e-6) cands.push(add(b, mul(unit(sub(p, b)), L)));
      }
      var k, meilleur = null;
      for (k = 0; k < carres.length; k++) if (proche(carres[k])) return carres[k];
      for (k = 0; k < cands.length; k++) {
        if (proche(cands[k]) && (!meilleur || len(sub(cands[k], p)) < len(sub(meilleur, p)))) {
          meilleur = cands[k];
        }
      }
      return meilleur || [Math.round(p[0] * 2) / 2, Math.round(p[1] * 2) / 2];
    }

    /* ==================================================================== */
    /* État de la leçon                                                      */
    /* ==================================================================== */
    var volet = 1;          // 1 = les propriétés, 2 = l'aire
    var phase = 0;          // jusqu'où le volet est allé
    var tour = { v: 0 };    // le demi-tour : 0 → 1 pour 0° → 180°
    var glisse = { v: 0 };  // le triangle découpé : 0 = en place, 1 = de l'autre côté

    /* ==================================================================== */
    /* La figure de base                                                     */
    /* ==================================================================== */
    var poly = board.create('polygon', [S[0], S[1], S[2], ptD], {
      fillColor: '#93c5fd', fillOpacity: 0.22, highlight: false,
      borders: { strokeColor: INK, strokeWidth: 2.5, highlight: false },
      vertices: { visible: true }
    });

    /* ==================================================================== */
    /* Volet 1 — côtés, diagonales, centre de symétrie                       */
    /* ==================================================================== */
    function cote(i, j, col) {
      return trace(function () { return Q(i); }, function () { return Q(j); },
        { strokeColor: col, strokeWidth: 5, visible: false });
    }
    // [AB] et [DC] d'une couleur, [BC] et [AD] de l'autre : même couleur =
    // parallèles (et, à l'étape suivante, de même longueur).
    var cotes = [cote(0, 1, PAIR1), cote(3, 2, PAIR1), cote(1, 2, PAIR2), cote(0, 3, PAIR2)];

    // Une coche en travers d'un segment [p ; q]. `rang` vaut 0 pour une coche
    // seule, -1 et +1 pour les deux coches d'un codage double.
    function cochePts(p, q, rang) {
      var d = unit(sub(q, p)), n = rot90(d), c = add(mil(p, q), mul(d, rang * 0.11));
      return [add(c, mul(n, 0.24)), add(c, mul(n, -0.24))];
    }
    function coche(pFn, qFn, rangFn, col) {
      return segment(function () { return cochePts(pFn(), qFn(), rangFn()); },
        { strokeColor: col, strokeWidth: 3, visible: false });
    }
    function zero() { return 0; }
    function fixe(v) { return function () { return v; }; }
    function som(i) { return function () { return Q(i); }; }

    // Côtés : une coche sur [AB] et [DC], deux sur [BC] et [AD]. Dans un
    // losange les quatre côtés sont égaux : tout le monde porte UNE coche.
    function rangPair2(s) { return function () { return cotesEgaux() ? 0 : s; }; }
    var cochesCotes = [
      coche(som(0), som(1), zero, PAIR1), coche(som(3), som(2), zero, PAIR1),
      coche(som(1), som(2), rangPair2(-1), PAIR2), coche(som(0), som(3), rangPair2(-1), PAIR2)
    ];
    var cochesCotesBis = [
      coche(som(1), som(2), fixe(1), PAIR2), coche(som(0), som(3), fixe(1), PAIR2)
    ];

    // La longueur de chaque côté, posée à l'extérieur.
    function longueur(i, j, col) {
      return board.create('text', [
        function () { var m = mil(Q(i), Q(j)); return add(m, mul(unit(sub(m, O())), 0.55))[0]; },
        function () { var m = mil(Q(i), Q(j)); return add(m, mul(unit(sub(m, O())), 0.55))[1]; },
        function () { return fr(len(sub(Q(i), Q(j)))); }
      ], { fontSize: 14, color: col, cssStyle: 'font-weight:700', anchorX: 'middle',
           anchorY: 'middle', fixed: true, visible: false, highlight: false });
    }
    var longueurs = [longueur(0, 1, PAIR1), longueur(3, 2, PAIR1),
                     longueur(1, 2, PAIR2), longueur(0, 3, PAIR2)];

    // Les diagonales, tracées de A vers C et de B vers D.
    var diagAC = trace(som(0), som(2), { strokeColor: DIAG1, strokeWidth: 2.5, dash: 2, visible: false });
    var diagBD = trace(som(1), som(3), { strokeColor: DIAG2, strokeWidth: 2.5, dash: 2, visible: false });

    var ptO = board.create('point',
      [function () { return O()[0]; }, function () { return O()[1]; }],
      { name: 'O', size: 4, color: CENTRE, fixed: true, visible: false, highlight: false,
        showInfobox: false,
        label: { offset: [0, 18], anchorX: 'middle', fontSize: 15, strokeColor: CENTRE,
                 cssStyle: 'font-weight:700' } });

    // Demi-diagonales : une coche sur [OA] et [OC], deux sur [OB] et [OD].
    // Dans un rectangle les quatre demi-diagonales sont égales : une coche partout.
    function rangDiag2(s) { return function () { return angleDroit() ? 0 : s; }; }
    var cochesDiag = [
      coche(O, som(0), zero, DIAG1), coche(O, som(2), zero, DIAG1),
      coche(O, som(1), rangDiag2(-1), DIAG2), coche(O, som(3), rangDiag2(-1), DIAG2)
    ];
    var cochesDiagBis = [coche(O, som(1), fixe(1), DIAG2), coche(O, som(3), fixe(1), DIAG2)];

    // Un petit carré d'angle droit au point `coin`, entre les directions de p et q.
    function equerrePts(coin, p, q, taille) {
      var u = mul(unit(sub(p, coin)), taille), v = mul(unit(sub(q, coin)), taille);
      return [coin, add(coin, u), add(add(coin, u), v), add(coin, v)];
    }
    function equerre(coinFn, pFn, qFn, tailleFn) {
      return forme(function () { return equerrePts(coinFn(), pFn(), qFn(), tailleFn()); }, 4,
        { fillColor: CENTRE, fillOpacity: 0.3, visible: false,
          borders: { strokeColor: CENTRE, strokeWidth: 2, highlight: false } });
    }
    // Les quatre angles droits du rectangle, et celui des diagonales du losange.
    var coins = [0, 1, 2, 3].map(function (i) {
      return equerre(som(i), som((i + 3) % 4), som((i + 1) % 4), fixe(0.42));
    });
    var coinO = equerre(O, som(0), som(1), fixe(0.42));

    // Le demi-tour : une copie du triangle ABC tourne autour de O et vient se
    // poser sur le triangle CDA.
    function tourne(p) {
      var a = Math.PI * tour.v, o = O(), d = sub(p, o), c = Math.cos(a), s = Math.sin(a);
      return [o[0] + d[0] * c - d[1] * s, o[1] + d[0] * s + d[1] * c];
    }
    var fantome = forme(function () { return [0, 1, 2].map(function (k) { return tourne(P(k)); }); }, 3, {
      name: 'demi-tour', fillColor: TOUR, fillOpacity: 0.4, visible: false,
      borders: { strokeColor: TOUR, strokeWidth: 2.5, highlight: false }
    });

    /* ==================================================================== */
    /* Volet 2 — base, hauteur, découpage                                    */
    /* ==================================================================== */
    // Tout ce que le découpage a besoin de savoir, recalculé sur les sommets.
    function geo() {
      var a = P(0), b = P(1), c = P(2), d = Dp();
      var u = sub(b, a), t = dot(sub(d, a), u) / Math.max(dot(u, u), 1e-12);
      var H = add(a, mul(u, t)), H2 = add(H, u);
      var cas = Math.abs(t) < 1e-6 ? 'rectangle'
        : t > 0 && t <= 1 + 1e-9 ? 'gauche'
        : t < 0 && t >= -1 - 1e-9 ? 'droite' : 'dehors';
      return { a: a, b: b, c: c, d: d, u: u, t: t, H: H, H2: H2, cas: cas };
    }
    function base() { return len(sub(P(1), P(0))); }
    function hauteur() { var g = geo(); return len(sub(g.d, g.H)); }
    function aire() { return Math.abs(cross(sub(P(1), P(0)), sub(Dp(), P(0)))); }
    function decoupable() { var c = geo().cas; return c === 'gauche' || c === 'droite'; }

    // La hauteur tracée : celle dont le pied tombe sur la base quand il y en a une.
    function sommetH() { var g = geo(); return g.cas === 'droite' ? g.c : g.d; }
    function piedH() { var g = geo(); return g.cas === 'droite' ? g.H2 : g.H; }
    function nomSommetH() { return geo().cas === 'droite' ? 'C' : 'D'; }

    // Le triangle découpé (qui glisse), ce qui reste, et le rectangle obtenu.
    function morceau() {
      var g = geo(), dep = mul(g.u, glisse.v);
      if (g.cas === 'gauche') return [g.a, g.H, g.d].map(function (p) { return add(p, dep); });
      if (g.cas === 'droite') return [g.b, g.H2, g.c].map(function (p) { return sub(p, dep); });
      return [g.a, g.a, g.a];
    }
    function reste() {
      var g = geo();
      if (g.cas === 'gauche') return [g.H, g.b, g.c, g.d];
      if (g.cas === 'droite') return [g.a, g.H2, g.c, g.d];
      return [g.a, g.b, g.c, g.d];
    }
    function rectangle() { var g = geo(); return [g.H, g.H2, g.c, g.d]; }

    var polyReste = forme(reste, 4, {
      name: 'reste', fillColor: '#93c5fd', fillOpacity: 0.3, visible: false,
      borders: { strokeColor: INK, strokeWidth: 2, highlight: false }
    });
    var polyMorceau = forme(morceau, 3, {
      name: 'morceau', fillColor: COUPE, fillOpacity: 0.35, visible: false,
      borders: { strokeColor: COUPE, strokeWidth: 2.5, highlight: false }
    });
    // L'ancienne forme, en pointillés, une fois le triangle parti.
    var ancien = forme(function () { var g = geo(); return [g.a, g.b, g.c, g.d]; }, 4, {
      fillOpacity: 0, visible: false,
      borders: { strokeColor: GUIDE, strokeWidth: 1.5, dash: 2, highlight: false }
    });
    // Le rectangle obtenu, souligné quand le triangle est arrivé.
    var cadre = forme(rectangle, 4, {
      fillOpacity: 0, visible: false,
      borders: { strokeColor: INK, strokeWidth: 3.5, highlight: false }
    });

    var baseSeg = trace(function () { return add(P(0), mul(geo().u, geo().t * glisse.v)); },
                           function () { return add(P(1), mul(geo().u, geo().t * glisse.v)); },
      { strokeColor: BASE, strokeWidth: 7, strokeOpacity: 0.55, visible: false });
    var hautSeg = trace(sommetH, piedH, { strokeColor: CENTRE, strokeWidth: 3, visible: false });
    var tailleEq = { v: 0 };
    var hautEq = equerre(piedH,
      function () { var g = geo(); return g.cas === 'droite' ? g.a : g.cas === 'dehors' ? (g.t > 0 ? g.a : g.b) : g.b; },
      sommetH, function () { return tailleEq.v; });
    // Quand le pied tombe en dehors de la base, on la prolonge en pointillés.
    var prolonge = segment(function () {
      var g = geo();
      return [g.t > 0 ? g.b : g.a, g.H];
    }, { strokeColor: GUIDE, strokeWidth: 2, dash: 2, visible: false });

    // Le côté « dessous » : là où poser le nom de la base sans rien recouvrir.
    function dessous() { var g = geo(); return unit(sub(g.H, g.d)); }
    var labBase = board.create('text', [
      function () { var g = geo(); return add(add(mil(g.a, g.b), mul(g.u, g.t * glisse.v)), mul(dessous(), 0.95))[0]; },
      function () { var g = geo(); return add(add(mil(g.a, g.b), mul(g.u, g.t * glisse.v)), mul(dessous(), 0.95))[1]; },
      function () { return 'base b = ' + fr(base()); }
    ], { fontSize: 15, color: BASE, cssStyle: 'font-weight:700', anchorX: 'middle',
         anchorY: 'middle', fixed: true, visible: false, highlight: false });
    var labHaut = board.create('text', [
      function () { return add(mil(sommetH(), piedH()), mul(unit(geo().u), 0.3))[0]; },
      function () { return add(mil(sommetH(), piedH()), mul(unit(geo().u), 0.3))[1]; },
      function () { return 'h = ' + fr(hauteur()); }
    ], { fontSize: 15, color: CENTRE, cssStyle: 'font-weight:700', anchorX: 'left',
         anchorY: 'middle', fixed: true, visible: false, highlight: false });
    var labPied = board.create('text', [
      function () { return add(piedH(), mul(dessous(), 0.45))[0]; },
      function () { return add(piedH(), mul(dessous(), 0.45))[1]; },
      'H'
    ], { fontSize: 15, color: CENTRE, cssStyle: 'font-weight:700', anchorX: 'middle',
         anchorY: 'middle', fixed: true, visible: false, highlight: false });

    // Dernière étape : la diagonale [BD] et le triangle ABD, moitié du tout.
    var polyMoitie = forme(function () { return [P(0), P(1), Dp()]; }, 3, {
      name: 'moitie', fillColor: TOUR, fillOpacity: 0.4, visible: false,
      borders: { strokeColor: TOUR, strokeWidth: 2.5, highlight: false }
    });
    var diagMoitie = trace(som(1), som(3), { strokeColor: DIAG2, strokeWidth: 3, visible: false });

    /* ==================================================================== */
    /* Le panneau : le texte suit la figure, ligne à ligne                    */
    /* ==================================================================== */
    var panneau = document.createElement('div');
    panneau.className = 'props-panel';

    function coul(t, c) { return '<b style="color:' + c + '">' + t + '</b>'; }
    var NOM_NATURE = {
      quelconque: 'Parallélogramme',
      rectangle: 'Rectangle — un parallélogramme particulier',
      losange: 'Losange — un parallélogramme particulier',
      carre: 'Carré — à la fois rectangle et losange'
    };

    function lignesProprietes(l) {
      var ab = fr(len(sub(P(1), P(0)))), bc = fr(len(sub(P(2), P(1))));
      var oa = fr(len(sub(P(0), O()))), ob = fr(len(sub(P(1), O())));
      var nat = nature();
      l.push('<div class="props-name">' + NOM_NATURE[nat] + '</div>');
      if (phase === 0) {
        l.push('<div class="calc-line">Déplace A, B ou C : le point D se place tout seul, et ABCD ' +
               'reste un parallélogramme. Clique sur <b>Suivante</b> pour revoir ses propriétés.</div>');
      }
      if (phase >= 1) {
        l.push('<div class="calc-line"><b>Définition (6ème).</b> Les côtés opposés sont parallèles : ' +
               coul('(AB) // (DC)', PAIR1) + ' et ' + coul('(BC) // (AD)', PAIR2) + '.</div>');
      }
      if (phase >= 2) {
        l.push('<div class="calc-line"><b>Côtés (6ème).</b> Les côtés opposés ont la même longueur : ' +
               coul('AB = DC = ' + ab, PAIR1) + ' et ' + coul('BC = AD = ' + bc, PAIR2) + '.</div>');
      }
      if (phase >= 3) {
        l.push('<div class="calc-line"><b>Diagonales (6ème).</b> Elles se coupent en leur milieu ' +
               coul('O', CENTRE) + ' : ' + coul('OA = OC = ' + oa, DIAG1) + ' et ' +
               coul('OB = OD = ' + ob, DIAG2) + '.</div>');
      }
      if (phase >= 4) {
        l.push('<div class="calc-line"><b>Nouveau en 5ème.</b> ' + coul('O', CENTRE) +
               ' est le <b>centre de symétrie</b> : le demi-tour autour de O envoie A sur C et ' +
               'B sur D. Le triangle ' + coul('ABC', TOUR) + ' vient se poser sur le triangle CDA.</div>');
        l.push('<div class="calc-line">Un demi-tour change une droite en une droite parallèle et ' +
               'garde les longueurs : c\'est lui qui explique les trois propriétés.</div>');
      }
      if (phase >= 5) {
        if (nat === 'quelconque') {
          l.push('<div class="calc-line">Essaie maintenant <b>Rectangle</b>, <b>Losange</b>, ' +
                 '<b>Carré</b> : ce sont des parallélogrammes particuliers. Regarde leurs diagonales.</div>');
        } else {
          var m = [];
          if (nat !== 'losange') {
            m.push('diagonales de <b>même longueur</b> (AC = BD = ' + fr(2 * len(sub(P(0), O()))) + ')');
          }
          if (nat !== 'rectangle') m.push('diagonales <b>perpendiculaires</b>');
          l.push('<div class="calc-result">' + (nat === 'carre' ? 'Carré' : nat === 'rectangle' ? 'Rectangle' : 'Losange') +
                 ' : ' + m.join(' et ') + '.</div>');
          l.push('<div class="calc-line">Il garde toutes les propriétés du parallélogramme, ' +
                 'et il en a d\'autres en plus.</div>');
        }
      }
    }

    function lignesAire(l) {
      var g = geo(), b = base(), h = hauteur();
      var tri = g.cas === 'droite' ? 'BHC' : 'AHD';
      l.push('<div class="props-name">Aire du parallélogramme</div>');
      if (phase === 0) {
        l.push('<div class="calc-line">Comment calculer l\'aire d\'une figure penchée ? ' +
               'Clique sur <b>Suivante</b> : on va la transformer en rectangle.</div>');
      }
      if (phase >= 1) {
        l.push('<div class="calc-line">On choisit un côté comme base : ' +
               coul('b = AB = ' + fr(b), BASE) + '.</div>');
      }
      if (phase >= 2) {
        l.push('<div class="calc-line">La hauteur est la distance entre la base et le côté opposé. ' +
               'Elle est <b>perpendiculaire</b> à la base : ' + coul('h = ' + nomSommetH() + 'H = ' + fr(h), CENTRE) + '.</div>');
        if (g.cas === 'rectangle') {
          l.push('<div class="calc-line">Ici la hauteur est le côté lui-même : ABCD est un rectangle.</div>');
        } else {
          l.push('<div class="calc-line calc-warn">Attention : la hauteur n\'est pas le côté penché ' +
                 '(BC = ' + fr(len(sub(P(2), P(1)))) + ').</div>');
        }
        if (g.cas === 'dehors') {
          l.push('<div class="calc-line">Le pied H tombe en dehors de [AB] : on prolonge la base. ' +
                 'La hauteur se mesure toujours jusqu\'à la <b>droite</b> (AB).</div>');
        }
      }
      if (phase >= 3 && phase <= 5) {
        if (g.cas === 'rectangle') {
          l.push('<div class="calc-line">C\'est déjà un rectangle : il n\'y a rien à découper.</div>');
        } else if (g.cas === 'dehors') {
          l.push('<div class="calc-line">Ce parallélogramme est trop penché pour qu\'un seul coup de ' +
                 'ciseaux suffise : redresse-le un peu pour voir le découpage. La formule, elle, ' +
                 'reste vraie.</div>');
        } else {
          l.push('<div class="calc-line">On découpe le triangle ' + coul(tri, COUPE) +
                 ' le long de la hauteur.</div>');
        }
      }
      if (phase >= 4 && phase <= 5 && decoupable()) {
        l.push('<div class="calc-line">On le fait glisser de l\'autre côté : on obtient un ' +
               '<b>rectangle</b> de longueur ' + coul('b', BASE) + ' et de largeur ' + coul('h', CENTRE) +
               '. Rien n\'a été ajouté ni enlevé : l\'aire n\'a pas changé.</div>');
      }
      if (phase >= 5) {
        if (juste(b) && juste(h)) {
          l.push('<div class="calc-result">Aire = base × hauteur = ' + fr(b) + ' × ' + fr(h) +
                 ' = ' + fr2(Math.round(b * 10) * Math.round(h * 10) / 100) + '</div>');
        } else {
          l.push('<div class="calc-result">Aire = base × hauteur ≈ ' + fr(aire()) +
                 ' (avec b ≈ ' + fr(b) + ' et h ≈ ' + fr(h) + ')</div>');
        }
      }
      if (phase >= 6) {
        l.push('<div class="calc-line">La diagonale [BD] partage le parallélogramme en deux triangles ' +
               'superposables (par le demi-tour autour de O). Le triangle ' + coul('ABD', TOUR) +
               ' en est donc la moitié.</div>');
        l.push('<div class="calc-result">Aire du triangle = (base × hauteur) ÷ 2 ' +
               (juste(b) && juste(h) ? '= ' + fr2(Math.round(b * 10) * Math.round(h * 10) / 200)
                                     : '≈ ' + fr(aire() / 2)) + '</div>');
      }
    }

    var dernier = null;
    function ecrire() {
      var cle = [volet, phase, aplati(), nature(), geo().cas, nomSommetH()]
        .concat([0, 1, 2].map(function (i) { return P(i).join(','); })).join('|');
      if (cle === dernier) return;
      dernier = cle;
      var l = [];
      if (aplati()) {
        l.push('<div class="props-name">Parallélogramme</div>');
        l.push('<div class="calc-warn">A, B et C sont presque alignés : il n\'y a plus de ' +
               'parallélogramme. Écarte un sommet.</div>');
      } else if (volet === 1) {
        lignesProprietes(l);
      } else {
        lignesAire(l);
      }
      panneau.innerHTML = l.join('');
    }

    /* ==================================================================== */
    /* Mise à jour de tout ce qui dépend de la figure                         */
    /* ==================================================================== */
    var refs = {};
    function marque(id, actif) {
      var b = refs[id];
      if (b && b.classList) b.classList.toggle('active', !!actif);
    }

    function rafraichir() {
      var ok = !aplati(), v1 = ok && volet === 1, v2 = ok && volet === 2;
      var nat = nature(), g = geo();
      var coupe = v2 && phase >= 3 && phase <= 5 && decoupable();

      // La figure pleine cède la place aux deux morceaux pendant le découpage.
      show(poly, !coupe);
      S.forEach(function (p) { show(p, true); });

      /* ---- volet 1 ---- */
      cotes.forEach(function (c) { show(c.trait, v1 && phase >= 1); });
      cochesCotes.forEach(function (c) { show(c, v1 && phase >= 2); });
      cochesCotesBis.forEach(function (c) { show(c, v1 && phase >= 2 && !cotesEgaux()); });
      longueurs.forEach(function (t) { show(t, v1 && phase >= 2); });
      show(diagAC.trait, v1 && phase >= 3);
      show(diagBD.trait, v1 && phase >= 3);
      show(ptO, v1 && phase >= 3);
      cochesDiag.forEach(function (c) { show(c, v1 && phase >= 3); });
      cochesDiagBis.forEach(function (c) { show(c, v1 && phase >= 3 && !angleDroit()); });
      show(fantome, v1 && phase === 4);
      // Le codage des cas particuliers : il est vrai dès qu'il est visible.
      coins.forEach(function (c) { show(c, v1 && (nat === 'rectangle' || nat === 'carre')); });
      show(coinO, v1 && phase >= 3 && (nat === 'losange' || nat === 'carre'));

      /* ---- volet 2 ---- */
      show(baseSeg.trait, v2 && phase >= 1);
      show(labBase, v2 && phase >= 1);
      show(hautSeg.trait, v2 && phase >= 2);
      show(hautEq, v2 && phase >= 2);
      show(labHaut, v2 && phase >= 2);
      show(labPied, v2 && phase >= 2 && g.cas !== 'rectangle');
      show(prolonge, v2 && phase >= 2 && g.cas === 'dehors');
      show(polyReste, coupe);
      show(polyMorceau, coupe);
      show(ancien, coupe && glisse.v > 0.02);
      show(cadre, coupe && glisse.v > 0.98);
      show(polyMoitie, v2 && phase >= 6);
      show(diagMoitie.trait, v2 && phase >= 6);

      marque('v1', volet === 1);
      marque('v2', volet === 2);
      ['quelconque', 'rectangle', 'losange', 'carre'].forEach(function (f) {
        marque(f, ok && nat === f);
      });
      ecrire();
      board.update();
    }

    S.forEach(function (p, i) {
      p.on('drag', function () {
        p.setPosition(JXG.COORDS_BY_USER, cible(i, [p.X(), p.Y()]));
        rafraichir();
      });
    });

    /* ==================================================================== */
    /* Les étapes : chacune règle un état ABSOLU                              */
    /* ==================================================================== */
    var anim = mv.createAnimator();

    // Remise à zéro du volet courant. Elle ne touche PAS à l'animateur : c'est
    // elle que « Précédent » rappelle avant de rejouer les étapes déjà vues.
    function remettre() {
      phase = 0;
      tour.v = 0;
      glisse.v = 0;
      tailleEq.v = 0;
      dernier = null;
      cotes.forEach(function (c) { c.prog.v = 0; });
      [diagAC, diagBD, baseSeg, hautSeg, diagMoitie].forEach(function (s) { s.prog.v = 0; });
      rafraichir();
    }

    function etapesProprietes() {
      return [
        // 1. la définition : côtés opposés parallèles
        { dur: 600, step: function (p) {
            phase = 1; cotes.forEach(function (c) { c.prog.v = p; }); rafraichir(); } },
        // 2. côtés opposés de même longueur
        { dur: 300, step: function () { phase = 2; rafraichir(); } },
        // 3. les diagonales se coupent en leur milieu
        { dur: 700, step: function (p) {
            phase = 3; diagAC.prog.v = p; diagBD.prog.v = p; rafraichir(); } },
        // 4. le demi-tour autour de O
        { dur: 1500, step: function (p) { phase = 4; tour.v = p; rafraichir(); } },
        // 5. les parallélogrammes particuliers
        { dur: 300, step: function () { phase = 5; tour.v = 1; rafraichir(); } }
      ];
    }

    function etapesAire() {
      return [
        // 1. la base
        { dur: 500, step: function (p) { phase = 1; baseSeg.prog.v = p; rafraichir(); } },
        // 2. la hauteur, avec son angle droit
        { dur: 700, step: function (p) {
            phase = 2; hautSeg.prog.v = p;
            tailleEq.v = 0.42 * Math.max(0, (p - 0.7) / 0.3);
            rafraichir(); } },
        // 3. on découpe le triangle
        { dur: 300, step: function () { phase = 3; glisse.v = 0; rafraichir(); } },
        // 4. on le fait glisser de l'autre côté : un rectangle
        { dur: 1200, step: function (p) { phase = 4; glisse.v = p; rafraichir(); } },
        // 5. la formule
        { dur: 300, step: function () { phase = 5; glisse.v = 1; rafraichir(); } },
        // 6. le triangle revient, puis la diagonale : le triangle vaut la moitié
        { dur: 1100, step: function (p) {
            glisse.v = Math.max(0, 1 - 2 * p);
            phase = p < 0.5 ? 5 : 6;
            diagMoitie.prog.v = Math.max(0, 2 * p - 1);
            rafraichir(); } }
      ];
    }

    function lancer(v) {
      volet = v;
      remettre();
      anim.runSteps(v === 1 ? etapesProprietes() : etapesAire(), remettre);
    }

    function poser(nom) {
      FORMES[nom].forEach(function (p, i) { S[i].setPosition(JXG.COORDS_BY_USER, p); });
      dernier = null;
      rafraichir();
    }

    /* ==================================================================== */
    /* Contrôles                                                             */
    /* ==================================================================== */
    var r1 = mv.addControls([
      { type: 'button', id: 'v1', label: '① Les propriétés', onClick: function () { lancer(1); } },
      { type: 'button', id: 'v2', label: '② L\'aire', onClick: function () { lancer(2); } },
      { type: 'button', id: 'rejouer', label: '↺ Recommencer', onClick: function () { lancer(volet); } }
    ]) || {};
    var r2 = mv.addControls([
      { type: 'button', id: 'quelconque', label: 'Parallélogramme', onClick: function () { poser('quelconque'); } },
      { type: 'button', id: 'rectangle', label: 'Rectangle', onClick: function () { poser('rectangle'); } },
      { type: 'button', id: 'losange', label: 'Losange', onClick: function () { poser('losange'); } },
      { type: 'button', id: 'carre', label: 'Carré', onClick: function () { poser('carre'); } }
    ]) || {};
    [r1, r2].forEach(function (r) { for (var k in r) refs[k] = r[k]; });

    mv.extras.appendChild(panneau);

    lancer(1);
  }
});
