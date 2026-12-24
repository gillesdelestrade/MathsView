/*
 * Patrons du prisme droit et du cylindre (5ème).
 *
 * ---------------------------------------------------------------------------
 * Le patron se plie VRAIMENT
 * ---------------------------------------------------------------------------
 * Rien n'est dessiné à la main. Le patron est une surface posée dans le plan de
 * face (z = 0) : il y est donc en VRAIE GRANDEUR, comme sur la feuille. Chaque
 * face tourne ensuite autour de sa charnière, vers l'arrière, et la figure est
 * la projection en perspective cavalière de ce qu'on obtient :
 *
 *              x' = x + z × k × cos(a)         y' = y + z × k × sin(a)
 *
 * Un seul nombre, le pliage s, règle tout :
 *      s de 0 à 1   les faces latérales s'enroulent autour de la base ;
 *      s de 1 à 2   les deux bases se rabattent.
 *
 * PRISME. La base est un polygone (x ; z) dont le premier côté est sur l'axe
 * des x. La face latérale n° 0, posée sur ce côté, ne bouge pas ; les autres
 * s'y accrochent en chaîne, à droite et à gauche. À plat elles sont alignées ;
 * pliées, chacune a tourné de l'angle que fait son côté dans la base. Entre
 * les deux, on multiplie cet angle par s. La largeur d'une face est celle
 * qu'indique le PATRON : si elle ne vaut pas le côté de la base, la chaîne ne
 * se referme pas — c'est ainsi que les faux patrons se trahissent, sans qu'on
 * ait rien à truquer.
 *
 * CYLINDRE. Le rectangle se courbe : à l'enroulement s il épouse un cercle de
 * rayon r / s (infini à plat, r à la fin). S'il n'a pas pour longueur le
 * périmètre du disque, il ne fait pas le tour.
 *
 * Une fois le solide fermé, les arêtes cachées passent en pointillés : une
 * arête est cachée quand les deux faces qui la bordent tournent le dos au
 * regard (même règle que dans la leçon « Perspective cavalière »).
 */
