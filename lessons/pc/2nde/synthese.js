/*
 * La synthèse d'une espèce chimique (2nde, physique-chimie — fiche A11 (1)
 * du livre de la classe).
 *
 * Trois volets :
 *
 *  1. NATURELLE, SYNTHÉTIQUE, ARTIFICIELLE. Deux questions (existe-t-elle
 *     dans la nature ? a-t-elle été fabriquée ?) classent une espèce.
 *
 *  2. LE CHAUFFAGE À REFLUX. Le montage du livre, légendé ; les vapeurs
 *     montent, se condensent dans le réfrigérant et retombent dans le ballon.
 *
 *  3. LES ÉTAPES D'UNE SYNTHÈSE. Transformation, séparation et purification,
 *     analyse ; la technique dépend de l'état (solide ou liquide) du produit.
 *
 * Le classement d'une espèce n'est pas écrit en table : il est DÉDUIT des
 * deux réponses (existe dans la nature, fabriquée par l'homme).
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, le choix, la phase, son avancement) que refresh()
 * traduit en attributs AVANT board.update().
 */
MathsView.register({
  id: 'synthese',
  title: 'La synthèse d\'une espèce chimique',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Transformations de la matière',
  exercices: ['pc-synthese'],
  theme: 'Espèce chimique naturelle, synthétique, artificielle, synthèse, chauffage à reflux, réfrigérant à boules, séparation, purification, filtration, analyse du produit brut',
  description:
    'Une espèce chimique peut être <strong>extraite de la nature</strong> ou <strong>fabriquée par transformation chimique</strong> : c\'est une synthèse. ' +
    'La chimie de synthèse produit en grande quantité des espèces naturelles sans épuiser les ressources, et en invente de nouvelles.' +
    '<br>Trois volets : classer une espèce (<strong>naturelle, synthétique, artificielle</strong>), le <strong>chauffage à reflux</strong>, et les <strong>étapes d\'une synthèse</strong>.' +
    '<br>Choisis un volet, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Espèce chimique naturelle</strong> : elle existe dans la nature et peut en être extraite.</li>' +
    '<li><strong>Espèce chimique synthétique</strong> : elle est fabriquée par l\'homme à l\'aide de transformations chimiques. Elle peut être identique à une espèce naturelle (la vanilline de synthèse est la même espèce que celle de la gousse).</li>' +
    '<li><strong>Espèce chimique artificielle</strong> : espèce synthétique qui n\'existe pas dans la nature (paracétamol, nylon).</li>' +
    '<li><strong>Pourquoi synthétiser ?</strong> Pour produire en grande quantité des espèces d\'origine naturelle sans épuiser les ressources, et pour créer de nouvelles espèces adaptées aux besoins (médicaments…).</li>' +
    '<li><strong>Synthèse</strong> : produire une espèce chimique en laboratoire par transformation chimique, puis l\'isoler des autres espèces produites et éventuellement la purifier.</li>' +
    '<li><strong>Chauffage à reflux</strong> : il permet de chauffer le milieu réactionnel pour <strong>accélérer</strong> la transformation, <strong>sans perte de matière</strong>. ' +
    'Les espèces se vaporisent, se condensent dans le réfrigérant et retombent dans le ballon.</li>' +
    '<li><strong>Le réfrigérant à boules</strong> est parcouru par de l\'eau froide, qui entre par le bas et sort par le haut. Il reste ouvert en haut.</li>' +
    '<li><strong>Séparation</strong> : filtration si l\'espèce à extraire est solide, extraction liquide-liquide si elle est liquide (vue en première).</li>' +
    '<li><strong>Purification</strong> : recristallisation pour un solide, distillation fractionnée pour un liquide (vues en première).</li>' +
    '<li><strong>Analyse</strong> : on identifie le produit brut et on contrôle sa pureté, par ses propriétés physiques (températures de fusion et d\'ébullition, densité…) ou par chromatographie sur couche mince.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'La synthèse d\'une espèce chimique',
    figures: [{
      legende: 'Chauffage à reflux : les vapeurs se condensent et retombent dans le ballon.',
      boundingbox: [0, 10, 10, 0],
      keepaspectratio: false,
      largeur: 52, hauteur: 52,
      dessine: function (board) {
        function seg(a, b, o) { var at = { strokeColor: '#475569', strokeWidth: 1.5, fixed: true, highlight: false }; for (var k in (o || {})) at[k] = o[k]; return board.create('segment', [a, b], at); }
        function t(x, y, s) { board.create('text', [x, y, s], { anchorX: 'left', anchorY: 'middle', fontSize: 8, color: '#1e293b', fixed: true, highlight: false }); }
        function pt(x, y) { return board.create('point', [x, y], { visible: false, name: '', fixed: true }); }
        board.create('polygon', [[1.6, 1.2], [4.4, 1.2], [4.4, 2.6], [1.6, 2.6]], { fillColor: '#fdba74', fillOpacity: 0.8, borders: { strokeColor: '#475569', strokeWidth: 1.5, fixed: true, highlight: false }, vertices: { visible: false }, fixed: true, highlight: false });
        board.create('circle', [pt(3, 3.1), 1.15], { strokeColor: '#475569', strokeWidth: 1.5, fillColor: '#bae6fd', fillOpacity: 0.9, fixed: true, highlight: false });
        board.create('polygon', [[2.55, 4.6], [3.45, 4.6], [3.45, 8.6], [2.55, 8.6]], { fillColor: '#e0f2fe', fillOpacity: 0.9, borders: { strokeColor: '#475569', strokeWidth: 1.5, fixed: true, highlight: false }, vertices: { visible: false }, fixed: true, highlight: false });
        [5.2, 6.1, 7, 7.9].forEach(function (y) { board.create('circle', [pt(3, y), 0.36], { strokeColor: '#475569', strokeWidth: 1, fillColor: '#ffffff', fillOpacity: 1, fixed: true, highlight: false }); });
        seg([2.75, 4.15], [2.75, 4.6]); seg([3.25, 4.15], [3.25, 4.6]);
        seg([4.6, 5.2], [3.5, 5.2], { lastArrow: true, strokeColor: '#0284c7' }); seg([3.5, 8], [4.6, 8], { lastArrow: true, strokeColor: '#0284c7' });
        t(4.8, 8, 'sortie d\'eau'); t(4.8, 6.6, 'réfrigérant'); t(4.8, 5.2, 'arrivée d\'eau'); t(4.8, 3.2, 'ballon'); t(4.8, 1.9, 'chauffe-ballon');
      }
    }],
    points: [
      'Espèce <b>naturelle</b> : existe dans la nature. <b>Synthétique</b> : fabriquée par transformation chimique. <b>Artificielle</b> : synthétique, et n\'existe pas dans la nature.',
      '<b>Synthèse</b> : produire l\'espèce par transformation chimique, l\'isoler, éventuellement la purifier.',
      '<b>Chauffage à reflux</b> : chauffer pour <b>accélérer</b> la transformation, <b>sans perte de matière</b>. L\'eau entre par le bas du réfrigérant.',
      'Étapes : 1. transformation · 2. séparation (filtration pour un solide) et purification · 3. analyse (identification, pureté).'
    ],
    exemples: [
      'La vanilline de synthèse est synthétique, mais pas artificielle : la même espèce existe dans la gousse de vanille.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    // nature : l'espèce existe dans la nature ; fab : l'échantillon a été fabriqué par transformation chimique
    var ESPECES = [
      { cle: 'vanilline-gousse', chip: 'vanilline de la gousse', nom: 'la vanilline', origine: 'extraite de la gousse de vanille', nature: true, fab: false },
      { cle: 'vanilline-synthese', chip: 'vanilline de synthèse', nom: 'la vanilline', origine: 'fabriquée en usine', nature: true, fab: true },
      { cle: 'limonene', chip: 'limonène de l\'orange', nom: 'le limonène', origine: 'extrait de l\'écorce d\'orange', nature: true, fab: false },
      { cle: 'paracetamol', chip: 'paracétamol', nom: 'le paracétamol', origine: 'fabriqué en usine', nature: false, fab: true },
      { cle: 'ethylvanilline', chip: 'éthylvanilline', nom: 'l\'éthylvanilline', origine: 'un arôme fabriqué en usine', nature: false, fab: true },
      { cle: 'nylon', chip: 'nylon', nom: 'le nylon', origine: 'fabriqué en usine', nature: false, fab: true }
    ];
    // le classement, DÉDUIT des deux réponses
    function classes(e) { return !e.fab ? ['naturelle'] : e.nature ? ['synthetique'] : ['synthetique', 'artificielle']; }
    var PRODUITS = [
      { cle: 'solide', chip: 'le produit est solide', etat: 'solide', sep: 'filtration', pur: 'recristallisation', prop: 'température de fusion' },
      { cle: 'liquide', chip: 'le produit est liquide', etat: 'liquide', sep: 'extraction liquide-liquide', pur: 'distillation fractionnée', prop: 'température d\'ébullition, densité' }
    ];
    var VOLETS = [{ cle: 'classer', nom: '1 · Naturelle, synthétique, artificielle' }, { cle: 'reflux', nom: '2 · Le chauffage à reflux' }, { cle: 'etapes', nom: '3 · Les étapes d\'une synthèse' }];
    var DUREE = { vapeurs: 1800, condense: 1800, chauffe: 1200 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_NAT = '#16a34a', C_SYN = '#7c3aed', C_ART = '#db2777', C_EAU = '#0284c7', C_CHAUD = '#dc2626', C_VAP = '#94a3b8', C_VERRE = '#475569';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
    var NOM_CLASSE = { naturelle: 'naturelle', synthetique: 'synthétique', artificielle: 'artificielle' }, COUL_CLASSE = { naturelle: C_NAT, synthetique: C_SYN, artificielle: C_ART };

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'classer', phase = 'repos', frac = 0, esp = ESPECES[0], prod = PRODUITS[0];
    function seq() {
      if (volet === 'classer') return ['repos', 'espece', 'q1', 'q2', 'verdict', 'bilan'];
      if (volet === 'reflux') return ['repos', 'montage', 'chauffe', 'vapeurs', 'condense', 'eau', 'bilan'];
      return ['repos', 'e1', 'e2', 'sep', 'pur', 'e3', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    function av(ph) { var i = idx(ph); return i <= 0 || rang() < i ? 0 : rang() > i ? 1 : frac; }

    /* ==================================================================== */
    /* La figure                                                             */
    /* ==================================================================== */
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
    function trait(x1, y1, x2, y2, attrs) {
      var o = { strokeColor: C_GR, strokeWidth: 2, fixed: true, highlight: false, layer: 4, visible: false };
      for (var k in attrs) o[k] = attrs[k];
      return board.create('segment', [pt(x1, y1), pt(x2, y2)], o);
    }
    function rect(x1, y1, x2, y2, attrs) {
      var o = { fillColor: '#f1f5f9', fillOpacity: 1, borders: { strokeColor: C_VERRE, strokeWidth: 1.5, fixed: true, highlight: false, layer: 4 }, vertices: { visible: false, fixed: true }, fixed: true, highlight: false, layer: 2, visible: false };
      for (var k in attrs) o[k] = attrs[k];
      var p = board.create('polygon', [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], o);
      p.mvBox = [x1, y1, x2, y2];
      return p;
    }
    function showPoly(p, v) { show(p, v); p.borders.forEach(function (s) { show(s, v); }); }
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' }, GAUCHE = { anchorX: 'left' };

    // --- Volet 1 : deux questions, trois cases -------------------------------------------------
    var labEsp = texte(320, 388, function () { return maj(esp.nom) + ', ' + esp.origine; }, C_INK, 17, ENCADRE);
    var labQ1 = texte(60, 326, 'Cette espèce existe-t-elle dans la nature ?', C_INK, 14.5, GAUCHE);
    var labR1 = texte(580, 326, function () { return esp.nature ? 'OUI' : 'NON'; }, C_INK, 15, GRAS);
    var labQ2 = texte(60, 284, 'A-t-elle été fabriquée par transformation chimique ?', C_INK, 14.5, GAUCHE);
    var labR2 = texte(580, 284, function () { return esp.fab ? 'OUI' : 'NON'; }, C_INK, 15, GRAS);
    labEsp.mvRole = 'espece'; labQ1.mvRole = 'q1'; labR1.mvRole = 'rep1'; labQ2.mvRole = 'q2'; labR2.mvRole = 'rep2';
    var CASES = ['naturelle', 'synthetique', 'artificielle'].map(function (c, i) {
      var cx = 120 + i * 200;
      var r = rect(cx - 88, 176, cx + 88, 232, {}), t = texte(cx, 213, 'Espèce ' + NOM_CLASSE[c], C_INK, 14.5, GRAS);
      var d = texte(cx, 192, ['existe dans la nature', 'fabriquée par l\'homme', 'synthétique, absente de la nature'][i], C_GR, 11, FIN);
      r.mvRole = 'case'; t.mvRole = 'case-nom'; r.mvCle = t.mvCle = c;
      return { cle: c, r: r, t: t, d: d };
    });
    var labVerdict = texte(320, 136, function () {
      var c = classes(esp);
      if (c[0] === 'naturelle') return maj(esp.nom) + ' ' + esp.origine + ' est une espèce ' + b('naturelle') + '.';
      if (c.length === 1) return 'Espèce ' + b('synthétique') + ', mais pas artificielle : ' + esp.nom + ' existe aussi dans la nature.';
      return maj(esp.nom) + ' est une espèce ' + b('synthétique') + ', et même ' + b('artificielle') + '.';
    }, C_INK, 13.5);
    labVerdict.mvRole = 'verdict';

    // --- Volet 2 : le montage de chauffage à reflux -------------------------------------------
    var XB = 250;                                                  // l'axe du montage
    var socle = trait(70, 62, 170, 62, { strokeWidth: 5, strokeColor: C_VERRE }), tige = trait(110, 62, 110, 405, { strokeWidth: 3, strokeColor: C_VERRE });
    var noix = trait(110, 246, 238, 246, { strokeWidth: 3, strokeColor: C_VERRE });
    var elevateur = rect(195, 62, 305, 100, { fillColor: '#cbd5e1' }), croix1 = trait(205, 66, 295, 96, { strokeWidth: 1.5 }), croix2 = trait(205, 96, 295, 66, { strokeWidth: 1.5 });
    var chauffe = rect(190, 100, 310, 168, { fillColor: '#fdba74' });
    var ballon = board.create('circle', [pt(XB, 186), 48], { strokeColor: C_VERRE, strokeWidth: 2, fillColor: '#bae6fd', fillOpacity: 0.95, fixed: true, highlight: false, layer: 5, visible: false });
    var col1 = trait(238, 230, 238, 262, { strokeColor: C_VERRE }), col2 = trait(262, 230, 262, 262, { strokeColor: C_VERRE });
    var Y_REF = [262, 394];
    var refrigerant = rect(228, Y_REF[0], 272, Y_REF[1], { fillColor: '#e0f2fe' });
    var boules = [280, 310, 340, 370].map(function (y) { return board.create('circle', [pt(XB, y), 13], { strokeColor: C_VERRE, strokeWidth: 1.5, fillColor: '#ffffff', fillOpacity: 1, fixed: true, highlight: false, layer: 5, visible: false }); });
    var sortieTube1 = trait(240, 394, 240, 412, { strokeColor: C_VERRE }), sortieTube2 = trait(260, 394, 260, 412, { strokeColor: C_VERRE });
    var eauIn = trait(332, 284, 276, 284, { strokeWidth: 3, lastArrow: { type: 2, size: 5 } }), eauOut = trait(276, 374, 332, 374, { strokeWidth: 3, lastArrow: { type: 2, size: 5 } });
    chauffe.mvRole = 'chauffe'; refrigerant.mvRole = 'refrigerant'; ballon.mvRole = 'ballon'; eauIn.mvRole = 'eau-in'; eauOut.mvRole = 'eau-out';
    var STRUCTURE = [socle, tige, noix, croix1, croix2, ballon, col1, col2, sortieTube1, sortieTube2, eauIn, eauOut].concat(boules), POLYS = [elevateur, chauffe, refrigerant];
    var PIECES = [
      { cle: 'sortie', nom: 'Sortie d\'eau', x: 342, y: 374 },
      { cle: 'refrigerant', nom: 'Réfrigérant à boules', x: 342, y: 330, de: [274, 330] },
      { cle: 'arrivee', nom: 'Arrivée d\'eau', x: 342, y: 284 },
      { cle: 'ballon', nom: 'Ballon et milieu réactionnel', x: 342, y: 200, de: [299, 195] },
      { cle: 'chauffe-ballon', nom: 'Chauffe-ballon', x: 342, y: 134, de: [312, 134] },
      { cle: 'elevateur', nom: 'Support élévateur', x: 342, y: 80, de: [307, 80] },
      { cle: 'potence', nom: 'Potence', x: 28, y: 330, de: [108, 330], versDroite: true },
      { cle: 'noix', nom: 'Noix', x: 150, y: 262 }
    ].map(function (p) {
      var t = texte(p.x, p.y, p.nom, C_INK, 12.5, GAUCHE), l = p.de ? trait(p.versDroite ? p.x + 56 : p.x - 4, p.y, p.de[0], p.de[1], { strokeWidth: 1, strokeColor: C_GR }) : null;
      t.mvRole = 'piece'; t.mvCle = p.cle;
      return { t: t, l: l };
    });
    // les vapeurs : elles montent dans le réfrigérant, s'y condensent et retombent
    var Y_LIQ = 212, SOMMETS = [300, 318, 336, 352, 366];
    var VAPEURS = SOMMETS.map(function (ySommet, k) {
      var p = board.create('point', [function () { return XB + [-7, 6, -3, 8, 0][k] * (1 - 0.4 * av('condense')); },
        function () { return Y_LIQ + (ySommet - Y_LIQ) * av('vapeurs') - (ySommet - Y_LIQ) * av('condense'); }],
        { name: '', size: 3.5, fillColor: C_VAP, strokeColor: C_VAP, fixed: true, highlight: false, layer: 8, visible: false });
      p.mvRole = 'vapeur'; p.mvK = k;
      return p;
    });
    var labReflux = texte(480, 44, function () {
      if (depuis('eau')) return 'L\'eau froide entre par le bas et sort par le haut.';
      if (depuis('condense')) return 'Refroidies, elles se condensent et retombent.';
      if (depuis('vapeurs')) return 'Les espèces chimiques se vaporisent.';
      return 'On chauffe : la transformation est accélérée.';
    }, C_CHAUD, 13);
    labReflux.mvRole = 'commentaire';

    // --- Volet 3 : les trois étapes ---------------------------------------------------------
    var ETAPES = ['1 · Transformation', '2 · Séparation, purification', '3 · Analyse'].map(function (n, i) {
      var cx = 112 + i * 208, r = rect(cx - 92, 330, cx + 92, 378, { fillColor: '#ede9fe' }), t = texte(cx, 354, n, C_INK, 13.5, GRAS);
      r.mvRole = 'etape-case'; t.mvRole = 'etape'; r.mvK = t.mvK = i;
      return { r: r, t: t, ph: ['e1', 'e2', 'e3'][i] };
    });
    var FLECHES = [0, 1].map(function (i) { var f = trait(206 + i * 208, 354, 226 + i * 208, 354, { strokeWidth: 3, strokeColor: C_SYN, lastArrow: { type: 2, size: 5 } }); f.mvRole = 'fleche-etape'; return f; });
    var labD1 = texte(40, 286, '1 · La transformation chimique produit l\'espèce voulue (chauffage à reflux).', C_INK, 13.5, GAUCHE);
    var labD2 = texte(40, 246, function () { return '2 · Le produit est mélangé à d\'autres espèces : il faut l\'isoler. Ici, il est ' + b(prod.etat) + '.'; }, C_INK, 13.5, GAUCHE);
    var labSep = texte(64, 214, function () { return 'Séparation : ' + b(prod.sep) + (prod.etat === 'solide' ? '.' : ' (vue en première).'); }, C_SYN, 13.5, GAUCHE);
    var labPur = texte(64, 186, function () { return 'Purification : ' + b(prod.pur) + ' (vue en première).'; }, C_SYN, 13.5, GAUCHE);
    var labD3 = texte(40, 146, function () { return '3 · L\'analyse identifie le produit et contrôle sa pureté :'; }, C_INK, 13.5, GAUCHE);
    var labD3b = texte(64, 118, function () { return prod.prop + ', chromatographie sur couche mince.'; }, C_SYN, 13.5, GAUCHE);
    labD1.mvRole = 'd1'; labD2.mvRole = 'd2'; labSep.mvRole = 'sep'; labPur.mvRole = 'pur'; labD3.mvRole = 'd3'; labD3b.mvRole = 'd3b';

    function titreDe() { return volet === 'classer' ? 'Naturelle, synthétique ou artificielle ?' : volet === 'reflux' ? 'Le montage de chauffage à reflux' : 'Les étapes d\'une synthèse'; }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'classer') {
        if (depuis('bilan')) return 'Synthétique ne veut pas dire artificielle.';
        if (depuis('verdict')) return 'Les deux réponses suffisent à classer l\'espèce.';
        if (depuis('q2')) return 'Seconde question : d\'où vient cet échantillon ?';
        if (depuis('q1')) return 'Première question : la trouve-t-on dans la nature ?';
        return 'On se pose deux questions.';
      }
      if (volet === 'reflux') {
        if (depuis('bilan')) return 'Rien ne s\'échappe : le réfrigérant renvoie tout dans le ballon.';
        if (depuis('eau')) return 'Ainsi le réfrigérant reste toujours rempli d\'eau froide.';
        if (depuis('condense')) return 'Les vapeurs redeviennent liquides au contact des parois froides.';
        if (depuis('vapeurs')) return 'En chauffant, une partie du mélange passe à l\'état gazeux.';
        if (depuis('chauffe')) return 'Le chauffe-ballon chauffe le milieu réactionnel.';
        return 'Le réfrigérant est ouvert en haut : jamais de montage fermé quand on chauffe.';
      }
      if (depuis('bilan')) return 'Produire ne suffit pas : il faut isoler, purifier et vérifier.';
      if (depuis('e3')) return 'Dernière étape : est-ce bien le bon produit, et est-il pur ?';
      if (depuis('pur')) return 'Le produit isolé contient encore des impuretés.';
      if (depuis('sep')) return 'La technique dépend de l\'état physique du produit.';
      if (depuis('e2')) return 'Deuxième étape : extraire le produit du milieu réactionnel.';
      return 'Première étape : la transformation chimique.';
    }
    var labLegende = texte(320, 430, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'classer') return 'Artificielle = synthétique + n\'existe pas dans la nature';
      if (volet === 'reflux') return 'Chauffer pour accélérer, sans perte de matière';
      return 'Synthèse : transformation → séparation et purification → analyse';
    }
    var labLigne1 = texte(function () { return volet === 'reflux' ? 480 : 320; }, function () { return volet === 'classer' ? 86 : volet === 'reflux' ? 20 : 74; }, ligne1, C_INK, 13.5, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'classer', V2 = volet === 'reflux', V3 = volet === 'etapes', cl = classes(esp);
      // volet 1
      show(labEsp, V1 && depuis('espece'));
      show(labQ1, V1 && depuis('q1')); show(labR1, V1 && depuis('q1')); show(labQ2, V1 && depuis('q2')); show(labR2, V1 && depuis('q2'));
      attr(labR1, 'color', esp.nature ? C_NAT : C_ART); attr(labR2, 'color', esp.fab ? C_SYN : C_GR);
      CASES.forEach(function (c) {
        var vis = V1 && depuis('espece'), choisie = cl.indexOf(c.cle) >= 0 && depuis('verdict');
        showPoly(c.r, vis); show(c.t, vis); show(c.d, vis);
        attr(c.r, 'fillColor', choisie ? COUL_CLASSE[c.cle] : '#f1f5f9'); attr(c.r, 'fillOpacity', choisie ? 0.22 : 1);
        attr(c.t, 'color', choisie ? COUL_CLASSE[c.cle] : depuis('verdict') ? C_VAP : C_INK);
      });
      show(labVerdict, V1 && depuis('verdict'));
      // volet 2
      STRUCTURE.forEach(function (o) { show(o, V2); }); POLYS.forEach(function (p) { showPoly(p, V2); });
      PIECES.forEach(function (p) { show(p.t, V2 && depuis('montage')); if (p.l) show(p.l, V2 && depuis('montage')); });
      attr(chauffe, 'fillColor', V2 && depuis('chauffe') ? '#f87171' : '#fdba74');
      VAPEURS.forEach(function (p) {
        show(p, V2 && depuis('vapeurs') && !fini('condense'));
        var goutte = depuis('condense'); attr(p, 'fillColor', goutte ? C_EAU : C_VAP); attr(p, 'strokeColor', goutte ? C_EAU : C_VAP);
      });
      [eauIn, eauOut].forEach(function (f) { attr(f, 'strokeColor', V2 && depuis('eau') ? C_EAU : C_VAP); });
      show(labReflux, V2 && depuis('chauffe'));
      // volet 3
      ETAPES.forEach(function (e) { var v = V3 && depuis(e.ph); showPoly(e.r, v); show(e.t, v); });
      show(FLECHES[0], V3 && depuis('e2')); show(FLECHES[1], V3 && depuis('e3'));
      show(labD1, V3 && depuis('e1')); show(labD2, V3 && depuis('e2')); show(labSep, V3 && depuis('sep')); show(labPur, V3 && depuis('pur')); show(labD3, V3 && depuis('e3')); show(labD3b, V3 && depuis('e3'));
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
      if (volet === 'classer') {
        var cl = classes(esp);
        t = '<div class="props-label">Trois mots</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b(col(C_NAT, 'Naturelle')) + ' : existe dans la nature. ' + b(col(C_SYN, 'Synthétique')) + ' : fabriquée par transformation chimique. ' + b(col(C_ART, 'Artificielle')) + ' : synthétique et absente de la nature.</p>' +
            '<div class="props-label">Le classement</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('verdict') ? maj(esp.nom) + ', ' + esp.origine + ' : espèce ' + cl.map(function (c) { return b(col(COUL_CLASSE[c], NOM_CLASSE[c])); }).join(' et ') + '.' : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'reflux') {
        t = '<div class="props-label">À quoi sert le montage ?</div>' +
            '<p style="margin:.2rem 0 .5rem">À chauffer le milieu réactionnel pour ' + b('accélérer') + ' la transformation chimique, ' + b('sans perte de matière') + '.</p>' +
            '<div class="props-label">Le reflux</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('condense') ? 'Les espèces se vaporisent, se condensent dans le réfrigérant et retombent dans le ballon.' : 'Lance l\'animation.') + '</p>';
      } else {
        t = '<div class="props-label">Synthétiser une espèce</div>' +
            '<p style="margin:.2rem 0 .5rem">La produire par transformation chimique, puis l\'' + b('isoler') + ' des autres espèces et éventuellement la ' + b('purifier') + '.</p>' +
            '<div class="props-label">Pour un produit ' + prod.etat + '</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('pur') ? 'Séparation : ' + b(prod.sep) + '. Purification : ' + b(prod.pur) + '.' : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = t;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, especes: {}, produits: {} }, rowEsp, rowProd;
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset syn-volet' + (v.cle === volet ? ' active' : ''); });
      ESPECES.forEach(function (e) { chips.especes[e.cle].className = 'ineq-preset syn-espece' + (e === esp ? ' active' : ''); });
      PRODUITS.forEach(function (p) { chips.produits[p.cle].className = 'ineq-preset syn-produit' + (p === prod ? ' active' : ''); });
      rowEsp.style.display = volet === 'classer' ? '' : 'none';
      rowProd.style.display = volet === 'etapes' ? '' : 'none';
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
      if (libelle) { var s = document.createElement('span'); s.textContent = libelle; s.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem'; d.appendChild(s); }
      return d;
    }
    function pastille(rangeeEl, registre, cle, libelle, onclick) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset'; bt.textContent = libelle; bt.onclick = onclick;
      rangeeEl.appendChild(bt); registre[cle] = bt;
    }
    var rowVolets = rangee('syn-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rowEsp = rangee('syn-especes', 'L\'espèce :');
    ESPECES.forEach(function (e) { pastille(rowEsp, chips.especes, e.cle, e.chip, function () { esp = e; lancer(); }); });
    rowProd = rangee('syn-produits', 'Le cas :');
    PRODUITS.forEach(function (p) { pastille(rowProd, chips.produits, p.cle, p.chip, function () { prod = p; lancer(); }); });
    [rowVolets, rowEsp, rowProd].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
