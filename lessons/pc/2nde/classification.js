/*
 * La classification périodique (2nde, physique-chimie — fiche A6 du livre de
 * la classe).
 *
 * Seuls les 18 premiers éléments sont au programme : le tableau montre donc
 * trois périodes et huit colonnes (1, 2, puis 13 à 18). Trois volets :
 *
 *  1. COMMENT LE TABLEAU EST RANGÉ. Les éléments arrivent par numéro atomique
 *     croissant, avec leur formule électronique ; quand une couche est
 *     saturée, on passe à la ligne. Une période = une couche de valence, une
 *     colonne = un même nombre d'électrons de valence ; blocs s et p.
 *
 *  2. DE LA PLACE À LA FORMULE, ET INVERSEMENT. Dans un sens : la formule
 *     électronique donne la période (le plus grand n) et la colonne (le
 *     chiffre des unités est le nombre d'électrons de valence). Dans l'autre :
 *     une case donne la formule électronique, donc Z. Le tableau est vide :
 *     c'est le raisonnement qui trouve la case.
 *
 *  3. LES FAMILLES CHIMIQUES. Alcalins (colonne 1 sans l'hydrogène),
 *     halogènes (colonne 17), gaz nobles (colonne 18) : même nombre
 *     d'électrons de valence, propriétés voisines. Le potassium, le brome et
 *     l'iode prolongent leur colonne, sans formule électronique.
 *
 * Pourquoi les alcalins donnent des cations et les halogènes des anions : c'est
 * la fiche A7. Ici, c'est un fait d'observation.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, la situation, la phase et son avancement) que
 * refresh() traduit en attributs AVANT board.update(). Chaque étape pose un
 * état absolu.
 */
