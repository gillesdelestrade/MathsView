/*
 * Les phases de la Lune (5ème, physique-chimie).
 *
 * Tout s'explique par les POSITIONS RELATIVES du Soleil, de la Terre et de la
 * Lune. La figure garde toujours deux vues liées :
 *   – à gauche, le schéma (sans échelle) : la lumière du Soleil, la Terre, la
 *     Lune, chacune avec sa moitié éclairée tournée vers le Soleil ;
 *   – à droite, la Lune telle qu'on la voit depuis la Terre, et son nom.
 *
 * Quatre volets :
 *   1. les huit phases : la Lune fait le tour de la Terre ; elle est toujours
 *      à moitié éclairée, on voit plus ou moins de cette moitié ;
 *   2. ce n'est pas l'ombre de la Terre : l'ombre part à l'opposé du Soleil,
 *      loin du croissant et du quartier — et là où la Lune s'en approche, elle
 *      est pleine ;
 *   3. les éclipses, vues de profil : l'orbite de la Lune est penchée, la
 *      Lune passe d'ordinaire au-dessus ou au-dessous de l'alignement ; quand
 *      elle est pile alignée, éclipse de Soleil (nouvelle lune) ou de Lune
 *      (pleine lune) ;
 *   4. la vraie durée : un tour en 27 jours ⅓, mais la Terre a avancé autour
 *      du Soleil — il faut 29 jours ½ pour retrouver la même phase.
 *
 * Vue de dessus depuis le nord : la Lune tourne dans le sens inverse des
 * aiguilles d'une montre, et l'observateur est dans l'hémisphère nord (au
 * premier quartier, c'est la moitié DROITE qui est éclairée).
 *
 * Tout le dessin découle d'un ÉTAT (le volet, l'angle de phase, l'opacité de
 * l'ombre, la situation d'éclipse et l'inclinaison, le jour) que refresh()
 * traduit en tracés et attributs AVANT board.update(). Chaque étape pose un
 * état absolu.
 */

/* La partie éclairée du disque lunaire vu depuis la Terre : le polygone compris
   entre le bord du disque et le terminateur (une demi-ellipse). phi = 0 à la
   nouvelle lune, π à la pleine lune ; éclairée à droite quand elle croît. */
