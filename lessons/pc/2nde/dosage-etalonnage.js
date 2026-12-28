/*
 * Dosage par étalonnage (2nde, physique-chimie).
 *
 * Doser, c'est déterminer la concentration en masse t(X) d'une espèce X dans
 * une solution. Par étalonnage : on la compare à une GAMME de solutions
 * étalons, de concentrations connues. Trois volets, trois choses à retenir :
 *
 *  1. LA GAMME D'ÉTALONNAGE. Une solution mère de diiode, puis cinq fioles
 *     jaugées E1 à E5 : chacune est obtenue en diluant la précédente (au
 *     1/10, ou au 1/2 pour une gamme resserrée). La concentration est divisée
 *     par le facteur de dilution à chaque étape, la teinte pâlit.
 *
 *  2. L'ÉCHELLE DE TEINTE. Les étalons alignés dans des tubes identiques ; la
 *     solution à doser vient se glisser entre les deux étalons qui
 *     l'encadrent, l'un plus foncé, l'autre plus clair. On écrit un
 *     ENCADREMENT de sa concentration — rapide, mais peu précis. Une solution
 *     plus foncée que toute la gamme doit d'abord être diluée.
 *
 *  3. LA COURBE D'ÉTALONNAGE. On mesure une grandeur G (masse volumique,
 *     absorbance) pour chaque étalon, on place les points, on trace la
 *     droite ; on reporte la mesure faite sur la solution à doser et on lit
 *     sa concentration par projection. Pas de lecture au-delà du dernier
 *     étalon.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, la gamme, la solution à doser, l'exemple, la phase et
 * son avancement) que refresh() traduit en attributs AVANT board.update().
 * Chaque étape pose un état absolu.
 */
