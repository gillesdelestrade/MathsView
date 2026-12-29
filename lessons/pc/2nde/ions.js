/*
 * Ions et solides ioniques (2nde, physique-chimie — fiche A5 du livre de la
 * classe, « Les éléments chimiques »).
 *
 * Un ion monoatomique est un atome qui a perdu ou gagné des électrons : son
 * noyau ne change pas, il reste le même élément. Trois volets :
 *
 *  1. DE L'ATOME À L'ION. L'atome est dessiné (noyau, couches, électrons) ;
 *     des électrons partent (cation) ou arrivent (anion). On recompte les
 *     charges : protons (+) et électrons (−), d'où la charge et la formule.
 *
 *  2. LIRE LA FORMULE D'UN ION. Le symbole donne l'élément (donc Z), le signe
 *     dit si des électrons ont été perdus ou gagnés, le chiffre dit combien.
 *
 *  3. LE SOLIDE IONIQUE. Il est électriquement neutre : des ions à la formule
 *     du solide, ou de la formule et d'un ion à l'autre ion.
 *
 * Pourquoi tel atome donne tel ion (stabilité, gaz nobles) : c'est la fiche
 * A7, une autre leçon. Ici les charges sont données.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, la situation, la phase et son avancement) que
 * refresh() traduit en attributs AVANT board.update(). Chaque étape pose un
 * état absolu.
 */