MathsView.register({
  id: 'patrons-prisme-cylindre',
  title: 'Patrons du prisme droit et du cylindre',
  level: '5eme',
  category: 'geometrie',
  subcategory: 'Géométrie dans l\'espace',
  theme: 'Espace — patrons du pavé, du prisme droit et du cylindre',
  exercices: ['patrons-prisme-cylindre'],
  description:
    'Un <strong>patron</strong> est une surface plane qui, pliée, donne le solide. ' +
    'Choisis un solide, puis clique sur <strong>Suivante</strong> pour le voir se refermer — ' +
    'ou glisse le curseur <strong>Pliage</strong> à ta vitesse.' +
    '<br>Les traits de <strong>même couleur</strong> sont ceux qui viennent se coller.' +
    '<br><strong>Vrai ou faux patron ?</strong> Fais ton pronostic, puis plie pour vérifier.',
  notes:
    '<p><strong>Un patron</strong> d\'un solide est une figure plane qui, après pliage, ' +
    'recouvre exactement le solide : <em>sans trou et sans chevauchement</em>. Un même solide ' +
    'a plusieurs patrons.</p>' +
    '<p><strong>Prisme droit.</strong> Son patron est formé de :</p>' +
    '<ul>' +
    '<li><strong>deux bases</strong> superposables (deux polygones identiques) ;</li>' +
    '<li>autant de <strong>rectangles</strong> que la base a de côtés. Ils ont tous la même ' +
    'hauteur — celle du prisme — et chacun a pour largeur un côté de la base.</li>' +
    '</ul>' +
    '<p>Mis bout à bout, les rectangles forment un grand rectangle dont la longueur est le ' +
    '<strong>périmètre de la base</strong>.</p>' +
    '<p>Le <strong>pavé droit</strong> est un prisme dont la base est un rectangle.</p>' +
    '<p><strong>Cylindre de révolution.</strong> Son patron est formé de <strong>deux ' +
    'disques</strong> superposables et d\'<strong>un rectangle</strong>. Une dimension du ' +
    'rectangle est la hauteur du cylindre ; l\'autre est le périmètre du disque : ' +
    '\\( 2 \\times \\pi \\times r \\).</p>' +
    '<p><strong>Pour vérifier un patron</strong> : compter les faces, vérifier que les deux ' +
    'bases ne sont pas du même côté, et que les longueurs qui se collent sont égales.</p>',
  board: { boundingbox: [-8.5, 6.4, 8.5, -6.35], keepaspectratio: true, axis: false },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Patrons du prisme droit et du cylindre',
    figures: [{
      legende: 'Patron d\'un prisme droit.',
      boundingbox: [-3.6, 6.6, 9.6, -3.6],
      largeur: 40, hauteur: 28,
      dessine: function (board) {
        function plein(pts, col) {
          board.create('polygon', pts, { fillColor: col, fillOpacity: .4,
            borders: { strokeColor: '#334155', strokeWidth: 1.4 }, vertices: { visible: false },
            highlight: false, fixed: true });
        }
        plein([[-3, 0], [0, 0], [0, 3], [-3, 3]], '#93c5fd');
        plein([[0, 0], [4, 0], [4, 3], [0, 3]], '#93c5fd');
        plein([[4, 0], [9, 0], [9, 3], [4, 3]], '#93c5fd');
        plein([[0, 3], [4, 3], [0, 6]], '#fcd34d');
        plein([[0, 0], [4, 0], [0, -3]], '#fcd34d');
        function mot(x, y, s) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 10,
            color: '#334155', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        }
        mot(-1.5, 1.5, '3'); mot(2, 1.5, '4'); mot(6.5, 1.5, '5');
      }
    }, {
      legende: 'Patron d\'un cylindre.',
      boundingbox: [-5, 4.4, 5, -3.4],
      largeur: 40, hauteur: 28,
      dessine: function (board) {
        board.create('polygon', [[-3.77, -1], [3.77, -1], [3.77, 1], [-3.77, 1]], {
          fillColor: '#93c5fd', fillOpacity: .4, borders: { strokeColor: '#334155', strokeWidth: 1.4 },
          vertices: { visible: false }, highlight: false, fixed: true });
        function disque(cy) {
          var xs = [], ys = [];
          for (var i = 0; i <= 48; i++) { xs.push(1.2 * Math.cos(i * Math.PI / 24)); ys.push(cy + 1.2 * Math.sin(i * Math.PI / 24)); }
          board.create('curve', [xs, ys], { strokeColor: '#ea580c', strokeWidth: 1.8,
            fillColor: '#fcd34d', fillOpacity: .4, highlight: false, fixed: true });
        }
        disque(2.2); disque(-2.2);
        board.create('segment', [[-3.77, 1], [3.77, 1]], { strokeColor: '#ea580c', strokeWidth: 2.4, fixed: true, highlight: false });
        board.create('segment', [[0, 2.2], [1.2, 2.2]], { strokeColor: '#334155', strokeWidth: 1.2, fixed: true, highlight: false });
        board.create('text', [0.6, 2.55, 'r'], { anchorX: 'middle', anchorY: 'middle', fontSize: 10, cssStyle: 'font-weight:700', fixed: true, highlight: false });
        board.create('text', [0, 0, '2 × π × r'], { anchorX: 'middle', anchorY: 'middle', fontSize: 10, color: '#c2410c', cssStyle: 'font-weight:700', fixed: true, highlight: false });
      }
    }],
    points: [
      'Un <b>patron</b> est une figure plane qui, pliée, donne le solide : sans trou ni chevauchement.',
      '<b>Prisme droit</b> : 2 bases superposables et un rectangle par côté de la base, tous de la hauteur du prisme.',
      'La largeur de chaque rectangle est un côté de la base ; bout à bout, ils mesurent le <b>périmètre de la base</b>.',
      '<b>Cylindre</b> : 2 disques et un rectangle de dimensions la hauteur et <b>2 × π × r</b>.',
      'Les deux bases ne sont jamais du même côté des rectangles.'
    ],
    exemples: [
      'Prisme de hauteur 3 cm, base triangle 3-4-5 : trois rectangles 3 × 3, 4 × 3 et 5 × 3.',
      'Cylindre de rayon 2 cm et de hauteur 5 cm : rectangle de 5 cm sur 2 × π × 2 ≈ 12,6 cm.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Palette                                                              */
    /* ==================================================================== */
    var INK = '#334155';
    var LATERAL = '#93c5fd';
    var BASE = '#fcd34d';
    var COULEURS = ['#ea580c', '#059669', '#db2777', '#0891b2', '#ca8a04'];   // les côtés qui se collent
    var COUTURE = '#7c3aed';       // les deux bords qui ferment le tour
    var MESURE = '#dc2626';

    function fr(v) { return (Math.round(v * 100) / 100).toString().replace('.', ','); }
    function coul(t, c) { return '<b style="color:' + c + '">' + t + '</b>'; }

    /* ==================================================================== */
    /* État                                                                 */
    /* ==================================================================== */
    var solide = 'prisme';     // 'pave' | 'prisme' | 'cylindre' | 'faux'
    var base = 'triangle';     // pour le prisme : 'triangle' | 'trapeze' | 'pentagone'
    var faux = 'A';            // pour « vrai ou faux » : 'A' | 'B' | 'C' | 'D'
    var haut = 3;              // la hauteur du solide
    var rayon = 1.2;           // le rayon du cylindre
    var pli = 0;               // le pliage, de 0 (à plat) à 2 (fermé)
    var phase = 0;

    /* ==================================================================== */
    /* Le modèle : ce que le patron CONTIENT                                 */
    /* ==================================================================== */
    var K = 0.5;                                   // réduction des fuyantes
    var ZOOM = 1.2;                                // grossissement du dessin
    function pentagone() {
      var pts = [[0, 0], [2, 0]], a = 0;
      for (var i = 1; i < 4; i++) {
        a += 2 * Math.PI / 5;
        pts.push([pts[i][0] + 2 * Math.cos(a), pts[i][1] + 2 * Math.sin(a)]);
      }
      return pts;
    }
    var BASES = {
      pave:      [[0, 0], [4, 0], [4, 2], [0, 2]],
      triangle:  [[0, 0], [4, 0], [0, 3]],                       // triangle rectangle 3-4-5
      trapeze:   [[0, 0], [5, 0], [3.5, 2], [1.5, 2]],            // côtés 5 ; 2,5 ; 2 ; 2,5
      pentagone: pentagone()                                      // régulier, de côté 2
    };
    var NOM_BASE = { pave: 'rectangle', triangle: 'triangle', trapeze: 'trapèze', pentagone: 'pentagone' };

    function prisme(V, options) {
      var n = V.length, o = options || {}, j;
      var m = { type: 'prisme', V: V, n: n, h: haut, angle: Math.PI / 4, alpha: [], cote: [] };
      for (j = 0; j < n; j++) {
        var q = V[(j + 1) % n], a = Math.atan2(q[1] - V[j][1], q[0] - V[j][0]);
        m.alpha.push(a < -1e-9 ? a + 2 * Math.PI : a);
        m.cote.push(Math.hypot(q[0] - V[j][0], q[1] - V[j][1]));
      }
      m.larg = o.larg || m.cote.slice();           // la largeur des rectangles DU PATRON
      m.nG = Math.floor((n - 1) / 2);              // rectangles accrochés à gauche du n° 0
      m.nD = n - 1 - m.nG;                         // … et à droite
      // les rectangles tels qu'on les lit sur le patron, de gauche à droite
      m.ordre = [];
      for (j = m.nD + 1; j < n; j++) m.ordre.push(j);
      for (j = 0; j <= m.nD; j++) m.ordre.push(j);
      m.somme = m.ordre.map(function (k) { return fr(m.larg[k]); }).join(' + ');
      m.bases = o.bases || [{ face: 0, haut: true }, { face: 0, haut: false }];
      return m;
    }
    function cylindre(part) {
      return { type: 'cylindre', r: rayon, h: haut, angle: Math.PI / 2,
               L: 2 * Math.PI * rayon * (part || 1) };
    }

    var memoM = { cle: null, m: null };
    function modele() {
      var cle = [solide, base, faux, haut, rayon].join('|');
      if (memoM.cle === cle) return memoM.m;
      var m;
      if (solide === 'cylindre') m = cylindre();
      else if (solide === 'pave') m = prisme(BASES.pave);
      else if (solide === 'prisme') m = prisme(BASES[base]);
      // A : un vrai patron, mais les bases ne sont pas sur le même rectangle
      else if (faux === 'A') m = prisme(BASES.triangle, { bases: [{ face: 0, haut: true }, { face: 1, haut: false }] });
      // B : un rectangle n'a pas la largeur du côté qu'il doit longer
      else if (faux === 'B') m = prisme(BASES.triangle, { larg: [4, 4, 3] });
      // C : les deux bases du même côté
      else if (faux === 'C') m = prisme(BASES.pave, { bases: [{ face: 0, haut: true }, { face: 2, haut: true }] });
      // D : le rectangle est trop court pour faire le tour du disque
      else m = cylindre(0.75);
      m.nomBase = solide === 'pave' ? 'pave' : solide === 'prisme' ? base : faux === 'C' ? 'pave' : 'triangle';
      m.valide = estPatron(m);
      memoM.cle = cle; memoM.m = m;
      return m;
    }

    /* ==================================================================== */
    /* Le pliage                                                            */
    /* ==================================================================== */
    // Les faces latérales du prisme à l'enroulement t : pour chacune, ses deux
    // pieds A et B dans le plan (x ; z) et la direction phi de A vers B.
    function chaine(m, t) {
      var f = [], j, phi;
      f[0] = { A: [0, 0], B: [m.larg[0], 0], phi: 0 };
      for (j = 1; j <= m.nD; j++) {
        phi = t * m.alpha[j];
        f[j] = { A: f[j - 1].B, phi: phi,
                 B: [f[j - 1].B[0] + m.larg[j] * Math.cos(phi), f[j - 1].B[1] + m.larg[j] * Math.sin(phi)] };
      }
      for (j = m.n - 1; j > m.nD; j--) {
        phi = t * (m.alpha[j] - 2 * Math.PI);
        var suivante = f[(j + 1) % m.n];
        f[j] = { B: suivante.A, phi: phi,
                 A: [suivante.A[0] - m.larg[j] * Math.cos(phi), suivante.A[1] - m.larg[j] * Math.sin(phi)] };
      }
      return f;
    }
    // Une base accrochée au bord (haut ou bas) de la face j, rabattue de theta.
    function baseEn3D(m, f, b, theta) {
      var j = b.face, dx = Math.cos(m.alpha[j]), dz = Math.sin(m.alpha[j]), F = f[j];
      return m.V.map(function (v) {
        var ux = v[0] - m.V[j][0], uz = v[1] - m.V[j][1];
        var s = ux * dx + uz * dz, w = -ux * dz + uz * dx;        // le long du côté, et vers l'intérieur
        return [F.A[0] + s * Math.cos(F.phi) - w * Math.sin(theta) * Math.sin(F.phi),
                b.haut ? m.h + w * Math.cos(theta) : -w * Math.cos(theta),
                F.A[1] + s * Math.sin(F.phi) + w * Math.sin(theta) * Math.cos(F.phi)];
      });
    }
    // Le rectangle du cylindre à l'enroulement t : le point d'abscisse s.
    function enroule(m, s, y, t) {
      if (t < 1e-6) return [s, y, 0];
      var rho = m.r / t, a = s / rho;
      return [rho * Math.sin(a), y, rho * (1 - Math.cos(a))];
    }
    function disqueEn3D(m, enHaut, theta) {
      var pts = [], N = 60, c = Math.cos(theta), s = Math.sin(theta);
      for (var i = 0; i <= N; i++) {
        var a = 2 * Math.PI * i / N - Math.PI / 2, u = m.r * Math.cos(a), w = m.r + m.r * Math.sin(a);
        pts.push([u, enHaut ? m.h + w * c : -w * c, w * s]);
      }
      return pts;
    }

    // Le patron se referme-t-il ? On plie, et on regarde.
    function estPatron(m) {
      if (m.type === 'cylindre') return Math.abs(m.L - 2 * Math.PI * m.r) < 1e-9;
      var f = chaine(m, 1), j;
      for (j = 0; j < m.n; j++) {
        if (Math.hypot(f[j].A[0] - m.V[j][0], f[j].A[1] - m.V[j][1]) > 1e-9) return false;
        var q = m.V[(j + 1) % m.n];
        if (Math.hypot(f[j].B[0] - q[0], f[j].B[1] - q[1]) > 1e-9) return false;
      }
      return m.bases.length === 2 && m.bases[0].haut !== m.bases[1].haut;
    }

    /* ==================================================================== */
    /* La figure : tout ce qu'il y a à tracer pour le pliage courant         */
    /* ==================================================================== */
    var VIDE = [[0, 0]];
    var memoF = { cle: null, f: null };

    function figure() {
      var m = modele();
      var cle = [solide, base, faux, haut, rayon, pli].join('|');
      if (memoF.cle === cle) return memoF.f;

      var t = Math.min(pli, 1), theta = Math.max(pli - 1, 0) * Math.PI / 2;
      var ferme = pli >= 2 - 1e-9 && m.valide;        // solide fermé : on passe aux pointillés
      var ca = K * Math.cos(m.angle), sa = K * Math.sin(m.angle);
      var F = { m: m, ferme: ferme, lat: [], bases: [], surface: null, plein: [], cache: [],
                coul: COULEURS.map(function () { return []; }), couture: [], coutureCachee: [],
                generatrices: [], cotes: [], hauteur: null, barre: null, rayon: null };
      var ox, oy = -m.h / 2;
      function P(p) { return [ZOOM * (p[0] + ox + p[2] * ca), ZOOM * (p[1] + oy + p[2] * sa)]; }
      function trait(liste, p, q) { liste.push(P(p), P(q), [NaN, NaN]); }
      // une ligne brisée d'un seul tenant (pour que les pointillés soient réguliers)
      function suite(liste, pts) { pts.forEach(function (q) { liste.push(P(q)); }); liste.push([NaN, NaN]); }
      F.gauche = 0; F.droite = 0;

      if (m.type === 'prisme') {
        var gauche = 0, droite = m.larg[0], j, i;
        for (j = 1; j <= m.nD; j++) droite += m.larg[j];
        for (j = m.n - 1; j > m.nD; j--) gauche -= m.larg[j];
        ox = -(gauche + droite) / 2;
        var f = chaine(m, t);
        // une face tourne-t-elle le dos au regard ? (solide fermé seulement)
        var dos = m.alpha.map(function (a) { return -ca * Math.sin(a) - Math.cos(a) >= -1e-9; });
        var jG = m.nG ? m.nD + 1 : 0, jD = m.nD;

        for (j = 0; j < m.n; j++) {
          var A0 = [f[j].A[0], 0, f[j].A[1]], B0 = [f[j].B[0], 0, f[j].B[1]];
          var A1 = [f[j].A[0], m.h, f[j].A[1]], B1 = [f[j].B[0], m.h, f[j].B[1]];
          F.lat.push([A0, B0, B1, A1].map(P));
          if (ferme) {
            trait(F.plein, A1, B1);
            trait(dos[j] ? F.cache : F.plein, A0, B0);
            // l'arête verticale au pied A : entre la face j et la précédente
            var prec = (j + m.n - 1) % m.n, cachee = dos[j] && dos[prec];
            if (j === jG && m.n > 1) trait(cachee ? F.coutureCachee : F.couture, A0, A1);
            else trait(cachee ? F.cache : F.plein, A0, A1);
          } else {
            trait(F.plein, A0, B0); trait(F.plein, A1, B1);
            if (j === jG) trait(F.couture, A0, A1); else trait(F.plein, A0, A1);
            if (j === jD) trait(F.couture, B0, B1);
          }
        }
        m.bases.forEach(function (b) {
          var pts = baseEn3D(m, f, b, theta);
          F.bases.push(pts.map(P));
          if (ferme) return;                         // ses côtés sont déjà ceux des rectangles
          for (i = 0; i < m.n; i++) {
            if (i === b.face) continue;
            trait(F.coul[i], pts[i], pts[(i + 1) % m.n]);
            // le bord du rectangle que ce côté vient longer
            var y = b.haut ? m.h : 0;
            trait(F.coul[i], [f[i].A[0], y, f[i].A[1]], [f[i].B[0], y, f[i].B[1]]);
          }
        });
        // les mesures, lisibles sur le patron à plat
        for (j = 0; j < m.n; j++) {
          F.cotes.push({ p: P([(f[j].A[0] + f[j].B[0]) / 2, 0.38, 0]), t: fr(m.larg[j]) });
        }
        // sur un patron à juger, il faut aussi les côtés de la base
        if (solide === 'faux') {
          var b0 = m.bases[0], plat = baseEn3D(m, chaine(m, 0), b0, 0);
          var gx = 0, gy = 0;
          plat.forEach(function (q) { gx += q[0] / m.n; gy += q[1] / m.n; });
          for (i = 0; i < m.n; i++) {
            if (i === b0.face) continue;
            var q1 = plat[i], q2 = plat[(i + 1) % m.n];
            var mx = (q1[0] + q2[0]) / 2, my = (q1[1] + q2[1]) / 2, d = Math.hypot(mx - gx, my - gy);
            F.cotes.push({ p: P([mx + 0.36 * (mx - gx) / d, my + 0.36 * (my - gy) / d, 0]), t: fr(m.cote[i]) });
          }
        }
        F.gauche = gauche; F.droite = droite;
      } else {
        ox = 0;
        var N = 72, demi = m.L / 2, hautPts = [], basPts = [], k, s;
        for (k = 0; k <= N; k++) {
          s = -demi + m.L * k / N;
          hautPts.push(enroule(m, s, m.h, t)); basPts.push(enroule(m, s, 0, t));
        }
        F.surface = hautPts.map(P).concat(basPts.map(P).reverse());
        var visible = function (s) { var a = s / m.r; return Math.cos(a) + ca * Math.sin(a) > 0; };
        if (ferme) {
          suite(F.plein, hautPts);
          // le cercle du bas : devant en trait plein, derrière en pointillés
          var morceau = [basPts[0]], vu = visible(-demi + m.L * 0.5 / N);
          for (k = 0; k < N; k++) {
            var v = visible(-demi + m.L * (k + 0.5) / N);
            if (v !== vu) { suite(vu ? F.plein : F.cache, morceau); morceau = [basPts[k]]; vu = v; }
            morceau.push(basPts[k + 1]);
          }
          suite(vu ? F.plein : F.cache, morceau);
        } else {
          suite(F.coul[0], hautPts);
          suite(F.coul[0], basPts);
        }
        if (ferme) {
          // les deux génératrices du contour apparent
          var a1 = Math.atan2(1, -ca);
          [a1, a1 - Math.PI].forEach(function (a) {
            trait(F.plein, enroule(m, a * m.r, 0, 1), enroule(m, a * m.r, m.h, 1));
          });
          trait(F.coutureCachee, basPts[0], hautPts[0]);
        } else {
          for (k = 4; k < N; k += 4) trait(F.generatrices, basPts[k], hautPts[k]);
          trait(F.couture, basPts[0], hautPts[0]);
          trait(F.couture, basPts[N], hautPts[N]);
        }
        [true, false].forEach(function (enHaut) {
          var d = disqueEn3D(m, enHaut, theta);
          F.bases.push(d.map(P));
          if (!ferme) suite(F.coul[0], d);
        });
        F.cotes.push({ p: P([0, 0.38, 0]), t: (m.valide ? '2 × π × ' + fr(m.r) + ' ≈ ' : '') + fr(m.L) });
        F.rayon = { seg: [P([0, m.h + m.r, 0]), P([m.r, m.h + m.r, 0])],
                    p: P([m.r / 2, m.h + m.r + 0.3, 0]), t: 'r = ' + fr(m.r) };
        F.gauche = -demi; F.droite = demi;
      }
      F.hauteur = { p: P([F.gauche + 0.62, m.h / 2, 0]), t: 'h = ' + fr(m.h) };
      // la barre qui mesure, bout à bout, tous les rectangles
      var yb = m.h - 0.45;
      F.barre = { seg: [P([F.gauche, yb, 0]), P([F.droite, yb, 0]), [NaN, NaN],
                        P([F.gauche, yb - 0.15, 0]), P([F.gauche, yb + 0.15, 0]), [NaN, NaN],
                        P([F.droite, yb - 0.15, 0]), P([F.droite, yb + 0.15, 0])],
                  p: P([(F.gauche + F.droite) / 2, yb - 0.38, 0]),
                  t: m.type === 'prisme'
                    ? m.somme + ' = ' + fr(m.larg.reduce(function (a, b) { return a + b; }, 0))
                    : 'tour du disque' };
      memoF.cle = cle; memoF.f = F;
      return F;
    }

    /* ==================================================================== */
    /* Les objets du tableau                                                */
    /* ==================================================================== */
    function ligne(nom, ptsFn, style) {
      var c = board.create('curve', [[0], [0]],
        Object.assign({ name: nom, withLabel: false, highlight: false, fixed: true }, style));
      c.updateDataArray = function () {
        var p = ptsFn() || VIDE;
        if (!p.length) p = VIDE;
        this.dataX = p.map(function (q) { return q[0]; });
        this.dataY = p.map(function (q) { return q[1]; });
      };
      return c;
    }
    function ferme(pts) { return pts && pts.length ? pts.concat([pts[0]]) : VIDE; }
    function mot(posFn, txtFn, col, taille) {
      return board.create('text', [function () { return posFn()[0]; }, function () { return posFn()[1]; }, txtFn],
        { fontSize: taille || 14, color: col, cssStyle: 'font-weight:700', anchorX: 'middle',
          anchorY: 'middle', fixed: true, visible: false, highlight: false });
    }
    function show(o, v) {
      v = !!v;
      if (o.__vu === v) return;
      o.__vu = v;
      o.setAttribute({ visible: v });
    }

    var remplissage = { strokeWidth: 0, strokeOpacity: 0 };
    var faces = [0, 1, 2, 3, 4].map(function (j) {
      return ligne('face' + j, function () { return ferme(figure().lat[j]); },
        Object.assign({ fillColor: LATERAL, fillOpacity: 0.32 }, remplissage));
    });
    var surface = ligne('surface', function () { return ferme(figure().surface); },
      Object.assign({ fillColor: LATERAL, fillOpacity: 0.32 }, remplissage));
    var fondBases = [0, 1].map(function (i) {
      return ligne('base' + i, function () { return ferme(figure().bases[i]); },
        Object.assign({ fillColor: BASE, fillOpacity: 0.38 }, remplissage));
    });
    var generatrices = ligne('generatrices', function () { return figure().generatrices; },
      { strokeColor: '#60a5fa', strokeWidth: 1, strokeOpacity: 0.7 });
    var cache = ligne('cache', function () { return figure().cache; }, { strokeColor: INK, strokeWidth: 1.6, dash: 2 });
    var plein = ligne('plein', function () { return figure().plein; }, { strokeColor: INK, strokeWidth: 2 });
    var couleurs = COULEURS.map(function (c, i) {
      return ligne('couleur' + i, function () { return figure().coul[i]; }, { strokeColor: c, strokeWidth: 3.6 });
    });
    var coutureCachee = ligne('coutureCachee', function () { return figure().coutureCachee; },
      { strokeColor: COUTURE, strokeWidth: 2.4, dash: 2 });
    var couture = ligne('couture', function () { return figure().couture; }, { strokeColor: COUTURE, strokeWidth: 3.6 });

    // Les mesures : on ne les lit que sur le patron À PLAT, où tout est en vraie grandeur.
    var cotes = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (j) {
      return mot(function () { var c = figure().cotes[j]; return c ? c.p : [0, 0]; },
        function () { var c = figure().cotes[j]; return c ? c.t : ''; }, INK, 14);
    });
    var coteH = mot(function () { return figure().hauteur.p; }, function () { return figure().hauteur.t; }, INK, 14);
    var traitRayon = ligne('rayon', function () { var r = figure().rayon; return r ? r.seg : VIDE; },
      { strokeColor: INK, strokeWidth: 1.6 });
    var coteR = mot(function () { var r = figure().rayon; return r ? r.p : [0, 0]; },
      function () { var r = figure().rayon; return r ? r.t : ''; }, INK, 14);
    var barre = ligne('barre', function () { return figure().barre.seg; }, { strokeColor: MESURE, strokeWidth: 2 });
    var coteBarre = mot(function () { return figure().barre.p; }, function () { return figure().barre.t; }, MESURE, 14);

    /* ==================================================================== */
    /* Le panneau                                                           */
    /* ==================================================================== */
    var panneau = document.createElement('div');
    panneau.className = 'props-panel';
    function ligneTxt(l, t) { l.push('<div class="calc-line">' + t + '</div>'); }
    var BORDS = coul('bords violets', COUTURE);

    function lignesSolide(l, m) {
      var prismatique = m.type === 'prisme', nb = prismatique ? m.n : 0, nomB = NOM_BASE[m.nomBase];
      var perim = prismatique ? m.larg.reduce(function (a, b) { return a + b; }, 0) : m.L;
      l.push('<div class="props-name">' + (solide === 'pave' ? 'Le pavé droit'
        : prismatique ? 'Le prisme droit à base ' + nomB : 'Le cylindre de révolution') + '</div>');
      if (phase === 0) {
        ligneTxt(l, solide === 'pave'
          ? 'Voici un patron de pavé droit : <b>6 rectangles</b>, superposables deux à deux. Les 4 du ' +
            'milieu feront le tour ; les 2 autres, en jaune, fermeront le dessus et le dessous.'
          : prismatique
          ? 'Voici un patron : <b>2 bases</b> superposables (les ' + nomB + 's jaunes) et <b>' + nb +
            ' rectangles</b>, un par côté de la base.'
          : 'Voici un patron : <b>2 disques</b> superposables et <b>1 rectangle</b>.');
        ligneTxt(l, 'Il est à plat, en vraie grandeur. Clique sur <b>Suivante</b> pour le plier.');
      }
      if (phase >= 1) {
        ligneTxt(l, prismatique
          ? '<b>1.</b> Les rectangles se replient le long de leurs côtés communs : ils font le tour de ' +
            'la base, et les deux ' + BORDS + ' se rejoignent.'
          : '<b>1.</b> Le rectangle s\'enroule : ses deux ' + BORDS + ' se rejoignent.');
      }
      if (phase >= 2) {
        ligneTxt(l, '<b>2.</b> Les deux ' + (prismatique ? 'bases' : 'disques') + ' se rabattent : le ' +
          'solide est fermé. Les arêtes cachées passent en pointillés, comme en perspective cavalière.');
      }
      if (phase >= 3) {
        ligneTxt(l, '<b>3.</b> On rouvre, pour lire les mesures.');
        if (prismatique) {
          ligneTxt(l, 'Tous les rectangles ont la même hauteur : celle du prisme, <b>' + fr(m.h) + ' cm</b>.');
          ligneTxt(l, 'Chacun a pour largeur le côté de la base qu\'il vient longer (même couleur).');
          l.push('<div class="calc-result">Longueur totale = périmètre de la base = ' +
                 m.somme + ' = ' + fr(perim) + ' cm</div>');
        } else {
          ligneTxt(l, 'Le rectangle a pour hauteur celle du cylindre : <b>' + fr(m.h) + ' cm</b>.');
          ligneTxt(l, 'Son autre côté fait exactement le tour du disque (même couleur) :');
          l.push('<div class="calc-result">Longueur = périmètre du disque = 2 × π × ' + fr(m.r) +
                 ' ≈ ' + fr(perim) + ' cm</div>');
        }
      }
    }

    var VERDICT = {
      A: 'Les deux bases ne sont pas accrochées au même rectangle, mais peu importe : l\'une ferme le ' +
         'dessus, l\'autre le dessous. Un solide a plusieurs patrons.',
      B: 'Un rectangle mesure 4 de large, alors que le côté de la base qu\'il doit longer mesure 5 : ' +
         'les deux ' + BORDS + ' ne se rejoignent pas, il reste un trou.',
      C: 'Les deux bases sont du même côté des rectangles : elles se rabattent l\'une sur l\'autre, ' +
         'et le dessous reste ouvert.',
      D: ''
    };
    function lignesFaux(l, m) {
      l.push('<div class="props-name">Patron ' + faux + ' — vrai ou faux ?</div>');
      if (phase === 0) {
        ligneTxt(l, 'Cette figure est-elle le patron d\'un ' + (m.type === 'prisme' ? 'prisme droit' : 'cylindre') +
          ' ? Compte les faces, compare les longueurs, regarde où sont les bases… Fais ton ' +
          'pronostic, puis clique sur <b>Suivante</b> pour plier.');
      }
      if (phase >= 1) ligneTxt(l, '<b>1.</b> On enroule les faces latérales.');
      if (phase >= 2) ligneTxt(l, '<b>2.</b> On rabat les bases.');
      if (phase >= 3) {
        l.push('<div class="calc-result">' + (m.valide ? '✔ C\'est un patron.' : '✘ Ce n\'est pas un patron.') + '</div>');
        ligneTxt(l, faux === 'D'
          ? 'Le rectangle mesure ' + fr(m.L) + ' cm de long, mais le tour du disque vaut 2 × π × ' +
            fr(m.r) + ' ≈ ' + fr(2 * Math.PI * m.r) + ' cm : il ne fait pas le tour.'
          : VERDICT[faux]);
      }
    }

    var dernier = null;
    function ecrire() {
      var cle = [solide, base, faux, haut, rayon, phase].join('|');
      if (cle === dernier) return;
      dernier = cle;
      var l = [], m = modele();
      if (solide === 'faux') lignesFaux(l, m); else lignesSolide(l, m);
      panneau.innerHTML = l.join('');
    }

    /* ==================================================================== */
    /* Mise à jour                                                          */
    /* ==================================================================== */
    var refs = {};
    function marque(id, actif) {
      var b = refs[id];
      if (b && b.classList) b.classList.toggle('active', !!actif);
    }
    function montreCurseur(id, v) {
      var c = refs[id], boite = c && c.parentNode;
      if (boite && boite.style) boite.style.display = v ? '' : 'none';
    }
    function poseCurseur(id, v) {
      var c = refs[id];
      if (!c) return;
      c.value = v;
      if (c.nextSibling) c.nextSibling.textContent = String(v);
    }

    function rafraichir() {
      var F = figure(), m = F.m, prismatique = m.type === 'prisme';
      var aPlat = pli < 1e-9;

      faces.forEach(function (c, j) { show(c, prismatique && j < m.n); });
      show(surface, !prismatique);
      show(generatrices, !prismatique);
      cotes.forEach(function (t, j) { show(t, aPlat && !!F.cotes[j]); });
      show(coteH, aPlat);
      show(traitRayon, aPlat && !!F.rayon); show(coteR, aPlat && !!F.rayon);
      var mesure = aPlat && phase >= 3 && solide !== 'faux';
      show(barre, mesure); show(coteBarre, mesure);

      ['pave', 'prisme', 'cylindre', 'faux'].forEach(function (s) { marque(s, solide === s); });
      ['triangle', 'trapeze', 'pentagone'].forEach(function (b) { marque(b, solide === 'prisme' && base === b); });
      ['A', 'B', 'C', 'D'].forEach(function (f) { marque(f, solide === 'faux' && faux === f); });
      montreCurseur('rayon', !prismatique);
      poseCurseur('pli', Math.round(pli * 50));
      ecrire();
      board.update();
    }

    /* ==================================================================== */
    /* Les étapes : chacune règle un état ABSOLU                             */
    /* ==================================================================== */
    var anim = mv.createAnimator();

    // Remise à zéro. Elle ne touche PAS à l'animateur : c'est elle que
    // « Précédent » rappelle avant de rejouer les étapes déjà vues.
    function remettre() { phase = 0; pli = 0; dernier = null; rafraichir(); }
    function doux(p) { return p * p * (3 - 2 * p); }

    function lancer() {
      remettre();
      var etapes = [
        { dur: 2600, step: function (p) { phase = 1; pli = doux(p); rafraichir(); } },
        { dur: 2000, step: function (p) { phase = 2; pli = 1 + doux(p); rafraichir(); } }
      ];
      etapes.push(solide === 'faux'
        ? { dur: 300, step: function () { phase = 3; pli = 2; rafraichir(); } }
        : { dur: 2600, step: function (p) { phase = 3; pli = 2 - 2 * doux(p); rafraichir(); } });
      anim.runSteps(etapes, remettre);
    }
    function choisir(s, quoi) {
      solide = s;
      if (s === 'prisme' && quoi) base = quoi;
      if (s === 'faux' && quoi) faux = quoi;
      lancer();
    }

    /* ==================================================================== */
    /* Contrôles                                                             */
    /* ==================================================================== */
    var r1 = mv.addControls([
      { type: 'button', id: 'pave', label: 'Pavé', onClick: function () { choisir('pave'); } },
      { type: 'button', id: 'prisme', label: 'Prisme', onClick: function () { choisir('prisme'); } },
      { type: 'button', id: 'cylindre', label: 'Cylindre', onClick: function () { choisir('cylindre'); } },
      { type: 'button', id: 'faux', label: 'Vrai ou faux patron ?', onClick: function () { choisir('faux'); } },
      { type: 'button', id: 'rejouer', label: '↺ Recommencer', onClick: lancer }
    ]) || {};
    var r2 = mv.addControls([
      { type: 'button', id: 'triangle', label: 'Base : triangle', onClick: function () { choisir('prisme', 'triangle'); } },
      { type: 'button', id: 'trapeze', label: 'trapèze', onClick: function () { choisir('prisme', 'trapeze'); } },
      { type: 'button', id: 'pentagone', label: 'pentagone', onClick: function () { choisir('prisme', 'pentagone'); } }
    ]) || {};
    var r2b = mv.addControls([
      { type: 'button', id: 'A', label: 'Patron A', onClick: function () { choisir('faux', 'A'); } },
      { type: 'button', id: 'B', label: 'Patron B', onClick: function () { choisir('faux', 'B'); } },
      { type: 'button', id: 'C', label: 'Patron C', onClick: function () { choisir('faux', 'C'); } },
      { type: 'button', id: 'D', label: 'Patron D', onClick: function () { choisir('faux', 'D'); } }
    ]) || {};
    var r3 = mv.addControls([
      { type: 'slider', id: 'pli', label: 'Pliage (%)', min: 0, max: 100, step: 1, value: 0,
        onInput: function (v) { pli = v / 50; rafraichir(); } },
      { type: 'slider', id: 'haut', label: 'Hauteur', min: 2, max: 4, step: 0.5, value: 3,
        onInput: function (v) { haut = v; dernier = null; rafraichir(); } },
      { type: 'slider', id: 'rayon', label: 'Rayon', min: 0.8, max: 1.4, step: 0.1, value: 1.2,
        onInput: function (v) { rayon = v; dernier = null; rafraichir(); } }
    ]) || {};
    [r1, r2, r2b, r3].forEach(function (r) { for (var c in r) refs[c] = r[c]; });

    mv.extras.appendChild(panneau);
    lancer();
  }
});