MathsView.register({
  id: 'classification',
  title: 'La classification périodique',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'L\'atome',
  exercices: ['pc-classification'],
  theme: 'Tableau périodique, période, colonne, couche de valence, électrons de valence, blocs s et p, familles chimiques : alcalins, halogènes, gaz nobles',
  description:
    'Le tableau périodique range les éléments par <strong>numéro atomique Z croissant</strong>. Une <strong>période</strong> (ligne) rassemble les éléments ' +
    'qui ont la même couche de valence ; une <strong>colonne</strong>, ceux qui ont le même nombre d\'électrons de valence.' +
    '<br>Trois volets. <strong>Comment le tableau est rangé</strong> : les 18 premiers éléments arrivent un par un. ' +
    '<strong>De la place à la formule</strong> : trouver la case d\'un élément, ou l\'élément d\'une case. ' +
    '<strong>Les familles chimiques</strong> : alcalins, halogènes, gaz nobles.' +
    '<br>Le tableau complet a 7 périodes et 18 colonnes ; les colonnes 3 à 12 ne sont pas étudiées en seconde et ne sont pas dessinées ici. ' +
    'Choisis un volet et un exemple, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Le tableau.</strong> La classification périodique, élaborée par Mendeleïev en 1869, compte aujourd\'hui 7 lignes, les <strong>périodes</strong>, et 18 colonnes. ' +
    'Les éléments y sont rangés par numéro atomique Z croissant.</li>' +
    '<li><strong>Une période</strong> rassemble les éléments qui ont la même couche de valence. Période 1 : couche n = 1 (sous-couche 1s, 2 électrons au plus). ' +
    'Période 2 : couche n = 2 (2s et 2p, 2 + 6 électrons). Période 3 : couche n = 3 (3s et 3p).</li>' +
    '<li><strong>Une colonne</strong> rassemble des éléments dont les atomes ont le même nombre d\'électrons de valence.</li>' +
    '<li><strong>Blocs.</strong> Bloc s : colonnes 1 et 2, et l\'hélium. Bloc p : colonnes 13 à 18. Les blocs d et f ne sont pas étudiés en seconde.</li>' +
    '<li><strong>De la formule à la place.</strong> Le numéro de la couche de valence est le numéro de la période. Le nombre d\'électrons de valence est le ' +
    '<strong>chiffre des unités</strong> du numéro de la colonne : colonne 1 → 1, colonne 2 → 2, colonne 13 → 3, … colonne 18 → 8.</li>' +
    '<li><strong>Exemple.</strong> Carbone (Z = 6) : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>2</sup>. Couche de valence n = 2 : 2<sup>e</sup> période. 4 électrons de valence : colonne 14.</li>' +
    '<li><strong>Dans l\'autre sens.</strong> 3<sup>e</sup> période, colonne 15 : couche de valence n = 3 avec 5 électrons, soit 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>3</sup>. ' +
    'Z = 2 + 2 + 6 + 2 + 3 = 15 : c\'est le phosphore.</li>' +
    '<li><strong>L\'hélium</strong> (1s<sup>2</sup>) n\'a que 2 électrons de valence, mais sa couche est saturée : il est rangé dans la colonne 18, avec les gaz nobles.</li>' +
    '<li><strong>Famille chimique.</strong> Les éléments d\'une même colonne ont des propriétés très semblables, car leurs atomes ont le même nombre d\'électrons de valence.</li>' +
    '<li><strong>Alcalins</strong> (colonne 1, sauf l\'hydrogène) : 1 électron de valence. Des métaux très réactifs, qui donnent des cations Li<sup>+</sup>, Na<sup>+</sup>, K<sup>+</sup>.</li>' +
    '<li><strong>Halogènes</strong> (colonne 17) : 7 électrons de valence. Ils donnent des anions F<sup>−</sup>, Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup>.</li>' +
    '<li><strong>Gaz nobles</strong> (colonne 18) : couche de valence saturée. He : 1s<sup>2</sup> ; Ne : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> ; Ar : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup>.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'La classification périodique',
    figures: [{
      legende: 'Les 18 premiers éléments : 3 périodes, colonnes 1, 2 et 13 à 18.',
      boundingbox: [0, 4.6, 9.4, 0],
      keepaspectratio: false,
      largeur: 62, hauteur: 30,
      dessine: function (board) {
        var S = ['H', 'He', 'Li', 'Be', 'B', 'C', 'N', 'O', 'F', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
        var COL = { 1: '#fecaca', 17: '#c7d2fe', 18: '#e9d5ff' };
        function place(Z) { return Z === 1 ? [1, 1] : Z === 2 ? [1, 18] : Z <= 10 ? [2, Z <= 4 ? Z - 2 : Z + 8] : [3, Z <= 12 ? Z - 10 : Z]; }
        function xDe(col) { return col <= 2 ? col - 0.5 : col - 13 + 3; }
        S.forEach(function (s, i) {
          var p = place(i + 1), x = xDe(p[1]), y = 4 - p[0];
          board.create('curve', [[x, x + 1, x + 1, x, x], [y, y, y + 1, y + 1, y]], { strokeColor: '#64748b', strokeWidth: 1, fillColor: (i === 0 ? '#ffffff' : COL[p[1]]) || '#ffffff', fillOpacity: 1, fixed: true, highlight: false });
          board.create('text', [x + 0.5, y + 0.5, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: '#1e293b', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        });
        [1, 2, 13, 14, 15, 16, 17, 18].forEach(function (c) {
          board.create('text', [xDe(c) + 0.5, 4.3, String(c)], { anchorX: 'middle', anchorY: 'middle', fontSize: 7.5, color: '#64748b', fixed: true, highlight: false });
        });
      }
    }],
    points: [
      'Éléments rangés par \\( Z \\) croissant. <b>Période</b> (ligne) : même couche de valence. <b>Colonne</b> : même nombre d\'électrons de valence.',
      'N° de la période = n° de la couche de valence. Nombre d\'électrons de valence = <b>chiffre des unités</b> de la colonne.',
      '<b>Bloc s</b> : colonnes 1, 2 et He. <b>Bloc p</b> : colonnes 13 à 18.',
      '<b>Familles</b> — alcalins (col. 1, sauf H) : 1 e<sup>−</sup> de valence, ions X<sup>+</sup> · halogènes (col. 17) : 7 e<sup>−</sup>, ions X<sup>−</sup> · gaz nobles (col. 18) : couche saturée.'
    ],
    exemples: [
      'C (\\( Z = 6 \\)) : \\( 1s^2\\,2s^2\\,2p^2 \\) → 2<sup>e</sup> période, 4 électrons de valence → colonne 14.',
      '3<sup>e</sup> période, colonne 15 : \\( 1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^3 \\), donc \\( Z = 15 \\) : le phosphore.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    var NOMS = ('H hydrogène l\'hydrogène|He hélium l\'hélium|Li lithium le lithium|Be béryllium le béryllium|B bore le bore|C carbone le carbone|N azote l\'azote|O oxygène l\'oxygène|' +
                'F fluor le fluor|Ne néon le néon|Na sodium le sodium|Mg magnésium le magnésium|Al aluminium l\'aluminium|Si silicium le silicium|P phosphore le phosphore|' +
                'S soufre le soufre|Cl chlore le chlore|Ar argon l\'argon').split('|');
    var SOUS = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]];
    function remplir(Z) { var r = Z, o = []; SOUS.forEach(function (s) { var n = Math.min(r, s[1]); r -= n; if (n) o.push({ nom: s[0], nb: n, n: +s[0].charAt(0) }); }); return o; }
    function formule(Z) { return remplir(Z).map(function (x) { return x.nom + '<sup>' + x.nb + '</sup>'; }).join(' '); }
    // la place d'un élément, DÉDUITE de sa formule électronique : période = plus grand n, colonne d'après les électrons de valence
    function placeDe(Z) {
      var r = remplir(Z), p = r[r.length - 1].n, v = r.filter(function (x) { return x.n === p; }).reduce(function (t, x) { return t + x.nb; }, 0);
      var bloc = r[r.length - 1].nom.charAt(1);
      return { periode: p, valence: v, bloc: bloc, colonne: Z === 2 ? 18 : bloc === 's' ? v : 10 + v };
    }
    var ELEMENTS = NOMS.map(function (t, i) {
      var k = t.indexOf(' '), k2 = t.indexOf(' ', k + 1), pl = placeDe(i + 1);
      return { Z: i + 1, sym: t.slice(0, k), nom: t.slice(k + 1, k2), le: t.slice(k2 + 1), periode: pl.periode, colonne: pl.colonne, valence: pl.valence, bloc: pl.bloc };
    });
    // au-delà du programme : ils prolongent leur colonne dans le volet des familles, sans formule électronique
    var SUITE = [{ Z: 19, sym: 'K', nom: 'potassium', periode: 4, colonne: 1 }, { Z: 35, sym: 'Br', nom: 'brome', periode: 4, colonne: 17 }, { Z: 53, sym: 'I', nom: 'iode', periode: 5, colonne: 17 }];
    var TOUTES = ELEMENTS.concat(SUITE);
    function el(sym) { return ELEMENTS.filter(function (e) { return e.sym === sym; })[0]; }
    // volet 2 : trouver la place d'un élément, ou l'élément d'une case
    var PLACES = [
      { cle: 'C', sens: 'place', e: el('C') }, { cle: 'Al', sens: 'place', e: el('Al') }, { cle: 'Cl', sens: 'place', e: el('Cl') }, { cle: 'He', sens: 'place', e: el('He') },
      { cle: 'P', sens: 'element', e: el('P') }, { cle: 'F', sens: 'element', e: el('F') }, { cle: 'Mg', sens: 'element', e: el('Mg') }
    ];
    // volet 3 : les familles
    var FAMILLES = [
      { cle: 'alcalins', nom: 'Les alcalins', colonne: 1, sauf: 'H', c: '#fecaca', ou: 'colonne 1, sauf l\'hydrogène', valence: '1 électron de valence', propriete: 'des métaux très réactifs', ions: ['Li', 'Na', 'K'], charge: '+', quoi: 'des cations' },
      { cle: 'halogenes', nom: 'Les halogènes', colonne: 17, c: '#c7d2fe', ou: 'colonne 17', valence: '7 électrons de valence', propriete: 'ils réagissent avec de nombreux métaux', ions: ['F', 'Cl', 'Br', 'I'], charge: '−', quoi: 'des anions' },
      { cle: 'nobles', nom: 'Les gaz nobles', colonne: 18, c: '#e9d5ff', ou: 'colonne 18', valence: 'couche de valence saturée', propriete: 'des gaz très peu réactifs', ions: [] }
    ];
    var VOLETS = [{ cle: 'rangement', nom: '1 · Comment le tableau est rangé' }, { cle: 'place', nom: '2 · De la place à la formule' }, { cle: 'familles', nom: '3 · Les familles chimiques' }];
    var DUREE = { p1: 1200, p2: 2600, p3: 2600, periodes: 1000, colonnes: 1000, blocs: 1000, bilan: 900, e1: 900, e2: 900, e3: 900, e4: 1000, colonne: 1000, valence: 1000, propriete: 1000 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_X = '#7c3aed', C_T = '#1d4ed8', C_CADRE = '#ea580c';
    var F_BLANC = '#ffffff', F_S = '#fde68a', F_P = '#bae6fd', F_TROUVE = '#86efac', F_CIBLE = '#fef08a';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function plur(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
    function ord(n) { return n === 1 ? '1<sup>re</sup>' : n + '<sup>e</sup>'; }
    function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'rangement', phase = 'repos', frac = 0;
    var sitP = PLACES[0], sitF = FAMILLES[0];
    function seq() {
      if (volet === 'rangement') return ['repos', 'p1', 'p2', 'p3', 'periodes', 'colonnes', 'blocs', 'bilan'];
      if (volet === 'place') return ['repos', 'e1', 'e2', 'e3', 'e4', 'bilan'];
      return ['repos', 'colonne', 'valence', 'propriete', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    function av(ph) { var i = idx(ph); return i <= 0 ? 0 : rang() > i ? 1 : phase === ph ? frac : 0; }
    // volet 1 : combien d'éléments sont déjà posés (ils arrivent dans l'ordre des Z)
    var FIN_PERIODE = [0, 2, 10, 18];
    function nbPoses() {
      var n = 0;
      [1, 2, 3].forEach(function (p) { n += Math.ceil(av('p' + p) * (FIN_PERIODE[p] - FIN_PERIODE[p - 1])); });
      return n;
    }
    function periodeEnCours() { return depuis('p3') ? 3 : depuis('p2') ? 2 : depuis('p1') ? 1 : 0; }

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

    // --- Le tableau : huit colonnes (1, 2, 13 à 18), trois périodes, deux de plus pour les familles ----
    var COLONNES = [1, 2, 13, 14, 15, 16, 17, 18], X_COL = { 1: 56, 2: 110, 13: 196, 14: 250, 15: 304, 16: 358, 17: 412, 18: 466 };
    var Y_PER = [0, 350, 304, 258, 212, 166], LC = 54, HC = 46;
    var CASES = TOUTES.map(function (e) {
      var x = X_COL[e.colonne], y = Y_PER[e.periode], r = rect(x - LC / 2, x + LC / 2, y - HC / 2, y + HC / 2);
      var fond = courbe(r[0], r[1], { strokeColor: '#64748b', strokeWidth: 1.2, fillColor: F_BLANC, fillOpacity: 1, layer: 2 });
      var sym = texte(x, y - 3, e.sym, C_INK, 17, GRAS), num = texte(x - LC / 2 + 4, y + HC / 2 - 9, String(e.Z), C_GR, 10, { anchorX: 'left', cssStyle: 'font-weight:400;white-space:nowrap' });
      fond.mvRole = 'case'; sym.mvRole = 'symbole'; num.mvRole = 'numero';
      fond.mvZ = sym.mvZ = num.mvZ = e.Z; fond.mvX = x; fond.mvY = y;
      return { e: e, fond: fond, sym: sym, num: num, suite: e.Z > 18 };
    });
    var ENTETES = COLONNES.map(function (c) { var t = texte(X_COL[c], 388, String(c), C_GR, 12); t.mvRole = 'entete'; t.mvCol = c; return t; });
    var labTrou = texte(153, 388, '···', C_GR, 12);
    var labColonnes = texte(600, 388, 'colonne', C_GR, 11, FIN), labPeriodes = texte(4, 406, 'période ↓', C_GR, 11, { anchorX: 'left', cssStyle: 'font-weight:400;white-space:nowrap' });
    var PERIODES = [1, 2, 3, 4, 5].map(function (p) { var t = texte(14, Y_PER[p], String(p), C_GR, 13); t.mvRole = 'periode'; t.mvPer = p; return t; });
    // les cadres qui désignent une période, une colonne
    var cadreLigne = courbe([0], [0], { strokeColor: C_CADRE, strokeWidth: 3, layer: 6 }), cadreColonne = courbe([0], [0], { strokeColor: C_T, strokeWidth: 3, layer: 6 });
    cadreLigne.updateDataArray = function () { var y = Y_PER[sitP.e.periode], r = rect(26, 496, y - HC / 2 - 2, y + HC / 2 + 2); this.dataX = r[0]; this.dataY = r[1]; };
    cadreColonne.updateDataArray = function () { var x = X_COL[sitP.e.colonne], r = rect(x - LC / 2 - 2, x + LC / 2 + 2, Y_PER[3] - HC / 2 - 4, Y_PER[1] + HC / 2 + 4); this.dataX = r[0]; this.dataY = r[1]; };
    cadreLigne.mvRole = 'cadre-ligne'; cadreColonne.mvRole = 'cadre-colonne';

    // --- Les lignes de texte sous le tableau ----------------------------------------
    function courant() { var n = nbPoses(); return n ? ELEMENTS[n - 1] : null; }
    function ligneA() {
      var e;
      if (volet === 'rangement') {
        if (depuis('periodes')) return 'Une période = une couche de valence : n = 1, n = 2, n = 3';
        e = courant();
        return e ? 'Z = ' + e.Z + '  ·  ' + e.nom + ' ' + e.sym + ' : ' + formule(e.Z) : '';
      }
      e = sitP.e;
      if (sitP.sens === 'place') return e.sym + ' (Z = ' + e.Z + ') : ' + formule(e.Z);
      return ord(e.periode) + ' période → couche de valence n = ' + e.periode;
    }
    function ligneB() {
      var e, p;
      if (volet === 'rangement') {
        if (depuis('colonnes')) return 'Une colonne = un même nombre d\'électrons de valence';
        p = periodeEnCours();
        return p === 1 ? 'La couche n = 1 est saturée (2 électrons) : on passe à la ligne.' : p === 2 ? 'La couche n = 2 est saturée (2 + 6 électrons) : on passe à la ligne.' : 'Les sous-couches 3s et 3p sont saturées : la période est finie.';
      }
      e = sitP.e;
      if (sitP.sens === 'place') return 'Couche de valence : n = ' + e.periode + ' → ' + ord(e.periode) + ' période';
      return 'Colonne ' + e.colonne + ' → ' + plur(e.valence, 'électron') + ' de valence';
    }
    function ligneC() {
      var e;
      if (volet === 'rangement') return 'Bloc s : colonnes 1 et 2, et l\'hélium   ·   Bloc p : colonnes 13 à 18';
      e = sitP.e;
      if (sitP.sens === 'element') return 'Formule électronique : ' + formule(e.Z);
      if (e.Z === 2) return '2 électrons de valence, couche saturée → colonne 18';
      return plur(e.valence, 'électron') + ' de valence → colonne ' + e.colonne + (e.colonne > 10 ? ' (chiffre des unités : ' + e.valence + ')' : '');
    }
    function ligneD() {
      var e = sitP.e;
      if (sitP.sens === 'place') return maj(e.le) + ' : ' + ord(e.periode) + ' période, colonne ' + e.colonne;
      return 'Z = ' + remplir(e.Z).map(function (x) { return x.nb; }).join(' + ') + ' = ' + e.Z + ' : ' + e.le + ' ' + e.sym;
    }
    var labA = texte(262, 204, ligneA, C_INK, 14), labB = texte(262, 174, ligneB, C_INK, 14), labC = texte(262, 144, ligneC, C_INK, 14), labD = texte(262, 112, ligneD, C_INK, 15, ENCADRE);
    labA.mvRole = 'ligne-a'; labB.mvRole = 'ligne-b'; labC.mvRole = 'ligne-c'; labD.mvRole = 'ligne-d';
    // la légende des blocs, à droite du tableau
    var legS = courbe(rect(510, 526, 332, 348)[0], rect(510, 526, 332, 348)[1], { strokeColor: '#64748b', strokeWidth: 1, fillColor: F_S, fillOpacity: 1, layer: 2 });
    var legP = courbe(rect(510, 526, 300, 316)[0], rect(510, 526, 300, 316)[1], { strokeColor: '#64748b', strokeWidth: 1, fillColor: F_P, fillOpacity: 1, layer: 2 });
    var labLegS = texte(534, 340, 'bloc s', C_INK, 12, { anchorX: 'left' }), labLegP = texte(534, 308, 'bloc p', C_INK, 12, { anchorX: 'left' });

    // --- Volet 3 : la famille, écrite sous les colonnes prolongées --------------
    var XF = 320;
    var famA = texte(XF, 124, function () { return sitF.nom + ' : ' + sitF.ou; }, C_INK, 15, GRAS);
    var famB = texte(XF, 101, function () { return sitF.valence; }, C_X, 14);
    var famC = texte(XF, 55, function () {
      return sitF.propriete + (sitF.ions.length ? ' · ' + sitF.quoi + ' ' + sitF.ions.map(function (s) { return s + '<sup>' + sitF.charge + '</sup>'; }).join(', ') : '');
    }, C_INK, 13);
    var famD = texte(XF, 78, function () {
      return ELEMENTS.filter(function (e) { return e.colonne === sitF.colonne && e.sym !== sitF.sauf; }).map(function (e) { return e.sym + ' : ' + formule(e.Z); }).join('   ·   ');
    }, C_INK, 13);
    famA.mvRole = 'famille'; famB.mvRole = 'famille-valence'; famC.mvRole = 'famille-propriete'; famD.mvRole = 'famille-formules';

    function titreDe() {
      if (volet === 'rangement') return 'Comment le tableau est-il rangé ?';
      if (volet === 'familles') return 'Une famille chimique : ' + sitF.nom.toLowerCase();
      var e = sitP.e;
      return sitP.sens === 'place' ? 'Où se trouve ' + e.le + ' (Z = ' + e.Z + ') ?' : 'Quel élément est en ' + ord(e.periode) + ' période, colonne ' + e.colonne + ' ?';
    }
    var titre = texte(320, 456, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'rangement') {
        if (depuis('bilan')) return 'Le tableau complet compte 7 périodes et 18 colonnes.';
        if (depuis('blocs')) return 'Le bloc dit quelle sous-couche est en train de se remplir : s ou p.';
        if (depuis('colonnes')) return 'On numérote les colonnes : 1, 2, puis 13 à 18 (les colonnes 3 à 12 sont hors programme).';
        if (depuis('periodes')) return 'Sur une ligne, tous les atomes ont la même couche de valence.';
        if (depuis('p1')) return 'On pose les éléments par numéro atomique Z croissant, en regardant leur formule électronique.';
        return 'Le tableau range les éléments par numéro atomique croissant.';
      }
      if (volet === 'place') {
        var pl = sitP.sens === 'place';
        if (depuis('bilan')) return pl ? 'La formule électronique a donné la place.' : 'La place a donné la formule électronique, donc l\'élément.';
        if (depuis('e4')) return pl ? 'À la rencontre de la ligne et de la colonne : la case.' : 'On additionne les électrons : l\'atome a autant de protons.';
        if (depuis('e3')) return pl ? (sitP.e.Z === 2 ? 'Exception : l\'hélium va dans la dernière colonne, celle des couches saturées.' : 'Le nombre d\'électrons de valence donne la colonne.') : 'On remplit les couches internes, puis la couche de valence.';
        if (depuis('e2')) return pl ? 'Le numéro de la couche de valence donne la période.' : 'Le chiffre des unités de la colonne donne le nombre d\'électrons de valence.';
        if (depuis('e1')) return pl ? 'On écrit d\'abord la formule électronique.' : 'Le numéro de la période est celui de la couche de valence.';
        return pl ? 'De la formule électronique à la place dans le tableau.' : 'De la place dans le tableau à la formule électronique.';
      }
      if (depuis('bilan')) return 'Une famille chimique : une colonne du tableau.';
      if (depuis('propriete')) return 'Leurs propriétés chimiques se ressemblent.';
      if (depuis('valence')) return 'On compare les formules électroniques : la couche de valence est la même.';
      if (depuis('colonne')) return 'On repère la colonne. ' + (sitF.cle === 'nobles' ? '' : 'Elle se prolonge sous la 3<sup>e</sup> période.');
      return 'Les éléments d\'une même colonne forment une famille chimique.';
    }
    var labLegende = texte(320, 428, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'rangement') return 'Z croissant · une ligne par couche de valence · une colonne par nombre d\'électrons de valence';
      if (volet === 'familles') return sitF.cle === 'nobles' ? 'Même colonne, couche de valence saturée : des propriétés très semblables.' : 'Même colonne, même nombre d\'électrons de valence : des propriétés très semblables.';
      var e = sitP.e;
      if (e.Z === 2) return 'L\'hélium est rangé avec les gaz nobles : sa couche de valence est saturée.';
      return sitP.sens === 'place' ? 'Période ' + e.periode + ' = couche n = ' + e.periode + ' ; colonne ' + e.colonne + ' = ' + plur(e.valence, 'électron') + ' de valence.'
                                   : 'C\'est ' + e.le + ' : ' + e.sym + ', Z = ' + e.Z + '.';
    }
    var labLigne1 = texte(320, function () { return volet === 'familles' ? 24 : 74; }, ligne1, C_INK, 14, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    // la couleur et le contenu d'une case, selon le volet
    function etatCase(c) {
      var e = c.e, V1 = volet === 'rangement', V2 = volet === 'place', V3 = volet === 'familles';
      if (V1) {
        var pose = !c.suite && e.Z <= nbPoses();
        return { vu: pose, sym: pose, num: pose, fond: pose && depuis('blocs') ? (e.bloc === 's' ? F_S : F_P) : F_BLANC };
      }
      if (V2) {
        if (c.suite) return { vu: false };
        var cible = e === sitP.e, trouve = cible && depuis('e4');
        return { vu: true, sym: trouve, num: trouve, fond: trouve ? F_TROUVE : cible && sitP.sens === 'element' ? F_CIBLE : F_BLANC };
      }
      var membre = e.colonne === sitF.colonne && e.sym !== sitF.sauf, allume = membre && depuis('colonne');
      return { vu: c.suite ? allume : true, sym: c.suite ? allume : true, num: c.suite ? allume : true, fond: allume ? sitF.c : F_BLANC };
    }

    function refresh() {
      var V1 = volet === 'rangement', V2 = volet === 'place', V3 = volet === 'familles';
      CASES.forEach(function (c) {
        var s = etatCase(c);
        show(c.fond, s.vu); show(c.sym, s.vu && s.sym); show(c.num, s.vu && s.num);
        attr(c.fond, 'fillColor', s.fond || F_BLANC);
      });
      var entetes = V1 ? depuis('colonnes') : true;
      ENTETES.forEach(function (t) {
        show(t, entetes);
        attr(t, 'color', V3 && depuis('colonne') && t.mvCol === sitF.colonne ? C_X : V2 && cadreColonneVu() && t.mvCol === sitP.e.colonne ? C_T : C_GR);
      });
      show(labTrou, entetes); show(labColonnes, entetes);
      var suiteVue = V3 && depuis('colonne') && sitF.cle !== 'nobles';
      PERIODES.forEach(function (t) {
        var p = t.mvPer;
        show(t, V1 ? periodeEnCours() >= p && p <= 3 : p <= 3 || (suiteVue && (p === 4 || (p === 5 && sitF.cle === 'halogenes'))));
        attr(t, 'color', V1 && depuis('periodes') ? C_CADRE : V2 && cadreLigneVu() && p === sitP.e.periode ? C_CADRE : C_GR);
      });
      show(labPeriodes, V1 ? depuis('periodes') : true);
      show(cadreLigne, V2 && cadreLigneVu()); show(cadreColonne, V2 && cadreColonneVu());
      // les lignes
      if (V1) {
        show(labA, depuis('p1')); show(labB, depuis('colonnes') || (!depuis('periodes') && fini('p' + periodeEnCours()))); show(labC, depuis('blocs')); show(labD, false);
        attr(labA, 'color', depuis('periodes') ? C_CADRE : C_INK); attr(labB, 'color', depuis('colonnes') ? C_T : C_GR);
      } else {
        show(labA, V2 && depuis('e1')); show(labB, V2 && depuis('e2')); show(labC, V2 && depuis('e3')); show(labD, V2 && depuis('e4'));
        var pl = sitP.sens === 'place';
        attr(labA, 'color', pl ? C_INK : C_CADRE); attr(labB, 'color', pl ? C_CADRE : C_T);
      }
      attr(labC, 'color', V2 && sitP.sens === 'place' ? C_T : C_INK);
      [legS, legP, labLegS, labLegP].forEach(function (o) { show(o, V1 && depuis('blocs')); });
      show(famA, V3 && depuis('colonne')); show(famB, V3 && depuis('valence')); show(famD, V3 && depuis('valence')); show(famC, V3 && depuis('propriete'));
      show(labLigne1, depuis('bilan'));
      show(titre, true); show(labLegende, true);
      ecrirePanneau();
      board.update();
    }
    function cadreLigneVu() { return sitP.sens === 'place' ? depuis('e2') : depuis('e1'); }
    function cadreColonneVu() { return sitP.sens === 'place' ? depuis('e3') : depuis('e2'); }

    /* ==================================================================== */
    /* Le panneau                                                            */
    /* ==================================================================== */
    var panel = document.createElement('div');
    panel.className = 'props-panel';
    function ecrirePanneau() {
      var h = '';
      if (volet === 'rangement') {
        h = '<div class="props-label">Le rangement</div>' +
            '<p style="margin:.2rem 0 .5rem">Les éléments sont rangés par ' + b('numéro atomique Z croissant') + '. On change de ligne quand une nouvelle couche commence à se remplir.</p>' +
            '<div class="props-label">Où en est-on ?</div>' +
            '<p style="margin:.2rem 0 0">' + (nbPoses() ? b(plur(nbPoses(), 'élément')) + ' posé' + (nbPoses() > 1 ? 's' : '') + (courant() ? ' — le dernier : ' + courant().nom + ', ' + formule(courant().Z) + '.' : '.') +
              (fini('bilan') ? '<br>' + ligne1() : '') : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'place') {
        h = '<div class="props-label">La règle</div>' +
            '<p style="margin:.2rem 0 .5rem">' + b('Numéro de la période') + ' = numéro de la couche de valence. ' + b('Nombre d\'électrons de valence') + ' = chiffre des unités du numéro de la colonne.</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('e4') ? b(col(C_X, ligneD())) + (fini('bilan') ? '<br>' + ligne1() : '') : 'Lance l\'animation.') + '</p>';
      } else {
        h = '<div class="props-label">La famille</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (depuis('colonne') ? b(sitF.nom) + ' : ' + sitF.ou + '.' : 'Lance l\'animation.') + '</p>' +
            '<div class="props-label">Ce qu\'ils ont en commun</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('valence') ? b(col(C_X, maj(sitF.valence))) + (fini('propriete') ? ' — ' + famC.plaintext : '') + '.' + (fini('bilan') ? '<br>' + ligne1() : '') : '…') + '</p>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, places: {}, familles: {} }, rangees = {};
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset cla-volet' + (v.cle === volet ? ' active' : ''); });
      PLACES.forEach(function (e) { chips.places[e.cle].className = 'ineq-preset cla-place' + (e === sitP ? ' active' : ''); });
      FAMILLES.forEach(function (e) { chips.familles[e.cle].className = 'ineq-preset cla-famille' + (e === sitF ? ' active' : ''); });
      rangees.places.style.display = volet === 'place' ? '' : 'none';
      rangees.familles.style.display = volet === 'familles' ? '' : 'none';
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
    var rowVolets = rangee('cla-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rangees.places = rangee('cla-places'); intitule(rangees.places, 'Je cherche :');
    PLACES.forEach(function (s) {
      pastille(rangees.places, chips.places, s.cle, s.sens === 'place' ? 'la place de ' + s.e.sym + ' (Z = ' + s.e.Z + ')' : 'l\'élément : période ' + s.e.periode + ', colonne ' + s.e.colonne, function () { sitP = s; lancer(); });
    });
    rangees.familles = rangee('cla-familles'); intitule(rangees.familles, 'Je regarde :');
    FAMILLES.forEach(function (f) { pastille(rangees.familles, chips.familles, f.cle, f.nom.toLowerCase(), function () { sitF = f; lancer(); }); });
    [rowVolets, rangees.places, rangees.familles].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
