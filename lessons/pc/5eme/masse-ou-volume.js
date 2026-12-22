/*
 * Masse ou volume ? (5ème, physique-chimie).
 *
 * Deux questions qu'on confond : « combien c'est lourd ? » (la MASSE, lue sur
 * une balance, en kilogrammes) et « quelle place ça occupe ? » (le VOLUME, lu
 * sur un récipient gradué, en litres). On les confond parce que, pour l'eau,
 * les deux nombres tombent pareil : 1 L d'eau pèse 1 kg. Ce n'est pas un
 * hasard — en 1795, le kilogramme a été choisi comme la masse d'un litre
 * d'eau — mais ce n'est vrai QUE pour l'eau.
 *
 * Une seule figure : un bloc de matière posé sur une balance électronique, et
 * deux cartes, une par question, qui donnent m et V. Trois volets :
 *   1. l'eau : un cube de 1 dm de côté (1 L), qu'on remplit d'eau : 1,000 kg ;
 *   2. même volume : le même litre rempli d'huile, de miel, de sable, de plomb,
 *      de plumes — la place ne change pas, la balance si ;
 *   3. même masse : un kilogramme de chacun — la balance ne change pas, la
 *      place si (un kilo de plumes, un kilo de plomb).
 *
 * Tout le dessin découle d'un ÉTAT (le volet, la matière, la phase et son
 * avancement) que refresh() traduit en positions et attributs AVANT
 * board.update(). Chaque étape pose un état absolu.
 */
