/*
 * La courbe de température de l'eau : chauffer, refroidir (5ème, physique-chimie).
 *
 * Le graphique de la leçon « Les trois états de l'eau », pris pour lui-même :
 * comment on le CONSTRUIT, et comment on le LIT. Deux graphiques, au choix :
 *   – on chauffe : de la glace à −20 °C jusqu'à la vapeur à 120 °C — la courbe
 *     monte, avec un palier à 0 °C (fusion) et un palier à 100 °C (ébullition) ;
 *   – on refroidit : de la vapeur à 120 °C jusqu'à la glace à −20 °C — la courbe
 *     descend, avec un palier à 100 °C (liquéfaction) et un palier à 0 °C
 *     (solidification).
 *
 * À gauche, l'expérience : un tube, un thermomètre, un chronomètre. Toutes les
 * deux minutes, une mesure : une colonne du tableau (sous la figure), une croix
 * sur le graphique. Puis on relie les croix, et on nomme les zones. Le curseur
 * « Lire à l'instant t » promène ensuite un point sur la courbe : la
 * température, ce qu'il y a dans le tube, et la durée du palier.
 *
 * Tout le dessin découle d'un ÉTAT (le graphique choisi, la phase, son
 * avancement, l'instant lu) que refresh() traduit en positions et attributs
 * AVANT board.update(). Chaque étape pose un état absolu.
 */
