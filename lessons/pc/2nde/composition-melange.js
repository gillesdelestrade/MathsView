/*
 * Corps purs, mélanges et composition (2nde, physique-chimie).
 *
 * Une espèce chimique est un constituant de la matière (atome, ion ou
 * molécule), représenté par une formule. Trois volets, trois choses à
 * retenir :
 *
 *  1. CORPS PUR OU MÉLANGE. Une loupe sur cinq échantillons : une seule sorte
 *     d'entités (dioxygène, eau distillée), c'est un corps pur ; plusieurs
 *     (air, eau salée, eau et cyclohexane), c'est un mélange — homogène s'il
 *     n'a qu'une phase, hétérogène s'il en a deux.
 *
 *  2. LE POURCENTAGE VOLUMIQUE. Pv(X) = V(X) ÷ V(mélange). Une grille de cent
 *     cases montre la composition ; quatre calculs pas à pas : le volume
 *     d'un constituant, un pourcentage, le volume du mélange, le dernier
 *     constituant (les pourcentages font 100 %).
 *
 *  3. LE POURCENTAGE MASSIQUE. Pm(X) = m(X) ÷ m(mélange). Même démarche avec
 *     des masses, et le piège : dans un calcul, 75 % s'écrit 0,75.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, l'échantillon, la situation, la phase et son
 * avancement) que refresh() traduit en attributs AVANT board.update().
 * Chaque étape pose un état absolu.
 */
