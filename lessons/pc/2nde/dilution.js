/*
 * La dilution (2nde, physique-chimie).
 *
 * Diluer une solution, c'est lui ajouter du solvant : la solution de départ
 * est la solution MÈRE, celle qu'on obtient la solution FILLE. La masse de
 * soluté prélevée ne change pas, le volume grandit, la concentration en
 * masse baisse. Trois volets, trois choses à retenir :
 *
 *  1. DILUER. On prélève 10 mL d'une solution mère de sulfate de cuivre à
 *     40 g/L : douze points de soluté, serrés. On ajoute de l'eau : les mêmes
 *     douze points, dans un volume 2, 5 ou 10 fois plus grand ; la teinte
 *     pâlit. La masse de soluté (0,40 g) est la même avant et après, et la
 *     concentration est divisée par le facteur de dilution.
 *
 *  2. LA LOI ET LE FACTEUR F. Deux cases, la mère prélevée et la fille, qui
 *     contiennent la même masse de soluté : t(mère) × V(mère) = t(fille) ×
 *     V(fille). Et F = t(mère) ÷ t(fille) = V(fille) ÷ V(mère), plus grand
 *     que 1, sans unité. Six situations : on repère les données, on écrit la
 *     relation, on isole ce qu'on cherche, on calcule. Les volumes peuvent
 *     rester en millilitres des deux côtés.
 *
 *  3. RÉALISER LA DILUTION. On choisit un facteur et une fiole jaugée : le
 *     volume à prélever est V(mère) = V(fille) ÷ F. Puis le protocole : un
 *     peu de solution mère dans un bécher, la pipette jaugée et sa propipette,
 *     la fiole jaugée, l'eau distillée aux deux tiers, le trait de jauge.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, le facteur, la situation, la fiole, la phase et son
 * avancement) que refresh() traduit en attributs AVANT board.update().
 * Chaque étape pose un état absolu.
 */
