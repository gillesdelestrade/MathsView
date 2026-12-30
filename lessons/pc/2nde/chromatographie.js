/*
 * La chromatographie sur couche mince (2nde, physique-chimie — fiche A11 (2)
 * du livre de la classe).
 *
 * Trois volets :
 *
 *  1. LE PRINCIPE. La cuve, la plaque (phase fixe), l'éluant (phase mobile),
 *     la ligne de dépôt ; l'éluant monte par capillarité et entraîne plus ou
 *     moins chaque espèce.
 *
 *  2. LIRE UN CHROMATOGRAMME. Révélation, puis lecture : une tache = une
 *     espèce, plusieurs taches = un mélange, deux taches à la même hauteur =
 *     la même espèce.
 *
 *  3. LE RAPPORT FRONTAL. R_f = h ÷ H, mesuré sur la plaque.
 *
 * Chaque chromatogramme est décrit par les rapports frontaux de ses taches.
 * Tout le reste en découle par le calcul : la hauteur des taches pendant
 * l'élution, les distances h et H, et l'interprétation (pur ou mélange,
 * espèces reconnues, espèces absentes).
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, le chromatogramme, la phase, son avancement) que
 * refresh() traduit en attributs AVANT board.update().
 */
MathsView.register({
  id: 'chromatographie',
  title: 'La chromatographie sur couche mince',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Transformations de la matière',
  exercices: ['pc-chromatographie'],
  theme: 'Chromatographie sur couche mince, CCM, phase fixe, phase mobile, éluant, élution, ligne de dépôt, front du solvant, révélation, chromatogramme, rapport frontal',
  description:
    'La <strong>chromatographie sur couche mince</strong> (CCM) permet de <strong>séparer</strong> les espèces d\'un mélange et de les <strong>identifier</strong> par comparaison avec des espèces de référence. ' +
    'Après une synthèse, elle sert à vérifier que le produit est pur et que c\'est bien le bon.' +
    '<br>Trois volets : le <strong>principe</strong>, <strong>lire un chromatogramme</strong>, et le <strong>rapport frontal</strong> R<sub>f</sub> = h ÷ H.' +
    '<br>Choisis un volet et un chromatogramme, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>À quoi sert une CCM ?</strong> À séparer les espèces d\'un mélange et à les identifier par comparaison avec des espèces de référence.</li>' +
    '<li><strong>Phase fixe</strong> (ou stationnaire) : la plaque de silice, ou une bande de papier. <strong>Phase mobile</strong> : l\'éluant, un solvant ou un mélange de solvants.</li>' +
    '<li><strong>Élution.</strong> L\'éluant monte le long de la plaque par capillarité et entraîne plus ou moins les espèces déposées, selon leur solubilité dans l\'éluant.</li>' +
    '<li><strong>La ligne de dépôt</strong> (ou ligne de base) est tracée au crayon, au-dessus du niveau de l\'éluant : sinon les dépôts se dissoudraient dans la cuve.</li>' +
    '<li><strong>Révélation.</strong> Si les espèces sont incolores, on fait apparaître les taches sous une lampe UV ou avec un révélateur chimique (vapeur de diiode, solution de permanganate de potassium).</li>' +
    '<li><strong>Lecture verticale.</strong> Un dépôt qui donne une seule tache ne contient qu\'une espèce ; un dépôt qui donne plusieurs taches est un mélange.</li>' +
    '<li><strong>Lecture horizontale.</strong> Deux taches à la même hauteur, sur la même plaque, correspondent à la même espèce chimique.</li>' +
    '<li><strong>Rapport frontal.</strong> R<sub>f</sub> = h ÷ H, où h est la distance parcourue par l\'espèce depuis la ligne de dépôt et H la distance parcourue par l\'éluant. ' +
    'Il n\'a pas d\'unité et R<sub>f</sub> ≤ 1.</li>' +
    '<li>Deux espèces chimiques qui ont le même rapport frontal (même plaque, même éluant) sont les mêmes.</li>' +
    '<li><strong>Après une synthèse</strong>, la CCM vérifie que le produit brut est pur (une seule tache) et identique au produit de référence (même hauteur).</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'La chromatographie sur couche mince',
    figures: [{
      legende: 'V est un mélange : il contient J et B.',
      boundingbox: [0, 10, 10, 0],
      keepaspectratio: false,
      largeur: 50, hauteur: 50,
      dessine: function (board) {
        function seg(a, b, o) { var at = { strokeColor: '#475569', strokeWidth: 1.2, fixed: true, highlight: false }; for (var k in (o || {})) at[k] = o[k]; return board.create('segment', [a, b], at); }
        function t(x, y, s, c) { board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 8.5, color: c || '#1e293b', fixed: true, highlight: false }); }
        function tache(x, y, c) { board.create('point', [x, y], { name: '', size: 3.5, fillColor: c, strokeColor: c, fixed: true, highlight: false }); }
        board.create('polygon', [[2.4, 0.6], [8.4, 0.6], [8.4, 9.6], [2.4, 9.6]], { fillColor: '#f8fafc', fillOpacity: 1, borders: { strokeColor: '#475569', strokeWidth: 1.5, fixed: true, highlight: false }, vertices: { visible: false }, fixed: true, highlight: false });
        seg([2.4, 1.8], [8.4, 1.8]); seg([2.4, 8.8], [8.4, 8.8], { dash: 2 });
        t(3.9, 1.2, 'V'); t(5.4, 1.2, 'J'); t(6.9, 1.2, 'B');
        tache(3.9, 1.8 + 0.3 * 7, '#eab308'); tache(3.9, 1.8 + 0.75 * 7, '#2563eb'); tache(5.4, 1.8 + 0.3 * 7, '#eab308'); tache(6.9, 1.8 + 0.75 * 7, '#2563eb');
        seg([1.7, 1.8], [1.7, 8.8], { strokeColor: '#7c3aed', firstArrow: true, lastArrow: true }); t(1.1, 5.3, 'H', '#7c3aed');
        seg([3.1, 1.8], [3.1, 1.8 + 0.3 * 7], { strokeColor: '#dc2626', firstArrow: true, lastArrow: true }); t(2.75, 2.9, 'h', '#dc2626');
        t(9.2, 8.8, 'front'); t(9.2, 1.8, 'dépôt');
      }
    }],
    points: [
      'La <b>CCM</b> sépare les espèces d\'un mélange et les identifie par comparaison avec des références.',
      'L\'<b>éluant</b> (phase mobile) monte sur la plaque (phase fixe) et entraîne plus ou moins chaque espèce. La ligne de dépôt reste au-dessus de l\'éluant.',
      '<b>Une tache</b> : une seule espèce. <b>Plusieurs taches</b> : un mélange. <b>Même hauteur</b> : même espèce.',
      'Espèces incolores : <b>révélation</b> (lampe UV, diiode…).',
      '<b>Rapport frontal</b> : R<sub>f</sub> = h ÷ H, sans unité, R<sub>f</sub> ≤ 1.'
    ],
    exemples: [
      'h = 2,4 cm et H = 8,0 cm : \\( R_f = \\dfrac{2{,}4}{8{,}0} = 0{,}30 \\).'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    // un chromatogramme : ses dépôts (le premier est l'échantillon, les autres des références) et les rapports frontaux de leurs taches
    var CHROMS = [
      { cle: 'colorant', chip: 'colorant vert', nom: 'un colorant alimentaire vert', incolore: false, couleurs: { '0.3': '#eab308', '0.75': '#2563eb' },
        depots: [{ n: 'V', nom: 'colorant vert', rf: [0.3, 0.75] }, { n: 'J', nom: 'colorant jaune', rf: [0.3] }, { n: 'B', nom: 'colorant bleu', rf: [0.75] }] },
      { cle: 'pur', chip: 'synthèse réussie', nom: 'le produit d\'une synthèse', incolore: true, couleurs: { '0.6': '#7c3aed', '0.35': '#ea580c' },
        depots: [{ n: 'P', nom: 'produit brut', rf: [0.6] }, { n: 'R', nom: 'référence', rf: [0.6] }, { n: 'A', nom: 'réactif', rf: [0.35] }] },
      { cle: 'impur', chip: 'produit impur', nom: 'un produit de synthèse impur', incolore: true, couleurs: { '0.6': '#7c3aed', '0.35': '#ea580c' },
        depots: [{ n: 'P', nom: 'produit brut', rf: [0.35, 0.6] }, { n: 'R', nom: 'référence', rf: [0.6] }, { n: 'A', nom: 'réactif', rf: [0.35] }] },
      { cle: 'inconnu', chip: 'mélange inconnu', nom: 'un mélange inconnu', incolore: true, couleurs: { '0.25': '#ca8a04', '0.5': '#16a34a', '0.8': '#db2777' },
        depots: [{ n: 'M', nom: 'mélange', rf: [0.25, 0.5, 0.8] }, { n: 'E', nom: 'référence', rf: [0.5] }] }
    ];
    var H_CM = 8;                                                  // distance parcourue par l'éluant, en cm
    // l'interprétation, CALCULÉE à partir des rapports frontaux
    CHROMS.forEach(function (c) {
      var S = c.depots[0], refs = c.depots.slice(1);
      c.contenus = refs.filter(function (r) { return S.rf.indexOf(r.rf[0]) >= 0; });
      c.absents = refs.filter(function (r) { return S.rf.indexOf(r.rf[0]) < 0; });
      c.inconnues = S.rf.length - c.contenus.length;
      c.pur = S.rf.length === 1;
    });
    var VOLETS = [{ cle: 'principe', nom: '1 · Le principe' }, { cle: 'lire', nom: '2 · Lire un chromatogramme' }, { cle: 'rf', nom: '3 · Le rapport frontal' }];
    var DUREE = { elution: 3200, revelation: 1200 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_H = '#7c3aed', C_VERRE = '#475569', C_LIEN = '#dc2626', C_ELU = '#bae6fd';
    var RF = 'R<sub>f</sub>';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function nb(v, d) { return v.toFixed(d).replace('.', ','); }
    function et(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1]; }
    function s(n) { return n > 1 ? 's' : ''; }
    function couleurDe(rf) { return chrom.couleurs[String(rf)] || C_INK; }
    function pastilleDe(rf) { return col(couleurDe(rf), '●'); }
    function conclusion() {
      var S = chrom.depots[0], noms = chrom.contenus.map(function (r) { return r.n; });
      if (chrom.pur) return noms.length ? S.n + ' est pur (une seule tache) et identique à ' + noms[0] + ' (même hauteur).' : S.n + ' est pur (une seule tache), mais ce n\'est aucune des références.';
      return S.n + ' est un mélange : il contient ' + (noms.length ? et(noms) : 'au moins ' + S.rf.length + ' espèces') + '.';
    }
    function conclusion2() {
      var t = [];
      if (!chrom.pur && chrom.inconnues > 0 && chrom.contenus.length) t.push('Il contient aussi ' + chrom.inconnues + ' espèce' + s(chrom.inconnues) + ' non identifiée' + s(chrom.inconnues) + '.');
      if (chrom.absents.length) t.push('Il ne contient pas ' + et(chrom.absents.map(function (r) { return r.n; })) + '.');
      return t.join(' ');
    }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'principe', phase = 'repos', frac = 0, chrom = CHROMS[0];
    function seq() {
      if (volet === 'principe') return ['repos', 'materiel', 'depot', 'elution', 'fin', 'bilan'];
      if (volet === 'lire') return ['repos', 'plaque', 'revelation', 'compter', 'comparer', 'bilan'];
      return ['repos', 'plaque', 'H', 'h', 'calcul', 'comparer', 'bilan'];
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
      var o = { fillColor: '#f8fafc', fillOpacity: 1, borders: { strokeColor: C_VERRE, strokeWidth: 1.5, fixed: true, highlight: false, layer: 4 }, vertices: { visible: false, fixed: true }, fixed: true, highlight: false, layer: 2, visible: false };
      for (var k in attrs) o[k] = attrs[k];
      var p = board.create('polygon', [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], o);
      p.mvBox = [x1, y1, x2, y2];
      return p;
    }
    function showPoly(p, v) { show(p, v); p.borders.forEach(function (sg) { show(sg, v); }); }
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' }, GAUCHE = { anchorX: 'left' };

    // une plaque : son cadre, sa ligne de dépôt, son front, ses couloirs et leurs taches (au plus 3 × 3)
    function plaque(g, prefixe, yFront, taille) {
      var P = { g: g };
      function xCouloir(i) { return g.x1 + (i + 1) * (g.x2 - g.x1) / (chrom.depots.length + 1); }
      P.xCouloir = xCouloir;
      P.yTache = function (rf) { return g.yBase + rf * Math.max(0, yFront() - g.yBase); };
      P.cadre = rect(g.x1, g.yBas, g.x2, g.yHaut, { layer: 3 });
      P.base = trait(g.x1, g.yBase, g.x2, g.yBase, { strokeWidth: 1.2, strokeColor: C_VERRE, layer: 5 });
      P.front = trait(g.x1, yFront, g.x2, yFront, { strokeWidth: 1.5, strokeColor: C_H, dash: 2, layer: 5 });
      P.couloirs = [0, 1, 2].map(function (i) {
        var t = texte(function () { return xCouloir(i); }, g.yBase - (taille > 5 ? 16 : 11), function () { return chrom.depots[i] ? chrom.depots[i].n : ''; }, C_INK, taille > 5 ? 13.5 : 10.5);
        t.mvRole = prefixe + 'couloir'; t.mvI = i; return t;
      });
      P.taches = [];
      [0, 1, 2].forEach(function (i) { [0, 1, 2].forEach(function (k) {
        function rf() { var d = chrom.depots[i]; return d && d.rf[k] !== undefined ? d.rf[k] : null; }
        var p = board.create('point', [function () { return xCouloir(i); }, function () { return rf() === null ? g.yBase : P.yTache(rf()); }],
          { name: '', size: taille, fillColor: C_INK, strokeColor: C_INK, fixed: true, highlight: false, layer: 7, visible: false });
        p.mvRole = prefixe + 'tache'; p.mvI = i; p.mvK = k; p.mvRf = rf;
        P.taches.push(p);
      }); });
      P.cadre.mvRole = prefixe + 'plaque'; P.base.mvRole = prefixe + 'base'; P.front.mvRole = prefixe + 'front';
      P.montre = function (v, taches) {
        showPoly(P.cadre, v); show(P.base, v);
        P.couloirs.forEach(function (t, i) { show(t, v && !!chrom.depots[i]); });
        P.taches.forEach(function (p) { var r = p.mvRf(); show(p, v && taches && r !== null); if (r !== null) { attr(p, 'fillColor', couleurDe(r)); attr(p, 'strokeColor', couleurDe(r)); } });
      };
      return P;
    }

    // --- Volet 1 : la cuve ----------------------------------------------------------------------
    var CUVE = { x1: 200, x2: 440, yBas: 80, yHaut: 388 }, Y_ELU = 112, GA = { x1: 270, x2: 370, yBas: 92, yHaut: 370, yBase: 136 }, Y_FIN_A = 350;
    function yFrontA() { return Y_ELU + (Y_FIN_A - Y_ELU) * av('elution'); }
    var cuve = rect(CUVE.x1, CUVE.yBas, CUVE.x2, CUVE.yHaut, { fillColor: '#ffffff', fillOpacity: 0.4, layer: 1 });
    var eluant = rect(CUVE.x1 + 2, CUVE.yBas + 2, CUVE.x2 - 2, Y_ELU, { fillColor: C_ELU, borders: { strokeColor: C_ELU, strokeWidth: 0.5, fixed: true, highlight: false, layer: 2 }, layer: 2 });
    var couvercle = trait(CUVE.x1 - 10, CUVE.yHaut + 5, CUVE.x2 + 10, CUVE.yHaut + 5, { strokeWidth: 7, strokeColor: C_VERRE });
    var PA = plaque(GA, 'a-', yFrontA, 4);
    cuve.mvRole = 'cuve'; eluant.mvRole = 'eluant';
    var PIECES = [
      { cle: 'couvercle', nom: 'Couvercle', x: 468, y: 393, de: [452, 393] },
      { cle: 'plaque', nom: 'Plaque : phase fixe', x: 468, y: 262, de: [372, 262] },
      { cle: 'eluant', nom: 'Éluant : phase mobile', x: 468, y: 92, de: [440, 94] },
      { cle: 'cuve', nom: 'Cuve', x: 132, y: 300, de: [198, 300], versDroite: true },
      { cle: 'ligne', nom: 'Ligne de dépôt', x: 68, y: GA.yBase, de: [268, GA.yBase], versDroite: true }
    ].map(function (p) {
      var t = texte(p.x, p.y, p.nom, C_INK, 12.5, GAUCHE), l = trait(p.versDroite ? p.x + (p.cle === 'cuve' ? 38 : 96) : p.x - 4, p.y, p.de[0], p.de[1], { strokeWidth: 1, strokeColor: C_GR, layer: 6 });
      t.mvRole = 'piece'; t.mvCle = p.cle;
      return { t: t, l: l };
    });
    var labFrontA = texte(468, yFrontA, 'Front de l\'éluant', C_H, 12.5, GAUCHE), traitFrontA = trait(372, yFrontA, 464, yFrontA, { strokeWidth: 1, strokeColor: C_H });
    labFrontA.mvRole = 'a-front-nom';

    // --- Volets 2 et 3 : la plaque en grand ---------------------------------------------------
    var GB = { x1: 80, x2: 300, yBas: 92, yHaut: 400, yBase: 132 }, Y_FRONT_B = 372, PX_CM = (Y_FRONT_B - GB.yBase) / H_CM;
    var PB = plaque(GB, '', function () { return Y_FRONT_B; }, 6.5);
    var labFrontB = texte(190, Y_FRONT_B + 14, 'front de l\'éluant', C_H, 11, FIN), labBaseB = texte(190, GB.yBase - 31, 'ligne de dépôt', C_GR, 11, FIN);
    // les liens horizontaux : une tache de l'échantillon et la tache d'une référence à la même hauteur
    var LIENS = [1, 2].map(function (i) {
      function ref() { return chrom.depots[i]; }
      function y() { return ref() ? PB.yTache(ref().rf[0]) : GB.yBase; }
      var l = trait(function () { return PB.xCouloir(0); }, y, function () { return ref() ? PB.xCouloir(i) : PB.xCouloir(0); }, y, { strokeWidth: 1.5, strokeColor: C_LIEN, dash: 2, layer: 6 });
      l.mvRole = 'lien'; l.mvI = i;
      return l;
    });
    var X_T = 322;
    var COMPTES = [0, 1, 2].map(function (i) {
      var t = texte(X_T, 372 - i * 28, function () {
        var d = chrom.depots[i]; if (!d) return '';
        return b(d.n) + ' (' + d.nom + ') : ' + d.rf.length + ' tache' + s(d.rf.length) + ' → ' + (d.rf.length > 1 ? 'mélange' : 'une seule espèce');
      }, C_INK, 12.5, GAUCHE);
      t.mvRole = 'compte'; t.mvI = i; return t;
    });
    var COMPARES = [1, 2].map(function (i) {
      var t = texte(X_T, 264 - (i - 1) * 28, function () {
        var d = chrom.depots[i], S = chrom.depots[0]; if (!d) return '';
        return chrom.contenus.indexOf(d) >= 0 ? S.n + ' a une tache à la hauteur de ' + d.n + ' : il contient ' + b(d.n) + '.' : S.n + ' n\'a pas de tache à la hauteur de ' + d.n + '.';
      }, C_LIEN, 12.5, GAUCHE);
      t.mvRole = 'compare'; t.mvI = i; return t;
    });
    // volet 3 : les distances et les calculs
    var X_H = 58;
    var flecheH = trait(X_H, GB.yBase, X_H, Y_FRONT_B, { strokeWidth: 2, strokeColor: C_H, firstArrow: { type: 2, size: 5 }, lastArrow: { type: 2, size: 5 } });
    var labH = texte(X_H - 14, (GB.yBase + Y_FRONT_B) / 2, 'H', C_H, 15, GRAS);
    flecheH.mvRole = 'H';
    var PETITS_H = [0, 1, 2].map(function (k) {
      function rf() { var r = chrom.depots[0].rf[k]; return r === undefined ? null : r; }
      var x = function () { return PB.xCouloir(0) - 16 - 10 * k; };
      var f = trait(x, GB.yBase, x, function () { return rf() === null ? GB.yBase + 1 : PB.yTache(rf()); }, { strokeWidth: 2, strokeColor: C_INK, firstArrow: { type: 2, size: 4 }, lastArrow: { type: 2, size: 4 }, layer: 6 });
      f.mvRole = 'h'; f.mvK = k; f.mvRf = rf;
      return f;
    });
    var labPetitH = texte(function () { return PB.xCouloir(0) - 16; }, GB.yBase - 14, 'h', C_INK, 13, GRAS);
    var labDistH = texte(X_T, 372, function () { return col(C_H, b('H')) + ' = ' + nb(H_CM, 1) + ' cm : distance parcourue par l\'éluant'; }, C_INK, 12.5, GAUCHE);
    labDistH.mvRole = 'dist-H';
    var CALCS = [0, 1, 2].map(function (k) {
      var t = texte(X_T, 336 - k * 28, function () {
        var r = chrom.depots[0].rf[k]; if (r === undefined) return '';
        var h = r * H_CM;
        return pastilleDe(r) + ' h = ' + nb(h, 1) + ' cm' + (depuis('calcul') ? ' ; ' + RF + ' = ' + nb(h, 1) + ' ÷ ' + nb(H_CM, 1) + ' = ' + b(nb(r, 2)) : '');
      }, C_INK, 13, GAUCHE);
      t.mvRole = 'calc'; t.mvK = k; return t;
    });
    var REFS_RF = [1, 2].map(function (i) {
      var t = texte(X_T, 232 - (i - 1) * 28, function () {
        var d = chrom.depots[i]; if (!d) return '';
        var r = d.rf[0], pareil = chrom.depots[0].rf.indexOf(r) >= 0;
        return b(d.n) + ' : ' + RF + ' = ' + nb(r * H_CM, 1) + ' ÷ ' + nb(H_CM, 1) + ' = ' + nb(r, 2) + (pareil ? ' → identique à ' + pastilleDe(r) : ' → aucune tache de ' + chrom.depots[0].n);
      }, C_INK, 12.5, GAUCHE);
      t.mvRole = 'ref-rf'; t.mvI = i; return t;
    });

    function titreDe() { return volet === 'principe' ? 'Le principe de la chromatographie' : volet === 'lire' ? 'Lire un chromatogramme : ' + chrom.nom : 'Le rapport frontal'; }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'principe') {
        if (depuis('bilan')) return 'Plus une espèce est soluble dans l\'éluant, plus elle monte haut.';
        if (depuis('fin')) return 'On sort la plaque avant que le front n\'atteigne le haut, et on repère le front au crayon.';
        if (depuis('elution')) return 'L\'élution : l\'éluant monte par capillarité et entraîne les espèces.';
        if (depuis('depot')) return 'On dépose une goutte de chaque solution sur la ligne, au-dessus de l\'éluant.';
        return 'Une cuve fermée, un fond d\'éluant, une plaque.';
      }
      if (volet === 'lire') {
        if (depuis('bilan')) return 'On lit verticalement (combien de taches ?), puis horizontalement (à quelle hauteur ?).';
        if (depuis('comparer')) return 'Lecture horizontale : même hauteur, même espèce.';
        if (depuis('compter')) return 'Lecture verticale : on compte les taches de chaque dépôt.';
        if (depuis('revelation')) return chrom.incolore ? 'Révélation sous lampe UV (ou au diiode, au permanganate) : les taches apparaissent.' : 'Les espèces sont colorées : pas besoin de révélation.';
        return chrom.incolore ? 'Après l\'élution, rien n\'est visible : les espèces sont incolores.' : 'Après l\'élution, on observe la plaque.';
      }
      if (depuis('bilan')) return 'Le rapport frontal caractérise une espèce, pour une plaque et un éluant donnés.';
      if (depuis('comparer')) return 'On calcule de même le rapport frontal des références.';
      if (depuis('calcul')) return 'On divise h par H : le résultat n\'a pas d\'unité.';
      if (depuis('h')) return 'h : distance parcourue par l\'espèce, de la ligne de dépôt au centre de la tache.';
      if (depuis('H')) return 'H : distance parcourue par l\'éluant, de la ligne de dépôt au front.';
      return 'On mesure deux distances à la règle, à partir de la ligne de dépôt.';
    }
    var labLegende = texte(320, 430, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'principe') return 'L\'éluant monte et entraîne plus ou moins chaque espèce : elles se séparent';
      if (volet === 'lire') return conclusion();
      return RF + ' = h ÷ H   (sans unité, ' + RF + ' ≤ 1)   ·   même ' + RF + ', même espèce';
    }
    var labLigne1 = texte(320, function () { return volet === 'principe' ? 46 : 62; }, ligne1, C_INK, 13.5, ENCADRE);
    var labLigne2 = texte(320, 32, conclusion2, C_INK, 13, {});
    labLigne1.mvRole = 'ligne1'; labLigne2.mvRole = 'ligne2';

    function refresh() {
      var V1 = volet === 'principe', V2 = volet === 'lire', V3 = volet === 'rf';
      // volet 1
      showPoly(cuve, V1); showPoly(eluant, V1); show(couvercle, V1);
      PA.montre(V1, depuis('depot')); show(PA.front, V1 && depuis('elution'));
      PIECES.forEach(function (p) { show(p.t, V1 && depuis('materiel')); show(p.l, V1 && depuis('materiel')); });
      show(labFrontA, V1 && depuis('elution')); show(traitFrontA, V1 && depuis('elution'));
      // volets 2 et 3
      var taches = (V2 && depuis('plaque') && (!chrom.incolore || depuis('revelation'))) || (V3 && depuis('plaque'));
      PB.montre((V2 || V3) && depuis('plaque'), taches); show(PB.front, (V2 || V3) && depuis('plaque'));
      show(labFrontB, (V2 || V3) && depuis('plaque')); show(labBaseB, (V2 || V3) && depuis('plaque'));
      COMPTES.forEach(function (t, i) { show(t, V2 && depuis('compter') && !!chrom.depots[i]); });
      COMPARES.forEach(function (t, k) { show(t, V2 && depuis('comparer') && !!chrom.depots[k + 1]); });
      LIENS.forEach(function (l, k) { var d = chrom.depots[k + 1]; show(l, V2 && depuis('comparer') && !!d && chrom.contenus.indexOf(d) >= 0); });
      show(flecheH, V3 && depuis('H')); show(labH, V3 && depuis('H')); show(labDistH, V3 && depuis('H'));
      PETITS_H.forEach(function (f) { var r = f.mvRf(); show(f, V3 && depuis('h') && r !== null); if (r !== null) attr(f, 'strokeColor', couleurDe(r)); });
      show(labPetitH, V3 && depuis('h'));
      CALCS.forEach(function (t, k) { show(t, V3 && depuis('h') && chrom.depots[0].rf[k] !== undefined); });
      REFS_RF.forEach(function (t, k) { show(t, V3 && depuis('comparer') && !!chrom.depots[k + 1]); });
      show(labLigne1, depuis('bilan')); show(labLigne2, V2 && depuis('bilan') && conclusion2() !== '');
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
      if (volet === 'principe') {
        t = '<div class="props-label">Deux phases</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b('Phase fixe') + ' : la plaque. ' + b('Phase mobile') + ' : l\'éluant, qui monte par capillarité.</p>' +
            '<div class="props-label">L\'élution</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('elution') ? 'L\'éluant a entraîné plus ou moins chaque espèce : les espèces du mélange sont ' + b('séparées') + '.' : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'lire') {
        t = '<div class="props-label">Deux lectures</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b('Verticale') + ' : une tache, une espèce ; plusieurs taches, un mélange. ' + b('Horizontale') + ' : même hauteur, même espèce.</p>' +
            '<div class="props-label">La conclusion</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('comparer') ? b(conclusion()) + ' ' + conclusion2() : 'Lance l\'animation.') + '</p>';
      } else {
        t = '<div class="props-label">La formule</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b(RF + ' = h ÷ H') + ' : h, distance parcourue par l\'espèce ; H, distance parcourue par l\'éluant. Sans unité, ' + RF + ' ≤ 1.</p>' +
            '<div class="props-label">Les rapports frontaux de ' + chrom.depots[0].n + '</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('calcul') ? chrom.depots[0].rf.map(function (r) { return pastilleDe(r) + ' ' + b(nb(r, 2)); }).join(' · ') : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = t;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, chroms: {} };
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset ccm-volet' + (v.cle === volet ? ' active' : ''); });
      CHROMS.forEach(function (c) { chips.chroms[c.cle].className = 'ineq-preset ccm-chrom' + (c === chrom ? ' active' : ''); });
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
    var rowVolets = rangee('ccm-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    var rowChroms = rangee('ccm-chroms', 'Le chromatogramme :');
    CHROMS.forEach(function (c) { pastille(rowChroms, chips.chroms, c.cle, c.chip, function () { chrom = c; lancer(); }); });
    [rowVolets, rowChroms].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