MathsView.register({
  id: 'composition-melange',
  title: 'Corps purs, mélanges et composition',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Corps purs et mélanges',
  exercices: ['pc-composition-melange'],
  theme: 'Espèce chimique, corps pur, mélange homogène ou hétérogène, composition d\'un mélange : pourcentage volumique et pourcentage massique, l\'air',
  description:
    'Un <strong>corps pur</strong> ne contient qu\'une seule espèce chimique ; un <strong>mélange</strong> en contient plusieurs. ' +
    'Donner la <strong>composition</strong> d\'un mélange, c\'est citer ses espèces et leurs proportions, en volume ou en masse.' +
    '<br>Trois volets. <strong>Corps pur ou mélange</strong> : on regarde à la loupe. <strong>Le pourcentage volumique</strong> : ' +
    'l\'air et d\'autres mélanges. <strong>Le pourcentage massique</strong> : le chocolat, les alliages.' +
    '<br>Choisis un volet et un exemple, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Espèce chimique.</strong> Tout constituant de la matière : un atome, un ion ou une molécule. Elle est ' +
    'représentée par une <strong>formule</strong> (l\'eau : H₂O).</li>' +
    '<li><strong>Corps pur.</strong> Il ne contient qu\'une seule espèce chimique (le dioxygène O₂, l\'eau distillée). ' +
    '<strong>Mélange.</strong> Il en contient plusieurs (l\'air : diazote N₂ et dioxygène O₂).</li>' +
    '<li><strong>Homogène ou hétérogène.</strong> Un mélange homogène n\'a qu\'une phase : on ne distingue pas ses constituants ' +
    'à l\'œil nu (deux liquides miscibles). Un mélange hétérogène en a au moins deux (deux liquides non miscibles). Pour revoir : la leçon de 5ème « Mélanges homogènes et hétérogènes ».</li>' +
    '<li><strong>Composition d\'un mélange.</strong> On cite les espèces qui le composent et leurs proportions.</li>' +
    '<li><strong>Pourcentage volumique.</strong> Pv(X) = V(X) ÷ V(mélange), les deux volumes dans la même unité. ' +
    '<strong>Pourcentage massique.</strong> Pm(X) = m(X) ÷ m(mélange), les deux masses dans la même unité.</li>' +
    '<li>Un pourcentage n\'a pas d\'unité. Il est compris entre 0 et 1 et s\'écrit souvent en % : 0,21 = 21 %. ' +
    '<strong>Dans un calcul, on utilise l\'écriture décimale</strong> : 21 % devient 0,21.</li>' +
    '<li><strong>L\'air</strong> contient, en volume, 78 % de diazote, 21 % de dioxygène et 1 % d\'autres gaz. ' +
    'Dans 80 L d\'air : V(O₂) = 0,21 × 80 = 16,8 L.</li>' +
    '<li>Les pourcentages de tous les constituants d\'un mélange font <strong>100 %</strong>.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Corps purs, mélanges et composition',
    figures: [{
      legende: 'L\'air, en volume : 78 % de diazote, 21 % de dioxygène, 1 % d\'autres gaz.',
      boundingbox: [-0.5, 10.5, 15.5, -0.5],
      keepaspectratio: false,
      largeur: 62, hauteur: 42,
      dessine: function (board) {
        function zone(xs, ys, col) { board.create('curve', [xs, ys], { strokeColor: '#1e293b', strokeWidth: 1, fillColor: col, fillOpacity: 0.75, fixed: true, highlight: false }); }
        function t(x, y, txt) { board.create('text', [x, y, txt], { anchorX: 'left', anchorY: 'middle', fontSize: 9, color: '#1e293b', cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false }); }
        // cent cases lues ligne par ligne : 78 de diazote, 21 de dioxygène, 1 d'autres gaz
        zone([0, 10, 10, 8, 8, 0, 0], [10, 10, 3, 3, 2, 2, 10], '#60a5fa');
        zone([8, 10, 10, 9, 9, 0, 0, 8, 8], [3, 3, 1, 1, 0, 0, 2, 2, 3], '#f87171');
        zone([9, 10, 10, 9, 9], [1, 1, 0, 0, 1], '#94a3b8');
        var xs = [], ys = [], k;
        for (k = 0; k <= 10; k++) { xs.push(k, k, NaN, 0, 10, NaN); ys.push(0, 10, NaN, k, k, NaN); }
        board.create('curve', [xs, ys], { strokeColor: '#fff', strokeWidth: 0.6, fixed: true, highlight: false });
        t(10.6, 7, 'N₂ : 78 %'); t(10.6, 2, 'O₂ : 21 %'); t(10.6, 0.4, 'autres : 1 %');
      }
    }],
    points: [
      '<b>Espèce chimique</b> : atome, ion ou molécule, représentée par une formule.',
      '<b>Corps pur</b> : une seule espèce chimique. <b>Mélange</b> : plusieurs — <b>homogène</b> (une phase) ou <b>hétérogène</b> (au moins deux).',
      '<b>Pourcentage volumique</b> : \\( P_v(X) = \\dfrac{V(X)}{V_{m\\acute{e}lange}} \\) · <b>massique</b> : \\( P_m(X) = \\dfrac{m(X)}{m_{m\\acute{e}lange}} \\).',
      'Sans unité, entre 0 et 1. Dans un calcul : \\( 21\\,\\% = 0{,}21 \\). La somme de tous fait 100 %.'
    ],
    exemples: [
      'Dioxygène dans 80 L d\'air : \\( V = 0{,}21 \\times 80 = 16{,}8 \\) L.',
      '60 g de zinc dans 200 g de laiton : \\( P_m = 60 \\div 200 = 0{,}30 = 30\\,\\% \\).'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    var C_N2 = '#2563eb', C_O2 = '#dc2626', C_EAU = '#38bdf8', C_NA = '#7c3aed', C_CL = '#16a34a', C_CYC = '#ca8a04', C_GRIS = '#94a3b8';
    // volet 1 : les espèces de chaque échantillon et le nombre d'entités dessinées (30 en tout)
    var ECHANTILLONS = [
      { cle: 'o2', court: 'dioxygène', nom: 'Un flacon de dioxygène', gaz: true, fond: ['#fee2e2'], especes: [{ nom: 'dioxygène', f: 'O₂', c: C_O2, n: 30 }] },
      { cle: 'eau', court: 'eau distillée', nom: 'De l\'eau distillée', fond: ['#bae6fd'], especes: [{ nom: 'eau', f: 'H₂O', c: C_EAU, n: 30 }] },
      { cle: 'air', court: 'air', nom: 'Un flacon d\'air', gaz: true, fond: ['#e0e7ff'], especes: [{ nom: 'diazote', f: 'N₂', c: C_N2, n: 24 }, { nom: 'dioxygène', f: 'O₂', c: C_O2, n: 6 }] },
      { cle: 'sale', court: 'eau salée', nom: 'De l\'eau salée', fond: ['#bae6fd'], especes: [{ nom: 'eau', f: 'H₂O', c: C_EAU, n: 26 }, { nom: 'ion sodium', f: 'Na⁺', c: C_NA, n: 2 }, { nom: 'ion chlorure', f: 'Cl⁻', c: C_CL, n: 2 }] },
      { cle: 'cyclo', court: 'eau et cyclohexane', nom: 'De l\'eau et du cyclohexane', fond: ['#bae6fd', '#fde68a'], couches: true, especes: [{ nom: 'cyclohexane', f: 'C₆H₁₂', c: C_CYC, n: 13 }, { nom: 'eau', f: 'H₂O', c: C_EAU, n: 17 }] }
    ];
    // volets 2 et 3 : la composition (cent cases), les données, et les trois lignes du calcul
    var AIR = [{ nom: 'diazote', pct: 78, c: '#60a5fa' }, { nom: 'dioxygène', pct: 21, c: '#f87171' }, { nom: 'autres gaz', pct: 1, c: C_GRIS }];
    var VOLUMES = [
      { cle: 'o2', court: 'dioxygène dans 80 L d\'air', nom: 'Quel volume de dioxygène dans 80 L d\'air ?', comp: AIR, cherche: 'part',
        donnees: 'Pv(O₂) = 21 %   ·   V(air) = 80 L', l: ['21 % = 21 ÷ 100 = 0,21', 'V(O₂) = Pv(O₂) × V(air)', 'V(O₂) = 0,21 × 80 = 16,8 L'],
        bilan: 'Le dioxygène est le seul gaz de l\'air utile à la respiration.' },
      { cle: 'vin', court: 'éthanol d\'un vin', nom: '90 mL d\'éthanol dans 750 mL de vin : quel pourcentage ?', comp: [{ nom: 'éthanol', pct: 12, c: '#a78bfa' }, { nom: 'eau et autres', pct: 88, c: '#bae6fd' }], cherche: 'P',
        donnees: 'V(éthanol) = 90 mL   ·   V(vin) = 750 mL', l: ['Pv(éthanol) = V(éthanol) ÷ V(vin)', 'Pv(éthanol) = 90 ÷ 750 = 0,12', '0,12 = 12 ÷ 100 = 12 %'],
        bilan: 'Les deux volumes dans la même unité : le pourcentage, lui, n\'en a pas.' },
      { cle: 'vinaigre', court: 'volume de vinaigre', nom: 'Un vinaigre à 8 % d\'acide : quel volume contient 20 mL d\'acide ?', comp: [{ nom: 'acide éthanoïque', pct: 8, c: '#fbbf24' }, { nom: 'eau', pct: 92, c: '#bae6fd' }], cherche: 'tout',
        donnees: 'Pv(acide) = 8 %   ·   V(acide) = 20 mL', l: ['8 % = 8 ÷ 100 = 0,08', 'V(vinaigre) = V(acide) ÷ Pv(acide)', 'V(vinaigre) = 20 ÷ 0,08 = 250 mL'],
        bilan: 'Vérification : 0,08 × 250 = 20 mL.' },
      { cle: 'autres', court: 'les autres gaz de l\'air', nom: 'Et les autres gaz, dans 80 L d\'air ?', comp: AIR, cherche: 'reste',
        donnees: 'Pv(N₂) = 78 %   ·   Pv(O₂) = 21 %   ·   V(air) = 80 L', l: ['Pv(autres) = 100 % − 78 % − 21 % = 1 % = 0,01', 'V(autres) = Pv(autres) × V(air)', 'V(autres) = 0,01 × 80 = 0,8 L'],
        bilan: 'Les pourcentages de tous les constituants font 100 %.' }
    ];
    var MASSES = [
      { cle: 'cacao', court: 'cacao d\'un chocolat', nom: 'Un chocolat à 70 % de cacao : quelle masse dans 200 g ?', comp: [{ nom: 'cacao', pct: 70, c: '#92400e' }, { nom: 'sucre et autres', pct: 30, c: '#fde68a' }], cherche: 'part',
        donnees: 'Pm(cacao) = 70 %   ·   m(tablette) = 200 g', l: ['70 % = 70 ÷ 100 = 0,70', 'm(cacao) = Pm(cacao) × m(tablette)', 'm(cacao) = 0,70 × 200 = 140 g'],
        bilan: 'Le reste : 200 − 140 = 60 g de sucre et d\'autres ingrédients.' },
      { cle: 'laiton', court: 'zinc d\'un laiton', nom: '60 g de zinc dans 200 g de laiton : quel pourcentage ?', comp: [{ nom: 'zinc', pct: 30, c: '#94a3b8' }, { nom: 'cuivre', pct: 70, c: '#fb923c' }], cherche: 'P',
        donnees: 'm(zinc) = 60 g   ·   m(laiton) = 200 g', l: ['Pm(zinc) = m(zinc) ÷ m(laiton)', 'Pm(zinc) = 60 ÷ 200 = 0,30', '0,30 = 30 ÷ 100 = 30 %'],
        bilan: 'Ce laiton contient donc 70 % de cuivre : 30 % + 70 % = 100 %.' },
      { cle: 'or', court: 'le piège du %', nom: 'Une bague de 4,0 g en or à 75 % : quelle masse d\'or ?', comp: [{ nom: 'or', pct: 75, c: '#facc15' }, { nom: 'argent et cuivre', pct: 25, c: '#cbd5e1' }], cherche: 'part',
        donnees: 'Pm(or) = 75 %   ·   m(bague) = 4,0 g', l: ['75 % = 75 ÷ 100 = 0,75', 'm(or) = Pm(or) × m(bague)', 'm(or) = 0,75 × 4,0 = 3,0 g'],
        bilan: 'Piège : 75 × 4,0 = 300 g, plus que la bague ! Dans un calcul, 75 % s\'écrit 0,75.' },
      { cle: 'sel', court: 'masse d\'eau salée', nom: 'Une eau salée à 3 % de sel : quelle masse contient 15 g de sel ?', comp: [{ nom: 'sel', pct: 3, c: '#64748b' }, { nom: 'eau', pct: 97, c: '#bae6fd' }], cherche: 'tout',
        donnees: 'Pm(sel) = 3 %   ·   m(sel) = 15 g', l: ['3 % = 3 ÷ 100 = 0,03', 'm(eau salée) = m(sel) ÷ Pm(sel)', 'm(eau salée) = 15 ÷ 0,03 = 500 g'],
        bilan: 'Vérification : 0,03 × 500 = 15 g.' }
    ];
    var VOLETS = [{ cle: 'pur', nom: '1 · Corps pur ou mélange' }, { cle: 'volume', nom: '2 · Le pourcentage volumique' }, { cle: 'masse', nom: '3 · Le pourcentage massique' }];
    var DUREE = { loupe: 1000, especes: 900, verdict: 900, bilan: 900, grille: 1200, donnees: 800, ligneA: 900, ligneB: 900, resultat: 1000 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_T = '#1d4ed8', C_INK = '#1e293b', C_GR = '#64748b', C_X = '#7c3aed';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'pur', phase = 'repos', frac = 0;
    var ech = ECHANTILLONS[0], sitV = VOLUMES[0], sitM = MASSES[0];
    function sit() { return volet === 'masse' ? sitM : sitV; }
    function seq() {
      if (volet === 'pur') return ['repos', 'loupe', 'especes', 'verdict', 'bilan'];
      return ['repos', 'grille', 'donnees', 'ligneA', 'ligneB', 'resultat', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    function av(ph) { var i = idx(ph); return i <= 0 ? 0 : rang() > i ? 1 : phase === ph ? frac : 0; }
    function pur() { return ech.especes.length === 1; }
    // la grille se colore dès qu'on connaît la composition : tout de suite, ou une fois le pourcentage calculé
    function grilleConnue() { return volet !== 'pur' && (sit().cherche === 'P' ? fini('resultat') : depuis('grille')); }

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
    function rect(x0, x1, y0, y1) { return [[x0, x1, x1, x0, x0], [y0, y0, y1, y1, y0]]; }
    function hasard(graine) { var s = graine; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

    // --- Volet 1 : le récipient, la loupe, les entités --------------------------------
    var RX0 = 36, RX1 = 156, RY0 = 180, RY1 = 330, ZX = 340, ZY = 262, ZR = 96;
    var rBas = rect(RX0 + 2, RX1 - 2, RY0 + 2, RY0 + 75), rHaut = rect(RX0 + 2, RX1 - 2, RY0 + 75, RY1 - 20);
    var FOND_BAS = plein(rBas[0], rBas[1], '#bae6fd', 0.85, 2), FOND_HAUT = plein(rHaut[0], rHaut[1], '#bae6fd', 0.85, 2);
    FOND_BAS.mvRole = 'fond-bas'; FOND_HAUT.mvRole = 'fond-haut';
    var RECIPIENT = courbe([RX0, RX0, RX1, RX1], [RY1, RY0, RY0, RY1], { strokeWidth: 2.4 });
    var COUVERCLE = courbe([RX0 - 6, RX1 + 6, RX1 + 6, RX0 - 6, RX0 - 6], [RY1, RY1, RY1 + 10, RY1 + 10, RY1], { strokeWidth: 2, fillColor: '#475569', fillOpacity: 1 });
    COUVERCLE.mvRole = 'couvercle';
    var labRecipient = texte((RX0 + RX1) / 2, RY0 - 18, function () { return ech.court; }, C_INK, 13);
    var LOUPE = board.create('circle', [[ZX, ZY], ZR], { strokeColor: C_GR, strokeWidth: 2.4, fillColor: '#fff', fillOpacity: 1, fixed: true, highlight: false, layer: 3, visible: false });
    var TRAITS = courbe([RX1 - 30, ZX - ZR * 0.72, NaN, RX1 - 30, ZX - ZR * 0.72], [RY0 + 70, ZY + ZR * 0.69, NaN, RY0 + 50, ZY - ZR * 0.69], { strokeColor: C_GR, strokeWidth: 1.4, dash: 2, layer: 3 });
    var labLoupe = texte(ZX, ZY + ZR + 14, 'à la loupe (modèle)', C_GR, 11, { cssStyle: 'font-weight:400;white-space:nowrap' });
    // trente places dans la loupe, rangées de haut en bas ; l'ordre de remplissage est mêlé une fois pour toutes
    var PLACES = (function () {
      var alea = hasard(41), out = [], i, j, pas = 29;
      for (j = -3; j <= 3; j++) for (i = -4; i <= 4; i++) {
        var x = (i + (j % 2 ? 0.5 : 0)) * pas + (alea() - 0.5) * 5, y = j * pas * 0.9 + (alea() - 0.5) * 5;
        if (Math.sqrt(x * x + y * y) < ZR - 13) out.push([ZX + x, ZY + y]);
      }
      out.sort(function (u, v) { return Math.sqrt(Math.pow(u[0] - ZX, 2) + Math.pow(u[1] - ZY, 2)) - Math.sqrt(Math.pow(v[0] - ZX, 2) + Math.pow(v[1] - ZY, 2)); });
      out = out.slice(0, 30);
      out.sort(function (u, v) { return v[1] - u[1]; });
      return out;
    })();
    var MELE = (function () { var alea = hasard(7), a = [], i; for (i = 0; i < 30; i++) a.push(i); for (i = 29; i > 0; i--) { var j = Math.floor(alea() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; })();
    // l'espèce de l'entité n° i : par couches (de haut en bas) pour deux phases, mêlées sinon
    function especeDe(i) {
      var r = ech.couches ? i : MELE[i], k, cumul = 0;
      for (k = 0; k < ech.especes.length; k++) { cumul += ech.especes[k].n; if (r < cumul) return ech.especes[k]; }
      return ech.especes[0];
    }
    var ENTITES = PLACES.map(function (p) {
      var o = board.create('point', p, { name: '', size: 8, fillColor: C_EAU, strokeColor: '#fff', strokeWidth: 1.2, fixed: true, withLabel: false, showInfobox: false, highlight: false, layer: 6, visible: false });
      o.mvRole = 'entite';
      return o;
    });
    var INTERFACE = courbe([ZX - ZR * 0.96, ZX + ZR * 0.96], [0, 0], { strokeColor: C_GR, strokeWidth: 1.6, dash: 2, layer: 5 });
    INTERFACE.updateDataArray = function () { var n = ech.couches ? ech.especes[0].n : 15, y = (PLACES[n - 1][1] + PLACES[n][1]) / 2; this.dataY = [y, y]; };
    INTERFACE.mvRole = 'interface';
    var ESPECES = [0, 1, 2].map(function (k) {
      var t = texte(452, ZY + 30 - 28 * k, function () { var e = ech.especes[k]; return e ? '● ' + e.nom + ' ' + e.f + ' × ' + e.n : ''; }, C_INK, 12, { anchorX: 'left' });
      t.mvRole = 'espece';
      return t;
    });

    // --- Volets 2 et 3 : la grille de cent cases et le calcul ---------------------------
    var QX = 60, QY = 186, QC = 20;
    var CASES = [], i;
    for (i = 0; i < 100; i++) (function (i) {
      var cx = QX + QC * (i % 10), cy = QY + QC * (9 - Math.floor(i / 10)), r = rect(cx, cx + QC, cy, cy + QC);
      var c = plein(r[0], r[1], '#e2e8f0', 0.9, 2);
      c.mvRole = 'case';
      CASES.push(c);
    })(i);
    var QUADRILLAGE = (function () {
      var xs = [], ys = [], k;
      for (k = 0; k <= 10; k++) { xs.push(QX + QC * k, QX + QC * k, NaN, QX, QX + 10 * QC, NaN); ys.push(QY, QY + 10 * QC, NaN, QY + QC * k, QY + QC * k, NaN); }
      return courbe(xs, ys, { strokeColor: '#fff', strokeWidth: 1.2, layer: 3 });
    })();
    var CADRE = courbe([QX, QX + 200, QX + 200, QX, QX], [QY, QY, QY + 200, QY + 200, QY], { strokeWidth: 1.8, layer: 4 });
    var labGrille = texte(QX + 100, QY + 212, function () { return 'cent cases : 1 case = 1 % ' + (volet === 'masse' ? 'de la masse' : 'du volume'); }, C_GR, 11, { cssStyle: 'font-weight:400;white-space:nowrap' });
    var COMPO = [0, 1, 2].map(function (k) {
      var t = texte(QX, QY - 16 - 20 * k, function () { var e = sit().comp[k]; return e ? '<span style="color:' + e.c + '">■</span> ' + e.nom + ' : ' + e.pct + ' %' : ''; }, C_INK, 12, { anchorX: 'left' });
      t.mvRole = 'compo';
      return t;
    });
    function couleurCase(i) {
      var comp = sit().comp, k, cumul = 0;
      for (k = 0; k < comp.length; k++) { cumul += comp[k].pct; if (i < cumul) return comp[k].c; }
      return '#e2e8f0';
    }
    var labDonnees = texte(460, 350, function () { return sit().donnees; }, C_INK, 13);
    var labA = texte(460, 304, function () { return sit().l[0]; }, C_INK, 15), labB = texte(460, 262, function () { return sit().l[1]; }, C_INK, 15);
    var labR = texte(460, 216, function () { return sit().l[2]; }, C_INK, 16, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' });
    labDonnees.mvRole = 'donnees'; labA.mvRole = 'ligne-a'; labB.mvRole = 'ligne-b'; labR.mvRole = 'resultat';
    var labFormule = texte(460, 396, function () { return volet === 'masse' ? 'Pm(X) = m(X) ÷ m(mélange)' : 'Pv(X) = V(X) ÷ V(mélange)'; }, C_T, 14);
    labFormule.mvRole = 'definition';

    // --- Les lignes de texte ------------------------------------------------------
    var titre = texte(320, 456, function () { return volet === 'pur' ? ech.nom + ' : corps pur ou mélange ?' : sit().nom; }, C_INK, 19, { cssStyle: 'font-weight:800;white-space:nowrap' });
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'pur') {
        if (depuis('bilan')) return pur() ? 'Un corps pur se décrit par une seule formule.' : 'Pour un mélange, on précise s\'il est homogène ou hétérogène.';
        if (depuis('verdict')) return 'Une seule espèce : corps pur. Plusieurs : mélange.';
        if (depuis('especes')) return 'On compte les espèces chimiques différentes : une couleur par espèce.';
        if (depuis('loupe')) return 'À la loupe : chaque boule représente une entité (molécule ou ion).';
        return 'Une espèce chimique est un constituant de la matière, représenté par une formule.';
      }
      var s = sit(), g = volet === 'masse' ? 'masse' : 'volume';
      if (depuis('bilan')) return 'On relit le résultat.';
      if (depuis('resultat')) return s.cherche === 'P' ? 'On écrit le résultat en pourcentage : on multiplie par 100.' : 'On remplace par les valeurs.';
      if (depuis('ligneB')) return s.cherche === 'P' ? 'On remplace par les valeurs, dans la même unité.' : 'On isole ce qu\'on cherche dans la définition.';
      if (depuis('ligneA')) return s.cherche === 'P' ? 'On écrit la définition du pourcentage.' : s.cherche === 'reste' ? 'Tous les pourcentages font 100 % : on en déduit celui qui manque.' : 'Dans un calcul, le pourcentage s\'écrit en décimal : on divise par 100.';
      if (depuis('donnees')) return 'On repère les données.';
      if (depuis('grille')) return s.cherche === 'P' ? 'On ne connaît pas encore la composition : la grille reste grise.' : 'La composition en ' + g + ', sur cent cases.';
      return 'Donner la composition d\'un mélange : citer ses espèces et leurs proportions en ' + g + '.';
    }
    var labLegende = texte(320, 428, legende, C_GR, 13, { cssStyle: 'font-weight:400;white-space:nowrap' });
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet !== 'pur') return sit().bilan;
      var n = ech.especes.length;
      return pur() ? 'Une seule espèce chimique : c\'est un CORPS PUR.' : n + ' espèces chimiques : c\'est un MÉLANGE.';
    }
    function ligne2() {
      if (volet !== 'pur') return '';
      if (pur()) return 'Sa formule : ' + ech.especes[0].f + '.';
      return ech.couches ? 'Deux phases, qu\'on distingue à l\'œil nu : mélange HÉTÉROGÈNE.' : 'Une seule phase, on ne distingue rien à l\'œil nu : mélange HOMOGÈNE.';
    }
    var labLigne1 = texte(320, function () { return volet === 'pur' ? 98 : 80; }, ligne1, C_INK, 15, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' });
    var labLigne2 = texte(320, 58, ligne2, C_T, 14);
    labLigne1.mvRole = 'ligne1'; labLigne2.mvRole = 'ligne2';

    function refresh() {
      var V1 = volet === 'pur', V23 = !V1;
      // volet 1
      [FOND_BAS, FOND_HAUT, RECIPIENT, labRecipient].forEach(function (o) { show(o, V1); });
      attr(FOND_BAS, 'fillColor', ech.fond[0]); attr(FOND_HAUT, 'fillColor', ech.fond[ech.fond.length - 1]);
      attr(FOND_BAS, 'fillOpacity', ech.gaz ? 0.5 : 0.85); attr(FOND_HAUT, 'fillOpacity', ech.gaz ? 0.5 : 0.85);
      show(COUVERCLE, V1 && !!ech.gaz);
      [LOUPE, TRAITS, labLoupe].forEach(function (o) { show(o, V1 && depuis('loupe')); });
      var n = V1 ? Math.round(30 * av('loupe') + 1e-9) : 0, compte = V1 && depuis('especes');
      ENTITES.forEach(function (o, i) {
        show(o, i < n);
        attr(o, 'fillColor', compte ? especeDe(i).c : C_GRIS);
      });
      show(INTERFACE, V1 && !!ech.couches && depuis('especes'));
      ESPECES.forEach(function (t, k) { show(t, compte && k < ech.especes.length); attr(t, 'color', ech.especes[k] ? ech.especes[k].c : C_INK); });
      // volets 2 et 3
      var connue = grilleConnue(), nb = V23 && connue && sit().cherche !== 'P' ? Math.round(100 * av('grille') + 1e-9) : connue ? 100 : 0;
      CASES.forEach(function (c, i) { show(c, V23); attr(c, 'fillColor', i < nb ? couleurCase(i) : '#e2e8f0'); });
      [QUADRILLAGE, CADRE, labGrille, labFormule].forEach(function (o) { show(o, V23); });
      COMPO.forEach(function (t, k) { show(t, V23 && connue && nb === 100 && k < sit().comp.length); });
      show(labDonnees, V23 && depuis('donnees')); show(labA, V23 && depuis('ligneA')); show(labB, V23 && depuis('ligneB')); show(labR, V23 && depuis('resultat'));
      // les lignes
      show(labLigne1, (V1 && depuis('verdict')) || (V23 && depuis('bilan')));
      show(labLigne2, V1 && depuis('bilan'));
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
      if (volet === 'pur') {
        h = '<div class="props-label">Le vocabulaire</div>' +
            '<p style="margin:.2rem 0 .5rem">Un ' + b('corps pur') + ' ne contient qu\'une seule espèce chimique. Un ' + b('mélange') + ' en contient plusieurs.</p>' +
            '<div class="props-label">Les espèces chimiques</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (fini('especes') ? ech.especes.map(function (e) { return b(col(e.c, e.nom + ' ' + e.f)); }).join(', ') + '.' : 'Lance l\'animation.') + '</p>' +
            '<div class="props-label">Le verdict</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('verdict') ? b(ligne1()) + (fini('bilan') ? '<br>' + ligne2() : '') : '…') + '</p>';
      } else {
        var s = sit(), m = volet === 'masse';
        h = '<div class="props-label">La définition</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b(m ? 'Pm(X) = m(X) ÷ m(mélange)' : 'Pv(X) = V(X) ÷ V(mélange)') + ' : le pourcentage ' + (m ? 'massique' : 'volumique') + ' de l\'espèce X, sans unité, entre 0 et 1 (souvent écrit en %).</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('resultat') ? b(col(C_X, s.l[s.cherche === 'P' ? 1 : 2])) + (s.cherche === 'P' ? ' ; ' + b(col(C_X, s.l[2])) : '') + (fini('bilan') ? '<br>' + s.bilan : '') : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, echs: {}, volumes: {}, masses: {} }, rangees = {};
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset cpm-volet' + (v.cle === volet ? ' active' : ''); });
      ECHANTILLONS.forEach(function (e) { chips.echs[e.cle].className = 'ineq-preset cpm-echantillon' + (e === ech ? ' active' : ''); });
      VOLUMES.forEach(function (e) { chips.volumes[e.cle].className = 'ineq-preset cpm-volume' + (e === sitV ? ' active' : ''); });
      MASSES.forEach(function (e) { chips.masses[e.cle].className = 'ineq-preset cpm-masse' + (e === sitM ? ' active' : ''); });
      rangees.echs.style.display = volet === 'pur' ? '' : 'none';
      rangees.volumes.style.display = volet === 'volume' ? '' : 'none';
      rangees.masses.style.display = volet === 'masse' ? '' : 'none';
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
    var rowVolets = rangee('cpm-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rangees.echs = rangee('cpm-echantillons'); intitule(rangees.echs, 'J\'observe :');
    ECHANTILLONS.forEach(function (e) { pastille(rangees.echs, chips.echs, e.cle, e.court, function () { ech = e; lancer(); }); });
    rangees.volumes = rangee('cpm-volumes'); intitule(rangees.volumes, 'Je cherche :');
    VOLUMES.forEach(function (e) { pastille(rangees.volumes, chips.volumes, e.cle, e.court, function () { sitV = e; lancer(); }); });
    rangees.masses = rangee('cpm-masses'); intitule(rangees.masses, 'Je cherche :');
    MASSES.forEach(function (e) { pastille(rangees.masses, chips.masses, e.cle, e.court, function () { sitM = e; lancer(); }); });
    [rowVolets, rangees.echs, rangees.volumes, rangees.masses].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
