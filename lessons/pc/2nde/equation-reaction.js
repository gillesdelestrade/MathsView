/*
 * Équilibrer une équation de réaction (2nde, physique-chimie — fiche A10 (1)
 * du livre de la classe).
 *
 * Trois volets :
 *
 *  1. LIRE UNE ÉQUATION. Réactifs à gauche, produits à droite, coefficients
 *     stœchiométriques, états physiques, espèces spectatrices absentes.
 *
 *  2. COMPTER LES ATOMES. Un compteur par élément (et un pour la charge s'il
 *     y a des ions) : autant à gauche qu'à droite, l'équation est équilibrée.
 *
 *  3. ÉQUILIBRER PAS À PAS. La méthode par tâtonnement du livre : un élément
 *     après l'autre, puis on multiplie tout si un coefficient est une
 *     fraction. Fil rouge du livre : la combustion de l'hexane.
 *
 * Le livre appelle « propane » la formule C2H6 : c'est l'éthane ; le propane
 * est C3H8. Les deux figurent ici sous leur vrai nom.
 *
 * Rien n'est écrit en table : la composition d'une espèce est LUE dans sa
 * formule, les coefficients sont CALCULÉS en suivant le plan d'équilibrage
 * (en fractions exactes), et les compteurs recomptés à chaque étape.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, l'équation, la phase) que refresh() traduit en
 * attributs AVANT board.update().
 */