MathsView.register({
  id: 'courbe-changement-etat',
  title: 'La courbe de température de l\'eau : chauffer, refroidir',
  level: '5eme',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'États de la matière',
  exercices: ['pc-etats-eau'],
  theme: 'Construire et lire le graphique de la température en fonction du temps : la courbe monte ou descend, et s\'arrête sur un palier à 0 °C et à 100 °C',
  description:
    'Pendant qu\'on <strong>chauffe</strong> de la glace, ou qu\'on <strong>refroidit</strong> de la vapeur, on relève ' +
    'la <strong>température</strong> toutes les deux minutes. Chaque mesure donne une croix sur le graphique : ' +
    'le <strong>temps</strong> en abscisse, la <strong>température</strong> en ordonnée.' +
    '<br>Choisis le graphique, puis avance pas à pas : les croix se posent, on les relie, et la courbe montre ' +
    'deux <strong>paliers</strong> — à <strong>0 °C</strong> et à <strong>100 °C</strong> — pendant lesquels l\'eau change ' +
    'd\'état. Le curseur te laisse ensuite <strong>lire</strong> la courbe à n\'importe quel instant.',
  notes:
    '<ul>' +
    '<li><strong>Construire le graphique.</strong> On mesure deux grandeurs en même temps : le <strong>temps</strong> ' +
    '(chronomètre, en minutes) et la <strong>température</strong> (thermomètre, en °C). On range les mesures dans un ' +
    'tableau. Sur le graphique, le temps est en <strong>abscisse</strong> (axe horizontal), la température en ' +
    '<strong>ordonnée</strong> (axe vertical) ; chaque colonne du tableau donne une croix ; on relie les croix à la règle.</li>' +
    '<li><strong>Comment on lit un graphique.</strong> Sur l\'axe des <strong>abscisses</strong>, quand on va vers la ' +
    'droite, le <strong>temps avance</strong>. Sur l\'axe des <strong>ordonnées</strong>, quand on va vers le haut, la ' +
    '<strong>température augmente</strong> ; quand on va vers le bas, elle <strong>diminue</strong>. Le graphique décrit ' +
    'donc l\'<strong>évolution de la température en fonction du temps</strong>.</li>' +
    '<li><strong>Lire une valeur.</strong> On part d\'un instant sur l\'axe du temps, on monte jusqu\'à la courbe, puis on ' +
    'va lire la température sur l\'axe vertical. La courbe <strong>monte</strong> : la température augmente (on chauffe). ' +
    'Elle <strong>descend</strong> : la température diminue (on refroidit).</li>' +
    '<li><strong>Le palier.</strong> Un morceau <strong>horizontal</strong> : le temps passe, la température ne change pas. ' +
    'C\'est le signe d\'un <strong>changement d\'état</strong> : pendant le palier, deux états sont présents ensemble.</li>' +
    '<li><strong>Quand on chauffe.</strong> Palier à 0 °C : la <strong>fusion</strong> (glace + eau liquide). Palier à ' +
    '100 °C : l\'<strong>ébullition</strong> (eau liquide + vapeur).</li>' +
    '<li><strong>Quand on refroidit.</strong> Les mêmes températures, dans l\'autre sens. Palier à 100 °C : la ' +
    '<strong>liquéfaction</strong> (vapeur + eau liquide). Palier à 0 °C : la <strong>solidification</strong> ' +
    '(eau liquide + glace).</li>' +
    '<li><strong>La durée d\'un changement d\'état</strong> se lit sur l\'axe du temps : fin du palier − début du palier.</li>' +
    '<li><strong>Pour les curieux.</strong> Ces paliers bien plats sont la signature d\'un <strong>corps pur</strong>. ' +
    'Avec de l\'eau salée (un mélange), la température continue de changer pendant le changement d\'état : pas de palier.</li>' +
    '</ul>',
  board: { boundingbox: [-8, 6.2, 8, -3.8], keepaspectratio: true, axis: false },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'La courbe de température de l\'eau',
    figures: [{
      legende: 'On chauffe : la courbe monte, deux paliers.',
      boundingbox: [-4.4, 150, 26.5, -62],
      keepaspectratio: false,
      largeur: 50, hauteur: 30,
      dessine: function (board) { MathsView.courbeEauFiche(board, [[0, -20], [2, 0], [6, 0], [16, 100], [22, 100], [24, 120]], [['glace', 2.8, -22, 'left'], ['fusion', 4, 14, 'middle', 1], ['liquide', 12.6, 40, 'left'], ['ébullition', 19, 114, 'middle', 1], ['vapeur', 24.6, 84, 'right']], '#dc2626'); }
    }, {
      legende: 'On refroidit : la courbe descend, les mêmes paliers.',
      boundingbox: [-4.4, 150, 26.5, -62],
      keepaspectratio: false,
      largeur: 50, hauteur: 30,
      dessine: function (board) { MathsView.courbeEauFiche(board, [[0, 120], [2, 100], [8, 100], [18, 0], [22, 0], [24, -20]], [['vapeur', 0.8, 84, 'left'], ['liquéfaction', 5, 114, 'middle', 1], ['liquide', 14.2, 62, 'left'], ['solidification', 18.4, 14, 'left', 1], ['glace', 23.3, -27, 'right']], '#1d4ed8'); }
    }],
    points: [
      '<b>Abscisse</b> : le temps — vers la droite, il <b>avance</b>. <b>Ordonnée</b> : la température — vers le haut elle <b>augmente</b>, vers le bas elle <b>diminue</b>.',
      'Le graphique décrit l\'évolution de la <b>température en fonction du temps</b>. Une mesure = une croix ; on relie les croix.',
      'La courbe <b>monte</b> : on chauffe. Elle <b>descend</b> : on refroidit.',
      '<b>Palier</b> = morceau horizontal : la température ne change pas, l\'eau <b>change d\'état</b> (deux états ensemble).',
      'On chauffe : palier à <b>0 °C</b> (fusion), palier à <b>100 °C</b> (ébullition).',
      'On refroidit : palier à <b>100 °C</b> (liquéfaction), palier à <b>0 °C</b> (solidification).',
      'Durée du changement d\'état = fin du palier − début du palier.'
    ],
    exemples: [
      'Palier de 2 min à 6 min : la fusion dure 6 − 2 = 4 min.',
      'À 50 °C, la courbe n\'est pas sur un palier : un seul état, l\'eau liquide.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les deux graphiques                                                   */
    /* ==================================================================== */
    // coudes : (temps en min, température en °C). Les coudes tombent sur des
    // minutes paires : relier les mesures redonne exactement la courbe.
    var GRAPHES = [
      { cle: 'chauffe', nom: '🔥 On chauffe', titre: 'On chauffe : de la glace à la vapeur', chauffe: true, col: '#dc2626',
        coudes: [[0, -20], [2, 0], [6, 0], [16, 100], [22, 100], [24, 120]],
        segs: [{ etat: 'solide', nom: 'glace' }, { de: 'solide', a: 'liquide', nom: 'fusion' }, { etat: 'liquide', nom: 'eau liquide' },
               { de: 'liquide', a: 'gaz', nom: 'ébullition' }, { etat: 'gaz', nom: 'vapeur' }] },
      { cle: 'refroidit', nom: '❄️ On refroidit', titre: 'On refroidit : de la vapeur à la glace', chauffe: false, col: '#1d4ed8',
        coudes: [[0, 120], [2, 100], [8, 100], [18, 0], [22, 0], [24, -20]],
        segs: [{ etat: 'gaz', nom: 'vapeur' }, { de: 'gaz', a: 'liquide', nom: 'liquéfaction' }, { etat: 'liquide', nom: 'eau liquide' },
               { de: 'liquide', a: 'solide', nom: 'solidification' }, { etat: 'solide', nom: 'glace' }] }
    ];
    var TMAX = 24, PAS = 2, T_MIN = -40, T_MAX = 140, PAS_T = 20;
    var NOM_ETAT = { solide: 'glace', liquide: 'eau liquide', gaz: 'vapeur d\'eau' };
    var FOND = { solide: '#dbeafe', liquide: '#cffafe', gaz: '#f1f5f9', palier: '#fef3c7' };
    var C_INK = '#1e293b', C_GRIS = '#64748b', C_AXE = '#334155', C_PALIER = '#b45309';

    function fmt(v) { return String(Math.round(v * 10) / 10).replace('.', ',').replace('-', '−'); }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var S = GRAPHES[0];
    var phase = 'repos';      // repos | premier | seg | relie | zones | lecture
    var frac = 0, kSeg = 0, tLect = 0;
    var chips = {}, refs = null;

    function Tde(t) {
      var c = S.coudes;
      for (var i = 1; i < c.length; i++) if (t <= c[i][0]) return c[i - 1][1] + (c[i][1] - c[i - 1][1]) * (t - c[i - 1][0]) / (c[i][0] - c[i - 1][0]);
      return c[c.length - 1][1];
    }
    function debut(k) { return S.coudes[k][0]; }
    function fin(k) { return S.coudes[k + 1][0]; }
    // l'instant montré par le chronomètre
    function temps() {
      if (phase === 'seg') return debut(kSeg) + frac * (fin(kSeg) - debut(kSeg));
      if (phase === 'relie' || phase === 'zones') return TMAX;
      return phase === 'lecture' ? tLect : 0;
    }
    // le morceau de courbe où l'on est, et l'avancement dans ce morceau
    function situation() {
      if (phase === 'seg') return { k: kSeg, p: frac };
      var t = temps(), k = 0;
      while (k < S.segs.length - 1 && t >= fin(k)) k++;
      return { k: k, p: (t - debut(k)) / (fin(k) - debut(k)) };
    }
    // ce qu'il y a dans le tube : les parts de solide, de liquide, de gaz
    function parts() {
      var s = situation(), seg = S.segs[s.k], r = { solide: 0, liquide: 0, gaz: 0 };
      if (seg.etat) r[seg.etat] = 1; else { r[seg.de] = 1 - s.p; r[seg.a] = s.p; }
      return r;
    }
    function nMesures() {
      if (phase === 'repos') return 0;
      if (phase === 'premier') return frac >= 0.5 ? 1 : 0;
      if (phase === 'seg') return Math.floor((temps() + 1e-9) / PAS) + 1;
      return TMAX / PAS + 1;
    }
    function trace() { return phase === 'relie' ? frac * TMAX : (phase === 'zones' || phase === 'lecture') ? TMAX : 0; }
    function zonesVisibles() { return phase === 'zones' || phase === 'lecture'; }
    function curseurVisible() { return phase === 'premier' || phase === 'seg' || phase === 'lecture'; }

    /* ==================================================================== */
    /* La géométrie                                                          */
    /* ==================================================================== */
    var G = { x0: -2.5, y0: -2.7, w: 9.8, h: 7.6 };
    function X(t) { return G.x0 + t / TMAX * G.w; }
    function Y(T) { return G.y0 + (T - T_MIN) / (T_MAX - T_MIN) * G.h; }
    var TUBE = { x: -6.5, l: 0.65, bas: -2.5, haut: 3.2, plein: 3.0 };
    var THERMO = { x: -4.75, bas: -2.2, haut: 3.2 };

    var fixe = { fixed: true, highlight: false };
    function opts(o) { var r = {}; for (var k in fixe) r[k] = fixe[k]; for (k in o) r[k] = o[k]; return r; }
    function role(el, r, i) { el.mvRole = r; el.mvIndex = i; return el; }
    function chemin(o, donne) {
      var c = board.create('curve', [[0], [0]], opts(o));
      c.updateDataArray = function () {
        var pts = donne();
        if (!pts || !pts.length) { this.dataX = [NaN]; this.dataY = [NaN]; return; }
        this.dataX = pts.map(function (p) { return p ? p[0] : NaN; });
        this.dataY = pts.map(function (p) { return p ? p[1] : NaN; });
      };
      return c;
    }
    function texte(x, y, contenu, o) { return board.create('text', [x, y, contenu], opts(o)); }

    texte(2.4, 5.85, function () { return S.titre; }, { anchorX: 'middle', anchorY: 'middle', fontSize: 14, strokeColor: C_INK, cssStyle: 'font-weight:700' });

    /* ==================================================================== */
    /* Le graphique                                                          */
    /* ==================================================================== */
    // --- les zones, derrière tout le reste ---
    var zones = [], nomsZones = [], annotations = [];
    S.segs.forEach(function (_, k) {
      zones.push(role(chemin({ strokeWidth: 0, strokeOpacity: 0, fillOpacity: 0.6, layer: 0 }, function () {
        if (!zonesVisibles()) return null;
        var a = X(debut(k)), c = X(fin(k));
        return [[a, G.y0], [c, G.y0], [c, G.y0 + G.h], [a, G.y0 + G.h], [a, G.y0]];
      }), 'zone', k));
      nomsZones.push(role(texte(function () { return X((debut(k) + fin(k)) / 2); }, G.y0 + G.h - 0.28 - (k % 2) * 0.42, function () { return S.segs[k].nom; },
        { anchorX: 'middle', anchorY: 'middle', fontSize: 10, strokeColor: C_INK, cssStyle: 'font-weight:700', visible: false }), 'nom-zone', k));
      annotations.push(role(texte(function () { return X((debut(k) + fin(k)) / 2); }, function () { return Y(Tde(debut(k))) + 0.36; },
        function () { return S.segs[k].de ? 'palier à ' + fmt(Tde(debut(k))) + ' °C' : ''; },
        { anchorX: 'middle', anchorY: 'middle', fontSize: 10, strokeColor: C_PALIER, cssStyle: 'font-weight:700', visible: false, layer: 9 }), 'annotation', k));
    });
    // --- le quadrillage, les axes, les graduations ---
    chemin({ strokeColor: '#e2e8f0', strokeWidth: 1, fillOpacity: 0, layer: 1 }, function () {
      var pts = [], t, T;
      for (t = PAS; t <= TMAX; t += PAS) pts.push([X(t), G.y0], [X(t), G.y0 + G.h], null);
      for (T = T_MIN + PAS_T; T <= T_MAX; T += PAS_T) pts.push([G.x0, Y(T)], [G.x0 + G.w, Y(T)], null);
      return pts;
    });
    board.create('arrow', [[G.x0, G.y0], [G.x0 + G.w + 0.45, G.y0]], opts({ strokeColor: C_AXE, strokeWidth: 1.6, lastArrow: { type: 2, size: 5 } }));
    board.create('arrow', [[G.x0, G.y0], [G.x0, G.y0 + G.h + 0.45]], opts({ strokeColor: C_AXE, strokeWidth: 1.6, lastArrow: { type: 2, size: 5 } }));
    var titreT = texte(G.x0 + 0.15, G.y0 + G.h + 0.5, 'température (°C)', { anchorX: 'left', anchorY: 'middle', fontSize: 11, strokeColor: C_AXE, cssStyle: 'font-weight:700' });
    var titret = texte(G.x0 + G.w + 0.4, G.y0 - 0.75, 'temps (min)', { anchorX: 'right', anchorY: 'middle', fontSize: 11, strokeColor: C_AXE, cssStyle: 'font-weight:700' });
    for (var t = 0; t <= TMAX; t += PAS) {
      role(texte(X(t), G.y0 - 0.3, String(t), { anchorX: 'middle', anchorY: 'middle', fontSize: 10, strokeColor: C_AXE }), 'grad-t', t);
      board.create('segment', [[X(t), G.y0], [X(t), G.y0 - 0.1]], opts({ strokeColor: C_AXE, strokeWidth: 1.2 }));
    }
    for (var T = T_MIN + PAS_T; T <= T_MAX - PAS_T; T += PAS_T) {
      role(texte(G.x0 - 0.2, Y(T), fmt(T), { anchorX: 'right', anchorY: 'middle', fontSize: 10, strokeColor: C_AXE, cssStyle: T === 0 || T === 100 ? 'font-weight:700' : '' }), 'grad-T', T);
      board.create('segment', [[G.x0, Y(T)], [G.x0 - 0.1, Y(T)]], opts({ strokeColor: C_AXE, strokeWidth: 1.2 }));
    }
    // 0 °C et 100 °C : les deux températures à retenir
    [0, 100].forEach(function (T0) { board.create('segment', [[G.x0, Y(T0)], [G.x0 + G.w, Y(T0)]], opts({ strokeColor: '#94a3b8', strokeWidth: 1, dash: 2, layer: 2 })); });

    // --- la courbe, les croix ---
    var courbe = role(chemin({ strokeWidth: 2.5, fillOpacity: 0, layer: 6 }, function () {
      var tt = trace(), pts = [];
      if (tt <= 0) return null;
      S.coudes.forEach(function (c) { if (c[0] <= tt) pts.push([X(c[0]), Y(c[1])]); });
      if (tt < TMAX) pts.push([X(tt), Y(Tde(tt))]);
      return pts;
    }), 'courbe');
    var croix = [];
    for (var i = 0; i <= TMAX / PAS; i++) {
      (function (i) {
        croix.push(role(board.create('point', [function () { return X(i * PAS); }, function () { return Y(Tde(i * PAS)); }],
          opts({ name: '', withLabel: false, face: 'x', size: 4, strokeWidth: 2, strokeColor: C_INK, fillColor: C_INK, visible: false, layer: 8 })), 'mesure', i));
      })(i);
    }
    // --- le point « maintenant » et ses deux traits de lecture ---
    var guides = role(chemin({ strokeColor: '#7c3aed', strokeWidth: 1.5, dash: 3, fillOpacity: 0, layer: 7 }, function () {
      if (!curseurVisible()) return null;
      var x = X(temps()), y = Y(Tde(temps()));
      return [[x, G.y0], [x, y], [G.x0, y]];
    }), 'guides');
    var maintenant = role(board.create('point', [function () { return X(temps()); }, function () { return Y(Tde(temps())); }],
      opts({ name: '', withLabel: false, size: 4, strokeColor: '#7c3aed', fillColor: '#7c3aed', visible: false, layer: 9 })), 'maintenant');

    /* ==================================================================== */
    /* L'expérience : le tube, le thermomètre, le chronomètre                */
    /* ==================================================================== */
    var chrono = role(texte(-7.7, 4.95, function () { return 'chronomètre : t = ' + fmt(temps()) + ' min'; }, { anchorX: 'left', anchorY: 'middle', fontSize: 13, strokeColor: '#7c3aed', cssStyle: 'font-weight:700' }), 'chrono');
    var lectureT = role(texte(-7.7, 4.3, function () { return 'thermomètre : T = ' + fmt(Tde(temps())) + ' °C'; }, { anchorX: 'left', anchorY: 'middle', fontSize: 13, strokeColor: '#7c3aed', cssStyle: 'font-weight:700' }), 'thermo');
    texte(TUBE.x, -3.3, function () { return S.chauffe ? '🔥 on chauffe' : '❄️ on refroidit'; }, { anchorX: 'middle', anchorY: 'middle', fontSize: 11, strokeColor: C_GRIS, cssStyle: 'font-weight:700' });
    // les couches : le liquide au fond, la glace qui flotte dessus (elle prend un peu plus de place)
    function hLiquide() { return TUBE.plein * parts().liquide; }
    function hSolide() { return TUBE.plein * 1.09 * parts().solide; }
    function couche(y1, y2) {
      if (y2 - y1 < 1e-6) return null;
      var a = TUBE.x - TUBE.l + 0.04, c = TUBE.x + TUBE.l - 0.04;
      return [[a, y1], [c, y1], [c, y2], [a, y2], [a, y1]];
    }
    var cLiquide = role(chemin({ strokeColor: '#0369a1', strokeWidth: 1, fillColor: '#7dd3fc', fillOpacity: 0.9, layer: 4 }, function () { return couche(TUBE.bas + 0.04, TUBE.bas + 0.04 + hLiquide()); }), 'couche-liquide');
    var cSolide = role(chemin({ strokeColor: '#1d4ed8', strokeWidth: 1.2, fillColor: '#eff6ff', fillOpacity: 1, layer: 4 }, function () { var b0 = TUBE.bas + 0.04 + hLiquide(); return couche(b0, b0 + hSolide()); }), 'couche-solide');
    chemin({ strokeColor: C_AXE, strokeWidth: 2, fillOpacity: 0, layer: 6 }, function () {
      return [[TUBE.x - TUBE.l, TUBE.haut], [TUBE.x - TUBE.l, TUBE.bas], [TUBE.x + TUBE.l, TUBE.bas], [TUBE.x + TUBE.l, TUBE.haut]];
    });
    var nomLiquide = texte(TUBE.x, function () { return TUBE.bas + 0.04 + hLiquide() / 2; }, 'eau', { anchorX: 'middle', anchorY: 'middle', fontSize: 10, strokeColor: '#0c4a6e', cssStyle: 'font-weight:700', layer: 9 });
    var nomSolide = texte(TUBE.x, function () { return TUBE.bas + 0.04 + hLiquide() + hSolide() / 2; }, 'glace', { anchorX: 'middle', anchorY: 'middle', fontSize: 10, strokeColor: '#1e3a8a', cssStyle: 'font-weight:700', layer: 9 });
    var nomGaz = texte(TUBE.x, function () { return Math.min(TUBE.haut - 0.4, TUBE.bas + hLiquide() + hSolide() + 0.9); }, 'vapeur<br>(invisible)', { anchorX: 'middle', anchorY: 'middle', fontSize: 10, strokeColor: C_GRIS, cssStyle: 'font-weight:700;text-align:center', layer: 9 });
    // les bulles de l'ébullition : dans le liquide, tant qu'il passe à l'état de gaz
    var bulles = [];
    function bout() { var s = situation(), seg = S.segs[s.k]; return seg.de === 'liquide' && seg.a === 'gaz' && s.p > 0 && s.p < 1; }
    [0.13, 0.71, 0.38, 0.92, 0.55, 0.27].forEach(function (g, i) {
      bulles.push(board.create('point', [TUBE.x + (g - 0.5) * 0.9, function () { return TUBE.bas + 0.15 + ((g * 7 + temps() * 1.3 + i * 0.37) % 1) * Math.max(0.1, hLiquide() - 0.25); }],
        opts({ name: '', withLabel: false, size: 2, strokeColor: '#0369a1', fillColor: '#ffffff', visible: false, layer: 8 })));
    });
    // le thermomètre : son niveau suit l'axe vertical du graphique
    board.create('circle', [[THERMO.x, THERMO.bas - 0.2], 0.24], opts({ strokeColor: C_AXE, strokeWidth: 1.2, fillColor: '#dc2626', fillOpacity: 1 }));
    chemin({ strokeColor: '#dc2626', strokeWidth: 0, fillColor: '#dc2626', fillOpacity: 1, layer: 4 }, function () {
      var y = THERMO.bas + (Tde(temps()) - T_MIN) / (T_MAX - T_MIN) * (THERMO.haut - THERMO.bas - 0.1);
      return [[THERMO.x - 0.09, THERMO.bas - 0.1], [THERMO.x + 0.09, THERMO.bas - 0.1], [THERMO.x + 0.09, y], [THERMO.x - 0.09, y], [THERMO.x - 0.09, THERMO.bas - 0.1]];
    });
    chemin({ strokeColor: C_AXE, strokeWidth: 1.2, fillOpacity: 0, layer: 6 }, function () {
      return [[THERMO.x - 0.13, THERMO.bas], [THERMO.x - 0.13, THERMO.haut], [THERMO.x + 0.13, THERMO.haut], [THERMO.x + 0.13, THERMO.bas]];
    });

    /* ==================================================================== */
    /* Du state au dessin                                                    */
    /* ==================================================================== */
    function refresh() {
      var n = nMesures(), z = zonesVisibles(), p = parts();
      S.segs.forEach(function (seg, k) {
        zones[k].setAttribute({ visible: z, fillColor: seg.de ? FOND.palier : FOND[seg.etat] });
        nomsZones[k].setAttribute({ visible: z });
        annotations[k].setAttribute({ visible: z && !!seg.de });
      });
      croix.forEach(function (c, i) { c.setAttribute({ visible: i < n }); });
      courbe.setAttribute({ visible: trace() > 0, strokeColor: S.col });
      guides.setAttribute({ visible: curseurVisible() });
      maintenant.setAttribute({ visible: curseurVisible() });
      cLiquide.setAttribute({ visible: p.liquide > 0 });
      cSolide.setAttribute({ visible: p.solide > 0 });
      nomLiquide.setAttribute({ visible: hLiquide() > 0.45 });
      nomSolide.setAttribute({ visible: hSolide() > 0.45 });
      nomGaz.setAttribute({ visible: p.gaz > 0.3 });
      var b = bout();
      bulles.forEach(function (x) { x.setAttribute({ visible: b && hLiquide() > 0.4 }); });
      titret.setAttribute({ strokeColor: phase === 'premier' ? '#7c3aed' : C_AXE });
      titreT.setAttribute({ strokeColor: phase === 'premier' ? '#7c3aed' : C_AXE });
      ecrirePanneau();
    }
    function redraw() { refresh(); board.update(); }

    /* ==================================================================== */
    /* Le panneau : l'explication et le tableau de mesures                   */
    /* ==================================================================== */
    var panel = document.createElement('div');
    panel.className = 'props-panel melange-panel';
    function b(t) { return '<b>' + t + '</b>'; }
    function sens() { return S.chauffe ? 'monte' : 'descend'; }
    function action() { return S.chauffe ? 'chauffer' : 'refroidir'; }
    function tableau() {
      var n = nMesures(), td = 'border:1px solid #cbd5e1;padding:.15rem .35rem;text-align:center;min-width:1.9rem';
      var l1 = '<tr><th style="' + td + ';text-align:left">t (min)</th>', l2 = '<tr><th style="' + td + ';text-align:left">T (°C)</th>';
      for (var i = 0; i <= TMAX / PAS; i++) {
        var dernier = i === n - 1 && (phase === 'premier' || phase === 'seg');
        l1 += '<td style="' + td + '">' + i * PAS + '</td>';
        l2 += '<td class="' + (i < n ? 'mesure' : 'vide') + '" style="' + td + (dernier ? ';background:#ede9fe;font-weight:700' : '') + '">' + (i < n ? fmt(Tde(i * PAS)) : '') + '</td>';
      }
      return '<div style="overflow-x:auto"><table class="courbe-mesures" style="border-collapse:collapse;margin:.5rem 0;font-size:.9rem">' + l1 + '</tr>' + l2 + '</tr></table></div>';
    }
    function decritSeg(k) {
      var seg = S.segs[k], a = debut(k), c = fin(k), T0 = Tde(a);
      if (seg.etat) return 'De ' + a + ' à ' + c + ' min : ' + b(NOM_ETAT[seg.etat]) + ' seulement. La température ' + sens() + ' de ' + fmt(T0) + ' °C à ' + fmt(Tde(c)) + ' °C : la courbe ' + b(sens()) + '.';
      return 'De ' + a + ' à ' + c + ' min : ' + b(seg.nom) + '. Le thermomètre reste bloqué à ' + b(fmt(T0) + ' °C') + ' alors qu\'on continue de ' + action() +
             ' : les croix s\'alignent à l\'horizontale. C\'est un ' + b('palier') + '. Dans le tube, ' + NOM_ETAT[seg.de] + ' et ' + NOM_ETAT[seg.a] + ' sont là ensemble.';
    }
    function ecrirePanneau() {
      var html = '';
      function titre(x) { html += '<div class="props-label">' + x + '</div>'; }
      function p(x) { html += '<p>' + x + '</p>'; }
      if (phase === 'repos') {
        titre('Un graphique, ça se construit');
        p(S.chauffe ? 'Dans le tube, de la glace sortie du congélateur, à −20 °C. On la chauffe.' : 'Dans le tube, de la vapeur d\'eau à 120 °C. On la refroidit.');
        p('Deux instruments : un ' + b('chronomètre') + ' pour le temps, un ' + b('thermomètre') + ' pour la température. Toutes les 2 minutes, on note la température dans le tableau. Appuie sur ' + b('Suivante') + '.');
      } else if (phase === 'premier') {
        titre('Les axes, et la première croix');
        p('Sur l\'axe horizontal (l\'' + b('abscisse') + '), le ' + b('temps') + ' en minutes. Sur l\'axe vertical (l\'' + b('ordonnée') + '), la ' + b('température') + ' en °C.');
        p('Première mesure : à t = 0 min, T = ' + fmt(Tde(0)) + ' °C. On part de 0 sur l\'axe du temps, on va à la hauteur de ' + fmt(Tde(0)) + ' °C : une ' + b('croix') + '.');
      } else if (phase === 'seg') {
        titre(S.segs[kSeg].de ? 'Un palier : ' + S.segs[kSeg].nom : 'La courbe ' + sens() + ' : ' + S.segs[kSeg].nom);
        p(decritSeg(kSeg));
      } else if (phase === 'relie') {
        titre('On relie les croix');
        p('À la règle, d\'une croix à la suivante : on obtient la ' + b('courbe de la température en fonction du temps') + '. Elle ' + sens() + ', sauf sur deux morceaux horizontaux.');
      } else if (phase === 'zones') {
        titre('Ce que raconte la courbe');
        html += '<ul style="margin:.3rem 0 .3rem 1.1rem;padding:0">';
        S.segs.forEach(function (seg, k) {
          html += '<li>' + (seg.etat ? 'De ' + debut(k) + ' à ' + fin(k) + ' min : ' + b(NOM_ETAT[seg.etat]) + ', la courbe ' + sens() + '.'
                                    : 'De ' + debut(k) + ' à ' + fin(k) + ' min : ' + b('palier à ' + fmt(Tde(debut(k))) + ' °C') + ', c\'est la ' + b(seg.nom) + ' (' + NOM_ETAT[seg.de] + ' → ' + NOM_ETAT[seg.a] + '). Elle dure ' + fin(k) + ' − ' + debut(k) + ' = ' + b((fin(k) - debut(k)) + ' min') + '.') + '</li>';
        });
        html += '</ul>';
        p('Un morceau qui ' + sens() + ' : ' + b('un seul état') + '. Un ' + b('palier') + ' : un ' + b('changement d\'état') + ', deux états ensemble. Bouge le curseur pour lire la courbe.');
      } else {
        var s = situation(), seg = S.segs[s.k], tt = temps(), T0 = Tde(tt);
        titre('Lecture : à t = ' + fmt(tt) + ' min');
        p('On part de ' + b(fmt(tt) + ' min') + ' sur l\'axe du temps, on rejoint la courbe, puis l\'axe vertical : ' + b('T = ' + fmt(T0) + ' °C') + '.');
        if (seg.etat) p('La courbe ' + sens() + ' à cet endroit : dans le tube, un seul état, ' + b(NOM_ETAT[seg.etat]) + '.');
        else p('On est sur un ' + b('palier') + ' : c\'est la ' + b(seg.nom) + '. Dans le tube, ' + b(NOM_ETAT[seg.de] + ' et ' + NOM_ETAT[seg.a]) + ' ensemble. Le palier va de ' + debut(s.k) + ' à ' + fin(s.k) + ' min : il dure ' + b((fin(s.k) - debut(s.k)) + ' min') + '.');
      }
      html += tableau();
      html += '<p class="etats-molecules">La courbe ' + sens() + ' : on ' + (S.chauffe ? 'chauffe' : 'refroidit') + '. Palier : la température ne change pas, l\'eau change d\'état — à 0 °C et à 100 °C.</p>';
      panel.innerHTML = html;
    }

    /* ==================================================================== */
    /* Les animations                                                        */
    /* ==================================================================== */
    var anim = null;
    function pose(ph, p, k) { phase = ph; frac = p; kSeg = k || 0; }
    function raz() { pose('repos', 0); redraw(); }
    function marquer() {
      GRAPHES.forEach(function (g) { chips[g.cle].className = 'ineq-preset' + (g === S ? ' active' : ''); });
      if (refs && refs.temps) refs.temps.value = '0';
    }
    function lancer() {
      anim.cancel();
      marquer();
      var plan = [{ ph: 'premier', dur: 800 }];
      S.segs.forEach(function (_, k) { plan.push({ ph: 'seg', k: k, dur: 600 + 180 * (fin(k) - debut(k)) }); });
      plan.push({ ph: 'relie', dur: 1600 }, { ph: 'zones', dur: 600 });
      var steps = plan.map(function (e) {
        return { dur: e.dur, step: function (p) { pose(e.ph, p, e.k); refresh(); }, after: function () { pose(e.ph, 1, e.k); refresh(); } };
      });
      raz();
      anim.runSteps(steps, raz);
    }
    function lire(v) {
      anim.cancel();
      tLect = Math.max(0, Math.min(TMAX, v));
      pose('lecture', 1);
      redraw();
    }

    /* ==================================================================== */
    /* Les choix                                                             */
    /* ==================================================================== */
    var rangee = document.createElement('div');
    rangee.className = 'ineq-presets melange-choix mv-volets';
    GRAPHES.forEach(function (g) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset'; bt.textContent = g.nom;
      bt.onclick = function () { S = g; lancer(); };
      rangee.appendChild(bt); chips[g.cle] = bt;
    });
    mv.extras.appendChild(rangee);

    refs = mv.addControls([
      { type: 'button', id: 'construire', label: '▶ Construire le graphique', onClick: lancer },
      { type: 'slider', id: 'temps', label: 'Lire à l\'instant t (min)', min: 0, max: TMAX, step: 0.5, value: 0, onInput: lire },
      { type: 'button', id: 'reset', label: '↺ Réinitialiser', onClick: function () { anim.cancel(); marquer(); raz(); } }
    ]);
    anim = mv.createAnimator();
    // La notice : comment on lit un graphique. Toujours affichée, au-dessus du panneau.
    var notice = document.createElement('div');
    notice.className = 'courbe-notice';
    notice.style.cssText = 'margin:.8rem 0;padding:.7rem 1rem;border-left:4px solid #7c3aed;background:#f5f3ff;border-radius:.5rem;line-height:1.5';
    notice.innerHTML =
      '<div style="font-weight:700;color:#5b21b6;margin-bottom:.3rem">Comment lire ce graphique ?</div>' +
      '<div><b>→ Axe des abscisses</b> (horizontal) : quand on va vers la <b>droite</b>, le <b>temps avance</b>.</div>' +
      '<div><b>↑ Axe des ordonnées</b> (vertical) : quand on va vers le <b>haut</b>, la <b>température augmente</b> ; ' +
      '<b>↓</b> quand on va vers le <b>bas</b>, la <b>température diminue</b>.</div>' +
      '<div style="margin-top:.3rem">Le graphique décrit donc <b>l\'évolution de la température en fonction du temps</b> : on le lit de gauche à droite, ' +
      'comme une histoire. La courbe monte : la température augmente. Elle descend : la température diminue. Elle reste à plat : la température ne change pas.</div>';
    mv.extras.appendChild(notice);
    mv.extras.appendChild(panel);

    lancer();   // charge les étapes : en pas à pas, la figure attend le premier « Suivante »
  }
});

