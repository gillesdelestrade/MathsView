/*
 * Stabilité et ions monoatomiques (2nde, physique-chimie — fiche A7 du livre
 * de la classe, parties I et II).
 *
 * Trois volets :
 *
 *  1. POURQUOI LES GAZ NOBLES SONT STABLES. He, Ne, Ar : la couche de valence
 *     est saturée, en duet (2 électrons, n = 1) ou en octet (8 électrons).
 *     La règle de stabilité : ressembler au gaz noble le plus proche.
 *
 *  2. PRÉVOIR L'ION D'UN ATOME. Sur un axe qui compte les électrons, l'atome
 *     est placé entre ses deux gaz nobles voisins : perdre k électrons d'un
 *     côté, en gagner m de l'autre. Le chemin le plus court donne l'ion.
 *
 *  3. LA CHARGE SELON LA COLONNE. Colonnes 1, 2, 13 : cations 1+, 2+, 3+.
 *     Colonnes 15, 16, 17 : anions 3−, 2−, 1−. Colonne 18 : déjà stable.
 *     Colonne 14 : plutôt des molécules (leçon suivante).
 *
 * Rien n'est écrit en table : le gaz noble le plus proche, le nombre
 * d'électrons échangés et la charge sont CALCULÉS à partir de Z.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, l'atome, la phase) que refresh() traduit en attributs
 * AVANT board.update(). Chaque étape pose un état absolu.
 */
