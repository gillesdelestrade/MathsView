/*
 * La transformation physique (2nde, physique-chimie — fiche A9 du livre de la
 * classe).
 *
 * Les états de la matière, le triangle des changements d'état et le palier de
 * température sont vus en 5ème (« Les trois états de l'eau », « La courbe de
 * température de l'eau ») : ici le triangle n'est qu'un rappel. Trois volets,
 * pour ce que la seconde ajoute :
 *
 *  1. ÉCRIRE L'ÉQUATION. Un changement d'état, une espèce : la formule ne
 *     change pas, seule la lettre de l'état change — H2O(s) → H2O(l).
 *     Et l'avertissement du livre : fusion ≠ dissolution.
 *
 *  2. ENDOTHERMIQUE OU EXOTHERMIQUE. L'espèce et le milieu extérieur, une
 *     flèche d'énergie entre les deux : Q > 0 quand l'espèce reçoit (vers un
 *     état moins ordonné), Q < 0 quand elle cède.
 *
 *  3. CALCULER Q = m × L. La masse en kilogrammes, L avec son signe
 *     (L de solidification = −L de fusion), le calcul.
 *
 * Vocabulaire du livre : liquéfaction pour gaz → liquide, condensation pour
 * gaz → solide.
 *
 * Rien n'est écrit en table : le sens du transfert, le signe de Q et de L,
 * l'équation et le résultat sont CALCULÉS à partir des deux états du
 * changement (solide < liquide < gaz, du plus au moins ordonné).
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, le changement, l'espèce, le calcul, la phase) que
 * refresh() traduit en attributs AVANT board.update().
 */
