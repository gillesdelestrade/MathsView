/*
 * Construire un parallélogramme (5ème).
 *
 * ---------------------------------------------------------------------------
 * Trois points, un quatrième à trouver — de trois façons
 * ---------------------------------------------------------------------------
 * On connaît A, B et C : les côtés [AB] et [BC] sont tracés. Où est D, pour
 * que ABCD soit un parallélogramme ? Chaque propriété du parallélogramme donne
 * une construction, et l'animation les exécute, l'instrument à l'écran :
 *
 *   ① AU COMPAS            côtés opposés de même longueur : un arc de centre A
 *                          et de rayon BC, un arc de centre C et de rayon AB.
 *                          D est à leur croisement.
 *   ② PAR LES DIAGONALES   elles se coupent en leur milieu : on place O, milieu
 *                          de [AC], puis on reporte OB de l'autre côté de O.
 *   ③ PAR LES PARALLÈLES   la définition : la parallèle à (BC) passant par A et
 *                          la parallèle à (AB) passant par C, à l'équerre qui
 *                          glisse le long de la règle.
 *
 * ---------------------------------------------------------------------------
 * Le piège des deux croisements
 * ---------------------------------------------------------------------------
 * Deux cercles se coupent en DEUX points. L'un est D ; l'autre, D′, est du même
 * côté de (AC) que B, et ABCD′ est un quadrilatère croisé. C'est l'erreur
 * classique sur la copie : la dernière étape de la méthode ① la montre.
 *
 * ---------------------------------------------------------------------------
 * Ce qui est calculé
 * ---------------------------------------------------------------------------
 * Le point D affiché n'est jamais « A + C − B » posé d'avance : c'est le
 * résultat de la construction en cours — intersection de deux cercles, report
 * d'une longueur sur une demi-droite, ou intersection de deux droites. Que les
 * trois méthodes tombent au même endroit n'est donc pas une convention du
 * programme : c'est ce que la figure montre, et ce que le contrôle vérifie.
 *
 * A, B et C se déplacent à tout moment : la construction se refait sur la
 * nouvelle figure.
 */
