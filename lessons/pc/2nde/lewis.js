/*
 * Molécules et schéma de Lewis (2nde, physique-chimie — fiche A7 du livre de
 * la classe, partie III).
 *
 * Quatre volets :
 *
 *  1. LA LIAISON COVALENTE. Deux atomes d'hydrogène mettent chacun un électron
 *     en commun : un doublet liant, dessiné par un trait. Chacun a son duet.
 *
 *  2. LIAISONS ET DOUBLETS D'UN ATOME. Nombre de liaisons = nombre
 *     d'électrons qui manquent pour le duet ou l'octet ; les électrons de
 *     valence restants se groupent par deux en doublets non liants.
 *
 *  3. LIRE UN SCHÉMA DE LEWIS. On compte les doublets liants et non liants,
 *     on vérifie le duet ou l'octet de chaque atome, et on retrouve tous les
 *     électrons de valence.
 *
 *  4. L'ÉNERGIE DE LIAISON. La molécule a moins d'énergie que les atomes
 *     séparés ; rompre toutes ses liaisons demande n × E(liaison).
 *
 * Une molécule est décrite par ses atomes (sur une grille, avec la direction
 * de leurs doublets non liants) et ses liaisons (simple, double, triple).
 * Tout ce qui est affiché — comptes, vérifications, énergie — est CALCULÉ à
 * partir de cette description.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, l'exemple, la phase) que refresh() traduit en
 * attributs AVANT board.update(). Chaque étape pose un état absolu.
 */