MathsView.register({
  id: 'masse-ou-volume',
  title: 'Masse ou volume ?',
  level: '5eme',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Masse, volume, masse volumique',
  exercices: ['pc-masse-ou-volume'],
  theme: 'Combien c\'est lourd ? Quelle place ça occupe ? Deux questions différentes — même si un litre d\'eau pèse un kilogramme',
  description:
    'La <strong>masse</strong> répond à la question <strong>« combien c\'est lourd ? »</strong> : on la lit ' +
    'sur une balance, en kilogrammes. Le <strong>volume</strong> répond à la question ' +
    '<strong>« quelle place ça occupe ? »</strong> : on le lit sur un récipient gradué, en litres.' +
    '<br>On les confond souvent, parce qu\'<strong>un litre d\'eau pèse un kilogramme</strong>. Ce n\'est pas un ' +
    'hasard : le kilogramme a été choisi exprès. Mais ce n\'est vrai <strong>que pour l\'eau</strong> : ' +
    'remplis le même litre d\'huile, de sable ou de plomb, puis compare un kilo de plumes et un kilo de plomb.',
  notes:
    '<ul>' +
    '<li><strong>Deux questions.</strong> La <strong>masse</strong> : combien c\'est lourd ? Elle se mesure avec ' +
    'une <strong>balance</strong>, en kilogrammes (kg) ou en grammes (g). Le <strong>volume</strong> : quelle ' +
    'place ça occupe ? Il se mesure avec un <strong>récipient gradué</strong>, en litres (L), en millilitres ' +
    '(mL), ou en m³, dm³, cm³.</li>' +
    '<li><strong>Pourquoi on les confond.</strong> Pour l\'eau, les nombres sont les mêmes : 1 L pèse 1 kg, ' +
    '1 mL pèse 1 g, 1 m³ pèse 1 t. C\'est voulu : en 1795, quand on a créé le système métrique, on a ' +
    '<strong>défini</strong> le kilogramme comme la masse d\'un litre d\'eau (un cube de 1 dm de côté).</li>' +
    '<li><strong>Mais seulement pour l\'eau.</strong> Un litre d\'huile pèse 920 g, un litre de miel 1,4 kg, un ' +
    'litre de plomb 11,3 kg. Le même volume n\'a pas la même masse.</li>' +
    '<li><strong>Et dans l\'autre sens.</strong> Un kilo de plumes et un kilo de plomb ont la <em>même masse</em> ' +
    '(aucun n\'est plus lourd !), mais pas le même volume : un gros oreiller d\'un côté, un cube de 4,5 cm de ' +
    'l\'autre.</li>' +
    '<li><strong>Les unités ne se mélangent pas.</strong> On ne convertit jamais des litres en kilogrammes : ce ' +
    'ne sont pas les unités de la même grandeur. Pour passer de l\'un à l\'autre, il faut savoir <em>de quelle ' +
    'matière</em> on parle : c\'est le rôle de la masse volumique (leçon suivante).</li>' +
    '<li><strong>Pour les curieux.</strong> Aujourd\'hui le kilogramme est défini autrement, et un litre d\'eau du ' +
    'robinet à 20 °C pèse 998 g : « 1 L d\'eau = 1 kg » reste vrai à très peu près.</li>' +
    '</ul>',
  board: { boundingbox: [-8, 6.2, 8, -3.4], keepaspectratio: true, axis: false },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Masse ou volume ?',
    figures: [{
      legende: '1 L d\'eau (un cube de 1 dm de côté) pèse 1 kg : le kilogramme a été choisi pour ça.',
      boundingbox: [-3.2, 3.2, 3.4, -1.6],
      largeur: 44, hauteur: 32,
      dessine: function (board) {
        var f = { fixed: true, highlight: false };
        function poly(pts, bord, fond, op) { board.create('polygon', pts, { borders: { strokeColor: bord, strokeWidth: 1 }, fillColor: fond, fillOpacity: op === undefined ? 1 : op, vertices: { visible: false }, fixed: true, highlight: false }); }
        function txt(x, y, t, taille, col, gras, ax) { board.create('text', [x, y, t], { anchorX: ax || 'middle', anchorY: 'middle', fontSize: taille, color: col, cssStyle: gras ? 'font-weight:700' : '', fixed: f.fixed, highlight: false }); }
        var x = -1.6, y = 0, c = 2, d = 0.6;
        poly([[-2.4, -1.4], [1.8, -1.4], [1.8, -0.2], [-2.4, -0.2]], '#475569', '#e2e8f0');
        poly([[-1.3, -1.15], [0.7, -1.15], [0.7, -0.45], [-1.3, -0.45]], '#0f172a', '#0f172a');
        txt(-0.3, -0.8, '1,000 kg', 7, '#a7f3d0', true);
        board.create('segment', [[-2.3, -0.08], [1.7, -0.08]], { strokeColor: '#334155', strokeWidth: 2.5, fixed: true, highlight: false });
        poly([[x, y], [x + c, y], [x + c, y + c], [x, y + c]], '#0369a1', '#7dd3fc', 0.95);
        poly([[x, y + c], [x + c, y + c], [x + c + d, y + c + d], [x + d, y + c + d]], '#0369a1', '#7dd3fc', 0.55);
        poly([[x + c, y], [x + c + d, y + d], [x + c + d, y + c + d], [x + c, y + c]], '#0369a1', '#7dd3fc', 0.75);
        txt(x + c / 2, y + c / 2 + 0.25, '1 L d\'eau', 7, '#0c4a6e', true);
        txt(x + c / 2, y + c / 2 - 0.3, '= 1 dm³', 6, '#0c4a6e', false);
        txt(x - 0.12, y + c / 2, '1 dm', 6, '#334155', false, 'right');
        txt(x + c + d + 0.12, y + d + c / 2, '1 dm', 6, '#334155', false, 'left');
        txt(x + d + c / 2, y + c + d + 0.28, '1 dm', 6, '#334155', false);
      }
    }, {
      legende: 'Un kilo de plumes, un kilo de plomb : même masse, pas le même volume.',
      boundingbox: [-4.9, 3.5, 3.9, -1.3],
      largeur: 44, hauteur: 24,
      dessine: function (board) {
        function cube(x, y, c, bord, fond) {
          var d = c * 0.3;
          [[[x, y], [x + c, y], [x + c, y + c], [x, y + c]], [[x, y + c], [x + c, y + c], [x + c + d, y + c + d], [x + d, y + c + d]], [[x + c, y], [x + c + d, y + d], [x + c + d, y + c + d], [x + c, y + c]]]
            .forEach(function (pts, i) { board.create('polygon', pts, { borders: { strokeColor: bord, strokeWidth: 0.9 }, fillColor: fond, fillOpacity: [0.95, 0.55, 0.75][i], vertices: { visible: false }, fixed: true, highlight: false }); });
        }
        function txt(x, y, t, taille, col, gras) { board.create('text', [x, y, t], { anchorX: 'middle', anchorY: 'middle', fontSize: taille, color: col, cssStyle: gras ? 'font-weight:700' : '', fixed: true, highlight: false }); }
        cube(-3.9, -0.3, 2.4, '#64748b', '#f1f5f9');
        cube(1.75, -0.3, 0.29, '#334155', '#94a3b8');
        txt(-2.7, 0.9, 'plumes', 7, '#334155', true);
        txt(-2.5, -0.85, 'm = 1 kg, V ≈ 50 L', 6, '#1d4ed8', true);
        txt(1.9, 0.55, 'plomb', 7, '#334155', true);
        txt(1.9, -0.85, 'm = 1 kg, V ≈ 88 mL', 6, '#1d4ed8', true);
      }
    }],
    points: [
      '<b>Masse</b> : combien c\'est lourd ? → <b>balance</b>, en kg ou en g.',
      '<b>Volume</b> : quelle place ça occupe ? → <b>récipient gradué</b>, en L ou en mL (1 L = 1 dm³).',
      'Pour l\'<b>eau</b>, c\'est fait exprès : <b>1 L pèse 1 kg</b> (et 1 mL pèse 1 g, 1 m³ pèse 1 t).',
      'Mais <b>seulement pour l\'eau</b> : même volume ne veut pas dire même masse, et même masse ne veut pas dire même volume.',
      'On ne convertit <b>jamais</b> des litres en kilogrammes : ce ne sont pas les unités de la même grandeur.'
    ],
    exemples: [
      '1 L d\'huile pèse 920 g · 1 L de miel, 1,4 kg · 1 L de plomb, 11,3 kg.',
      '1 kg de plumes occupe environ 50 L · 1 kg de plomb, environ 88 mL.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les matières, les volets                                              */
    /* ==================================================================== */
    // g1L : la masse d'un litre, en grammes. mL1kg : le volume d'un kilogramme,
    // en millilitres (arrondi). Des entiers, dans la plus petite unité utile.
    var SUBSTANCES = [
      { cle: 'eau', nom: 'eau', de: 'd\'eau', g1L: 1000, mL1kg: 1000, col: '#7dd3fc', bord: '#0369a1' },
      { cle: 'huile', nom: 'huile', de: 'd\'huile', g1L: 920, mL1kg: 1087, col: '#fde047', bord: '#a16207' },
      { cle: 'miel', nom: 'miel', de: 'de miel', g1L: 1400, mL1kg: 714, col: '#f59e0b', bord: '#92400e' },
      { cle: 'sable', nom: 'sable sec', de: 'de sable sec', g1L: 1600, mL1kg: 625, col: '#e7cf9f', bord: '#a16207' },
      { cle: 'plomb', nom: 'plomb', de: 'de plomb', g1L: 11300, mL1kg: 88, col: '#94a3b8', bord: '#334155', solide: true },
      { cle: 'plumes', nom: 'plumes', de: 'de plumes', g1L: 20, mL1kg: 50000, col: '#e2e8f0', bord: '#64748b', environ: true }
    ];
    var EAU = SUBSTANCES[0];
    var VOLETS = [
      { cle: 'eau', nom: '1 · L\'eau : 1 L ↔ 1 kg', titre: '1 L d\'eau pèse 1 kg : ce n\'est pas un hasard' },
      { cle: 'volume', nom: '2 · Même volume : 1 L', titre: 'Même place, mais pas aussi lourd' },
      { cle: 'masse', nom: '3 · Même masse : 1 kg', titre: 'Aussi lourd, mais pas la même place' }
    ];
    var SEQ = {
      eau: ['vide', 'place', 'remplit', 'echelle'],
      volume: ['vide', 'remplit', 'bilan'],
      masse: ['depart', 'change', 'bilan']
    };
    var DUREE = { vide: 800, depart: 800, remplit: 1800, change: 1600 };
    var C_M = '#c2410c', C_V = '#1d4ed8', C_INK = '#1e293b', C_GRIS = '#64748b';

    function fmt(v) {
      // écriture française : virgule décimale, espaces fines par milliers
      var parts = String(v).replace('.', ',').split(','), e = parts[0], out = '';
      while (e.length > 3) { out = '\u202f' + e.slice(-3) + out; e = e.slice(0, -3); }
      return e + out + (parts[1] ? ',' + parts[1] : '');
    }
    function ecritMasse(g) { return g >= 1000 ? fmt(g / 1000) + ' kg' : fmt(g) + ' g'; }
    function ecritVolume(mL) { return mL >= 1000 ? fmt(mL / 1000) + ' L' : fmt(mL) + ' mL'; }
    function afficheur(g) { return (g / 1000).toFixed(3).replace('.', ',') + ' kg'; }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'eau';
    var sub = SUBSTANCES[4];        // la matière choisie pour les volets 2 et 3 : le plomb
    var phase = 'repos';
    var frac = 0;
    var chips = { volets: {}, subs: {} };

    // la matière dessinée en ce moment
    function matiere() {
      if (volet === 'eau') return EAU;
      if (volet === 'masse' && phase === 'depart') return EAU;
      return sub;
    }
    // volets 1 et 2 : la part du récipient qui est remplie
    function plein() {
      if (phase === 'remplit') return frac;
      return phase === 'echelle' || phase === 'bilan' ? 1 : 0;
    }
    // le volume de matière, en mL
    function volumeMl() {
      if (volet !== 'masse') return 1000 * plein();
      if (phase === 'repos') return 0;
      if (phase === 'depart') return 1000;
      if (phase === 'change') return 1000 * Math.pow(sub.mL1kg / 1000, frac);
      return sub.mL1kg;
    }
    // la masse posée sur la balance (tarée : le récipient ne compte pas), en g
    function masseG() {
      if (volet === 'masse') return phase === 'repos' ? 0 : 1000;
      return matiere().g1L * plein();
    }

    /* ==================================================================== */
    /* La géométrie                                                          */
    /* ==================================================================== */
    var XC = -4.5, BASE_Y = -1.68, OBL = 0.3;
    var K_LITRE = 2.6;    // volets 1 et 2 : 1 dm = 2,6 unités, le litre en grand
    var K_KILO = 1.15;    // volet 3 : 1 dm = 1,15 unité, pour loger 50 L de plumes
    function K() { return volet === 'masse' ? K_KILO : K_LITRE; }
    function chute() { return (phase === 'vide' || phase === 'depart') ? (1 - frac) * 2.4 : 0; }
    // le récipient de 1 L (volets 1 et 2), ou le cube repère de 1 L (volet 3)
    function litre() {
      var c = K(), x = XC - c * (1 + OBL) / 2;
      if (volet === 'masse') x = bloc().x;
      return { x: x, y: BASE_Y + (volet === 'masse' ? 0 : chute()), c: c, d: c * OBL };
    }
    // le bloc de matière : coin avant-gauche (x, y), largeur c, hauteur h, fuite d
    function bloc() {
      if (volet !== 'masse') {
        var c = K(), s = matiere().solide;
        return { x: XC - c * (1 + OBL) / 2, y: BASE_Y, c: c, h: s ? c : c * plein(), d: c * OBL, la: plein() > 0 };
      }
      var cote = K() * Math.cbrt(volumeMl() / 1000);
      return { x: XC - cote * (1 + OBL) / 2, y: BASE_Y + chute(), c: cote, h: cote, d: cote * OBL, la: phase !== 'repos' };
    }
    // un bloc solide ne « monte » pas dans le récipient : il apparaît
    function alpha() { return volet !== 'masse' && matiere().solide && phase === 'remplit' ? frac : 1; }
    function recipientVisible() { return volet !== 'masse' && phase !== 'repos'; }
    function repereVisible() { return volet === 'masse' && phase !== 'repos'; }

    /* ==================================================================== */
    /* La figure                                                             */
    /* ==================================================================== */
    var fixe = { fixed: true, highlight: false };
    function opts(o) { var r = {}; for (var k in fixe) r[k] = fixe[k]; for (k in o) r[k] = o[k]; return r; }
    function rect(x1, y1, x2, y2, o) {
      return board.create('polygon', [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], opts(o));
    }
    function chemin(nom, o, donne) {
      var c = board.create('curve', [[0], [0]], opts(o));
      c.name = nom;
      c.updateDataArray = function () {
        var pts = donne();
        if (!pts) { this.dataX = [NaN]; this.dataY = [NaN]; return; }
        this.dataX = pts.map(function (p) { return p ? p[0] : NaN; });
        this.dataY = pts.map(function (p) { return p ? p[1] : NaN; });
      };
      return c;
    }

    var TITRES = {};
    VOLETS.forEach(function (v) { TITRES[v.cle] = v.titre; });
    board.create('text', [0, 5.75, function () { return TITRES[volet]; }],
      opts({ anchorX: 'middle', anchorY: 'middle', fontSize: 14, strokeColor: C_INK, cssStyle: 'font-weight:700' }));

    // --- la balance électronique ---
    rect(-7.7, -3.2, -1.3, -1.98, { borders: { strokeColor: '#475569', strokeWidth: 1.5 }, fillColor: '#e2e8f0', fillOpacity: 1, vertices: { visible: false }, layer: 2 });
    rect(-5.9, -2.98, -3.1, -2.2, { borders: { strokeColor: '#0f172a', strokeWidth: 1 }, fillColor: '#0f172a', fillOpacity: 1, vertices: { visible: false }, layer: 3 });
    board.create('segment', [[-7.6, -1.8], [-1.4, -1.8]], opts({ strokeColor: '#334155', strokeWidth: 5 }));
    board.create('text', [-7.5, -2.59, 'balance'], opts({ anchorX: 'left', anchorY: 'middle', fontSize: 10, strokeColor: C_GRIS }));
    var lcd = board.create('text', [-4.5, -2.59, function () { return afficheur(Math.round(masseG())); }],
      opts({ anchorX: 'middle', anchorY: 'middle', fontSize: 17, strokeColor: '#a7f3d0', cssStyle: 'font-weight:700;font-family:ui-monospace,Menlo,monospace', layer: 9 }));
    lcd.name = 'afficheur';

    // --- le bloc de matière : trois faces ---
    var faces = [
      chemin('face-avant', { strokeWidth: 1.3, fillOpacity: 0.95, layer: 5 }, function () {
        var b = bloc(); if (!b.la) return null;
        return [[b.x, b.y], [b.x + b.c, b.y], [b.x + b.c, b.y + b.h], [b.x, b.y + b.h], [b.x, b.y]];
      }),
      chemin('face-dessus', { strokeWidth: 1.3, fillOpacity: 0.55, layer: 5 }, function () {
        var b = bloc(); if (!b.la) return null;
        return [[b.x, b.y + b.h], [b.x + b.c, b.y + b.h], [b.x + b.c + b.d, b.y + b.h + b.d], [b.x + b.d, b.y + b.h + b.d], [b.x, b.y + b.h]];
      }),
      chemin('face-cote', { strokeWidth: 1.3, fillOpacity: 0.75, layer: 5 }, function () {
        var b = bloc(); if (!b.la) return null;
        return [[b.x + b.c, b.y], [b.x + b.c + b.d, b.y + b.d], [b.x + b.c + b.d, b.y + b.h + b.d], [b.x + b.c, b.y + b.h], [b.x + b.c, b.y]];
      })
    ];
    var OPACITES = [0.95, 0.55, 0.75];

    // --- le cube de 1 L : récipient (trait plein) ou repère (pointillés) ---
    function aretes() {
      var l = litre(), x = l.x, y = l.y, c = l.c, d = l.d;
      return [[x, y], [x + c, y], [x + c, y + c], [x, y + c], [x, y], null,
              [x, y + c], [x + d, y + c + d], [x + c + d, y + c + d], [x + c, y + c], null,
              [x + c, y], [x + c + d, y + d], [x + c + d, y + c + d]];
    }
    var recipient = chemin('recipient', { strokeColor: '#334155', strokeWidth: 1.8, fillOpacity: 0, layer: 7 }, function () { return recipientVisible() ? aretes() : null; });
    var repere = chemin('repere', { strokeColor: '#334155', strokeWidth: 1.3, dash: 2, fillOpacity: 0, layer: 7 }, function () { return repereVisible() ? aretes() : null; });
    // les graduations du récipient, sur l'arête avant-gauche : un trait par quart de litre
    var graduations = chemin('graduations', { strokeColor: '#334155', strokeWidth: 1.2, fillOpacity: 0, layer: 7 }, function () {
      if (!recipientVisible()) return null;
      var l = litre(), pts = [];
      [0.25, 0.5, 0.75, 1].forEach(function (q) { pts.push([l.x, l.y + q * l.c], [l.x + (q === 0.5 || q === 1 ? 0.3 : 0.18), l.y + q * l.c], null); });
      return pts;
    });
    var etiq1L = board.create('text', [function () { return litre().x - 0.12; }, function () { return litre().y + litre().c; }, '1 L'],
      opts({ anchorX: 'right', anchorY: 'middle', fontSize: 11, strokeColor: C_V, cssStyle: 'font-weight:700' }));
    var etiqDemi = board.create('text', [function () { return litre().x - 0.12; }, function () { return litre().y + litre().c / 2; }, '0,5 L'],
      opts({ anchorX: 'right', anchorY: 'middle', fontSize: 10, strokeColor: C_V }));
    var cotes = [
      board.create('text', [function () { var l = litre(); return l.x + l.d + l.c / 2; }, function () { var l = litre(); return l.y + l.c + l.d + 0.28; }, '1 dm'],
        opts({ anchorX: 'middle', anchorY: 'middle', fontSize: 10, strokeColor: C_GRIS })),
      board.create('text', [function () { var l = litre(); return l.x + l.c + l.d + 0.12; }, function () { var l = litre(); return l.y + l.d + l.c / 2; }, '1 dm'],
        opts({ anchorX: 'left', anchorY: 'middle', fontSize: 10, strokeColor: C_GRIS }))
    ];
    // le nom de la matière, sur la face avant (à côté quand le bloc est trop petit)
    var nomBloc = board.create('text', [
      function () { var b = bloc(), l = litre(); return b.c < 0.9 ? l.x + l.c + l.d + 0.2 : b.x + b.c / 2; },
      function () { var b = bloc(); return b.c < 0.9 ? b.y + 0.3 : b.y + b.h / 2; },
      function () { return matiere().nom; }],
      opts({ anchorX: function () { return bloc().c < 0.9 ? 'left' : 'middle'; }, anchorY: 'middle', fontSize: 12, strokeColor: C_INK, cssStyle: 'font-weight:700', layer: 9 }));

    // --- les deux cartes : une par question ---
    var CARTE = { x1: -0.9, x2: 7.8, xt: -0.55 };
    rect(CARTE.x1, 2.0, CARTE.x2, 5.15, { borders: { strokeColor: C_M, strokeWidth: 1.5 }, fillColor: '#fff7ed', fillOpacity: 1, vertices: { visible: false }, layer: 1 });
    rect(CARTE.x1, -1.55, CARTE.x2, 1.6, { borders: { strokeColor: C_V, strokeWidth: 1.5 }, fillColor: '#eff6ff', fillOpacity: 1, vertices: { visible: false }, layer: 1 });
    function ligne(y, contenu, taille, couleur, gras) {
      return board.create('text', [CARTE.xt, y, contenu], opts({ anchorX: 'left', anchorY: 'middle', fontSize: taille, strokeColor: couleur, cssStyle: gras ? 'font-weight:700' : '' }));
    }
    ligne(4.65, 'Combien c\'est lourd ?', 16, C_M, true);
    ligne(3.95, 'C\'est la <b>masse</b> : une balance, des kg ou des g.', 12, C_INK, false);
    var valeurM = ligne(2.85, masseTxt, 19, C_M, true);
    valeurM.name = 'valeur-masse';
    ligne(1.1, 'Quelle place ça occupe ?', 16, C_V, true);
    ligne(0.4, 'C\'est le <b>volume</b> : un récipient gradué, des L ou des mL.', 12, C_INK, false);
    var valeurV = ligne(-0.7, volTxt, 19, C_V, true);
    valeurV.name = 'valeur-volume';
    var verdict = ligne(-2.55, verdictTxt, 13, C_INK, true);
    verdict.name = 'verdict';

    function masseTxt() {
      if (phase === 'repos') return 'm = ?';
      var g = Math.round(masseG());
      return 'm ' + (volet !== 'masse' && matiere().environ && g > 0 ? '≈ ' : '= ') + ecritMasse(g) +
             (g > 0 && g < 1000 ? ' = ' + fmt(g / 1000) + ' kg' : g === 1000 ? ' = ' + fmt(1000) + ' g' : '');
    }
    function volTxt() {
      if (phase === 'repos') return 'V = ?';
      if (phase === 'vide') return 'récipient vide';
      if (phase === 'place') return 'contenance : 1 dm³ = 1 L';
      var mL = Math.round(volumeMl());
      return 'V ' + (volet === 'masse' && matiere() !== EAU ? '≈ ' : '= ') + ecritVolume(mL) +
             (mL > 0 && mL < 1000 ? ' = ' + fmt(mL / 1000) + ' L' : mL === 1000 ? ' = 1 dm³' : '');
    }
    function verdictTxt() {
      if (volet === 'eau') return phase === 'echelle' ? 'Eau : 1 mL ↔ 1 g · 1 L ↔ 1 kg · 1 m³ ↔ 1 t' : '';
      if (phase !== 'bilan') return '';
      if (sub === EAU) return 'L\'eau, c\'est le repère : 1 L ↔ 1 kg.';
      return volet === 'volume' ? 'Même volume, mais pas la même masse.' : 'Même masse, mais pas le même volume.';
    }

    /* ==================================================================== */
    /* Du state au dessin                                                    */
    /* ==================================================================== */
    function refresh() {
      var m = matiere(), a = alpha(), b = bloc();
      faces.forEach(function (f, i) { f.setAttribute({ visible: b.la, fillColor: m.col, strokeColor: m.bord, fillOpacity: OPACITES[i] * a, strokeOpacity: a }); });
      recipient.setAttribute({ visible: recipientVisible() });
      graduations.setAttribute({ visible: recipientVisible() });
      repere.setAttribute({ visible: repereVisible() });
      etiq1L.setAttribute({ visible: recipientVisible() || repereVisible() });
      etiqDemi.setAttribute({ visible: recipientVisible() });
      cotes.forEach(function (c) { c.setAttribute({ visible: recipientVisible() }); });
      nomBloc.setAttribute({ visible: b.la && (volet === 'masse' || plein() >= 0.35) });
      ecrirePanneau();
    }
    function redraw() { refresh(); board.update(); }

    /* ==================================================================== */
    /* Le panneau                                                            */
    /* ==================================================================== */
    var panel = document.createElement('div');
    panel.className = 'props-panel melange-panel';
    function b(t) { return '<b>' + t + '</b>'; }
    function plusOuMoinsLourd(s) {
      if (s.g1L > 1000) return fmt(s.g1L / 1000) + ' fois plus lourd qu\'un litre d\'eau';
      if (s.g1L > 500) return 'un peu plus léger qu\'un litre d\'eau (1 kg)';
      return fmt(1000 / s.g1L) + ' fois plus léger qu\'un litre d\'eau';
    }
    function plusOuMoinsDePlace(s) {
      if (s.mL1kg >= 2000) return fmt(s.mL1kg / 1000) + ' fois plus de place qu\'un kilo d\'eau';
      if (s.mL1kg > 1000) return 'un peu plus de place qu\'un kilo d\'eau (1 L)';
      if (s.mL1kg > 500) return 'moins de place qu\'un kilo d\'eau (1 L)';
      return 'environ ' + Math.round(1000 / s.mL1kg) + ' fois moins de place qu\'un kilo d\'eau';
    }
    function tableau() {
      var td = 'padding:.15rem .7rem;border-bottom:1px solid #e2e8f0;text-align:left';
      var h = '<table class="mov-tableau" style="border-collapse:collapse;margin:.5rem 0;font-size:.92rem">' +
              '<tr><th style="' + td + '"></th>' +
              '<th style="' + td + ';color:' + C_M + '">1 L pèse…</th>' +
              '<th style="' + td + ';color:' + C_V + '">1 kg occupe…</th></tr>';
      SUBSTANCES.forEach(function (s) {
        var actif = s === sub && phase !== 'repos';
        h += '<tr' + (actif ? ' class="actif" style="background:#fef3c7;font-weight:700"' : '') + '><td style="' + td + '">' + s.nom + '</td>' +
             '<td style="' + td + '">' + (s.environ ? '≈ ' : '') + ecritMasse(s.g1L) + '</td>' +
             '<td style="' + td + '">' + (s === EAU ? '' : '≈ ') + ecritVolume(s.mL1kg) + '</td></tr>';
      });
      return h + '</table>';
    }
    function ecrirePanneau() {
      var html = '', s = sub;
      function titre(t) { html += '<div class="props-label">' + t + '</div>'; }
      function p(t) { html += '<p>' + t + '</p>'; }
      if (volet === 'eau') {
        if (phase === 'repos') {
          titre('Deux questions, deux grandeurs');
          p('<b style="color:' + C_M + '">Combien c\'est lourd ?</b> C\'est la ' + b('masse') + ' : on pose l\'objet sur une balance.');
          p('<b style="color:' + C_V + '">Quelle place ça occupe ?</b> C\'est le ' + b('volume') + ' : on regarde jusqu\'où ça remplit un récipient gradué.');
          p('Deux questions différentes… et pourtant, on dit qu\'« un litre, c\'est un kilo ». Vrai ou faux ? Appuie sur ' + b('Suivante') + '.');
        } else if (phase === 'vide') {
          titre('Un cube de 1 dm de côté');
          p('Un récipient en forme de cube, de ' + b('10 cm = 1 dm') + ' de côté, posé sur une balance. On a mis la balance à zéro : elle ne compte pas le récipient.');
        } else if (phase === 'place') {
          titre('Quelle place offre-t-il ?');
          p('1 dm × 1 dm × 1 dm = ' + b('1 dm³') + ', et 1 dm³, c\'est exactement ' + b('1 litre') + '. C\'est un <b style="color:' + C_V + '">volume</b> : il dit la place, pas si c\'est lourd. La balance, elle, affiche toujours 0.');
        } else if (phase === 'remplit') {
          titre('On le remplit d\'eau');
          p('L\'eau monte : elle occupe de plus en plus de place, et la balance monte en même temps.' +
            (frac >= 1 ? ' Plein : l\'eau occupe ' + b('1 L') + ', et la balance affiche ' + b('1,000 kg') + '. Pile !' : ''));
        } else {
          titre('Ce n\'est pas un hasard : c\'est fait exprès');
          p('En ' + b('1795') + ', quand on a inventé le système métrique, il fallait choisir ce que serait « un kilogramme ». On a décidé : ' +
            b('la masse d\'un litre d\'eau') + '. Les unités ont été fabriquées pour que ça tombe juste.');
          p('Du coup, pour l\'eau : ' + b('1 mL ↔ 1 g') + ' · ' + b('1 L ↔ 1 kg') + ' · ' + b('1 m³ ↔ 1 t') + '.');
          p('Attention : c\'est vrai ' + b('pour l\'eau seulement') + '. Le litre mesure toujours une place, le kilogramme mesure toujours « combien c\'est lourd ». Va voir les volets 2 et 3.');
        }
      } else if (volet === 'volume') {
        if (phase === 'repos') {
          titre('Même place : même masse ?');
          p('On reprend le récipient de ' + b('1 L') + ' et on le remplit d\'autre chose que de l\'eau. Le volume sera le même. Et la balance ? Choisis une matière.');
        } else if (phase === 'vide') {
          titre('Le récipient de 1 L, vide');
          p('Le même cube de 1 dm de côté, sur la balance remise à zéro.');
        } else if (phase === 'remplit') {
          titre('On le remplit ' + s.de);
          p('La place occupée sera la même que pour l\'eau : ' + b('1 L') + '. Regarde la balance…' +
            (frac >= 1 ? ' Elle affiche ' + b(afficheur(s.g1L)) + '.' : ''));
        } else {
          titre('1 L ' + s.de + ' : ' + (s.environ ? 'environ ' : '') + ecritMasse(s.g1L));
          p(s === EAU ? 'Sans surprise : un litre d\'eau pèse ' + b('1 kg') + '. C\'est la définition. Essaie une autre matière.'
                      : 'Un litre ' + s.de + ', c\'est ' + b(plusOuMoinsLourd(s)) + '. Pourtant il occupe exactement ' + b('la même place') + '.');
          p('<b style="color:' + C_V + '">Même volume</b>, <b style="color:' + C_M + '">masses différentes</b> : savoir quelle place ça occupe ne dit pas combien c\'est lourd.');
        }
        html += tableau();
      } else {
        if (phase === 'repos') {
          titre('Un kilo de plumes ou un kilo de plomb ?');
          p('Lequel est le plus lourd ? ' + b('Aucun') + ' : un kilo, c\'est un kilo. Mais prennent-ils la même place ? Choisis une matière.');
        } else if (phase === 'depart') {
          titre('Le repère : 1 kg d\'eau');
          p('Sur la balance, ' + b('1 kg') + ' d\'eau. Il occupe ' + b('1 L') + ' : le cube en pointillés restera là comme repère.');
        } else if (phase === 'change') {
          titre('On le remplace par 1 kg ' + s.de);
          p('La balance ne bouge pas : ' + b('1,000 kg') + ', toujours. Mais regarde la place que ça prend…');
        } else {
          titre('1 kg ' + s.de + ' : ' + (s === EAU ? '' : 'environ ') + ecritVolume(s.mL1kg));
          p(s === EAU ? 'Sans surprise : un kilo d\'eau occupe ' + b('1 L') + '. Essaie une autre matière.'
                      : 'Un kilo ' + s.de + ' occupe ' + b(plusOuMoinsDePlace(s)) + '. Pourtant la balance affiche exactement ' + b('la même masse') + '.');
          p('<b style="color:' + C_M + '">Même masse</b>, <b style="color:' + C_V + '">volumes différents</b> : savoir combien c\'est lourd ne dit pas quelle place ça occupe.');
        }
        html += tableau();
      }
      html += '<p class="etats-molecules">Masse : combien c\'est lourd ? (balance, kg) · Volume : quelle place ça occupe ? (récipient gradué, L)</p>';
      panel.innerHTML = html;
    }

    /* ==================================================================== */
    /* Les animations                                                        */
    /* ==================================================================== */
    var anim = null, rangeeSubs = null;
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); redraw(); }
    function marquerChips(sansMatiere) {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset' + (v.cle === volet ? ' active' : ''); });
      SUBSTANCES.forEach(function (x) { chips.subs[x.cle].className = 'ineq-preset' + (x === sub && !sansMatiere ? ' active' : ''); });
      rangeeSubs.style.display = volet === 'eau' ? 'none' : '';
    }
    function lancer() {
      anim.cancel();
      marquerChips();
      var steps = SEQ[volet].map(function (ph) {
        return { dur: DUREE[ph] || 700, step: function (p) { pose(ph, p); refresh(); }, after: function () { pose(ph, 1); refresh(); } };
      });
      raz();
      anim.runSteps(steps, raz);
    }

    /* ==================================================================== */
    /* Les choix                                                             */
    /* ==================================================================== */
    function rangee(cls) { var d = document.createElement('div'); d.className = 'ineq-presets melange-choix ' + cls; return d; }
    function pastille(rangeeEl, registre, cle, libelle, onclick) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset'; bt.textContent = libelle; bt.onclick = onclick;
      rangeeEl.appendChild(bt); registre[cle] = bt;
    }
    var rowVolets = rangee('mv-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    mv.extras.appendChild(rowVolets);
    rangeeSubs = rangee('mov-choix-matiere');
    var intitule = document.createElement('span');
    intitule.textContent = 'Matière :'; intitule.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem';
    rangeeSubs.appendChild(intitule);
    SUBSTANCES.forEach(function (x) { pastille(rangeeSubs, chips.subs, x.cle, x.nom, function () { sub = x; lancer(); }); });
    mv.extras.appendChild(rangeeSubs);

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer },
      { type: 'button', id: 'reset', label: '↺ Réinitialiser', onClick: function () { anim.cancel(); marquerChips(true); raz(); } }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);

    lancer();   // charge les étapes : en pas à pas, la figure attend le premier « Suivante »
  }
});
