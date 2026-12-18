/*
 * Le rayon de lumière et les ombres (5ème, physique-chimie).
 *
 * Une lampe (source ponctuelle), une balle opaque, un écran, un œil — vus de
 * profil, dans le noir.
 *
 *   Le MODÈLE DU RAYON : la lumière part de la lampe et se propage en ligne
 *   droite ; on la représente par des droites fléchées, de la source vers ce
 *   qu'elle éclaire. Les rayons s'allongent avec le temps.
 *   La balle est opaque : elle arrête les rayons qui la rencontrent. Les deux
 *   RAYONS LIMITES la frôlent ; entre eux, derrière la balle, aucun rayon
 *   n'arrive : c'est le CÔNE D'OMBRE.
 *   La face de la balle que la lumière n'atteint pas est son OMBRE PROPRE ;
 *   la tache sombre sur l'écran, là où il coupe le cône, est l'OMBRE PORTÉE.
 *   L'œil voit la lampe si le segment lampe–œil n'est pas coupé par la balle.
 *
 * La lampe, la balle et l'œil se déplacent à la souris ; deux curseurs règlent
 * la taille de la balle et la distance de l'écran.
 *
 * Figure en pixels (640 × 480). Toute la géométrie est calculée par geo() à
 * partir de l'état (positions, taille, écran, horloge) ; chaque tracé la relit
 * à la mise à jour, sans attribut à changer en cours de route.
 */