MathsView.register({
  id: 'dosage-etalonnage',
  title: 'Dosage par étalonnage',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Les solutions',
  exercices: ['pc-dosage-etalonnage'],
  theme: 'Déterminer une concentration en masse en comparant à une gamme de solutions étalons : gamme d\'étalonnage par dilutions, échelle de teinte et encadrement, courbe d\'étalonnage et lecture graphique',
  description:
    '<strong>Doser</strong> une espèce, c\'est déterminer sa concentration en masse dans une solution. ' +
    '<strong>Par étalonnage</strong> : on compare la solution à une <strong>gamme de solutions étalons</strong>, de concentrations connues.' +
    '<br>Trois volets. <strong>La gamme</strong> : des dilutions successives d\'une solution mère. ' +
    '<strong>L\'échelle de teinte</strong> : encadrer à l\'œil. <strong>La courbe d\'étalonnage</strong> : mesurer, tracer, lire.' +
    '<br>Choisis un volet et un exemple, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Le but.</strong> Un dosage par étalonnage sert à déterminer la concentration en masse t(X) d\'une espèce X ' +
    'dans une solution, en la comparant à des solutions de concentrations connues.</li>' +
    '<li><strong>La gamme d\'étalonnage.</strong> À partir d\'une solution mère de concentration connue, on prépare par ' +
    '<strong>dilutions</strong> des <strong>solutions étalons</strong> de moins en moins concentrées. À chaque dilution, ' +
    'la concentration est divisée par le facteur F = V(fiole) ÷ V(prélevé).</li>' +
    '<li><strong>L\'échelle de teinte</strong> (méthode visuelle, pour une espèce colorée). Plus la solution est concentrée, ' +
    'plus elle est foncée. On place la solution à doser parmi les étalons — mêmes tubes, même volume, même éclairage — et on ' +
    'repère les deux étalons qui l\'encadrent : t(étalon plus clair) &lt; t(X) &lt; t(étalon plus foncé).</li>' +
    '<li>On obtient un <strong>encadrement</strong>, pas une valeur : la méthode est simple et rapide, mais peu précise. ' +
    'Pour un encadrement plus fin, on resserre la gamme.</li>' +
    '<li><strong>La courbe d\'étalonnage</strong> (méthode instrumentale). ① On mesure une grandeur G (masse volumique, ' +
    'absorbance, conductivité…) pour chaque étalon et pour la solution à doser. ② On trace G en fonction de t avec les points ' +
    'des étalons. ③ On reporte la valeur de G de la solution à doser et on lit t(X) sur l\'axe horizontal.</li>' +
    '<li>t(X) a l\'unité des concentrations des étalons. La méthode est plus précise et objective, mais demande un appareil de mesure.</li>' +
    '<li><strong>Hors de la gamme.</strong> Si la solution à doser est plus foncée que tous les étalons, ou si sa mesure ' +
    'dépasse celle du dernier étalon, on ne conclut pas : on la <strong>dilue</strong> F fois, on dose la solution diluée, ' +
    'puis on multiplie le résultat par F.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Dosage par étalonnage',
    figures: [{
      legende: 'Courbe d\'étalonnage : on reporte G mesuré, on lit t(X).',
      boundingbox: [-2, 11, 13, -2],
      keepaspectratio: false,
      largeur: 62, hauteur: 42,
      dessine: function (board) {
        var g = '#1e293b', v = '#7c3aed', k;
        function seg(a, b, col, w, dash, fleche) { board.create('segment', [a, b], { strokeColor: col, strokeWidth: w, dash: dash || 0, lastArrow: fleche ? { type: 2, size: 5 } : false, fixed: true, highlight: false }); }
        function t(x, y, txt, col) { board.create('text', [x, y, txt], { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: col || g, cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false }); }
        seg([0, 0], [12, 0], g, 1.6, 0, true); seg([0, 0], [0, 10], g, 1.6, 0, true);
        seg([0, 0], [10, 8.5], '#1d4ed8', 2);
        for (k = 1; k <= 5; k++) board.create('point', [2 * k, 1.7 * k], { name: '', size: 2.5, fillColor: '#1d4ed8', strokeColor: '#1d4ed8', fixed: true, withLabel: false, highlight: false });
        seg([0, 5.95], [7, 5.95], v, 1.6, 2); seg([7, 5.95], [7, 0], v, 1.6, 2, true);
        t(-1, 9.6, 'G'); t(11.6, -1.1, 't'); t(-1.1, 5.95, 'G(X)', v); t(7, -1.1, 't(X)', v); t(3.4, 8.6, 'étalons', '#1d4ed8');
      }
    }],
    points: [
      '<b>Doser</b> : déterminer la concentration en masse \\( t(X) \\) d\'une espèce dans une solution.',
      '<b>Gamme d\'étalonnage</b> : solutions <b>étalons</b> de concentrations connues, préparées par dilutions d\'une solution mère.',
      '<b>Échelle de teinte</b> : on encadre la solution entre deux étalons : t(clair) &lt; t(X) &lt; t(foncé). Rapide, peu précis.',
      '<b>Courbe d\'étalonnage</b> : mesurer G pour chaque étalon · tracer G en fonction de t · reporter G(X), lire \\( t(X) \\).',
      '<b>Hors gamme</b> : diluer F fois, doser, puis multiplier par F.'
    ],
    exemples: [
      'Teinte entre E3 (10 mg/L) et E2 (20 mg/L) : \\( 10 < t(X) < 20 \\) mg/L.',
      'Droite passant par l\'origine, étalon à 20 mg/L : A = 0,40. Si A(X) = 0,70 : \\( t(X) = 20 \\times 0{,}70 \\div 0{,}40 = 35 \\) mg/L.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    var SOLUTIONS = ['mère', 'E1', 'E2', 'E3', 'E4', 'E5'];
    // deux gammes de diiode (mg/L) : chaque étalon est une dilution du précédent, v0 mL dans une fiole de vf mL
    var GAMMES = [
      { cle: 'dix', nom: 'au 1/10', F: 10, v0: 10, vf: 100, vals: [1000, 100, 10, 1, 0.1, 0.01], txt: ['1 000', '100', '10', '1', '0,1', '0,01'], expo: 0.35 },
      { cle: 'deux', nom: 'au 1/2', F: 2, v0: 50, vf: 100, vals: [80, 40, 20, 10, 5, 2.5], txt: ['80', '40', '20', '10', '5', '2,5'], expo: 0.6 }
    ];
    // volet 2 : une solution à doser (sa concentration, que la figure n'écrit jamais) et la gamme à laquelle on la compare
    var TEINTES = [
      { cle: 'A', court: 'solution A', g: GAMMES[1], t: 14, bilan: 'Un encadrement, pas une valeur : la méthode est rapide, mais peu précise.' },
      { cle: 'B', court: 'solution B', g: GAMMES[1], t: 3.5, bilan: 'Plus la teinte est pâle, plus la concentration est petite.' },
      { cle: 'C', court: 'solution C', g: GAMMES[1], t: 60, bilan: 'La solution mère fait partie de la gamme : elle sert aussi d\'étalon.' },
      { cle: 'D', court: 'trop foncée', g: GAMMES[1], t: 120, bilan: 'Hors de la gamme : on dilue la solution à doser, puis on recommence.' },
      { cle: 'E', court: 'gamme au 1/10', g: GAMMES[0], t: 14, bilan: 'Avec des dilutions au 1/10, l\'encadrement est très large : on resserre la gamme.' }
    ];
    // volet 3 : G = a × t + b pour les étalons ; `mesure` est la valeur de G de la solution à doser
    var COURBES = [
      { cle: 'rho', court: 'jus de fruit · masse volumique', nom: 'Le fructose d\'un jus de fruit, par la masse volumique', G: 'ρ', uG: ' kg/L', uT: 'g/L',
        ts: [30, 60, 90, 120, 150], a: 0.0004, b: 1, dec: 3, xmax: 180, ymin: 1, ymax: 1.072, mesure: 1.02,
        bilan: 'Le jus contient environ 50 g de fructose par litre.' },
      { cle: 'abs', court: 'diiode · absorbance', nom: 'Le diiode d\'une solution, par l\'absorbance', G: 'A', uG: '', uT: 'mg/L',
        ts: [10, 20, 30, 40, 50], a: 0.02, b: 0, dec: 2, xmax: 60, ymin: 0, ymax: 1.2, mesure: 0.7,
        bilan: 'L\'absorbance A se mesure au spectrophotomètre : plus la solution est colorée, plus A est grande.' },
      { cle: 'hors', court: 'hors de la gamme', nom: 'Une solution de diiode trop concentrée pour la gamme', G: 'A', uG: '', uT: 'mg/L',
        ts: [10, 20, 30, 40, 50], a: 0.02, b: 0, dec: 2, xmax: 60, ymin: 0, ymax: 1.2, mesure: 1.1,
        bilan: 'On ne prolonge pas la droite : on dilue la solution à doser, puis on recommence.' }
    ];
    var VOLETS = [{ cle: 'gamme', nom: '1 · La gamme d\'étalonnage' }, { cle: 'teinte', nom: '2 · L\'échelle de teinte' }, { cle: 'courbe', nom: '3 · La courbe d\'étalonnage' }];
    var DUREE = { e1: 1100, e2: 1100, e3: 1100, e4: 1100, e5: 1100, bilan: 900, place: 1400, encadre: 900, ecrit: 900, mesure: 1800, droite: 1200, reporte: 1200, lit: 1200 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_T = '#1d4ed8', C_INK = '#1e293b', C_GRIS = '#64748b', C_JAUGE = '#dc2626', C_X = '#7c3aed';
    var C_CLAIR = '#fef3c7', C_IODE = '#d97706';
    function virgule(s) { return String(s).replace('.', ','); }
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function esc(t) { return String(t).replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
    function teinteDe(g, t) { return Math.min(1, 0.78 * Math.pow(t / g.vals[0], g.expo)); }
    function fmtG(ex, v) { return virgule(v.toFixed(ex.dec)); }
    function fmtT(t) { return virgule(Math.round(t * 10) / 10); }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'gamme', phase = 'repos', frac = 0;
    var gamme = GAMMES[0], sit = TEINTES[0], ex = COURBES[0];
    function seq() {
      if (volet === 'gamme') return ['repos', 'e1', 'e2', 'e3', 'e4', 'e5', 'bilan'];
      if (volet === 'teinte') return ['repos', 'place', 'encadre', 'ecrit', 'bilan'];
      return ['repos', 'mesure', 'droite', 'reporte', 'lit', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    function av(ph) { var i = idx(ph); return i <= 0 ? 0 : rang() > i ? 1 : phase === ph ? frac : 0; }
    // volet 2 : le nombre d'étalons plus concentrés que la solution à doser (0 : elle est hors de la gamme)
    function place() { return sit.g.vals.filter(function (v) { return v > sit.t; }).length; }
    // volet 3 : la concentration lue, et si la mesure dépasse le dernier étalon
    function lue() { return (ex.mesure - ex.b) / ex.a; }
    function horsGamme() { return lue() > ex.ts[ex.ts.length - 1] + 1e-9; }
    function gDe(t) { return ex.a * t + ex.b; }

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
    // une fiole jaugée : fond plat, panse ronde, col droit ; son contour et le liquide jusqu'à une hauteur
    function fiole(R, w, hCol) {
      var profil = [], cy = 0.8 * R, hEp = cy + Math.sqrt(R * R - w * w), k, h;
      for (k = 0; k <= 20; k++) { h = hEp * k / 20; profil.push([h, Math.sqrt(Math.max(w * w, R * R - (h - cy) * (h - cy)))]); }
      profil.push([hCol, w]);
      function demi(h) {
        for (var i = 1; i < profil.length; i++) if (h <= profil[i][0]) { var a = profil[i - 1], c = profil[i]; return a[1] + (c[1] - a[1]) * (h - a[0]) / ((c[0] - a[0]) || 1); }
        return w;
      }
      function flancs(haut, x, y) {
        var xs = [], ys = [], hs = [haut], i;
        profil.forEach(function (p) { if (p[0] < haut) hs.push(p[0]); });
        hs.sort(function (u, v) { return u - v; });
        for (i = hs.length - 1; i >= 0; i--) { xs.push(x - demi(hs[i])); ys.push(y + hs[i]); }
        for (i = 0; i < hs.length; i++) { xs.push(x + demi(hs[i])); ys.push(y + hs[i]); }
        return [xs, ys];
      }
      return { contour: function (x, y) { return flancs(hCol, x, y); },
               liquide: function (haut, x, y) { var f = flancs(Math.max(0.5, haut), x, y); f[0].push(f[0][0]); f[1].push(f[1][0]); return f; } };
    }

    // --- Volet 1 : la mère et les cinq fioles ---------------------------------------
    var F1 = fiole(27, 6, 92), F1_Y = 196, F1_J = 74;
    function fx(k) { return 60 + 104 * k; }
    function niveau1(k) { return k === 0 ? F1_J : F1_J * av('e' + k); }
    var gFioles = SOLUTIONS.map(function (nom, k) {
      var c = F1.contour(fx(k), F1_Y), o = { k: k };
      function liq(couleur, op, layer, role) {
        var l = plein([0], [0], couleur, op, layer);
        l.updateDataArray = function () { var f = F1.liquide(niveau1(k), fx(k), F1_Y); this.dataX = f[0]; this.dataY = f[1]; };
        l.mvRole = role; l.mvK = k;
        return l;
      }
      o.clair = liq(C_CLAIR, 0.9, 2, 'gamme-liquide'); o.iode = liq(C_IODE, 0.5, 3, 'gamme-teinte');
      o.verre = courbe(c[0], c[1], { strokeWidth: 2.2 });
      o.jauge = courbe([fx(k) - 10, fx(k) + 10], [F1_Y + F1_J, F1_Y + F1_J], { strokeColor: C_JAUGE, strokeWidth: 2, layer: 5 });
      o.nom = texte(fx(k), F1_Y - 16, nom, C_INK, 13);
      o.t = texte(fx(k), F1_Y - 36, function () { return gamme.txt[k] + ' mg/L'; }, C_T, 12);
      o.t.mvRole = 'gamme-t'; o.t.mvK = k;
      if (k > 0) {
        o.fleche = board.create('segment', [[fx(k - 1) + 16, F1_Y + 112], [fx(k) - 16, F1_Y + 112]], { strokeColor: C_GRIS, strokeWidth: 2.2, lastArrow: { type: 2, size: 6 }, fixed: true, highlight: false, layer: 5, visible: false });
        o.div = texte(fx(k) - 52, F1_Y + 128, function () { return '÷ ' + gamme.F; }, C_GRIS, 13);
        o.div.mvRole = 'gamme-div'; o.div.mvK = k;
      }
      return o;
    });

    // --- Volet 2 : les six tubes de la gamme et la solution à doser ---------------------
    var T_Y0 = 204, T_H = 96, T_W = 16;
    function tx(k) { return 110 + 76 * k; }
    function creneau(j) { return 110 + 76 * (j - 0.5); }
    function xInconnue() { return volet === 'teinte' && depuis('place') ? 585 + (creneau(place()) - 585) * av('place') : 585; }
    function rect(x0, x1, y0, y1) { return [[x0, x1, x1, x0, x0], [y0, y0, y1, y1, y0]]; }
    var gTubes = SOLUTIONS.map(function (nom, k) {
      var r = rect(tx(k) - T_W + 1, tx(k) + T_W - 1, T_Y0 + 1, T_Y0 + T_H), o = {};
      o.clair = plein(r[0], r[1], C_CLAIR, 0.9, 2); o.iode = plein(r[0], r[1], C_IODE, 0.5, 3);
      o.iode.mvRole = 'tube'; o.iode.mvK = k;
      o.verre = courbe([tx(k) - T_W, tx(k) - T_W, tx(k) + T_W, tx(k) + T_W], [T_Y0 + T_H + 22, T_Y0, T_Y0, T_Y0 + T_H + 22], { strokeWidth: 2 });
      o.nom = texte(tx(k), T_Y0 - 16, nom, C_INK, 13);
      o.t = texte(tx(k), T_Y0 - 36, function () { return sit.g.txt[k]; }, C_T, 12);
      o.t.mvRole = 'tube-t'; o.t.mvK = k;
      return o;
    });
    var labUnite = texte(34, T_Y0 - 36, 'mg/L :', C_T, 11);
    function suit(fn) { var c = plein([0], [0], C_CLAIR, 0.9, 6); c.updateDataArray = function () { var r = fn(xInconnue()); this.dataX = r[0]; this.dataY = r[1]; }; return c; }
    var X_CLAIR = suit(function (x) { return rect(x - T_W + 1, x + T_W - 1, T_Y0 + 1, T_Y0 + T_H); });
    var X_IODE = suit(function (x) { return rect(x - T_W + 1, x + T_W - 1, T_Y0 + 1, T_Y0 + T_H); });
    attr(X_IODE, 'fillColor', C_IODE); attr(X_IODE, 'layer', 7);
    X_IODE.mvRole = 'inconnue';
    var X_VERRE = courbe([0], [0], { strokeColor: C_X, strokeWidth: 2.6, layer: 8 });
    X_VERRE.updateDataArray = function () { var x = xInconnue(); this.dataX = [x - T_W, x - T_W, x + T_W, x + T_W]; this.dataY = [T_Y0 + T_H + 22, T_Y0, T_Y0, T_Y0 + T_H + 22]; };
    var labX = texte(xInconnue, T_Y0 + T_H + 38, 'à doser', C_X, 12);
    var labXt = texte(xInconnue, T_Y0 - 36, 't(X) = ?', C_X, 12);
    var CADRE = courbe([0], [0], { strokeColor: C_JAUGE, strokeWidth: 2.6, dash: 2, layer: 9 });
    CADRE.updateDataArray = function () {
      var j = place(), r = rect(tx(Math.max(0, j - 1)) - 24, tx(Math.min(5, j)) + 24, T_Y0 - 48, T_Y0 + T_H + 28);
      this.dataX = r[0]; this.dataY = r[1];
    };
    CADRE.mvRole = 'cadre';
    var labSens = texte(300, T_Y0 + T_H + 66, 'de la plus concentrée (foncée) à la moins concentrée (claire)  →', C_GRIS, 11, { cssStyle: 'font-weight:400;white-space:nowrap' });

    // --- Volet 3 : le repère, les étalons, la droite, les projections -------------------
    var GX0 = 100, GY0 = 166, GW = 300, GH = 216, NT = 6;
    function px(t) { return GX0 + GW * t / ex.xmax; }
    function py(g) { return GY0 + GH * (g - ex.ymin) / (ex.ymax - ex.ymin); }
    var AXES = courbe([GX0, GX0, NaN, GX0, GX0 + GW + 22], [GY0 + GH + 20, GY0, NaN, GY0, GY0], { strokeWidth: 2.2 });
    var GRILLE = (function () {
      var xs = [], ys = [], k;
      for (k = 1; k <= NT; k++) { xs.push(GX0 + GW * k / NT, GX0 + GW * k / NT, NaN); ys.push(GY0, GY0 + GH, NaN); xs.push(GX0, GX0 + GW, NaN); ys.push(GY0 + GH * k / NT, GY0 + GH * k / NT, NaN); }
      return courbe(xs, ys, { strokeColor: '#cbd5e1', strokeWidth: 1, layer: 1 });
    })();
    var TICKS = [], k;
    for (k = 0; k <= NT; k++) (function (k) {
      var a = texte(GX0 + GW * k / NT, GY0 - 14, function () { return virgule(Math.round(ex.xmax * k / NT * 100) / 100); }, C_INK, 11, { cssStyle: 'font-weight:400;white-space:nowrap' });
      var o = texte(GX0 - 8, GY0 + GH * k / NT, function () { return fmtG(ex, ex.ymin + (ex.ymax - ex.ymin) * k / NT); }, C_INK, 11, { anchorX: 'right', cssStyle: 'font-weight:400;white-space:nowrap' });
      a.mvRole = 'tick-x'; o.mvRole = 'tick-y';
      TICKS.push(a, o);
    })(k);
    var labAxeX = texte(GX0 + GW / 2, GY0 - 34, function () { return 'concentration en masse t (' + ex.uT + ')'; }, C_INK, 12);
    var labAxeY = texte(GX0, GY0 + GH + 32, function () { return ex.G + (ex.uG ? ' (' + ex.uG.trim() + ')' : ''); }, C_INK, 13);
    function nbPoints() { return volet === 'courbe' ? Math.round(av('mesure') * ex.ts.length + 1e-9) : 0; }
    var PTS = [0, 1, 2, 3, 4].map(function (i) {
      var p = board.create('point', [function () { return px(ex.ts[i]); }, function () { return py(gDe(ex.ts[i])); }],
        { name: '', size: 4, fillColor: C_T, strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false, layer: 7, visible: false });
      p.mvRole = 'pt-etalon';
      return p;
    });
    var DROITE = courbe([0], [0], { strokeColor: C_T, strokeWidth: 2.4, layer: 5 });
    DROITE.updateDataArray = function () { var tf = ex.ts[ex.ts.length - 1] * Math.max(0.001, av('droite')); this.dataX = [px(0), px(tf)]; this.dataY = [py(gDe(0)), py(gDe(tf))]; };
    DROITE.mvRole = 'droite';
    var PROJ_H = courbe([0], [0], { strokeColor: C_X, strokeWidth: 2.4, dash: 2, layer: 6 });
    PROJ_H.updateDataArray = function () { var fin = horsGamme() ? ex.xmax : lue(); this.dataX = [px(0), px(fin * Math.max(0.001, av('reporte')))]; this.dataY = [py(ex.mesure), py(ex.mesure)]; };
    PROJ_H.mvRole = 'proj-h';
    var PROJ_V = courbe([0], [0], { strokeColor: C_X, strokeWidth: 2.4, dash: 2, layer: 6 });
    PROJ_V.updateDataArray = function () { var x = px(lue()), y = py(ex.mesure); this.dataX = [x, x]; this.dataY = [y, y + (GY0 - y) * Math.max(0.001, av('lit'))]; };
    PROJ_V.mvRole = 'proj-v';
    var PT_X = board.create('point', [function () { return px(horsGamme() ? 0 : lue()); }, function () { return py(ex.mesure); }],
      { name: '', size: 4, fillColor: C_X, strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false, layer: 8, visible: false });
    var labGX = texte(GX0 + 6, function () { return py(ex.mesure) + 11; }, function () { return ex.G + '(X) = ' + fmtG(ex, ex.mesure); }, C_X, 11, { anchorX: 'left' });
    var labTX = texte(function () { return px(lue()); }, GY0 + 12, function () { return fmtT(lue()); }, C_X, 12, { cssStyle: 'font-weight:800;white-space:nowrap;background:#fff;padding:0 3px' });
    labTX.mvRole = 'lecture';
    var labEtalons = texte(532, GY0 + GH + 4, 'Mesures', C_INK, 13);
    var LIGNES = [0, 1, 2, 3, 4].map(function (i) {
      var t = texte(532, GY0 + GH - 22 - 24 * i, function () { return 'E' + (i + 1) + ' : ' + fmtT(ex.ts[i]) + ' ' + ex.uT + ' → ' + fmtG(ex, gDe(ex.ts[i])) + ex.uG; }, C_T, 12);
      t.mvRole = 'ligne-etalon';
      return t;
    });
    var ligneX = texte(532, GY0 + GH - 22 - 24 * 5 - 8, function () {
      return 'X : ' + (fini('lit') && !horsGamme() ? fmtT(lue()) + ' ' + ex.uT : '?') + ' → ' + fmtG(ex, ex.mesure) + ex.uG;
    }, C_X, 12);
    ligneX.mvRole = 'ligne-doser';

    // --- Les lignes de texte ------------------------------------------------------
    var titre = texte(320, 456, function () {
      if (volet === 'gamme') return 'Une gamme d\'étalonnage de diiode, par dilutions ' + gamme.nom;
      if (volet === 'teinte') return 'Échelle de teinte : où se place la solution à doser ?';
      return ex.nom;
    }, C_INK, 19, { cssStyle: 'font-weight:800;white-space:nowrap' });
    titre.mvRole = 'titre';
    function etape1() { return Math.min(5, Math.max(1, rang())); }
    function legende() {
      if (volet === 'gamme') {
        if (depuis('bilan')) return 'Cinq solutions étalons de concentrations connues, de moins en moins concentrées.';
        if (depuis('e1')) { var k = etape1(); return 'On prélève ' + gamme.v0 + ' mL de ' + (k === 1 ? 'solution mère' : 'E' + (k - 1)) + ', on complète à ' + gamme.vf + ' mL dans une fiole jaugée : F = ' + gamme.vf + ' ÷ ' + gamme.v0 + ' = ' + gamme.F + '.'; }
        return 'On part d\'une solution mère de concentration connue, et on la dilue plusieurs fois de suite.';
      }
      if (volet === 'teinte') {
        if (depuis('bilan')) return sit.bilan;
        if (depuis('ecrit')) return place() === 0 ? 'On ne peut pas l\'encadrer : il n\'y a pas d\'étalon plus foncé.' : 'On écrit l\'encadrement de la concentration.';
        if (depuis('encadre')) return place() === 0 ? 'Elle est plus foncée que la solution la plus concentrée de la gamme.' : 'On repère les deux étalons qui l\'encadrent : l\'un plus foncé, l\'autre plus clair.';
        if (depuis('place')) return 'Mêmes tubes, même volume, même éclairage : on compare les teintes.';
        return 'Plus la solution est concentrée, plus elle est foncée. Où placer la solution à doser ?';
      }
      if (depuis('bilan')) return horsGamme() ? 'Sans étalon plus concentré, pas de résultat.' : 'La concentration lue a l\'unité de celles des étalons : des ' + ex.uT + '.';
      if (depuis('lit')) return horsGamme() ? 'La mesure dépasse celle du dernier étalon : la droite ne permet pas de conclure.' : '③ On descend jusqu\'à l\'axe horizontal : on lit la concentration t(X).';
      if (depuis('reporte')) return '③ On reporte la valeur de ' + ex.G + ' mesurée pour la solution à doser, jusqu\'à la droite.';
      if (depuis('droite')) return '② On trace la courbe d\'étalonnage : ici une droite, qui passe par les points des étalons.';
      if (depuis('mesure')) return '① On mesure ' + ex.G + ' pour chaque étalon (et pour la solution à doser) : un point par étalon.';
      return 'On mesure une grandeur ' + ex.G + ' qui dépend de la concentration : comment en tirer t(X) ?';
    }
    var labLegende = texte(320, 428, legende, C_GRIS, 13, { cssStyle: 'font-weight:400;white-space:nowrap' });
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'gamme') { var k = etape1(); return 't(E' + k + ') = t(' + (k === 1 ? 'mère' : 'E' + (k - 1)) + ') ÷ ' + gamme.F + ' = ' + gamme.txt[k - 1] + ' ÷ ' + gamme.F + ' = ' + gamme.txt[k] + ' mg/L'; }
      if (volet === 'teinte') {
        var j = place(), g = sit.g;
        if (j === 0) return 't(X) > t(mère) : t(X) > ' + g.txt[0] + ' mg/L — hors de la gamme';
        return 't(' + SOLUTIONS[j] + ') < t(X) < t(' + SOLUTIONS[j - 1] + ') : ' + g.txt[j] + ' mg/L < t(X) < ' + g.txt[j - 1] + ' mg/L';
      }
      if (horsGamme()) return ex.G + '(X) = ' + fmtG(ex, ex.mesure) + ' > ' + fmtG(ex, gDe(ex.ts[ex.ts.length - 1])) + ' (dernier étalon) : pas de lecture';
      return ex.G + '(X) = ' + fmtG(ex, ex.mesure) + ex.uG + '  →  t(X) = ' + fmtT(lue()) + ' ' + ex.uT;
    }
    function ligne2() {
      if (volet === 'gamme') return 'De la mère à E5, la concentration a été divisée ' + (SOLUTIONS.length - 1) + ' fois par ' + gamme.F + '.';
      if (volet === 'teinte') return sit.bilan;
      return ex.bilan;
    }
    var labLigne1 = texte(320, 98, ligne1, C_INK, 15, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' });
    var labLigne2 = texte(320, 58, ligne2, C_GRIS, 13);
    labLigne1.mvRole = 'ligne1'; labLigne2.mvRole = 'ligne2';

    function refresh() {
      var V1 = volet === 'gamme', V2 = volet === 'teinte', V3 = volet === 'courbe';
      // volet 1
      gFioles.forEach(function (o) {
        var k = o.k, la = V1 && (k === 0 || depuis('e' + k)), faite = V1 && (k === 0 || fini('e' + k));
        show(o.verre, V1); show(o.jauge, V1); show(o.nom, V1);
        show(o.clair, la); show(o.iode, la); attr(o.iode, 'fillOpacity', teinteDe(gamme, gamme.vals[k]));
        show(o.t, faite);
        if (o.fleche) { show(o.fleche, la); show(o.div, la); }
      });
      // volet 2
      gTubes.forEach(function (o, k) {
        [o.clair, o.iode, o.verre, o.nom, o.t].forEach(function (x) { show(x, V2); });
        attr(o.iode, 'fillOpacity', teinteDe(sit.g, sit.g.vals[k]));
      });
      [labUnite, X_CLAIR, X_IODE, X_VERRE, labX, labSens].forEach(function (x) { show(x, V2); });
      attr(X_IODE, 'fillOpacity', teinteDe(sit.g, sit.t));
      show(labXt, V2 && !depuis('place'));
      show(CADRE, V2 && depuis('encadre'));
      // volet 3
      [AXES, GRILLE, labAxeX, labAxeY, labEtalons].forEach(function (x) { show(x, V3); });
      TICKS.forEach(function (x) { show(x, V3); });
      var n = nbPoints();
      PTS.forEach(function (p, i) { show(p, V3 && i < n); });
      LIGNES.forEach(function (t, i) { show(t, V3 && i < n); });
      show(ligneX, V3 && fini('mesure'));
      show(DROITE, V3 && depuis('droite'));
      show(PROJ_H, V3 && depuis('reporte')); show(labGX, V3 && depuis('reporte'));
      show(PROJ_V, V3 && depuis('lit') && !horsGamme());
      show(PT_X, V3 && fini('reporte') && !horsGamme());
      show(labTX, V3 && fini('lit') && !horsGamme());
      // les lignes
      show(labLigne1, (V1 && depuis('e1')) || (V2 && depuis('ecrit')) || (V3 && fini('lit')));
      show(labLigne2, (V1 && depuis('bilan')) || (V3 && depuis('bilan')));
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
      if (volet === 'gamme') {
        var faites = depuis('bilan') ? 5 : fini(phase) ? rang() : Math.max(0, rang() - 1);
        h = '<div class="props-label">Le principe</div>' +
            '<p style="margin:.2rem 0 .5rem">Une ' + b('gamme d\'étalonnage') + ' est une série de ' + b('solutions étalons') + ', de concentrations connues, préparées par dilutions d\'une solution mère.</p>' +
            '<div class="props-label">Les concentrations (mg/L)</div>' +
            '<p style="margin:.2rem 0 0">' + SOLUTIONS.map(function (s, k) { return s + ' : ' + (k <= faites ? b(col(C_T, gamme.txt[k])) : '…'); }).join(' · ') + '</p>';
      } else if (volet === 'teinte') {
        h = '<div class="props-label">La méthode visuelle</div>' +
            '<p style="margin:.2rem 0 .5rem">On compare la teinte de la solution à doser à celles des étalons, dans les ' + b('mêmes conditions') + ' (tubes, volume, éclairage).</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('ecrit') ? b(col(C_X, esc(ligne1()))) + (fini('bilan') ? '<br>' + sit.bilan : '') : 'Lance l\'animation.') + '</p>';
      } else {
        var e = rang();
        h = '<div class="props-label">La méthode instrumentale</div>' +
            '<ol style="margin:.2rem 0 .5rem;padding-left:1.2rem">' + ['Mesurer ' + ex.G + ' pour chaque étalon et pour la solution à doser', 'Tracer ' + ex.G + ' en fonction de t : la courbe d\'étalonnage', 'Reporter ' + ex.G + '(X) et lire t(X)'].map(function (g, i) {
              var actif = i === 0 ? e === 1 : i === 1 ? e === 2 : e === 3 || e === 4, pasEncore = i === 0 ? e < 1 : i === 1 ? e < 2 : e < 3;
              return '<li' + (actif ? ' style="font-weight:700;color:' + C_T + '"' : pasEncore ? ' style="color:#94a3b8"' : '') + '>' + g + '</li>';
            }).join('') + '</ol>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('lit') ? b(col(C_X, esc(ligne1()))) + (fini('bilan') ? '<br>' + ex.bilan : '') : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, gammes: {}, teintes: {}, courbes: {} }, rangees = {};
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset dos-volet' + (v.cle === volet ? ' active' : ''); });
      GAMMES.forEach(function (e) { chips.gammes[e.cle].className = 'ineq-preset dos-gamme' + (e === gamme ? ' active' : ''); });
      TEINTES.forEach(function (e) { chips.teintes[e.cle].className = 'ineq-preset dos-teinte' + (e === sit ? ' active' : ''); });
      COURBES.forEach(function (e) { chips.courbes[e.cle].className = 'ineq-preset dos-courbe' + (e === ex ? ' active' : ''); });
      rangees.gammes.style.display = volet === 'gamme' ? '' : 'none';
      rangees.teintes.style.display = volet === 'teinte' ? '' : 'none';
      rangees.courbes.style.display = volet === 'courbe' ? '' : 'none';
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
    var rowVolets = rangee('dos-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rangees.gammes = rangee('dos-gammes'); intitule(rangees.gammes, 'Dilutions :');
    GAMMES.forEach(function (e) { pastille(rangees.gammes, chips.gammes, e.cle, e.nom + ' (' + e.v0 + ' mL dans ' + e.vf + ' mL)', function () { gamme = e; lancer(); }); });
    rangees.teintes = rangee('dos-teintes'); intitule(rangees.teintes, 'Je dose :');
    TEINTES.forEach(function (e) { pastille(rangees.teintes, chips.teintes, e.cle, e.court, function () { sit = e; lancer(); }); });
    rangees.courbes = rangee('dos-courbes'); intitule(rangees.courbes, 'Je dose :');
    COURBES.forEach(function (e) { pastille(rangees.courbes, chips.courbes, e.cle, e.court, function () { ex = e; lancer(); }); });
    [rowVolets, rangees.gammes, rangees.teintes, rangees.courbes].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