MathsView.register({
  id: 'lewis',
  title: 'Molécules et schéma de Lewis',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'L\'atome',
  exercices: ['pc-lewis'],
  theme: 'Liaison covalente, doublet liant, doublet non liant, schéma de Lewis, règles du duet et de l\'octet dans une molécule, énergie de liaison',
  description:
    'Pour devenir stable, un atome peut aussi <strong>mettre des électrons en commun</strong> avec d\'autres atomes : il forme des <strong>liaisons covalentes</strong>, et l\'ensemble est une molécule.' +
    '<br>Quatre volets. <strong>La liaison covalente</strong> : deux électrons partagés. <strong>Liaisons et doublets d\'un atome</strong> : combien, et pourquoi. ' +
    '<strong>Lire un schéma de Lewis</strong> : compter et vérifier. <strong>L\'énergie de liaison</strong> : ce qu\'il faut pour rompre les liaisons.' +
    '<br>Choisis un volet et un exemple, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Liaison covalente</strong> (ou doublet liant). Une liaison covalente A–B résulte de la mise en commun d\'un électron de la couche de valence de A et d\'un électron de la couche de valence de B. ' +
    'On la représente par un trait entre les deux atomes. Elle peut être simple, double ou triple.</li>' +
    '<li><strong>Doublet non liant.</strong> Les électrons de valence d\'un atome qui ne sont pas engagés dans une liaison se regroupent deux par deux : ce sont les doublets non liants, ' +
    'représentés par un trait à côté de l\'atome.</li>' +
    '<li><strong>Combien de liaisons ?</strong> Autant qu\'il manque d\'électrons à l\'atome pour avoir son duet (H) ou son octet. ' +
    'H : 1 · C : 4 · N : 3 · O : 2 · Cl : 1.</li>' +
    '<li><strong>Exemple : l\'oxygène</strong>, 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>4</sup>. Il a 6 électrons de valence ; il lui en manque 2 : il forme 2 liaisons covalentes. ' +
    'Il reste 6 − 2 = 4 électrons non engagés : 2 doublets non liants.</li>' +
    '<li><strong>Schéma de Lewis.</strong> C\'est la représentation d\'une molécule sur laquelle figurent toutes les liaisons covalentes et tous les doublets non liants, ' +
    'c\'est-à-dire tous les électrons de valence.</li>' +
    '<li><strong>Vérifier un schéma.</strong> Autour de chaque atome, on compte 2 électrons par trait (liaison ou doublet non liant) : il en faut 2 pour H (duet), 8 pour les autres (octet).</li>' +
    '<li><strong>Énergie de liaison.</strong> Un système évolue vers un état de moindre énergie, plus stable : la molécule A–B a moins d\'énergie que les atomes A et B séparés. ' +
    'L\'énergie de liaison est l\'énergie qu\'il faut fournir pour rompre la liaison A–B.</li>' +
    '<li><strong>Exemple : le méthane</strong> CH<sub>4</sub> a 4 liaisons C–H. Les rompre toutes demande E = 4 × E<sub>C–H</sub> = 4 × 6,84 × 10<sup>−19</sup> J = 2,74 × 10<sup>−18</sup> J.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Molécules et schéma de Lewis',
    figures: [{
      legende: 'Schéma de Lewis de l\'eau : 2 doublets liants, 2 doublets non liants.',
      boundingbox: [-2, 1.3, 2, -1.3],
      keepaspectratio: false,
      largeur: 58, hauteur: 30,
      dessine: function (board) {
        function seg(x1, y1, x2, y2, c) { board.create('segment', [[x1, y1], [x2, y2]], { strokeColor: c, strokeWidth: 2.2, fixed: true, highlight: false }); }
        [[-1.2, 'H'], [0, 'O'], [1.2, 'H']].forEach(function (a) {
          board.create('text', [a[0], 0, a[1]], { anchorX: 'middle', anchorY: 'middle', fontSize: 17, color: '#1e293b', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        });
        seg(-0.92, 0, -0.3, 0, '#1d4ed8'); seg(0.3, 0, 0.92, 0, '#1d4ed8');
        seg(-0.26, 0.5, 0.26, 0.5, '#ea580c'); seg(-0.26, -0.5, 0.26, -0.5, '#ea580c');
      }
    }],
    points: [
      '<b>Liaison covalente</b> (doublet liant) : deux atomes mettent chacun un électron en commun. Un trait entre eux.',
      '<b>Doublet non liant</b> : deux électrons de valence non engagés. Un trait à côté de l\'atome.',
      'Nombre de liaisons = électrons manquants pour le duet (H) ou l\'octet — H : 1 · C : 4 · N : 3 · O : 2 · Cl : 1.',
      '<b>Schéma de Lewis</b> : toutes les liaisons et tous les doublets non liants. Chaque trait compte 2 électrons : 2 autour de H, 8 autour des autres.',
      '<b>Énergie de liaison</b> : énergie à fournir pour rompre la liaison.'
    ],
    exemples: [
      'O : 6 e<sup>−</sup> de valence, il en manque 2 → 2 liaisons ; reste \\( 6 - 2 = 4 \\) → 2 doublets non liants.',
      'CH<sub>4</sub> : \\( E = 4 \\times 6{,}84 \\times 10^{-19} = 2{,}74 \\times 10^{-18} \\) J.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    var ATOMES = {
      H: { Z: 1, nom: 'hydrogène', le: 'l\'hydrogène' }, C: { Z: 6, nom: 'carbone', le: 'le carbone' }, N: { Z: 7, nom: 'azote', le: 'l\'azote' },
      O: { Z: 8, nom: 'oxygène', le: 'l\'oxygène' }, F: { Z: 9, nom: 'fluor', le: 'le fluor' }, Cl: { Z: 17, nom: 'chlore', le: 'le chlore' }
    };
    var SOUS = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]];
    function remplir(n) { var r = n, o = []; SOUS.forEach(function (s) { var k = Math.min(r, s[1]); r -= k; if (k) o.push({ nom: s[0], nb: k, n: +s[0].charAt(0) }); }); return o; }
    function formule(Z) { return remplir(Z).map(function (x) { return x.nom + '<sup>' + x.nb + '</sup>'; }).join(' '); }
    // ce que la règle de stabilité impose à un atome : { valence, plein (2 ou 8), liaisons, dnl }
    function besoin(sym) {
      var r = remplir(ATOMES[sym].Z), n = r[r.length - 1].n, v = r.filter(function (x) { return x.n === n; }).reduce(function (t, x) { return t + x.nb; }, 0);
      var plein = n === 1 ? 2 : 8, liaisons = plein - v;
      return { valence: v, plein: plein, liaisons: liaisons, dnl: (v - liaisons) / 2 };
    }
    // une molécule : ses atomes [symbole, x, y, directions des doublets non liants (h, b, g, d)], ses liaisons [i, j, ordre]
    var MOLECULES = {
      H2: { nom: 'le dihydrogène', brute: 'H<sub>2</sub>', chip: 'H₂', a: [['H', 0, 0, ''], ['H', 1, 0, '']], l: [[0, 1, 1]] },
      HCl: { nom: 'le chlorure d\'hydrogène', brute: 'HCl', chip: 'HCl', a: [['H', 0, 0, ''], ['Cl', 1, 0, 'hbd']], l: [[0, 1, 1]] },
      H2O: { nom: 'l\'eau', brute: 'H<sub>2</sub>O', chip: 'H₂O', a: [['H', 0, 0, ''], ['O', 1, 0, 'hb'], ['H', 2, 0, '']], l: [[0, 1, 1], [1, 2, 1]] },
      NH3: { nom: 'l\'ammoniac', brute: 'NH<sub>3</sub>', chip: 'NH₃', a: [['H', 0, 0, ''], ['N', 1, 0, 'h'], ['H', 2, 0, ''], ['H', 1, -1, '']], l: [[0, 1, 1], [1, 2, 1], [1, 3, 1]] },
      CH4: { nom: 'le méthane', brute: 'CH<sub>4</sub>', chip: 'CH₄', a: [['H', 0, 0, ''], ['C', 1, 0, ''], ['H', 2, 0, ''], ['H', 1, 1, ''], ['H', 1, -1, '']], l: [[0, 1, 1], [1, 2, 1], [1, 3, 1], [1, 4, 1]] },
      CO2: { nom: 'le dioxyde de carbone', brute: 'CO<sub>2</sub>', chip: 'CO₂', a: [['O', 0, 0, 'hb'], ['C', 1, 0, ''], ['O', 2, 0, 'hb']], l: [[0, 1, 2], [1, 2, 2]] },
      N2: { nom: 'le diazote', brute: 'N<sub>2</sub>', chip: 'N₂', a: [['N', 0, 0, 'g'], ['N', 1, 0, 'd']], l: [[0, 1, 3]] },
      C2H6O: { nom: 'l\'éthanol', brute: 'C<sub>2</sub>H<sub>6</sub>O', chip: 'éthanol C₂H₆O',
               a: [['H', 0, 0, ''], ['C', 1, 0, ''], ['C', 2, 0, ''], ['O', 3, 0, 'hb'], ['H', 4, 0, ''], ['H', 1, 1, ''], ['H', 1, -1, ''], ['H', 2, 1, ''], ['H', 2, -1, '']],
               l: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1], [1, 5, 1], [1, 6, 1], [2, 7, 1], [2, 8, 1]] }
    };
    Object.keys(MOLECULES).forEach(function (k) { MOLECULES[k].cle = k; });
    // énergies de liaison, en 10^-19 J
    var ENERGIES = { 'H–H': 7.24, 'H–Cl': 7.16, 'O–H': 7.69, 'N–H': 6.49, 'C–H': 6.84 };
    var LISTE_ATOMES = ['O', 'H', 'C', 'N', 'Cl', 'F'];
    var LISTE_SCHEMAS = ['H2O', 'CH4', 'NH3', 'CO2', 'HCl', 'N2', 'C2H6O'].map(function (k) { return MOLECULES[k]; });
    var LISTE_ENERGIES = [['CH4', 'C–H'], ['H2', 'H–H'], ['HCl', 'H–Cl'], ['H2O', 'O–H'], ['NH3', 'N–H']].map(function (x) { return { mol: MOLECULES[x[0]], liaison: x[1], cle: x[0] }; });
    var VOLETS = [{ cle: 'liaison', nom: '1 · La liaison covalente' }, { cle: 'atome', nom: '2 · Liaisons et doublets d\'un atome' }, { cle: 'schema', nom: '3 · Lire un schéma de Lewis' }, { cle: 'energie', nom: '4 · L\'énergie de liaison' }];
    var DUREE = { atomes: 800, commun: 1500, trait: 900, duet: 900, multiple: 1000, formule: 900, manque: 1000, reste: 1000, dessin: 1000, schema: 900, liaisons: 1000, nonliants: 1000, verif: 1100, total: 1100, diagramme: 1100, compte: 1000, calcul: 1100, bilan: 900 };

    // les comptes d'une molécule, tirés de sa description
    function comptes(m) {
      var liants = m.l.reduce(function (t, x) { return t + x[2]; }, 0), nl = m.a.reduce(function (t, x) { return t + x[3].length; }, 0);
      var autour = m.a.map(function (x, i) { return 2 * x[3].length + 2 * m.l.filter(function (l) { return l[0] === i || l[1] === i; }).reduce(function (t, l) { return t + l[2]; }, 0); });
      var nb = {}, ordre = [];
      m.a.forEach(function (x) { if (!nb[x[0]]) { nb[x[0]] = 0; ordre.push(x[0]); } nb[x[0]]++; });
      return { liants: liants, nl: nl, autour: autour, nb: nb, ordre: ordre, valence: m.a.reduce(function (t, x) { return t + besoin(x[0]).valence; }, 0) };
    }

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_X = '#7c3aed', C_LIANT = '#1d4ed8', C_NL = '#ea580c', C_E = '#dc2626';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function deLa(nom) { return /^le /.test(nom) ? 'du ' + nom.slice(3) : 'de ' + nom; }
    function doublets(n, sorte) { return n + ' doublet' + (n > 1 ? 's' : '') + ' ' + (sorte === 'liant' ? 'liant' + (n > 1 ? 's' : '') : 'non liant' + (n > 1 ? 's' : '')); }
    function liaisons(n) { return n + ' liaison' + (n > 1 ? 's' : '') + ' covalente' + (n > 1 ? 's' : ''); }
    function electrons(n) { return n + ' électron' + (n > 1 ? 's' : ''); }
    function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
    function virg(x) { return String(x).replace('.', ','); }
    // « 2,74 × 10⁻¹⁸ » pour une valeur donnée en 10^-19 J
    function sci(x19) {
      var e = -19, m = x19;
      while (m >= 9.995) { m /= 10; e++; }
      return virg(m.toFixed(2)) + ' × 10<sup>−' + (-e) + '</sup>';
    }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'liaison', phase = 'repos', frac = 0;
    var sitA = LISTE_ATOMES[0], sitS = LISTE_SCHEMAS[0], sitE = LISTE_ENERGIES[0];
    function seq() {
      if (volet === 'liaison') return ['repos', 'atomes', 'commun', 'trait', 'duet', 'multiple', 'bilan'];
      if (volet === 'atome') return ['repos', 'formule', 'manque', 'reste', 'dessin', 'bilan'];
      if (volet === 'schema') return ['repos', 'schema', 'liaisons', 'nonliants', 'verif', 'total', 'bilan'];
      return ['repos', 'diagramme', 'compte', 'calcul', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    function av(ph) { var i = idx(ph); return i <= 0 ? 0 : rang() > i ? 1 : phase === ph ? frac : 0; }
    function mol() { return volet === 'energie' ? sitE.mol : sitS; }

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
    function pt(fx, fy) { return board.create('point', [fx, fy], { visible: false, name: '', fixed: true }); }
    function trait(f, couleur, largeur) {            // un segment dont les extrémités sont données par f() → [x1, y1, x2, y2]
      function c(i) { return function () { var v = f(); return v ? v[i] : 0; }; }
      return board.create('segment', [pt(c(0), c(1)), pt(c(2), c(3))], { strokeColor: couleur, strokeWidth: largeur || 3, fixed: true, highlight: false, layer: 5, visible: false });
    }
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' };

    // --- Volet 1 : deux atomes d'hydrogène se rapprochent -------------------------------
    var Y1 = 318;
    function ecart() { return 130 - 96 * av('commun'); }                    // demi-distance entre les deux centres
    var H_ATOMES = [-1, 1].map(function (cote) {
      var centre = pt(function () { return 320 + cote * ecart(); }, Y1);
      var cercle = board.create('circle', [centre, 46], { strokeColor: C_GR, strokeWidth: 2, fillColor: '#e0e7ff', fillOpacity: 0.5, fixed: true, highlight: false, layer: 3, visible: false });
      var sym = texte(function () { return 320 + cote * (ecart() + 14); }, Y1, 'H', C_INK, 22, GRAS);
      var el = board.create('point', [function () { return 320 + cote * (ecart() - 24); }, Y1], { size: 5, fillColor: C_E, strokeColor: C_E, name: '', fixed: true, highlight: false, layer: 7, visible: false });
      cercle.mvRole = 'h-atome'; el.mvRole = 'h-electron'; sym.mvRole = 'h-symbole';
      return { cercle: cercle, sym: sym, el: el, centre: centre };
    });
    var hG = texte(280, 196, 'H', C_INK, 30, GRAS), hD = texte(360, 196, 'H', C_INK, 30, GRAS);
    var hTrait = trait(function () { return [298, 196, 342, 196]; }, C_LIANT, 4);
    hTrait.mvRole = 'h-trait';
    var labDoublet = texte(320, 222, 'doublet liant', C_LIANT, 12);
    var labDuet = texte(320, 150, 'Chaque atome H est entouré de 2 électrons : il a son duet.', C_INK, 14);
    var labMultiple = texte(320, 112, 'Liaison simple H–H   ·   double O=O   ·   triple N≡N', C_GR, 14);
    labDuet.mvRole = 'duet'; labMultiple.mvRole = 'multiple';

    // --- Volet 2 : un atome, ses liaisons et ses doublets non liants --------------------
    var XA = 320, YA = 290, DIR = { d: [1, 0], g: [-1, 0], b: [0, -1], h: [0, 1] }, ORDRE_PLACES = ['d', 'g', 'b', 'h'];
    function placesAtome(sym) { var k = besoin(sym); return ORDRE_PLACES.map(function (d, i) { return i < k.liaisons ? 'liaison' : i < k.liaisons + k.dnl ? 'dnl' : null; }); }
    var v2Sym = texte(XA, YA, function () { return sitA; }, C_INK, 36, GRAS);
    v2Sym.mvRole = 'v2-symbole';
    var BRAS = ORDRE_PLACES.map(function (d, i) {
      var u = DIR[d];
      var li = trait(function () { return [XA + 28 * u[0], YA + 28 * u[1], XA + 74 * u[0], YA + 74 * u[1]]; }, C_LIANT, 4);
      var nl = trait(function () { return [XA + 32 * u[0] - 17 * u[1], YA + 32 * u[1] - 17 * u[0], XA + 32 * u[0] + 17 * u[1], YA + 32 * u[1] + 17 * u[0]]; }, C_NL, 4);
      li.mvRole = 'v2-liaison'; nl.mvRole = 'v2-dnl';
      return { li: li, nl: nl, i: i };
    });
    var a2Formule = texte(320, 398, function () { var k = besoin(sitA); return sitA + ' (Z = ' + ATOMES[sitA].Z + ') : ' + formule(ATOMES[sitA].Z) + '   —   ' + electrons(k.valence) + ' de valence'; }, C_INK, 15);
    var a2Manque = texte(320, 186, function () { var k = besoin(sitA); return 'Il manque ' + k.plein + ' − ' + k.valence + ' = ' + electrons(k.liaisons) + ' pour ' + (k.plein === 2 ? 'le duet' : 'l\'octet') + ' → ' + liaisons(k.liaisons); }, C_LIANT, 14);
    var a2Reste = texte(320, 156, function () {
      var k = besoin(sitA), r = k.valence - k.liaisons;
      return 'Il reste ' + k.valence + ' − ' + k.liaisons + ' = ' + electrons(r) + ' → ' + (k.dnl ? doublets(k.dnl, 'nl') : 'aucun doublet non liant');
    }, C_NL, 14);
    a2Formule.mvRole = 'a2-formule'; a2Manque.mvRole = 'a2-manque'; a2Reste.mvRole = 'a2-reste';

    // --- Volets 3 et 4 : une molécule dessinée d'après sa description --------------------
    function repere() {                               // centre et pas de la grille, selon le volet
      var m = mol(), xs = m.a.map(function (a) { return a[1]; }), ys = m.a.map(function (a) { return a[2]; });
      var cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2;
      return volet === 'energie' ? { ox: 185, oy: 292, u: 62, cx: cx, cy: cy } : { ox: 320, oy: 300, u: 72, cx: cx, cy: cy };
    }
    function pos(i) { var r = repere(), a = mol().a[i]; return [r.ox + (a[1] - r.cx) * r.u, r.oy + (a[2] - r.cy) * r.u]; }
    // les traits des liaisons : un par doublet liant (2 pour une double, 3 pour une triple)
    function traitsLiaisons() {
      var out = [];
      mol().l.forEach(function (l) {
        var A = pos(l[0]), B = pos(l[1]), dx = B[0] - A[0], dy = B[1] - A[1], n = Math.sqrt(dx * dx + dy * dy), ux = dx / n, uy = dy / n, r = 17;
        for (var k = 0; k < l[2]; k++) {
          var dec = (k - (l[2] - 1) / 2) * 7;
          out.push([A[0] + r * ux - dec * uy, A[1] + r * uy + dec * ux, B[0] - r * ux - dec * uy, B[1] - r * uy + dec * ux]);
        }
      });
      return out;
    }
    function traitsDnl() {
      var out = [];
      mol().a.forEach(function (a, i) {
        var P = pos(i);
        a[3].split('').forEach(function (d) { var u = DIR[d]; out.push([P[0] + 19 * u[0] - 12 * u[1], P[1] + 19 * u[1] - 12 * u[0], P[0] + 19 * u[0] + 12 * u[1], P[1] + 19 * u[1] + 12 * u[0]]); });
      });
      return out;
    }
    var MOL_ATOMES = [], MOL_LIAISONS = [], MOL_DNL = [];
    for (var i = 0; i < 9; i++) (function (i) {
      var t = texte(function () { return mol().a[i] ? pos(i)[0] : 0; }, function () { return mol().a[i] ? pos(i)[1] : 0; }, function () { return mol().a[i] ? mol().a[i][0] : ''; }, C_INK, 21, GRAS);
      t.mvRole = 'mol-atome'; MOL_ATOMES.push(t);
      var l = trait(function () { return traitsLiaisons()[i]; }, C_INK, 3);
      l.mvRole = 'mol-liaison'; MOL_LIAISONS.push(l);
    })(i);
    for (var j = 0; j < 6; j++) (function (j) {
      var d = trait(function () { return traitsDnl()[j]; }, C_INK, 3);
      d.mvRole = 'mol-dnl'; MOL_DNL.push(d);
    })(j);
    function ligneVerif() {
      var m = mol(), c = comptes(m), vus = {};
      return m.a.map(function (a, i) { if (vus[a[0]]) return null; vus[a[0]] = 1; return a[0] + ' : ' + electrons(c.autour[i]) + ' (' + (c.autour[i] === 2 ? 'duet' : 'octet') + ')'; }).filter(Boolean).join('   ·   ');
    }
    function ligneTotal() {
      var c = comptes(mol());
      return 'Électrons de valence : ' + c.ordre.map(function (s) { return (c.nb[s] > 1 ? c.nb[s] + ' × ' : '') + besoin(s).valence; }).join(' + ') + ' = ' + c.valence + ' = 2 × ' + (c.liants + c.nl) + ' doublets';
    }
    var s3Liants = texte(320, 184, function () { var c = comptes(mol()); return doublets(c.liants, 'liant') + (c.liants > 1 ? ' (les liaisons covalentes)' : ' (la liaison covalente)'); }, C_LIANT, 14);
    var s3Nl = texte(320, 158, function () { var c = comptes(mol()); return c.nl ? doublets(c.nl, 'nl') : 'aucun doublet non liant'; }, C_NL, 14);
    var s3Verif = texte(320, 130, ligneVerif, C_INK, 14);
    var s3Total = texte(320, 102, ligneTotal, C_INK, 14);
    s3Liants.mvRole = 's3-liants'; s3Nl.mvRole = 's3-nl'; s3Verif.mvRole = 's3-verif'; s3Total.mvRole = 's3-total';

    // --- Volet 4 : le diagramme d'énergie -------------------------------------------------
    var XD = 400, Y_BAS = 228, Y_HAUT = 352;
    var eAxe = board.create('segment', [[XD, 196], [XD, 392]], { strokeColor: C_GR, strokeWidth: 2, lastArrow: { type: 2, size: 5 }, fixed: true, highlight: false, layer: 3, visible: false });
    var labAxeE = texte(XD, 404, 'énergie', C_GR, 12, FIN);
    var eHaut = board.create('segment', [[XD + 26, Y_HAUT], [XD + 206, Y_HAUT]], { strokeColor: C_INK, strokeWidth: 3, fixed: true, highlight: false, layer: 4, visible: false });
    var eBas = board.create('segment', [[XD + 26, Y_BAS], [XD + 206, Y_BAS]], { strokeColor: C_INK, strokeWidth: 3, fixed: true, highlight: false, layer: 4, visible: false });
    var labHaut = texte(XD + 116, Y_HAUT + 16, 'atomes séparés', C_INK, 13), labBas = texte(XD + 116, Y_BAS - 16, function () { return 'molécule ' + sitE.mol.brute; }, C_INK, 13);
    var eFleche = board.create('segment', [[XD + 60, Y_BAS + 4], [XD + 60, Y_HAUT - 4]], { strokeColor: C_E, strokeWidth: 3, lastArrow: { type: 2, size: 5 }, fixed: true, highlight: false, layer: 5, visible: false });
    var labE = texte(XD + 70, (Y_BAS + Y_HAUT) / 2, 'énergie à fournir', C_E, 13, { anchorX: 'left' });
    eHaut.mvRole = 'niveau-haut'; eBas.mvRole = 'niveau-bas'; eFleche.mvRole = 'fleche-energie'; labHaut.mvRole = 'label-haut'; labBas.mvRole = 'label-bas';
    function nbLiaisonsE() { return comptes(sitE.mol).liants; }
    var e4Compte = texte(320, 156, function () { var n = nbLiaisonsE(); return n + ' liaison' + (n > 1 ? 's' : '') + ' ' + sitE.liaison + ' à rompre   ·   E<sub>' + sitE.liaison + '</sub> = ' + sci(ENERGIES[sitE.liaison]) + ' J'; }, C_LIANT, 14);
    var e4Calcul = texte(320, 122, function () {
      var n = nbLiaisonsE(), E1 = ENERGIES[sitE.liaison];
      return 'E = ' + (n > 1 ? n + ' × E<sub>' + sitE.liaison + '</sub> = ' + n + ' × ' + sci(E1) + ' = ' : 'E<sub>' + sitE.liaison + '</sub> = ') + sci(n * E1) + ' J';
    }, C_INK, 15, ENCADRE);
    e4Compte.mvRole = 'e4-compte'; e4Calcul.mvRole = 'e4-calcul';

    function titreDe() {
      if (volet === 'liaison') return 'Comment deux atomes se lient-ils ?';
      if (volet === 'atome') return 'Combien de liaisons pour ' + ATOMES[sitA].le + ' ?';
      if (volet === 'schema') return 'Le schéma de Lewis ' + deLa(sitS.nom) + ' ' + sitS.brute;
      return 'Rompre les liaisons de ' + sitE.mol.brute;
    }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'liaison') {
        if (depuis('bilan')) return 'Une liaison covalente = un doublet d\'électrons partagé.';
        if (depuis('multiple')) return 'Deux atomes peuvent partager un, deux ou trois doublets.';
        if (depuis('duet')) return 'Le doublet partagé compte pour chacun des deux atomes.';
        if (depuis('trait')) return 'On représente le doublet liant par un trait.';
        if (depuis('commun')) return 'Chaque atome met son électron en commun.';
        if (depuis('atomes')) return 'Deux atomes d\'hydrogène : 1 électron de valence chacun, il leur en manque un.';
        return 'Un atome peut gagner en stabilité sans devenir un ion.';
      }
      if (volet === 'atome') {
        if (depuis('bilan')) return 'Ce que l\'atome portera dans tous les schémas de Lewis.';
        if (depuis('dessin')) return 'Liaisons en bleu, doublets non liants en orange.';
        if (depuis('reste')) return 'Les électrons de valence non engagés se groupent par deux.';
        if (depuis('manque')) return 'Chaque liaison lui apporte un électron de plus.';
        if (depuis('formule')) return 'On compte les électrons de valence.';
        return 'La règle de stabilité fixe le nombre de liaisons.';
      }
      if (volet === 'schema') {
        if (depuis('bilan')) return 'Le schéma de Lewis montre tous les électrons de valence.';
        if (depuis('total')) return 'On retrouve tous les électrons de valence des atomes.';
        if (depuis('verif')) return 'Autour de chaque atome, 2 électrons par trait.';
        if (depuis('nonliants')) return 'Les traits à côté d\'un atome : ses doublets non liants.';
        if (depuis('liaisons')) return 'Les traits entre deux atomes : les doublets liants.';
        return 'Chaque trait représente un doublet, soit 2 électrons.';
      }
      if (depuis('bilan')) return 'Plus l\'énergie de liaison est grande, plus la liaison est solide.';
      if (depuis('calcul')) return 'On multiplie l\'énergie d\'une liaison par le nombre de liaisons.';
      if (depuis('compte')) return 'On compte les liaisons sur le schéma de Lewis.';
      if (depuis('diagramme')) return 'La molécule a moins d\'énergie que ses atomes séparés : elle est plus stable.';
      return 'Rompre une liaison demande de l\'énergie.';
    }
    var labLegende = texte(320, 430, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      var k, c;
      if (volet === 'liaison') return 'Liaison covalente : chaque atome apporte un électron.';
      if (volet === 'atome') { k = besoin(sitA); return sitA + ' : ' + liaisons(k.liaisons) + (k.dnl ? ', ' + doublets(k.dnl, 'nl') : ', pas de doublet non liant') + '.'; }
      if (volet === 'schema') { c = comptes(sitS); return sitS.brute + ' : ' + doublets(c.liants, 'liant') + (c.nl ? ', ' + doublets(c.nl, 'nl') : '') + ', ' + electrons(c.valence) + ' de valence.'; }
      return 'Énergie de liaison : l\'énergie nécessaire pour rompre la liaison.';
    }
    var labLigne1 = texte(320, function () { return volet === 'schema' ? 66 : volet === 'atome' ? 112 : 76; }, ligne1, C_INK, 14, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'liaison', V2 = volet === 'atome', V3 = volet === 'schema', V4 = volet === 'energie';
      // volet 1
      H_ATOMES.forEach(function (h) { var v = V1 && depuis('atomes'); show(h.cercle, v); show(h.sym, v); show(h.el, v); });
      var tr = V1 && depuis('trait');
      show(hG, tr); show(hD, tr); show(hTrait, tr); show(labDoublet, tr);
      show(labDuet, V1 && depuis('duet')); show(labMultiple, V1 && depuis('multiple'));
      // volet 2
      var places = placesAtome(sitA), dessin = V2 && depuis('dessin');
      show(v2Sym, V2);
      BRAS.forEach(function (x) { show(x.li, dessin && places[x.i] === 'liaison'); show(x.nl, dessin && places[x.i] === 'dnl'); });
      show(a2Formule, V2 && depuis('formule')); show(a2Manque, V2 && depuis('manque')); show(a2Reste, V2 && depuis('reste'));
      // volets 3 et 4 : la molécule
      var m = mol(), molVue = (V3 && depuis('schema')) || (V4 && depuis('diagramme')), nL = molVue ? traitsLiaisons().length : 0, nD = molVue ? traitsDnl().length : 0;
      MOL_ATOMES.forEach(function (t, i) { show(t, molVue && i < m.a.length); });
      MOL_LIAISONS.forEach(function (l, i) { show(l, i < nL); attr(l, 'strokeColor', (V3 && depuis('liaisons')) || (V4 && depuis('compte')) ? C_LIANT : C_INK); });
      MOL_DNL.forEach(function (d, i) { show(d, i < nD); attr(d, 'strokeColor', V3 && depuis('nonliants') ? C_NL : C_INK); });
      show(s3Liants, V3 && depuis('liaisons')); show(s3Nl, V3 && depuis('nonliants')); show(s3Verif, V3 && depuis('verif')); show(s3Total, V3 && depuis('total'));
      // volet 4
      var dg = V4 && depuis('diagramme');
      [eAxe, labAxeE, eHaut, eBas, labHaut, labBas, eFleche, labE].forEach(function (o) { show(o, dg); });
      show(e4Compte, V4 && depuis('compte')); show(e4Calcul, V4 && depuis('calcul'));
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
      var h, k, c;
      if (volet === 'liaison') {
        h = '<div class="props-label">La liaison covalente</div>' +
            '<p style="margin:.2rem 0 .5rem">Deux atomes mettent chacun ' + b('un électron') + ' en commun : c\'est un ' + b(col(C_LIANT, 'doublet liant')) + ', représenté par un trait.</p>' +
            '<div class="props-label">Pour H–H</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('duet') ? 'Chaque atome d\'hydrogène est entouré de 2 électrons : ' + b('duet') + '.' : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'atome') {
        k = besoin(sitA);
        h = '<div class="props-label">La méthode</div>' +
            '<p style="margin:.2rem 0 .5rem">Nombre de liaisons = électrons ' + b('manquants') + ' pour le duet ou l\'octet. Le reste des électrons de valence se groupe en ' + b(col(C_NL, 'doublets non liants')) + '.</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('reste') ? b(col(C_X, ligne1())) : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'schema') {
        c = comptes(sitS);
        h = '<div class="props-label">Lire le schéma</div>' +
            '<p style="margin:.2rem 0 .5rem">Trait ' + b(col(C_LIANT, 'entre deux atomes')) + ' : doublet liant. Trait ' + b(col(C_NL, 'à côté d\'un atome')) + ' : doublet non liant. Chaque trait compte 2 électrons.</p>' +
            '<div class="props-label">Le compte</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('nonliants') ? b(col(C_X, doublets(c.liants, 'liant') + ', ' + (c.nl ? doublets(c.nl, 'nl') : 'aucun doublet non liant'))) + (fini('total') ? ' : ' + electrons(c.valence) + ' de valence.' : '.') : 'Lance l\'animation.') + '</p>';
      } else {
        h = '<div class="props-label">L\'énergie de liaison</div>' +
            '<p style="margin:.2rem 0 .5rem">C\'est l\'énergie qu\'il faut ' + b('fournir') + ' pour rompre une liaison. Pour toute la molécule : on additionne.</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('calcul') ? b(col(C_X, 'E = ' + sci(nbLiaisonsE() * ENERGIES[sitE.liaison]) + ' J')) + ' pour ' + sitE.mol.nom + '.' : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, atomes: {}, schemas: {}, energies: {} }, rangees = {};
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset lew-volet' + (v.cle === volet ? ' active' : ''); });
      LISTE_ATOMES.forEach(function (s) { chips.atomes[s].className = 'ineq-preset lew-atome' + (s === sitA ? ' active' : ''); });
      LISTE_SCHEMAS.forEach(function (m) { chips.schemas[m.cle].className = 'ineq-preset lew-schema' + (m === sitS ? ' active' : ''); });
      LISTE_ENERGIES.forEach(function (e) { chips.energies[e.cle].className = 'ineq-preset lew-energie' + (e === sitE ? ' active' : ''); });
      rangees.atomes.style.display = volet === 'atome' ? '' : 'none';
      rangees.schemas.style.display = volet === 'schema' ? '' : 'none';
      rangees.energies.style.display = volet === 'energie' ? '' : 'none';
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
    var rowVolets = rangee('lew-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rangees.atomes = rangee('lew-atomes'); intitule(rangees.atomes, 'L\'atome :');
    LISTE_ATOMES.forEach(function (s) { pastille(rangees.atomes, chips.atomes, s, s + ' (Z = ' + ATOMES[s].Z + ')', function () { sitA = s; lancer(); }); });
    rangees.schemas = rangee('lew-schemas'); intitule(rangees.schemas, 'La molécule :');
    LISTE_SCHEMAS.forEach(function (m) { pastille(rangees.schemas, chips.schemas, m.cle, m.chip, function () { sitS = m; lancer(); }); });
    rangees.energies = rangee('lew-energies'); intitule(rangees.energies, 'La molécule :');
    LISTE_ENERGIES.forEach(function (e) { pastille(rangees.energies, chips.energies, e.cle, e.mol.chip, function () { sitE = e; lancer(); }); });
    [rowVolets, rangees.atomes, rangees.schemas, rangees.energies].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