MathsView.register({
  id: 'transformation-physique',
  title: 'La transformation physique',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Transformations de la matière',
  exercices: ['pc-transformation-physique'],
  theme: 'Changement d\'état, équation d\'un changement d\'état, endothermique, exothermique, transfert thermique Q, énergie massique de changement d\'état L, chaleur latente, Q = m × L',
  description:
    'Une <strong>transformation physique</strong> a lieu quand une espèce passe d\'un état physique à un autre. Les états et leurs changements sont vus en 5ème ' +
    '(« Les trois états de l\'eau ») : ici, on apprend à <strong>écrire l\'équation</strong> d\'un changement d\'état, à dire s\'il est ' +
    '<strong>endothermique</strong> ou <strong>exothermique</strong>, et à <strong>calculer l\'énergie</strong> échangée, Q = m × L.' +
    '<br>Choisis un volet, puis un changement d\'état, une espèce ou un calcul, et clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Transformation physique.</strong> Une espèce passe d\'un état physique (solide, liquide ou gazeux) à un autre. L\'espèce reste la même : seul son état change.</li>' +
    '<li><strong>Les six changements d\'état.</strong> Fusion (solide → liquide), vaporisation (liquide → gaz), sublimation (solide → gaz) ; et dans l\'autre sens ' +
    'solidification (liquide → solide), liquéfaction (gaz → liquide), condensation (gaz → solide).</li>' +
    '<li><strong>Attention au vocabulaire.</strong> Dans le cours, « condensation » désigne le passage du gaz au solide ; la buée sur une vitre (gaz → liquide) est une liquéfaction.</li>' +
    '<li><strong>Équation d\'un changement d\'état.</strong> On écrit la formule de l\'espèce suivie de son état : (s) solide, (l) liquide, (g) gazeux. ' +
    'Vaporisation de l\'eau : H<sub>2</sub>O(l) → H<sub>2</sub>O(g).</li>' +
    '<li><strong>Fusion ≠ dissolution.</strong> Au cours d\'une dissolution, l\'espèce ne change pas d\'état : elle se disperse dans un solvant. ' +
    'NaCl(s) → NaCl(l) est une fusion ; NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq) est une dissolution.</li>' +
    '<li><strong>Endothermique.</strong> L\'espèce reçoit de l\'énergie du milieu extérieur par transfert thermique, Q &gt; 0 : fusion, vaporisation, sublimation. Elle passe à un état moins ordonné.</li>' +
    '<li><strong>Exothermique.</strong> L\'espèce cède de l\'énergie au milieu extérieur, Q &lt; 0 : solidification, liquéfaction, condensation.</li>' +
    '<li><strong>Le palier.</strong> Lorsqu\'un corps pur change d\'état, sa température ne varie pas tant que la transformation n\'est pas terminée.</li>' +
    '<li><strong>Q = m × L.</strong> Q : énergie transférée, en joules (J) ; m : masse de l\'espèce, en kilogrammes (kg) ; L : énergie massique de changement d\'état (ou chaleur latente), en J·kg<sup>−1</sup>. ' +
    'Si L est en kJ·kg<sup>−1</sup>, Q est en kJ.</li>' +
    '<li><strong>Le signe de L.</strong> L<sub>fusion</sub> &gt; 0 et L<sub>solidification</sub> = −L<sub>fusion</sub> ; L<sub>vaporisation</sub> &gt; 0 et L<sub>liquéfaction</sub> = −L<sub>vaporisation</sub> ; ' +
    'L<sub>sublimation</sub> &gt; 0 et L<sub>condensation</sub> = −L<sub>sublimation</sub>.</li>' +
    '<li><strong>Exemple du cours.</strong> Vaporiser 20 g d\'eau, avec L<sub>vaporisation</sub> = 2258 kJ·kg<sup>−1</sup> : m = 0,020 kg, Q = 0,020 × 2258 = 45,16 kJ, soit environ 45 kJ.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'La transformation physique',
    figures: [{
      legende: 'En rouge : endothermique (Q > 0). En bleu : exothermique (Q < 0).',
      boundingbox: [70, 420, 570, 222],
      keepaspectratio: false,
      largeur: 66, hauteur: 30,
      dessine: function (board) {
        var P = { s: [160, 262], l: [480, 262], g: [320, 390] }, N = { s: 'SOLIDE (s)', l: 'LIQUIDE (l)', g: 'GAZ (g)' };
        var F = [['s', 'l', 'fusion'], ['l', 's', 'solidification'], ['l', 'g', 'vaporisation'], ['g', 'l', 'liquéfaction'], ['s', 'g', 'sublimation'], ['g', 's', 'condensation']];
        var R = { s: 0, l: 1, g: 2 };
        F.forEach(function (f) {
          var A = P[f[0]], B = P[f[1]], dx = B[0] - A[0], dy = B[1] - A[1], d = Math.sqrt(dx * dx + dy * dy), ux = dx / d, uy = dy / d, nx = -uy, ny = ux, plat = Math.abs(uy) < 0.01, c = plat ? 66 : 30;
          var endo = R[f[1]] > R[f[0]], coul = endo ? '#dc2626' : '#2563eb';
          board.create('segment', [[A[0] + c * ux + 7 * nx, A[1] + c * uy + 7 * ny], [B[0] - c * ux + 7 * nx, B[1] - c * uy + 7 * ny]], { strokeColor: coul, strokeWidth: 1.4, lastArrow: { type: 2, size: 4 }, fixed: true, highlight: false });
          var t = 0.42, x = A[0] + t * dx + 22 * nx, y = A[1] + t * dy + (plat ? 20 : 18) * ny;
          board.create('text', [plat ? 320 : x, y, f[2]], { anchorX: plat ? 'middle' : nx < 0 ? 'right' : 'left', anchorY: 'middle', fontSize: 8, color: coul, fixed: true, highlight: false });
        });
        Object.keys(P).forEach(function (k) {
          board.create('text', [P[k][0], P[k][1], N[k]], { anchorX: 'middle', anchorY: 'middle', fontSize: 8.5, color: '#1e293b', cssStyle: 'font-weight:800', fixed: true, highlight: false });
        });
      }
    }],
    points: [
      '<b>Équation</b> : la formule de l\'espèce, suivie de son état — H<sub>2</sub>O(l) → H<sub>2</sub>O(g). Fusion ≠ dissolution.',
      '<b>Endothermique</b> : l\'espèce reçoit de l\'énergie, Q &gt; 0. <b>Exothermique</b> : elle en cède, Q &lt; 0.',
      'Pendant le changement d\'état d\'un corps pur, la température reste constante.',
      '<b>Q = m × L</b> — Q en J, m en kg, L (énergie massique de changement d\'état) en J·kg<sup>−1</sup>.',
      'L<sub>solidification</sub> = −L<sub>fusion</sub> · L<sub>liquéfaction</sub> = −L<sub>vaporisation</sub> · L<sub>condensation</sub> = −L<sub>sublimation</sub>.'
    ],
    exemples: [
      'Vaporiser 20 g d\'eau, L<sub>vaporisation</sub> = 2258 kJ·kg<sup>−1</sup> : \\( Q = 0{,}020 \\times 2258 \\approx 45 \\) kJ.',
      'Solidifier 250 g d\'eau, L<sub>solidification</sub> = −334 kJ·kg<sup>−1</sup> : \\( Q = 0{,}250 \\times (-334) = -83{,}5 \\) kJ.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    // du plus ordonné au moins ordonné
    var ETATS = { s: { rang: 0, nom: 'solide', maj: 'SOLIDE' }, l: { rang: 1, nom: 'liquide', maj: 'LIQUIDE' }, g: { rang: 2, nom: 'gazeux', maj: 'GAZ' } };
    var CHANGEMENTS = [['fusion', 's', 'l'], ['vaporisation', 'l', 'g'], ['sublimation', 's', 'g'], ['solidification', 'l', 's'], ['liquéfaction', 'g', 'l'], ['condensation', 'g', 's']].map(function (x) {
      return { nom: x[0], de: x[1], vers: x[2], endo: ETATS[x[2]].rang > ETATS[x[1]].rang };
    });
    function chg(nom) { return CHANGEMENTS.filter(function (c) { return c.nom === nom; })[0]; }
    function inverse(c) { return CHANGEMENTS.filter(function (x) { return x.de === c.vers && x.vers === c.de; })[0]; }
    var ESPECES = [
      { cle: 'eau', nom: 'l\'eau', de: 'de l\'eau', f: 'H<sub>2</sub>O', chip: 'eau H₂O' },
      { cle: 'ethanol', nom: 'l\'éthanol', de: 'de l\'éthanol', f: 'C<sub>2</sub>H<sub>6</sub>O', chip: 'éthanol C₂H₆O' },
      { cle: 'fer', nom: 'le fer', de: 'du fer', f: 'Fe', chip: 'fer Fe' },
      { cle: 'co2', nom: 'le dioxyde de carbone', de: 'du dioxyde de carbone', f: 'CO<sub>2</sub>', chip: 'dioxyde de carbone CO₂' },
      { cle: 'i2', nom: 'le diiode', de: 'du diiode', f: 'I<sub>2</sub>', chip: 'diiode I₂' },
      { cle: 'al', nom: 'l\'aluminium', de: 'de l\'aluminium', f: 'Al', chip: 'aluminium Al' }
    ];
    function esp(cle) { return ESPECES.filter(function (e) { return e.cle === cle; })[0]; }
    function equation(c, e) { return e.f + '(' + c.de + ') → ' + e.f + '(' + c.vers + ')'; }
    // les calculs : masse en grammes, |L| en kJ/kg du changement endothermique (le signe de L est CALCULÉ)
    var CALCULS = [
      { chip: 'Vaporiser 20 g d\'eau', chg: 'vaporisation', esp: 'eau', mg: 20, L: 2258 },
      { chip: 'Fondre 500 g de glace', chg: 'fusion', esp: 'eau', mg: 500, L: 334 },
      { chip: 'Solidifier 250 g d\'eau', chg: 'solidification', esp: 'eau', mg: 250, L: 334 },
      { chip: 'Liquéfier 100 g de vapeur d\'eau', chg: 'liquéfaction', esp: 'eau', mg: 100, L: 2258 },
      { chip: 'Fondre 2 kg d\'aluminium', chg: 'fusion', esp: 'al', mg: 2000, L: 397, enKg: true }
    ];
    var VOLETS = [{ cle: 'equation', nom: '1 · Écrire l\'équation' }, { cle: 'energie', nom: '2 · Endothermique ou exothermique' }, { cle: 'calcul', nom: '3 · Calculer Q = m × L' }];
    var DUREE = { triangle: 1000, etats: 900, equation: 1000, dissolution: 1200, schema: 900, fleche: 1100, signe: 1000, palier: 1000, famille: 1100, donnees: 1000, convertir: 1000, formule: 900, calcul: 1100, bilan: 900 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_X = '#7c3aed', C_ENDO = '#dc2626', C_EXO = '#2563eb', C_PALE = '#cbd5e1';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
    function nb(x) { var v = Math.round(Math.abs(x) * 1000) / 1000; return (x < 0 ? '−' : '') + String(v).replace('.', ','); }
    function kg(mg) { return (mg >= 1000 ? (mg / 1000).toFixed(1) : (mg / 1000).toFixed(3)).replace('.', ','); }
    var UL = 'kJ·kg<sup>−1</sup>';
    function Lde(nom) { return 'L<sub>' + nom + '</sub>'; }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'equation', phase = 'repos', frac = 0, sitChg = CHANGEMENTS[0], sitEsp = ESPECES[0], sitCalc = CALCULS[0];
    // le changement et l'espèce à l'écran : ceux du calcul dans le volet 3
    function C() { return volet === 'calcul' ? chg(sitCalc.chg) : sitChg; }
    function E() { return volet === 'calcul' ? esp(sitCalc.esp) : sitEsp; }
    // le calcul, en entiers : L en kJ/kg avec son signe, Q en joules = m (g) × L (kJ/kg)
    function calc() {
      var c = chg(sitCalc.chg), L = c.endo ? sitCalc.L : -sitCalc.L;
      return { c: c, L: L, QJ: sitCalc.mg * L, Q: sitCalc.mg * L / 1000, ref: c.endo ? c : inverse(c) };
    }
    function seq() {
      if (volet === 'equation') return ['repos', 'triangle', 'etats', 'equation', 'dissolution', 'bilan'];
      if (volet === 'energie') return ['repos', 'schema', 'fleche', 'signe', 'palier', 'famille', 'bilan'];
      return ['repos', 'donnees', 'convertir', 'formule', 'calcul', 'signe', 'bilan'];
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
    function texte(x, y, contenu, couleur, taille, opts) {
      var o = { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 13, color: couleur || C_INK,
                cssStyle: 'font-weight:700;white-space:nowrap', fixed: true, highlight: false, layer: 9, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('text', [x, y, contenu], o);
    }
    function courbe(xs, ys, attrs) {
      var o = { strokeColor: C_INK, strokeWidth: 2, fixed: true, highlight: false, layer: 4, visible: false };
      for (var k in attrs) o[k] = attrs[k];
      return board.create('curve', [xs, ys], o);
    }
    function rect(x0, x1, y0, y1) { return [[x0, x1, x1, x0, x0], [y0, y0, y1, y1, y0]]; }
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' };

    // --- Volet 1 : le triangle des changements d'état (rappel) ---------------------------
    var POS = { s: [160, 262], l: [480, 262], g: [320, 390] };
    var NOEUDS = Object.keys(POS).map(function (k) {
      var t = texte(POS[k][0], POS[k][1], ETATS[k].maj + ' (' + k + ')', C_INK, 14, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 9px;border-radius:8px' });
      t.mvRole = 'noeud'; t.mvEtat = k;
      return t;
    });
    var FLECHES = CHANGEMENTS.map(function (c) {
      var A = POS[c.de], B = POS[c.vers], dx = B[0] - A[0], dy = B[1] - A[1], d = Math.sqrt(dx * dx + dy * dy), ux = dx / d, uy = dy / d, nx = -uy, ny = ux, plat = Math.abs(uy) < 0.01, court = plat ? 62 : 30;
      var s = board.create('segment', [[A[0] + court * ux + 6 * nx, A[1] + court * uy + 6 * ny], [B[0] - court * ux + 6 * nx, B[1] - court * uy + 6 * ny]],
        { strokeColor: C_PALE, strokeWidth: 2.5, lastArrow: { type: 2, size: 5 }, fixed: true, highlight: false, layer: 5, visible: false });
      var t = plat ? texte(320, A[1] + 20 * ny, c.nom, C_GR, 12.5)
                   : texte(A[0] + 0.42 * dx + 18 * nx, A[1] + 0.42 * dy + 16 * ny, c.nom, C_GR, 12.5, { anchorX: nx < 0 ? 'right' : 'left' });
      s.mvRole = 'fleche-chg'; t.mvRole = 'nom-chg'; s.mvNom = t.mvNom = c.nom; s.mvDe = c.de; s.mvVers = c.vers;
      return { c: c, s: s, t: t };
    });
    var labEtats = texte(320, 204, function () { var c = C(); return 'état ' + ETATS[c.de].nom + ' (' + c.de + ')   →   état ' + ETATS[c.vers].nom + ' (' + c.vers + ')'; }, C_X, 14);
    var labEq = texte(320, 166, function () { return equation(C(), E()); }, C_INK, 19, ENCADRE);
    var labDiss1 = texte(320, 124, 'Fusion ≠ dissolution.   NaCl(s) → NaCl(l) : le sel fond, c\'est une fusion.', C_INK, 13);
    var labDiss2 = texte(320, 100, 'NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq) : le sel se disperse dans l\'eau, c\'est une dissolution.', C_GR, 13);
    labEtats.mvRole = 'etats'; labEq.mvRole = 'equation'; labDiss1.mvRole = 'diss1'; labDiss2.mvRole = 'diss2';

    // --- Volets 2 et 3 : l'espèce, le milieu extérieur, la flèche d'énergie --------------
    var EXT = rect(110, 530, 252, 404), BOITE = rect(280, 470, 294, 362), Y_FL = 328, X_EXT = 150, X_ESP = 270;
    var ext = courbe(EXT[0], EXT[1], { strokeColor: C_GR, strokeWidth: 1.5, dash: 2, fillColor: '#f8fafc', fillOpacity: 1, layer: 2 });
    var labExt = texte(124, 388, 'milieu extérieur', C_GR, 12.5, { anchorX: 'left', cssStyle: 'font-weight:400;white-space:nowrap' });
    var boite = courbe(BOITE[0], BOITE[1], { strokeColor: C_X, strokeWidth: 2, fillColor: '#ede9fe', fillOpacity: 1, layer: 3 });
    var labEsp = texte(375, 376, 'l\'espèce', C_X, 12.5, FIN);
    var labBoite = texte(375, 328, function () { return equation(C(), E()); }, C_INK, 15, GRAS);
    ext.mvRole = 'ext'; boite.mvRole = 'esp-boite'; labBoite.mvRole = 'esp-eq'; labExt.mvRole = 'ext-nom';
    // la flèche part de celui qui donne : elle grandit avec l'étape
    function avFl() { return volet === 'energie' ? av('fleche') : av('signe'); }
    var qA = board.create('point', [function () { return C().endo ? X_EXT : X_ESP; }, Y_FL], { visible: false, name: '', fixed: true });
    var qB = board.create('point', [function () { var p = Math.max(0.05, avFl()); return C().endo ? X_EXT + p * (X_ESP - X_EXT) : X_ESP - p * (X_ESP - X_EXT); }, Y_FL], { visible: false, name: '', fixed: true });
    var flQ = board.create('segment', [qA, qB], { strokeColor: C_ENDO, strokeWidth: 5, lastArrow: { type: 2, size: 4 }, fixed: true, highlight: false, layer: 6, visible: false });
    flQ.mvRole = 'fleche-q';
    var labFl = texte((X_EXT + X_ESP) / 2, Y_FL + 22, 'énergie', C_ENDO, 12.5);
    var labQ = texte((X_EXT + X_ESP) / 2, Y_FL - 22, function () {
      if (volet === 'calcul') return 'Q = ' + nb(calc().Q) + ' kJ';
      return C().endo ? 'Q &gt; 0' : 'Q &lt; 0';
    }, C_ENDO, 14, GRAS);
    labFl.mvRole = 'fleche-nom'; labQ.mvRole = 'q-signe';
    function phraseSigne() {
      var c = C();
      return maj(E().nom) + (c.endo ? ' reçoit de l\'énergie : Q &gt; 0, la ' + c.nom + ' est endothermique.' : ' cède de l\'énergie : Q &lt; 0, la ' + c.nom + ' est exothermique.');
    }
    var labSigne = texte(320, 220, phraseSigne, C_ENDO, 14);
    var labPalier = texte(320, 188, function () {
      return C().endo ? 'Cette énergie sert à changer d\'état : la température reste constante.' : 'Tant que le changement d\'état dure, la température reste constante.';
    }, C_INK, 13.5);
    function famille(endo) { return CHANGEMENTS.filter(function (c) { return c.endo === endo; }).map(function (c) { return c.nom; }).join(', '); }
    var labEndo = texte(320, 146, 'Endothermiques (Q &gt; 0) : ' + famille(true), C_ENDO, 13.5);
    var labExo = texte(320, 122, 'Exothermiques (Q &lt; 0) : ' + famille(false), C_EXO, 13.5);
    labSigne.mvRole = 'signe'; labPalier.mvRole = 'palier'; labEndo.mvRole = 'fam-endo'; labExo.mvRole = 'fam-exo';

    // --- Volet 3 : les lignes du calcul ---------------------------------------------------
    function masse() { return sitCalc.enKg ? kg(sitCalc.mg) + ' kg' : sitCalc.mg + ' g'; }
    var labDonnees = texte(320, 226, function () {
      var k = calc();
      return 'm = ' + masse() + '   ·   ' + (k.c.endo ? Lde(k.c.nom) + ' = ' + k.L + ' ' + UL : Lde(k.c.nom) + ' = −' + Lde(k.ref.nom) + ' = ' + nb(k.L) + ' ' + UL);
    }, C_INK, 14);
    var labConv = texte(320, 196, function () { return sitCalc.enKg ? 'm = ' + masse() + ' : la masse est déjà en kilogrammes.' : 'm = ' + masse() + ' = ' + kg(sitCalc.mg) + ' kg'; }, C_X, 14);
    var labFormule = texte(320, 166, function () { return 'Q = m × ' + Lde(calc().c.nom); }, C_INK, 15);
    var labCalcul = texte(320, 134, function () { var k = calc(); return 'Q = ' + kg(sitCalc.mg) + ' × ' + (k.L < 0 ? '(' + nb(k.L) + ')' : k.L) + ' = ' + nb(k.Q) + ' kJ'; }, C_INK, 17, ENCADRE);
    var labSigne3 = texte(320, 100, function () {
      var k = calc(), e = E();
      return (k.Q > 0 ? 'Q &gt; 0 : ' + e.nom + ' reçoit ' + nb(Math.abs(k.Q)) + ' kJ du milieu extérieur.' : 'Q &lt; 0 : ' + e.nom + ' cède ' + nb(Math.abs(k.Q)) + ' kJ au milieu extérieur.');
    }, C_ENDO, 14);
    labDonnees.mvRole = 'donnees'; labConv.mvRole = 'convertir'; labFormule.mvRole = 'formule'; labCalcul.mvRole = 'calcul'; labSigne3.mvRole = 'signe3';

    function titreDe() {
      if (volet === 'equation') return 'Quelle équation pour la ' + sitChg.nom + ' ' + sitEsp.de + ' ?';
      if (volet === 'energie') return 'La ' + sitChg.nom + ' ' + sitEsp.de + ' : qui donne de l\'énergie ?';
      return sitCalc.chip + ' : quelle énergie ?';
    }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'equation') {
        if (depuis('bilan')) return 'Une équation de changement d\'état se lit à l\'échelle macroscopique.';
        if (depuis('dissolution')) return 'À ne pas confondre : dans une dissolution, l\'espèce ne change pas d\'état.';
        if (depuis('equation')) return 'La même formule des deux côtés de la flèche.';
        if (depuis('etats')) return 'On note l\'état par une lettre : (s), (l) ou (g).';
        if (depuis('triangle')) return 'On repère le changement d\'état sur le triangle.';
        return 'Les six changements d\'état (rappel de 5ème).';
      }
      if (volet === 'energie') {
        if (depuis('bilan')) return 'Le sens du transfert dépend du sens du changement d\'état.';
        if (depuis('famille')) return 'Trois changements d\'état dans chaque famille.';
        if (depuis('palier')) return 'C\'est le palier de la courbe de température.';
        if (depuis('signe')) return 'Le signe de Q se lit du point de vue de l\'espèce.';
        if (depuis('fleche')) return 'Un transfert thermique a lieu entre l\'espèce et le milieu extérieur.';
        return 'L\'espèce qui change d\'état échange de l\'énergie avec le milieu extérieur.';
      }
      if (depuis('bilan')) return 'Le signe de Q dit le sens du transfert.';
      if (depuis('signe')) return 'On interprète le signe du résultat.';
      if (depuis('calcul')) return 'Avec L en ' + UL + ' et m en kg, Q est en kJ.';
      if (depuis('formule')) return 'L est l\'énergie échangée par un kilogramme de l\'espèce.';
      if (depuis('convertir')) return 'La masse doit être en kilogrammes.';
      if (depuis('donnees')) return 'On relève la masse et l\'énergie massique de changement d\'état.';
      return 'Trois étapes : convertir la masse, choisir L, calculer.';
    }
    var labLegende = texte(320, 430, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      var c = C();
      if (volet === 'equation') return 'L\'espèce reste la même : seule la lettre de l\'état change.';
      if (volet === 'energie') return 'Vers un état ' + (c.endo ? 'moins' : 'plus') + ' ordonné : l\'espèce ' + (c.endo ? 'reçoit' : 'cède') + ' de l\'énergie.';
      return 'Q = ' + nb(calc().Q) + ' kJ : transformation ' + (c.endo ? 'endothermique' : 'exothermique') + '.';
    }
    var labLigne1 = texte(320, 62, ligne1, C_INK, 14, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'equation', V2 = volet === 'energie', V3 = volet === 'calcul', c = C(), coul = c.endo ? C_ENDO : C_EXO;
      // volet 1
      NOEUDS.forEach(function (t) { show(t, V1); });
      FLECHES.forEach(function (f) {
        var choisi = V1 && depuis('triangle') && f.c === c;
        show(f.s, V1); show(f.t, V1);
        attr(f.s, 'strokeColor', choisi ? C_X : C_PALE); attr(f.s, 'strokeWidth', choisi ? 4.5 : 2.5);
        attr(f.t, 'color', choisi ? C_X : C_GR);
      });
      show(labEtats, V1 && depuis('etats')); show(labEq, V1 && depuis('equation'));
      show(labDiss1, V1 && depuis('dissolution')); show(labDiss2, V1 && depuis('dissolution'));
      // volets 2 et 3 : le schéma
      var schema = (V2 && depuis('schema')) || (V3 && depuis('donnees')), fl = (V2 && depuis('fleche')) || (V3 && depuis('signe'));
      [ext, labExt, boite, labEsp, labBoite].forEach(function (o) { show(o, schema); });
      show(flQ, fl); show(labFl, fl); show(labQ, (V2 && depuis('signe')) || (V3 && depuis('signe')));
      [flQ].forEach(function (o) { attr(o, 'strokeColor', coul); });
      [labFl, labQ, labSigne, labSigne3].forEach(function (o) { attr(o, 'color', coul); });
      show(labSigne, V2 && depuis('signe')); show(labPalier, V2 && depuis('palier'));
      show(labEndo, V2 && depuis('famille')); show(labExo, V2 && depuis('famille'));
      // volet 3
      show(labDonnees, V3 && depuis('donnees')); show(labConv, V3 && depuis('convertir')); show(labFormule, V3 && depuis('formule'));
      show(labCalcul, V3 && depuis('calcul')); show(labSigne3, V3 && depuis('signe'));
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
      var h, c = C(), e = E();
      if (volet === 'equation') {
        h = '<div class="props-label">La méthode</div>' +
            '<p style="margin:.2rem 0 .5rem">Écrire la formule de l\'espèce de chaque côté de la flèche, suivie de son état : ' + b('(s)') + ' solide, ' + b('(l)') + ' liquide, ' + b('(g)') + ' gazeux.</p>' +
            '<div class="props-label">L\'équation</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('equation') ? maj(c.nom) + ' ' + e.de + ' : ' + b(col(C_X, equation(c, e))) + '.' : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'energie') {
        h = '<div class="props-label">Le transfert thermique</div>' +
            '<p style="margin:.2rem 0 .5rem">Q se compte du point de vue de l\'espèce : ' + b(col(C_ENDO, 'Q &gt; 0')) + ' si elle reçoit de l\'énergie, ' + b(col(C_EXO, 'Q &lt; 0')) + ' si elle en cède.</p>' +
            '<div class="props-label">Le verdict</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('signe') ? 'La ' + c.nom + ' est ' + b(col(c.endo ? C_ENDO : C_EXO, c.endo ? 'endothermique' : 'exothermique')) + '.' : 'Lance l\'animation.') + '</p>';
      } else {
        var k = calc();
        h = '<div class="props-label">La formule</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b('Q = m × L') + ' — Q en J, m en kg, L en J·kg<sup>−1</sup>. Avec L en kJ·kg<sup>−1</sup>, Q est en kJ.</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('calcul') ? b(col(C_X, 'Q = ' + nb(k.Q) + ' kJ')) + ', soit ' + nb(k.QJ) + ' J.' : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, chgs: {}, esps: {}, calcs: {} }, rowChgs, rowEsps, rowCalcs;
    var ESP_CHIPS = ESPECES.filter(function (e) { return e.cle !== 'al'; });
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset tph-volet' + (v.cle === volet ? ' active' : ''); });
      CHANGEMENTS.forEach(function (c) { chips.chgs[c.nom].className = 'ineq-preset tph-chg' + (c === sitChg ? ' active' : ''); });
      ESP_CHIPS.forEach(function (e) { chips.esps[e.cle].className = 'ineq-preset tph-espece' + (e === sitEsp ? ' active' : ''); });
      CALCULS.forEach(function (k, i) { chips.calcs[i].className = 'ineq-preset tph-calcul' + (k === sitCalc ? ' active' : ''); });
      rowChgs.style.display = rowEsps.style.display = volet === 'calcul' ? 'none' : '';
      rowCalcs.style.display = volet === 'calcul' ? '' : 'none';
    }
    function lancer() {
      anim.cancel(); marquer();
      var steps = seq().slice(1).map(function (ph) {
        return { dur: DUREE[ph] || 800, step: function (p) { pose(ph, p); refresh(); }, after: function () { pose(ph, 1); refresh(); } };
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
    var rowVolets = rangee('tph-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rowChgs = rangee('tph-chgs', 'Le changement d\'état :');
    CHANGEMENTS.forEach(function (c) { pastille(rowChgs, chips.chgs, c.nom, c.nom, function () { sitChg = c; lancer(); }); });
    rowEsps = rangee('tph-especes', 'L\'espèce :');
    ESP_CHIPS.forEach(function (e) { pastille(rowEsps, chips.esps, e.cle, e.chip, function () { sitEsp = e; lancer(); }); });
    rowCalcs = rangee('tph-calculs');
    CALCULS.forEach(function (k, i) { pastille(rowCalcs, chips.calcs, i, k.chip, function () { sitCalc = k; lancer(); }); });
    [rowVolets, rowChgs, rowEsps, rowCalcs].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