MathsView.register({
  id: 'construire-parallelogramme',
  title: 'Construire un parallélogramme',
  level: '5eme',
  category: 'geometrie',
  subcategory: 'Figures planes',
  theme: 'Géométrie — construire un parallélogramme',
  exercices: ['construire-parallelogramme'],
  description:
    'On connaît trois sommets, <strong>A, B et C</strong> : où placer <strong>D</strong> pour ' +
    'que ABCD soit un parallélogramme ? Chaque propriété donne une méthode. Choisis-en une, ' +
    'puis clique sur <strong>Suivante</strong> pour la dérouler pas à pas.' +
    '<br><strong>① Au compas</strong> : les côtés opposés ont la même longueur.' +
    '<br><strong>② Par les diagonales</strong> : elles se coupent en leur milieu.' +
    '<br><strong>③ Par les parallèles</strong> : les côtés opposés sont parallèles.' +
    '<br>Déplace A, B ou C quand tu veux : les trois méthodes donnent toujours le même point D.',
  notes:
    '<p><strong>Le problème.</strong> On connaît trois sommets \\( A \\), \\( B \\), \\( C \\) ; ' +
    'on cherche \\( D \\) tel que \\( ABCD \\) soit un parallélogramme. Les sommets se suivent ' +
    'dans l\'ordre : \\( D \\) est <em>en face</em> de \\( B \\).</p>' +
    '<p><strong>① Au compas.</strong> Dans un parallélogramme, les côtés opposés ont la même ' +
    'longueur : \\( AD = BC \\) et \\( CD = AB \\).</p>' +
    '<ul><li>Arc de cercle de centre \\( A \\) et de rayon \\( BC \\).</li>' +
    '<li>Arc de cercle de centre \\( C \\) et de rayon \\( AB \\).</li>' +
    '<li>\\( D \\) est le point où les arcs se coupent, <strong>de l\'autre côté de ' +
    '\\( (AC) \\) par rapport à \\( B \\)</strong>.</li></ul>' +
    '<p><strong>② Par les diagonales.</strong> Elles se coupent en leur milieu.</p>' +
    '<ul><li>Tracer \\( [AC] \\) et placer son milieu \\( O \\).</li>' +
    '<li>Tracer la demi-droite \\( [BO) \\).</li>' +
    '<li>Reporter \\( OB \\) au compas de l\'autre côté de \\( O \\) : \\( OD = OB \\). ' +
    'Autrement dit, \\( D \\) est le symétrique de \\( B \\) par rapport à \\( O \\).</li></ul>' +
    '<p><strong>③ Par les parallèles.</strong> C\'est la définition.</p>' +
    '<ul><li>Tracer la parallèle à \\( (BC) \\) passant par \\( A \\).</li>' +
    '<li>Tracer la parallèle à \\( (AB) \\) passant par \\( C \\).</li>' +
    '<li>\\( D \\) est leur point d\'intersection.</li></ul>' +
    '<p><strong>Pourquoi cela suffit.</strong> Chacune de ces propriétés est ' +
    '<em>caractéristique</em> : un quadrilatère (non croisé) dont les côtés opposés ont la ' +
    'même longueur est un parallélogramme ; de même si ses diagonales se coupent en leur ' +
    'milieu, ou si ses côtés opposés sont parallèles.</p>',
  board: { boundingbox: [-7, 5.25, 7, -5.25], keepaspectratio: true, axis: false },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Construire un parallélogramme',
    figures: [{
      legende: 'Au compas : AD = BC et CD = AB.',
      boundingbox: [-1.3, 4.3, 8.3, -1.1],
      largeur: 56, hauteur: 31,
      dessine: function (board) {
        var A = [0, 0], B = [5, 0], C = [7, 3], D = [2, 3], RAD = Math.PI / 180;
        function trait(p, q, col, w, dash) {
          board.create('segment', [p, q], { strokeColor: col, strokeWidth: w, dash: dash || 0,
            fixed: true, highlight: false });
        }
        trait(A, B, '#334155', 2); trait(B, C, '#334155', 2);
        trait(A, D, '#334155', 1.4, 2); trait(C, D, '#334155', 1.4, 2);
        function arc(o, r, d1, d2, col) {
          // une ligne brisée : un élément « arc » créerait trois points nommés
          var xs = [], ys = [];
          for (var k = 0; k <= 16; k++) {
            var a = (d1 + (d2 - d1) * k / 16) * RAD;
            xs.push(o[0] + r * Math.cos(a)); ys.push(o[1] + r * Math.sin(a));
          }
          board.create('curve', [xs, ys], { strokeColor: col, strokeWidth: 2, fixed: true,
            highlight: false });
        }
        arc(A, Math.sqrt(13), 38, 74, '#059669');      // centre A, rayon BC
        arc(C, 5, 166, 196, '#2563eb');                // centre C, rayon AB
        function nom(x, y, s) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 12,
            color: '#2563eb', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        }
        nom(-0.45, -0.35, 'A'); nom(5.45, -0.35, 'B'); nom(7.45, 3.3, 'C'); nom(1.5, 3.55, 'D');
      }
    }, {
      legende: 'Par les diagonales : O milieu de [AC], puis OD = OB.',
      boundingbox: [-1.3, 4.1, 8.3, -1.1],
      largeur: 56, hauteur: 30,
      dessine: function (board) {
        var A = [0, 0], B = [5, 0], C = [7, 3], D = [2, 3], O = [3.5, 1.5];
        function trait(p, q, col, w, dash) {
          board.create('segment', [p, q], { strokeColor: col, strokeWidth: w, dash: dash || 0,
            fixed: true, highlight: false });
        }
        trait(A, B, '#334155', 2); trait(B, C, '#334155', 2);
        trait(A, D, '#334155', 1.4, 2); trait(C, D, '#334155', 1.4, 2);
        trait(A, C, '#ea580c', 1.4); trait(B, D, '#7c3aed', 1.4);
        board.create('point', O, { name: 'O', size: 2, color: '#dc2626', fixed: true,
          highlight: false, showInfobox: false,
          label: { offset: [-3, 11], fontSize: 11, strokeColor: '#dc2626', cssStyle: 'font-weight:700' } });
        function coche(p, q, col, k) {
          var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
          var dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy);
          dx /= n; dy /= n;
          mx += dx * k; my += dy * k;
          trait([mx - dy * .2, my + dx * .2], [mx + dy * .2, my - dx * .2], col, 1.8);
        }
        coche(A, O, '#ea580c', 0); coche(C, O, '#ea580c', 0);
        [-.09, .09].forEach(function (k) { coche(B, O, '#7c3aed', k); coche(D, O, '#7c3aed', k); });
        function nom(x, y, s) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 12,
            color: '#2563eb', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        }
        nom(-0.45, -0.35, 'A'); nom(5.45, -0.35, 'B'); nom(7.45, 3.35, 'C'); nom(1.55, 3.35, 'D');
      }
    }],
    points: [
      'On connaît A, B, C. On cherche D, <b>en face de B</b>, pour que ABCD soit un parallélogramme.',
      '<b>Au compas</b> : arc de centre A et de rayon BC, arc de centre C et de rayon AB. D est à leur croisement.',
      'Les arcs se coupent en <b>deux</b> points : D est celui qui n\'est pas du côté de B par rapport à (AC).',
      '<b>Par les diagonales</b> : O milieu de [AC], puis D sur la demi-droite [BO) avec OD = OB.',
      '<b>Par les parallèles</b> : la parallèle à (BC) passant par A et la parallèle à (AB) passant par C se coupent en D.'
    ],
    exemples: [
      'AB = 5 cm et BC = 3 cm : arc de centre A, rayon 3 cm ; arc de centre C, rayon 5 cm.',
      'Par les diagonales, D est le symétrique de B par rapport au milieu O de [AC].',
      'Vérification : dans ABCD, on doit trouver AD = BC et CD = AB.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Palette : chaque couleur dit quelque chose                           */
    /* ==================================================================== */
    var INK = '#334155';     // les côtés
    var SOM = '#2563eb';     // les sommets qu'on déplace
    var NEUF = '#dc2626';    // le point D qu'on construit, et le centre O
    var PAIR1 = '#2563eb';   // ce qui va avec [AB] : son écartement, sa parallèle
    var PAIR2 = '#059669';   // ce qui va avec [BC]
    var DIAG1 = '#ea580c';   // la diagonale [AC]
    var DIAG2 = '#7c3aed';   // la demi-droite [BO)
    var FAUX = '#94a3b8';    // le second croisement et son quadrilatère croisé
    var EQU = '#f59e0b';     // l'équerre
    var REGLE = '#64748b';   // la règle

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

    /* ==================================================================== */
    /* Briques de dessin                                                     */
    /* ==================================================================== */
    // Un point caché qui suit une fonction : la brique de tout ce qui bouge.
    function cache(f) {
      return board.create('point', [function () { return f()[0]; }, function () { return f()[1]; }],
        { visible: false, fixed: true, name: '', withLabel: false });
    }
    // Un trait qui se trace : de p0 jusqu'à la fraction prog.v du chemin vers p1.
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
    function segment(ptsFn, style) {
      return board.create('segment',
        [cache(function () { return ptsFn()[0]; }), cache(function () { return ptsFn()[1]; })],
        Object.assign({ highlight: false, fixed: true }, style));
    }
    function forme(ptsFn, n, style) {
      var pts = [];
      for (var k = 0; k < n; k++) {
        (function (k) { pts.push(cache(function () { return ptsFn()[k]; })); })(k);
      }
      return board.create('polygon', pts,
        Object.assign({ highlight: false, fixed: true, withLabel: false, vertices: { visible: false } }, style));
    }
    // Une ligne brisée dont les points sont recalculés à chaque image. Ce n'est
    // PAS une courbe fonctionnelle : JSXGraph en échantillonnerait des centaines
    // de points à chaque mise à jour, pour un arc qui en demande vingt.
    function ligne(ptsFn, style) {
      var c = board.create('curve', [[0], [0]], Object.assign({ highlight: false, fixed: true }, style));
      c.updateDataArray = function () {
        var p = ptsFn();
        this.dataX = p.map(function (q) { return q[0]; });
        this.dataY = p.map(function (q) { return q[1]; });
      };
      return c;
    }
    function mot(posFn, txtFn, col, taille) {
      return board.create('text', [function () { return posFn()[0]; }, function () { return posFn()[1]; }, txtFn],
        { fontSize: taille || 14, color: col, cssStyle: 'font-weight:700', anchorX: 'middle',
          anchorY: 'middle', fixed: true, visible: false, highlight: false });
    }
    // Afficher / masquer, en mémorisant l'état : setAttribute relance à lui
    // seul une mise à jour du tableau, et l'animation repasse ici à chaque image.
    function show(o, v) {
      v = !!v;
      if (o.__vu === v) return;
      o.__vu = v;
      o.setAttribute({ visible: v });
      if (o.borders) o.borders.forEach(function (b) { b.setAttribute({ visible: v }); });
    }

    /* ==================================================================== */
    /* Les trois sommets donnés                                              */
    /* ==================================================================== */
    // AB = 7 et BC = 5 (triangle 3-4-5) : des longueurs qui tombent juste, et
    // assez différentes pour que le second croisement D′ soit bien à l'écart de B.
    var DEPART = [[-5.5, -2], [1.5, -2], [4.5, 2]];
    var S = DEPART.map(function (p, i) {
      return board.create('point', p, {
        name: ['A', 'B', 'C'][i], size: 4, color: SOM, withLabel: false, showInfobox: false
      });
    });
    function P(i) { return [S[i].X(), S[i].Y()]; }          // 0 = A, 1 = B, 2 = C
    function O() { return mil(P(0), P(2)); }
    function AB() { return len(sub(P(0), P(1))); }
    function BC() { return len(sub(P(2), P(1))); }
    function aplati() { return Math.abs(cross(sub(P(0), P(1)), sub(P(2), P(1)))) < 0.6; }

    /* ==================================================================== */
    /* D, tel que chaque construction le produit                             */
    /* ==================================================================== */
    // ① Les deux croisements du cercle (A ; BC) et du cercle (C ; AB).
    //    [0] est de l'autre côté de (AC) par rapport à B : c'est D. [1] est D′.
    function croisements() {
      var a = P(0), c = P(2), r1 = BC(), r2 = AB(), d = len(sub(c, a));
      var e = unit(sub(c, a)), n = rot90(e);
      var x = (r1 * r1 - r2 * r2 + d * d) / (2 * Math.max(d, 1e-9));
      var h = Math.sqrt(Math.max(0, r1 * r1 - x * x));
      var pied = add(a, mul(e, x));
      var coteB = cross(e, sub(P(1), a)) >= 0 ? 1 : -1;
      return [add(pied, mul(n, -coteB * h)), add(pied, mul(n, coteB * h))];
    }
    // ② Le report de OB de l'autre côté de O, sur la demi-droite [BO).
    function parDiagonales() {
      var o = O(), b = P(1);
      return add(o, mul(unit(sub(o, b)), len(sub(o, b))));
    }
    // ③ L'intersection de la parallèle à (BC) passant par A et de la parallèle
    //    à (AB) passant par C.
    function parParalleles() {
      var u = sub(P(2), P(1)), v = sub(P(0), P(1));
      var t = cross(sub(P(2), P(0)), v) / (cross(u, v) || 1e-9);
      return add(P(0), mul(u, t));
    }

    var methode = 1;
    var phase = 0;
    function Dp() {
      return methode === 1 ? croisements()[0] : methode === 2 ? parDiagonales() : parParalleles();
    }
    function D2() { return croisements()[1]; }
    function Q(i) { return i === 3 ? Dp() : P(i); }
    function som(i) { return function () { return Q(i); }; }
    // Vers l'extérieur de la figure, à partir de son centre.
    function dehors(p, k) { return add(p, mul(unit(sub(p, O())), k)); }

    /* ==================================================================== */
    /* La figure de départ : [AB] et [BC]                                    */
    /* ==================================================================== */
    board.create('segment', [S[0], S[1]], { strokeColor: INK, strokeWidth: 2.5, highlight: false, fixed: true });
    board.create('segment', [S[1], S[2]], { strokeColor: INK, strokeWidth: 2.5, highlight: false, fixed: true });

    ['A', 'B', 'C'].forEach(function (nom, i) {
      var t = mot(function () { return dehors(P(i), 0.6); }, nom, SOM, 16);
      show(t, true);
    });

    // Le parallélogramme une fois construit : son intérieur, puis ses deux
    // côtés neufs, tracés de A vers D et de C vers D.
    var fond = forme(function () { return [Q(0), Q(1), Q(2), Q(3)]; }, 4, {
      name: 'fond', fillColor: '#93c5fd', fillOpacity: 0.2, visible: false,
      borders: { strokeColor: INK, strokeWidth: 0, visible: false }
    });
    var coteAD = trace(som(0), som(3), { strokeColor: INK, strokeWidth: 2.5, visible: false });
    var coteCD = trace(som(2), som(3), { strokeColor: INK, strokeWidth: 2.5, visible: false });

    var ptD = board.create('point',
      [function () { return Dp()[0]; }, function () { return Dp()[1]; }],
      { name: 'D', size: 4, color: NEUF, fixed: true, visible: false, withLabel: false,
        showInfobox: false, highlight: false });
    var nomD = mot(function () {
      // Par les diagonales, la demi-droite [BO) sort de D droit vers l'extérieur :
      // le nom s'écarte de côté pour ne pas être barré.
      if (methode !== 2) return dehors(Dp(), 0.6);
      var v = unit(sub(Dp(), O()));
      return add(Dp(), mul(add(mul(v, 0.35), mul(rot90(v), 0.5)), 1));
    }, 'D', NEUF, 16);

    // Une coche en travers de [p ; q]. `rang` : 0 pour une coche seule, −1 et
    // +1 pour les deux coches d'un codage double.
    function cochePts(p, q, rang) {
      var d = unit(sub(q, p)), n = rot90(d), c = add(mil(p, q), mul(d, rang * 0.11));
      return [add(c, mul(n, 0.24)), add(c, mul(n, -0.24))];
    }
    function coche(pFn, qFn, rang, col) {
      return segment(function () { return cochePts(pFn(), qFn(), rang); },
        { strokeColor: col, strokeWidth: 3, visible: false });
    }

    /* ==================================================================== */
    /* ① Au compas                                                           */
    /* ==================================================================== */
    var DEMI = 0.5;                      // demi-ouverture d'un arc, en radians
    var p1 = { arcA: 0, arcC: 0 };

    // Un arc qui s'ouvre autour de la direction du point visé : sur le papier,
    // on ne trace qu'un petit arc LÀ OÙ il va croiser l'autre.
    function arcPts(centre, rayon, vise, prog) {
      var m = Math.atan2(vise[1] - centre[1], vise[0] - centre[0]);
      var pts = [], N = 20, fin = Math.max(prog, 0.001);
      for (var k = 0; k <= N; k++) {
        var a = m - DEMI + 2 * DEMI * fin * k / N;
        pts.push([centre[0] + rayon * Math.cos(a), centre[1] + rayon * Math.sin(a)]);
      }
      return pts;
    }
    function dernierPt(t) { return t[t.length - 1]; }
    function cerclePts(centre, rayon) {
      var pts = [];
      for (var k = 0; k <= 72; k++) {
        var a = 2 * Math.PI * k / 72;
        pts.push([centre[0] + rayon * Math.cos(a), centre[1] + rayon * Math.sin(a)]);
      }
      return pts;
    }

    // L'écartement qu'on prend sur un côté, puis l'arc qui le reporte.
    var ecartBC = segment(function () { return [P(1), P(2)]; },
      { strokeColor: PAIR2, strokeWidth: 7, strokeOpacity: 0.45, visible: false });
    var labBC = mot(function () { return dehors(mil(P(1), P(2)), 1.05); },
      function () { return 'BC = ' + fr(BC()); }, PAIR2);
    var arcA = ligne(function () { return arcPts(P(0), BC(), croisements()[0], p1.arcA); },
      { strokeColor: PAIR2, strokeWidth: 2.5, visible: false });
    var rayonA = segment(function () {
      return [P(0), dernierPt(arcPts(P(0), BC(), croisements()[0], p1.arcA))]; },
      { strokeColor: PAIR2, strokeWidth: 1.6, dash: 2, visible: false });
    var labRayonA = mot(function () {
      var bout = dernierPt(arcPts(P(0), BC(), croisements()[0], p1.arcA));
      return add(mil(P(0), bout), mul(rot90(unit(sub(bout, P(0)))), 0.38)); },
      function () { return fr(BC()); }, PAIR2);

    var ecartAB = segment(function () { return [P(0), P(1)]; },
      { strokeColor: PAIR1, strokeWidth: 7, strokeOpacity: 0.45, visible: false });
    var labAB = mot(function () { return dehors(mil(P(0), P(1)), 0.75); },
      function () { return 'AB = ' + fr(AB()); }, PAIR1);
    var arcC = ligne(function () { return arcPts(P(2), AB(), croisements()[0], p1.arcC); },
      { strokeColor: PAIR1, strokeWidth: 2.5, visible: false });
    var rayonC = segment(function () {
      return [P(2), dernierPt(arcPts(P(2), AB(), croisements()[0], p1.arcC))]; },
      { strokeColor: PAIR1, strokeWidth: 1.6, dash: 2, visible: false });
    var labRayonC = mot(function () {
      var bout = dernierPt(arcPts(P(2), AB(), croisements()[0], p1.arcC));
      return add(mil(P(2), bout), mul(rot90(unit(sub(bout, P(2)))), 0.38)); },
      function () { return fr(AB()); }, PAIR1);

    // Le codage final : une coche sur [AB] et [DC], deux sur [BC] et [AD].
    var cochesCotes = [
      coche(som(0), som(1), 0, PAIR1), coche(som(3), som(2), 0, PAIR1),
      coche(som(1), som(2), -1, PAIR2), coche(som(1), som(2), 1, PAIR2),
      coche(som(0), som(3), -1, PAIR2), coche(som(0), som(3), 1, PAIR2)
    ];

    // Le piège : les cercles entiers, leur second croisement, et le
    // quadrilatère croisé qu'on obtiendrait en le prenant pour D.
    var cercleA = ligne(function () { return cerclePts(P(0), BC()); },
      { strokeColor: PAIR2, strokeWidth: 1.2, dash: 2, strokeOpacity: 0.7, visible: false });
    var cercleC = ligne(function () { return cerclePts(P(2), AB()); },
      { strokeColor: PAIR1, strokeWidth: 1.2, dash: 2, strokeOpacity: 0.7, visible: false });
    var ptD2 = board.create('point',
      [function () { return D2()[0]; }, function () { return D2()[1]; }],
      { name: 'D′', size: 4, color: FAUX, fixed: true, visible: false, withLabel: false,
        showInfobox: false, highlight: false });
    var nomD2 = mot(function () {
      // loin de B, dont D′ est parfois tout proche
      var d = D2(), v = sub(d, P(1));
      return add(d, mul(len(v) < 0.3 ? [0, 1] : unit(v), 0.6)); }, 'D′', FAUX, 16);
    var fauxAD = segment(function () { return [P(0), D2()]; },
      { strokeColor: FAUX, strokeWidth: 2.2, dash: 3, visible: false });
    var fauxCD = segment(function () { return [P(2), D2()]; },
      { strokeColor: FAUX, strokeWidth: 2.2, dash: 3, visible: false });
    // Dans un losange AB = BC, et le second croisement est B lui-même.
    function d2SurB() { return len(sub(D2(), P(1))) < 0.05; }

    /* ==================================================================== */
    /* ② Par les diagonales                                                  */
    /* ==================================================================== */
    var p2 = { arcO: 0 };
    var diagAC = trace(som(0), som(2), { strokeColor: DIAG1, strokeWidth: 2.2, visible: false });
    var ptO = board.create('point',
      [function () { return O()[0]; }, function () { return O()[1]; }],
      { name: 'O', size: 4, color: NEUF, fixed: true, visible: false, withLabel: false,
        showInfobox: false, highlight: false });
    var nomO = mot(function () {
      // sous la diagonale, du côté opposé à B… sauf que la demi-droite y passe :
      // on se décale le long de [AC]
      return add(O(), add(mul(unit(sub(P(2), P(0))), 0.5), mul(unit(sub(P(1), O())), 0.45))); },
      'O', NEUF, 15);
    var cochesAC = [coche(O, som(0), 0, DIAG1), coche(O, som(2), 0, DIAG1)];
    // La demi-droite [BO) : elle dépasse D, comme un trait de construction.
    function boutDemiDroite() {
      var o = O(), b = P(1);
      return add(o, mul(sub(o, b), 1.3));
    }
    var demiDroite = trace(som(1), boutDemiDroite,
      { strokeColor: DIAG2, strokeWidth: 2, dash: 2, visible: false });
    var ecartOB = segment(function () { return [O(), P(1)]; },
      { strokeColor: DIAG2, strokeWidth: 7, strokeOpacity: 0.45, visible: false });
    var arcO = ligne(function () { return arcPts(O(), len(sub(P(1), O())), parDiagonales(), p2.arcO); },
      { strokeColor: DIAG2, strokeWidth: 2.5, visible: false });
    var cochesBD = [
      coche(O, som(1), -1, DIAG2), coche(O, som(1), 1, DIAG2),
      coche(O, som(3), -1, DIAG2), coche(O, som(3), 1, DIAG2)
    ];

    /* ==================================================================== */
    /* ③ Par les parallèles : l'équerre glisse le long de la règle           */
    /* ==================================================================== */
    var p3 = { g1: 0, g2: 0 };
    // On pose un bord de l'équerre sur la droite (origine ; u), la règle contre
    // son autre bord ; puis l'équerre glisse le long de la règle jusqu'à ce que
    // son premier bord passe par `cible`. `g` va de 0 (posée) à 1 (arrivée).
    function instrument(origine, vers, cible, g) {
      var u = unit(sub(vers, origine)), n = rot90(u);
      var h = dot(sub(cible, origine), n);
      if (h < 0) { n = mul(n, -1); h = -h; }
      var f = dot(sub(cible, origine), u);
      var K0 = add(origine, mul(u, f - 0.8));              // le coin de l'angle droit, posé
      var K = add(K0, mul(n, g * h));                      // le même, en cours de glissement
      return {
        u: u, n: n, h: h,
        equerre: [K, add(K, mul(u, 4.2)), add(K, mul(n, -2.4))],
        regle: [add(K0, mul(n, -3)), add(K0, mul(n, h + 1)),
                add(add(K0, mul(n, h + 1)), mul(u, -0.7)), add(add(K0, mul(n, -3)), mul(u, -0.7))]
      };
    }
    function inst1() { return instrument(P(1), P(2), P(0), p3.g1); }   // posé sur (BC), va vers A
    function inst2() { return instrument(P(1), P(0), P(2), p3.g2); }   // posé sur (AB), va vers C

    function equerre(instFn, nom) {
      return forme(function () { return instFn().equerre; }, 3, {
        name: nom, fillColor: EQU, fillOpacity: 0.35, visible: false,
        borders: { strokeColor: EQU, strokeWidth: 2, highlight: false } });
    }
    function regle(instFn, nom) {
      return forme(function () { return instFn().regle; }, 4, {
        name: nom, fillColor: REGLE, fillOpacity: 0.28, visible: false,
        borders: { strokeColor: REGLE, strokeWidth: 1.5, highlight: false } });
    }
    var regle1 = regle(inst1, 'regle1'), equerre1 = equerre(inst1, 'equerre1');
    var regle2 = regle(inst2, 'regle2'), equerre2 = equerre(inst2, 'equerre2');

    // Les droites de départ, surlignées dans la couleur de leur parallèle.
    var appuiBC = segment(function () { return [P(1), P(2)]; },
      { strokeColor: PAIR2, strokeWidth: 6, strokeOpacity: 0.5, visible: false });
    var appuiAB = segment(function () { return [P(0), P(1)]; },
      { strokeColor: PAIR1, strokeWidth: 6, strokeOpacity: 0.5, visible: false });
    // La parallèle à (BC) passant par A, et la parallèle à (AB) passant par C :
    // des traits de construction, qui dépassent D.
    var para1 = trace(
      function () { return add(P(0), mul(unit(sub(P(2), P(1))), -0.8)); },
      function () { return add(P(0), mul(unit(sub(P(2), P(1))), BC() + 1.3)); },
      { strokeColor: PAIR2, strokeWidth: 2, dash: 2, visible: false });
    var para2 = trace(
      function () { return add(P(2), mul(unit(sub(P(0), P(1))), -0.8)); },
      function () { return add(P(2), mul(unit(sub(P(0), P(1))), AB() + 1.3)); },
      { strokeColor: PAIR1, strokeWidth: 2, dash: 2, visible: false });
    // Le codage final : même couleur = parallèles.
    var couleurAD = segment(function () { return [P(0), Dp()]; },
      { strokeColor: PAIR2, strokeWidth: 6, strokeOpacity: 0.5, visible: false });
    var couleurCD = segment(function () { return [P(2), Dp()]; },
      { strokeColor: PAIR1, strokeWidth: 6, strokeOpacity: 0.5, visible: false });

    /* ==================================================================== */
    /* Le panneau                                                            */
    /* ==================================================================== */
    var panneau = document.createElement('div');
    panneau.className = 'props-panel';

    function coul(t, c) { return '<b style="color:' + c + '">' + t + '</b>'; }
    var TITRES = {
      1: '① Au compas — côtés opposés de même longueur',
      2: '② Par les diagonales — elles se coupent en leur milieu',
      3: '③ Par les parallèles — la définition'
    };
    var FIN = [0, 5, 5, 5];        // l'étape où D est construit, pour chaque méthode

    function ligneTxt(l, t) { l.push('<div class="calc-line">' + t + '</div>'); }

    function lignesCompas(l) {
      if (phase >= 1) ligneTxt(l, 'On prend au compas l\'écartement ' + coul('BC = ' + fr(BC()), PAIR2) + '.');
      if (phase >= 2) ligneTxt(l, 'Pointe sur A : on trace un arc de ' + coul('rayon BC', PAIR2) +
        '. Tous ses points sont à ' + fr(BC()) + ' de A.');
      if (phase >= 3) ligneTxt(l, 'On prend maintenant l\'écartement ' + coul('AB = ' + fr(AB()), PAIR1) + '.');
      if (phase >= 4) ligneTxt(l, 'Pointe sur C : on trace un arc de ' + coul('rayon AB', PAIR1) + '.');
      if (phase >= 5) ligneTxt(l, coul('D', NEUF) + ' est au croisement des deux arcs : ' +
        coul('AD = BC', PAIR2) + ' et ' + coul('CD = AB', PAIR1) + '.');
    }
    function lignesPiege(l) {
      if (d2SurB()) {
        ligneTxt(l, 'Les deux cercles se coupent en <b>deux</b> points. Ici AB = BC : le second ' +
          'croisement est le point B lui-même. Il n\'y a pas de piège, D est l\'autre.');
        return;
      }
      l.push('<div class="calc-line calc-warn">Attention : les deux cercles se coupent en ' +
        '<b>deux</b> points. L\'autre, ' + coul('D′', FAUX) + ', est du même côté de (AC) que B : ' +
        'ABCD′ est un quadrilatère <b>croisé</b>, pas un parallélogramme.</div>');
      ligneTxt(l, 'Le bon point est celui qui est <b>de l\'autre côté de la diagonale [AC]</b> ' +
        'par rapport à B.');
    }
    function lignesDiagonales(l) {
      if (phase >= 1) ligneTxt(l, 'On trace la diagonale ' + coul('[AC]', DIAG1) + '.');
      if (phase >= 2) ligneTxt(l, 'On place son milieu ' + coul('O', NEUF) + ' : ' +
        coul('OA = OC = ' + fr(len(sub(P(0), O()))), DIAG1) + '.');
      if (phase >= 3) ligneTxt(l, 'On trace la demi-droite ' + coul('[BO)', DIAG2) +
        ' : l\'autre diagonale est dessus.');
      if (phase >= 4) ligneTxt(l, 'Au compas, pointe sur O, on reporte ' +
        coul('OB = ' + fr(len(sub(P(1), O()))), DIAG2) + ' de l\'autre côté de O.');
      if (phase >= 5) ligneTxt(l, coul('D', NEUF) + ' est là : ' + coul('OD = OB', DIAG2) +
        '. C\'est le symétrique de B par rapport à O.');
    }
    function lignesParalleles(l) {
      if (phase >= 1) ligneTxt(l, 'On pose un bord de l\'équerre le long de ' + coul('(BC)', PAIR2) +
        ', et la règle contre son autre bord.');
      if (phase >= 2) ligneTxt(l, 'On tient la règle et on fait glisser l\'équerre jusqu\'à A : ' +
        'on trace la ' + coul('parallèle à (BC) passant par A', PAIR2) + '.');
      if (phase >= 3) ligneTxt(l, 'On recommence avec ' + coul('(AB)', PAIR1) + ' : équerre le long ' +
        'de (AB), règle contre l\'équerre.');
      if (phase >= 4) ligneTxt(l, 'On glisse jusqu\'à C et on trace la ' +
        coul('parallèle à (AB) passant par C', PAIR1) + '.');
      if (phase >= 5) ligneTxt(l, coul('D', NEUF) + ' est à l\'intersection des deux parallèles : ' +
        coul('(AD) // (BC)', PAIR2) + ' et ' + coul('(CD) // (AB)', PAIR1) + '.');
    }

    var dernier = null;
    function ecrire() {
      var cle = [methode, phase, aplati(), d2SurB()]
        .concat([0, 1, 2].map(function (i) { return P(i).join(','); })).join('|');
      if (cle === dernier) return;
      dernier = cle;
      var l = ['<div class="props-name">' + TITRES[methode] + '</div>'];
      if (aplati()) {
        l.push('<div class="calc-warn">A, B et C sont presque alignés : on ne peut pas construire ' +
               'de parallélogramme. Écarte un sommet.</div>');
        panneau.innerHTML = l.join('');
        return;
      }
      if (phase === 0) {
        ligneTxt(l, 'On connaît A, B et C. Où placer D pour que ABCD soit un parallélogramme ? ' +
          'Clique sur <b>Suivante</b>.');
      }
      if (methode === 1) lignesCompas(l);
      else if (methode === 2) lignesDiagonales(l);
      else lignesParalleles(l);
      if (phase >= FIN[methode]) {
        var d = Dp();
        l.push('<div class="calc-result">ABCD est un parallélogramme : AB = DC = ' +
               fr(len(sub(P(2), d))) + ' et BC = AD = ' + fr(len(sub(P(0), d))) + '.</div>');
        if (methode !== 1) {
          ligneTxt(l, 'Essaie une autre méthode : elle donne le <b>même</b> point D.');
        }
      }
      if (methode === 1 && phase >= 6) lignesPiege(l);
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
      var ok = !aplati();
      var m1 = ok && methode === 1, m2 = ok && methode === 2, m3 = ok && methode === 3;
      var fini = ok && phase >= FIN[methode];

      show(ptD, fini); show(nomD, fini);
      show(fond, fini);
      show(coteAD.trait, fini); show(coteCD.trait, fini);

      /* ---- ① ---- */
      show(ecartBC, m1 && (phase === 1 || phase === 2));
      show(labBC, m1 && (phase === 1 || phase === 2));
      show(arcA, m1 && phase >= 2);
      show(rayonA, m1 && phase === 2);
      show(labRayonA, m1 && phase === 2 && p1.arcA > 0.1);
      show(ecartAB, m1 && (phase === 3 || phase === 4));
      show(labAB, m1 && (phase === 3 || phase === 4));
      show(arcC, m1 && phase >= 4);
      show(rayonC, m1 && phase === 4);
      show(labRayonC, m1 && phase === 4 && p1.arcC > 0.1);
      cochesCotes.forEach(function (c) { show(c, m1 && phase >= 5); });
      var piege = m1 && phase >= 6;
      show(cercleA, piege); show(cercleC, piege);
      show(ptD2, piege && !d2SurB()); show(nomD2, piege && !d2SurB());
      show(fauxAD, piege && !d2SurB()); show(fauxCD, piege && !d2SurB());

      /* ---- ② ---- */
      show(diagAC.trait, m2 && phase >= 1);
      show(ptO, m2 && phase >= 2); show(nomO, m2 && phase >= 2);
      cochesAC.forEach(function (c) { show(c, m2 && phase >= 2); });
      show(demiDroite.trait, m2 && phase >= 3);
      show(ecartOB, m2 && phase === 4);
      show(arcO, m2 && phase >= 4);
      cochesBD.forEach(function (c) { show(c, m2 && phase >= 5); });

      /* ---- ③ ---- */
      show(appuiBC, m3 && phase >= 1);
      show(regle1, m3 && (phase === 1 || phase === 2));
      show(equerre1, m3 && (phase === 1 || phase === 2));
      show(para1.trait, m3 && phase >= 2);
      show(appuiAB, m3 && phase >= 3);
      show(regle2, m3 && (phase === 3 || phase === 4));
      show(equerre2, m3 && (phase === 3 || phase === 4));
      show(para2.trait, m3 && phase >= 4);
      show(couleurAD, m3 && phase >= 5);
      show(couleurCD, m3 && phase >= 5);

      marque('m1', methode === 1); marque('m2', methode === 2); marque('m3', methode === 3);
      ecrire();
      board.update();
    }

    S.forEach(function (p) {
      p.on('drag', function () {
        p.setPosition(JXG.COORDS_BY_USER, [Math.round(p.X() * 2) / 2, Math.round(p.Y() * 2) / 2]);
        rafraichir();
      });
    });

    /* ==================================================================== */
    /* Les étapes : chacune règle un état ABSOLU                              */
    /* ==================================================================== */
    var anim = mv.createAnimator();

    // Remise à zéro de la méthode courante. Elle ne touche PAS à l'animateur :
    // c'est elle que « Précédent » rappelle avant de rejouer les étapes vues.
    function remettre() {
      phase = 0;
      p1.arcA = 0; p1.arcC = 0; p2.arcO = 0; p3.g1 = 0; p3.g2 = 0;
      [coteAD, coteCD, diagAC, demiDroite, para1, para2].forEach(function (t) { t.prog.v = 0; });
      dernier = null;
      rafraichir();
    }
    // La dernière étape de construction : D apparaît, puis ses deux côtés.
    function fermer(p) {
      phase = FIN[methode];
      coteAD.prog.v = p; coteCD.prog.v = p;
      rafraichir();
    }

    function etapesCompas() {
      return [
        { dur: 300, step: function () { phase = 1; rafraichir(); } },
        { dur: 1000, step: function (p) { phase = 2; p1.arcA = p; rafraichir(); } },
        { dur: 300, step: function () { phase = 3; p1.arcA = 1; rafraichir(); } },
        { dur: 1000, step: function (p) { phase = 4; p1.arcC = p; rafraichir(); } },
        { dur: 700, step: function (p) { p1.arcC = 1; fermer(p); } },
        { dur: 300, step: function () { phase = 6; rafraichir(); } }
      ];
    }
    function etapesDiagonales() {
      return [
        { dur: 600, step: function (p) { phase = 1; diagAC.prog.v = p; rafraichir(); } },
        { dur: 300, step: function () { phase = 2; diagAC.prog.v = 1; rafraichir(); } },
        { dur: 800, step: function (p) { phase = 3; demiDroite.prog.v = p; rafraichir(); } },
        { dur: 1000, step: function (p) { phase = 4; p2.arcO = p; rafraichir(); } },
        { dur: 700, step: function (p) { p2.arcO = 1; fermer(p); } }
      ];
    }
    // Un glissement, puis un tracé : l'équerre arrive d'abord, le crayon ensuite.
    function glisseEtTrace(p, cle, droite) {
      p3[cle] = Math.min(1, p / 0.6);
      droite.prog.v = Math.max(0, (p - 0.6) / 0.4);
    }
    function etapesParalleles() {
      return [
        { dur: 300, step: function () { phase = 1; p3.g1 = 0; rafraichir(); } },
        { dur: 1600, step: function (p) { phase = 2; glisseEtTrace(p, 'g1', para1); rafraichir(); } },
        { dur: 300, step: function () { phase = 3; p3.g2 = 0; rafraichir(); } },
        { dur: 1600, step: function (p) { phase = 4; glisseEtTrace(p, 'g2', para2); rafraichir(); } },
        { dur: 700, step: function (p) { fermer(p); } }
      ];
    }

    function lancer(m) {
      methode = m;
      remettre();
      anim.runSteps(m === 1 ? etapesCompas() : m === 2 ? etapesDiagonales() : etapesParalleles(),
        remettre);
    }

    /* ==================================================================== */
    /* Contrôles                                                             */
    /* ==================================================================== */
    var r = mv.addControls([
      { type: 'button', id: 'm1', label: '① Au compas', onClick: function () { lancer(1); } },
      { type: 'button', id: 'm2', label: '② Par les diagonales', onClick: function () { lancer(2); } },
      { type: 'button', id: 'm3', label: '③ Par les parallèles', onClick: function () { lancer(3); } },
      { type: 'button', id: 'rejouer', label: '↺ Recommencer', onClick: function () { lancer(methode); } }
    ]) || {};
    for (var k in r) refs[k] = r[k];

    mv.extras.appendChild(panneau);

    lancer(1);
  }
});
