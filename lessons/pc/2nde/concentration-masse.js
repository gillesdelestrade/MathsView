/*
 * Concentration en masse et dissolution (2nde, physique-chimie).
 *
 * Une solution, c'est un soluté dissous dans un solvant. Combien de soluté
 * par litre de solution ? C'est la concentration en masse t = m ÷ V_sol, en
 * g/L. Trois volets, trois choses à retenir :
 *
 *  1. LA SOLUTION. Un bécher d'eau, un soluté solide qu'on y verse : il se
 *     dissout. Vu de très près, soit des molécules entières dispersées dans
 *     l'eau (glucose : solution moléculaire), soit des ions séparés (sel,
 *     sulfate de cuivre : solution ionique). L'équation de dissolution
 *     l'écrit : (s) → (aq). Et si l'on en ajoute trop, le surplus reste au
 *     fond : la solution est saturée, sa concentration est la solubilité.
 *
 *  2. LA CONCENTRATION EN MASSE. D'abord quatre fioles jaugées qui
 *     contiennent la même masse de sulfate de cuivre : plus le volume est
 *     grand, plus la teinte est pâle, plus t est petit. Puis le triangle
 *     (m en haut, t et V en bas) et six situations : on repère les données,
 *     on CONVERTIT le volume en litres, on cache ce qu'on cherche, on
 *     calcule. La dernière met côte à côte t (masse du soluté ÷ volume de la
 *     solution) et ρ (masse de toute la solution ÷ son volume).
 *
 *  3. PRÉPARER UNE SOLUTION PAR DISSOLUTION. On choisit une solution et une
 *     fiole jaugée : la masse à peser est m = t × V_sol. Puis le protocole,
 *     en cinq gestes : peser, verser avec l'entonnoir, eau distillée aux deux
 *     tiers, agiter, compléter jusqu'au trait de jauge (le bas du ménisque
 *     posé sur le trait).
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, le soluté, la situation, la solution à préparer, la
 * fiole, la phase et son avancement) que refresh() traduit en attributs AVANT
 * board.update(). Chaque étape pose un état absolu.
 */