MathsView.register({
  id: 'dilution',
  title: 'La dilution',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Les solutions',
  exercices: ['pc-dilution'],
  theme: 'Solution mère, solution fille : la masse de soluté se conserve, t(mère) × V(mère) = t(fille) × V(fille), le facteur de dilution F, la pipette jaugée et la fiole jaugée',
  description:
    '<strong>Diluer</strong> une solution, c\'est lui ajouter du solvant. On part d\'une <strong>solution mère</strong>, ' +
    'on obtient une <strong>solution fille</strong>, moins concentrée. La masse de soluté prélevée ne change pas : ' +
    '<strong>t(mère) × V(mère) = t(fille) × V(fille)</strong>.' +
    '<br>Trois volets. <strong>Diluer</strong> : le même soluté dans plus d\'eau. <strong>La loi et le facteur F</strong> : ' +
    'six calculs pas à pas. <strong>Réaliser la dilution</strong> : le volume à prélever, puis les gestes, de la pipette ' +
    'jaugée au trait de jauge.' +
    '<br>Choisis un volet et un exemple, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Diluer</strong>, c\'est ajouter du solvant à une solution. La solution de départ est la ' +
    '<strong>solution mère</strong>, la solution obtenue la <strong>solution fille</strong> : elle est moins concentrée.</li>' +
    '<li><strong>Ce qui se conserve.</strong> La masse de soluté contenue dans le volume de solution mère prélevé se ' +
    'retrouve entière dans la solution fille : m(mère) = m(fille).</li>' +
    '<li><strong>La loi de la dilution.</strong> Comme m = t × V : ' +
    '<strong>t(mère) × V(mère) = t(fille) × V(fille)</strong>. ' +
    'Les deux volumes dans la même unité — les millilitres conviennent.</li>' +
    '<li><strong>Le facteur de dilution.</strong> <strong>F = t(mère) ÷ t(fille) = V(fille) ÷ V(mère)</strong>. ' +
    'Il est plus grand que 1 et n\'a pas d\'unité. Diluer 5 fois : ' +
    'la concentration est divisée par 5, le volume multiplié par 5.</li>' +
    '<li><strong>Le volume à prélever.</strong> <strong>V(mère) = V(fille) ÷ F</strong>. Diluer 5 fois ' +
    'pour obtenir 100 mL : on prélève 100 ÷ 5 = 20 mL.</li>' +
    '<li><strong>Le piège.</strong> V(fille) est le volume <em>total</em> de la solution fille, pas le ' +
    'volume d\'eau ajouté. Diluer 5 fois 20 mL : on complète jusqu\'à 100 mL, soit environ 80 mL d\'eau.</li>' +
    '<li><strong>Le protocole.</strong> ① Verser un peu de solution mère dans un bécher. ② Prélever ' +
    'V(mère) avec une <strong>pipette jaugée</strong> munie d\'une propipette. ③ Vider la pipette dans ' +
    'une <strong>fiole jaugée</strong> de volume V(fille). ④ Ajouter de l\'eau distillée aux deux tiers ' +
    'et agiter. ⑤ Compléter jusqu\'au trait de jauge, boucher, agiter.</li>' +
    '<li><strong>La verrerie.</strong> Pipette jaugée et fiole jaugée sont précises ; un bécher ou une éprouvette ' +
    'graduée ne le sont pas assez. On ne plonge jamais la pipette dans le flacon de solution mère.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'La dilution',
    figures: [{
      legende: 'Même masse de soluté, volume 5 fois plus grand : concentration 5 fois plus petite.',
      boundingbox: [0, 10, 16, 0],
      keepaspectratio: false,
      largeur: 62, hauteur: 39,
      dessine: function (board) {
        var g = '#1e293b';
        function rect(x0, x1, y0, y1, couleur, op) {
          board.create('curve', [[x0, x1, x1, x0, x0], [y0, y0, y1, y1, y0]], { strokeColor: couleur, strokeWidth: 0, fillColor: couleur, fillOpacity: op, fixed: true, highlight: false });
        }
        function verre(x0, x1, y0, y1) { board.create('curve', [[x0, x0, x1, x1], [y1, y0, y0, y1]], { strokeColor: g, strokeWidth: 1.6, fixed: true, highlight: false }); }
        function t(x, y, txt, col, fs) { board.create('text', [x, y, txt], { anchorX: 'middle', anchorY: 'middle', fontSize: fs || 9, color: col || g, cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false }); }
        rect(1.5, 5.5, 1.8, 3.2, '#0ea5e9', 0.85); verre(1.5, 5.5, 1.8, 9);
        rect(10, 14, 1.8, 8.4, '#0ea5e9', 0.25); verre(10, 14, 1.8, 9);
        board.create('segment', [[6.2, 5], [9.3, 5]], { strokeColor: '#64748b', strokeWidth: 2, lastArrow: { type: 2, size: 5 }, fixed: true, highlight: false });
        t(7.75, 5.9, '+ eau', '#64748b');
        t(3.5, 0.8, 'mère : 20 mL', g); t(12, 0.8, 'fille : 100 mL', g);
        var s = 5, k;
        function alea() { s = (s * 16807) % 2147483647; return s / 2147483647; }
        for (k = 0; k < 8; k++) {
          var u = alea(), v = alea();
          board.create('point', [1.8 + u * 3.4, 2 + v], { name: '', size: 2, fillColor: g, strokeColor: g, fixed: true, withLabel: false, highlight: false });
          board.create('point', [10.3 + u * 3.4, 2.1 + v * 6], { name: '', size: 2, fillColor: g, strokeColor: g, fixed: true, withLabel: false, highlight: false });
        }
      }
    }],
    points: [
      '<b>Diluer</b> : ajouter du solvant. Solution <b>mère</b> (m) → solution <b>fille</b> (f), moins concentrée.',
      'La masse de soluté prélevée <b>se conserve</b> : \\( t_m \\times V_m = t_f \\times V_f \\) (volumes dans la même unité).',
      '<b>Facteur de dilution</b> : \\( F = \\dfrac{t_m}{t_f} = \\dfrac{V_f}{V_m} \\) — plus grand que 1, sans unité.',
      'Volume à prélever : \\( V_m = \\dfrac{V_f}{F} \\). \\( V_f \\) est le volume <b>total</b>, pas l\'eau ajoutée.',
      '<b>Protocole</b> : bécher · pipette jaugée + propipette · fiole jaugée · eau aux 2/3, agiter · trait de jauge, agiter.'
    ],
    exemples: [
      'Diluer 5 fois pour 100 mL : \\( V_m = 100 \\div 5 = 20 \\) mL.',
      '10 mL à 50 g/L dans 100 mL : \\( t_f = 50 \\times 10 \\div 100 = 5{,}0 \\) g/L.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    // volet 1 : 10 mL de solution mère à 40 g/L, dilués F fois
    var MERE = { tT: '40', mL: 10, VT: '0,010', mT: '0,40' };
    var FACTEURS = [{ F: 2, VT: '0,020', tT: '20' }, { F: 5, VT: '0,050', tT: '8,0' }, { F: 10, VT: '0,100', tT: '4,0' }];
    // volet 2 : six situations ; `d` = ce qu'on lit dans les deux cases (null : inconnu, absent : sans objet)
    var SITUATIONS = [
      { cle: 'Vm-F', cherche: 'Vm', court: 'diluer 5 fois', nom: 'Diluer 5 fois un sérum pour en préparer 100 mL', d: { Vf: '100' }, F: '5',
        loi: 'F = V(fille) ÷ V(mère)', isole: 'V(mère) = V(fille) ÷ F', calcul: 'V(mère) = 100 ÷ 5 = 20 mL',
        bilan: 'On prélève 20 mL de sérum, puis on complète à l\'eau jusqu\'à 100 mL.' },
      { cle: 'tf', cherche: 'tf', court: '10 mL dans 100 mL', nom: '10 mL d\'une solution à 50 g/L, dilués dans une fiole de 100 mL', d: { tm: '50', Vm: '10', Vf: '100' },
        loi: 't(mère) × V(mère) = t(fille) × V(fille)', isole: 't(fille) = t(mère) × V(mère) ÷ V(fille)', calcul: 't(fille) = 50 × 10 ÷ 100 = 5,0 g/L',
        bilan: 'F = 100 ÷ 10 = 10 : dix fois plus de volume, dix fois moins concentré.' },
      { cle: 'F', cherche: 'F', court: 'de 40 à 8,0 g/L', nom: 'Une solution mère à 40 g/L, une solution fille à 8,0 g/L', d: { tm: '40', tf: '8,0' },
        loi: 'F = t(mère) ÷ t(fille)', isole: 'F = t(mère) ÷ t(fille)', calcul: 'F = 40 ÷ 8,0 = 5',
        bilan: 'F est plus grand que 1 et n\'a pas d\'unité : la solution a été diluée 5 fois.' },
      { cle: 'tm', cherche: 'tm', court: 'retrouver la mère', nom: '25 mL de solution mère dans 250 mL : une fille à 2,0 g/L', d: { Vm: '25', tf: '2,0', Vf: '250' },
        loi: 't(mère) × V(mère) = t(fille) × V(fille)', isole: 't(mère) = t(fille) × V(fille) ÷ V(mère)', calcul: 't(mère) = 2,0 × 250 ÷ 25 = 20 g/L',
        bilan: 'F = 250 ÷ 25 = 10 : la mère est dix fois plus concentrée que la fille.' },
      { cle: 'Vm', cherche: 'Vm', court: 'volume à prélever', nom: 'Préparer 200 mL à 9,0 g/L à partir d\'une solution à 45 g/L', d: { tm: '45', tf: '9,0', Vf: '200' },
        loi: 't(mère) × V(mère) = t(fille) × V(fille)', isole: 'V(mère) = t(fille) × V(fille) ÷ t(mère)', calcul: 'V(mère) = 9,0 × 200 ÷ 45 = 40 mL',
        bilan: 'F = 45 ÷ 9,0 = 5 : on prélève bien le cinquième de 200 mL.' },
      { cle: 'eau', cherche: 'Vf', court: 'combien d\'eau ?', nom: 'Diluer 5 fois 20 mL de solution mère : combien d\'eau ?', d: { Vm: '20' }, F: '5',
        loi: 'F = V(fille) ÷ V(mère)', isole: 'V(fille) = F × V(mère)', calcul: 'V(fille) = 5 × 20 = 100 mL',
        bilan: '100 mL est le volume TOTAL : on ajoute environ 100 − 20 = 80 mL d\'eau, pas 100 mL.' }
    ];
    var NOMS = { tm: 't(mère)', Vm: 'V(mère)', tf: 't(fille)', Vf: 'V(fille)', F: 'F' };
    // volet 3 : la solution mère à 40 g/L, un facteur, une fiole
    var PREP_F = [5, 10], FIOLES = [50, 100, 250];
    var VOLETS = [{ cle: 'diluer', nom: '1 · Diluer' }, { cle: 'loi', nom: '2 · La loi et le facteur F' }, { cle: 'realiser', nom: '3 · Réaliser la dilution' }];
    var DUREE = { preleve: 1000, eau: 1700, compare: 900, bilan: 900, donnees: 800, loi: 900, isole: 900, calcul: 1000,
                  becher: 1000, pipette: 1400, fiole: 1500, tiers: 1400, jauge: 1600 };
    var GESTES = ['Un peu de solution mère dans un bécher', 'Prélever à la pipette jaugée', 'Vider la pipette dans la fiole jaugée', 'Eau distillée aux deux tiers, agiter', 'Compléter jusqu\'au trait de jauge, agiter'];

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_M = '#c2410c', C_T = '#1d4ed8', C_V = '#15803d', C_INK = '#1e293b', C_GRIS = '#64748b', C_JAUGE = '#dc2626', C_F = '#7c3aed';
    var C_EAU = '#bae6fd', C_BLEU = '#0284c7', FONCE = 0.8;
    function virgule(s) { return String(s).replace('.', ','); }
    function fix(v, dec) { return virgule(v.toFixed(dec)); }
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'diluer', phase = 'repos', frac = 0;
    var facteur = FACTEURS[1], situation = SITUATIONS[0], prepF = 5, fioleMl = 100;
    function seq() {
      if (volet === 'diluer') return ['repos', 'preleve', 'eau', 'compare', 'bilan'];
      if (volet === 'loi') return ['repos', 'donnees', 'loi', 'isole', 'calcul', 'bilan'];
      return ['repos', 'calcul', 'becher', 'pipette', 'fiole', 'tiers', 'jauge'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    // l'avancement d'une phase : 0 avant, 1 après, `frac` pendant
    function av(ph) { var i = idx(ph); return i <= 0 ? 0 : rang() > i ? 1 : phase === ph ? frac : 0; }
    function volumePreleve() { return fioleMl / prepF; }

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
    // un rectangle plein dont le haut suit une fonction
    function colonne(x0, x1, y0, hautFn, couleur, opacite, layer, role) {
      var c = plein([0], [0], couleur, opacite, layer);
      c.updateDataArray = function () { var h = Math.max(y0 + 0.5, hautFn()); this.dataX = [x0, x1, x1, x0, x0]; this.dataY = [y0, y0, h, h, y0]; };
      if (role) c.mvRole = role;
      return c;
    }
    function hasard(graine) { var s = graine; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
    // une silhouette de révolution donnée par ses demi-largeurs [hauteur, demi-largeur] : son contour ouvert en haut,
    // et le liquide qu'elle contient jusqu'à un niveau
    function silhouette(cx, y0, profil) {
      var hMax = profil[profil.length - 1][0];
      function demi(h) {
        for (var i = 1; i < profil.length; i++) if (h <= profil[i][0]) {
          var a = profil[i - 1], c = profil[i];
          return a[1] + (c[1] - a[1]) * (h - a[0]) / ((c[0] - a[0]) || 1);
        }
        return profil[profil.length - 1][1];
      }
      function flancs(bas, haut, x, y) {
        var xs = [], ys = [], hs = [bas, haut], k;
        profil.forEach(function (p) { if (p[0] > bas && p[0] < haut) hs.push(p[0]); });
        hs.sort(function (u, v) { return u - v; });
        for (k = hs.length - 1; k >= 0; k--) { xs.push(x - demi(hs[k])); ys.push(y + hs[k]); }
        for (k = 0; k < hs.length; k++) { xs.push(x + demi(hs[k])); ys.push(y + hs[k]); }
        return [xs, ys];
      }
      return { hMax: hMax, demi: demi,
               contour: function (x, y) { return flancs(0, hMax, x === undefined ? cx : x, y === undefined ? y0 : y); },
               liquide: function (bas, haut, x, y) { var f = flancs(bas, Math.max(haut, bas + 0.5), x === undefined ? cx : x, y === undefined ? y0 : y); f[0].push(f[0][0]); f[1].push(f[1][0]); return f; } };
    }
    function arrondi(R, w, col_) {            // le profil d'une fiole jaugée : fond plat, panse ronde, col droit
      var p = [], cy = 0.8 * R, hEp = cy + Math.sqrt(R * R - w * w), k, h;
      for (k = 0; k <= 24; k++) { h = hEp * k / 24; p.push([h, Math.sqrt(Math.max(w * w, R * R - (h - cy) * (h - cy)))]); }
      p.push([col_, w]);
      return p;
    }

    // --- Volet 1 : la mère, le prélèvement, la fille --------------------------------
    var FX0 = 302, FX1 = 418, FY0 = 152, H0 = 22;
    function hauteurFille() {
      if (volet !== 'diluer' || !depuis('preleve')) return 0;
      if (phase === 'preleve') return H0 * frac;
      return H0 * (1 + (facteur.F - 1) * av('eau'));
    }
    var MERE_VERRE = courbe([60, 60, 150, 150], [372, 150, 150, 372], { strokeWidth: 2.4 });
    var MERE_EAU = plein([62, 148, 148, 62, 62], [152, 152, 330, 330, 152], C_EAU, 0.6), MERE_BLEU = plein([62, 148, 148, 62, 62], [152, 152, 330, 330, 152], C_BLEU, FONCE, 3);
    var labMere = texte(105, 388, 'solution mère', C_INK, 12), labMereT = texte(105, 136, 't = ' + MERE.tT + ' g/L', C_T, 13);
    var FILLE_VERRE = courbe([300, 300, 420, 420], [388, 150, 150, 388], { strokeWidth: 2.4 });
    var FILLE_EAU = colonne(FX0, FX1, FY0, function () { return FY0 + hauteurFille(); }, C_EAU, 0.6, 2, 'fille-liquide');
    var FILLE_BLEU = colonne(FX0, FX1, FY0, function () { return FY0 + hauteurFille(); }, C_BLEU, FONCE, 3, 'fille-teinte');
    var FLECHE = board.create('segment', [[158, 300], [292, 200]], { strokeColor: C_GRIS, strokeWidth: 2.5, lastArrow: { type: 2, size: 6 }, fixed: true, highlight: false, layer: 5, visible: false });
    var labFleche = texte(226, 322, 'on prélève ' + MERE.mL + ' mL', C_GRIS, 12);
    var labEau = texte(360, 404, '+ eau distillée ↓', C_GRIS, 12);
    var POINTS = (function () {
      var alea = hasard(31), out = [];
      for (var k = 0; k < 12; k++) (function (u, v) {
        var p = board.create('point', [FX0 + 9 + u * (FX1 - FX0 - 18), function () { return FY0 + 4 + v * Math.max(0, hauteurFille() - 8); }],
          { name: '', size: 3, fillColor: '#0f172a', strokeColor: '#fff', strokeWidth: 0.8, fixed: true, withLabel: false, showInfobox: false, highlight: false, layer: 6, visible: false });
        p.mvRole = 'solute';
        out.push(p);
      })(alea(), alea());
      return out;
    })();
    var labNiveau = texte(FX1 + 12, function () { return FY0 + hauteurFille(); }, function () {
      return '← ' + Math.round(MERE.mL * (1 + (facteur.F - 1) * av('eau'))) + ' mL';
    }, C_V, 13, { anchorX: 'left' });
    labNiveau.mvRole = 'niveau-volume';
    var labFille = texte(540, 340, function () { return depuis('eau') ? 'solution fille' : 'le prélèvement'; }, C_INK, 13);
    var labSolute = texte(540, 312, '12 points de soluté : ' + MERE.mT + ' g', C_M, 12);
    var labFilleT = texte(540, 284, function () { return fini('compare') ? 't = ' + facteur.tT + ' g/L' : depuis('eau') ? 't = ?' : 't = ' + MERE.tT + ' g/L'; }, C_T, 14);
    labFille.mvRole = 'fille-nom'; labSolute.mvRole = 'fille-solute'; labFilleT.mvRole = 'fille-t';

    // --- Volet 2 : les deux cases et le calcul ------------------------------------
    var CASE_M = plein([60, 270, 270, 60, 60], [308, 308, 388, 388, 308], C_BLEU, 0.55, 2), CASE_F = plein([370, 580, 580, 370, 370], [308, 308, 388, 388, 308], C_BLEU, 0.14, 2);
    var CADRES = courbe([60, 270, 270, 60, 60, NaN, 370, 580, 580, 370, 370], [308, 308, 388, 388, 308, NaN, 308, 308, 388, 388, 308], { strokeWidth: 2 });
    var labCaseM = texte(165, 400, 'MÈRE (le volume prélevé)', C_INK, 11), labCaseF = texte(475, 400, 'FILLE', C_INK, 11);
    var labEgal = texte(320, 348, '=', C_INK, 30, { cssStyle: 'font-weight:800' });
    var labMeme = texte(320, 322, 'même masse', C_M, 10);
    function valeur(cle) {
      var s = situation, u = cle.charAt(0) === 't' ? ' g/L' : ' mL';
      if (s.cherche === cle) return fini('calcul') ? s.calcul.split(' = ').pop() : '?';
      return cle in s.d ? s.d[cle] + u : '—';
    }
    function caseTexte(x, y, cle, couleur) {
      var t = texte(x, y, function () { return NOMS[cle] + ' = ' + valeur(cle); }, couleur, 15);
      t.mvRole = 'case-' + cle;
      return t;
    }
    var CASES = [caseTexte(165, 362, 'tm', C_T), caseTexte(165, 334, 'Vm', C_V), caseTexte(475, 362, 'tf', C_T), caseTexte(475, 334, 'Vf', C_V)];
    var labF = texte(320, 280, function () {
      var s = situation;
      return s.cherche === 'F' ? 'Facteur de dilution : F = ' + (fini('calcul') ? s.calcul.split(' = ').pop() : '?') : s.F ? 'Facteur de dilution : F = ' + s.F : '';
    }, C_F, 14);
    labF.mvRole = 'case-F';
    var relL = texte(320, 238, function () { return situation.loi; }, C_INK, 17), relI = texte(320, 196, function () { return situation.isole; }, C_INK, 18, { cssStyle: 'font-weight:800;white-space:nowrap' });
    var relC = texte(320, 150, function () { return situation.calcul; }, C_INK, 16, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' });
    var relS = texte(320, 100, function () { return situation.bilan; }, C_T, 13);
    relL.mvRole = 'rel-loi'; relI.mvRole = 'rel-isole'; relC.mvRole = 'rel-calcul'; relS.mvRole = 'rel-suite';

    // --- Volet 3 : le bécher, la pipette, la fiole, la pissette, le zoom ---------------
    var BX0 = 42, BX1 = 148, BY0 = 152;
    var BECHER = courbe([40, 40, 150, 150], [262, 150, 150, 262], { strokeWidth: 2.4 });
    function niveauBecher() { return BY0 + 62 * av('becher') - 9 * av('pipette'); }
    var BECHER_EAU = colonne(BX0, BX1, BY0, niveauBecher, C_EAU, 0.6, 2, 'becher-liquide'), BECHER_BLEU = colonne(BX0, BX1, BY0, niveauBecher, C_BLEU, FONCE, 3);
    var labBecher = texte(95, 136, 'bécher : solution mère', C_INK, 12);
    var G3 = silhouette(300, 150, arrondi(44, 7.5, 150)), K3 = G3.contour(), YJ = 150 + 119, Y23 = 150 + 57;
    function echantillon() { return prepF === 5 ? 17 : 11; }                 // la hauteur du prélèvement au fond de la fiole
    function niveau3() {
      if (!depuis('fiole')) return 150;
      if (phase === 'fiole') return 150 + echantillon() * Math.max(0, (frac - 0.4) / 0.6);
      if (phase === 'tiers') return 150 + echantillon() + (Y23 - 150 - echantillon()) * frac;
      if (phase === 'jauge') return Y23 + (YJ - Y23) * frac;
      return 150 + echantillon();
    }
    // la teinte : celle de la mère au fond de la fiole, puis de plus en plus pâle à mesure qu'on ajoute de l'eau
    function teinte3() { return FONCE * Math.pow(prepF, -0.62 * (0.6 * av('tiers') + 0.4 * av('jauge'))); }
    function liquide3(couleur, opacite, layer, role) {
      var c = plein([0], [0], couleur, opacite, layer);
      c.updateDataArray = function () { var l = G3.liquide(0, niveau3() - 150); this.dataX = l[0]; this.dataY = l[1]; };
      c.mvRole = role;
      return c;
    }
    var LIQ3 = liquide3(C_EAU, 0.6, 2, 'niveau'), LIQ3_BLEU = liquide3(C_BLEU, FONCE, 3, 'niveau-teinte');
    var FIOLE3 = courbe(K3[0], K3[1], { strokeWidth: 2.4 });
    var JAUGE3 = courbe([300 - 13, 300 + 13], [YJ, YJ], { strokeColor: C_JAUGE, strokeWidth: 2.4, layer: 5 });
    JAUGE3.mvRole = 'jauge';
    var labJauge = texte(318, YJ, 'trait de jauge', C_JAUGE, 11, { anchorX: 'left' });
    var labFiole = texte(300, 136, function () { return 'fiole jaugée de ' + fioleMl + ' mL'; }, C_INK, 12);
    // la pipette jaugée : pointe, renflement, tige, et un trait de jauge sur la tige ; la propipette la coiffe
    var PIP = silhouette(0, 0, [[0, 1.2], [8, 2.6], [36, 2.6], [44, 7.5], [64, 7.5], [72, 2.6], [104, 2.6]]), PIP_TRAIT = 88;
    function pipetteX() { return volet === 'realiser' && depuis('fiole') ? (phase === 'fiole' ? 95 + (300 - 95) * Math.min(1, frac / 0.4) : 300) : 95; }
    function pipetteY() { return volet === 'realiser' && depuis('fiole') ? (phase === 'fiole' ? 158 + (272 - 158) * Math.min(1, frac / 0.4) : 272) : 158; }
    function pipettePleine() {                                              // la hauteur de liquide dans la pipette
      if (volet !== 'realiser' || !depuis('pipette')) return 0;
      if (phase === 'pipette') return PIP_TRAIT * frac;
      if (phase === 'fiole') return PIP_TRAIT * (1 - Math.max(0, (frac - 0.4) / 0.6));
      return 0;
    }
    var PIPETTE = courbe([0], [0], { strokeWidth: 1.8, layer: 7 });
    PIPETTE.updateDataArray = function () { var k = PIP.contour(pipetteX(), pipetteY()); this.dataX = k[0]; this.dataY = k[1]; };
    PIPETTE.mvRole = 'pipette';
    var PIP_LIQ = plein([0], [0], C_BLEU, FONCE, 6);
    PIP_LIQ.updateDataArray = function () { var l = PIP.liquide(0, pipettePleine(), pipetteX(), pipetteY()); this.dataX = l[0]; this.dataY = l[1]; };
    PIP_LIQ.mvRole = 'pipette-liquide';
    var PIP_JAUGE = courbe([0], [0], { strokeColor: C_JAUGE, strokeWidth: 2, layer: 8 });
    PIP_JAUGE.updateDataArray = function () { this.dataX = [pipetteX() - 6, pipetteX() + 6]; this.dataY = [pipetteY() + PIP_TRAIT, pipetteY() + PIP_TRAIT]; };
    PIP_JAUGE.mvRole = 'pipette-trait';
    var POIRE = board.create('point', [pipetteX, function () { return pipetteY() + 112; }], { name: '', size: 8, fillColor: '#f87171', strokeColor: '#991b1b', strokeWidth: 1.5,
      fixed: true, withLabel: false, showInfobox: false, highlight: false, layer: 7, visible: false });
    var labPipette = texte(pipetteX, function () { return pipetteY() + 130; }, function () { return 'pipette jaugée de ' + volumePreleve() + ' mL'; }, C_INK, 11);
    labPipette.mvRole = 'lab-pipette';
    var PISSETTE = courbe([400, 440, 440, 428, 412, 400, 400], [150, 150, 225, 245, 245, 225, 150], { strokeColor: C_GRIS, fillColor: '#e0f2fe', fillOpacity: 0.9, layer: 3 });
    PISSETTE.mvRole = 'pissette';
    var TUBE = courbe([420, 420, 306, 306], [245, 322, 322, 306], { strokeColor: C_GRIS, strokeWidth: 2.5 });
    var labPissette = texte(420, 136, 'eau distillée', C_GRIS, 11, { cssStyle: 'font-weight:400;white-space:nowrap' });
    var BOUCHON = courbe([290, 310, 308, 292, 290], [312, 312, 296, 296, 312], { strokeColor: C_INK, fillColor: '#475569', fillOpacity: 1, layer: 6 });
    BOUCHON.mvRole = 'bouchon';
    var labAgite = texte(362, 240, '↻ on agite', C_T, 13);
    // le zoom : le ménisque monte et son bas vient se poser sur le trait — celui de la pipette, puis celui de la fiole
    var MX = 545, MY = 300, MR = 66;
    function zoomSur() { return volet !== 'realiser' ? null : phase === 'pipette' ? 'pipette' : depuis('jauge') ? 'fiole' : null; }
    var MZOOM = board.create('circle', [[MX, MY], MR], { strokeColor: C_GRIS, strokeWidth: 2, fillColor: '#fff', fillOpacity: 1, fixed: true, highlight: false, layer: 2, visible: false });
    function basMenisque() { return MY - 34 * (1 - (zoomSur() === 'pipette' ? frac : av('jauge'))); }
    function menisque(couleur, opacite, layer, role) {
      var c = plein([0], [0], couleur, opacite, layer);
      c.updateDataArray = function () {
        var xs = [], ys = [], y = basMenisque(), k, u;
        for (k = 0; k <= 20; k++) { u = -1 + k / 10; xs.push(MX + 28 * u); ys.push(y + 10 * u * u); }
        this.dataX = xs.concat([MX + 28, MX - 28, MX - 28]); this.dataY = ys.concat([MY - 52, MY - 52, y + 10]);
      };
      c.mvRole = role;
      return c;
    }
    var MEN = menisque(C_EAU, 0.6, 3, 'menisque'), MEN_BLEU = menisque(C_BLEU, FONCE, 4, 'menisque-teinte');
    var MCOL = courbe([MX - 28, MX - 28, NaN, MX + 28, MX + 28], [MY - 52, MY + 52, NaN, MY - 52, MY + 52], { strokeWidth: 2.4, layer: 5 });
    var MTRAIT = courbe([MX - 36, MX + 36], [MY, MY], { strokeColor: C_JAUGE, strokeWidth: 3, layer: 6 });
    MTRAIT.mvRole = 'menisque-trait';
    var labMZoom = texte(MX, MY + MR + 13, function () { return zoomSur() === 'pipette' ? 'zoom sur le trait de la pipette' : 'zoom sur le trait de jauge'; }, C_GRIS, 11, { cssStyle: 'font-weight:400;white-space:nowrap' });
    var labMenisque = texte(MX, MY - MR - 13, 'le bas du ménisque sur le trait', C_JAUGE, 12);
    labMZoom.mvRole = 'lab-zoom'; labMenisque.mvRole = 'lab-menisque';

    // --- Les lignes de texte ------------------------------------------------------
    var titre = texte(320, 456, function () {
      if (volet === 'diluer') return 'Diluer ' + facteur.F + ' fois une solution de sulfate de cuivre';
      if (volet === 'loi') return situation.nom;
      return 'Diluer ' + prepF + ' fois pour préparer ' + fioleMl + ' mL de solution fille';
    }, C_INK, 19, { cssStyle: 'font-weight:800;white-space:nowrap' });
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'diluer') {
        if (depuis('bilan')) return 'Diluer ' + facteur.F + ' fois : le volume est multiplié par ' + facteur.F + ', la concentration divisée par ' + facteur.F + '.';
        if (depuis('compare')) return 'La masse de soluté n\'a pas changé : on recalcule t avec le nouveau volume.';
        if (depuis('eau')) return 'On ajoute de l\'eau : les mêmes points de soluté, dans plus de volume. La teinte pâlit.';
        if (depuis('preleve')) return 'On prélève un peu de solution mère : elle contient une certaine masse de soluté.';
        return 'La solution mère est trop concentrée : on va la diluer.';
      }
      if (volet === 'loi') {
        if (depuis('bilan')) return 'On relit le résultat.';
        if (depuis('calcul')) return 'On remplace par les valeurs. Les deux volumes en mL : inutile de convertir.';
        if (depuis('isole')) return 'On isole ce qu\'on cherche.';
        if (depuis('loi')) return situation.loi.charAt(0) === 'F' ? 'Le facteur de dilution relie les deux volumes, ou les deux concentrations.' : 'La masse de soluté se conserve : m = t × V, de chaque côté.';
        if (depuis('donnees')) return 'On range les données : ce qui concerne la mère, ce qui concerne la fille.';
        return 'Mère et fille contiennent la même masse de soluté : trois grandeurs connues, on trouve la quatrième.';
      }
      if (depuis('jauge')) return '⑤ Compléter à l\'eau distillée jusqu\'au trait de jauge, boucher, agiter.';
      if (depuis('tiers')) return '④ Ajouter de l\'eau distillée jusqu\'aux deux tiers environ, puis agiter.';
      if (depuis('fiole')) return '③ Vider la pipette dans la fiole jaugée.';
      if (depuis('pipette')) return '② Prélever à la pipette jaugée, avec la propipette : le ménisque sur le trait.';
      if (depuis('becher')) return '① Verser un peu de solution mère dans un bécher : on ne pipette jamais dans le flacon.';
      if (depuis('calcul')) return 'D\'abord le volume de solution mère à prélever : V(mère) = V(fille) ÷ F.';
      return 'Quel volume de solution mère prélever, et avec quelle verrerie ?';
    }
    var labLegende = texte(320, 428, legende, C_GRIS, 13, { cssStyle: 'font-weight:400;white-space:nowrap' });
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'diluer') {
        return depuis('compare') ? 'Toujours ' + MERE.mT + ' g, dans ' + (MERE.mL * facteur.F) + ' mL = ' + facteur.VT + ' L :   t = ' + MERE.mT + ' ÷ ' + facteur.VT + ' = ' + facteur.tT + ' g/L'
                                 : 'm = t × V = ' + MERE.tT + ' × ' + MERE.VT + ' = ' + MERE.mT + ' g de soluté prélevé';
      }
      return 'V(mère) = V(fille) ÷ F = ' + fioleMl + ' ÷ ' + prepF + ' = ' + volumePreleve() + ' mL';
    }
    function ligne2() {
      if (volet === 'diluer') return 'F = ' + MERE.tT + ' ÷ ' + facteur.tT + ' = ' + (MERE.mL * facteur.F) + ' ÷ ' + MERE.mL + ' = ' + facteur.F + ' : le facteur de dilution.';
      if (depuis('jauge')) return 'Solution fille : t = 40 ÷ ' + prepF + ' = ' + fix(40 / prepF, 1) + ' g/L (mère à 40 g/L).';
      if (depuis('tiers')) return 'Verrerie : pissette d\'eau distillée, bouchon.';
      if (depuis('fiole')) return 'Verrerie : fiole jaugée de ' + fioleMl + ' mL.';
      if (depuis('pipette')) return 'Verrerie : pipette jaugée de ' + volumePreleve() + ' mL, propipette.';
      if (depuis('becher')) return 'Verrerie : bécher.';
      return 'Solution mère à 40 g/L. La fiole donne V(fille) = ' + fioleMl + ' mL.';
    }
    var labLigne1 = texte(320, 98, ligne1, C_INK, 15, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' });
    var labLigne2 = texte(320, 52, ligne2, C_GRIS, 13);
    labLigne1.mvRole = 'ligne1'; labLigne2.mvRole = 'ligne2';

    function refresh() {
      var V1 = volet === 'diluer', V2 = volet === 'loi', V3 = volet === 'realiser';
      // volet 1
      [MERE_VERRE, MERE_EAU, MERE_BLEU, labMere, labMereT, FILLE_VERRE].forEach(function (o) { show(o, V1); });
      var preleve = V1 && depuis('preleve');
      show(FILLE_EAU, preleve); show(FILLE_BLEU, preleve);
      attr(FILLE_BLEU, 'fillOpacity', FONCE / (1 + (facteur.F - 1) * av('eau')));
      show(FLECHE, preleve); show(labFleche, preleve); show(labEau, V1 && depuis('eau'));
      POINTS.forEach(function (p) { show(p, V1 && fini('preleve')); });
      show(labNiveau, V1 && fini('preleve'));
      show(labFille, V1 && fini('preleve')); show(labSolute, V1 && fini('preleve')); show(labFilleT, V1 && fini('preleve'));
      // volet 2
      [CASE_M, CASE_F, CADRES, labCaseM, labCaseF, labEgal, labMeme].forEach(function (o) { show(o, V2); });
      CASES.forEach(function (t) { show(t, V2 && depuis('donnees')); });
      show(labF, V2 && depuis('donnees') && (situation.cherche === 'F' || !!situation.F));
      show(relL, V2 && depuis('loi')); show(relI, V2 && depuis('isole') && situation.isole !== situation.loi);
      show(relC, V2 && depuis('calcul')); show(relS, V2 && depuis('bilan'));
      // volet 3
      [BECHER, labBecher, FIOLE3, JAUGE3, labJauge, labFiole].forEach(function (o) { show(o, V3); });
      show(BECHER_EAU, V3 && depuis('becher')); show(BECHER_BLEU, V3 && depuis('becher'));
      var voirPipette = V3 && depuis('pipette') && !fini('fiole');
      [PIPETTE, PIP_JAUGE, POIRE, labPipette].forEach(function (o) { show(o, voirPipette); });
      show(PIP_LIQ, voirPipette && pipettePleine() > 0);
      show(LIQ3, V3 && niveau3() > 150.6); show(LIQ3_BLEU, V3 && niveau3() > 150.6); attr(LIQ3_BLEU, 'fillOpacity', teinte3());
      var arrose = V3 && ((phase === 'tiers' && frac < 1) || (phase === 'jauge' && frac < 1));
      show(PISSETTE, arrose); show(TUBE, arrose); show(labPissette, arrose);
      var bouche = V3 && ((phase === 'tiers' && frac >= 1) || fini('jauge'));
      show(BOUCHON, bouche); show(labAgite, bouche);
      var z = zoomSur();
      [MZOOM, MEN, MEN_BLEU, MCOL, MTRAIT, labMZoom].forEach(function (o) { show(o, !!z); });
      attr(MEN_BLEU, 'fillOpacity', z === 'pipette' ? FONCE : teinte3());
      show(labMenisque, (z === 'pipette' && frac >= 1) || (z === 'fiole' && fini('jauge')));
      // les lignes
      show(labLigne1, (V1 && depuis('preleve')) || (V3 && depuis('calcul')));
      show(labLigne2, (V1 && depuis('bilan')) || V3);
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
      if (volet === 'diluer') {
        h = '<div class="props-label">Le vocabulaire</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b('Diluer') + ', c\'est ajouter du solvant. La solution de départ est la ' + b('solution mère') + ', la solution obtenue la ' + b('solution fille') + '.</p>' +
            '<div class="props-label">Ce qui se conserve</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (fini('preleve')
              ? 'Les ' + MERE.mL + ' mL prélevés contiennent ' + b(col(C_M, MERE.mT + ' g')) + ' de soluté' + (fini('eau') ? ' — et la solution fille aussi : l\'eau ajoutée n\'apporte pas de soluté.' : '.')
              : 'La masse de soluté prélevée : lance l\'animation.') + '</p>' +
            '<div class="props-label">Ce qui change</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('compare')
              ? 'Le volume passe de ' + MERE.mL + ' à ' + b((MERE.mL * facteur.F) + ' mL') + ', la concentration de ' + MERE.tT + ' à ' + b(col(C_T, facteur.tT + ' g/L')) + '.' +
                (fini('bilan') ? ' Le ' + b('facteur de dilution') + ' est ' + b(col(C_F, 'F = ' + facteur.F)) + '.' : '')
              : 'Le volume et la concentration en masse.') + '</p>';
      } else if (volet === 'loi') {
        h = '<div class="props-label">La loi de la dilution</div>' +
            '<p style="margin:.2rem 0 .5rem">La masse de soluté se conserve : ' + b('t(mère) × V(mère) = t(fille) × V(fille)') + '. Le facteur de dilution : ' +
            b(col(C_F, 'F') + ' = t(mère) ÷ t(fille) = V(fille) ÷ V(mère)') + ', plus grand que 1, sans unité.</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('calcul') ? b(situation.calcul) + (fini('bilan') ? '<br>' + situation.bilan : '') : 'Lance l\'animation.') + '</p>';
      } else {
        var etape = Math.max(0, rang() - 1);
        h = '<div class="props-label">Le volume à prélever</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (fini('calcul')
              ? 'Pour diluer ' + prepF + ' fois dans une fiole de ' + fioleMl + ' mL : ' + b(col(C_V, ligne1())) + ', avec une pipette jaugée de ' + volumePreleve() + ' mL.'
              : 'V(mère) = V(fille) ÷ F : lance l\'animation.') + '</p>' +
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
    var anim = null, chips = { volets: {}, facteurs: {}, situations: {}, preps: {}, fioles: {} }, rangees = {};
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset dil-volet' + (v.cle === volet ? ' active' : ''); });
      FACTEURS.forEach(function (e) { chips.facteurs[e.F].className = 'ineq-preset dil-facteur' + (e === facteur ? ' active' : ''); });
      SITUATIONS.forEach(function (e) { chips.situations[e.cle].className = 'ineq-preset dil-situation' + (e === situation ? ' active' : ''); });
      PREP_F.forEach(function (f) { chips.preps[f].className = 'ineq-preset dil-prep' + (f === prepF ? ' active' : ''); });
      FIOLES.forEach(function (f) { chips.fioles[f].className = 'ineq-preset dil-fiole' + (f === fioleMl ? ' active' : ''); });
      rangees.facteurs.style.display = volet === 'diluer' ? '' : 'none';
      rangees.situations.style.display = volet === 'loi' ? '' : 'none';
      rangees.preps.style.display = volet === 'realiser' ? '' : 'none';
      rangees.fioles.style.display = volet === 'realiser' ? '' : 'none';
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
    var rowVolets = rangee('dil-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rangees.facteurs = rangee('dil-facteurs'); intitule(rangees.facteurs, 'Je dilue :');
    FACTEURS.forEach(function (e) { pastille(rangees.facteurs, chips.facteurs, e.F, e.F + ' fois', function () { facteur = e; lancer(); }); });
    rangees.situations = rangee('dil-situations'); intitule(rangees.situations, 'Je cherche :');
    SITUATIONS.forEach(function (e) { pastille(rangees.situations, chips.situations, e.cle, NOMS[e.cherche] + ' = ? · ' + e.court, function () { situation = e; lancer(); }); });
    rangees.preps = rangee('dil-preps'); intitule(rangees.preps, 'Je dilue :');
    PREP_F.forEach(function (f) { pastille(rangees.preps, chips.preps, f, f + ' fois', function () { prepF = f; lancer(); }); });
    rangees.fioles = rangee('dil-fioles'); intitule(rangees.fioles, 'La fiole jaugée :');
    FIOLES.forEach(function (f) { pastille(rangees.fioles, chips.fioles, f, f + ' mL', function () { fioleMl = f; lancer(); }); });
    [rowVolets, rangees.facteurs, rangees.situations, rangees.preps, rangees.fioles].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
