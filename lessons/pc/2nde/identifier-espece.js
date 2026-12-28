/*
 * Identifier une espèce chimique (2nde, physique-chimie).
 *
 * Chaque espèce chimique a ses propres caractéristiques : on l'identifie en
 * les mesurant, ou par un test chimique. Trois volets :
 *
 *  1. MASSE VOLUMIQUE ET DENSITÉ. ρ(X) = m(X) ÷ V(X), en g/mL ou en g/L ;
 *     d = ρ(X) ÷ ρ(eau) pour un liquide ou un solide, d = ρ(gaz) ÷ ρ(air)
 *     pour un gaz, sans unité. Quatre calculs pas à pas.
 *
 *  2. IDENTIFIER PAR LES GRANDEURS PHYSIQUES. Un liquide inconnu, un tableau
 *     de cinq espèces : chaque mesure (masse volumique, température
 *     d'ébullition, miscibilité avec l'eau) élimine des candidats.
 *
 *  3. LES TESTS CHIMIQUES. L'eau (sulfate de cuivre anhydre), le dioxyde de
 *     carbone (eau de chaux), le dihydrogène (allumette, « pop »), le
 *     dioxygène (bûchette incandescente).
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, la situation, la phase et son avancement) que
 * refresh() traduit en attributs AVANT board.update(). Chaque étape pose un
 * état absolu.
 */