MathsView.register({
  id: 'stabilite-ions',
  title: 'Stabilité et ions monoatomiques',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'L\'atome',
  exercices: ['pc-stabilite-ions'],
  theme: 'Règle de stabilité, gaz nobles, duet, octet, couche de valence saturée, prévoir la charge d\'un ion monoatomique, cations et anions selon la colonne',
  description:
    'Les gaz nobles sont stables : leur couche de valence est <strong>saturée</strong>. Les autres atomes tendent à acquérir la configuration électronique du ' +
    '<strong>gaz noble le plus proche</strong> — par exemple en perdant ou en gagnant des électrons : ils deviennent des <strong>ions</strong>.' +
    '<br>Trois volets. <strong>Les gaz nobles</strong> : duet et octet. <strong>Prévoir l\'ion d\'un atome</strong> : quel est le chemin le plus court ? ' +
    '<strong>La charge selon la colonne</strong> : une même colonne, une même charge.' +
    '<br>Choisis un volet et un atome, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Les gaz nobles</strong> (He, Ne, Ar, Kr, Xe) ne réagissent presque pas avec les autres espèces chimiques : ils ont une grande stabilité chimique.</li>' +
    '<li><strong>Pourquoi ?</strong> Leur couche de valence est saturée : elle contient son nombre maximal d\'électrons. ' +
    'He : 1s<sup>2</sup>, 2 électrons sur la couche n = 1, c\'est un <strong>duet</strong>. Ne : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> et Ar : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup>, ' +
    '8 électrons sur la couche de valence, c\'est un <strong>octet</strong>.</li>' +
    '<li><strong>Règle de stabilité.</strong> Les atomes ont tendance à acquérir une configuration électronique stable, identique à celle du gaz noble le plus proche.</li>' +
    '<li><strong>Deux moyens.</strong> Perdre ou gagner des électrons : former des <strong>ions</strong>. Mettre en commun des électrons avec d\'autres atomes : former des <strong>molécules</strong>.</li>' +
    '<li><strong>Prévoir un ion.</strong> Fluor (Z = 9) : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>5</sup>. Le gaz noble le plus proche est le néon (10 électrons) : l\'atome gagne 1 électron et devient l\'ion fluorure F<sup>−</sup>, ' +
    '1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>.</li>' +
    '<li><strong>Autre exemple.</strong> Sodium (Z = 11) : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>1</sup>. Perdre 1 électron (néon) est plus court que d\'en gagner 7 (argon) : ion sodium Na<sup>+</sup>.</li>' +
    '<li><strong>Le noyau ne change pas</strong> : l\'ion garde ses Z protons. Na<sup>+</sup> a la configuration électronique du néon, mais reste du sodium.</li>' +
    '<li><strong>Selon la colonne.</strong> Les atomes d\'une même colonne forment des ions de même charge. Colonne 1 : 1+ ; colonne 2 : 2+ ; colonne 13 : 3+ ; ' +
    'colonne 15 : 3− ; colonne 16 : 2− ; colonne 17 : 1−.</li>' +
    '<li><strong>Colonne 18</strong> : les gaz nobles sont déjà stables, ils ne forment pas d\'ions. <strong>Colonne 14</strong> (C, Si) : ces atomes forment plutôt des molécules.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Stabilité et ions monoatomiques',
    figures: [{
      legende: 'La charge des ions selon la colonne.',
      boundingbox: [0, 5.1, 9.4, 0],
      keepaspectratio: false,
      largeur: 62, hauteur: 33,
      dessine: function (board) {
        var S = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
        var Q = { 1: '1+', 2: '2+', 13: '3+', 15: '3−', 16: '2−', 17: '1−' };
        function place(Z) { return Z === 1 ? [1, 1] : Z === 2 ? [1, 18] : Z <= 10 ? [2, Z <= 4 ? Z - 2 : Z + 8] : [3, Z <= 12 ? Z - 10 : Z]; }
        function xDe(col) { return col <= 2 ? col - 0.5 : col - 13 + 3; }
        S.forEach(function (s, i) {
          var p = place(i + 1), x = xDe(p[1]), y = 4 - p[0], c = p[1] <= 13 ? '#fecaca' : p[1] === 14 || p[1] === 18 ? '#ffffff' : '#bbf7d0';
          board.create('curve', [[x, x + 1, x + 1, x, x], [y, y, y + 1, y + 1, y]], { strokeColor: '#64748b', strokeWidth: 1, fillColor: c, fillOpacity: 1, fixed: true, highlight: false });
          board.create('text', [x + 0.5, y + 0.5, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: '#1e293b', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        });
        Object.keys(Q).forEach(function (c) {
          board.create('text', [xDe(+c) + 0.5, 4.45, Q[c]], { anchorX: 'middle', anchorY: 'middle', fontSize: 9.5, color: +c <= 13 ? '#b91c1c' : '#15803d', cssStyle: 'font-weight:800', fixed: true, highlight: false });
        });
      }
    }],
    points: [
      '<b>Gaz nobles</b> : couche de valence saturée, en <b>duet</b> (He, 2 e<sup>−</sup>) ou en <b>octet</b> (Ne, Ar, 8 e<sup>−</sup>) : ils sont stables.',
      '<b>Règle de stabilité</b> : un atome tend à acquérir la configuration du gaz noble le plus proche.',
      'Pour cela, il <b>perd</b> ou <b>gagne</b> des électrons (ion), ou en met en commun (molécule).',
      'Même colonne, même charge — col. 1 : 1+ · col. 2 : 2+ · col. 13 : 3+ · col. 15 : 3− · col. 16 : 2− · col. 17 : 1−.'
    ],
    exemples: [
      'F : \\( 1s^2\\,2s^2\\,2p^5 \\). Il gagne 1 électron : F<sup>−</sup>, \\( 1s^2\\,2s^2\\,2p^6 \\), comme le néon.',
      'Na : \\( 1s^2\\,2s^2\\,2p^6\\,3s^1 \\). Il perd 1 électron : Na<sup>+</sup>, \\( 1s^2\\,2s^2\\,2p^6 \\), comme le néon.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    var NOMS = ('H hydrogène l\'hydrogène|He hélium l\'hélium|Li lithium le lithium|Be béryllium le béryllium|B bore le bore|C carbone le carbone|N azote l\'azote|O oxygène l\'oxygène|' +
                'F fluor le fluor|Ne néon le néon|Na sodium le sodium|Mg magnésium le magnésium|Al aluminium l\'aluminium|Si silicium le silicium|P phosphore le phosphore|' +
                'S soufre le soufre|Cl chlore le chlore|Ar argon l\'argon').split('|');
    var ION = { Li: 'lithium', Na: 'sodium', Mg: 'magnésium', Al: 'aluminium', N: 'nitrure', O: 'oxyde', F: 'fluorure', S: 'sulfure', Cl: 'chlorure' };
    var SOUS = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]];
    function remplir(n) { var r = n, o = []; SOUS.forEach(function (s) { var k = Math.min(r, s[1]); r -= k; if (k) o.push({ nom: s[0], nb: k, n: +s[0].charAt(0) }); }); return o; }
    // la formule électronique de n électrons ; la couche de valence peut être mise en couleur
    function formule(n, couleur) {
      var r = remplir(n), dern = r[r.length - 1].n;
      return r.map(function (x) { var t = x.nom + '<sup>' + x.nb + '</sup>'; return couleur && x.n === dern ? '<span style="color:' + couleur + '">' + t + '</span>' : t; }).join(' ');
    }
    function valence(n) { var r = remplir(n), d = r[r.length - 1].n; return r.filter(function (x) { return x.n === d; }).reduce(function (t, x) { return t + x.nb; }, 0); }
    var NOBLES = [2, 10, 18];
    var ELEMENTS = NOMS.map(function (t, i) {
      var k = t.indexOf(' '), k2 = t.indexOf(' ', k + 1), Z = i + 1, r = remplir(Z), der = r[r.length - 1];
      var v = valence(Z);
      return { Z: Z, sym: t.slice(0, k), nom: t.slice(k + 1, k2), le: t.slice(k2 + 1), periode: der.n, valence: v, colonne: Z === 2 ? 18 : der.nom.charAt(1) === 's' ? v : 10 + v };
    });
    function el(sym) { return ELEMENTS.filter(function (e) { return e.sym === sym; })[0]; }
    // le chemin vers les deux gaz nobles voisins, CALCULÉ : { avant, apres, perdre, gagner, q, vers }
    function chemin(e) {
      var avant = NOBLES.filter(function (z) { return z < e.Z; }).pop(), apres = NOBLES.filter(function (z) { return z > e.Z; })[0];
      var perdre = e.Z - avant, gagner = apres - e.Z, perd = perdre < gagner;
      return { avant: avant, apres: apres, perdre: perdre, gagner: gagner, perd: perd, q: perd ? perdre : -gagner, vers: perd ? avant : apres };
    }
    function ecritIon(sym, q) { return sym + '<sup>' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') + '</sup>'; }
    function ionTexte(sym, q) { return sym + (Math.abs(q) === 2 ? '²' : Math.abs(q) === 3 ? '³' : '') + (q > 0 ? '⁺' : '⁻'); }
    var ATOMES = ['F', 'Na', 'Mg', 'Al', 'O', 'Cl', 'Li', 'S', 'N'].map(el);
    var VOLETS = [{ cle: 'nobles', nom: '1 · Les gaz nobles' }, { cle: 'ion', nom: '2 · Prévoir l\'ion d\'un atome' }, { cle: 'colonne', nom: '3 · La charge selon la colonne' }];
    var DUREE = { he: 900, ne: 900, ar: 900, regle: 1000, moyens: 1000, atome: 900, voisins: 1200, choix: 1000, ion: 1100, cations: 1100, anions: 1100, sans: 1000, bilan: 900 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_X = '#7c3aed', C_PERD = '#dc2626', C_GAGNE = '#16a34a', C_VAL = '#ea580c', C_PALE = '#cbd5e1';
    var F_BLANC = '#ffffff', F_CAT = '#fecaca', F_AN = '#bbf7d0', F_SANS = '#e2e8f0';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function plur(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
    function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
    function leNoble(Z) { return ELEMENTS[Z - 1].le; }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'nobles', phase = 'repos', frac = 0, sit = ATOMES[0];
    function seq() {
      if (volet === 'nobles') return ['repos', 'he', 'ne', 'ar', 'regle', 'moyens', 'bilan'];
      if (volet === 'ion') return ['repos', 'atome', 'voisins', 'choix', 'ion', 'bilan'];
      return ['repos', 'cations', 'anions', 'sans', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }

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
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' }, GAUCHE = { anchorX: 'left' };

    // --- Volet 1 : les trois gaz nobles, leur couche de valence en couleur -------------
    var LIGNES_NOBLES = NOBLES.map(function (Z, i) {
      var e = ELEMENTS[Z - 1], y = 370 - i * 48, v = valence(Z);
      var f = texte(120, y, e.sym + ' : ' + formule(Z, C_VAL), C_INK, 17, GAUCHE);
      var d = texte(400, y, plur(v, 'électron') + ' de valence : ' + (v === 2 ? 'duet' : 'octet'), C_VAL, 14, GAUCHE);
      f.mvRole = 'noble-formule'; d.mvRole = 'noble-compte'; f.mvZ = d.mvZ = Z;
      return { f: f, d: d, ph: ['he', 'ne', 'ar'][i] };
    });
    var labRegle = texte(320, 214, 'Couche de valence saturée : le gaz noble est stable.', C_INK, 15, GRAS);
    var labRegle2 = texte(320, 170, 'Règle de stabilité : un atome tend à acquérir la configuration du gaz noble le plus proche.', C_X, 13.5);
    var labMoyens = texte(320, 126, 'Perdre ou gagner des électrons → un ion   ·   En mettre en commun → une molécule', C_INK, 13.5);
    labRegle.mvRole = 'regle'; labRegle2.mvRole = 'regle2'; labMoyens.mvRole = 'moyens';

    // --- Volet 2 : l'axe qui compte les électrons, entre les deux gaz nobles voisins ----
    var X0 = 110, X1 = 530, Y_AXE = 262;
    function ch() { return chemin(sit); }
    function xDe(n) { var c = ch(); return X0 + (n - c.avant) * (X1 - X0) / (c.apres - c.avant); }
    var axe = board.create('segment', [[X0 - 26, Y_AXE], [X1 + 26, Y_AXE]], { strokeColor: C_GR, strokeWidth: 2, fixed: true, highlight: false, layer: 3, visible: false });
    var GRAD = [];
    for (var g = 0; g <= 8; g++) (function (g) {
      function n() { return ch().avant + g; }
      var pt = board.create('point', [function () { return xDe(n()); }, Y_AXE], { size: 3, fillColor: C_GR, strokeColor: C_GR, name: '', fixed: true, highlight: false, layer: 5, visible: false });
      var t = texte(function () { return xDe(n()); }, Y_AXE - 20, function () { return String(n()); }, C_GR, 12, FIN);
      pt.mvRole = 'graduation'; t.mvRole = 'graduation-nombre';
      GRAD.push({ pt: pt, t: t, g: g });
    })(g);
    var labAxe = texte(320, Y_AXE - 44, 'nombre d\'électrons', C_GR, 11.5, FIN);
    function boiteNoble(gauche) {
      function Z() { return gauche ? ch().avant : ch().apres; }
      var t = texte(gauche ? X0 - 40 : X1 + 40, Y_AXE + 104, function () { return ELEMENTS[Z() - 1].sym + ' : ' + formule(Z()); }, C_INK, 13, { cssStyle: 'font-weight:700;white-space:nowrap;background:#ede9fe;padding:2px 8px;border-radius:8px', anchorX: gauche ? 'left' : 'right' });
      t.mvRole = gauche ? 'noble-avant' : 'noble-apres';
      return t;
    }
    var nobleAvant = boiteNoble(true), nobleApres = boiteNoble(false);
    var marque = board.create('point', [function () { return xDe(sit.Z); }, Y_AXE], { size: 9, fillColor: '#fde047', strokeColor: C_INK, strokeWidth: 2, name: '', fixed: true, highlight: false, layer: 7, visible: false });
    marque.mvRole = 'marque';
    var labMarque = texte(function () { return xDe(sit.Z); }, Y_AXE + 26, function () { return sit.sym; }, C_INK, 16, GRAS);
    labMarque.mvRole = 'marque-symbole';
    function fleche(versGauche) {
      var c = versGauche ? C_PERD : C_GAGNE;
      var p1 = board.create('point', [function () { return xDe(sit.Z) + (versGauche ? -14 : 14); }, Y_AXE + 46], { visible: false, name: '', fixed: true });
      var p2 = board.create('point', [function () { return versGauche ? X0 + 4 : X1 - 4; }, Y_AXE + 46], { visible: false, name: '', fixed: true });
      var s = board.create('segment', [p1, p2], { strokeColor: c, strokeWidth: 3, lastArrow: { type: 2, size: 5 }, fixed: true, highlight: false, layer: 6, visible: false });
      var t = texte(function () { return (p1.X() + p2.X()) / 2; }, Y_AXE + 66, function () { var k = ch(); return versGauche ? 'perdre ' + plur(k.perdre, 'électron') : 'gagner ' + plur(k.gagner, 'électron'); }, c, 13.5);
      s.mvRole = versGauche ? 'fleche-perdre' : 'fleche-gagner'; t.mvRole = versGauche ? 'perdre' : 'gagner';
      return { s: s, t: t };
    }
    var flPerdre = fleche(true), flGagner = fleche(false);
    var labAtome = texte(320, 398, function () { return sit.sym + ' (Z = ' + sit.Z + ') : ' + formule(sit.Z, C_VAL) + '   —   ' + plur(sit.valence, 'électron') + ' de valence'; }, C_INK, 15);
    var labChoix = texte(320, 178, function () {
      var k = ch();
      return 'Le plus court : ' + (k.perd ? 'perdre ' + plur(k.perdre, 'électron') : 'gagner ' + plur(k.gagner, 'électron')) + ', pour ressembler ' + (/^l'/.test(leNoble(k.vers)) ? 'à ' + leNoble(k.vers) : 'au ' + ELEMENTS[k.vers - 1].nom) + '.';
    }, C_INK, 14);
    var labIon = texte(320, 138, function () { var k = ch(); return 'Ion ' + ION[sit.sym] + ' ' + ecritIon(sit.sym, k.q) + ' : ' + formule(k.vers, C_VAL) + '  (' + (k.vers === 2 ? 'duet' : 'octet') + ')'; }, C_INK, 15, ENCADRE);
    labAtome.mvRole = 'atome'; labChoix.mvRole = 'choix'; labIon.mvRole = 'ion';

    // --- Volet 3 : le tableau, la charge au-dessus de chaque colonne ---------------------
    var COLONNES = [1, 2, 13, 14, 15, 16, 17, 18], X_COL = { 1: 86, 2: 140, 13: 226, 14: 280, 15: 334, 16: 388, 17: 442, 18: 496 };
    var Y_PER = [0, 318, 272, 226], LC = 54, HC = 46;
    // la charge d'une colonne, CALCULÉE sur son élément de la 3e période (null : pas d'ion simple)
    function chargeColonne(c) {
      if (c === 18 || c === 14) return null;
      var e = ELEMENTS.filter(function (x) { return x.colonne === c && x.periode === 3; })[0];
      return chemin(e).q;
    }
    var CASES = ELEMENTS.map(function (e) {
      var x = X_COL[e.colonne], y = Y_PER[e.periode], r = rect(x - LC / 2, x + LC / 2, y - HC / 2, y + HC / 2);
      var fond = courbe(r[0], r[1], { strokeColor: '#64748b', strokeWidth: 1.2, fillColor: F_BLANC, fillOpacity: 1, layer: 2 });
      var sym = texte(x, y, e.sym, C_INK, 16, GRAS);
      fond.mvRole = 'case'; fond.mvZ = e.Z; fond.mvX = x; sym.mvRole = 'symbole';
      return { e: e, fond: fond, sym: sym };
    });
    var ENTETES = COLONNES.map(function (c) { var t = texte(X_COL[c], 356, String(c), C_GR, 11.5, FIN); t.mvRole = 'entete'; t.mvCol = c; return t; });
    var CHARGES = COLONNES.map(function (c) {
      var q = chargeColonne(c), t = texte(X_COL[c], 384, q === null ? '' : Math.abs(q) + (q > 0 ? '+' : '−'), q > 0 ? C_PERD : C_GAGNE, 17, GRAS);
      t.mvRole = 'charge-colonne'; t.mvCol = c; t.mvQ = q;
      return t;
    });
    function exemples(cols) { return cols.map(function (c) { var e = ELEMENTS.filter(function (x) { return x.colonne === c && x.periode === 3; })[0]; return ecritIon(e.sym, chargeColonne(c)); }).join(', '); }
    var labCat = texte(320, 170, 'Colonnes 1, 2, 13 : l\'atome perd 1, 2 ou 3 électrons → cations (' + exemples([1, 2, 13]) + ')', C_PERD, 13.5);
    var labAn = texte(320, 140, 'Colonnes 15, 16, 17 : l\'atome gagne 3, 2 ou 1 électrons → anions (' + exemples([15, 16, 17]) + ')', C_GAGNE, 13.5);
    var labSans = texte(320, 110, 'Colonne 18 : déjà stable, pas d\'ion   ·   Colonne 14 (C, Si) : plutôt des molécules', C_GR, 13.5);
    labCat.mvRole = 'cations'; labAn.mvRole = 'anions'; labSans.mvRole = 'sans';

    function titreDe() {
      if (volet === 'nobles') return 'Pourquoi les gaz nobles sont-ils stables ?';
      if (volet === 'colonne') return 'Quelle charge, selon la colonne ?';
      return 'Quel ion ' + sit.le + ' forme-t-il ?';
    }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'nobles') {
        if (depuis('bilan')) return 'Les autres atomes cherchent à leur ressembler.';
        if (depuis('moyens')) return 'Deux moyens d\'y arriver.';
        if (depuis('regle')) return 'C\'est la règle de stabilité.';
        if (depuis('ar')) return 'Argon : 8 électrons sur la couche n = 3, un octet.';
        if (depuis('ne')) return 'Néon : 8 électrons sur la couche n = 2, un octet.';
        if (depuis('he')) return 'Hélium : 2 électrons sur la couche n = 1, un duet.';
        return 'On regarde la couche de valence des gaz nobles.';
      }
      if (volet === 'ion') {
        if (depuis('bilan')) return 'Le noyau n\'a pas changé : seul le nombre d\'électrons est différent.';
        if (depuis('ion')) return 'L\'ion a la configuration électronique d\'un gaz noble.';
        if (depuis('choix')) return 'L\'atome prend le chemin le plus court.';
        if (depuis('voisins')) return 'Deux gaz nobles encadrent l\'atome : lequel est le plus proche ?';
        if (depuis('atome')) return 'On part de la formule électronique de l\'atome.';
        return 'Vers quel gaz noble l\'atome va-t-il ?';
      }
      if (depuis('bilan')) return 'La place dans le tableau donne la charge de l\'ion.';
      if (depuis('sans')) return 'Deux colonnes à part.';
      if (depuis('anions')) return 'À droite, il est plus court de gagner des électrons.';
      if (depuis('cations')) return 'À gauche, il est plus court de perdre les électrons de valence.';
      return 'Les atomes d\'une même colonne ont le même nombre d\'électrons de valence.';
    }
    var labLegende = texte(320, 430, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'nobles') return 'Stable = couche de valence saturée : un duet ou un octet.';
      if (volet === 'colonne') return 'Même colonne, même charge.';
      var k = ch();
      return sit.Z + ' protons et ' + plur(k.vers, 'électron') + ' : charge ' + (k.q > 0 ? '+' : '−') + Math.abs(k.q) + '.';
    }
    var labLigne1 = texte(320, function () { return volet === 'colonne' ? 66 : 84; }, ligne1, C_INK, 14, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'nobles', V2 = volet === 'ion', V3 = volet === 'colonne';
      LIGNES_NOBLES.forEach(function (l) { show(l.f, V1 && depuis(l.ph)); show(l.d, V1 && depuis(l.ph)); });
      show(labRegle, V1 && depuis('regle')); show(labRegle2, V1 && depuis('regle')); show(labMoyens, V1 && depuis('moyens'));
      // volet 2
      var k = ch(), axeVu = V2 && depuis('voisins'), choisi = V2 && depuis('choix');
      show(labAtome, V2 && depuis('atome'));
      show(axe, axeVu); show(labAxe, axeVu); show(nobleAvant, axeVu); show(nobleApres, axeVu);
      GRAD.forEach(function (gr) { var v = axeVu && gr.g <= k.apres - k.avant; show(gr.pt, v); show(gr.t, v); });
      show(marque, axeVu); show(labMarque, axeVu);
      [[flPerdre, true], [flGagner, false]].forEach(function (x) {
        var fl = x[0], retenu = x[1] === k.perd, c = x[1] ? C_PERD : C_GAGNE;
        show(fl.s, axeVu); show(fl.t, axeVu);
        attr(fl.s, 'strokeColor', choisi && !retenu ? C_PALE : c); attr(fl.s, 'strokeWidth', choisi && retenu ? 5 : 3);
        attr(fl.t, 'color', choisi && !retenu ? C_PALE : c);
      });
      show(labChoix, choisi); show(labIon, V2 && depuis('ion'));
      // volet 3
      CASES.forEach(function (c) {
        var q = chargeColonne(c.e.colonne);
        show(c.fond, V3); show(c.sym, V3);
        attr(c.fond, 'fillColor', !V3 ? F_BLANC : q > 0 && depuis('cations') ? F_CAT : q < 0 && depuis('anions') ? F_AN : q === null && depuis('sans') ? F_SANS : F_BLANC);
      });
      ENTETES.forEach(function (t) { show(t, V3); });
      CHARGES.forEach(function (t) { show(t, V3 && t.mvQ !== null && depuis(t.mvQ > 0 ? 'cations' : 'anions')); });
      show(labCat, V3 && depuis('cations')); show(labAn, V3 && depuis('anions')); show(labSans, V3 && depuis('sans'));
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
      var h, k = ch();
      if (volet === 'nobles') {
        h = '<div class="props-label">Les gaz nobles</div>' +
            '<p style="margin:.2rem 0 .5rem">Leur couche de valence est ' + b('saturée') + ' : ' + b('duet') + ' pour l\'hélium, ' + b('octet') + ' pour le néon et l\'argon.</p>' +
            '<div class="props-label">La règle de stabilité</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('regle') ? b(col(C_X, 'Un atome tend à acquérir la configuration électronique du gaz noble le plus proche.')) : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'ion') {
        h = '<div class="props-label">La méthode</div>' +
            '<p style="margin:.2rem 0 .5rem">Écrire la formule électronique, repérer les deux gaz nobles voisins, choisir le ' + b('plus proche') + '.</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('ion') ? maj(sit.le) + ' ' + (k.perd ? 'perd ' : 'gagne ') + plur(Math.abs(k.q), 'électron') + ' : ' + b(col(C_X, 'ion ' + ION[sit.sym] + ' ' + ecritIon(sit.sym, k.q))) + '.' +
              (fini('bilan') ? '<br>' + ligne1() : '') : 'Lance l\'animation.') + '</p>';
      } else {
        h = '<div class="props-label">Selon la colonne</div>' +
            '<p style="margin:.2rem 0 .5rem">Les atomes d\'une même colonne forment des ions de ' + b('même charge') + '.</p>' +
            '<div class="props-label">À retenir</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('anions') ? 'Colonnes 1, 2, 13 : ' + b(col(C_PERD, '1+, 2+, 3+')) + ' · colonnes 15, 16, 17 : ' + b(col(C_GAGNE, '3−, 2−, 1−')) + '.' : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, atomes: {} }, rangeeAtomes;
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset sta-volet' + (v.cle === volet ? ' active' : ''); });
      ATOMES.forEach(function (e) { chips.atomes[e.sym].className = 'ineq-preset sta-atome' + (e === sit ? ' active' : ''); });
      rangeeAtomes.style.display = volet === 'ion' ? '' : 'none';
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
    var rowVolets = rangee('sta-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rangeeAtomes = rangee('sta-atomes');
    var s = document.createElement('span');
    s.textContent = 'L\'atome :'; s.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem';
    rangeeAtomes.appendChild(s);
    ATOMES.forEach(function (e) { pastille(rangeeAtomes, chips.atomes, e.sym, e.sym + ' (Z = ' + e.Z + ')', function () { sit = e; lancer(); }); });
    [rowVolets, rangeeAtomes].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