MathsView.register({
  id: 'ions',
  title: 'Ions et solides ioniques',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'L\'atome',
  exercices: ['pc-ions'],
  theme: 'Élément chimique, ions monoatomiques, cation, anion, charge d\'un ion, électroneutralité, formule d\'un solide ionique',
  description:
    'Un <strong>ion monoatomique</strong> est un atome qui a <strong>perdu</strong> ou <strong>gagné</strong> un ou plusieurs électrons. ' +
    'S\'il en perd, il devient un <strong style="color:#dc2626">cation</strong>, chargé positivement ; s\'il en gagne, un ' +
    '<strong style="color:#2563eb">anion</strong>, chargé négativement. Son noyau ne change pas : c\'est toujours le même <strong>élément chimique</strong>.' +
    '<br>Trois volets. <strong>De l\'atome à l\'ion</strong> : on enlève ou on ajoute des électrons et on recompte les charges. ' +
    '<strong>Lire la formule d\'un ion</strong> : ce que disent le symbole, le signe et le chiffre. ' +
    '<strong>Le solide ionique</strong> : il est neutre, ce qui donne sa formule.' +
    '<br>Choisis un volet et un exemple, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Élément chimique.</strong> Toutes les entités (atomes, ions) dont le noyau a le même numéro atomique Z appartiennent au même élément. ' +
    'Un élément a un nom et un symbole : Na et Na<sup>+</sup> sont tous deux du sodium (Z = 11).</li>' +
    '<li><strong>Ion monoatomique.</strong> Un atome qui a perdu ou gagné un ou plusieurs électrons. Le nombre de protons ne change pas.</li>' +
    '<li><strong>Cation</strong> X<sup>n+</sup> : l\'atome a <strong>perdu</strong> n électrons, il lui reste plus de protons (+) que d\'électrons (−). ' +
    'Exemples : H<sup>+</sup>, Na<sup>+</sup>, K<sup>+</sup>, Ca<sup>2+</sup>, Mg<sup>2+</sup>, Al<sup>3+</sup>.</li>' +
    '<li><strong>Anion</strong> X<sup>n−</sup> : l\'atome a <strong>gagné</strong> n électrons. Exemples : F<sup>−</sup> (fluorure), Cl<sup>−</sup> (chlorure), O<sup>2−</sup> (oxyde), S<sup>2−</sup> (sulfure).</li>' +
    '<li><strong>Compter.</strong> Un ion de charge q a Z protons et Z − q électrons : Al<sup>3+</sup> a 13 protons et 13 − 3 = 10 électrons ; ' +
    'S<sup>2−</sup> a 16 protons et 16 + 2 = 18 électrons. Quand la charge vaut 1, on n\'écrit pas le chiffre : Na<sup>+</sup>, Cl<sup>−</sup>.</li>' +
    '<li><strong>Élément, entité, espèce.</strong> Une <em>entité</em> est un atome, une molécule ou un ion ; une <em>espèce chimique</em> est un très grand nombre ' +
    'd\'entités identiques. Un clou en fer : des atomes de fer. L\'eau : des molécules H<sub>2</sub>O (éléments H et O). ' +
    'Le chlorure de sodium : des ions Na<sup>+</sup> et Cl<sup>−</sup> (éléments Na et Cl).</li>' +
    '<li><strong>Électroneutralité.</strong> La matière est électriquement neutre. Un solide ionique contient des cations et des anions dans des proportions ' +
    'telles que la somme des charges positives compense la somme des charges négatives.</li>' +
    '<li><strong>Formule d\'un solide ionique.</strong> On écrit le cation en premier, sans les charges, avec en indice le nombre de chaque ion : ' +
    'Fe<sup>3+</sup> et O<sup>2−</sup> donnent Fe<sub>2</sub>O<sub>3</sub>, car 2 × (+3) + 3 × (−2) = 0. L\'indice 1 ne s\'écrit pas : NaCl.</li>' +
    '<li><strong>Retrouver un ion.</strong> Dans MgCl<sub>2</sub>, il y a 1 ion Mg<sup>2+</sup> pour 2 ions chlorure : chacun porte donc une charge −1, c\'est Cl<sup>−</sup>.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Ions et solides ioniques',
    figures: [{
      legende: 'Ion sodium Na<sup>+</sup> : 11 protons, mais seulement 10 électrons.',
      boundingbox: [-10, 10, 10, -10],
      largeur: 40, hauteur: 40,
      dessine: function (board) {
        function boule(x, y, c, t) {
          board.create('point', [x, y], { name: '', size: t, fillColor: c, strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false });
        }
        [4.2, 7.6].forEach(function (r) { board.create('circle', [[0, 0], r], { strokeColor: '#94a3b8', strokeWidth: 1, dash: 2, fillColor: 'none', fixed: true, highlight: false }); });
        boule(0, 0, '#dc2626', 11);
        board.create('text', [0, 0, '11+'], { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: '#fff', cssStyle: 'font-weight:800', fixed: true, highlight: false });
        boule(0, 4.2, '#2563eb', 3); boule(0, -4.2, '#2563eb', 3);
        for (var k = 0; k < 8; k++) boule(7.6 * Math.cos(0.4 + k * Math.PI / 4), 7.6 * Math.sin(0.4 + k * Math.PI / 4), '#2563eb', 3);
      }
    }],
    points: [
      '<b>Élément chimique</b> : toutes les entités de même \\( Z \\). Na et Na<sup>+</sup> : le même élément.',
      '<b>Ion monoatomique</b> : un atome qui a perdu ou gagné des électrons. Le noyau ne change pas.',
      '<b>Cation</b> X<sup>n+</sup> : n électrons <b>perdus</b>. <b>Anion</b> X<sup>n−</sup> : n électrons <b>gagnés</b>.',
      'Un ion de charge \\( q \\) : \\( Z \\) protons et \\( Z - q \\) électrons.',
      '<b>Solide ionique</b> : neutre. Formule : le cation d\'abord, sans les charges.'
    ],
    exemples: [
      'Al<sup>3+</sup> : 13 protons, \\( 13 - 3 = 10 \\) électrons. S<sup>2−</sup> : 16 protons, \\( 16 + 2 = 18 \\) électrons.',
      'Fe<sup>3+</sup> et O<sup>2−</sup> : \\( 2 \\times (+3) + 3 \\times (-2) = 0 \\), donc Fe<sub>2</sub>O<sub>3</sub>.',
      'MgCl<sub>2</sub> avec Mg<sup>2+</sup> : \\( (+2) + 2 \\times (-n) = 0 \\), donc \\( n = 1 \\) : Cl<sup>−</sup>.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    // volet 1 : un atome et l'ion qu'il donne (q : la charge de l'ion)
    var ATOMES = [
      { cle: 'Na', sym: 'Na', Z: 11, q: 1, nom: 'sodium', le: 'le sodium', de: 'de sodium', ion: 'ion sodium' },
      { cle: 'Mg', sym: 'Mg', Z: 12, q: 2, nom: 'magnésium', le: 'le magnésium', de: 'de magnésium', ion: 'ion magnésium' },
      { cle: 'Al', sym: 'Al', Z: 13, q: 3, nom: 'aluminium', le: 'l\'aluminium', de: 'd\'aluminium', ion: 'ion aluminium' },
      { cle: 'Cl', sym: 'Cl', Z: 17, q: -1, nom: 'chlore', le: 'le chlore', de: 'de chlore', ion: 'ion chlorure' },
      { cle: 'O', sym: 'O', Z: 8, q: -2, nom: 'oxygène', le: 'l\'oxygène', de: 'd\'oxygène', ion: 'ion oxyde' }
    ];
    // volet 2 : une formule d'ion à lire
    var LECTURES = [
      { cle: 'S', sym: 'S', Z: 16, q: -2, el: 'soufre', ion: 'ion sulfure' },
      { cle: 'Ca', sym: 'Ca', Z: 20, q: 2, el: 'calcium', ion: 'ion calcium' },
      { cle: 'K', sym: 'K', Z: 19, q: 1, el: 'potassium', ion: 'ion potassium' },
      { cle: 'F', sym: 'F', Z: 9, q: -1, el: 'fluor', ion: 'ion fluorure' },
      { cle: 'Al', sym: 'Al', Z: 13, q: 3, el: 'aluminium', ion: 'ion aluminium' },
      { cle: 'Fe', sym: 'Fe', Z: 26, q: 3, el: 'fer', ion: 'ion fer(III)' }
    ];
    // volet 3 : un solide ionique ; on cherche sa formule, ou l'un de ses ions
    var SOLIDES = [
      { cle: 'NaCl', type: 'formule', nom: 'chlorure de sodium', du: 'du chlorure de sodium', le: 'le chlorure de sodium', cat: { sym: 'Na', q: 1, ion: 'sodium' }, an: { sym: 'Cl', q: 1, ion: 'chlorure' } },
      { cle: 'CaF2', type: 'formule', nom: 'fluorure de calcium', du: 'du fluorure de calcium', le: 'le fluorure de calcium (la fluorine)', cat: { sym: 'Ca', q: 2, ion: 'calcium' }, an: { sym: 'F', q: 1, ion: 'fluorure' } },
      { cle: 'Al2O3', type: 'formule', nom: 'oxyde d\'aluminium', du: 'de l\'oxyde d\'aluminium', le: 'l\'oxyde d\'aluminium (l\'alumine)', cat: { sym: 'Al', q: 3, ion: 'aluminium' }, an: { sym: 'O', q: 2, ion: 'oxyde' } },
      { cle: 'Fe2O3', type: 'formule', nom: 'oxyde de fer(III)', du: 'de l\'oxyde de fer(III)', le: 'l\'oxyde de fer(III)', cat: { sym: 'Fe', q: 3, ion: 'fer(III)' }, an: { sym: 'O', q: 2, ion: 'oxyde' } },
      { cle: 'CuO', type: 'formule', nom: 'oxyde de cuivre(II)', du: 'de l\'oxyde de cuivre(II)', le: 'l\'oxyde de cuivre(II)', cat: { sym: 'Cu', q: 2, ion: 'cuivre(II)' }, an: { sym: 'O', q: 2, ion: 'oxyde' } },
      { cle: 'MgCl2', type: 'ion', cherche: 'an', nom: 'chlorure de magnésium', du: 'du chlorure de magnésium', le: 'le chlorure de magnésium', cat: { sym: 'Mg', q: 2, ion: 'magnésium' }, an: { sym: 'Cl', q: 1, ion: 'chlorure' } },
      { cle: 'K2S', type: 'ion', cherche: 'cat', nom: 'sulfure de potassium', du: 'du sulfure de potassium', le: 'le sulfure de potassium', cat: { sym: 'K', q: 1, ion: 'potassium' }, an: { sym: 'S', q: 2, ion: 'sulfure' } }
    ];
    var VOLETS = [{ cle: 'ion', nom: '1 · De l\'atome à l\'ion' }, { cle: 'lire', nom: '2 · Lire la formule d\'un ion' }, { cle: 'solide', nom: '3 · Le solide ionique' }];
    var DUREE = { atome: 900, transfert: 1500, compte: 900, charge: 900, formule: 900, bilan: 900,
                  ecriture: 800, symbole: 900, signe: 900, nombre: 900, electrons: 900,
                  ions: 900, groupe: 1100, calcul: 1000, resultat: 900 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_CAT = '#dc2626', C_AN = '#2563eb', C_E = '#2563eb', C_PART = '#ea580c', C_ARRIVE = '#16a34a', C_INK = '#1e293b', C_GR = '#64748b', C_X = '#7c3aed', C_T = '#1d4ed8';
    var SUP = { 1: '', 2: '²', 3: '³' }, SUB = { 1: '', 2: '₂', 3: '₃' };
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function plur(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
    // la formule d'un ion : « Al³⁺ », « Cl⁻ » — sur la figure, la charge est un vrai exposant (plus lisible), sur les pastilles un caractère
    function ecritIon(sym, q) { return sym + '<sup>' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') + '</sup>'; }
    function ionTexte(sym, q) { return sym + SUP[Math.abs(q)] + (q > 0 ? '⁺' : '⁻'); }
    // une charge avec son signe : « +3 », « −2 »
    function signe(q) { return (q > 0 ? '+' : '−') + Math.abs(q); }
    function pgcd(u, v) { while (v) { var t = u % v; u = v; v = t; } return u; }
    // les nombres d'ions du solide (le plus petit rapport entier) et sa formule
    function nombres(s) { var m = s.cat.q * s.an.q / pgcd(s.cat.q, s.an.q); return { cat: m / s.cat.q, an: m / s.an.q }; }
    function indice(n) { return n > 1 ? '<sub>' + n + '</sub>' : ''; }
    function formuleSolide(s) { var n = nombres(s); return s.cat.sym + indice(n.cat) + s.an.sym + indice(n.an); }
    function formuleTexte(s) { var n = nombres(s); return s.cat.sym + SUB[n.cat] + s.an.sym + SUB[n.an]; }
    // les couches d'un atome (Z ≤ 20) : 2, 8, 8, 2
    function couches(Z) { var c = [], r = Z; [2, 8, 8, 2].forEach(function (m) { if (r > 0) { c.push(Math.min(r, m)); r -= Math.min(r, m); } }); return c; }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'ion', phase = 'repos', frac = 0;
    var sitA = ATOMES[0], sitL = LECTURES[0], sitS = SOLIDES[0];
    function seq() {
      if (volet === 'ion') return ['repos', 'atome', 'transfert', 'compte', 'charge', 'formule', 'bilan'];
      if (volet === 'lire') return ['repos', 'ecriture', 'symbole', 'signe', 'nombre', 'electrons', 'bilan'];
      return ['repos', 'ions', 'groupe', 'calcul', 'resultat', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    function av(ph) { var i = idx(ph); return i <= 0 ? 0 : rang() > i ? 1 : phase === ph ? frac : 0; }

    /* ==================================================================== */
    /* Volet 1 : la place des électrons                                      */
    /* ==================================================================== */
    var CX = 170, CY = 250, RAYONS = [46, 82, 118], ENVOL = 40, MAX_E = 18;
    // chaque électron : sa couche, son angle, et son sort (reste, part, arrive)
    var places = [];
    function disposer() {
      var c = couches(sitA.Z), dern = c.length - 1, n = Math.abs(sitA.q);
      places = [];
      c.forEach(function (nb, i) {
        var cases = i === dern && sitA.q < 0 ? nb + n : nb;               // un anion : des places libres sur la couche externe
        for (var j = 0; j < cases; j++) {
          var sort = i !== dern ? 'reste' : sitA.q > 0 ? (j >= nb - n ? 'part' : 'reste') : (j >= nb ? 'arrive' : 'reste');
          places.push({ couche: i, angle: Math.PI / 2 + i * 0.5 + 2 * Math.PI * j / cases, sort: sort });
        }
      });
    }
    function rayonDe(pl) {
      var r = RAYONS[pl.couche], p = av('transfert');
      return pl.sort === 'part' ? r + ENVOL * p : pl.sort === 'arrive' ? r + ENVOL * (1 - p) : r;
    }
    function present(pl) { return pl.sort === 'reste' || (pl.sort === 'part' ? !fini('transfert') : depuis('transfert')); }
    function nbElectrons() { return places.filter(present).length; }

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
    function boule(x, y, couleur, taille, layer) {
      return board.create('point', [x, y], { name: '', size: taille, fillColor: couleur, strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false,
        showInfobox: false, highlight: false, transitionDuration: 0, layer: layer || 6, visible: false });
    }
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' };

    // --- Volet 1 : l'atome, ses couches, ses électrons ---------------------------------
    var COUCHES = RAYONS.map(function (r) {
      var c = board.create('circle', [[CX, CY], r], { strokeColor: '#94a3b8', strokeWidth: 1, dash: 2, fillColor: 'none', fixed: true, highlight: false, layer: 3, visible: false });
      c.mvRole = 'couche';
      return c;
    });
    var NOYAU = boule(CX, CY, C_CAT, 17, 5);
    var labNoyau = texte(CX, CY, function () { return sitA.Z + '+'; }, '#ffffff', 13, GRAS);
    labNoyau.mvRole = 'noyau';
    var ELECTRONS = [];
    for (var ie = 0; ie < MAX_E; ie++) {
      (function (i) {
        var p = boule(function () { var pl = places[i]; return pl ? CX + rayonDe(pl) * Math.cos(pl.angle) : CX; },
                      function () { var pl = places[i]; return pl ? CY + rayonDe(pl) * Math.sin(pl.angle) : CY; }, C_E, 5, 7);
        p.mvRole = 'electron';
        ELECTRONS.push(p);
      })(ie);
    }
    var X1 = 470;
    var labProtons = texte(X1, 380, function () { return 'Noyau : ' + plur(sitA.Z, 'proton') + ' (+)'; }, C_CAT, 15);
    var labElectrons = texte(X1, 346, function () {
      var n = Math.abs(sitA.q);
      return depuis('compte') ? 'Autour : ' + sitA.Z + (sitA.q > 0 ? ' − ' : ' + ') + n + ' = ' + plur(sitA.Z - sitA.q, 'électron') + ' (−)' : 'Autour : ' + plur(sitA.Z, 'électron') + ' (−)';
    }, C_E, 15);
    var labCharge = texte(X1, 304, function () {
      if (depuis('charge')) return 'Charge : +' + sitA.Z + ' − ' + (sitA.Z - sitA.q) + ' = ' + signe(sitA.q);
      if (depuis('compte')) return 'Charge : +' + sitA.Z + ' − ' + (sitA.Z - sitA.q) + ' = ?';
      return 'Charge : +' + sitA.Z + ' − ' + sitA.Z + ' = 0 (atome neutre)';
    }, C_INK, 14);
    var labIon = texte(X1, 236, function () { return ecritIon(sitA.sym, sitA.q); }, C_INK, 44, GRAS);
    var labNature = texte(X1, 186, function () {
      var n = Math.abs(sitA.q);
      return sitA.ion + ' : un ' + (sitA.q > 0 ? 'cation' : 'anion') + ' (' + plur(n, 'électron') + ' ' + (sitA.q > 0 ? 'perdu' : 'gagné') + (n > 1 ? 's' : '') + ')';
    }, C_INK, 13);
    labProtons.mvRole = 'protons'; labElectrons.mvRole = 'electrons'; labCharge.mvRole = 'charge'; labIon.mvRole = 'ion'; labNature.mvRole = 'nature';

    // --- Volet 2 : la formule en grand, et ce que dit chacun de ses morceaux ----------
    var labSym = texte(196, 282, function () { return sitL.sym; }, C_INK, 96, { anchorX: 'right', cssStyle: 'font-weight:800;white-space:nowrap' });
    var labChiffre = texte(202, 330, function () { return Math.abs(sitL.q) > 1 ? String(Math.abs(sitL.q)) : ''; }, C_INK, 46, { anchorX: 'left', cssStyle: 'font-weight:800;white-space:nowrap' });
    var labSigne = texte(function () { return Math.abs(sitL.q) > 1 ? 232 : 202; }, 330, function () { return sitL.q > 0 ? '+' : '−'; }, C_INK, 46, { anchorX: 'left', cssStyle: 'font-weight:800;white-space:nowrap' });
    labSym.mvRole = 'lire-symbole'; labChiffre.mvRole = 'lire-chiffre'; labSigne.mvRole = 'lire-signe';
    var X2 = 462;
    var lireA = texte(X2, 380, function () { return sitL.sym + ' : l\'élément ' + sitL.el + ', Z = ' + sitL.Z + ' → ' + plur(sitL.Z, 'proton'); }, C_X, 14);
    var lireB = texte(X2, 336, function () { return sitL.q > 0 ? '+ : l\'atome a perdu des électrons → cation' : '− : l\'atome a gagné des électrons → anion'; }, C_INK, 14);
    var lireC = texte(X2, 292, function () {
      var n = Math.abs(sitL.q), v = sitL.q > 0 ? 'perdu' : 'gagné';
      return n > 1 ? n + ' : il en a ' + v + ' ' + n : 'pas de chiffre : il en a ' + v + ' 1 seul';
    }, C_INK, 14);
    var lireD = texte(X2, 236, function () { return sitL.Z + (sitL.q > 0 ? ' − ' : ' + ') + Math.abs(sitL.q) + ' = ' + plur(sitL.Z - sitL.q, 'électron'); }, C_INK, 16, ENCADRE);
    lireA.mvRole = 'lire-a'; lireB.mvRole = 'lire-b'; lireC.mvRole = 'lire-c'; lireD.mvRole = 'lire-d';

    // --- Volet 3 : les ions du solide, en deux colonnes -------------------------------
    var X_CAT = 105, X_AN = 235, MAX_J = 3;
    function nbVus(cote) {
      var n = nombres(sitS)[cote];
      return sitS.type === 'ion' ? (depuis('ions') ? n : 0) : depuis('groupe') ? n : depuis('ions') ? 1 : 0;
    }
    function yJeton(cote, k) { var n = Math.max(1, nbVus(cote)); return 262 + ((n - 1) / 2 - k) * 68; }
    function connu(cote) { return sitS.type === 'formule' || sitS.cherche !== cote || fini('resultat'); }
    function jetons(cote, x, couleur) {
      var t = [];
      for (var k = 0; k < MAX_J; k++) {
        (function (k) {
          var p = boule(x, function () { return yJeton(cote, k); }, couleur, 25, 5);
          var l = texte(x, function () { return yJeton(cote, k); }, function () { var i = sitS[cote]; return connu(cote) ? ecritIon(i.sym, cote === 'cat' ? i.q : -i.q) : i.sym + ' ?'; }, C_INK, 14, GRAS);
          p.mvRole = 'jeton-' + cote; l.mvRole = 'etiquette-' + cote; l.mvK = k;
          t.push({ p: p, l: l });
        })(k);
      }
      return t;
    }
    var J_CAT = jetons('cat', X_CAT, '#fecaca'), J_AN = jetons('an', X_AN, '#bfdbfe');
    var labColCat = texte(X_CAT, 388, 'cations (+)', C_CAT, 12), labColAn = texte(X_AN, 388, 'anions (−)', C_AN, 12);
    var labSomCat = texte(X_CAT, 136, function () { var n = nombres(sitS); return '+' + n.cat * sitS.cat.q; }, C_CAT, 18, GRAS);
    var labSomAn = texte(X_AN, 136, function () { var n = nombres(sitS); return '−' + n.an * sitS.an.q; }, C_AN, 18, GRAS);
    labSomCat.mvRole = 'somme-cat'; labSomAn.mvRole = 'somme-an';
    var X3 = 478;
    function l1() {
      var s = sitS, n = nombres(s), fc = ecritIon(s.cat.sym, s.cat.q), fa = ecritIon(s.an.sym, -s.an.q);
      if (s.type === 'formule') return fc + ' : charge ' + signe(s.cat.q) + '   ·   ' + fa + ' : charge ' + signe(-s.an.q);
      return s.cherche === 'an' ? formuleSolide(s) + ' : ' + plur(n.cat, 'ion') + ' ' + fc + ' pour ' + plur(n.an, 'ion') + ' ' + s.an.ion
                                : formuleSolide(s) + ' : ' + plur(n.cat, 'ion') + ' ' + s.cat.ion + ' pour ' + plur(n.an, 'ion') + ' ' + fa;
    }
    function l2() {
      var s = sitS, n = nombres(s);
      if (s.type === 'formule') return plur(n.cat, 'ion') + ' ' + ecritIon(s.cat.sym, s.cat.q) + ' pour ' + plur(n.an, 'ion') + ' ' + ecritIon(s.an.sym, -s.an.q);
      return n.cat + ' × (+' + (s.cherche === 'cat' ? 'n' : s.cat.q) + ') + ' + n.an + ' × (−' + (s.cherche === 'an' ? 'n' : s.an.q) + ') = 0';
    }
    function l3() {
      var s = sitS, n = nombres(s);
      if (s.type === 'formule') return n.cat + ' × (' + signe(s.cat.q) + ') + ' + n.an + ' × (' + signe(-s.an.q) + ') = 0';
      var c = s.cherche, autre = c === 'cat' ? 'an' : 'cat';
      return n[c] + ' × n = ' + n[autre] * s[autre].q + ', donc n = ' + s[c].q;
    }
    function lRes() {
      var s = sitS;
      if (s.type === 'formule') return 'Formule : ' + formuleSolide(s);
      return 'Ion ' + s[s.cherche].ion + ' : ' + ecritIon(s[s.cherche].sym, s.cherche === 'cat' ? s.cat.q : -s.an.q);
    }
    var solA = texte(X3, 380, l1, C_INK, 13), solB = texte(X3, 334, l2, C_INK, 15), solC = texte(X3, 288, l3, C_INK, 15), solR = texte(X3, 232, lRes, C_INK, 17, ENCADRE);
    solA.mvRole = 'sol-a'; solB.mvRole = 'sol-b'; solC.mvRole = 'sol-c'; solR.mvRole = 'sol-resultat';

    // --- Les lignes de texte ------------------------------------------------------
    function titreDe() {
      if (volet === 'ion') return 'De l\'atome ' + sitA.de + ' à l\'' + sitA.ion;
      if (volet === 'lire') return 'Que dit la formule ' + ecritIon(sitL.sym, sitL.q) + ' ?';
      var s = sitS;
      if (s.type === 'formule') return 'Quelle est la formule ' + s.du + ' ?';
      return 'Dans ' + formuleSolide(s) + ', quel est l\'ion ' + s[s.cherche].ion + ' ?';
    }
    var titre = texte(320, 456, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      var n;
      if (volet === 'ion') {
        n = Math.abs(sitA.q);
        if (depuis('bilan')) return 'Le noyau n\'a pas changé.';
        if (depuis('formule')) return 'La charge s\'écrit en haut à droite du symbole' + (n === 1 ? ' ; on n\'écrit pas le 1.' : ' : le chiffre, puis le signe.');
        if (depuis('charge')) return sitA.q > 0 ? 'Il y a plus de protons que d\'électrons : la charge est positive.' : 'Il y a plus d\'électrons que de protons : la charge est négative.';
        if (depuis('compte')) return 'On recompte les électrons. Les protons, eux, n\'ont pas bougé.';
        if (depuis('transfert')) return 'L\'atome ' + (sitA.q > 0 ? 'perd ' : 'gagne ') + plur(n, 'électron') + '.';
        if (depuis('atome')) return 'L\'atome ' + sitA.de + ' : autant d\'électrons que de protons.';
        return 'Un ion est un atome qui a perdu ou gagné des électrons.';
      }
      if (volet === 'lire') {
        if (depuis('bilan')) return 'La formule donne tout : l\'élément, les protons, les électrons.';
        if (depuis('electrons')) return 'On en déduit le nombre d\'électrons de l\'ion.';
        if (depuis('nombre')) return 'Le chiffre dit combien d\'électrons ont été échangés.';
        if (depuis('signe')) return 'Le signe dit si des électrons ont été perdus (+) ou gagnés (−).';
        if (depuis('symbole')) return 'Le symbole donne l\'élément, donc le nombre de protons.';
        if (depuis('ecriture')) return 'Un symbole, et sa charge en haut à droite.';
        return 'La formule d\'un ion se lit morceau par morceau.';
      }
      var f = sitS.type === 'formule';
      if (depuis('bilan')) return f ? 'On relit la formule.' : 'On vérifie la neutralité.';
      if (depuis('resultat')) return f ? 'Le cation d\'abord, sans les charges ; les nombres d\'ions en indice.' : 'On écrit la formule de l\'ion.';
      if (depuis('calcul')) return f ? 'On vérifie : la somme des charges est nulle.' : 'On résout l\'équation.';
      if (depuis('groupe')) return f ? 'On cherche les plus petits nombres d\'ions qui se compensent.' : 'Le solide est neutre : on écrit que la somme des charges est nulle.';
      if (depuis('ions')) return f ? 'On écrit les ions et leurs charges.' : 'La formule donne le nombre de chaque ion.';
      return 'Un solide ionique est électriquement neutre.';
    }
    var labLegende = texte(320, 428, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'ion') return 'Z = ' + sitA.Z + ' : ' + sitA.sym + ' et ' + ecritIon(sitA.sym, sitA.q) + ' sont le même élément, ' + sitA.le + '.';
      if (volet === 'lire') return ecritIon(sitL.sym, sitL.q) + ', l\'' + sitL.ion + ' : ' + plur(sitL.Z, 'proton') + ' et ' + plur(sitL.Z - sitL.q, 'électron') + '.';
      var s = sitS, n = nombres(s);
      if (s.type === 'formule') return formuleSolide(s) + ' : ' + s.le + '.';
      return 'Vérification : ' + n.cat + ' × (' + signe(s.cat.q) + ') + ' + n.an + ' × (' + signe(-s.an.q) + ') = 0.';
    }
    var labLigne1 = texte(320, 80, ligne1, C_INK, 15, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'ion', V2 = volet === 'lire', V3 = volet === 'solide';
      // volet 1
      var c = couches(sitA.Z), vide = sitA.q > 0 && fini('transfert');
      COUCHES.forEach(function (o, i) { show(o, V1 && depuis('atome') && i < c.length && !(vide && i === c.length - 1)); });
      show(NOYAU, V1 && depuis('atome')); show(labNoyau, V1 && depuis('atome'));
      ELECTRONS.forEach(function (p, i) {
        var pl2 = places[i], v = V1 && depuis('atome') && !!pl2 && present(pl2);
        show(p, v);
        if (v) attr(p, 'fillColor', pl2.sort === 'part' ? C_PART : pl2.sort === 'arrive' ? C_ARRIVE : C_E);
      });
      show(labProtons, V1 && depuis('atome')); show(labElectrons, V1 && depuis('atome')); show(labCharge, V1 && depuis('atome'));
      show(labIon, V1 && depuis('formule')); show(labNature, V1 && depuis('formule'));
      attr(labIon, 'color', sitA.q > 0 ? C_CAT : C_AN);
      // volet 2
      show(labSym, V2 && depuis('ecriture')); show(labChiffre, V2 && depuis('ecriture') && Math.abs(sitL.q) > 1); show(labSigne, V2 && depuis('ecriture'));
      attr(labSym, 'color', V2 && depuis('symbole') ? C_X : C_INK);
      var cs = sitL.q > 0 ? C_CAT : C_AN;
      attr(labSigne, 'color', V2 && depuis('signe') ? cs : C_INK); attr(labChiffre, 'color', V2 && depuis('nombre') ? cs : C_INK);
      show(lireA, V2 && depuis('symbole')); show(lireB, V2 && depuis('signe')); show(lireC, V2 && depuis('nombre')); show(lireD, V2 && depuis('electrons'));
      attr(lireB, 'color', cs); attr(lireC, 'color', cs);
      // volet 3
      [['cat', J_CAT], ['an', J_AN]].forEach(function (x) {
        var n = V3 ? nbVus(x[0]) : 0;
        x[1].forEach(function (j, k) { show(j.p, k < n); show(j.l, k < n); });
      });
      show(labColCat, V3 && depuis('ions')); show(labColAn, V3 && depuis('ions'));
      var sommes = V3 && (sitS.type === 'formule' ? depuis('calcul') : depuis('bilan'));
      show(labSomCat, sommes); show(labSomAn, sommes);
      show(solA, V3 && depuis('ions')); show(solB, V3 && depuis('groupe')); show(solC, V3 && depuis('calcul')); show(solR, V3 && depuis('resultat'));
      // les lignes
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
      var h = '';
      if (volet === 'ion') {
        h = '<div class="props-label">La règle</div>' +
            '<p style="margin:.2rem 0 .5rem">Un atome qui ' + b('perd') + ' des électrons devient un ' + col(C_CAT, b('cation')) + ' (charge +) ; un atome qui en ' + b('gagne') +
            ' devient un ' + col(C_AN, b('anion')) + ' (charge −). Le noyau ne change pas : Z reste le même.</p>' +
            '<div class="props-label">Le compte des charges</div>' +
            '<p style="margin:.2rem 0 .5rem">' + (depuis('atome') ? plur(sitA.Z, 'proton') + ' (+) et ' + b(plur(nbElectrons(), 'électron')) + ' (−).' : 'Lance l\'animation.') + '</p>' +
            '<div class="props-label">L\'ion</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('formule') ? b(col(C_X, ecritIon(sitA.sym, sitA.q))) + ' — ' + labNature.plaintext + (fini('bilan') ? '<br>' + ligne1() : '') : '…') + '</p>';
      } else if (volet === 'lire') {
        h = '<div class="props-label">La règle</div>' +
            '<p style="margin:.2rem 0 .5rem">Un ion de charge q a ' + b('Z protons') + ' et ' + b('Z − q électrons') + ' : un cation a moins d\'électrons que de protons, un anion en a plus.</p>' +
            '<div class="props-label">La lecture</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('electrons') ? b(col(C_X, ligne1())) : depuis('symbole') ? lireA.plaintext : 'Lance l\'animation.') + '</p>';
      } else {
        h = '<div class="props-label">La règle</div>' +
            '<p style="margin:.2rem 0 .5rem">Un solide ionique est ' + b('électriquement neutre') + ' : la somme des charges des cations compense celle des anions. ' +
            'Dans sa formule, le cation s\'écrit en premier, sans les charges.</p>' +
            '<div class="props-label">Le résultat</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('resultat') ? b(col(C_X, lRes())) + (fini('bilan') ? '<br>' + ligne1() : '') : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, atomes: {}, lectures: {}, solides: {} }, rangees = {};
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset ion-volet' + (v.cle === volet ? ' active' : ''); });
      ATOMES.forEach(function (e) { chips.atomes[e.cle].className = 'ineq-preset ion-atome' + (e === sitA ? ' active' : ''); });
      LECTURES.forEach(function (e) { chips.lectures[e.cle].className = 'ineq-preset ion-lecture' + (e === sitL ? ' active' : ''); });
      SOLIDES.forEach(function (e) { chips.solides[e.cle].className = 'ineq-preset ion-solide' + (e === sitS ? ' active' : ''); });
      rangees.atomes.style.display = volet === 'ion' ? '' : 'none';
      rangees.lectures.style.display = volet === 'lire' ? '' : 'none';
      rangees.solides.style.display = volet === 'solide' ? '' : 'none';
    }
    function lancer() {
      anim.cancel(); marquer(); disposer();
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
    var rowVolets = rangee('ion-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rangees.atomes = rangee('ion-atomes'); intitule(rangees.atomes, 'Je forme :');
    ATOMES.forEach(function (e) { pastille(rangees.atomes, chips.atomes, e.cle, ionTexte(e.sym, e.q), function () { sitA = e; lancer(); }); });
    rangees.lectures = rangee('ion-lectures'); intitule(rangees.lectures, 'Je lis :');
    LECTURES.forEach(function (e) { pastille(rangees.lectures, chips.lectures, e.cle, ionTexte(e.sym, e.q), function () { sitL = e; lancer(); }); });
    rangees.solides = rangee('ion-solides'); intitule(rangees.solides, 'Je cherche :');
    SOLIDES.forEach(function (e) {
      pastille(rangees.solides, chips.solides, e.cle, e.type === 'formule' ? 'la formule ' + e.du : 'l\'' + e[e.cherche].ion.replace(/^/, 'ion ') + ' de ' + formuleTexte(e), function () { sitS = e; lancer(); });
    });
    [rowVolets, rangees.atomes, rangees.lectures, rangees.solides].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