MathsView.register({
  id: 'concentration-masse',
  title: 'Concentration en masse et dissolution',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Les solutions',
  exercices: ['pc-concentration-masse'],
  theme: 'Soluté, solvant, solution moléculaire ou ionique ; t = m ÷ V en g/L, avec le volume en litres ; préparer une solution dans une fiole jaugée',
  description:
    'Une <strong>solution</strong> est un mélange homogène : un <strong>soluté</strong> dissous dans un ' +
    '<strong>solvant</strong>. Sa <strong>concentration en masse</strong> \\(t\\) dit combien de grammes de soluté ' +
    'contient un litre de solution : \\(t = \\dfrac{m}{V_{\\text{sol}}}\\), en g/L.' +
    '<br>Trois volets. <strong>La solution</strong> : ce que devient le soluté, molécules ou ions, et la saturation. ' +
    '<strong>La concentration en masse</strong> : dans le triangle, cache ce que tu cherches — après avoir converti ' +
    'le volume en litres. <strong>Préparer une solution</strong> : la masse à peser, puis les cinq gestes du protocole.' +
    '<br>Choisis un volet et un exemple, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Soluté, solvant, solution.</strong> Le soluté (solide, liquide ou gaz) est l\'espèce dissoute, en ' +
    'petite quantité ; le solvant est l\'espèce majoritaire. Si le solvant est l\'eau, la solution est ' +
    '<strong>aqueuse</strong>.</li>' +
    '<li><strong>Solution moléculaire.</strong> Le soluté est dissous sous forme de molécules : l\'eau sucrée. ' +
    '\\(\\text{C}_6\\text{H}_{12}\\text{O}_6\\text{(s)} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{(aq)}\\).</li>' +
    '<li><strong>Solution ionique.</strong> Le soluté est dissous sous forme d\'ions : l\'eau salée. ' +
    '\\(\\text{NaCl(s)} \\rightarrow \\text{Na}^+\\text{(aq)} + \\text{Cl}^-\\text{(aq)}\\).</li>' +
    '<li><strong>La concentration en masse</strong> \\(t\\) est la masse de soluté dissous par litre de solution : ' +
    '\\(t = \\dfrac{m}{V_{\\text{sol}}}\\), avec \\(m\\) en g, \\(V_{\\text{sol}}\\) en L et \\(t\\) en g/L. ' +
    'Donc \\(m = t \\times V_{\\text{sol}}\\) et \\(V_{\\text{sol}} = \\dfrac{m}{t}\\).</li>' +
    '<li><strong>Convertir avant de calculer.</strong> Le volume est souvent donné en mL : 100 mL = 0,100 L. ' +
    '0,90 g de sel dans 100 mL : \\(t = 0{,}90 \\div 0{,}100 = 9{,}0\\) g/L.</li>' +
    '<li><strong>Saturation et solubilité.</strong> Un solvant ne dissout pas sans limite. Quand le soluté ne se ' +
    'dissout plus, la solution est <strong>saturée</strong> ; sa concentration en masse, la plus grande possible, ' +
    'est la <strong>solubilité</strong> (environ 360 g/L pour le sel dans l\'eau).</li>' +
    '<li><strong>Ne pas confondre</strong> \\(t\\) et \\(\\rho\\). \\(t = \\dfrac{m_{\\text{soluté}}}{V_{\\text{solution}}}\\) : ' +
    'la masse du soluté seul. \\(\\rho = \\dfrac{m_{\\text{solution}}}{V_{\\text{solution}}}\\) : la masse de toute la ' +
    'solution. Une eau salée à 35 g/L a une masse volumique de 1 025 g/L.</li>' +
    '<li><strong>Préparer par dissolution.</strong> On calcule \\(m = t \\times V_{\\text{sol}}\\), puis : ' +
    '① peser le soluté (balance, spatule, coupelle) ; ② le verser dans la <strong>fiole jaugée</strong> avec un ' +
    'entonnoir ; ③ ajouter de l\'eau distillée aux deux tiers ; ④ boucher et agiter ; ⑤ compléter jusqu\'au ' +
    '<strong>trait de jauge</strong> et agiter à nouveau.</li>' +
    '<li><strong>Le trait de jauge.</strong> C\'est le <em>bas</em> du ménisque qui doit se poser sur le trait, ' +
    'l\'œil à sa hauteur. La fiole jaugée garantit le volume de la <em>solution</em>, pas celui de l\'eau ajoutée.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Concentration en masse et dissolution',
    figures: [{
      legende: 'Le triangle : on cache ce qu\'on cherche. La fiole jaugée : le bas du ménisque sur le trait.',
      boundingbox: [0, 10, 16, 0],
      keepaspectratio: false,
      largeur: 62, hauteur: 39,
      dessine: function (board) {
        var g = '#1e293b';
        function s(p, q) { board.create('segment', [p, q], { strokeColor: g, strokeWidth: 1.6, fixed: true, highlight: false }); }
        function t(x, y, txt, col, fs, ancre) { board.create('text', [x, y, txt], { anchorX: ancre || 'middle', anchorY: 'middle', fontSize: fs || 13, color: col || g, cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false }); }
        // le triangle des formules
        s([0.3, 1.6], [7.5, 1.6]); s([0.3, 1.6], [3.9, 9.4]); s([7.5, 1.6], [3.9, 9.4]); s([2.1, 5.5], [5.7, 5.5]); s([3.9, 1.6], [3.9, 5.5]);
        t(3.9, 7, 'm', '#c2410c'); t(2.6, 3.2, 't', '#1d4ed8'); t(5.2, 3.2, 'V', '#15803d');
        t(3.9, 0.6, 'g   ·   g/L   ·   L', '#64748b', 8);
        // la fiole jaugée, remplie jusqu'au trait
        var cx = 10.6, y0 = 0.8, R = 2.3, w = 0.42, cy = y0 + 0.8 * R, yEp = cy + Math.sqrt(R * R - w * w), yTop = 9.6, yJ = 7.6;
        function demi(y) { return y >= yEp ? w : Math.sqrt(Math.max(0, R * R - (y - cy) * (y - cy))); }
        var gx = [], gy = [], dx = [], dy = [], k, y, N = 24;
        for (k = 0; k <= N; k++) { y = y0 + (yEp - y0) * k / N; gx.push(cx - demi(y)); gy.push(y); dx.push(cx + demi(y)); dy.push(y); }
        var lx = gx.slice().reverse().concat(dx), ly = gy.slice().reverse().concat(dy);
        board.create('curve', [[cx - w].concat(lx, [cx + w, cx - w]), [yJ].concat(ly, [yJ, yJ])],
          { strokeColor: '#7dd3fc', strokeWidth: 0, fillColor: '#7dd3fc', fillOpacity: 0.6, fixed: true, highlight: false });
        board.create('curve', [[cx - w].concat(lx, [cx + w]), [yTop].concat(ly, [yTop])], { strokeColor: g, strokeWidth: 1.6, fixed: true, highlight: false });
        board.create('segment', [[cx - 0.9, yJ], [cx + 0.9, yJ]], { strokeColor: '#dc2626', strokeWidth: 2, fixed: true, highlight: false });
        t(cx + 1.1, yJ, 'trait de jauge', '#dc2626', 8, 'left');
        t(cx, cy, 'V', '#15803d', 12);
      }
    }],
    points: [
      '<b>Solution</b> : un <b>soluté</b> dissous dans un <b>solvant</b> (l\'eau : solution aqueuse). Moléculaire (sucre) ou ionique (sel).',
      '<b>Concentration en masse</b> : \\( t = \\dfrac{m}{V} \\), \\( m = t \\times V \\), \\( V = \\dfrac{m}{t} \\) — m en g, V en <b>L</b>, t en g/L.',
      'Convertir d\'abord : 100 mL = 0,100 L. Solution <b>saturée</b> : t maximale = <b>solubilité</b>.',
      'Ne pas confondre : t = masse du <b>soluté</b> ÷ V ; ρ = masse de <b>toute la solution</b> ÷ V.',
      '<b>Dissolution</b> : peser · entonnoir, fiole jaugée · eau aux 2/3 · agiter · trait de jauge · agiter.'
    ],
    exemples: [
      '0,90 g de sel dans 100 mL : \\( t = 0{,}90 \\div 0{,}100 = 9{,}0 \\) g/L.',
      '250 mL à 20 g/L : \\( m = 20 \\times 0{,}250 = 5{,}0 \\) g à peser.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    // un soluté : ses noms, sa formule, la nature de sa solution, son équation de dissolution, sa
    // solubilité dans l'eau (g/L, ordre de grandeur à température ambiante), et ce qu'on voit de très près
    var SOLUTES = [
      { cle: 'glucose', nom: 'glucose', du: 'du glucose', de: 'de glucose', f: 'C₆H₁₂O₆', nature: 'moléculaire', eq: 'C₆H₁₂O₆(s) → C₆H₁₂O₆(aq)', sol: 900,
        grain: '#f1f5f9', bleu: false, entites: [['C₆H₁₂O₆', '#b45309', 25]], vue: 'des molécules de glucose, entières', pres: 'des molécules de glucose, entières, dispersées dans l\'eau' },
      { cle: 'sel', nom: 'chlorure de sodium', du: 'du sel', de: 'de sel', f: 'NaCl', nature: 'ionique', eq: 'NaCl(s) → Na⁺(aq) + Cl⁻(aq)', sol: 360,
        grain: '#f1f5f9', bleu: false, entites: [['Na⁺', '#7c3aed', 12], ['Cl⁻', '#15803d', 15]], vue: 'des ions Na⁺ et Cl⁻, séparés', pres: 'des ions Na⁺ et Cl⁻, séparés, dispersés dans l\'eau' },
      { cle: 'cuivre', nom: 'sulfate de cuivre', du: 'du sulfate de cuivre', de: 'de sulfate de cuivre', f: 'CuSO₄', nature: 'ionique', eq: 'CuSO₄(s) → Cu²⁺(aq) + SO₄²⁻(aq)', sol: 200,
        grain: '#38bdf8', bleu: true, entites: [['Cu²⁺', '#0369a1', 13], ['SO₄²⁻', '#b45309', 16]], vue: 'des ions Cu²⁺ et SO₄²⁻, séparés', pres: 'des ions Cu²⁺ et SO₄²⁻, séparés, dispersés dans l\'eau' }
    ];
    function solute(cle) { return SOLUTES.filter(function (s) { return s.cle === cle; })[0]; }
    // volet 2 : la même masse dans quatre fioles, puis six situations écrites comme on les lit
    var TEINTE = { mT: '5,0', fioles: [{ mL: 50, VT: '0,050', t: 100 }, { mL: 100, VT: '0,100', t: 50 }, { mL: 250, VT: '0,250', t: 20 }, { mL: 500, VT: '0,500', t: 10 }] };
    var SITUATIONS = [
      { cle: 'teinte', special: true, court: 'Même masse, 4 fioles', nom: '5,0 g de sulfate de cuivre dans quatre fioles' },
      { cle: 't-serum', cherche: 't', court: 'sérum physiologique', nom: '0,90 g de sel dans 100 mL de sérum physiologique', mT: '0,90', VmL: '100', VT: '0,100', tT: '9,0',
        bilan: 'C\'est la concentration du sérum physiologique : 9,0 g de sel par litre.' },
      { cle: 'm-sucre', cherche: 'm', court: 'eau sucrée', nom: '250 mL d\'eau sucrée à 20 g/L', mT: '5,0', VmL: '250', VT: '0,250', tT: '20',
        bilan: 'Les unités : des g/L multipliés par des L donnent des g.' },
      { cle: 'V-mer', cherche: 'V', court: 'eau de mer', nom: '7,0 g de sel dans de l\'eau de mer à 35 g/L', mT: '7,0', VmL: null, VT: '0,20', tT: '35',
        bilan: 'V = 0,20 L = 200 mL d\'eau de mer.' },
      { cle: 't-soda', cherche: 't', court: 'soda', nom: '54 g de sucre dans 0,50 L de soda', mT: '54', VmL: null, VT: '0,50', tT: '108',
        bilan: '108 g/L : dix-huit morceaux de sucre (6 g chacun) par litre.' },
      { cle: 'm-dosette', cherche: 'm', court: 'dosette de sérum', nom: 'Une dosette de 5,0 mL de sérum à 9,0 g/L', mT: '0,045', VmL: '5,0', VT: '0,0050', tT: '9,0',
        bilan: 'm = 0,045 g = 45 mg de sel dans la dosette.' },
      { cle: 't-rho', cherche: 't', court: 't ou ρ ?', nom: '200 mL d\'eau salée : 7,0 g de sel, 205 g en tout', mT: '7,0', VmL: '200', VT: '0,200', tT: '35', seul: true,
        bilan: 'ρ = m(solution) ÷ V = 205 ÷ 0,200 = 1 025 g/L : toute la solution, pas le sel seul. Ce n\'est pas t.' }
    ];
    // volet 3 : la solution à préparer et la fiole jaugée
    var PREPS = [
      { cle: 'sel', sol: 'sel', t: 9, tT: '9,0', quoi: 'd\'eau salée' },
      { cle: 'glucose', sol: 'glucose', t: 20, tT: '20', quoi: 'd\'eau sucrée' },
      { cle: 'cuivre', sol: 'cuivre', t: 40, tT: '40', quoi: 'de sulfate de cuivre' }
    ];
    var FIOLES = [50, 100, 250];
    var VOLETS = [{ cle: 'solution', nom: '1 · La solution' }, { cle: 'concentration', nom: '2 · La concentration en masse' }, { cle: 'preparation', nom: '3 · Préparer une solution' }];
    var DUREE = { verse: 1000, dissout: 1500, equation: 800, sature: 1300, f1: 700, f2: 700, f3: 700, f4: 700, bilan: 900,
                  donnees: 800, conversion: 900, formule: 900, calcul: 1000, peser: 1300, verser: 1500, eau: 1400, agiter: 1300, jauge: 1600 };
    var GESTES = ['Peser le soluté', 'Le verser dans la fiole jaugée', 'Eau distillée aux deux tiers', 'Boucher et agiter', 'Compléter jusqu\'au trait de jauge, agiter'];

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_M = '#c2410c', C_T = '#1d4ed8', C_V = '#15803d', C_INK = '#1e293b', C_GRIS = '#64748b', C_JAUGE = '#dc2626';
    var C_EAU = '#bae6fd', C_BLEU = '#0ea5e9';
    function virgule(s) { return String(s).replace('.', ','); }
    function fix(v, dec) { return virgule(v.toFixed(dec)); }
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function hex2(v) { var h = Math.round(v).toString(16); return h.length < 2 ? '0' + h : h; }
    // le blanc mêlé de bleu : la teinte d'une solution de sulfate de cuivre, de plus en plus soutenue
    function teinte(p) { return '#' + hex2(255 + (3 - 255) * p) + hex2(255 + (105 - 255) * p) + hex2(255 + (161 - 255) * p); }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'solution', phase = 'repos', frac = 0;
    var sol = SOLUTES[0], situation = SITUATIONS[0], prep = PREPS[0], fioleMl = 100;
    function seq() {
      if (volet === 'solution') return ['repos', 'verse', 'dissout', 'equation', 'sature'];
      if (volet === 'concentration') return situation.special ? ['repos', 'f1', 'f2', 'f3', 'f4', 'bilan'] : ['repos', 'donnees', 'conversion', 'formule', 'calcul', 'bilan'];
      return ['repos', 'calcul', 'peser', 'verser', 'eau', 'agiter', 'jauge'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    // l'avancement d'une phase : 0 avant, 1 après, `frac` pendant
    function av(ph) { var i = idx(ph); return i <= 0 ? 0 : rang() > i ? 1 : phase === ph ? frac : 0; }
    function soluteCourant() { return volet === 'preparation' ? solute(prep.sol) : volet === 'concentration' ? solute('cuivre') : sol; }
    function masseAPeser() { return prep.t * fioleMl / 1000; }
    function litres() { return fix(fioleMl / 1000, 3); }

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
    function plein(xs, ys, couleur, opacite, layer) {
      return courbe(xs, ys, { strokeColor: couleur, strokeWidth: 0, strokeOpacity: 0, fillColor: couleur, fillOpacity: opacite, layer: layer || 2 });
    }
    function point(x, y, taille, couleur, layer) {
      return board.create('point', [x, y], { name: '', size: taille, fillColor: couleur, strokeColor: '#64748b', strokeWidth: 0.8, fixed: true,
        withLabel: false, showInfobox: false, highlight: false, layer: layer || 6, visible: false });
    }
    // un tirage toujours identique
    function hasard(graine) { var s = graine; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
    // la silhouette d'une fiole jaugée : fond plat, panse ronde, long col ; le trait de jauge est sur le col
    function fioleGeo(cx, y0, R) {
      var w = Math.max(5, R * 0.17), cy = y0 + 0.8 * R, yEp = cy + Math.sqrt(R * R - w * w), N = 24;
      function demi(y) { return y >= yEp ? w : Math.sqrt(Math.max(0, R * R - (y - cy) * (y - cy))); }
      function flancs(haut) {                                        // de haut en bas à gauche, puis de bas en haut à droite
        var xs = [], ys = [], k, y, bas = Math.min(haut, yEp);
        if (haut > yEp) { xs.push(cx - w); ys.push(haut); }
        for (k = N; k >= 0; k--) { y = y0 + (bas - y0) * k / N; xs.push(cx - demi(y)); ys.push(y); }
        for (k = 0; k <= N; k++) { y = y0 + (bas - y0) * k / N; xs.push(cx + demi(y)); ys.push(y); }
        if (haut > yEp) { xs.push(cx + w); ys.push(haut); }
        return [xs, ys];
      }
      return { cx: cx, y0: y0, R: R, w: w, yTop: y0 + 3.4 * R, yJ: y0 + 2.7 * R, y23: y0 + 1.3 * R,
               contour: function () { return flancs(y0 + 3.4 * R); },
               liquide: function (niveau) { var f = flancs(Math.max(niveau, y0 + 0.5)); f[0].push(f[0][0]); f[1].push(f[1][0]); return f; } };
    }

    // --- Volet 1 : le bécher, le soluté, le zoom --------------------------------
    var BECHER = courbe([70, 70, 250, 250], [345, 150, 150, 345], { strokeWidth: 2.4 });
    var EAU = plein([72, 248, 248, 72, 72], [152, 152, 290, 290, 152], C_EAU, 0.6);
    var EAU_BLEUE = plein([72, 248, 248, 72, 72], [152, 152, 290, 290, 152], C_BLEU, 0, 3);
    EAU_BLEUE.mvRole = 'eau-bleue';
    var NIVEAU = courbe([72, 248], [290, 290], { strokeColor: '#38bdf8', strokeWidth: 1.5 });
    var CHUTE = 385;
    var GRAINS = (function () {
      var alea = hasard(11), g = [];
      for (var k = 0; k < 14; k++) g.push([108 + alea() * 104, 157 + alea() * 16]);
      return g.map(function (c, k) {
        var p = point(c[0], function () {
          if (volet === 'solution' && (phase === 'verse' || (phase === 'sature' && k < 9))) return CHUTE + (c[1] - CHUTE) * frac;
          return c[1];
        }, 4, '#f1f5f9', 6);
        p.mvRole = 'grain';
        return p;
      });
    })();
    var labEau = texte(160, 362, 'le solvant : l\'eau', C_GRIS, 12);
    var labBecher = texte(160, 131, function () {
      if (depuis('sature')) return 'solution saturée + dépôt';
      if (fini('dissout')) return 'solution aqueuse ' + sol.de;
      if (depuis('verse')) return 'le soluté : ' + sol.nom + ' solide';
      return '';
    }, C_INK, 12);
    labBecher.mvRole = 'lab-becher';
    // le zoom : ce qu'on verrait de très près dans la solution
    var ZX = 472, ZY = 262, ZR = 100;
    var ZOOM = board.create('circle', [[ZX, ZY], ZR], { strokeColor: C_GRIS, strokeWidth: 2, fillColor: '#e0f2fe', fillOpacity: 0.7, fixed: true, highlight: false, layer: 3, visible: false });
    ZOOM.mvRole = 'zoom';
    var LOUPE = courbe([200, 395.4, NaN, 200, 395.4], [222, 326.3, NaN, 222, 197.7], { strokeColor: C_GRIS, strokeWidth: 1, dash: 2, layer: 3 });
    var MIRE = board.create('circle', [[200, 222], 7], { strokeColor: C_GRIS, strokeWidth: 1.5, fillColor: 'none', fixed: true, highlight: false, layer: 5, visible: false });
    var SLOTS_MOL = [[0, 0]], SLOTS_ION = [];
    (function () {
      var k;
      for (k = 0; k < 6; k++) SLOTS_MOL.push([64 * Math.cos(k * Math.PI / 3 + 0.5), 64 * Math.sin(k * Math.PI / 3 + 0.5)]);
      for (k = 0; k < 4; k++) SLOTS_ION.push([34 * Math.cos((45 + 90 * k) * Math.PI / 180), 34 * Math.sin((45 + 90 * k) * Math.PI / 180)]);
      for (k = 0; k < 8; k++) SLOTS_ION.push([74 * Math.cos((22.5 + 45 * k) * Math.PI / 180), 74 * Math.sin((22.5 + 45 * k) * Math.PI / 180)]);
    })();
    function slot(i) { return (sol.nature === 'moléculaire' ? SLOTS_MOL : SLOTS_ION)[i] || null; }
    function sorte(i) { return sol.entites[sol.nature === 'moléculaire' ? 0 : i % 2]; }
    var ENTITES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (i) {
      var p = point(function () { var s = slot(i); return ZX + (s ? s[0] : 0); }, function () { var s = slot(i); return ZY + (s ? s[1] : 0); }, 12, '#475569', 6);
      p.setAttribute({ strokeColor: '#fff', strokeWidth: 1.5 });
      p.mvRole = 'entite';
      var t = texte(function () { return p.X(); }, function () { return p.Y(); }, function () { return slot(i) ? sorte(i)[0] : ''; }, '#fff', 9, { cssStyle: 'font-weight:800;white-space:nowrap' });
      t.mvRole = 'entite-nom';
      return { p: p, t: t };
    });
    var labZoom = texte(ZX, ZY - ZR - 14, function () { return 'De très près : ' + sol.vue; }, C_GRIS, 12, { cssStyle: 'font-weight:400;white-space:nowrap' });

    // --- Volet 2 : les quatre fioles de même masse -------------------------------
    var QUATRE = [[80, 22], [195, 28], [335, 38], [505, 50]].map(function (c, i) {
      var g = fioleGeo(c[0], 190, c[1]), f = TEINTE.fioles[i], l = g.liquide(g.yJ), k = g.contour();
      var liquide = plein(l[0], l[1], teinte(0.12 + 0.8 * f.t / 100), 0.95, 3);
      liquide.mvRole = 'fiole-liquide'; liquide.mvT = f.t;
      var verre = courbe(k[0], k[1], { strokeWidth: 2 });
      var trait = courbe([c[0] - g.w - 4, c[0] + g.w + 4], [g.yJ, g.yJ], { strokeColor: C_JAUGE, strokeWidth: 2, layer: 5 });
      var lv = texte(c[0], 172, f.mL + ' mL', C_V, 13), lt = texte(c[0], 152, 't = ' + f.t + ' g/L', C_T, 13);
      var lm = texte(c[0], g.yTop + 13, TEINTE.mT + ' g', C_M, 12);
      lv.mvRole = 'fiole-v'; lt.mvRole = 'fiole-t';
      return { liquide: liquide, verre: verre, trait: trait, lv: lv, lt: lt, lm: lm };
    });

    // --- Volet 2 : le triangle et le calcul -----------------------------------------
    var TRI = courbe([55, 265, 160, 55, NaN, 107.5, 212.5, NaN, 160, 160], [150, 150, 330, 150, NaN, 240, 240, NaN, 150, 240], { strokeWidth: 2.5 });
    function lettre(x, y, l, c) {
      var t = texte(x, y, function () { return situation.cherche === l && !fini('formule') ? '?' : l; }, c, 26, { cssStyle: 'font-weight:800' });
      t.mvRole = 'lettre-' + l;
      return t;
    }
    var LETTRES = [lettre(160, 278, 'm', C_M), lettre(118, 188, 't', C_T), lettre(202, 188, 'V', C_V)];
    var labTri = texte(160, 128, 'm en g · t en g/L · V en L', C_GRIS, 11, { cssStyle: 'font-weight:400;white-space:nowrap' });
    function volumeDonne(s) { return s.VmL ? s.VmL + ' mL' : s.VT + ' L'; }
    function relDonnees() {
      var s = situation;
      return s.cherche === 't' ? 'm = ' + s.mT + ' g' + (s.seul ? ' (le sel seul)' : '') + '   ·   V = ' + volumeDonne(s)
           : s.cherche === 'm' ? 't = ' + s.tT + ' g/L   ·   V = ' + volumeDonne(s)
           : 'm = ' + s.mT + ' g   ·   t = ' + s.tT + ' g/L';
    }
    function relConversion() {
      var s = situation;
      return s.VmL ? 'V = ' + s.VmL + ' mL = ' + s.VT + ' L' : s.cherche === 'V' ? 'g et g/L : V sortira en litres' : 'V est déjà en litres';
    }
    function relFormule() { return { t: 't = m ÷ V', m: 'm = t × V', V: 'V = m ÷ t' }[situation.cherche] || ''; }
    function relCalcul() {
      var s = situation;
      return s.cherche === 't' ? 't = ' + s.mT + ' ÷ ' + s.VT + ' = ' + s.tT + ' g/L'
           : s.cherche === 'm' ? 'm = ' + s.tT + ' × ' + s.VT + ' = ' + s.mT + ' g'
           : 'V = ' + s.mT + ' ÷ ' + s.tT + ' = ' + s.VT + ' L';
    }
    var relD = texte(455, 330, relDonnees, C_INK, 13), relK = texte(455, 300, relConversion, C_V, 14);
    var relF = texte(455, 258, relFormule, C_INK, 22, { cssStyle: 'font-weight:800;white-space:nowrap' });
    var relC = texte(455, 208, relCalcul, C_INK, 16, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' });
    var relS = texte(320, 78, function () { return situation.bilan || ''; }, C_T, 13);
    relD.mvRole = 'rel-donnees'; relK.mvRole = 'rel-conversion'; relF.mvRole = 'rel-formule'; relC.mvRole = 'rel-calcul'; relS.mvRole = 'rel-suite';

    // --- Volet 3 : la balance, la fiole, la pissette, le ménisque ---------------------
    var G3 = fioleGeo(300, 150, 62), K3 = G3.contour();
    var BALANCE = courbe([30, 170, 170, 30, 30], [150, 150, 188, 188, 150], { fillColor: '#e2e8f0', fillOpacity: 1, layer: 3 });
    var PLATEAU = courbe([40, 160], [194, 194], { strokeWidth: 4 });
    var COUPELLE = courbe([74, 84, 116, 126], [212, 197, 197, 212], { strokeColor: C_GRIS, strokeWidth: 2 });
    var labBalance = texte(100, 169, function () {
      var m = masseAPeser();
      return fix(phase === 'peser' ? m * frac : depuis('verser') ? 0 : depuis('peser') ? m : 0, 2) + ' g';
    }, '#4ade80', 15, { cssStyle: 'font-weight:800;background:#0f172a;color:#4ade80;padding:1px 9px;border-radius:5px;white-space:nowrap' });
    labBalance.mvRole = 'balance';
    function niveau3() {
      if (!depuis('eau')) return G3.y0;
      if (phase === 'eau') return G3.y0 + (G3.y23 - G3.y0) * frac;
      if (phase === 'jauge') return G3.y23 + (G3.yJ - G3.y23) * frac;
      return G3.y23;
    }
    function liquide3(couleur, opacite, layer, role) {
      var c = plein([0], [0], couleur, opacite, layer);
      c.updateDataArray = function () { var l = G3.liquide(niveau3()); this.dataX = l[0]; this.dataY = l[1]; };
      c.mvRole = role;
      return c;
    }
    var LIQ3 = liquide3(C_EAU, 0.7, 2, 'niveau'), LIQ3_BLEU = liquide3(C_BLEU, 0, 3, 'niveau-bleu');
    var FIOLE3 = courbe(K3[0], K3[1], { strokeWidth: 2.4 });
    var JAUGE3 = courbe([G3.cx - G3.w - 6, G3.cx + G3.w + 6], [G3.yJ, G3.yJ], { strokeColor: C_JAUGE, strokeWidth: 2.4, layer: 5 });
    JAUGE3.mvRole = 'jauge';
    var labJauge = texte(G3.cx + G3.w + 12, G3.yJ, 'trait de jauge', C_JAUGE, 11, { anchorX: 'left' });
    var labFiole = texte(G3.cx, 136, function () { return 'fiole jaugée de ' + fioleMl + ' mL'; }, C_INK, 12);
    // les grains de soluté : sur la coupelle, puis dans l'entonnoir, puis au fond de la fiole
    var PREP_GRAINS = (function () {
      var alea = hasard(23), g = [];
      for (var k = 0; k < 8; k++) g.push({ c: [88 + alea() * 24, 200 + alea() * 7], f: [G3.cx - 24 + alea() * 48, G3.y0 + 4 + alea() * 9] });
      return g.map(function (d) {
        function pos(j) {
          if (volet !== 'preparation' || !depuis('verser')) return d.c[j];
          if (phase !== 'verser') return d.f[j];
          var haut = [G3.cx, 392];
          return frac < 0.5 ? d.c[j] + (haut[j] - d.c[j]) * frac * 2 : haut[j] + (d.f[j] - haut[j]) * (frac - 0.5) * 2;
        }
        var p = point(function () { return pos(0); }, function () { return pos(1); }, 3.2, '#f1f5f9', 7);
        p.mvRole = 'grain-prep';
        return p;
      });
    })();
    var ENTONNOIR = courbe([272, 328, 306, 306, 294, 294, 272], [402, 402, 372, 345, 345, 372, 402], { strokeColor: C_GRIS, fillColor: '#f8fafc', fillOpacity: 0.6, layer: 5 });
    ENTONNOIR.mvRole = 'entonnoir';
    var PISSETTE = courbe([400, 440, 440, 428, 412, 400, 400], [150, 150, 225, 245, 245, 225, 150], { strokeColor: C_GRIS, fillColor: '#e0f2fe', fillOpacity: 0.9, layer: 3 });
    PISSETTE.mvRole = 'pissette';
    var TUBE = courbe([420, 420, 308, 308], [245, 392, 392, 376], { strokeColor: C_GRIS, strokeWidth: 2.5 });
    var labPissette = texte(420, 136, 'eau distillée', C_GRIS, 11, { cssStyle: 'font-weight:400;white-space:nowrap' });
    var BOUCHON = courbe([287, 313, 310, 290, 287], [374, 374, 356, 356, 374], { strokeColor: C_INK, fillColor: '#475569', fillOpacity: 1, layer: 6 });
    BOUCHON.mvRole = 'bouchon';
    var labAgite = texte(392, 285, '↻ on agite', C_T, 13);
    // le zoom sur le trait de jauge : le ménisque monte et son bas vient se poser sur le trait
    var MX = 540, MY = 300, MR = 70;
    var MZOOM = board.create('circle', [[MX, MY], MR], { strokeColor: C_GRIS, strokeWidth: 2, fillColor: '#fff', fillOpacity: 1, fixed: true, highlight: false, layer: 2, visible: false });
    function basMenisque() { return MY - 34 * (1 - av('jauge')); }
    function menisque(couleur, opacite, layer, role) {
      var c = plein([0], [0], couleur, opacite, layer);
      c.updateDataArray = function () {
        var xs = [], ys = [], y = basMenisque(), k, u;
        for (k = 0; k <= 20; k++) { u = -1 + k / 10; xs.push(MX + 30 * u); ys.push(y + 11 * u * u); }
        this.dataX = xs.concat([MX + 30, MX - 30, MX - 30]); this.dataY = ys.concat([MY - 56, MY - 56, y + 11]);
      };
      c.mvRole = role;
      return c;
    }
    var MEN = menisque(C_EAU, 0.8, 3, 'menisque'), MEN_BLEU = menisque(C_BLEU, 0, 4, 'menisque-bleu');
    var MCOL = courbe([MX - 30, MX - 30, NaN, MX + 30, MX + 30], [MY - 56, MY + 56, NaN, MY - 56, MY + 56], { strokeWidth: 2.4, layer: 5 });
    var MTRAIT = courbe([MX - 38, MX + 38], [MY, MY], { strokeColor: C_JAUGE, strokeWidth: 3, layer: 6 });
    MTRAIT.mvRole = 'menisque-trait';
    var labMZoom = texte(MX, MY + MR + 13, 'zoom sur le trait de jauge', C_GRIS, 11, { cssStyle: 'font-weight:400;white-space:nowrap' });
    var labMenisque = texte(MX, MY - MR - 13, 'le bas du ménisque sur le trait', C_JAUGE, 12);
    labMenisque.mvRole = 'lab-menisque';

    // --- Les lignes de texte ------------------------------------------------------
    var titre = texte(320, 456, function () {
      if (volet === 'solution') return 'Dissoudre ' + sol.du + ' dans l\'eau';
      if (volet === 'concentration') return situation.nom;
      return 'Préparer ' + fioleMl + ' mL ' + prep.quoi + ' à ' + prep.tT + ' g/L';
    }, C_INK, 19, { cssStyle: 'font-weight:800;white-space:nowrap' });
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'solution') {
        if (depuis('sature')) return 'On en ajoute encore, encore… Le surplus reste au fond : la solution est saturée.';
        if (depuis('equation')) return 'L\'équation de dissolution : (s) pour solide, (aq) pour « en solution aqueuse ».';
        if (depuis('dissout')) return 'Le soluté se dissout : la solution est ' + sol.nature + '.';
        if (depuis('verse')) return 'On verse le soluté dans le solvant.';
        return 'Un soluté, un solvant : que devient le soluté quand il se dissout ?';
      }
      if (volet === 'concentration') {
        if (situation.special) {
          if (depuis('bilan')) return 'Même masse de soluté, volume plus grand : concentration plus faible, teinte plus pâle.';
          if (depuis('f1')) return 'La même masse de soluté, dissoute dans un volume de plus en plus grand.';
          return 'La même masse de soluté dans plus ou moins d\'eau : qu\'est-ce qui change ?';
        }
        if (depuis('bilan')) return situation.seul ? 'À ne pas confondre avec la masse volumique de la solution :' : 'On relit le résultat.';
        if (depuis('calcul')) return 'On remplace par les valeurs, avec les unités.';
        if (depuis('formule')) return 'Dans le triangle, on cache ce qu\'on cherche : il reste la formule.';
        if (depuis('conversion')) return situation.VmL ? 'Avant tout calcul, le volume en litres : on divise les millilitres par 1 000.' : 'Les unités vont déjà ensemble : rien à convertir.';
        if (depuis('donnees')) return 'On repère ce qu\'on connaît et ce qu\'on cherche.';
        return 'Masse de soluté, volume de solution, concentration en masse : deux connues, on trouve la troisième.';
      }
      if (depuis('jauge')) return '⑤ Compléter à l\'eau distillée jusqu\'au trait de jauge, boucher, agiter à nouveau.';
      if (depuis('agiter')) return '④ Boucher et agiter jusqu\'à dissolution complète : on homogénéise.';
      if (depuis('eau')) return '③ Ajouter de l\'eau distillée jusqu\'aux deux tiers de la fiole environ.';
      if (depuis('verser')) return '② Verser le soluté dans la fiole jaugée avec un entonnoir, puis rincer l\'entonnoir.';
      if (depuis('peser')) return '① Peser le soluté dans une coupelle, à la spatule, sur la balance tarée.';
      if (depuis('calcul')) return 'D\'abord la masse à peser : m = t × V, avec le volume de la fiole en litres.';
      return 'Quelle masse de soluté peser, et dans quel ordre faire les gestes ?';
    }
    var labLegende = texte(320, 428, legende, C_GRIS, 13, { cssStyle: 'font-weight:400;white-space:nowrap' });
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'solution') return sol.eq;
      if (volet === 'concentration') {
        var k = Math.min(3, Math.max(0, rang() - 1)), f = TEINTE.fioles[k];
        return TEINTE.mT + ' g dans ' + f.mL + ' mL = ' + f.VT + ' L :   t = ' + TEINTE.mT + ' ÷ ' + f.VT + ' = ' + f.t + ' g/L';
      }
      return 'm = t × V = ' + prep.tT + ' × ' + litres() + ' = ' + fix(masseAPeser(), 2) + ' g';
    }
    function ligne2() {
      if (volet === 'solution') return 'Solubilité ' + sol.du + ' dans l\'eau : environ ' + sol.sol + ' g/L. Au-delà, il ne se dissout plus.';
      if (volet === 'concentration') return 't = m ÷ V : diviser par un volume plus grand donne une concentration plus petite.';
      if (depuis('jauge')) return 'Verrerie : pissette d\'eau distillée, bouchon — le volume de la solution est celui de la fiole.';
      if (depuis('agiter')) return 'Verrerie : bouchon.';
      if (depuis('eau')) return 'Verrerie : pissette d\'eau distillée.';
      if (depuis('verser')) return 'Verrerie : entonnoir à solide, fiole jaugée de ' + fioleMl + ' mL.';
      if (depuis('peser')) return 'Verrerie : balance, spatule, coupelle de pesée.';
      return 'La fiole de ' + fioleMl + ' mL : V = ' + fioleMl + ' mL = ' + litres() + ' L.';
    }
    var labLigne1 = texte(320, 98, ligne1, C_INK, 15, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' });
    var labLigne2 = texte(320, 52, ligne2, C_GRIS, 13);
    labLigne1.mvRole = 'ligne1'; labLigne2.mvRole = 'ligne2';

    function refresh() {
      var V1 = volet === 'solution', V2 = volet === 'concentration', V3 = volet === 'preparation';
      var quatre = V2 && !!situation.special, calc = V2 && !situation.special, s = soluteCourant();
      // volet 1
      [BECHER, EAU, NIVEAU, labEau].forEach(function (o) { show(o, V1); });
      show(EAU_BLEUE, V1 && s.bleu && depuis('dissout')); attr(EAU_BLEUE, 'fillOpacity', 0.55 * av('dissout'));
      GRAINS.forEach(function (g, k) {
        show(g, V1 && (phase === 'verse' || (phase === 'dissout' && frac < 1) || (depuis('sature') && k < 9)));
        attr(g, 'size', phase === 'dissout' ? Math.max(0.5, 4 * (1 - frac)) : 4);
        attr(g, 'fillColor', s.grain);
      });
      show(labBecher, V1 && depuis('verse'));
      var voirZoom = V1 && depuis('dissout');
      show(ZOOM, voirZoom); show(LOUPE, voirZoom); show(MIRE, voirZoom); show(labZoom, V1 && fini('dissout'));
      ENTITES.forEach(function (e, i) {
        var la = voirZoom && !!slot(i), k = sorte(i);
        show(e.p, la); show(e.t, la && fini('dissout'));
        attr(e.p, 'size', Math.max(0.5, k[2] * av('dissout'))); attr(e.p, 'fillColor', k[1]); attr(e.t, 'fontSize', s.nature === 'moléculaire' ? 10 : 9);
      });
      // volet 2 : les quatre fioles
      QUATRE.forEach(function (f, i) {
        var la = quatre && depuis('f' + (i + 1));
        [f.liquide, f.verre, f.trait, f.lv, f.lt, f.lm].forEach(function (o) { show(o, la); });
      });
      // volet 2 : le triangle
      show(TRI, calc); show(labTri, calc);
      LETTRES.forEach(function (t) { show(t, calc); });
      show(relD, calc && depuis('donnees')); show(relK, calc && depuis('conversion'));
      show(relF, calc && depuis('formule')); show(relC, calc && depuis('calcul')); show(relS, calc && depuis('bilan'));
      // volet 3
      [BALANCE, PLATEAU, labBalance, FIOLE3, JAUGE3, labJauge, labFiole].forEach(function (o) { show(o, V3); });
      show(COUPELLE, V3 && depuis('peser') && !fini('verser'));
      var nGrains = phase === 'peser' ? Math.round(frac * PREP_GRAINS.length) : depuis('peser') ? PREP_GRAINS.length : 0;
      PREP_GRAINS.forEach(function (g, k) {
        show(g, V3 && k < nGrains && !fini('agiter'));
        attr(g, 'size', phase === 'agiter' ? Math.max(0.5, 3.2 * (1 - frac)) : 3.2);
        attr(g, 'fillColor', s.grain);
      });
      show(LIQ3, V3 && depuis('eau'));
      show(LIQ3_BLEU, V3 && s.bleu && depuis('agiter')); attr(LIQ3_BLEU, 'fillOpacity', 0.55 * av('agiter'));
      show(ENTONNOIR, V3 && phase === 'verser');
      var arrose = V3 && (phase === 'eau' || (phase === 'jauge' && frac < 1));
      show(PISSETTE, arrose); show(TUBE, arrose); show(labPissette, arrose);
      var bouche = V3 && (phase === 'agiter' || fini('jauge'));
      show(BOUCHON, bouche); show(labAgite, bouche);
      var voirMenisque = V3 && depuis('jauge');
      [MZOOM, MEN, MCOL, MTRAIT, labMZoom].forEach(function (o) { show(o, voirMenisque); });
      show(MEN_BLEU, voirMenisque && s.bleu); attr(MEN_BLEU, 'fillOpacity', 0.55);
      show(labMenisque, V3 && fini('jauge'));
      // les lignes
      show(labLigne1, (V1 && depuis('equation')) || (quatre && depuis('f1')) || (V3 && depuis('calcul')));
      show(labLigne2, (V1 && depuis('sature')) || (quatre && depuis('bilan')) || V3);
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
      var h = '';
      if (volet === 'solution') {
        h = '<div class="props-label">Le vocabulaire</div>' +
            '<p style="margin:.2rem 0 .5rem">Le ' + b('soluté') + ' : le ' + sol.nom + ', ce qu\'on dissout. Le ' + b('solvant') + ' : l\'eau, ce dans quoi on dissout. ' +
            'Le mélange homogène obtenu est une ' + b('solution aqueuse') + '.</p>' +
            '<div class="props-label">La nature de la solution</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (fini('dissout')
              ? 'Solution ' + b(sol.nature) + ' : de très près, ' + sol.pres + '.' + (fini('equation') ? ' Équation de dissolution : ' + b(col(C_T, sol.eq)) + '.' : '')
              : 'Molécules ou ions ? Lance l\'animation.') + '</p>' +
            '<div class="props-label">La saturation</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('sature')
              ? 'Au-delà d\'environ ' + b(sol.sol + ' g/L') + ', le ' + sol.nom + ' ne se dissout plus : la solution est ' + b('saturée') + '. Cette concentration maximale est la ' + b('solubilité') + '.'
              : 'Peut-on dissoudre autant de soluté qu\'on veut ?') + '</p>';
      } else if (volet === 'concentration' && situation.special) {
        var vues = TEINTE.fioles.filter(function (f, i) { return fini('f' + (i + 1)); });
        h = '<div class="props-label">La concentration en masse</div>' +
            '<p style="margin:.2rem 0 .5rem">La concentration en masse ' + b(col(C_T, 't')) + ' est la masse de soluté dissous par litre de solution : ' +
            b(col(C_T, 't') + ' = ' + col(C_M, 'm') + ' ÷ ' + col(C_V, 'V')) + ', en ' + b('g/L') + '.</p>' +
            '<div class="props-label">Même masse, quatre volumes</div>' +
            '<p style="margin:.2rem 0 0">' + (vues.length
              ? vues.map(function (f) { return TEINTE.mT + ' ÷ ' + f.VT + ' = ' + b(f.t + ' g/L'); }).join(' · ') +
                (fini('bilan') ? '<br>Plus le volume est grand, plus la solution est ' + b('diluée') + ' : sa teinte pâlit.' : '')
              : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'concentration') {
        h = '<div class="props-label">La relation</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b(col(C_T, 't') + ' = ' + col(C_M, 'm') + ' ÷ ' + col(C_V, 'V')) + ', donc ' + b('m = t × V') + ' et ' + b('V = m ÷ t') +
            ' — avec m en g, V en ' + b('litres') + ', t en g/L.</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('calcul') ? b(relCalcul()) + (fini('bilan') ? '<br>' + situation.bilan : '') : 'Lance l\'animation.') + '</p>';
      } else {
        var etape = Math.max(0, rang() - 1), s = solute(prep.sol);
        h = '<div class="props-label">La masse à peser</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (fini('calcul')
              ? 'Pour ' + fioleMl + ' mL de solution à ' + prep.tT + ' g/L : ' + b(col(C_M, ligne1())) + ' de ' + s.nom + '.'
              : 'm = t × V, avec V en litres : lance l\'animation.') + '</p>' +
            '<div class="props-label">Le protocole</div>' +
            '<ol style="margin:.2rem 0 0;padding-left:1.2rem">' + GESTES.map(function (g, i) {
              return '<li' + (i + 1 === etape ? ' style="font-weight:700;color:' + C_T + '"' : i + 1 > etape ? ' style="color:#94a3b8"' : '') + '>' + g + '</li>';
            }).join('') + '</ol>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, solutes: {}, situations: {}, preps: {}, fioles: {} }, rangees = {};
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset cm-volet' + (v.cle === volet ? ' active' : ''); });
      SOLUTES.forEach(function (e) { chips.solutes[e.cle].className = 'ineq-preset cm-solute' + (e === sol ? ' active' : ''); });
      SITUATIONS.forEach(function (e) { chips.situations[e.cle].className = 'ineq-preset cm-situation' + (e === situation ? ' active' : ''); });
      PREPS.forEach(function (e) { chips.preps[e.cle].className = 'ineq-preset cm-prep' + (e === prep ? ' active' : ''); });
      FIOLES.forEach(function (f) { chips.fioles[f].className = 'ineq-preset cm-fiole' + (f === fioleMl ? ' active' : ''); });
      rangees.solutes.style.display = volet === 'solution' ? '' : 'none';
      rangees.situations.style.display = volet === 'concentration' ? '' : 'none';
      rangees.preps.style.display = volet === 'preparation' ? '' : 'none';
      rangees.fioles.style.display = volet === 'preparation' ? '' : 'none';
    }
    function lancer() {
      anim.cancel(); marquer();
      var steps = seq().slice(1).map(function (ph) {
        return { dur: DUREE[ph] || 800, step: function (p) { pose(ph, p); refresh(); }, after: function () { pose(ph, 1); refresh(); } };
      });
      raz();
      anim.runSteps(steps, raz);
    }
    function rangee(cls) { var d = document.createElement('div'); d.className = 'ineq-presets ' + cls; return d; }
    function pastille(rangeeEl, registre, cle, libelle, onclick) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset'; bt.textContent = libelle; bt.onclick = onclick;
      rangeeEl.appendChild(bt); registre[cle] = bt;
    }
    function intitule(rangeeEl, t) {
      var s = document.createElement('span');
      s.textContent = t; s.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem';
      rangeeEl.appendChild(s);
    }
    var rowVolets = rangee('cm-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rangees.solutes = rangee('cm-solutes'); intitule(rangees.solutes, 'Le soluté :');
    SOLUTES.forEach(function (e) { pastille(rangees.solutes, chips.solutes, e.cle, e.nom + ' · ' + e.f, function () { sol = e; lancer(); }); });
    rangees.situations = rangee('cm-situations'); intitule(rangees.situations, 'Je cherche :');
    SITUATIONS.forEach(function (e) { pastille(rangees.situations, chips.situations, e.cle, e.special ? e.court : e.cherche + ' = ? · ' + e.court, function () { situation = e; lancer(); }); });
    rangees.preps = rangee('cm-preps'); intitule(rangees.preps, 'La solution :');
    PREPS.forEach(function (e) { pastille(rangees.preps, chips.preps, e.cle, solute(e.sol).nom + ' à ' + e.tT + ' g/L', function () { prep = e; lancer(); }); });
    rangees.fioles = rangee('cm-fioles'); intitule(rangees.fioles, 'La fiole jaugée :');
    FIOLES.forEach(function (f) { pastille(rangees.fioles, chips.fioles, f, f + ' mL', function () { fioleMl = f; lancer(); }); });
    [rowVolets, rangees.solutes, rangees.situations, rangees.preps, rangees.fioles].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