MathsView.lunePhase = function (c, r, phi) {
  var p = ((phi % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), s = p <= Math.PI ? 1 : -1, k = Math.cos(p), pts = [], i, a, N = 40;
  if ((1 - k) / 2 < 0.002) return [];
  for (i = 0; i <= N; i++) { a = -Math.PI / 2 + Math.PI * i / N; pts.push([c[0] + s * r * Math.cos(a), c[1] + r * Math.sin(a)]); }
  for (i = N; i >= 0; i--) { a = -Math.PI / 2 + Math.PI * i / N; pts.push([c[0] + s * r * k * Math.cos(a), c[1] + r * Math.sin(a)]); }
  pts.push(pts[0]);
  return pts;
};
/* Un méridien de la Lune vu depuis la Terre : la ligne qui va d'un pôle à
   l'autre à la longitude lon (0 au milieu du disque, ±π/2 au bord). Sur la
   boule il a la même forme que le terminateur : une demi-ellipse, droite au
   milieu, de plus en plus bombée vers le bord. */
MathsView.luneMeridien = function (c, r, lon) {
  var pts = [], i, a, N = 40, k = Math.sin(lon);
  for (i = 0; i <= N; i++) { a = -Math.PI / 2 + Math.PI * i / N; pts.push([c[0] + r * k * Math.cos(a), c[1] + r * Math.sin(a)]); }
  return pts;
};
MathsView.PHASES_LUNE = ['nouvelle lune', 'premier croissant', 'premier quartier', 'gibbeuse croissante', 'pleine lune', 'gibbeuse décroissante', 'dernier quartier', 'dernier croissant'];

MathsView.register({
  id: 'phases-lune',
  title: 'Les phases de la Lune',
  level: '5eme',
  matiere: 'pc',
  exercices: ['pc-phases-lune'],
  category: 'signaux',
  subcategory: 'La lumière',
  theme: 'La Lune est toujours à moitié éclairée : selon sa place autour de la Terre, on voit plus ou moins de cette moitié — les huit phases, les éclipses, et les 29 jours ½',
  description:
    'La Lune ne brille pas : elle est <strong>éclairée par le Soleil</strong>, toujours <strong>à moitié</strong>. ' +
    'En un mois, elle fait le tour de la Terre : selon sa place, on voit depuis la Terre <strong>plus ou moins</strong> de sa ' +
    'moitié éclairée. Ce sont les <strong>phases</strong>.' +
    '<br>À gauche, le schéma (sans échelle) ; à droite, ce qu\'on voit dans le ciel. Avance pas à pas, ou déplace la Lune ' +
    'avec le curseur. Puis les autres volets : pourquoi ce n\'est <strong>pas l\'ombre de la Terre</strong>, ce que sont les ' +
    '<strong>éclipses</strong>, et pourquoi il faut <strong>29 jours ½</strong> d\'une pleine lune à la suivante.',
  notes:
    '<ul>' +
    '<li><strong>L\'idée à retenir.</strong> Le Soleil éclaire toujours la <strong>moitié</strong> de la Lune : celle qui est ' +
    'tournée vers lui. Depuis la Terre, on ne voit que la moitié de la Lune tournée vers nous. La phase, c\'est la partie ' +
    '<em>à la fois</em> éclairée et tournée vers nous : elle dépend des positions du Soleil, de la Terre et de la Lune.</li>' +
    '<li><strong>Les huit phases</strong>, dans l\'ordre : nouvelle lune, premier croissant, premier quartier, gibbeuse ' +
    'croissante, pleine lune, gibbeuse décroissante, dernier quartier, dernier croissant.</li>' +
    '<li><strong>Nouvelle lune</strong> : la Lune est entre la Terre et le Soleil, on voit sa moitié sombre. ' +
    '<strong>Pleine lune</strong> : la Terre est entre le Soleil et la Lune, on voit toute sa moitié éclairée. ' +
    '<strong>Quartiers</strong> : la Lune est « sur le côté », on voit un demi-disque.</li>' +
    '<li><strong>L\'astuce</strong> (dans l\'hémisphère nord). Ajoute une barre droite au bord de la Lune : si elle dessine un ' +
    '<strong>p</strong>, c\'est le <strong>p</strong>remier croissant ou quartier (elle croît) ; un <strong>d</strong>, le ' +
    '<strong>d</strong>ernier (elle décroît).</li>' +
    '<li><strong>Ce n\'est pas l\'ombre de la Terre.</strong> L\'ombre de la Terre part à l\'opposé du Soleil. La partie sombre ' +
    'd\'un croissant ou d\'un quartier, c\'est simplement la <strong>nuit sur la Lune</strong> : la moitié qui tourne le dos au Soleil.</li>' +
    '<li><strong>Les éclipses.</strong> <strong>Éclipse de Soleil</strong> : à la nouvelle lune, quand Soleil, Lune et Terre sont ' +
    'exactement alignés, la Lune cache le Soleil. <strong>Éclipse de Lune</strong> : à la pleine lune, quand Soleil, Terre et ' +
    'Lune sont exactement alignés, la Lune passe dans l\'ombre de la Terre. C\'est rare, car l\'orbite de la Lune est ' +
    '<strong>penchée</strong> (de 5°) : la Lune passe presque toujours au-dessus ou au-dessous de l\'alignement.</li>' +
    '<li><strong>Les durées.</strong> La Lune fait le tour de la Terre en <strong>27 jours ⅓</strong>. Mais pendant ce temps, ' +
    'la Terre a avancé autour du Soleil : il faut environ 2 jours de plus pour retrouver la même phase. D\'une pleine lune à la ' +
    'suivante : <strong>29 jours ½</strong>, une <em>lunaison</em>.</li>' +
    '<li><strong>Attention.</strong> Le schéma n\'est pas à l\'échelle : en vrai, la Lune est à 30 diamètres de Terre, et le ' +
    'Soleil 400 fois plus loin. Dans l\'hémisphère sud, on voit la Lune « à l\'envers » : le premier quartier est éclairé à gauche.</li>' +
    '</ul>',
  board: { boundingbox: [-8, 6.2, 8, -3.8], keepaspectratio: true, axis: false },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Les phases de la Lune',
    figures: [{
      legende: 'Au centre, la Terre. Petit cercle : la Lune, toujours à moitié éclairée. Grand cercle : ce qu\'on voit depuis la Terre.',
      boundingbox: [-6.3, 4.7, 4.7, -4.7],
      largeur: 62, hauteur: 53,
      dessine: function (board) {
        var f = { fixed: true, highlight: false };
        function poly(pts, fond, bord, w) { board.create('curve', [pts.map(function (p) { return p[0]; }), pts.map(function (p) { return p[1]; })], { strokeColor: bord, strokeWidth: w === undefined ? 0.7 : w, fillColor: fond, fillOpacity: 1, fixed: f.fixed, highlight: false }); }
        function cercle(c, r, a0, a1) { var p = []; for (var i = 0; i <= 36; i++) { var a = a0 + (a1 - a0) * i / 36; p.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); } p.push(p[0]); return p; }
        function txt(x, y, s, taille, col, gras) { board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: taille, color: col, cssStyle: gras ? 'font-weight:700' : '', fixed: true, highlight: false }); }
        [-3, -1.5, 0, 1.5, 3].forEach(function (y) { board.create('arrow', [[-6.1, y], [-5.2, y]], { strokeColor: '#d97706', strokeWidth: 1, lastArrow: { type: 2, size: 3 }, fixed: true, highlight: false }); });
        txt(-5.6, 4.1, 'Soleil', 6.5, '#b45309', true);
        poly(cercle([0, 0], 0.55, 0, 2 * Math.PI), '#1e3a8a', '#1e3a8a');
        poly(cercle([0, 0], 0.55, Math.PI / 2, 3 * Math.PI / 2), '#60a5fa', '#1e3a8a');
        for (var i = 0; i < 8; i++) {
          var phi = i * Math.PI / 4, a = Math.PI + phi, m = [1.75 * Math.cos(a), 1.75 * Math.sin(a)], v = [3.55 * Math.cos(a), 3.55 * Math.sin(a)];
          poly(cercle(m, 0.3, 0, 2 * Math.PI), '#475569', '#334155');
          poly(cercle(m, 0.3, Math.PI / 2, 3 * Math.PI / 2), '#fef9c3', '#334155');
          poly(cercle(v, 0.58, 0, 2 * Math.PI), '#334155', '#0f172a', 1);
          var lit = MathsView.lunePhase(v, 0.58, phi);
          if (lit.length) poly(lit, '#fef9c3', '#0f172a', 0.5);
          txt(2.62 * Math.cos(a), 2.62 * Math.sin(a), String(i + 1), 7, '#7c3aed', true);
        }
      }
    }],
    points: [
      'Le Soleil éclaire toujours la <b>moitié</b> de la Lune. Depuis la Terre, on voit plus ou moins de cette moitié : les <b>phases</b>.',
      '1 nouvelle lune · 2 premier croissant · 3 premier quartier · 4 gibbeuse croissante · 5 pleine lune · 6 gibbeuse décroissante · 7 dernier quartier · 8 dernier croissant.',
      'Ce n\'est <b>pas</b> l\'ombre de la Terre : la partie sombre, c\'est la <b>nuit sur la Lune</b>.',
      '<b>Éclipse de Soleil</b> : Soleil – Lune – Terre alignés (nouvelle lune). <b>Éclipse de Lune</b> : Soleil – Terre – Lune alignés (pleine lune). Rare : l\'orbite de la Lune est penchée.',
      'Un tour de Lune : 27 j ⅓. D\'une pleine lune à la suivante : <b>29 j ½</b>, car la Terre a avancé autour du Soleil.'
    ],
    exemples: [
      'Astuce : la Lune dessine un « p » → <b>p</b>remier (elle croît) ; un « d » → <b>d</b>ernier (elle décroît).'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les nombres, les volets                                               */
    /* ==================================================================== */
    var SIDERAL = 27.32, LUNAISON = 29.53, ANNEE = 365.25, PENTE = 20;   // PENTE : l'inclinaison dessinée (5° en vrai)
    var NOMS = MathsView.PHASES_LUNE;
    var VOLETS = [
      { cle: 'phases', nom: '1 · Les huit phases', titre: 'La Lune fait le tour de la Terre' },
      { cle: 'ombre', nom: '2 · L\'ombre de la Terre ?', titre: 'Les phases ne sont pas l\'ombre de la Terre' },
      { cle: 'eclipses', nom: '3 · Les éclipses', titre: 'De profil : l\'orbite de la Lune est penchée' },
      { cle: 'duree', nom: '4 · 29 jours ½', titre: 'Un tour en 27 jours ⅓, une lunaison en 29 jours ½' }
    ];
    var C_INK = '#1e293b', C_GRIS = '#64748b', C_VISEE = '#7c3aed', C_SOLEIL = '#d97706', C_NUIT = '#475569', C_JOUR = '#fef9c3';

    function fmt(v) { return String(Math.round(v * 10) / 10).replace('.', ','); }
    function tour(a) { return ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); }
    function indicePhase(phi) {
      var d = tour(phi) * 180 / Math.PI;
      if (d < 8 || d > 352) return 0;
      if (d < 82) return 1; if (d <= 98) return 2; if (d < 172) return 3; if (d <= 188) return 4;
      if (d < 262) return 5; if (d <= 278) return 6; return 7;
    }
    function melange(c1, c2, p) {
      function h(c, i) { return parseInt(c.substr(1 + 2 * i, 2), 16); }
      var out = '#';
      for (var i = 0; i < 3; i++) { var v = Math.round(h(c1, i) + (h(c2, i) - h(c1, i)) * p).toString(16); out += v.length < 2 ? '0' + v : v; }
      return out;
    }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'phases';
    // etape : 0 au repos, le numéro de l'étape en pas à pas, 'libre' au curseur
    var etat = { etape: 0, phi: 0, ombre: 0, sit: 'repos', tau: PENTE, jour: 0 };
    var chips = {}, refs = null;

    function gauche() { return etat.sit === 'repos' || etat.sit === 'nl' || etat.sit === 'es'; }
    // l'angle de phase : 0 à la nouvelle lune, π à la pleine lune
    function phi() {
      if (volet === 'duree') return 2 * Math.PI * etat.jour / LUNAISON;
      if (volet === 'eclipses') return gauche() ? 0 : Math.PI;
      return etat.phi;
    }
    function alignement() { return 1 - etat.tau / PENTE; }     // 0 : la Lune passe à côté ; 1 : pile alignée

    /* ==================================================================== */
    /* La scène : où sont la Terre, la Lune, le Soleil                       */
    /* ==================================================================== */
    var E0 = [-2.6, 1.0], R0 = 2.9;                         // volets 1 à 3 : la Terre fixe, le Soleil très loin à gauche
    var S4 = [-2.6, -2.4], RT4 = 5.6, R4 = 1.5, A0 = 76 * Math.PI / 180;   // volet 4 : le Soleil en bas, la Terre sur son orbite
    function scene() {
      if (volet === 'duree') {
        var a = A0 + 2 * Math.PI * etat.jour / ANNEE, E = [S4[0] + RT4 * Math.cos(a), S4[1] + RT4 * Math.sin(a)];
        var th = A0 + Math.PI + 2 * Math.PI * etat.jour / SIDERAL;       // direction de la Lune, repérée sur les étoiles
        return { E: E, rE: 0.42, M: [E[0] + R4 * Math.cos(th), E[1] + R4 * Math.sin(th)], rM: 0.22, R: R4 };
      }
      if (volet === 'eclipses') {
        var t = etat.tau * Math.PI / 180, s = gauche() ? -1 : 1;
        return { E: E0, rE: 0.55, M: [E0[0] + s * R0 * Math.cos(t), E0[1] - s * R0 * Math.sin(t)], rM: 0.32, R: R0 };
      }
      var th2 = Math.PI + etat.phi;
      return { E: E0, rE: 0.55, M: [E0[0] + R0 * Math.cos(th2), E0[1] + R0 * Math.sin(th2)], rM: 0.32, R: R0 };
    }
    // la direction du Soleil, vue d'un point
    function versSoleil(P) { return volet === 'duree' ? Math.atan2(S4[1] - P[1], S4[0] - P[0]) : Math.PI; }
    function ombreTerreVisible() { return (volet === 'ombre' && etat.ombre > 0) || (volet === 'eclipses' && etat.sit !== 'repos'); }
    function ombreLuneVisible() { return volet === 'eclipses' && (etat.sit === 'nl' || etat.sit === 'es'); }
    function vueDeDessus() { return volet !== 'eclipses'; }

    /* ==================================================================== */
    /* Les outils de dessin                                                  */
    /* ==================================================================== */
    var fixe = { fixed: true, highlight: false };
    function opts(o) { var r = {}; for (var k in fixe) r[k] = fixe[k]; for (k in o) r[k] = o[k]; return r; }
    function forme(role, o, donne) {
      var c = board.create('curve', [[0], [0]], opts(o));
      c.mvRole = role;
      c.updateDataArray = function () {
        var pts = donne();
        if (!pts || !pts.length) { this.dataX = [NaN]; this.dataY = [NaN]; return; }
        this.dataX = pts.map(function (p) { return p ? p[0] : NaN; });
        this.dataY = pts.map(function (p) { return p ? p[1] : NaN; });
      };
      return c;
    }
    function texte(role, x, y, contenu, o) { var t = board.create('text', [x, y, contenu], opts(o)); t.mvRole = role; return t; }
    function arc(c, r, a0, a1, ferme) {
      var p = [], n = 48;
      for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; p.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
      if (ferme) p.push(p[0]);
      return p;
    }
    function disque(c, r) { return arc(c, r, 0, 2 * Math.PI, true); }
    function demi(c, r, dir) { return arc(c, r, dir - Math.PI / 2, dir + Math.PI / 2, true); }
    function bande(x1, x2, y, demiH) { return [[x1, y - demiH], [x2, y - demiH], [x2, y + demiH], [x1, y + demiH], [x1, y - demiH]]; }

    texte('titre', -2.6, 5.75, function () { var t = ''; VOLETS.forEach(function (v) { if (v.cle === volet) t = v.titre; }); return t; },
      { anchorX: 'middle', anchorY: 'middle', fontSize: 14, strokeColor: C_INK, cssStyle: 'font-weight:700' });

    /* ==================================================================== */
    /* Le schéma : Soleil, Terre, Lune                                       */
    /* ==================================================================== */
    // --- la lumière du Soleil (volets 1 à 3 : il est très loin, à gauche) ---
    var rayons = [4.2, 2.6, 1.0, -0.6, -2.2].map(function (y) {
      return board.create('arrow', [[-7.85, y], [-6.85, y]], opts({ strokeColor: C_SOLEIL, strokeWidth: 2, lastArrow: { type: 2, size: 5 } }));
    });
    var labRayons = texte('lab-rayons', -7.85, 4.75, 'lumière du Soleil', { anchorX: 'left', anchorY: 'middle', fontSize: 11, strokeColor: C_SOLEIL, cssStyle: 'font-weight:700' });
    // --- le Soleil et l'orbite de la Terre (volet 4) ---
    var soleil = forme('soleil', { strokeColor: '#b45309', strokeWidth: 1.5, fillColor: '#facc15', fillOpacity: 1, layer: 4 }, function () { return volet === 'duree' ? disque(S4, 0.5) : null; });
    var labSoleil = texte('lab-soleil', S4[0] + 0.7, S4[1], 'Soleil', { anchorX: 'left', anchorY: 'middle', fontSize: 11, strokeColor: '#b45309', cssStyle: 'font-weight:700' });
    forme('orbite-terre', { strokeColor: '#94a3b8', strokeWidth: 1, dash: 2, fillOpacity: 0, layer: 2 }, function () { return volet === 'duree' ? arc(S4, RT4, 62 * Math.PI / 180, 120 * Math.PI / 180) : null; });
    // le départ (jour 0), en fantôme, et la direction d'une étoile lointaine : la même depuis les deux places de la Terre
    function depart() { var E = [S4[0] + RT4 * Math.cos(A0), S4[1] + RT4 * Math.sin(A0)]; return { E: E, M: [E[0] - R4 * Math.cos(A0), E[1] - R4 * Math.sin(A0)] }; }
    forme('fantome', { strokeColor: '#94a3b8', strokeWidth: 1, dash: 2, fillOpacity: 0, layer: 3 }, function () {
      if (volet !== 'duree' || etat.jour < 0.5) return null;
      var d = depart(); return disque(d.E, 0.42).concat([null], disque(d.M, 0.22));
    });
    var etoile = forme('etoile', { strokeColor: C_GRIS, strokeWidth: 1.2, dash: 3, fillOpacity: 0, layer: 3 }, function () {
      if (volet !== 'duree') return null;
      var u = [-Math.cos(A0), -Math.sin(A0)], d = depart(), E = scene().E, L = 2.3;
      return [d.E, [d.E[0] + L * u[0], d.E[1] + L * u[1]], null, E, [E[0] + L * u[0], E[1] + L * u[1]]];
    });
    var labEtoile = texte('lab-etoile', function () { return scene().E[0] - 2.3 * Math.cos(A0) - 0.15; }, function () { return scene().E[1] - 2.3 * Math.sin(A0) + 0.1; },
      'vers une étoile lointaine', { anchorX: 'right', anchorY: 'middle', fontSize: 10, strokeColor: C_GRIS });
    forme('terre-soleil', { strokeColor: C_SOLEIL, strokeWidth: 1.2, dash: 3, fillOpacity: 0, layer: 3 }, function () { return volet === 'duree' ? [scene().E, S4] : null; });

    // --- l'orbite de la Lune : un cercle vu de dessus, un trait penché vu de profil ---
    forme('orbite-lune', { strokeColor: '#94a3b8', strokeWidth: 1, dash: 2, fillOpacity: 0, layer: 2 }, function () {
      var s = scene();
      if (vueDeDessus()) return disque(s.E, s.R);
      var t = etat.tau * Math.PI / 180;
      return [[s.E[0] - (s.R + 0.5) * Math.cos(t), s.E[1] + (s.R + 0.5) * Math.sin(t)], [s.E[0] + (s.R + 0.5) * Math.cos(t), s.E[1] - (s.R + 0.5) * Math.sin(t)]];
    });
    // --- les ombres : à l'opposé du Soleil ---
    var ombreTerre = forme('ombre-terre', { strokeWidth: 0, strokeOpacity: 0, fillColor: '#0f172a', fillOpacity: 0.3, layer: 1 }, function () {
      if (!ombreTerreVisible()) return null;
      var s = scene(); return bande(s.E[0], s.E[0] + 3.7, s.E[1], s.rE);
    });
    var labOmbreTerre = texte('lab-ombre-terre', E0[0] + 0.9, function () { return E0[1] + (volet === 'ombre' ? -0.85 : 0.85); }, 'ombre de la Terre', { anchorX: 'left', anchorY: 'middle', fontSize: 10, strokeColor: C_INK, cssStyle: 'font-weight:700' });
    var ombreLune = forme('ombre-lune', { strokeWidth: 0, strokeOpacity: 0, fillColor: '#0f172a', fillOpacity: 0.3, layer: 1 }, function () {
      if (!ombreLuneVisible()) return null;
      var s = scene(), touche = Math.abs(s.M[1] - s.E[1]) < s.rE;
      return bande(s.M[0], touche ? s.E[0] : s.E[0] + 2.2, s.M[1], s.rM);
    });
    var labOmbreLune = texte('lab-ombre-lune', function () { return scene().M[0] + 0.5; }, function () { return scene().M[1] + 0.62; }, 'ombre de la Lune',
      { anchorX: 'left', anchorY: 'middle', fontSize: 10, strokeColor: C_INK, cssStyle: 'font-weight:700' });
    // --- la Terre et la Lune : un disque de nuit, une moitié de jour tournée vers le Soleil ---
    forme('terre', { strokeColor: '#1e3a8a', strokeWidth: 1.5, fillColor: '#1e3a8a', fillOpacity: 1, layer: 5 }, function () { var s = scene(); return disque(s.E, s.rE); });
    forme('terre-jour', { strokeColor: '#1e3a8a', strokeWidth: 1, fillColor: '#60a5fa', fillOpacity: 1, layer: 6 }, function () { var s = scene(); return demi(s.E, s.rE, versSoleil(s.E)); });
    forme('lune', { strokeColor: '#334155', strokeWidth: 1.5, fillColor: C_NUIT, fillOpacity: 1, layer: 5 }, function () { var s = scene(); return disque(s.M, s.rM); });
    var luneJour = forme('lune-jour', { strokeColor: '#334155', strokeWidth: 1, fillColor: C_JOUR, fillOpacity: 1, layer: 6 }, function () { var s = scene(); return demi(s.M, s.rM, versSoleil(s.M)); });
    // --- ce qu'on voit depuis la Terre : la moitié de la Lune tournée vers nous, et la ligne de visée ---
    var visee = forme('visee', { strokeColor: C_VISEE, strokeWidth: 1.3, dash: 2, fillOpacity: 0, layer: 4 }, function () {
      if (!vueDeDessus()) return null;
      var s = scene(), a = Math.atan2(s.M[1] - s.E[1], s.M[0] - s.E[0]);
      return [[s.E[0] + s.rE * Math.cos(a), s.E[1] + s.rE * Math.sin(a)], [s.M[0] - (s.rM + 0.12) * Math.cos(a), s.M[1] - (s.rM + 0.12) * Math.sin(a)]];
    });
    var faceVue = forme('face-vue', { strokeColor: C_VISEE, strokeWidth: 3, fillOpacity: 0, layer: 7 }, function () {
      if (!vueDeDessus()) return null;
      var s = scene(), a = Math.atan2(s.E[1] - s.M[1], s.E[0] - s.M[0]);
      return arc(s.M, s.rM + 0.09, a - Math.PI / 2, a + Math.PI / 2);
    });
    texte('lab-terre', function () { return scene().E[0]; }, function () { var s = scene(); return vueDeDessus() && s.M[1] < s.E[1] - 0.3 ? s.E[1] + s.rE + 0.3 : s.E[1] - s.rE - 0.28; }, 'Terre', { anchorX: 'middle', anchorY: 'middle', fontSize: 11, strokeColor: '#1e3a8a', cssStyle: 'font-weight:700', layer: 9 });
    // la Lune : étiquette vers l'extérieur de l'orbite ; au volet 4, sur le côté (la ligne de l'étoile passe dans l'axe)
    texte('lab-lune', function () { var s = scene(), a = Math.atan2(s.M[1] - s.E[1], s.M[0] - s.E[0]); return volet === 'duree' ? s.M[0] + 0.75 * Math.sin(a) : s.M[0] + (s.rM + 0.5) * Math.cos(a); },
      function () { var s = scene(), a = Math.atan2(s.M[1] - s.E[1], s.M[0] - s.E[0]); if (volet === 'duree') return s.M[1] - 0.6 * Math.cos(a); return s.M[1] + (s.rM + 0.38) * Math.sin(a) + (vueDeDessus() ? 0 : (gauche() ? 0.55 : -0.8)); },
      'Lune', { anchorX: 'middle', anchorY: 'middle', fontSize: 11, strokeColor: '#334155', cssStyle: 'font-weight:700', layer: 9 });
    texte('note', -7.85, -3.45, function () { return vueDeDessus() ? 'Vu de dessus — schéma sans échelle. En violet : la moitié de la Lune tournée vers la Terre.' : 'Vu de profil — schéma sans échelle, pente exagérée (5° en vrai).'; },
      { anchorX: 'left', anchorY: 'middle', fontSize: 10, strokeColor: C_GRIS });

    /* ==================================================================== */
    /* Le ciel : la Lune vue depuis la Terre                                 */
    /* ==================================================================== */
    var CIEL = { x1: 2.5, y1: -0.4, x2: 6.9, y2: 4.6, cx: 4.7 };
    board.create('polygon', [[CIEL.x1, CIEL.y1], [CIEL.x2, CIEL.y1], [CIEL.x2, CIEL.y2], [CIEL.x1, CIEL.y2]],
      opts({ borders: { strokeColor: '#0f172a', strokeWidth: 1 }, fillColor: '#0f172a', fillOpacity: 1, vertices: { visible: false }, layer: 0 }));
    texte('lab-ciel', CIEL.cx, 5.0, 'Ce qu\'on voit depuis la Terre', { anchorX: 'middle', anchorY: 'middle', fontSize: 11, strokeColor: C_VISEE, cssStyle: 'font-weight:700' });
    function rCiel() { return volet === 'eclipses' ? 0.9 : 1.7; }
    // de profil, la Lune passe au-dessus du Soleil dans le ciel — ou pile devant
    function cCiel() { return volet === 'eclipses' ? [CIEL.cx, 1.3 + (gauche() ? 2.1 * etat.tau / PENTE : 0)] : [CIEL.cx, 2.1]; }
    forme('ciel-soleil', { strokeColor: '#f59e0b', strokeWidth: 2, fillColor: '#facc15', fillOpacity: 1, layer: 2 }, function () { return volet === 'eclipses' && gauche() ? disque([CIEL.cx, 1.3], 0.9) : null; });
    forme('ciel-disque', { strokeColor: '#64748b', strokeWidth: 1, fillColor: '#334155', fillOpacity: 1, layer: 3 }, function () { return disque(cCiel(), rCiel()); });
    var cielEclaire = forme('ciel-eclaire', { strokeColor: '#fef9c3', strokeWidth: 0.5, fillColor: C_JOUR, fillOpacity: 1, layer: 4 }, function () { return MathsView.lunePhase(cCiel(), rCiel(), phi()); });
    // volet 2 : des méridiens sur la Lune, tous les 30°. La Lune nous montre toujours la même face : ils ne bougent pas.
    // Ils sont courbés parce que la Lune est une boule — exactement comme la limite entre le jour et la nuit.
    var MERIDIENS = [-60, -30, 0, 30, 60];
    var meridiens = forme('ciel-meridiens', { strokeColor: '#94a3b8', strokeWidth: 1, fillOpacity: 0, layer: 5 }, function () {
      if (volet !== 'ombre') return null;
      var pts = [];
      MERIDIENS.forEach(function (d, i) { if (i) pts.push(null); pts = pts.concat(MathsView.luneMeridien(cCiel(), rCiel(), d * Math.PI / 180)); });
      return pts;
    });
    // … et des parallèles, tous les 30° aussi. On regarde la Lune depuis le plan de son équateur : chaque parallèle
    // est un cercle vu par la tranche, donc un trait droit — plus court et plus serré contre ses voisins vers les pôles.
    var paralleles = forme('ciel-paralleles', { strokeColor: '#94a3b8', strokeWidth: 1, fillOpacity: 0, layer: 5 }, function () {
      if (volet !== 'ombre') return null;
      var pts = [], c = cCiel(), r = rCiel();
      MERIDIENS.forEach(function (d, i) {
        var l = d * Math.PI / 180, y = c[1] + r * Math.sin(l), dx = r * Math.cos(l);
        if (i) pts.push(null);
        pts.push([c[0] - dx, y], [c[0] + dx, y]);
      });
      return pts;
    });
    function nomPhase() {
      if (volet === 'eclipses') {
        if (etat.sit === 'es') return alignement() >= 1 ? 'éclipse de Soleil' : 'nouvelle lune';
        if (etat.sit === 'el') return alignement() >= 1 ? 'éclipse de Lune' : 'pleine lune';
        return gauche() ? 'nouvelle lune' : 'pleine lune';
      }
      return NOMS[indicePhase(phi())];
    }
    texte('phase', CIEL.cx, -1.0, nomPhase, { anchorX: 'middle', anchorY: 'middle', fontSize: 17, strokeColor: C_INK, cssStyle: 'font-weight:700' });
    texte('sous-phase', CIEL.cx, -1.65, function () {
      if (volet === 'eclipses') return gauche() ? (alignement() >= 1 ? 'la Lune cache le Soleil' : 'la Lune passe à côté du Soleil : on ne la voit pas') : (alignement() >= 1 ? 'la Lune est dans l\'ombre de la Terre' : 'entièrement éclairée');
      if (volet === 'duree') return 'jour ' + fmt(etat.jour);
      var i = indicePhase(phi());
      if (i === 0) return 'on ne la voit pas';
      if (i === 4) return 'tout le disque';
      return i < 4 ? 'elle croît : « p » comme premier' : 'elle décroît : « d » comme dernier';
    }, { anchorX: 'middle', anchorY: 'middle', fontSize: 11, strokeColor: C_GRIS });

    /* ==================================================================== */
    /* Du state au dessin                                                    */
    /* ==================================================================== */
    function refresh() {
      var loin = volet !== 'duree', rouge = volet === 'eclipses' && !gauche() ? alignement() : 0;
      rayons.forEach(function (r) { r.setAttribute({ visible: loin }); });
      labRayons.setAttribute({ visible: loin });
      soleil.setAttribute({ visible: !loin }); labSoleil.setAttribute({ visible: !loin });
      etoile.setAttribute({ visible: !loin }); labEtoile.setAttribute({ visible: !loin });
      ombreTerre.setAttribute({ visible: ombreTerreVisible(), fillOpacity: 0.3 * (volet === 'ombre' ? etat.ombre : 1) });
      labOmbreTerre.setAttribute({ visible: ombreTerreVisible() && (volet !== 'ombre' || etat.ombre >= 1) });
      ombreLune.setAttribute({ visible: ombreLuneVisible() }); labOmbreLune.setAttribute({ visible: ombreLuneVisible() });
      meridiens.setAttribute({ visible: volet === 'ombre' }); paralleles.setAttribute({ visible: volet === 'ombre' });
      visee.setAttribute({ visible: vueDeDessus() }); faceVue.setAttribute({ visible: vueDeDessus() });
      // dans l'ombre de la Terre, la Lune n'est plus éclairée que par une faible lueur rougeâtre
      var teinte = melange(C_JOUR, '#9a3412', rouge);
      luneJour.setAttribute({ fillColor: teinte });
      cielEclaire.setAttribute({ fillColor: teinte, strokeColor: teinte });
      if (refs && refs.jour && volet !== 'eclipses') {
        var j = volet === 'duree' ? etat.jour : Math.min(29.5, etat.phi * LUNAISON / (2 * Math.PI));
        refs.jour.value = String(Math.round(j * 2) / 2);
        if (refs.jour.nextSibling) refs.jour.nextSibling.textContent = refs.jour.value;
      }
      ecrirePanneau();
    }
    function redraw() { refresh(); board.update(); }

    /* ==================================================================== */
    /* Le panneau                                                            */
    /* ==================================================================== */
    var panel = document.createElement('div');
    panel.className = 'props-panel melange-panel';
    function b(t) { return '<b>' + t + '</b>'; }
    var EXPLICATION = [
      'La Lune est ' + b('entre la Terre et le Soleil') + '. Sa moitié éclairée est tournée vers le Soleil ; la moitié tournée vers nous (en violet) est dans la nuit. On ne voit pas la Lune.',
      'La Lune a fait un huitième de tour. La moitié tournée vers nous mord un peu sur la moitié éclairée : on voit un ' + b('fin croissant, à droite') + '.',
      'Un ' + b('quart de tour') + ' : la Lune est « sur le côté ». La moitié tournée vers nous est pour moitié éclairée, pour moitié dans la nuit : on voit un ' + b('demi-disque, à droite') + '. (« Quartier » : un quart du tour.)',
      'Trois huitièmes de tour : on voit presque toute la moitié éclairée. La Lune est bossue — on dit ' + b('gibbeuse') + '.',
      'Un demi-tour : la ' + b('Terre est entre le Soleil et la Lune') + '. La moitié éclairée de la Lune est exactement celle qui est tournée vers nous : on voit ' + b('tout le disque') + '.',
      'La Lune continue son tour : la partie éclairée qu\'on voit diminue, et elle est maintenant ' + b('à gauche') + '.',
      b('Trois quarts de tour') + ' : de nouveau un demi-disque, mais ' + b('à gauche') + '.',
      'Presque un tour : il ne reste qu\'un ' + b('fin croissant, à gauche') + ', avant la prochaine nouvelle lune.'
    ];
    function ecrirePanneau() {
      var html = '', e = etat.etape;
      function titre(t) { html += '<div class="props-label">' + t + '</div>'; }
      function p(t) { html += '<p>' + t + '</p>'; }
      if (volet === 'phases') {
        if (e === 0) {
          titre('Toujours à moitié éclairée');
          p('Le Soleil, très loin à gauche, éclaire la ' + b('moitié') + ' de la Terre et la ' + b('moitié') + ' de la Lune : celle qui est tournée vers lui. Ça ne change jamais.');
          p('Ce qui change, c\'est la place de la Lune : elle fait le tour de la Terre en un mois. Depuis la Terre, on ne voit que la moitié de la Lune tournée vers nous (l\'arc ' + b('violet') + '). Appuie sur ' + b('Suivante') + ', ou déplace le curseur.');
        } else {
          var i = e === 'libre' ? indicePhase(phi()) : (e - 1) % 8;
          titre(e === 9 ? 'Le tour est bouclé : de nouveau la nouvelle lune' : (e === 'libre' ? '' : 'Phase ' + (i + 1) + ' sur 8 : ') + NOMS[i]);
          p(e === 9 ? 'La Lune est revenue entre la Terre et le Soleil. D\'une nouvelle lune à la suivante, il s\'écoule ' + b('29 jours ½') + ' (le volet 4 explique ce nombre). Et tout recommence, dans le même ordre.' : EXPLICATION[i]);
          if (i === 1 || i === 2) p(b('L\'astuce.') + ' Ajoute une barre droite à gauche de la partie éclairée : tu dessines un ' + b('p') + ', comme ' + b('p') + 'remier. La Lune croît.');
          if (i === 6 || i === 7) p(b('L\'astuce.') + ' Ajoute une barre droite à droite de la partie éclairée : tu dessines un ' + b('d') + ', comme ' + b('d') + 'ernier. La Lune décroît.');
        }
      } else if (volet === 'ombre') {
        var j = e === 'libre' ? indicePhase(phi()) : -1;
        if (e === 0) {
          titre('La partie sombre, c\'est l\'ombre de la Terre ?');
          p('Beaucoup de gens le croient : la Terre ferait de l\'ombre sur la Lune. Regardons où est vraiment l\'ombre de la Terre. Appuie sur ' + b('Suivante') + '.');
        } else if (e === 1 || (e === 'libre' && (j === 0 || j === 1 || j === 7))) {
          titre('L\'ombre part à l\'opposé du Soleil');
          p('La Terre arrête la lumière : son ombre s\'étend ' + b('derrière elle, à l\'opposé du Soleil') + '. Or la Lune est ici ' + b('du côté du Soleil') + ' : l\'ombre de la Terre ne peut pas l\'atteindre. Et pourtant, on ne voit qu\'un croissant…');
        } else if (e === 2 || (e === 'libre' && (j === 2 || j === 6 || j === 3 || j === 5))) {
          titre('Loin de l\'ombre, et pourtant en partie sombre');
          p('La Lune est ' + b('loin de l\'ombre de la Terre') + '. Sa partie sombre n\'est donc pas une ombre portée : c\'est la moitié de la Lune qui ' + b('tourne le dos au Soleil') + '. C\'est la ' + b('nuit sur la Lune') + ', comme il fait nuit sur la moitié de la Terre.');
        } else {
          titre('Près de l\'ombre… la Lune est pleine !');
          p('C\'est à la pleine lune que la Lune passe le plus près de l\'ombre de la Terre — et c\'est justement là qu\'on la voit ' + b('entièrement éclairée') + '. L\'idée de l\'ombre ne tient pas.');
          p('Vue de dessus, la Lune semble traverser l\'ombre. En réalité elle passe presque toujours ' + b('au-dessus ou au-dessous') + ' : c\'est le volet 3.');
        }
        p('Dans le ciel, la Lune porte un quadrillage, comme un globe. Les ' + b('méridiens') + ' vont d\'un pôle à l\'autre : sur une ' + b('boule') + ', ils paraissent ' + b('courbés') + ', de plus en plus vers le bord. La limite entre le jour et la nuit est courbée de la même façon.');
        p('Les ' + b('parallèles') + ' sont des cercles qu\'on voit ' + b('par la tranche') + ' : ils paraissent droits, et de plus en plus serrés vers les pôles.');
      } else if (volet === 'eclipses') {
        if (etat.sit === 'repos') {
          titre('On regarde maintenant de profil');
          p('L\'orbite de la Lune n\'est pas dans le même plan que celle de la Terre : elle est ' + b('penchée') + ' (de 5° ; la pente est exagérée sur le dessin). Appuie sur ' + b('Suivante') + '.');
        } else if (etat.sit === 'nl') {
          titre('Nouvelle lune ordinaire : pas d\'éclipse');
          p('La Lune est du côté du Soleil, mais ' + b('au-dessus') + ' de la ligne Soleil – Terre. Son ombre passe au-dessus de la Terre. Dans le ciel, la Lune passe près du Soleil sans le cacher.');
        } else if (etat.sit === 'es') {
          titre('Éclipse de Soleil');
          p('Cette fois, la Lune est ' + b('pile sur la ligne') + ' Soleil – Terre : ' + b('Soleil, Lune, Terre') + ' sont alignés. L\'ombre de la Lune touche la Terre : à cet endroit, la Lune ' + b('cache le Soleil') + ' en plein jour.');
          p('Toujours à la ' + b('nouvelle lune') + '. Attention : on ne regarde jamais le Soleil sans lunettes spéciales, même pendant une éclipse.');
        } else if (etat.sit === 'pl') {
          titre('Pleine lune ordinaire : pas d\'éclipse');
          p('La Lune est de l\'autre côté de la Terre, mais ' + b('au-dessous') + ' de son ombre. Rien ne l\'empêche de recevoir la lumière du Soleil : elle est pleine.');
        } else {
          titre('Éclipse de Lune');
          p('La Lune est pile sur la ligne : ' + b('Soleil, Terre, Lune') + ' sont alignés. Elle entre dans ' + b('l\'ombre de la Terre') + ' et s\'assombrit, avec une teinte rougeâtre. Cette fois, oui, c\'est bien l\'ombre de la Terre !');
          p('Toujours à la ' + b('pleine lune') + ', et seulement de temps en temps : c\'est une éclipse, pas une phase.');
        }
      } else {
        var d = etat.jour, i4 = indicePhase(phi()), tourFait = d >= SIDERAL - 0.05;
        if (e === 0) {
          titre('Jour 0 : nouvelle lune');
          p('On voit maintenant le Soleil, et la Terre sur son orbite. La Lune est entre la Terre et le Soleil : nouvelle lune. Le trait gris pointe vers une ' + b('étoile lointaine') + ' : il servira de repère. Appuie sur ' + b('Suivante') + '.');
        } else if (e === 1 || (e === 'libre' && !tourFait)) {
          titre('Jour ' + fmt(d) + (e === 1 && tourFait ? ' : la Lune a fait un tour complet' : ' : ' + NOMS[i4]));
          if (tourFait) p('Après ' + b('27 jours ⅓') + ', la Lune est revenue dans la direction de l\'étoile : elle a fait ' + b('un tour complet') + '. Mais pendant ce temps, la ' + b('Terre a avancé') + ' autour du Soleil : la Lune n\'est pas encore revenue entre la Terre et le Soleil. Ce n\'est pas encore la nouvelle lune !');
          else p('La Lune tourne autour de la Terre, et la Terre avance en même temps autour du Soleil. Suis la Lune : quand reviendra-t-elle dans la direction de l\'étoile ? Et entre la Terre et le Soleil ?');
        } else {
          titre('Jour ' + fmt(d) + (d >= LUNAISON - 0.1 ? ' : de nouveau la nouvelle lune' : ' : ' + NOMS[i4]));
          p('La Lune doit tourner encore ' + b('un peu plus de 2 jours') + ' pour rattraper l\'alignement avec le Soleil. D\'une nouvelle lune à la suivante (ou d\'une pleine lune à la suivante), il faut ' + b('29 jours ½') + ' : c\'est une ' + b('lunaison') + '.');
          p('27 jours ⅓ pour un tour ; 29 jours ½ pour retrouver la même phase. La différence vient du mouvement de la Terre autour du Soleil.');
        }
      }
      html += '<p class="etats-molecules">La Lune est toujours à moitié éclairée par le Soleil. Sa phase dépend de l\'endroit d\'où on la regarde : de la place de la Terre.</p>';
      panel.innerHTML = html;
    }

    /* ==================================================================== */
    /* Les animations                                                        */
    /* ==================================================================== */
    var anim = null;
    function raz() {
      etat.etape = 0; etat.phi = volet === 'ombre' ? Math.PI / 4 : 0; etat.ombre = 0; etat.sit = 'repos'; etat.tau = PENTE; etat.jour = 0;
      redraw();
    }
    function plan() {
      var st = [];
      function etape(n, dur, pose) { st.push({ dur: dur, step: function (p) { etat.etape = n; pose(p); refresh(); }, after: function () { etat.etape = n; pose(1); refresh(); } }); }
      if (volet === 'phases') {
        // 1 : la nouvelle lune, sur place ; 2 à 8 : un huitième de tour à chaque fois ; 9 : le tour est bouclé
        etape(1, 300, function () { etat.phi = 0; });
        for (var i = 2; i <= 9; i++) (function (i) { etape(i, 1400, function (p) { etat.phi = (i - 2 + p) * Math.PI / 4; }); })(i);
      } else if (volet === 'ombre') {
        etape(1, 900, function (p) { etat.phi = Math.PI / 4; etat.ombre = p; });
        etape(2, 1400, function (p) { etat.ombre = 1; etat.phi = Math.PI / 4 * (1 + p); });
        etape(3, 1800, function (p) { etat.ombre = 1; etat.phi = Math.PI / 2 * (1 + p); });
      } else if (volet === 'eclipses') {
        etape(1, 700, function () { etat.sit = 'nl'; etat.tau = PENTE; });
        etape(2, 1600, function (p) { etat.sit = 'es'; etat.tau = PENTE * (1 - p); });
        etape(3, 700, function () { etat.sit = 'pl'; etat.tau = PENTE; });
        etape(4, 1600, function (p) { etat.sit = 'el'; etat.tau = PENTE * (1 - p); });
      } else {
        etape(1, 5000, function (p) { etat.jour = SIDERAL * p; });
        etape(2, 1500, function (p) { etat.jour = SIDERAL + (LUNAISON - SIDERAL) * p; });
      }
      return st;
    }
    function marquer() {
      VOLETS.forEach(function (v) { chips[v.cle].className = 'ineq-preset' + (v.cle === volet ? ' active' : ''); });
      if (refs && refs.jour) { refs.jour.value = '0'; if (refs.jour.nextSibling) refs.jour.nextSibling.textContent = '0'; }
    }
    function lancer() {
      anim.cancel();
      marquer();
      raz();
      anim.runSteps(plan(), raz);
    }
    function curseur(v) {
      if (volet === 'eclipses') return;                 // de profil, on avance par étapes
      anim.cancel();
      var j = Math.max(0, Math.min(29.5, v));
      etat.etape = 'libre'; etat.ombre = 1; etat.sit = 'repos'; etat.tau = PENTE;
      etat.jour = j; etat.phi = 2 * Math.PI * j / LUNAISON;
      redraw();
    }

    /* ==================================================================== */
    /* Les choix                                                             */
    /* ==================================================================== */
    var rangee = document.createElement('div');
    rangee.className = 'ineq-presets melange-choix mv-volets';
    VOLETS.forEach(function (v) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset'; bt.textContent = v.nom;
      bt.onclick = function () { volet = v.cle; lancer(); };
      rangee.appendChild(bt); chips[v.cle] = bt;
    });
    mv.extras.appendChild(rangee);

    refs = mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer },
      { type: 'slider', id: 'jour', label: 'Déplacer la Lune : jour', min: 0, max: 29.5, step: 0.5, value: 0, onInput: curseur },
      { type: 'button', id: 'reset', label: '↺ Réinitialiser', onClick: function () { anim.cancel(); marquer(); raz(); } }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);

    lancer();   // charge les étapes : en pas à pas, la figure attend le premier « Suivante »
  }
});