/* La courbe des deux figures de la fiche : mêmes axes, même tracé, seul le sens change. */
MathsView.courbeEauFiche = function (board, coudes, noms, couleur) {
  var f = { fixed: true, highlight: false };
  function seg(a, b, col, w, dash) { board.create('segment', [a, b], { strokeColor: col, strokeWidth: w, dash: dash || 0, fixed: f.fixed, highlight: false }); }
  function txt(x, y, s, taille, col, gras, ax) { board.create('text', [x, y, s], { anchorX: ax || 'middle', anchorY: 'middle', fontSize: taille, color: col, cssStyle: gras ? 'font-weight:700' : '', fixed: true, highlight: false }); }
  board.create('arrow', [[0, -40], [25.6, -40]], { strokeColor: '#334155', strokeWidth: 1, fixed: true, highlight: false });
  board.create('arrow', [[0, -40], [0, 142]], { strokeColor: '#334155', strokeWidth: 1, fixed: true, highlight: false });
  [0, 100].forEach(function (T) { seg([0, T], [24, T], '#94a3b8', 0.6, 2); txt(-0.4, T, T + ' °C', 6.5, '#334155', true, 'right'); });
  board.create('curve', [coudes.map(function (c) { return c[0]; }), coudes.map(function (c) { return c[1]; })], { strokeColor: couleur, strokeWidth: 1.6, fixed: true, highlight: false });
  for (var t = 0; t <= 24; t += 2) {
    var T = 0;
    for (var i = 1; i < coudes.length; i++) if (t >= coudes[i - 1][0] && t <= coudes[i][0]) T = coudes[i - 1][1] + (coudes[i][1] - coudes[i - 1][1]) * (t - coudes[i - 1][0]) / (coudes[i][0] - coudes[i - 1][0]);
    board.create('point', [t, T], { name: '', withLabel: false, face: 'x', size: 1.5, strokeWidth: 0.8, strokeColor: '#1e293b', fixed: true, highlight: false });
  }
  noms.forEach(function (n) { txt(n[1], n[2], n[0], 6, n[4] ? '#b45309' : '#334155', !!n[4], n[3]); });
  txt(24.5, -52, 'temps (min)', 6, '#334155', false, 'right');
  txt(0.6, 146, 'T (°C)', 6, '#334155', false, 'left');
};
