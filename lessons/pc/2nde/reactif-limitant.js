/*
 * Réactif limitant et bilan de matière (2nde, physique-chimie — fiche A10 (2)
 * du livre de la classe).
 *
 * Quatre volets :
 *
 *  1. ÉTAT INITIAL, ÉTAT FINAL. Un diagramme en barres des quantités de
 *     matière : les réactifs diminuent, les produits augmentent, une espèce
 *     spectatrice ne varie pas.
 *
 *  2. TROUVER LE RÉACTIF LIMITANT. On compare n(A) ÷ a et n(B) ÷ b : le plus
 *     petit rapport désigne le réactif limitant ; l'égalité, un mélange
 *     stœchiométrique.
 *
 *  3. FAIRE LE BILAN. Le tableau du livre : état initial, consommé ou formé
 *     (proportionnel aux coefficients), état final.
 *
 *  4. ENDOTHERMIQUE OU EXOTHERMIQUE. La température du système augmente
 *     (il libère de l'énergie) ou diminue (il en reçoit).
 *
 * Comme le livre, la leçon n'utilise pas de tableau d'avancement : elle
 * passe par les rapports quantité ÷ coefficient et la proportionnalité.
 *
 * Rien n'est écrit en table : le réactif limitant, les quantités consommées,
 * formées et finales sont CALCULÉS à partir des coefficients et des
 * quantités initiales (comptées en dixièmes, donc en entiers).
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, la situation, la phase, son avancement) que refresh()
 * traduit en attributs AVANT board.update().
 */