MathsView.register({
  id: 'equation-reaction',
  title: 'Équilibrer une équation de réaction',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Transformations de la matière',
  exercices: ['pc-equation-reaction'],
  theme: 'Transformation chimique, réactifs, produits, équation de réaction, coefficients stœchiométriques, conservation des éléments et de la charge, combustion complète, ions spectateurs',
  description:
    'Une <strong>équation de réaction</strong> modélise une transformation chimique : les <strong>réactifs</strong> à gauche de la flèche, les <strong>produits</strong> à droite. ' +
    'Elle doit traduire la <strong>conservation des éléments et de la charge</strong> : on place devant les formules des nombres entiers, les <strong>coefficients stœchiométriques</strong>.' +
    '<br>Trois volets : <strong>lire</strong> une équation, <strong>compter</strong> les atomes de chaque côté, <strong>équilibrer</strong> pas à pas.' +
    '<br>Choisis un volet et une équation, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Réactif</strong> : espèce chimique consommée au cours de la transformation. <strong>Produit</strong> : espèce chimique formée.</li>' +
    '<li><strong>Équation de réaction.</strong> Les réactifs à gauche, les produits à droite d\'une flèche qui donne le sens d\'évolution du système. ' +
    'Les espèces sont représentées par leurs formules, qui ne peuvent en aucun cas être modifiées.</li>' +
    '<li><strong>Conservation.</strong> Le nombre d\'atomes de chaque élément est le même avant et après la réaction, et il en va de même pour la charge électrique.</li>' +
    '<li><strong>Coefficients stœchiométriques</strong> : des nombres entiers, les plus petits possible, placés devant les formules. Le coefficient 1 ne s\'écrit pas.</li>' +
    '<li><strong>Combustion complète.</strong> Un composé C<sub>x</sub>H<sub>y</sub> ou C<sub>x</sub>H<sub>y</sub>O<sub>z</sub> réagit avec le dioxygène pour former de l\'eau et du dioxyde de carbone. ' +
    'Éthane : 2 C<sub>2</sub>H<sub>6</sub>(g) + 7 O<sub>2</sub>(g) → 4 CO<sub>2</sub>(g) + 6 H<sub>2</sub>O(g).</li>' +
    '<li><strong>Espèces spectatrices.</strong> Fer et acide chlorhydrique : Fe(s) + 2 H<sup>+</sup>(aq) → Fe<sup>2+</sup>(aq) + H<sub>2</sub>(g). Les ions chlorure Cl<sup>−</sup> n\'apparaissent pas dans l\'équation.</li>' +
    '<li><strong>Méthode par tâtonnement.</strong> 1. Écrire réactifs et produits. 2. Équilibrer le carbone. 3. Équilibrer l\'hydrogène. 4. Équilibrer l\'oxygène. ' +
    'Si un coefficient est une fraction, multiplier tous les coefficients par son dénominateur. 5. S\'il y a des ions, vérifier la charge.</li>' +
    '<li><strong>Exemple du cours.</strong> Hexane : C<sub>6</sub>H<sub>14</sub> + O<sub>2</sub> → 6 CO<sub>2</sub> + 7 H<sub>2</sub>O demande 19 atomes d\'oxygène, soit 19/2 O<sub>2</sub>. ' +
    'On multiplie tout par 2 : 2 C<sub>6</sub>H<sub>14</sub>(l) + 19 O<sub>2</sub>(g) → 12 CO<sub>2</sub>(g) + 14 H<sub>2</sub>O(l).</li>' +
    '<li><strong>Autre méthode</strong> (résolution numérique) : on nomme les coefficients a, b, c, d, on écrit une égalité par élément (6a = c, 14a = 2d, 2b = 2c + d), ' +
    'on pose a = 1, on résout, puis on multiplie pour n\'avoir que des entiers.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Équilibrer une équation de réaction',
    figures: [{
      legende: 'Autant d\'atomes de chaque élément à gauche et à droite.',
      boundingbox: [0, 5, 10, 0],
      keepaspectratio: false,
      largeur: 66, hauteur: 30,
      dessine: function (board) {
        function t(x, y, s, c, g, taille) { board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 8.5, color: c || '#1e293b', cssStyle: 'font-weight:' + (g ? 800 : 400), fixed: true, highlight: false }); }
        t(5, 4.3, 'CH<sub>4</sub> + <span style="color:#7c3aed">2</span> O<sub>2</sub> → CO<sub>2</sub> + <span style="color:#7c3aed">2</span> H<sub>2</sub>O', '#1e293b', true, 10);
        t(4, 3.3, 'réactifs', '#64748b'); t(7.4, 3.3, 'produits', '#64748b');
        [['C', '1', '1'], ['H', '4', '2 × 2 = 4'], ['O', '2 × 2 = 4', '2 + 2 = 4']].forEach(function (r, i) {
          var y = 2.5 - i * 0.8;
          t(1.6, y, r[0], '#1e293b', true); t(4, y, r[1]); t(7.4, y, r[2]); t(9.3, y, '✓', '#16a34a', true);
        });
      }
    }],
    points: [
      '<b>Réactifs</b> (consommés) à gauche de la flèche, <b>produits</b> (formés) à droite.',
      'On ne modifie jamais une formule : on place devant des <b>coefficients stœchiométriques</b> entiers, les plus petits possible.',
      'L\'équation traduit la <b>conservation des éléments et de la charge</b>.',
      'Méthode : équilibrer C, puis H, puis O ; si un coefficient est une fraction, tout multiplier.',
      'Les espèces <b>spectatrices</b> n\'apparaissent pas dans l\'équation.'
    ],
    exemples: [
      'C<sub>6</sub>H<sub>14</sub> + <sup>19</sup>/<sub>2</sub> O<sub>2</sub> → 6 CO<sub>2</sub> + 7 H<sub>2</sub>O, puis × 2 : 2 C<sub>6</sub>H<sub>14</sub> + 19 O<sub>2</sub> → 12 CO<sub>2</sub> + 14 H<sub>2</sub>O.',
      'Avec des ions : Fe + 2 H<sup>+</sup> → Fe<sup>2+</sup> + H<sub>2</sub> — charge +2 de chaque côté.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    // la composition d'une espèce, LUE dans sa formule (un niveau de parenthèses)
    function compo(f) {
      var at = {};
      function ajoute(str, k) { var re = /([A-Z][a-z]?)(\d*)/g, m; while ((m = re.exec(str))) at[m[1]] = (at[m[1]] || 0) + (m[2] ? +m[2] : 1) * k; }
      ajoute(f.replace(/\(([^)]+)\)(\d+)/g, function (_, g, n) { ajoute(g, +n); return ''; }), 1);
      return at;
    }
    function espece(x) {
      var q = x[2] || 0;
      return { f: x[0], etat: x[1], q: q, at: compo(x[0]),
               html: x[0].replace(/(\d+)/g, '<sub>$1</sub>') + (q ? '<sup>' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') + '</sup>' : '') };
    }
    // plan : [élément, rang de l'espèce dont on ajuste le coefficient] (rangs comptés sur réactifs puis produits)
    var EQUATIONS = [
      { cle: 'hexane', chip: 'hexane', nom: 'combustion de l\'hexane', g: [['C6H14', 'l'], ['O2', 'g']], d: [['CO2', 'g'], ['H2O', 'l']], plan: [['C', 2], ['H', 3], ['O', 1]] },
      { cle: 'methane', chip: 'méthane', nom: 'combustion du méthane', g: [['CH4', 'g'], ['O2', 'g']], d: [['CO2', 'g'], ['H2O', 'g']], plan: [['C', 2], ['H', 3], ['O', 1]] },
      { cle: 'ethane', chip: 'éthane', nom: 'combustion de l\'éthane', g: [['C2H6', 'g'], ['O2', 'g']], d: [['CO2', 'g'], ['H2O', 'g']], plan: [['C', 2], ['H', 3], ['O', 1]] },
      { cle: 'propane', chip: 'propane', nom: 'combustion du propane', g: [['C3H8', 'g'], ['O2', 'g']], d: [['CO2', 'g'], ['H2O', 'g']], plan: [['C', 2], ['H', 3], ['O', 1]] },
      { cle: 'ethanol', chip: 'éthanol', nom: 'combustion de l\'éthanol', g: [['C2H6O', 'l'], ['O2', 'g']], d: [['CO2', 'g'], ['H2O', 'g']], plan: [['C', 2], ['H', 3], ['O', 1]] },
      { cle: 'fer', chip: 'fer + acide', nom: 'fer et acide chlorhydrique', g: [['Fe', 's'], ['H', 'aq', 1]], d: [['Fe', 'aq', 2], ['H2', 'g']], plan: [['Fe', 2], ['H', 1]],
        spect: 'Les ions chlorure Cl<sup>−</sup> de l\'acide n\'apparaissent pas : ils sont spectateurs.' },
      { cle: 'cuivre', chip: 'Cu²⁺ + HO⁻', nom: 'précipité d\'hydroxyde de cuivre(II)', g: [['Cu', 'aq', 2], ['HO', 'aq', -1]], d: [['Cu(OH)2', 's']], plan: [['Cu', 2], ['O', 1]],
        spect: 'Les autres ions des deux solutions n\'apparaissent pas : ils sont spectateurs.' }
    ];
    EQUATIONS.forEach(function (e) { e.g = e.g.map(espece); e.d = e.d.map(espece); e.tous = e.g.concat(e.d); });
    var NOM_EL = { C: 'carbone', H: 'hydrogène', O: 'oxygène', Fe: 'fer', Cu: 'cuivre' }, NOM_ETAT = { s: 'solide', l: 'liquide', g: 'gazeux', aq: 'en solution aqueuse' };
    // les lignes du compteur : les éléments dans l'ordre où ils apparaissent, puis la charge s'il y a des ions
    function lignes(e) {
      var L = [];
      e.tous.forEach(function (s) { Object.keys(s.at).forEach(function (k) { if (L.indexOf(k) < 0) L.push(k); }); });
      if (e.tous.some(function (s) { return s.q; })) L.push('charge');
      return L;
    }
    // fractions exactes
    function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
    function fr(n, d) { d = d || 1; if (d < 0) { n = -n; d = -d; } var g = pgcd(n, d); return { n: n / g, d: d / g }; }
    function plus(a, b) { return fr(a.n * b.d + b.n * a.d, a.d * b.d); }
    function fois(a, k) { return fr(a.n * k, a.d); }
    function ecrit(a) { return a.d === 1 ? String(a.n) : a.n + '/' + a.d; }
    function poids(s, el) { return el === 'charge' ? s.q : (s.at[el] || 0); }
    // le total d'une ligne d'un côté (gauche : rangs 0 à g − 1)
    function total(e, coefs, el, gauche) {
      var t = fr(0);
      e.tous.forEach(function (s, i) { if ((i < e.g.length) === gauche) t = plus(t, fois(coefs[i], poids(s, el))); });
      return t;
    }
    // l'équilibrage, CALCULÉ en suivant le plan : la liste des états successifs
    function equilibrage(e) {
      var coefs = e.tous.map(function () { return fr(1); }), etats = [{ ph: 'depart', coefs: coefs.slice() }];
      e.plan.forEach(function (p, k) {
        var el = p[0], i = p[1], gauche = i < e.g.length, autre = total(e, coefs, el, !gauche);
        var memeSans = plus(total(e, coefs, el, gauche), fois(coefs[i], -poids(e.tous[i], el)));
        var reste = plus(autre, fois(memeSans, -1));
        coefs = coefs.slice(); coefs[i] = fr(reste.n, reste.d * poids(e.tous[i], el));
        etats.push({ ph: 'p' + (k + 1), coefs: coefs.slice(), el: el, i: i, besoin: autre });
      });
      var m = coefs.reduce(function (t, c) { return t * c.d / pgcd(t, c.d); }, 1);
      if (m > 1) { coefs = coefs.map(function (c) { return fois(c, m); }); etats.push({ ph: 'mult', coefs: coefs.slice(), m: m }); }
      etats.push({ ph: 'verif', coefs: coefs.slice() });
      return etats;
    }
    EQUATIONS.forEach(function (e) { e.etats = equilibrage(e); e.final = e.etats[e.etats.length - 1].coefs; e.lignes = lignes(e); });
    var VOLETS = [{ cle: 'lire', nom: '1 · Lire une équation' }, { cle: 'compter', nom: '2 · Compter les atomes' }, { cle: 'equilibrer', nom: '3 · Équilibrer pas à pas' }];
    var DUREE = { equation: 900, depart: 900, mult: 1200, verif: 1000, bilan: 900 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_X = '#7c3aed', C_OK = '#16a34a', C_KO = '#dc2626', C_G = '#b45309', C_D = '#0369a1';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
    function terme(s, c, toujours) { var k = ecrit(c); return (k === '1' && !toujours ? '' : col(C_X, k) + ' ') + s.html + '(' + s.etat + ')'; }
    function equationHtml(e, coefs) {
      function cote(a, b2) { return e.tous.slice(a, b2).map(function (s, i) { return terme(s, coefs[a + i]); }).join(' + '); }
      return cote(0, e.g.length) + ' → ' + cote(e.g.length, e.tous.length);
    }
    function signe(a) { return a.n > 0 ? '+' + ecrit(a) : a.n < 0 ? '−' + ecrit(fr(-a.n, a.d)) : '0'; }
    // le calcul d'un total, écrit : « 2 × 6 = 12 », « 12 × 2 + 14 × 1 = 38 »
    function calcul(e, coefs, el, gauche) {
      var parts = [];
      e.tous.forEach(function (s, i) {
        if ((i < e.g.length) !== gauche || !poids(s, el)) return;
        var w = poids(s, el);
        parts.push(ecrit(coefs[i]) + ' × ' + (el === 'charge' ? '(' + (w > 0 ? '+' : '−') + Math.abs(w) + ')' : w));
      });
      var t = total(e, coefs, el, gauche), res = el === 'charge' ? signe(t) : ecrit(t);
      return parts.length ? parts.join(' + ') + ' = ' + res : res;
    }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'lire', phase = 'repos', frac = 0, sit = EQUATIONS[0];
    function seq() {
      if (volet === 'lire') return ['repos', 'equation', 'reactifs', 'produits', 'coefs', 'etats', 'spect', 'bilan'];
      if (volet === 'compter') return ['repos', 'equation'].concat(sit.lignes.map(function (_, i) { return 'r' + (i + 1); })).concat(['bilan']);
      return ['repos'].concat(sit.etats.map(function (x) { return x.ph; })).concat(['bilan']);
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    // volet 3 : l'état d'équilibrage atteint (null avant le départ)
    function etape() {
      if (volet !== 'equilibrer' || phase === 'repos') return null;
      var k = Math.min(rang() - 1, sit.etats.length - 1);
      return sit.etats[k];
    }
    function coefsVus() { var s = etape(); return volet === 'equilibrer' ? (s ? s.coefs : sit.etats[0].coefs) : sit.final; }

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
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' };

    var labEq = texte(320, 382, function () { return equationHtml(sit, coefsVus()); }, C_INK, 19, { cssStyle: 'font-weight:800;white-space:nowrap;background:#f8fafc;padding:5px 12px;border-radius:10px' });
    labEq.mvRole = 'equation';

    // --- Volet 1 : lire ---------------------------------------------------------------------
    function liste(a) { return a.map(function (s) { return s.html; }).join(', '); }
    var labReac = texte(320, 330, function () { return 'À gauche, les réactifs (consommés) : ' + liste(sit.g); }, C_G, 14);
    var labProd = texte(320, 300, function () { return 'À droite, les produits (formés) : ' + liste(sit.d); }, C_D, 14);
    var labCoefs = texte(320, 262, function () {
      var c = sit.final.map(ecrit);
      return 'Coefficients stœchiométriques : ' + c.join(', ') + (c.indexOf('1') >= 0 ? '   (le 1 ne s\'écrit pas)' : '');
    }, C_X, 14);
    var labEtats = texte(320, 228, function () {
      var vus = [];
      sit.tous.forEach(function (s) { if (vus.indexOf(s.etat) < 0) vus.push(s.etat); });
      return 'États : ' + vus.map(function (k) { return '(' + k + ') ' + NOM_ETAT[k]; }).join('   ·   ');
    }, C_INK, 13.5);
    var labSpect = texte(320, 194, function () { return sit.spect || 'Une espèce spectatrice (qui ne réagit pas) n\'apparaît pas dans l\'équation.'; }, C_GR, 13.5);
    labReac.mvRole = 'v1-reactifs'; labProd.mvRole = 'v1-produits'; labCoefs.mvRole = 'v1-coefs'; labEtats.mvRole = 'v1-etats'; labSpect.mvRole = 'v1-spect';

    // --- Volets 2 et 3 : le compteur ---------------------------------------------------------
    var X_EL = 130, X_G = 270, X_D = 440, X_OK = 550, Y_TETE = 334;
    var teteG = texte(X_G, Y_TETE, 'réactifs', C_G, 12.5), teteD = texte(X_D, Y_TETE, 'produits', C_D, 12.5);
    teteG.mvRole = 'tete-g'; teteD.mvRole = 'tete-d';
    var RANGS = [0, 1, 2, 3].map(function (i) {
      var y = 304 - i * 30;
      function el() { return sit.lignes[i]; }
      function cote(gauche) {
        return function () {
          if (!el()) return '';
          if (volet === 'compter') return calcul(sit, sit.final, el(), gauche);
          var t = total(sit, coefsVus(), el(), gauche);
          return el() === 'charge' ? signe(t) : ecrit(t);
        };
      }
      var r = { i: i,
        nom: texte(X_EL, y, function () { return !el() ? '' : el() === 'charge' ? 'charge' : el() + ' · ' + NOM_EL[el()]; }, C_INK, 13.5),
        g: texte(X_G, y, cote(true), C_G, 14), d: texte(X_D, y, cote(false), C_D, 14),
        ok: texte(X_OK, y, function () { return egal(i) ? '✓' : '✗'; }, C_OK, 17, GRAS) };
      r.nom.mvRole = 'row-el'; r.g.mvRole = 'row-g'; r.d.mvRole = 'row-d'; r.ok.mvRole = 'row-ok';
      r.nom.mvRow = r.g.mvRow = r.d.mvRow = r.ok.mvRow = i;
      return r;
    });
    function egal(i) {
      var el = sit.lignes[i]; if (!el) return false;
      var a = total(sit, coefsVus(), el, true), c = total(sit, coefsVus(), el, false);
      return a.n === c.n && a.d === c.d;
    }

    // --- Volet 3 : la ligne de l'étape -------------------------------------------------------
    var labStep = texte(320, 168, function () {
      var s = etape(), dern = null;
      if (!s) return '';
      if (s.ph === 'depart') return 'On écrit les réactifs et les produits, sans coefficient.';
      sit.etats.forEach(function (x) { if (x.el && sit.etats.indexOf(x) <= sit.etats.indexOf(s)) dern = x; });
      return maj(NOM_EL[dern.el]) + ' : il en faut ' + ecrit(dern.besoin) + ' de chaque côté → coefficient ' + col(C_X, ecrit(dern.coefs[dern.i])) + ' devant ' + sit.tous[dern.i].html + '.';
    }, C_INK, 14);
    var labMult = texte(320, 138, function () {
      var m = sit.etats.filter(function (x) { return x.ph === 'mult'; })[0];
      if (!m) return '';
      var avant = sit.etats[sit.etats.indexOf(m) - 1].coefs.filter(function (c) { return c.d > 1; }).map(ecrit);
      return avant.join(' et ') + (avant.length > 1 ? ' ne sont pas entiers' : ' n\'est pas un entier') + ' : on multiplie tous les coefficients par ' + m.m + '.';
    }, C_KO, 14);
    var labVerif = texte(320, 108, function () { return 'Vérification : chaque ligne est équilibrée' + (sit.lignes.indexOf('charge') >= 0 ? ', charge comprise.' : '.'); }, C_OK, 14);
    labStep.mvRole = 'step'; labMult.mvRole = 'mult'; labVerif.mvRole = 'verif';

    function titreDe() { return (volet === 'lire' ? 'Lire une équation : ' : volet === 'compter' ? 'Compter les atomes : ' : 'Équilibrer : ') + sit.nom; }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'lire') {
        if (depuis('bilan')) return 'Une équation de réaction modélise la transformation chimique.';
        if (depuis('spect')) return 'Seules les espèces qui réagissent ou se forment sont écrites.';
        if (depuis('etats')) return 'L\'état physique s\'écrit entre parenthèses après chaque formule.';
        if (depuis('coefs')) return 'Les nombres placés devant les formules.';
        if (depuis('produits')) return 'Les produits sont formés au cours de la transformation.';
        if (depuis('reactifs')) return 'Les réactifs sont consommés au cours de la transformation.';
        return 'La flèche indique le sens d\'évolution du système.';
      }
      if (volet === 'compter') {
        if (depuis('bilan')) return 'Rien ne se perd, rien ne se crée.';
        if (depuis('r1')) return 'Coefficient × nombre d\'atomes dans la formule.';
        return 'On compte chaque élément à gauche, puis à droite.';
      }
      if (depuis('bilan')) return 'Les coefficients sont des entiers, les plus petits possible.';
      if (depuis('verif')) return 'On recompte tout une dernière fois.';
      if (depuis('mult')) return 'Multiplier tous les coefficients par un même nombre garde l\'équilibre.';
      if (depuis('p1')) return 'On ne touche jamais aux formules : seulement aux coefficients.';
      return 'Un élément après l\'autre, en gardant pour la fin celui qui est seul dans une formule.';
    }
    var labLegende = texte(320, 430, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'lire') return 'Réactifs → produits : la flèche se lit « donnent ».';
      if (volet === 'compter') return 'Autant de chaque côté' + (sit.lignes.indexOf('charge') >= 0 ? ', atomes et charge' : '') + ' : l\'équation est équilibrée.';
      return 'Équation équilibrée : ' + sit.final.map(ecrit).join(', ') + '.';
    }
    var labLigne1 = texte(320, function () { return volet === 'equilibrer' ? 70 : 130; }, ligne1, C_INK, 14, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'lire', V2 = volet === 'compter', V3 = volet === 'equilibrer';
      show(labEq, V3 ? depuis('depart') : depuis('equation'));
      show(labReac, V1 && depuis('reactifs')); show(labProd, V1 && depuis('produits')); show(labCoefs, V1 && depuis('coefs'));
      show(labEtats, V1 && depuis('etats')); show(labSpect, V1 && depuis('spect'));
      var compteur = (V2 && depuis('r1')) || (V3 && depuis('depart'));
      show(teteG, compteur); show(teteD, compteur);
      RANGS.forEach(function (r) {
        var v = r.i < sit.lignes.length && ((V2 && depuis('r' + (r.i + 1))) || (V3 && depuis('depart')));
        show(r.nom, v); show(r.g, v); show(r.d, v); show(r.ok, v);
        attr(r.ok, 'color', egal(r.i) ? C_OK : C_KO);
      });
      show(labStep, V3 && depuis('depart')); show(labMult, V3 && depuis('mult')); show(labVerif, V3 && depuis('verif'));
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
    function phrase(e) {
      function cote(a) { return a.map(function (s) { return ecrit(e.final[e.tous.indexOf(s)]) + ' ' + s.html; }).join(' et '); }
      return cote(e.g) + ' donnent ' + cote(e.d) + '.';
    }
    function ecrirePanneau() {
      var h;
      if (volet === 'lire') {
        h = '<div class="props-label">Le vocabulaire</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b(col(C_G, 'Réactifs')) + ' à gauche, ' + b(col(C_D, 'produits')) + ' à droite, ' + b(col(C_X, 'coefficients stœchiométriques')) + ' devant les formules.</p>' +
            '<div class="props-label">L\'équation se lit</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('coefs') ? phrase(sit) : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'compter') {
        h = '<div class="props-label">La règle</div>' +
            '<p style="margin:.2rem 0 .5rem">Une équation traduit la ' + b('conservation des éléments et de la charge') + '.</p>' +
            '<div class="props-label">Le compte</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('bilan') ? b(col(C_OK, 'Autant à gauche qu\'à droite sur chaque ligne')) + ' : l\'équation est équilibrée.' : 'Lance l\'animation.') + '</p>';
      } else {
        h = '<div class="props-label">La méthode</div>' +
            '<p style="margin:.2rem 0 .5rem">Équilibrer un élément après l\'autre en ne changeant que les ' + b('coefficients') + ' ; si l\'un d\'eux est une fraction, tout multiplier.</p>' +
            '<div class="props-label">L\'équation équilibrée</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('verif') ? b(equationHtml(sit, sit.final)) : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, eqs: {} };
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset eqr-volet' + (v.cle === volet ? ' active' : ''); });
      EQUATIONS.forEach(function (e) { chips.eqs[e.cle].className = 'ineq-preset eqr-equation' + (e === sit ? ' active' : ''); });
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
    var rowVolets = rangee('eqr-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    var rowEqs = rangee('eqr-equations', 'L\'équation :');
    EQUATIONS.forEach(function (e) { pastille(rowEqs, chips.eqs, e.cle, e.chip, function () { sit = e; lancer(); }); });
    [rowVolets, rowEqs].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