MathsView.register({
  id: 'rayon-ombres',
  title: 'Le rayon de lumière et les ombres',
  level: '5eme',
  matiere: 'pc',
  exercices: ['pc-rayon-ombres'],
  category: 'signaux',
  subcategory: 'La lumière',
  theme: 'La lumière va en ligne droite : rayons fléchés, ombre propre, cône d\'ombre et ombre portée derrière une balle opaque',
  description:
    'Dans l\'air, la lumière se propage <strong>en ligne droite</strong>. On la représente par des <strong>rayons</strong> : ' +
    'des droites fléchées, <strong>de la source vers ce qu\'elle éclaire</strong>.' +
    '<br><strong>Regarde.</strong> Les rayons partent de la lampe. La balle, <strong>opaque</strong>, arrête ceux qui la rencontrent : ' +
    'derrière elle se forme un <strong>cône d\'ombre</strong>, qui dessine une <strong>ombre portée</strong> sur l\'écran.' +
    '<br><strong>Déplace</strong> la lampe, la balle ou l\'œil à la souris, change la taille de la balle et la distance de l\'écran : ' +
    'que devient l\'ombre ? Quand l\'œil voit-il encore la lampe ?',
  notes:
    '<ul>' +
    '<li><strong>Propagation rectiligne.</strong> Dans un milieu transparent et homogène (l\'air, l\'eau, le verre, le vide), ' +
    'la lumière se propage en ligne droite.</li>' +
    '<li><strong>Le rayon de lumière</strong> est un <strong>modèle</strong> : une droite munie d\'une flèche qui indique le ' +
    '<strong>sens de propagation</strong>, de la source vers l\'objet éclairé (ou vers l\'œil).</li>' +
    '<li><strong>Un objet opaque</strong> ne laisse pas passer la lumière. Éclairé, il a une face éclairée et une face sombre : ' +
    'son <strong>ombre propre</strong>.</li>' +
    '<li><strong>Le cône d\'ombre</strong> est la zone de l\'espace, derrière l\'objet, où la lumière de la source n\'arrive pas. ' +
    'Il est délimité par les rayons qui frôlent l\'objet : les <strong>rayons limites</strong>.</li>' +
    '<li><strong>L\'ombre portée</strong> est la zone sombre qui apparaît sur un écran placé derrière l\'objet : c\'est la partie ' +
    'de l\'écran située dans le cône d\'ombre. Elle a la forme de l\'objet.</li>' +
    '<li><strong>Sa taille</strong> dépend des distances : elle grandit quand on approche la source de l\'objet ou quand on éloigne l\'écran.</li>' +
    '<li><strong>Dans le cône d\'ombre</strong>, on ne voit plus la source : la droite qui la joint à l\'œil est coupée par l\'objet. ' +
    'C\'est ce qui se passe pendant une éclipse de Soleil, quand on se trouve dans l\'ombre de la Lune.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Le rayon de lumière et les ombres',
    figures: [{
      legende: 'Les rayons limites frôlent la balle et délimitent le cône d\'ombre.',
      boundingbox: [0, 210, 320, 0],
      keepaspectratio: false,
      largeur: 66, hauteur: 44,
      dessine: function (board) {
        var S = [28, 105], C = [120, 105], R = 26, XE = 255, ENCRE = '#1e293b', OR = '#d97706';
        var d = C[0] - S[0], al = Math.asin(R / d), lt = Math.sqrt(d * d - R * R);
        function trace(dd, attrs) { var o = { strokeColor: ENCRE, strokeWidth: 1.5, fixed: true, highlight: false }; for (var k in attrs) o[k] = attrs[k]; return board.create('curve', dd, o); }
        function cercle(c, r, a0, a1) { var x = [], y = []; for (var i = 0; i <= 40; i++) { var a = a0 + (a1 - a0) * i / 40; x.push(c[0] + r * Math.cos(a)); y.push(c[1] + r * Math.sin(a)); } return [x, y]; }
        var T = [1, -1].map(function (sg) { return [S[0] + lt * Math.cos(sg * al), S[1] + lt * Math.sin(sg * al)]; });
        var Y = [1, -1].map(function (sg) { return S[1] + Math.tan(sg * al) * (XE - S[0]); });
        // le cône d'ombre, puis la balle, son ombre propre, l'écran et l'ombre portée
        trace([[T[0][0], XE, XE, T[1][0]], [T[0][1], Y[0], Y[1], T[1][1]]], { strokeWidth: 0, fillColor: '#94a3b8', fillOpacity: 0.55 });
        trace(cercle(C, R, 0, 2 * Math.PI), { fillColor: '#fed7aa', fillOpacity: 1 });
        var cap = cercle(C, R, -(Math.PI / 2 + al), Math.PI / 2 + al); cap[0].push(cap[0][0]); cap[1].push(cap[1][0]);
        trace(cap, { strokeWidth: 0, fillColor: '#475569', fillOpacity: 0.85 });
        trace([[XE, XE], [14, 196]], { strokeWidth: 3, strokeColor: '#64748b' });
        trace([[XE, XE], [Y[1], Y[0]]], { strokeWidth: 5, strokeColor: ENCRE });
        function rayon(b, coul, pos) {
          var dx = b[0] - S[0], dy = b[1] - S[1], l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l, m = [S[0] + ux * pos, S[1] + uy * pos];
          trace([[S[0], b[0]], [S[1], b[1]]], { strokeColor: coul, strokeWidth: 1.6 });
          trace([[m[0], m[0] - 10 * ux + 4 * uy, m[0] - 10 * ux - 4 * uy, m[0]], [m[1], m[1] - 10 * uy - 4 * ux, m[1] - 10 * uy + 4 * ux, m[1]]], { strokeColor: coul, fillColor: coul, fillOpacity: 1, strokeWidth: 1 });
        }
        rayon([XE, Y[0]], '#c2410c', 60); rayon([XE, Y[1]], '#c2410c', 60);
        rayon([C[0] - R, C[1]], OR, 42);
        trace([[138, 134], [150, 120]], { strokeWidth: 0.8, strokeColor: '#64748b' });
        trace(cercle(S, 8, 0, 2 * Math.PI), { fillColor: '#fde047', fillOpacity: 1, strokeColor: OR });
        function t(x, y, txt, opts) {
          var o = { anchorX: 'middle', anchorY: 'middle', fontSize: 8.5, color: '#475569', fixed: true, highlight: false };
          for (var k in (opts || {})) o[k] = opts[k];
          board.create('text', [x, y, txt], o);
        }
        t(S[0], 84, 'source'); t(C[0] - 4, 62, 'objet opaque');
        t(132, 158, 'ombre propre', { color: ENCRE });
        t(200, 105, 'cône d\'ombre', { color: ENCRE }); t(XE + 6, 110, 'ombre', { anchorX: 'left', color: ENCRE }); t(XE + 6, 99, 'portée', { anchorX: 'left', color: ENCRE });
        t(XE + 6, 190, 'écran', { anchorX: 'left' }); t(200, 40, 'rayon limite', { color: '#c2410c' });
      }
    }],
    points: [
      'Dans un milieu transparent et homogène (air, eau, vide), la lumière se propage <b>en ligne droite</b>.',
      'Le <b>rayon de lumière</b> est un modèle : une droite fléchée, <b>de la source vers l\'objet</b> éclairé.',
      '<b>Ombre propre</b> : la face de l\'objet opaque que la lumière n\'atteint pas.',
      '<b>Cône d\'ombre</b> : la zone derrière l\'objet où la lumière n\'arrive pas, entre les rayons limites.',
      '<b>Ombre portée</b> : la tache sombre sur l\'écran, là où il coupe le cône d\'ombre.'
    ],
    exemples: [
      'Source plus proche de l\'objet, ou écran plus loin : l\'ombre portée est plus grande.',
      'Dans le cône d\'ombre, on ne voit plus la source (éclipse de Soleil).'
    ]
  },

  setup: function (board, mv) {
    var V = 170, YB = 30, YT = 450;                // la vitesse du front (pixels par seconde) ; le bas et le haut de l'écran
    var CLAIR = '#f8fafc', JAUNE = '#fbbf24', LIMITE = '#fb923c', CIEL = '#7dd3fc', NOIR = '#020617';
    var N_RAYONS = 36;
    var etat = { allumee: true, R: 36, XE: 540 };
    var temps = 0;

    /* ================================================================== */
    /* Les trois poignées : la lampe, la balle, l'œil                      */
    /* ================================================================== */
    function poignee(x, y, taille) {
      return board.create('point', [x, y], { name: '', size: taille, fillColor: '#fff', strokeColor: '#fff', fillOpacity: 0, strokeOpacity: 0,
                                             withLabel: false, showInfobox: false, highlight: false, layer: 9 });
    }
    var PT = { oeil: poignee(430, 110, 18), lampe: poignee(90, 240, 22), balle: poignee(300, 240, 30) };
    // où chacune peut aller : [xmin, xmax, ymin, ymax]
    function zone(quoi) { return quoi === 'lampe' ? [40, 180, 150, 330] : quoi === 'balle' ? [270, 400, 150, 330] : [30, etat.XE - 25, 45, 435]; }
    function contraindre() {
      ['lampe', 'balle', 'oeil'].forEach(function (q) {
        var p = PT[q], z = zone(q), x = Math.max(z[0], Math.min(z[1], p.X())), y = Math.max(z[2], Math.min(z[3], p.Y()));
        if (x !== p.X() || y !== p.Y()) p.setPosition(JXG.COORDS_BY_USER, [x, y]);
      });
    }

    /* ================================================================== */
    /* La géométrie                                                        */
    /* ================================================================== */
    // la distance à laquelle le rayon parti de s dans la direction u touche la balle (null s'il la manque)
    function toucheBalle(s, u, c, R) {
      var wx = c[0] - s[0], wy = c[1] - s[1], proj = wx * u[0] + wy * u[1];
      if (proj <= 0) return null;
      var perp2 = wx * wx + wy * wy - proj * proj;
      return perp2 < R * R ? proj - Math.sqrt(R * R - perp2) : null;
    }
    // jusqu'où va un rayon : la balle, l'écran, sinon le bord de la figure
    function portee(s, u, c, R, XE) {
      var b = toucheBalle(s, u, c, R);
      if (b !== null) return { l: b, sur: 'balle' };
      if (u[0] > 1e-9) { var t = (XE - s[0]) / u[0], y = s[1] + u[1] * t; if (y >= YB && y <= YT) return { l: t, sur: 'ecran' }; }
      var l = Infinity;
      if (u[0] > 1e-9) l = Math.min(l, (640 - s[0]) / u[0]); else if (u[0] < -1e-9) l = Math.min(l, -s[0] / u[0]);
      if (u[1] > 1e-9) l = Math.min(l, (480 - s[1]) / u[1]); else if (u[1] < -1e-9) l = Math.min(l, -s[1] / u[1]);
      return { l: l, sur: 'bord' };
    }
    var memo = { cle: '', g: null };
    function geo() {
      var s = [PT.lampe.X(), PT.lampe.Y()], c = [PT.balle.X(), PT.balle.Y()], e = [PT.oeil.X(), PT.oeil.Y()], R = etat.R, XE = etat.XE;
      var cle = [s, c, e, R, XE, temps, etat.allumee].join('|');
      if (memo.cle === cle) return memo.g;
      var g = { s: s, c: c, e: e, R: R, XE: XE, front: etat.allumee ? V * temps : 0 };
      var wx = c[0] - s[0], wy = c[1] - s[1];
      g.d = Math.sqrt(wx * wx + wy * wy); g.phi = Math.atan2(wy, wx); g.alpha = Math.asin(R / g.d); g.lt = Math.sqrt(g.d * g.d - R * R);
      g.axe = [wx / g.d, wy / g.d];
      // les deux rayons limites : tangents à la balle, prolongés jusqu'à l'écran
      g.lim = [1, -1].map(function (sg) {
        var a = g.phi + sg * g.alpha, u = [Math.cos(a), Math.sin(a)], lE = (XE - s[0]) / u[0];
        return { u: u, T: [s[0] + g.lt * u[0], s[1] + g.lt * u[1]], lE: lE, yE: s[1] + u[1] * lE };
      });
      g.y1 = Math.min(g.lim[0].yE, g.lim[1].yE); g.y2 = Math.max(g.lim[0].yE, g.lim[1].yE);
      g.rapport = (g.y2 - g.y1) / (2 * R);
      g.fan = [];
      for (var k = 0; k < N_RAYONS; k++) {
        var a = (k * 360 / N_RAYONS + 5) * Math.PI / 180, u = [Math.cos(a), Math.sin(a)], p = portee(s, u, c, R, XE);
        g.fan.push({ u: u, l: p.l, sur: p.sur });
      }
      // l'œil : le segment lampe–œil est-il coupé par la balle ?
      var vx = e[0] - s[0], vy = e[1] - s[1], le = Math.sqrt(vx * vx + vy * vy), ue = [vx / le, vy / le], hb = toucheBalle(s, ue, c, R);
      g.oeil = { u: ue, bloque: hb !== null && hb < le, l: hb !== null && hb < le ? hb : le };
      g.oeil.arrive = etat.allumee && g.front >= g.oeil.l;
      // la partie de l'écran que la lumière a déjà atteinte : [a ; b]
      var dx = XE - s[0], h = g.front > dx ? Math.sqrt(g.front * g.front - dx * dx) : -1;
      g.atteint = h >= 0 ? [Math.max(YB, s[1] - h), Math.min(YT, s[1] + h)] : null;
      g.fin = Math.max(g.lim[0].lE, g.lim[1].lE);
      // 0 : éteinte ; 1 : la lumière part ; 2 : elle a atteint la balle ; 3 : les rayons limites ont atteint l'écran
      g.etape = !etat.allumee ? 0 : g.front < g.d - R ? 1 : g.front < g.fin ? 2 : 3;
      memo.cle = cle; memo.g = g;
      return g;
    }
    function bilan() {
      var n = geo().etape;
      if (n === 0) return 'Lampe éteinte : pas de lumière, donc pas d\'ombre.';
      if (n === 1) return 'La lumière part de la lampe et se propage en ligne droite, dans toutes les directions.';
      if (n === 2) return 'La balle est opaque : elle arrête les rayons qui la rencontrent.';
      return 'Derrière la balle, aucun rayon n\'arrive : c\'est le cône d\'ombre. Il dessine l\'ombre portée sur l\'écran.';
    }

    /* ================================================================== */
    /* La figure                                                           */
    /* ================================================================== */
    function texte(x, y, contenu, couleur, taille, opts) {
      var o = { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 12, color: couleur || CLAIR,
                cssStyle: 'font-weight:700;white-space:nowrap;pointer-events:none', fixed: true, highlight: false, transitionDuration: 0, layer: 8 };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('text', [x, y, contenu], o);
    }
    var FIN = 'font-weight:400;white-space:nowrap;pointer-events:none';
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
    function arc(c, r, a0, a1, n) { var p = []; n = n || 48; for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; p.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); } return p; }
    function cercle(c, r, n) { return arc(c, r, 0, 2 * Math.PI, n); }
    function vers(s, u, l) { return [s[0] + u[0] * l, s[1] + u[1] * l]; }
    function pointe(s, u, pos, long, demi) {
      var m = vers(s, u, pos);
      return [m, [m[0] - long * u[0] + demi * u[1], m[1] - long * u[1] - demi * u[0]], [m[0] - long * u[0] - demi * u[1], m[1] - long * u[1] + demi * u[0]], m];
    }

    // --- Le noir ----------------------------------------------------------------
    board.create('curve', [[0, 640, 640, 0, 0], [0, 0, 480, 480, 0]], { strokeWidth: 0, fillColor: '#1e293b', fillOpacity: 1, fixed: true, highlight: false, layer: 0 });

    // --- Le cône d'ombre : entre les deux rayons limites, derrière la balle -------
    var cone = forme(function () {
      var g = geo();
      if (g.front <= g.lt) return null;
      var a = g.lim[0], b = g.lim[1];
      return [a.T, vers(g.s, a.u, Math.min(g.front, a.lE)), vers(g.s, b.u, Math.min(g.front, b.lE)), b.T, a.T];
    }, { strokeWidth: 0, fillColor: NOIR, fillOpacity: 0.85, layer: 1 });
    cone.mvRole = 'cone';

    // --- Les rayons : droits, fléchés, de la lampe vers ce qu'ils rencontrent -----
    for (var k = 0; k < N_RAYONS; k++) (function (i) {
      var r = forme(function () { var g = geo(), f = g.fan[i], l = Math.min(g.front, f.l); return l > 0 ? [g.s, vers(g.s, f.u, l)] : null; },
                    { fillOpacity: 0, strokeWidth: 1.6, strokeColor: JAUNE, strokeOpacity: 0.6, layer: 2 });
      r.mvRole = 'rayon';
      var p = forme(function () { var g = geo(), f = g.fan[i]; return Math.min(g.front, f.l) >= 102 ? pointe(g.s, f.u, 96, 12, 4.5) : null; },
                    { fillColor: JAUNE, strokeColor: JAUNE, strokeWidth: 1, fillOpacity: 0.75, strokeOpacity: 0.75, layer: 2 });
      p.mvRole = 'rayon-fleche';
    })(k);
    [0, 1].forEach(function (i) {
      var r = forme(function () { var g = geo(), l = Math.min(g.front, g.lim[i].lE); return l > 0 ? [g.s, vers(g.s, g.lim[i].u, l)] : null; },
                    { fillOpacity: 0, strokeWidth: 2.6, strokeColor: LIMITE, layer: 3 });
      r.mvRole = 'rayon-limite';
      forme(function () { var g = geo(), pos = (g.lt + g.lim[i].lE) / 2; return Math.min(g.front, g.lim[i].lE) >= pos + 2 ? pointe(g.s, g.lim[i].u, pos, 16, 6) : null; },
            { fillColor: LIMITE, strokeColor: LIMITE, strokeWidth: 1, layer: 3 });
    });
    // le rayon de la lampe vers l'œil : entier si rien ne le coupe, arrêté par la balle sinon
    var rOeil = forme(function () { var g = geo(), l = Math.min(g.front, g.oeil.l); return l > 0 ? [g.s, vers(g.s, g.oeil.u, l)] : null; },
                      { fillOpacity: 0, strokeWidth: 2.6, strokeColor: CIEL, layer: 4 });
    rOeil.mvRole = 'rayon-oeil';
    forme(function () { var g = geo(), pos = g.oeil.l / 2 + 8; return g.oeil.l > 40 && Math.min(g.front, g.oeil.l) >= pos + 2 ? pointe(g.s, g.oeil.u, pos, 16, 6) : null; },
          { fillColor: CIEL, strokeColor: CIEL, strokeWidth: 1, layer: 4 });

    // --- L'écran : sa partie éclairée, et l'ombre portée ----------------------------
    forme(function () { var g = geo(); return rect(g.XE, YB, g.XE + 9, YT); }, { fillColor: '#475569', strokeColor: '#64748b', strokeWidth: 1, layer: 5 });
    var eclBas = forme(function () { var g = geo(), a = g.atteint; if (!a) return null; var h = Math.min(a[1], g.y1); return h > a[0] ? rect(g.XE, a[0], g.XE + 9, h) : null; },
                       { fillColor: '#fef9c3', strokeWidth: 0, layer: 6 });
    var eclHaut = forme(function () { var g = geo(), a = g.atteint; if (!a) return null; var b = Math.max(a[0], g.y2); return a[1] > b ? rect(g.XE, b, g.XE + 9, a[1]) : null; },
                        { fillColor: '#fef9c3', strokeWidth: 0, layer: 6 });
    eclBas.mvRole = 'ecran-eclaire'; eclHaut.mvRole = 'ecran-eclaire';
    var portee2 = forme(function () {
      var g = geo(), a = g.atteint; if (!a) return null;
      var b = Math.max(a[0], g.y1), h = Math.min(a[1], g.y2);
      return h > b ? rect(g.XE, b, g.XE + 9, h) : null;
    }, { fillColor: NOIR, strokeWidth: 0, layer: 6 });
    portee2.mvRole = 'ombre-portee';

    // --- La balle : éclairée d'un côté, son ombre propre de l'autre ------------------
    var eclairee = function () { var g = geo(); return g.front >= g.d - g.R; };
    forme(function () { var g = geo(); return eclairee() ? null : cercle(g.c, g.R); }, { fillColor: '#44403c', strokeColor: '#57534e', layer: 5 });
    forme(function () { var g = geo(); return eclairee() ? cercle(g.c, g.R) : null; }, { fillColor: '#f97316', strokeColor: '#c2410c', layer: 5 });
    var propre = forme(function () {
      var g = geo();
      if (!eclairee()) return null;
      var p = arc(g.c, g.R, g.phi - Math.PI / 2 - g.alpha, g.phi + Math.PI / 2 + g.alpha);
      p.push(p[0]);
      return p;
    }, { fillColor: NOIR, fillOpacity: 0.72, strokeWidth: 0, layer: 6 });
    propre.mvRole = 'ombre-propre';

    // --- La lampe ---------------------------------------------------------------------
    forme(function () { var g = geo(); return etat.allumee ? cercle(g.s, 30) : null; }, { fillColor: '#fef08a', fillOpacity: 0.2, strokeWidth: 0, layer: 4 });
    forme(function () { var s = geo().s; return rect(s[0] - 8, s[1] - 32, s[0] + 8, s[1] - 14); }, { fillColor: '#94a3b8', strokeColor: '#64748b', layer: 6 });
    forme(function () { var g = geo(); return etat.allumee ? cercle(g.s, 17) : null; }, { fillColor: '#fef9c3', strokeColor: '#facc15', layer: 7 });
    forme(function () { var g = geo(); return etat.allumee ? null : cercle(g.s, 17); }, { fillColor: '#475569', strokeColor: '#94a3b8', layer: 7 });

    // --- L'œil --------------------------------------------------------------------------
    forme(function () {
      var e = geo().e, p = [], j;
      for (j = -12; j <= 12; j++) p.push([e[0] + 2.2 * j, e[1] + 12 * (1 - j * j / 144)]);
      for (j = 12; j >= -12; j--) p.push([e[0] + 2.2 * j, e[1] - 12 * (1 - j * j / 144)]);
      return p;
    }, { fillColor: '#fff', strokeColor: '#cbd5e1', layer: 6 });
    forme(function () { return cercle(geo().e, 8, 28); }, { fillColor: '#3b82f6', strokeColor: '#1d4ed8', layer: 7 });
    forme(function () { return cercle(geo().e, 3.6, 20); }, { fillColor: NOIR, strokeWidth: 0, layer: 7 });

    // --- Les noms ------------------------------------------------------------------------
    function ditOeil() {
      var g = geo();
      if (!g.oeil.arrive) return 'œil';
      return g.oeil.bloque ? 'œil : ne voit pas la lampe' : 'œil : voit la lampe';
    }
    var labOeil = texte(function () { return geo().e[0]; }, function () { return geo().e[1] - 24; }, ditOeil, CIEL, 11.5);
    labOeil.mvRole = 'oeil-dit';
    texte(function () { return geo().s[0]; }, function () { return geo().s[1] - 46; }, 'lampe', CLAIR, 12);
    texte(function () { return geo().c[0]; }, function () { return geo().c[1] + geo().R + 14; }, 'balle opaque', CLAIR, 12);
    texte(function () { return geo().XE + 16; }, YT - 8, 'écran', '#cbd5e1', 12, { anchorX: 'left' });
    // derrière la balle, le long de l'axe lampe–balle : la place qu'il reste jusqu'à l'écran
    function place() { var g = geo(); return (g.XE - g.c[0]) / g.axe[0] - g.R; }
    var labPropre = texte(function () { var g = geo(); return g.c[0] + g.axe[0] * (g.R + 36); }, function () { var g = geo(); return g.c[1] + g.axe[1] * (g.R + 36); },
                          function () { var g = geo(); return g.etape >= 2 && g.front > g.d + g.R + 60 && place() >= 75 ? 'ombre propre ◂' : ''; }, '#cbd5e1', 10.5, { cssStyle: FIN });
    var labCone = texte(function () { var g = geo(); return g.c[0] + g.axe[0] * (g.R + 0.66 * place()); }, function () { var g = geo(); return g.c[1] + g.axe[1] * (g.R + 0.66 * place()); },
                        function () { var g = geo(); return g.etape >= 3 && place() >= 170 ? 'cône d\'ombre' : ''; }, CLAIR, 12);
    var labPortee = texte(function () { return geo().XE + 16; }, function () { var g = geo(); return Math.max(YB + 10, Math.min(YT - 30, (g.y1 + g.y2) / 2)); },
                          function () { var g = geo(); return g.etape >= 3 && g.y2 > YB && g.y1 < YT ? 'ombre portée' : ''; }, CLAIR, 12, { anchorX: 'left' });
    labPropre.mvRole = 'nom-propre'; labCone.mvRole = 'nom-cone'; labPortee.mvRole = 'nom-portee';
    texte(320, 14, 'Déplace la lampe, la balle ou l\'œil.', '#94a3b8', 11, { cssStyle: FIN });
    var labBilan = texte(320, 466, bilan, CLAIR, 12.5);
    labBilan.mvRole = 'bilan';

    /* ================================================================== */
    /* Le panneau                                                          */
    /* ================================================================== */
    var panel = document.createElement('div');
    panel.className = 'props-panel ombres-panel';
    function b(s) { return '<strong>' + s + '</strong>'; }
    function fr(v) { return v.toFixed(1).replace('.', ','); }
    var dernier = '';
    function ecrirePanneau() {
      var g = geo(), cle = [g.etape, g.oeil.arrive, g.oeil.bloque, fr(g.rapport)].join('|');
      if (cle === dernier) return;
      dernier = cle;
      var h = '<div class="props-label">Le modèle du rayon de lumière</div><ul class="props-list">' +
              '<li>Dans l\'air, la lumière se propage ' + b('en ligne droite') + '. On la représente par des ' + b('rayons') + ' : des droites fléchées, ' +
              b('de la source vers ce qu\'elle éclaire') + '. La flèche donne le sens de propagation.</li>' +
              '<li>La balle est ' + b('opaque') + ' : elle arrête les rayons qui la rencontrent. Les deux rayons orange la frôlent : ce sont les ' + b('rayons limites') + '.</li></ul>' +
              '<div class="props-label">Les ombres</div>';
      if (g.etape === 0) h += '<p class="ombres-eteint" style="margin:.3rem 0">' + b('Lampe éteinte.') + ' Sans lumière, il n\'y a ni ombre propre, ni cône d\'ombre, ni ombre portée : une ombre, c\'est un endroit que la lumière d\'une source n\'atteint pas.</p>';
      else {
        h += '<ul class="props-list">' +
             '<li>' + b('Ombre propre') + ' : la face de la balle que la lumière n\'atteint pas.</li>' +
             '<li>' + b('Cône d\'ombre') + ' : la zone derrière la balle, entre les rayons limites, où aucun rayon n\'arrive.</li>' +
             '<li>' + b('Ombre portée') + ' : la tache sombre sur l\'écran, là où il coupe le cône d\'ombre.' +
             (g.etape >= 3 ? ' Ici, elle est <span class="ombres-rapport">' + b(fr(g.rapport) + ' fois') + '</span> plus haute que la balle.' : '') + '</li>';
        if (g.oeil.arrive) h += '<li class="ombres-oeil">' + (g.oeil.bloque
          ? b('L\'œil est dans le cône d\'ombre') + ' : la balle coupe la droite qui le joint à la lampe. Aucun rayon ne lui parvient : il ne voit pas la lampe.'
          : b('L\'œil est dans la lumière') + ' : un rayon va de la lampe à l\'œil en ligne droite, sans obstacle. Il voit la lampe.') + '</li>';
        h += '</ul><p style="margin:.3rem 0;color:#64748b">Essaie : approche la lampe de la balle, ou éloigne l\'écran — l\'ombre portée grandit. Amène l\'œil derrière la balle : voit-il encore la lampe ?</p>';
      }
      panel.innerHTML = h;
    }

    /* ================================================================== */
    /* Les gestes                                                          */
    /* ================================================================== */
    function refresh() { contraindre(); ecrirePanneau(); board.update(); }
    ['lampe', 'balle', 'oeil'].forEach(function (q) { PT[q].on('drag', function () { contraindre(); ecrirePanneau(); }); });
    function relancer() { temps = 0; refresh(); }
    function tic() { if (!etat.allumee || temps > 8) return; temps += 0.04; refresh(); }
    if (typeof setInterval === 'function') {
      var horloge = setInterval(function () { try { tic(); } catch (err) { clearInterval(horloge); } }, 40);
      mv.onCleanup(function () { clearInterval(horloge); });
    }
    function placer(quoi, x, y) { PT[quoi].setPosition(JXG.COORDS_BY_USER, [x, y]); refresh(); }

    // pour les contrôles : avancer l'horloge, déplacer les poignées, lire la géométrie
    board.mvOmbres = { tic: tic, placer: placer, geo: geo, etat: function () { return etat; }, temps: function () { return temps; }, vitesse: V, ecran: [YB, YT], zone: zone };

    mv.addControls([
      { type: 'button', id: 'relancer', label: 'Relancer la lumière', onClick: function () { etat.allumee = true; relancer(); } },
      { type: 'button', id: 'source', label: 'Éteindre / allumer la lampe', onClick: function () { etat.allumee = !etat.allumee; relancer(); } },
      { type: 'slider', id: 'taille', label: 'Taille de la balle', min: 20, max: 50, step: 2, value: etat.R, onInput: function (v) { etat.R = Math.max(20, Math.min(50, v)); refresh(); } },
      { type: 'slider', id: 'ecran', label: 'Distance de l\'écran', min: 470, max: 545, step: 5, value: etat.XE, onInput: function (v) { etat.XE = Math.max(470, Math.min(545, v)); refresh(); } }
    ]);
    mv.extras.appendChild(panel);
    refresh();
  }
});