MathsView.register({
  id: 'reactif-limitant',
  title: 'Réactif limitant et bilan de matière',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Transformations de la matière',
  exercices: ['pc-reactif-limitant'],
  theme: 'Système chimique, état initial, état final, transformation totale, réactif limitant, mélange stœchiométrique, bilan de matière, transformation chimique endothermique ou exothermique',
  description:
    'Lors d\'une transformation chimique, le système évolue d\'un <strong>état initial</strong> à un <strong>état final</strong>. Quand la transformation est totale, ' +
    'elle s\'arrête parce qu\'un réactif est entièrement consommé : c\'est le <strong>réactif limitant</strong>.' +
    '<br>Quatre volets : le diagramme <strong>état initial / état final</strong>, <strong>trouver le réactif limitant</strong>, <strong>faire le bilan</strong> de matière, ' +
    'et le caractère <strong>endothermique ou exothermique</strong> d\'une transformation chimique.' +
    '<br>Choisis un volet et une situation, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Système chimique</strong> : un ensemble d\'espèces chimiques, caractérisé par sa composition (espèces, états physiques, quantités), sa température et sa pression.</li>' +
    '<li><strong>État initial, état final.</strong> L\'état initial est le système juste avant le début de la transformation ; l\'état final, le système une fois la transformation terminée.</li>' +
    '<li><strong>Évolution.</strong> La quantité de matière d\'un réactif diminue, celle d\'un produit augmente, celle d\'une espèce spectatrice ne varie pas.</li>' +
    '<li><strong>Exemple du cours.</strong> Combustion du méthane, CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O : avec 2 mol de méthane et 4 mol de dioxygène, ' +
    'l\'état final contient 2 mol de dioxyde de carbone et 4 mol d\'eau, et plus aucun réactif.</li>' +
    '<li><strong>Réactif limitant.</strong> Lors d\'une transformation totale, l\'un au moins des réactifs est entièrement consommé : c\'est le réactif limitant.</li>' +
    '<li><strong>Le trouver.</strong> Pour a A + b B → c C, on compare n<sub>i</sub>(A) ÷ a et n<sub>i</sub>(B) ÷ b : le plus petit rapport désigne le réactif limitant.</li>' +
    '<li><strong>Mélange stœchiométrique.</strong> Si les deux rapports sont égaux, les deux réactifs sont entièrement consommés : ils ont été mélangés dans les proportions stœchiométriques.</li>' +
    '<li><strong>Bilan de matière.</strong> Les quantités consommées et formées sont proportionnelles aux coefficients : n(A)<sub>conso</sub> ÷ a = n(B)<sub>conso</sub> ÷ b = n(C)<sub>formé</sub> ÷ c. ' +
    'Si A est limitant, n(A)<sub>conso</sub> = n<sub>i</sub>(A).</li>' +
    '<li><strong>Exemple du cours.</strong> Cu<sup>2+</sup> + 2 HO<sup>−</sup> → Cu(OH)<sub>2</sub> avec 2,0 mol de Cu<sup>2+</sup> et 5,0 mol de HO<sup>−</sup> : 2,0 ÷ 1 &lt; 5,0 ÷ 2, Cu<sup>2+</sup> est limitant. ' +
    'Il se consomme 4,0 mol de HO<sup>−</sup>, il en reste 1,0 mol, et il se forme 2,0 mol de Cu(OH)<sub>2</sub>.</li>' +
    '<li><strong>Exothermique</strong> : le système chimique libère de l\'énergie au milieu extérieur, sa température augmente. ' +
    '<strong>Endothermique</strong> : il reçoit de l\'énergie du milieu extérieur, sa température diminue.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Réactif limitant et bilan de matière',
    figures: [{
      legende: 'Bilan de matière, en mol : l\'ion cuivre(II) est le réactif limitant.',
      boundingbox: [0, 5, 10, 0],
      keepaspectratio: false,
      largeur: 66, hauteur: 30,
      dessine: function (board) {
        function t(x, y, s, c, g, taille) { board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 8.5, color: c || '#1e293b', cssStyle: 'font-weight:' + (g ? 800 : 400), fixed: true, highlight: false }); }
        t(5, 4.4, 'Cu<sup>2+</sup> + 2 HO<sup>−</sup> → Cu(OH)<sub>2</sub>', '#1e293b', true, 10);
        t(4, 3.4, 'initial', '#64748b'); t(6.4, 3.4, 'conso. / formé', '#64748b'); t(8.8, 3.4, 'final', '#64748b');
        [['Cu<sup>2+</sup>', '2,0', '− 2,0', '0'], ['HO<sup>−</sup>', '5,0', '− 4,0', '1,0'], ['Cu(OH)<sub>2</sub>', '0', '+ 2,0', '2,0']].forEach(function (r, i) {
          var y = 2.6 - i * 0.8;
          t(1.5, y, r[0], '#1e293b', true); t(4, y, r[1]); t(6.4, y, r[2], i < 2 ? '#b45309' : '#0369a1'); t(8.8, y, r[3], '#1e293b', true);
        });
      }
    }],
    points: [
      'Un <b>réactif</b> est consommé, un <b>produit</b> est formé, une espèce <b>spectatrice</b> ne varie pas.',
      '<b>Réactif limitant</b> : entièrement consommé à l\'état final. Pour a A + b B → c C, c\'est celui dont le rapport n<sub>i</sub> ÷ coefficient est le plus petit.',
      'Rapports égaux : <b>mélange stœchiométrique</b>, les deux réactifs sont entièrement consommés.',
      'Quantités consommées et formées proportionnelles aux coefficients.',
      '<b>Exothermique</b> : la température du système augmente. <b>Endothermique</b> : elle diminue.'
    ],
    exemples: [
      '2,0 mol de Cu<sup>2+</sup> et 5,0 mol de HO<sup>−</sup> : \\( \\dfrac{2{,}0}{1} < \\dfrac{5{,}0}{2} \\), Cu<sup>2+</sup> est limitant.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    function h(f, q) { return f.replace(/(\d+)/g, '<sub>$1</sub>') + (q ? '<sup>' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') + '</sup>' : ''); }
    // réactifs : [écriture, coefficient, quantité initiale en dixièmes] ; produits : [écriture, coefficient]
    var SITUATIONS = [
      { cle: 'methane', chip: 'méthane + dioxygène', nom: 'combustion du méthane', r: [[h('CH4'), 1, 20], [h('O2'), 2, 40]], p: [[h('CO2'), 1], [h('H2O'), 2]] },
      { cle: 'cuivre', chip: 'Cu²⁺ + HO⁻', nom: 'précipité d\'hydroxyde de cuivre(II)', r: [[h('Cu', 2), 1, 20], [h('HO', -1), 2, 50]], p: [[h('Cu(OH)2'), 1]] },
      { cle: 'fer', chip: 'fer + acide', nom: 'fer et acide chlorhydrique', r: [[h('Fe'), 1, 20], [h('H', 1), 2, 20]], p: [[h('Fe', 2), 1], [h('H2'), 1]], spect: [h('Cl', -1), 20] },
      { cle: 'eau', chip: 'H₂ + O₂', nom: 'synthèse de l\'eau', r: [[h('H2'), 2, 30], [h('O2'), 1, 20]], p: [[h('H2O'), 2]] },
      { cle: 'ammoniac', chip: 'N₂ + H₂', nom: 'synthèse de l\'ammoniac', r: [[h('N2'), 1, 10], [h('H2'), 3, 45]], p: [[h('NH3'), 2]] },
      { cle: 'sandwich', chip: 'les sandwichs', nom: 'la recette du sandwich', r: [['pains', 1, 50], ['tranches', 2, 60]], p: [['sandwichs', 1]], objets: true, eq: '1 pain + 2 tranches de fromage → 1 sandwich' }
    ];
    // le bilan, CALCULÉ : rapports, réactif(s) limitant(s), quantités consommées, formées, finales (en dixièmes)
    SITUATIONS.forEach(function (s) {
      var rapports = s.r.map(function (x) { return x[2] / x[1]; }), x = Math.min.apply(null, rapports);
      s.rapports = rapports; s.x = x;
      s.lim = rapports.map(function (v, i) { return v === x ? i : -1; }).filter(function (i) { return i >= 0; });
      s.esp = s.r.map(function (r, i) { return { html: r[0], coef: r[1], type: 'r', ni: r[2], var_: -r[1] * x, nf: r[2] - r[1] * x, limitant: rapports[i] === x }; })
        .concat(s.p.map(function (p) { return { html: p[0], coef: p[1], type: 'p', ni: 0, var_: p[1] * x, nf: p[1] * x }; }))
        .concat(s.spect ? [{ html: s.spect[0], coef: 0, type: 's', ni: s.spect[1], var_: 0, nf: s.spect[1] }] : []);
      s.max = Math.max.apply(null, s.esp.map(function (e) { return Math.max(e.ni, e.nf); }));
    });
    var VOLETS = [{ cle: 'etats', nom: '1 · État initial, état final' }, { cle: 'limitant', nom: '2 · Trouver le réactif limitant' }, { cle: 'bilan', nom: '3 · Faire le bilan' }, { cle: 'thermo', nom: '4 · Endothermique ou exothermique' }];
    var DUREE = { evolution: 1800, exo: 1600, endo: 1600 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_X = '#7c3aed', C_R = '#b45309', C_P = '#0369a1', C_S = '#94a3b8', C_LIM = '#dc2626', C_EXO = '#dc2626', C_ENDO = '#2563eb';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
    // une quantité en dixièmes, écrite : « 2,0 » en moles, « 4 » pour les objets
    function nb(v, s) { return v === 0 ? '0' : (s || sit).objets ? String(Math.round(v / 10)) : (v / 10).toFixed(1).replace('.', ','); }
    function qte(v, s) { return nb(v, s) + ((s || sit).objets ? '' : ' mol'); }
    function equationHtml(s) {
      if (s.eq) return s.eq;
      function cote(a) { return a.map(function (x) { return (x[1] > 1 ? col(C_X, x[1]) + ' ' : '') + x[0]; }).join(' + '); }
      return cote(s.r) + ' → ' + cote(s.p);
    }
    function couleur(e) { return e.type === 'r' ? C_R : e.type === 'p' ? C_P : C_S; }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'etats', phase = 'repos', frac = 0, sit = SITUATIONS[0];
    function seq() {
      if (volet === 'etats') return ['repos', 'initial', 'evolution', 'final', 'roles', 'spect', 'bilan'];
      if (volet === 'limitant') return ['repos', 'equation', 'initial', 'rapports', 'compare', 'arret', 'bilan'];
      if (volet === 'bilan') return ['repos', 'initial', 'limitant', 'conso', 'final', 'bilan'];
      return ['repos', 'systeme', 'exo', 'endo', 'bilan'];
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
    function trait(x1, y1, x2, y2, attrs) {
      var o = { strokeColor: C_GR, strokeWidth: 2, fixed: true, highlight: false, layer: 4, visible: false };
      for (var k in attrs) o[k] = attrs[k];
      var p1 = board.create('point', [x1, y1], { visible: false, name: '', fixed: true }), p2 = board.create('point', [x2, y2], { visible: false, name: '', fixed: true });
      return board.create('segment', [p1, p2], o);
    }
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' }, GAUCHE = { anchorX: 'left' };

    // --- Volet 1 : le diagramme en barres -------------------------------------------------
    var BASE = 196, HMAX = 168, PAS = 46, CX_I = 175, CX_F = 465;
    function xBarre(k, cx) { return cx + (k - (sit.esp.length - 1) / 2) * PAS; }
    function hPx(v) { return v / sit.max * HMAX; }
    var BARRES = [0, 1, 2, 3, 4].map(function (k) {
      function e() { return sit.esp[k]; }
      function vF() { return e() ? e().ni + av('evolution') * (e().nf - e().ni) : 0; }
      function barre(cx, valeur, roleB, roleV) {
        var s = trait(function () { return xBarre(k, cx); }, BASE, function () { return xBarre(k, cx); }, function () { return BASE + hPx(valeur()); }, { strokeWidth: 30, layer: 5 });
        var v = texte(function () { return xBarre(k, cx); }, function () { return BASE + hPx(valeur()) + 13; }, function () { return e() ? nb(valeur()) : ''; }, C_INK, 12.5);
        var n = texte(function () { return xBarre(k, cx); }, BASE - 15, function () { return e() ? e().html : ''; }, C_INK, 12.5);
        s.mvRole = roleB; v.mvRole = roleV; n.mvRole = 'nom-esp'; s.mvK = v.mvK = n.mvK = k;
        return { s: s, v: v, n: n };
      }
      return { k: k, i: barre(CX_I, function () { return e() ? e().ni : 0; }, 'barre-i', 'val-i'), f: barre(CX_F, vF, 'barre-f', 'val-f') };
    });
    var solI = trait(60, BASE, 290, BASE, { strokeWidth: 1.5 }), solF = trait(350, BASE, 580, BASE, { strokeWidth: 1.5 });
    var labEI = texte(CX_I, BASE - 38, 'État initial', C_GR, 13), labEF = texte(CX_F, BASE - 38, 'État final', C_GR, 13);
    var labUnite = texte(60, 398, function () { return sit.objets ? 'nombre' : 'quantité de matière (mol)'; }, C_GR, 11.5, { anchorX: 'left', cssStyle: 'font-weight:400;white-space:nowrap' });
    labEI.mvRole = 'etat-i'; labEF.mvRole = 'etat-f';
    var labRoles = texte(320, 124, col(C_R, 'Réactifs : leur quantité diminue') + '   ·   ' + col(C_P, 'Produits : leur quantité augmente'), C_INK, 13.5);
    var labSpect = texte(320, 98, function () {
      return sit.spect ? 'Espèce spectatrice ' + sit.spect[0] + ' : sa quantité ne varie pas.' : 'Une espèce spectatrice garderait la même quantité : elle n\'intervient pas.';
    }, C_GR, 13.5);
    labRoles.mvRole = 'roles'; labSpect.mvRole = 'spect';

    // --- Volets 2 et 3 : l'équation ---------------------------------------------------------
    var labEq = texte(320, 388, function () { return equationHtml(sit); }, C_INK, 18, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f8fafc;padding:4px 12px;border-radius:10px' });
    labEq.mvRole = 'eq';

    // --- Volet 2 : les rapports ---------------------------------------------------------------
    var labInit = texte(320, 344, function () { return 'État initial : ' + sit.r.map(function (r) { return qte(r[2]) + (sit.objets ? ' ' : ' de ') + r[0]; }).join(' et ') + '.'; }, C_INK, 14);
    labInit.mvRole = 'init';
    var X_BR = 400, L_BR = 170;
    var RAPPORTS = [0, 1].map(function (i) {
      var y = 296 - i * 36;
      function r() { return sit.r[i]; }
      var t = texte(70, y, function () { return r()[0] + ' : quantité ÷ coefficient = ' + nb(r()[2]) + ' ÷ ' + r()[1] + ' = ' + b(nb(sit.rapports[i])); }, C_INK, 14, GAUCHE);
      var s = trait(X_BR, y, function () { return X_BR + L_BR * sit.rapports[i] / Math.max.apply(null, sit.rapports) * Math.max(0.02, av('rapports')); }, y, { strokeWidth: 14, strokeColor: C_R, layer: 5 });
      t.mvRole = 'rapport'; s.mvRole = 'barre-rapport'; t.mvI = s.mvI = i;
      return { t: t, s: s, i: i };
    });
    var labCompare = texte(320, 208, function () {
      return sit.lim.length > 1 ? 'Les deux rapports sont égaux : le mélange est stœchiométrique.' : 'Le plus petit rapport est celui ' + (sit.objets ? 'des ' : 'de ') + sit.r[sit.lim[0]][0] + ' : c\'est ' + (sit.objets ? 'l\'ingrédient' : 'le réactif') + ' limitant.';
    }, C_LIM, 14.5);
    var labArret = texte(320, 174, function () {
      if (sit.lim.length > 1) return 'Les deux réactifs sont entièrement consommés.';
      var l = sit.lim[0];
      if (sit.objets) return 'Toutes les ' + sit.r[l][0] + ' sont utilisées : la fabrication s\'arrête. Il reste des ' + sit.r[1 - l][0] + '.';
      return sit.r[l][0] + ' est entièrement consommé : la transformation s\'arrête. Il reste ' + sit.r[1 - l][0] + ', en excès.';
    }, C_INK, 13.5);
    labCompare.mvRole = 'compare'; labArret.mvRole = 'arret';

    // --- Volet 3 : le tableau de bilan ------------------------------------------------------
    var X_T = [130, 280, 410, 540], Y_TETE = 346;
    var TETES = ['espèce', 'état initial', 'consommé / formé', 'état final'].map(function (t, i) { var o = texte(X_T[i], Y_TETE, t, C_GR, 12.5); o.mvRole = 'tete'; return o; });
    var LIGNES = [0, 1, 2, 3, 4].map(function (k) {
      var y = 314 - k * 30;
      function e() { return sit.esp[k]; }
      var c = { k: k,
        esp: texte(X_T[0], y, function () { return e() ? e().html : ''; }, C_INK, 14),
        ni: texte(X_T[1], y, function () { return e() ? nb(e().ni) : ''; }, C_INK, 14, FIN),
        v: texte(X_T[2], y, function () { return !e() ? '' : e().type === 's' ? '—' : (e().type === 'r' ? '− ' : '+ ') + nb(Math.abs(e().var_)); }, C_R, 14),
        nf: texte(X_T[3], y, function () { return e() ? nb(e().nf) : ''; }, C_INK, 14.5, GRAS) };
      c.esp.mvRole = 't-esp'; c.ni.mvRole = 't-ni'; c.v.mvRole = 't-var'; c.nf.mvRole = 't-nf';
      c.esp.mvK = c.ni.mvK = c.v.mvK = c.nf.mvK = k;
      return c;
    });
    var labLim3 = texte(320, 150, function () {
      var r = sit.r;
      if (sit.lim.length > 1) return 'Mélange stœchiométrique : ' + nb(r[0][2]) + ' ÷ ' + r[0][1] + ' = ' + nb(r[1][2]) + ' ÷ ' + r[1][1] + '.';
      var l = sit.lim[0], o = 1 - l;
      return (sit.objets ? 'Ingrédient limitant : les ' : 'Réactif limitant : ') + r[l][0] + ', car ' + nb(r[l][2]) + ' ÷ ' + r[l][1] + ' &lt; ' + nb(r[o][2]) + ' ÷ ' + r[o][1] + '.';
    }, C_LIM, 14);
    var labProp = texte(320, 120, function () { return 'Consommé ou formé = coefficient × ' + nb(sit.x) + '  (proportionnalité avec les coefficients).'; }, C_INK, 13.5);
    labLim3.mvRole = 'lim3'; labProp.mvRole = 'prop';

    // --- Volet 4 : deux thermomètres ---------------------------------------------------------
    var T0 = 20, Y_T0 = 214, PX_DEG = 2.2;
    function yT(T) { return Y_T0 + (T + 10) * PX_DEG; }
    function thermo(x, cote, coulT, delta, phaseT) {
      function T() { return T0 + delta * av(phaseT); }
      var tube = trait(x, yT(-10), x, yT(60), { strokeWidth: 20, strokeColor: '#e2e8f0', layer: 3 });
      var niveau = trait(x, yT(-10), x, function () { return yT(T()); }, { strokeWidth: 10, strokeColor: coulT, layer: 5 });
      var val = texte(x + 26, function () { return yT(T()); }, function () { return Math.round(T()) + ' °C'; }, coulT, 14, GAUCHE);
      var nom = texte(x, 400, cote === 'exo' ? 'Transformation exothermique' : 'Transformation endothermique', coulT, 14, GRAS);
      var l1 = texte(x, 178, cote === 'exo' ? 'Le système libère de l\'énergie :' : 'Le système reçoit de l\'énergie :', C_INK, 13);
      var l2 = texte(x, 158, cote === 'exo' ? 'sa température augmente.' : 'sa température diminue.', coulT, 13.5);
      var ex = texte(x, 130, cote === 'exo' ? 'Exemple : une combustion.' : 'Exemple : vinaigre et bicarbonate.', C_GR, 12.5, FIN);
      niveau.mvRole = 'thermo-niveau'; val.mvRole = 'thermo-T'; nom.mvRole = 'thermo-nom'; l2.mvRole = 'thermo-effet'; tube.mvRole = 'thermo-tube';
      niveau.mvCote = val.mvCote = nom.mvCote = l2.mvCote = tube.mvCote = cote;
      return { tube: tube, niveau: niveau, val: val, nom: nom, l1: l1, l2: l2, ex: ex, ph: phaseT };
    }
    var THERMOS = [thermo(170, 'exo', C_EXO, 25, 'exo'), thermo(470, 'endo', C_ENDO, -12, 'endo')];

    function titreDe() {
      if (volet === 'etats') return 'État initial, état final : ' + sit.nom;
      if (volet === 'limitant') return 'Quel est le réactif limitant ?';
      if (volet === 'bilan') return 'Le bilan de matière : ' + sit.nom;
      return 'Endothermique ou exothermique ?';
    }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'etats') {
        if (depuis('bilan')) return 'Le système a changé de composition.';
        if (depuis('spect')) return 'Tout ce qui est présent ne réagit pas forcément.';
        if (depuis('roles')) return 'On reconnaît réactifs et produits à l\'évolution de leur quantité.';
        if (depuis('final')) return 'L\'état final : le système une fois la transformation terminée.';
        if (depuis('evolution')) return 'La transformation a lieu : les quantités évoluent.';
        return 'L\'état initial : le système juste avant le début de la transformation.';
      }
      if (volet === 'limitant') {
        if (depuis('bilan')) return 'Le réactif limitant n\'est pas toujours celui dont la quantité est la plus petite.';
        if (depuis('arret')) return 'Sans réactif limitant, plus de transformation.';
        if (depuis('compare')) return 'On compare les deux rapports.';
        if (depuis('rapports')) return 'On divise chaque quantité initiale par le coefficient du réactif.';
        if (depuis('initial')) return 'Les quantités mises en présence.';
        return 'L\'équation donne les proportions dans lesquelles les réactifs réagissent.';
      }
      if (volet === 'bilan') {
        if (depuis('bilan')) return 'Le bilan donne la composition du système à l\'état final.';
        if (depuis('final')) return 'État final = état initial − consommé, ou + formé.';
        if (depuis('conso')) return 'Le réactif limitant est entièrement consommé ; le reste suit par proportionnalité.';
        if (depuis('limitant')) return 'On cherche d\'abord le réactif limitant.';
        return 'On range les quantités initiales dans un tableau' + (sit.objets ? '.' : ', en mol.');
      }
      if (depuis('bilan')) return 'Un thermomètre suffit pour trancher.';
      if (depuis('endo')) return 'Le système prend de l\'énergie au milieu extérieur.';
      if (depuis('exo')) return 'Le système donne de l\'énergie au milieu extérieur.';
      return 'On suit la température du système chimique pendant la transformation.';
    }
    var labLegende = texte(320, 430, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'etats') return 'État final : ' + sit.esp.filter(function (e) { return e.nf > 0; }).map(function (e) { return qte(e.nf) + (sit.objets ? ' ' : ' de ') + e.html; }).join(', ') + '.';
      if (volet === 'limitant') return 'Réactif limitant : celui dont le rapport quantité initiale ÷ coefficient est le plus petit.';
      if (volet === 'bilan') return 'État final : ' + sit.esp.filter(function (e) { return e.type !== 's' && (!sit.objets || e.nf > 0); }).map(function (e) { return qte(e.nf) + (sit.objets ? ' ' : ' de ') + e.html; }).join(', ') + '.';
      return 'Exothermique : la température augmente   ·   Endothermique : elle diminue';
    }
    var labLigne1 = texte(320, function () { return volet === 'etats' ? 62 : volet === 'limitant' ? 126 : volet === 'bilan' ? 80 : 84; }, ligne1, C_INK, 13.5, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'etats', V2 = volet === 'limitant', V3 = volet === 'bilan', V4 = volet === 'thermo', n = sit.esp.length;
      // volet 1
      BARRES.forEach(function (B) {
        var e = sit.esp[B.k], vi = V1 && !!e && depuis('initial'), vf = V1 && !!e && depuis('evolution');
        show(B.i.s, vi); show(B.i.n, vi); show(B.i.v, vi);
        show(B.f.s, vf); show(B.f.n, vf); show(B.f.v, vf && depuis('final'));
        if (e) { attr(B.i.s, 'strokeColor', couleur(e)); attr(B.f.s, 'strokeColor', couleur(e)); }
      });
      show(solI, V1 && depuis('initial')); show(labEI, V1 && depuis('initial')); show(labUnite, V1 && depuis('initial'));
      show(solF, V1 && depuis('evolution')); show(labEF, V1 && depuis('evolution'));
      show(labRoles, V1 && depuis('roles')); show(labSpect, V1 && depuis('spect'));
      // volets 2 et 3
      show(labEq, (V2 && depuis('equation')) || (V3 && depuis('initial')));
      show(labInit, V2 && depuis('initial'));
      RAPPORTS.forEach(function (R) {
        var limitant = sit.lim.indexOf(R.i) >= 0 && depuis('compare');
        show(R.t, V2 && depuis('rapports')); show(R.s, V2 && depuis('rapports'));
        attr(R.s, 'strokeColor', limitant ? C_LIM : C_R); attr(R.t, 'color', limitant ? C_LIM : C_INK);
      });
      show(labCompare, V2 && depuis('compare')); show(labArret, V2 && depuis('arret'));
      TETES.forEach(function (t, i) { show(t, V3 && depuis(['initial', 'initial', 'conso', 'final'][i])); });
      LIGNES.forEach(function (L) {
        var e = sit.esp[L.k], v = V3 && !!e;
        show(L.esp, v && depuis('initial')); show(L.ni, v && depuis('initial')); show(L.v, v && depuis('conso')); show(L.nf, v && depuis('final'));
        if (e) { attr(L.v, 'color', couleur(e)); attr(L.nf, 'color', e.type === 'r' && e.nf === 0 ? C_LIM : C_INK); attr(L.esp, 'color', e.limitant && depuis('limitant') ? C_LIM : C_INK); }
      });
      show(labLim3, V3 && depuis('limitant')); show(labProp, V3 && depuis('conso'));
      // volet 4
      THERMOS.forEach(function (t) {
        show(t.tube, V4 && depuis('systeme')); show(t.niveau, V4 && depuis('systeme')); show(t.val, V4 && depuis('systeme'));
        [t.nom, t.l1, t.l2, t.ex].forEach(function (o) { show(o, V4 && depuis(t.ph)); });
      });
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
    function nomLimitant() { return sit.lim.length > 1 ? 'Mélange stœchiométrique : pas de réactif en excès' : (sit.objets ? 'Ingrédient limitant : les ' : 'Réactif limitant : ') + sit.r[sit.lim[0]][0]; }
    function ecrirePanneau() {
      var t;
      if (volet === 'etats') {
        t = '<div class="props-label">Le système chimique</div>' +
            '<p style="margin:.2rem 0 .5rem">Entre l\'' + b('état initial') + ' et l\'' + b('état final') + ', la nature et les quantités des espèces changent.</p>' +
            '<div class="props-label">Qui est quoi ?</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('roles') ? b(col(C_R, 'Réactifs')) + ' : ' + sit.r.map(function (x) { return x[0]; }).join(', ') + ' · ' + b(col(C_P, 'produits')) + ' : ' + sit.p.map(function (x) { return x[0]; }).join(', ') + '.' : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'limitant') {
        t = '<div class="props-label">La méthode</div>' +
            '<p style="margin:.2rem 0 .5rem">Pour a A + b B → c C, comparer ' + b('n<sub>i</sub>(A) ÷ a') + ' et ' + b('n<sub>i</sub>(B) ÷ b') + ' : le plus petit rapport désigne le réactif limitant.</p>' +
            '<div class="props-label">Le verdict</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('compare') ? b(col(C_LIM, nomLimitant())) + '.' : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'bilan') {
        t = '<div class="props-label">La méthode</div>' +
            '<p style="margin:.2rem 0 .5rem">1. Trouver le réactif limitant. 2. Quantités consommées et formées, ' + b('proportionnelles aux coefficients') + '. 3. État final.</p>' +
            '<div class="props-label">Le bilan</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('final') ? ligne1() : 'Lance l\'animation.') + '</p>';
      } else {
        t = '<div class="props-label">La température du système</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (fini('exo') ? b(col(C_EXO, 'Exothermique')) + ' : le système libère de l\'énergie, sa température augmente.' : 'Lance l\'animation.') + '</p>' +
            '<p style="margin:.2rem 0 0">' + (fini('endo') ? b(col(C_ENDO, 'Endothermique')) + ' : le système reçoit de l\'énergie, sa température diminue.' : '') + '</p>';
      }
      panel.innerHTML = t;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, sits: {} }, rowSits;
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset rli-volet' + (v.cle === volet ? ' active' : ''); });
      SITUATIONS.forEach(function (s) { chips.sits[s.cle].className = 'ineq-preset rli-situation' + (s === sit ? ' active' : ''); });
      rowSits.style.display = volet === 'thermo' ? 'none' : '';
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
    var rowVolets = rangee('rli-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rowSits = rangee('rli-situations', 'La situation :');
    SITUATIONS.forEach(function (s) { pastille(rowSits, chips.sits, s.cle, s.chip, function () { sit = s; lancer(); }); });
    [rowVolets, rowSits].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