MathsView.register({
  id: 'identifier-espece',
  title: 'Identifier une espèce chimique',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Corps purs et mélanges',
  exercices: ['pc-identifier-espece'],
  theme: 'Masse volumique, densité, température de changement d\'état, solubilité, tests chimiques de l\'eau, du dioxyde de carbone, du dihydrogène et du dioxygène',
  description:
    'Chaque espèce chimique a ses propres <strong>caractéristiques physiques</strong> (masse volumique, températures de changement d\'état, solubilité). ' +
    'On l\'identifie en les mesurant, ou grâce à un <strong>test chimique</strong>.' +
    '<br>Trois volets. <strong>Masse volumique et densité</strong> : les calculs. <strong>Identifier par les mesures</strong> : ' +
    'un liquide inconnu et un tableau de candidats. <strong>Les tests chimiques</strong> : l\'eau et trois gaz.' +
    '<br>Choisis un volet et un exemple, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Masse volumique.</strong> ρ(X) = m(X) ÷ V(X) : la masse de l\'espèce X divisée par le volume qu\'elle occupe. ' +
    'En g/mL si m est en g et V en mL ; en g/L si V est en L. Rappel : 1 mL = 1 cm³.</li>' +
    '<li>À 20 °C : ρ(eau) = 1,0 g/mL = 1,0 × 10³ g/L ; ρ(air) = 1,3 g/L.</li>' +
    '<li><strong>Densité d\'un liquide ou d\'un solide.</strong> d = ρ(X) ÷ ρ(eau). <strong>Densité d\'un gaz.</strong> d = ρ(gaz) ÷ ρ(air). ' +
    'Les deux masses volumiques dans la même unité : la densité <strong>n\'a pas d\'unité</strong>.</li>' +
    '<li>Un liquide non miscible à l\'eau de densité inférieure à 1 reste au-dessus de l\'eau ; un gaz de densité supérieure à 1 est plus dense que l\'air.</li>' +
    '<li><strong>Identifier par les grandeurs physiques.</strong> On mesure une masse volumique, une température d\'ébullition ou de fusion, ' +
    'une solubilité, et on compare aux valeurs des tables. Une seule grandeur ne suffit pas toujours.</li>' +
    '<li><strong>Tests chimiques.</strong> ' +
    '<strong>Eau</strong> : le sulfate de cuivre anhydre, blanc, devient bleu. ' +
    '<strong>Dioxyde de carbone</strong> : l\'eau de chaux se trouble. ' +
    '<strong>Dihydrogène</strong> : une détonation (« pop ») à l\'approche d\'une allumette enflammée. ' +
    '<strong>Dioxygène</strong> : une bûchette incandescente se rallume.</li>' +
    '<li>Pour revoir la mesure d\'une masse volumique : la leçon de 5ème « La masse volumique ».</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Identifier une espèce chimique',
    figures: [{
      legende: 'Non miscible à l\'eau et moins dense : le cyclohexane reste au-dessus.',
      boundingbox: [-1, 11, 15, -1],
      keepaspectratio: false,
      largeur: 56, hauteur: 40,
      dessine: function (board) {
        function zone(y0, y1, col) { board.create('curve', [[0.1, 7.9, 7.9, 0.1, 0.1], [y0, y0, y1, y1, y0]], { strokeWidth: 0, fillColor: col, fillOpacity: 0.8, fixed: true, highlight: false }); }
        function t(x, y, txt) { board.create('text', [x, y, txt], { anchorX: 'left', anchorY: 'middle', fontSize: 9, color: '#1e293b', cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false }); }
        zone(0.1, 4, '#bae6fd'); zone(4, 7, '#fde68a');
        board.create('curve', [[0, 0, 8, 8], [10, 0, 0, 10]], { strokeColor: '#1e293b', strokeWidth: 1.6, fixed: true, highlight: false });
        t(8.5, 5.5, 'cyclohexane'); t(8.5, 4.4, 'd = 0,78'); t(8.5, 2.2, 'eau'); t(8.5, 1.1, 'd = 1');
      }
    }],
    points: [
      '<b>Masse volumique</b> : \\( \\rho(X) = \\dfrac{m(X)}{V(X)} \\), en g/mL ou en g/L. \\( \\rho_{eau} = 1{,}0 \\) g/mL ; \\( \\rho_{air} = 1{,}3 \\) g/L.',
      '<b>Densité</b>, sans unité : \\( d = \\dfrac{\\rho(X)}{\\rho_{eau}} \\) (liquide, solide) ; \\( d = \\dfrac{\\rho(X)}{\\rho_{air}} \\) (gaz).',
      '<b>Identifier</b> : comparer aux tables la masse volumique, les températures de changement d\'état, la solubilité.',
      '<b>Tests</b> — eau : le sulfate de cuivre anhydre bleuit · CO₂ : l\'eau de chaux se trouble · H₂ : « pop » à la flamme · O₂ : rallume une bûchette incandescente.'
    ],
    exemples: [
      '0,40 L = 400 mL d\'acétone : \\( m = \\rho \\times V = 0{,}79 \\times 400 = 316 \\) g.',
      'Densité du cyclohexane : \\( d = 0{,}78 \\div 1{,}0 = 0{,}78 \\), sans unité.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    // volet 1 : une mesure (éprouvette sur une balance) ou une densité (deux couches)
    var RHOS = [
      { cle: 'rho', type: 'mesure', court: 'masse volumique de l\'éthanol', nom: '50 mL d\'éthanol pèsent 39,5 g : quelle masse volumique ?', c: '#ddd6fe', niveau: 110,
        masse: '39,5 g', masseDes: 'donnees', vol: 'V = 50 mL', def: 'ρ(X) = m(X) ÷ V(X)', donnees: 'm = 39,5 g   ·   V = 50 mL',
        l: ['ρ(éthanol) = m ÷ V', 'ρ(éthanol) = 39,5 ÷ 50', 'ρ(éthanol) = 0,79 g/mL'], bilan: '1 mL d\'éthanol pèse 0,79 g : c\'est moins que 1 mL d\'eau (1,0 g).' },
      { cle: 'm', type: 'mesure', court: 'masse d\'acétone', nom: 'Quelle est la masse de 0,40 L d\'acétone ?', c: '#fde68a', niveau: 160,
        masse: '316 g', masseDes: 'resultat', vol: 'V = 0,40 L', def: 'ρ(X) = m(X) ÷ V(X)', donnees: 'ρ(acétone) = 0,79 g/mL   ·   V = 0,40 L',
        l: ['0,40 L = 400 mL', 'm = ρ(acétone) × V', 'm = 0,79 × 400 = 316 g'], bilan: 'ρ est en g/mL : le volume doit être en mL.' },
      { cle: 'd', type: 'densite', court: 'densité du cyclohexane', nom: 'Quelle est la densité du cyclohexane ?', def: 'd = ρ(X) ÷ ρ(eau)',
        donnees: 'ρ(cyclohexane) = 0,78 g/mL   ·   ρ(eau) = 1,0 g/mL', l: ['d = ρ(cyclohexane) ÷ ρ(eau)', 'd = 0,78 ÷ 1,0', 'd = 0,78 (sans unité)'],
        bas: { nom: 'eau', c: '#bae6fd' }, haut: { nom: 'cyclohexane', c: '#fde68a' }, bilan: 'd est inférieure à 1 : le cyclohexane, non miscible à l\'eau, reste au-dessus.' },
      { cle: 'gaz', type: 'densite', gaz: true, court: 'densité d\'un gaz', nom: 'Quelle est la densité du dioxyde de carbone ?', def: 'd = ρ(gaz) ÷ ρ(air)',
        donnees: 'ρ(CO₂) = 1,95 g/L   ·   ρ(air) = 1,3 g/L', l: ['d = ρ(CO₂) ÷ ρ(air)', 'd = 1,95 ÷ 1,3', 'd = 1,5 (sans unité)'],
        bas: { nom: 'CO₂', c: '#cbd5e1' }, haut: { nom: 'air', c: '#e0e7ff' }, bilan: 'd est supérieure à 1 : le dioxyde de carbone, plus dense que l\'air, reste au fond.' }
    ];
    // volet 2 : le tableau des candidats et, pour chaque liquide inconnu, deux critères
    var TABLE = [
      { nom: 'eau', le: 'l\'eau', rho: '1,00', teb: 100, misc: '—' },
      { nom: 'éthanol', le: 'l\'éthanol', rho: '0,79', teb: 78, misc: 'oui' },
      { nom: 'acétone', le: 'l\'acétone', rho: '0,79', teb: 56, misc: 'oui' },
      { nom: 'cyclohexane', le: 'le cyclohexane', rho: '0,78', teb: 81, misc: 'non' },
      { nom: 'glycérol', le: 'le glycérol', rho: '1,26', teb: 290, misc: 'oui' }
    ];
    var PHYS = [
      { cle: 'A', court: 'liquide A', nom: 'Le liquide A, incolore : quelle espèce ?',
        crit: [{ type: 'rho', mesure: 'm = 39,5 g   ·   V = 50 mL', valeur: 'ρ = 39,5 ÷ 50 = 0,79 g/mL', val: '0,79' }, { type: 'teb', mesure: 'On le chauffe jusqu\'à l\'ébullition.', valeur: 'T éb = 56 °C', val: 56 }],
        bilan: 'La masse volumique ne suffisait pas : il a fallu une deuxième grandeur.' },
      { cle: 'B', court: 'liquide B', nom: 'Le liquide B, incolore et visqueux : quelle espèce ?',
        crit: [{ type: 'rho', mesure: 'm = 25,2 g   ·   V = 20 mL', valeur: 'ρ = 25,2 ÷ 20 = 1,26 g/mL', val: '1,26' }, { type: 'teb', mesure: 'On le chauffe jusqu\'à l\'ébullition.', valeur: 'T éb = 290 °C', val: 290 }],
        bilan: 'La masse volumique suffisait ; la température d\'ébullition confirme.' },
      { cle: 'C', court: 'liquide C', nom: 'Le liquide C, incolore : quelle espèce ?',
        crit: [{ type: 'misc', mesure: 'On l\'agite avec de l\'eau.', valeur: 'Deux phases : non miscible', val: 'non' }, { type: 'rho', mesure: 'm = 15,6 g   ·   V = 20 mL', valeur: 'ρ = 15,6 ÷ 20 = 0,78 g/mL', val: '0,78' }],
        bilan: 'La miscibilité avec l\'eau, une solubilité, aide aussi à identifier.' }
    ];
    // volet 3 : les quatre tests ; le contenu change ou non de couleur, l'outil avance de loin à pres
    var TESTS = [
      { cle: 'eau', court: 'l\'eau', nom: 'Le test de l\'eau', coupelle: true, etiquette: 'sulfate de cuivre anhydre', cont: [104, 236, 192, 204], avant: '#f1f5f9', apres: '#3b82f6', opacite: 1,
        loin: [170, 330], pres: [170, 250], queue: [0, 80], pointe: { c: '#38bdf8', t: 4 }, pointeApres: null, verre: true,
        materiel: 'du sulfate de cuivre anhydre, blanc', action: 'On dépose une goutte du liquide à tester sur le solide.', observation: 'Le solide devient bleu.', conclusion: 'Le liquide contient de l\'eau H₂O.',
        bilan: 'Sans eau, le sulfate de cuivre anhydre reste blanc : le test est négatif.' },
      { cle: 'co2', court: 'le dioxyde de carbone', nom: 'Le test du dioxyde de carbone', etiquette: 'eau de chaux', cont: [152, 188, 162, 270], avant: '#e0f2fe', apres: '#94a3b8', opacite: 0.9,
        loin: [172, 345], pres: [172, 200], queue: [12, 170], pointe: null, pointeApres: null, bulles: true, verre: true,
        materiel: 'de l\'eau de chaux, limpide', action: 'On fait barboter le gaz à tester dans l\'eau de chaux.', observation: 'L\'eau de chaux se trouble.', conclusion: 'Le gaz est du dioxyde de carbone CO₂.',
        bilan: 'Le trouble est un solide blanc qui se forme dans le liquide.' },
      { cle: 'h2', court: 'le dihydrogène', nom: 'Le test du dihydrogène', etiquette: 'gaz à tester', cont: [152, 188, 162, 338], avant: '#fef3c7', apres: '#fef3c7', opacite: 0.5,
        loin: [270, 392], pres: [176, 352], queue: [55, 22], pointe: { c: '#f97316', t: 6 }, pointeApres: { c: '#f97316', t: 6 }, effet: 'POP !',
        materiel: 'une allumette enflammée', action: 'On approche l\'allumette de l\'ouverture du tube.', observation: 'Une détonation : « pop ».', conclusion: 'Le gaz est du dihydrogène H₂.',
        bilan: 'Le dihydrogène est explosif : on ne teste que de petites quantités.' },
      { cle: 'o2', court: 'le dioxygène', nom: 'Le test du dioxygène', etiquette: 'gaz à tester', cont: [152, 188, 162, 338], avant: '#fee2e2', apres: '#fee2e2', opacite: 0.5,
        loin: [270, 392], pres: [172, 300], queue: [14, 90], pointe: { c: '#dc2626', t: 3 }, pointeApres: { c: '#f59e0b', t: 9 },
        materiel: 'une bûchette incandescente', action: 'On introduit la bûchette, sans flamme, dans le tube.', observation: 'La bûchette se rallume.', conclusion: 'Le gaz est du dioxygène O₂.',
        bilan: 'Le dioxygène entretient les combustions.' }
    ];
    var VOLETS = [{ cle: 'rho', nom: '1 · Masse volumique et densité' }, { cle: 'phys', nom: '2 · Identifier par les mesures' }, { cle: 'tests', nom: '3 · Les tests chimiques' }];
    var DUREE = { schema: 1100, donnees: 800, ligneA: 900, ligneB: 900, resultat: 1000, bilan: 900, mesure1: 900, valeur1: 900, tri1: 1000, mesure2: 900, valeur2: 900, tri2: 1000,
                  materiel: 900, action: 1400, observation: 1000, conclusion: 900 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_T = '#1d4ed8', C_INK = '#1e293b', C_GR = '#64748b', C_X = '#7c3aed';
    var R_NEUTRE = '#ffffff', R_CANDIDAT = '#fef08a', R_ELIMINE = '#e2e8f0', R_TROUVE = '#86efac';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'rho', phase = 'repos', frac = 0;
    var sitR = RHOS[0], sitP = PHYS[0], sitT = TESTS[0];
    function seq() {
      if (volet === 'rho') return ['repos', 'schema', 'donnees', 'ligneA', 'ligneB', 'resultat', 'bilan'];
      if (volet === 'phys') return ['repos', 'mesure1', 'valeur1', 'tri1', 'mesure2', 'valeur2', 'tri2', 'bilan'];
      return ['repos', 'materiel', 'action', 'observation', 'conclusion', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    function av(ph) { var i = idx(ph); return i <= 0 ? 0 : rang() > i ? 1 : phase === ph ? frac : 0; }
    // volet 2 : une ligne du tableau passe-t-elle le critère ?
    function garde(ligne, c) { return c.type === 'rho' ? ligne.rho === c.val : c.type === 'teb' ? ligne.teb === c.val : ligne.misc === c.val; }
    function etatLigne(ligne) {
      var g1 = garde(ligne, sitP.crit[0]), g2 = garde(ligne, sitP.crit[1]);
      if (fini('tri2')) return g1 && g2 ? R_TROUVE : R_ELIMINE;
      if (fini('tri1')) return g1 ? R_CANDIDAT : R_ELIMINE;
      return R_NEUTRE;
    }
    function trouve() { var r = TABLE.filter(function (l) { return garde(l, sitP.crit[0]) && garde(l, sitP.crit[1]); }); return r.length === 1 ? r[0] : null; }
    function restants(n) { return TABLE.filter(function (l) { return garde(l, sitP.crit[0]) && (n < 2 || garde(l, sitP.crit[1])); }); }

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
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };

    // --- Volet 1 : l'éprouvette sur la balance, ou le bécher à deux couches ------------
    var rb = rect(50, 210, 150, 180);
    var BALANCE = courbe(rb[0], rb[1], { strokeWidth: 1.6, fillColor: '#cbd5e1', fillOpacity: 1, layer: 3 });
    var labBalance = texte(130, 165, function () { return fini(sitR.masseDes || 'donnees') ? (sitR.masse || '') : '? g'; }, C_INK, 14, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f8fafc;padding:1px 8px;border-radius:4px' });
    labBalance.mvRole = 'balance';
    var EPROUVETTE = courbe([108, 108, 152, 152], [372, 181, 181, 372], { strokeWidth: 2.2 });
    var LIQUIDE = plein([0], [0], '#ddd6fe', 0.9, 2);
    LIQUIDE.updateDataArray = function () { var h = (sitR.niveau || 0) * av('schema'), r = rect(110, 150, 183, 183 + h); this.dataX = r[0]; this.dataY = r[1]; };
    var labVolume = texte(160, function () { return 183 + (sitR.niveau || 0); }, function () { return '← ' + (sitR.vol || ''); }, C_GR, 12, { anchorX: 'left' });
    labVolume.mvRole = 'volume';
    var BECHER = courbe([50, 50, 210, 210], [332, 150, 150, 332], { strokeWidth: 2.4 });
    var rBas = rect(52, 208, 152, 235), rHaut = rect(52, 208, 235, 300);
    var COUCHE_BAS = plein(rBas[0], rBas[1], '#e2e8f0', 0.85, 2), COUCHE_HAUT = plein(rHaut[0], rHaut[1], '#e2e8f0', 0.85, 2);
    var labBas = texte(130, 193, function () { return fini('resultat') && sitR.bas ? sitR.bas.nom : '?'; }, C_INK, 13);
    var labHaut = texte(130, 267, function () { return fini('resultat') && sitR.haut ? sitR.haut.nom : '?'; }, C_INK, 13);
    labBas.mvRole = 'couche-bas'; labHaut.mvRole = 'couche-haut';
    var labDef = texte(460, 396, function () { return sitR.def; }, C_T, 14);
    labDef.mvRole = 'definition';
    var labDonnees = texte(460, 350, function () { return sitR.donnees; }, C_INK, 13);
    var labA = texte(460, 304, function () { return sitR.l[0]; }, C_INK, 15), labB = texte(460, 262, function () { return sitR.l[1]; }, C_INK, 15);
    var labR = texte(460, 216, function () { return sitR.l[2]; }, C_INK, 16, ENCADRE);
    labDonnees.mvRole = 'donnees'; labA.mvRole = 'ligne-a'; labB.mvRole = 'ligne-b'; labR.mvRole = 'resultat';

    // --- Volet 2 : le liquide inconnu, ses mesures, le tableau des candidats -----------
    var FLACON = courbe([100, 100, 150, 150], [400, 352, 352, 400], { strokeWidth: 2 });
    var rf = rect(102, 148, 354, 388), FLACON_FOND = plein(rf[0], rf[1], '#e0f2fe', 0.9, 2);
    var labFlacon = texte(125, 371, function () { return sitP.cle + ' ?'; }, C_INK, 13);
    var MESURES = [0, 1].map(function (k) {
      var m = texte(125, 322 - 74 * k, function () { return (k ? '② ' : '① ') + sitP.crit[k].mesure; }, C_GR, 12, FIN);
      var v = texte(125, 296 - 74 * k, function () { return sitP.crit[k].valeur; }, C_INK, 13);
      m.mvRole = 'mesure'; v.mvRole = 'valeur'; m.mvK = v.mvK = k;
      return { m: m, v: v };
    });
    var COLS = [{ x: 262, t: 'espèce', ancre: 'left' }, { x: 420, t: 'ρ (g/mL)', type: 'rho' }, { x: 500, t: 'T éb (°C)', type: 'teb' }, { x: 580, t: 'miscible à l\'eau', type: 'misc' }];
    var ENTETES = COLS.map(function (c) { var t = texte(c.x, 374, c.t, C_GR, 12, { anchorX: c.ancre || 'middle' }); t.mvType = c.type || ''; return t; });
    var LIGNES = TABLE.map(function (ligne, k) {
      var y = 342 - 30 * k, r = rect(254, 630, y - 14, y + 14);
      var fond = courbe(r[0], r[1], { strokeColor: '#cbd5e1', strokeWidth: 1, fillColor: R_NEUTRE, fillOpacity: 1, layer: 2 });
      fond.mvRole = 'rang'; fond.mvK = k;
      var cellules = [ligne.nom, ligne.rho, String(ligne.teb), ligne.misc].map(function (v, j) {
        var t = texte(COLS[j].x, y, v, C_INK, 13, { anchorX: COLS[j].ancre || 'middle' });
        t.mvRole = 'cellule'; t.mvK = k; t.mvCol = j;
        return t;
      });
      return { ligne: ligne, fond: fond, cellules: cellules };
    });

    // --- Volet 3 : le récipient, son contenu, l'outil qu'on approche --------------------
    var TUBE = courbe([150, 150, 190, 190], [340, 160, 160, 340], { strokeWidth: 2.4 });
    var COUPELLE = courbe([100, 100, 240, 240], [215, 190, 190, 215], { strokeWidth: 2.4 });
    var CONTENU = plein([0], [0], '#fff', 1, 2);
    CONTENU.updateDataArray = function () { var c = sitT.cont, r = rect(c[0], c[1], c[2], c[3]); this.dataX = r[0]; this.dataY = r[1]; };
    CONTENU.mvRole = 'contenu';
    function pointeXY() { var p = av('action'); return [sitT.loin[0] + (sitT.pres[0] - sitT.loin[0]) * p, sitT.loin[1] + (sitT.pres[1] - sitT.loin[1]) * p]; }
    var TIGE = courbe([0, 0], [0, 0], { strokeColor: '#92400e', strokeWidth: 3, layer: 5 });
    TIGE.updateDataArray = function () { var p = pointeXY(); this.dataX = [p[0], p[0] + sitT.queue[0]]; this.dataY = [p[1], p[1] + sitT.queue[1]]; };
    var POINTE = board.create('point', [function () { return pointeXY()[0]; }, function () { return pointeXY()[1]; }],
      { name: '', size: 4, fillColor: '#f97316', strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false, layer: 6, visible: false });
    POINTE.mvRole = 'pointe';
    var BULLES = [[166, 216], [178, 232], [164, 246], [176, 258]].map(function (p) {
      var o = board.create('point', p, { name: '', size: 3, fillColor: '#fff', strokeColor: C_GR, strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false, layer: 6, visible: false });
      o.mvRole = 'bulle';
      return o;
    });
    var labEffet = texte(100, 372, function () { return sitT.effet || ''; }, '#dc2626', 22, { cssStyle: 'font-weight:900;white-space:nowrap' });
    labEffet.mvRole = 'effet';
    var labEtiquette = texte(170, function () { return sitT.coupelle ? 172 : 142; }, function () { return sitT.etiquette; }, C_GR, 12, FIN);
    var T_X = 470;
    var labOnUtilise = texte(T_X, 372, 'On utilise', C_GR, 12, FIN), labMateriel = texte(T_X, 350, function () { return sitT.materiel; }, C_INK, 14);
    var labOnObserve = texte(T_X, 310, 'On observe', C_GR, 12, FIN), labObservation = texte(T_X, 288, function () { return sitT.observation; }, C_INK, 15);
    var labOnConclut = texte(T_X, 248, 'On conclut', C_GR, 12, FIN), labConclusion = texte(T_X, 224, function () { return sitT.conclusion; }, C_INK, 15, ENCADRE);
    labMateriel.mvRole = 'materiel'; labObservation.mvRole = 'observation'; labConclusion.mvRole = 'conclusion';

    // --- Les lignes de texte ------------------------------------------------------
    var titre = texte(320, 456, function () { return volet === 'rho' ? sitR.nom : volet === 'phys' ? sitP.nom : sitT.nom; }, C_INK, 19, { cssStyle: 'font-weight:800;white-space:nowrap' });
    titre.mvRole = 'titre';
    var QUOI = { rho: 'la masse volumique', teb: 'la température d\'ébullition', misc: 'la miscibilité avec l\'eau' };
    function legende() {
      if (volet === 'rho') {
        var dens = sitR.type === 'densite';
        if (depuis('bilan')) return 'On relit le résultat.';
        if (depuis('resultat')) return dens ? 'Un quotient de deux grandeurs de même unité : la densité n\'a pas d\'unité.' : 'On calcule, sans oublier l\'unité.';
        if (depuis('ligneB')) return sitR.cle === 'm' ? 'On isole la masse : m = ρ × V.' : 'On remplace par les valeurs.';
        if (depuis('ligneA')) return sitR.cle === 'm' ? 'On met d\'abord le volume dans l\'unité de ρ : 1 L = 1 000 mL.' : 'On écrit la relation.';
        if (depuis('donnees')) return 'On repère les données, avec leurs unités.';
        if (depuis('schema')) return dens ? (sitR.gaz ? 'Deux gaz dans un récipient ouvert : lequel reste au fond ?' : 'Deux liquides non miscibles : lequel reste au-dessus ?') : 'Une éprouvette graduée donne le volume, une balance la masse.';
        return dens ? 'La densité compare une espèce à l\'eau (liquide, solide) ou à l\'air (gaz).' : 'La masse volumique : la masse d\'une espèce divisée par son volume.';
      }
      if (volet === 'phys') {
        if (depuis('bilan')) return 'Les mesures concordent avec une seule ligne du tableau.';
        if (depuis('tri2')) return 'On élimine encore : il ne reste qu\'un candidat.';
        if (depuis('valeur2')) return 'On relève le résultat de la deuxième mesure.';
        if (depuis('mesure2')) return 'Deuxième mesure : ' + QUOI[sitP.crit[1].type] + '.';
        if (depuis('tri1')) return 'On élimine les espèces qui ne correspondent pas : ' + (restants(1).length > 1 ? 'il reste ' + restants(1).length + ' candidats.' : 'il reste un candidat.');
        if (depuis('valeur1')) return 'On relève le résultat de la première mesure.';
        if (depuis('mesure1')) return 'Première mesure : ' + QUOI[sitP.crit[0].type] + '.';
        return 'On compare les mesures aux valeurs des tables.';
      }
      if (depuis('bilan')) return 'Un test chimique met en évidence une espèce précise.';
      if (depuis('conclusion')) return 'Le test est positif : on nomme l\'espèce.';
      if (depuis('observation')) return 'On note ce qu\'on observe.';
      if (depuis('action')) return sitT.action;
      if (depuis('materiel')) return 'On prépare le réactif du test.';
      return 'À chaque espèce son test caractéristique.';
    }
    var labLegende = texte(320, 428, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'rho') return sitR.bilan;
      if (volet === 'tests') return sitT.bilan;
      var t = trouve();
      return t ? 'Le liquide ' + sitP.cle + ', c\'est ' + t.le + '.' : 'Les mesures ne désignent pas une seule espèce.';
    }
    var labLigne1 = texte(320, function () { return volet === 'phys' ? 164 : 80; }, ligne1, C_INK, 15, ENCADRE);
    var labLigne2 = texte(320, 126, function () { return volet === 'phys' ? sitP.bilan : ''; }, C_T, 14);
    labLigne1.mvRole = 'ligne1'; labLigne2.mvRole = 'ligne2';

    function refresh() {
      var V1 = volet === 'rho', V2 = volet === 'phys', V3 = volet === 'tests';
      // volet 1
      var mes = V1 && sitR.type === 'mesure', dens = V1 && sitR.type === 'densite', su = dens && fini('resultat');
      [BALANCE, labBalance, EPROUVETTE, LIQUIDE].forEach(function (o) { show(o, mes); });
      attr(LIQUIDE, 'fillColor', sitR.c || '#ddd6fe');
      show(labVolume, mes && depuis('donnees'));
      [BECHER, COUCHE_BAS, COUCHE_HAUT].forEach(function (o) { show(o, dens && depuis('schema')); });
      attr(COUCHE_BAS, 'fillColor', su ? sitR.bas.c : '#e2e8f0'); attr(COUCHE_HAUT, 'fillColor', su ? sitR.haut.c : '#e2e8f0');
      show(labBas, dens && depuis('schema')); show(labHaut, dens && depuis('schema'));
      show(labDef, V1); show(labDonnees, V1 && depuis('donnees')); show(labA, V1 && depuis('ligneA')); show(labB, V1 && depuis('ligneB')); show(labR, V1 && depuis('resultat'));
      // volet 2
      [FLACON, FLACON_FOND, labFlacon].forEach(function (o) { show(o, V2); });
      MESURES.forEach(function (c, k) { show(c.m, V2 && depuis('mesure' + (k + 1))); show(c.v, V2 && depuis('valeur' + (k + 1))); });
      ENTETES.forEach(function (t) {
        show(t, V2);
        var actif = V2 && ((depuis('mesure1') && t.mvType === sitP.crit[0].type) || (depuis('mesure2') && t.mvType === sitP.crit[1].type));
        attr(t, 'color', actif ? C_T : C_GR);
      });
      LIGNES.forEach(function (L) {
        var e = V2 ? etatLigne(L.ligne) : R_NEUTRE;
        show(L.fond, V2); attr(L.fond, 'fillColor', e);
        L.cellules.forEach(function (t) { show(t, V2); attr(t, 'color', e === R_ELIMINE ? '#94a3b8' : C_INK); });
      });
      // volet 3
      var obs = V3 && depuis('observation');
      show(TUBE, V3 && !sitT.coupelle); show(COUPELLE, V3 && !!sitT.coupelle);
      show(CONTENU, V3); attr(CONTENU, 'fillColor', obs ? sitT.apres : sitT.avant); attr(CONTENU, 'fillOpacity', sitT.opacite);
      show(labEtiquette, V3);
      show(TIGE, V3 && depuis('materiel')); attr(TIGE, 'strokeColor', sitT.verre ? '#64748b' : '#92400e');
      var pt = obs ? sitT.pointeApres : sitT.pointe;
      show(POINTE, V3 && depuis('materiel') && !!pt);
      if (pt) { attr(POINTE, 'fillColor', pt.c); attr(POINTE, 'size', pt.t); }
      BULLES.forEach(function (o) { show(o, V3 && !!sitT.bulles && fini('action')); });
      show(labEffet, obs && !!sitT.effet);
      show(labOnUtilise, V3 && depuis('materiel')); show(labMateriel, V3 && depuis('materiel'));
      show(labOnObserve, obs); show(labObservation, obs);
      show(labOnConclut, V3 && depuis('conclusion')); show(labConclusion, V3 && depuis('conclusion'));
      // les lignes
      show(labLigne1, V2 ? fini('tri2') : depuis('bilan'));
      show(labLigne2, V2 && depuis('bilan'));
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
      if (volet === 'rho') {
        h = '<div class="props-label">Les relations</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b('ρ(X) = m(X) ÷ V(X)') + ', en g/mL ou en g/L. ' + b('d = ρ(X) ÷ ρ(eau)') + ' pour un liquide ou un solide, ' + b('d = ρ(gaz) ÷ ρ(air)') + ' pour un gaz : la densité n\'a pas d\'unité.</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('resultat') ? b(col(C_X, sitR.l[2])) + (fini('bilan') ? '<br>' + sitR.bilan : '') : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'phys') {
        h = '<div class="props-label">La méthode</div>' +
            '<p style="margin:.2rem 0 .5rem">On mesure des grandeurs physiques du liquide inconnu et on les compare à celles des espèces connues. Chaque mesure élimine des candidats.</p>' +
            '<div class="props-label">Les candidats</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (fini('tri1') ? restants(fini('tri2') ? 2 : 1).map(function (l) { return b(l.nom); }).join(', ') + '.' : 'Les cinq espèces du tableau.') + '</p>' +
            '<div class="props-label">La conclusion</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('tri2') ? b(col(C_X, ligne1())) + (fini('bilan') ? '<br>' + sitP.bilan : '') : '…') + '</p>';
      } else {
        h = '<div class="props-label">Le test</div>' +
            '<p style="margin:.2rem 0 .5rem">On utilise ' + b(sitT.materiel) + '. ' + sitT.action + '</p>' +
            '<div class="props-label">L\'observation</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (fini('observation') ? b(sitT.observation) : 'Lance l\'animation.') + '</p>' +
            '<div class="props-label">La conclusion</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('conclusion') ? b(col(C_X, sitT.conclusion)) + (fini('bilan') ? '<br>' + sitT.bilan : '') : '…') + '</p>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, rhos: {}, phys: {}, tests: {} }, rangees = {};
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset ide-volet' + (v.cle === volet ? ' active' : ''); });
      RHOS.forEach(function (e) { chips.rhos[e.cle].className = 'ineq-preset ide-rho' + (e === sitR ? ' active' : ''); });
      PHYS.forEach(function (e) { chips.phys[e.cle].className = 'ineq-preset ide-phys' + (e === sitP ? ' active' : ''); });
      TESTS.forEach(function (e) { chips.tests[e.cle].className = 'ineq-preset ide-test' + (e === sitT ? ' active' : ''); });
      rangees.rhos.style.display = volet === 'rho' ? '' : 'none';
      rangees.phys.style.display = volet === 'phys' ? '' : 'none';
      rangees.tests.style.display = volet === 'tests' ? '' : 'none';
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
    var rowVolets = rangee('ide-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rangees.rhos = rangee('ide-rhos'); intitule(rangees.rhos, 'Je cherche :');
    RHOS.forEach(function (e) { pastille(rangees.rhos, chips.rhos, e.cle, e.court, function () { sitR = e; lancer(); }); });
    rangees.phys = rangee('ide-physs'); intitule(rangees.phys, 'J\'identifie :');
    PHYS.forEach(function (e) { pastille(rangees.phys, chips.phys, e.cle, e.court, function () { sitP = e; lancer(); }); });
    rangees.tests = rangee('ide-tests'); intitule(rangees.tests, 'Je teste :');
    TESTS.forEach(function (e) { pastille(rangees.tests, chips.tests, e.cle, e.court, function () { sitT = e; lancer(); }); });
    [rowVolets, rangees.rhos, rangees.phys, rangees.tests].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
