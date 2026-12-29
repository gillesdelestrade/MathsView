/*
 * L'atome : Z, A, cortège électronique et électrons de valence (2nde,
 * physique-chimie — fiche A4 du livre de la classe).
 *
 * On choisit un atome dans le tableau périodique (les 118 éléments, sous la
 * figure) : la figure le dessine particule par particule et écrit sa fiche
 * d'identité.
 *
 *  - LE DESSIN. Au centre le noyau : Z protons (boules rouges) et A − Z
 *    neutrons (boules grises), serrés les uns contre les autres. Autour, les
 *    Z électrons (boules bleues), rangés sur leurs couches. Le dessin n'est
 *    pas à l'échelle : le vrai noyau est 100 000 fois plus petit que l'atome.
 *
 *  - LA FICHE D'IDENTITÉ. Le nom, l'écriture conventionnelle (A en haut, Z en
 *    bas, à gauche du symbole), puis le décompte : Z protons, A − Z neutrons,
 *    A nucléons, la charge du noyau Q = Z × e, Z électrons (l'atome est
 *    neutre), les couches électroniques et, pour Z ≤ 18, la formule
 *    électronique au programme.
 *
 *  - LES ÉLECTRONS DE VALENCE (Z ≤ 18). La dernière couche occupée et ses
 *    électrons sont en orange sur le dessin, les sous-couches de cette couche
 *    aussi dans la formule électronique ; une sous-couche qui n'est pas
 *    saturée est soulignée de pointillés.
 *
 *  - LES ISOTOPES. Pour une vingtaine d'éléments, des pastilles proposent
 *    d'autres isotopes : Z ne bouge pas, seul le nombre de neutrons change.
 *
 *  - PAS À PAS. « ▶ Construire l'atome » repart d'une figure vide : les
 *    protons (Z), puis les neutrons (A), puis les électrons, puis l'écriture.
 *
 * Le nombre de masse proposé d'office est celui de l'isotope le plus abondant
 * (le plus stable connu pour un élément radioactif). Le remplissage des
 * couches suit la règle de Klechkowski, corrigée de ses vingt exceptions.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (l'élément, A, la phase de construction et son avancement) que
 * refresh() traduit en attributs AVANT board.update().
 */
MathsView.register({
  id: 'atome',
  title: 'L\'atome',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'L\'atome',
  exercices: ['pc-atome'],
  theme: 'Numéro atomique Z, nombre de masse A, formule électronique et électrons de valence : choisir un atome dans le tableau périodique, le voir particule par particule et lire sa fiche d\'identité',
  description:
    'Un atome, c\'est un <strong>noyau</strong> — des <strong style="color:#dc2626">protons</strong> et des ' +
    '<strong style="color:#64748b">neutrons</strong> — entouré d\'<strong style="color:#2563eb">électrons</strong>. ' +
    'Deux nombres suffisent à le décrire : le <strong>numéro atomique</strong> \\(Z\\), le nombre de protons, et le ' +
    '<strong>nombre de masse</strong> \\(A\\), le nombre de nucléons (protons + neutrons). On les écrit à gauche du ' +
    'symbole : \\({}^{A}_{Z}\\text{X}\\).' +
    '<br>Clique sur un élément du <strong>tableau périodique</strong>, sous la figure : l\'atome se dessine et sa ' +
    '<strong>fiche d\'identité</strong> s\'écrit. Avec <strong>▶ Construire l\'atome</strong>, il se monte pas à pas ' +
    '(protons, neutrons, électrons). Pour les trois premières lignes du tableau (\\(Z \\leqslant 18\\)), celles du programme, ' +
    'la fiche donne la <strong>formule électronique</strong> et les <strong style="color:#ea580c">électrons de valence</strong>, en orange sur le dessin.',
  notes:
    '<ul>' +
    '<li><strong>Le noyau</strong> est au centre de l\'atome. Il contient des <strong>protons</strong>, chargés ' +
    'positivement, et des <strong>neutrons</strong>, sans charge. Protons et neutrons sont les <strong>nucléons</strong>.</li>' +
    '<li><strong>La charge.</strong> Un proton porte la charge élémentaire \\(e = 1{,}60\\times10^{-19}\\) C, un électron la charge ' +
    '\\(-e\\). Le noyau, avec ses \\(Z\\) protons, porte la charge \\(Q = Z \\times e\\).</li>' +
    '<li><strong>Les électrons</strong>, chargés négativement, se déplacent autour du noyau : c\'est le cortège électronique.</li>' +
    '<li><strong>Le numéro atomique</strong> \\(Z\\) est le nombre de protons. Il identifie l\'élément : \\(Z = 6\\), c\'est ' +
    'toujours du carbone.</li>' +
    '<li><strong>Le nombre de masse</strong> \\(A\\) est le nombre de nucléons. Le nombre de neutrons est donc \\(A - Z\\).</li>' +
    '<li><strong>L\'atome est électriquement neutre</strong> : il a autant d\'électrons que de protons, soit \\(Z\\) électrons.</li>' +
    '<li><strong>L\'écriture conventionnelle</strong> : \\({}^{A}_{Z}\\text{X}\\). Pour \\({}^{23}_{11}\\text{Na}\\) : 11 protons, ' +
    '\\(23 - 11 = 12\\) neutrons, 11 électrons.</li>' +
    '<li><strong>Les isotopes</strong> ont le même \\(Z\\) mais des \\(A\\) différents : \\({}^{12}_{6}\\text{C}\\) et ' +
    '\\({}^{14}_{6}\\text{C}\\) ont 6 protons, mais 6 et 8 neutrons.</li>' +
    '<li><strong>La masse</strong> de l\'atome est presque toute dans le noyau (un électron est environ 1 800 fois plus léger ' +
    'qu\'un nucléon) : \\(m_{\\text{atome}} \\approx A \\times m_{\\text{nucléon}}\\), avec ' +
    '\\(m_{\\text{nucléon}} = 1{,}67\\times10^{-27}\\) kg.</li>' +
    '<li><strong>Les tailles.</strong> L\'atome mesure environ \\(10^{-10}\\) m, son noyau \\(10^{-15}\\) m : 100 000 fois ' +
    'moins. L\'atome est presque entièrement fait de vide — le dessin n\'est pas à l\'échelle.</li>' +
    '<li><strong>Les électrons se rangent par couches</strong>, numérotées \\(n = 1, 2, 3\\), elles-mêmes découpées en ' +
    '<strong>sous-couches</strong> : une sous-couche <em>s</em> contient 2 électrons au plus, une sous-couche <em>p</em> 6 au plus. ' +
    'Une sous-couche qui contient son maximum d\'électrons est <strong>saturée</strong>.</li>' +
    '<li><strong>La règle de remplissage</strong> (pour \\(Z \\leqslant 18\\)) : les électrons occupent 1s, puis 2s, 2p, 3s et 3p, ' +
    'dans cet ordre, en ne passant à la suivante que lorsque la sous-couche est saturée.</li>' +
    '<li><strong>La formule électronique</strong> (ou configuration électronique) donne le nombre d\'électrons de chaque ' +
    'sous-couche, en exposant : \\(1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^5\\) pour le chlore (\\(Z = 17\\)).</li>' +
    '<li><strong>Les électrons de valence</strong> sont ceux de la dernière couche occupée, la couche externe (le plus grand ' +
    '\\(n\\)). Pour le chlore, c\'est la couche \\(n = 3\\) : \\(3s^2\\,3p^5\\), soit \\(2 + 5 = 7\\) électrons de valence.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'L\'atome',
    figures: [{
      legende: 'Lithium 7 : 3 protons, 4 neutrons, 3 électrons, dont 1 de valence (orange).',
      boundingbox: [-10, 10, 10, -10],
      largeur: 42, hauteur: 42,
      dessine: function (board) {
        function boule(x, y, c, t) {
          board.create('point', [x, y], { name: '', size: t, fillColor: c, strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false });
        }
        [3.6, 7.4].forEach(function (r) { board.create('circle', [[0, 0], r], { strokeColor: '#94a3b8', strokeWidth: 1, dash: 2, fillColor: 'none', fixed: true, highlight: false }); });
        var noyau = [[0, 0, 'n'], [1.25, 0.5, 'p'], [-1.2, 0.6, 'p'], [0.1, 1.4, 'n'], [-0.6, -1.25, 'n'], [0.85, -1.1, 'p'], [-1.9, -0.6, 'n']];
        noyau.forEach(function (b) { boule(b[0], b[1], b[2] === 'p' ? '#dc2626' : '#64748b', 5); });
        boule(0, 3.6, '#2563eb', 3.5); boule(0, -3.6, '#2563eb', 3.5); boule(7.4, 0, '#ea580c', 3.5);
      }
    }],
    points: [
      'Un atome : un <b>noyau</b> (protons + neutrons = <b>nucléons</b>) entouré d\'<b>électrons</b>.',
      '<b>Numéro atomique</b> \\( Z \\) : le nombre de protons. Il identifie l\'élément.',
      '<b>Nombre de masse</b> \\( A \\) : le nombre de nucléons. Neutrons : \\( A - Z \\).',
      'L\'atome est <b>neutre</b> : autant d\'électrons que de protons, \\( Z \\).',
      'Écriture conventionnelle : \\( {}^{A}_{Z}\\text{X} \\). <b>Isotopes</b> : même \\( Z \\), \\( A \\) différents.',
      '<b>Formule électronique</b> (\\( Z \\leqslant 18 \\)) : on remplit 1s, 2s, 2p, 3s, 3p — 2 électrons au plus en <i>s</i>, 6 en <i>p</i>.',
      '<b>Électrons de valence</b> : ceux de la dernière couche (le plus grand \\( n \\)).'
    ],
    exemples: [
      '\\( {}^{23}_{11}\\text{Na} \\) : 11 protons, \\( 23 - 11 = 12 \\) neutrons, 11 électrons.',
      '\\( {}^{12}_{6}\\text{C} \\) et \\( {}^{14}_{6}\\text{C} \\) : 6 protons tous les deux, mais 6 et 8 neutrons.',
      'Cl (\\( Z = 17 \\)) : \\( 1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^5 \\) → \\( 2 + 5 = 7 \\) électrons de valence.',
      '\\( m_{\\text{atome}} \\approx A \\times 1{,}67 \\times 10^{-27} \\) kg ; charge du noyau \\( Q = Z \\times e \\).'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    // symbole, nom, nombre de masse de l'isotope le plus abondant (ou le plus stable), dans l'ordre des Z
    var DONNEES =
      'H Hydrogène 1|He Hélium 4|Li Lithium 7|Be Béryllium 9|B Bore 11|C Carbone 12|N Azote 14|O Oxygène 16|F Fluor 19|Ne Néon 20|' +
      'Na Sodium 23|Mg Magnésium 24|Al Aluminium 27|Si Silicium 28|P Phosphore 31|S Soufre 32|Cl Chlore 35|Ar Argon 40|' +
      'K Potassium 39|Ca Calcium 40|Sc Scandium 45|Ti Titane 48|V Vanadium 51|Cr Chrome 52|Mn Manganèse 55|Fe Fer 56|Co Cobalt 59|' +
      'Ni Nickel 58|Cu Cuivre 63|Zn Zinc 64|Ga Gallium 69|Ge Germanium 74|As Arsenic 75|Se Sélénium 80|Br Brome 79|Kr Krypton 84|' +
      'Rb Rubidium 85|Sr Strontium 88|Y Yttrium 89|Zr Zirconium 90|Nb Niobium 93|Mo Molybdène 98|Tc Technétium 98|Ru Ruthénium 102|' +
      'Rh Rhodium 103|Pd Palladium 106|Ag Argent 107|Cd Cadmium 114|In Indium 115|Sn Étain 120|Sb Antimoine 121|Te Tellure 130|' +
      'I Iode 127|Xe Xénon 132|Cs Césium 133|Ba Baryum 138|La Lanthane 139|Ce Cérium 140|Pr Praséodyme 141|Nd Néodyme 142|' +
      'Pm Prométhium 145|Sm Samarium 152|Eu Europium 153|Gd Gadolinium 158|Tb Terbium 159|Dy Dysprosium 164|Ho Holmium 165|' +
      'Er Erbium 166|Tm Thulium 169|Yb Ytterbium 174|Lu Lutécium 175|Hf Hafnium 180|Ta Tantale 181|W Tungstène 184|Re Rhénium 187|' +
      'Os Osmium 192|Ir Iridium 193|Pt Platine 195|Au Or 197|Hg Mercure 202|Tl Thallium 205|Pb Plomb 208|Bi Bismuth 209|' +
      'Po Polonium 209|At Astate 210|Rn Radon 222|Fr Francium 223|Ra Radium 226|Ac Actinium 227|Th Thorium 232|Pa Protactinium 231|' +
      'U Uranium 238|Np Neptunium 237|Pu Plutonium 244|Am Américium 243|Cm Curium 247|Bk Berkélium 247|Cf Californium 251|' +
      'Es Einsteinium 252|Fm Fermium 257|Md Mendélévium 258|No Nobélium 259|Lr Lawrencium 266|Rf Rutherfordium 267|Db Dubnium 268|' +
      'Sg Seaborgium 269|Bh Bohrium 270|Hs Hassium 269|Mt Meitnérium 278|Ds Darmstadtium 281|Rg Roentgenium 282|Cn Copernicium 285|' +
      'Nh Nihonium 286|Fl Flérovium 289|Mc Moscovium 290|Lv Livermorium 293|Ts Tennesse 294|Og Oganesson 294';
    // quelques isotopes à comparer (le premier n'est pas forcément le plus abondant)
    var ISOTOPES = { 1: [1, 2, 3], 2: [3, 4], 3: [6, 7], 5: [10, 11], 6: [12, 13, 14], 7: [14, 15], 8: [16, 17, 18], 10: [20, 21, 22],
                     12: [24, 25, 26], 14: [28, 29, 30], 16: [32, 33, 34], 17: [35, 37], 18: [36, 38, 40], 19: [39, 40, 41],
                     20: [40, 42, 44], 26: [54, 56, 57], 29: [63, 65], 35: [79, 81], 47: [107, 109], 92: [235, 238] };
    var FAMILLES = {
      alcalin: ['métal alcalin', '#fecaca'], alcalinoTerreux: ['métal alcalino-terreux', '#fed7aa'], transition: ['métal de transition', '#fde68a'],
      pauvre: ['métal pauvre', '#d9f99d'], metalloide: ['métalloïde', '#a7f3d0'], nonMetal: ['non-métal', '#bae6fd'],
      halogene: ['halogène', '#c7d2fe'], noble: ['gaz noble', '#e9d5ff'], lanthanide: ['lanthanide', '#fbcfe8'], actinide: ['actinide', '#f5d0fe']
    };
    function dans(Z, liste) { return liste.indexOf(Z) >= 0; }
    function familleDe(Z) {
      if (dans(Z, [3, 11, 19, 37, 55, 87])) return 'alcalin';
      if (dans(Z, [4, 12, 20, 38, 56, 88])) return 'alcalinoTerreux';
      if (dans(Z, [9, 17, 35, 53, 85, 117])) return 'halogene';
      if (dans(Z, [2, 10, 18, 36, 54, 86, 118])) return 'noble';
      if (dans(Z, [1, 6, 7, 8, 15, 16, 34])) return 'nonMetal';
      if (dans(Z, [5, 14, 32, 33, 51, 52])) return 'metalloide';
      if (Z >= 57 && Z <= 71) return 'lanthanide';
      if (Z >= 89 && Z <= 103) return 'actinide';
      if (dans(Z, [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116])) return 'pauvre';
      return 'transition';
    }
    // la place dans le tableau : période, colonne (aucune pour les lanthanides et les actinides), et la case de la grille
    var DEBUTS = [1, 3, 11, 19, 37, 55, 87, 119];
    function place(Z) {
      var p = 1; while (Z >= DEBUTS[p]) p++;
      var k = Z - DEBUTS[p - 1], col;
      if (p === 1) col = k === 0 ? 1 : 18;
      else if (p <= 3) col = k < 2 ? k + 1 : k + 11;
      else if (p <= 5) col = k + 1;
      else if (k < 2) col = k + 1;
      else if (k <= 16) return { periode: p, colonne: null, ligne: p + 3, case: k + 2 };
      else col = k - 13;
      return { periode: p, colonne: col, ligne: p, case: col };
    }
    // les couches électroniques : règle de Klechkowski, puis les exceptions
    var ORDRE = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
    var CAPACITE = { s: 2, p: 6, d: 10, f: 14 };
    var EXCEPTIONS = {
      24: { '3d': 5, '4s': 1 }, 29: { '3d': 10, '4s': 1 }, 41: { '4d': 4, '5s': 1 }, 42: { '4d': 5, '5s': 1 }, 44: { '4d': 7, '5s': 1 },
      45: { '4d': 8, '5s': 1 }, 46: { '4d': 10, '5s': 0 }, 47: { '4d': 10, '5s': 1 }, 57: { '4f': 0, '5d': 1 }, 58: { '4f': 1, '5d': 1 },
      64: { '4f': 7, '5d': 1 }, 78: { '5d': 9, '6s': 1 }, 79: { '5d': 10, '6s': 1 }, 89: { '5f': 0, '6d': 1 }, 90: { '5f': 0, '6d': 2 },
      91: { '5f': 2, '6d': 1 }, 92: { '5f': 3, '6d': 1 }, 93: { '5f': 4, '6d': 1 }, 96: { '5f': 7, '6d': 1 }, 103: { '6d': 0, '7p': 1 }
    };
    var EXPOSANTS = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
    function exposant(n) { return String(n).split('').map(function (c) { return EXPOSANTS[c]; }).join(''); }
    function sousCouches(Z) {
      var occ = {}, reste = Z;
      ORDRE.forEach(function (sc) { var c = Math.min(reste, CAPACITE[sc.charAt(1)]); occ[sc] = c; reste -= c; });
      var ex = EXCEPTIONS[Z];
      if (ex) for (var k in ex) occ[k] = ex[k];
      return occ;
    }
    function couchesDe(Z) {
      var occ = sousCouches(Z), c = [0, 0, 0, 0, 0, 0, 0];
      ORDRE.forEach(function (sc) { c[+sc.charAt(0) - 1] += occ[sc]; });
      while (c.length && !c[c.length - 1]) c.pop();
      return c;
    }
    function configuration(Z) {
      var occ = sousCouches(Z);
      return ORDRE.filter(function (sc) { return occ[sc] > 0; }).map(function (sc) { return sc + exposant(occ[sc]); }).join(' ');
    }
    // au programme (Z ≤ 18) : la couche externe, ses électrons (de valence), les sous-couches saturées ou non
    function auProgramme(Z) { return Z <= 18; }
    function valence(Z) { var c = couchesDe(Z); return { n: c.length, nb: c[c.length - 1] }; }
    function occupees(Z) {
      var occ = sousCouches(Z);
      return ORDRE.filter(function (sc) { return occ[sc] > 0; }).map(function (sc) {
        return { nom: sc, nb: occ[sc], max: CAPACITE[sc.charAt(1)], n: +sc.charAt(0) };
      });
    }
    var ELEMENTS = DONNEES.split('|').map(function (d, i) {
      var t = d.split(' '), Z = i + 1, pl = place(Z);
      return { Z: Z, sym: t[0], nom: t[1], A: +t[2], place: pl, famille: familleDe(Z), couches: couchesDe(Z),
               isotopes: ISOTOPES[Z] || [+t[2]] };
    });
    function radioactif(e) { return e.Z >= 84 || e.Z === 43 || e.Z === 61; }

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_P = '#dc2626', C_N = '#64748b', C_E = '#2563eb', C_V = '#ea580c', C_A = '#7c3aed', C_INK = '#1e293b', C_GRIS = '#64748b';
    function pluriel(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
    function virgule(s) { return String(s).replace('.', ','); }
    // l'écriture scientifique à trois chiffres significatifs : « 2,00 × 10⁻²⁶ »
    function sci(v) {
      var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
      if (Number(m.toFixed(2)) >= 10) { m /= 10; e++; }
      return virgule(m.toFixed(2)) + ' × 10' + exposant(e);
    }
    // la formule électronique de la figure : la couche de valence en orange, une sous-couche non saturée soulignée de pointillés
    function formule(Z) {
      var v = valence(Z);
      return occupees(Z).map(function (sc) {
        return '<span class="atome-sc' + (sc.n === v.n ? ' atome-sc-valence' : '') + (sc.nb < sc.max ? ' atome-sc-ouverte' : '') + '" style="color:' + (sc.n === v.n ? C_V : C_E) +
               (sc.nb < sc.max ? ';border-bottom:2px dotted ' + (sc.n === v.n ? C_V : C_E) : '') + '">' + sc.nom + exposant(sc.nb) + '</span>';
      }).join(' ');
    }
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    // « d'oxygène », « de carbone », « d'hydrogène » (mais « de hafnium » : h aspiré)
    function de(nom) {
      var n = nom.toLowerCase();
      return (/^[aeiouyéèê]/.test(n) || /^(hydrogène|hélium|holmium)$/.test(n) ? 'd\'' : 'de ') + n;
    }
    // l'écriture conventionnelle : A en haut, Z en bas, à gauche du symbole
    function ecriture(e, A) {
      return '<span style="display:inline-flex;align-items:center;line-height:1">' +
             '<span style="display:inline-flex;flex-direction:column;align-items:flex-end;font-size:.42em;line-height:1.2;margin-right:.1em">' +
             '<span class="atome-A" style="color:' + C_A + '">' + A + '</span><span class="atome-Z" style="color:' + C_P + '">' + e.Z + '</span></span>' +
             '<span>' + e.sym + '</span></span>';
    }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var SEQ = ['repos', 'protons', 'neutrons', 'electrons', 'ecriture'];
    var DUREE = { protons: 900, neutrons: 900, electrons: 1000, ecriture: 500 };
    var el = ELEMENTS[5], A = el.A;                       // le carbone 12 pour commencer
    var construction = false, phase = 'repos', frac = 0;  // hors construction, tout est affiché
    // l'avancement d'une phase : 0 (pas commencée) à 1 (terminée)
    function avance(ph) {
      if (!construction) return 1;
      var i = SEQ.indexOf(ph), r = SEQ.indexOf(phase);
      return r > i ? 1 : r === i ? frac : 0;
    }
    function depuis(ph) { return !construction || SEQ.indexOf(phase) >= SEQ.indexOf(ph); }
    function fini(ph) { return avance(ph) >= 1; }

    /* ==================================================================== */
    /* La géométrie de l'atome                                               */
    /* ==================================================================== */
    var CX = 178, CY = 236, R_EXT = 166;
    var MAX_P = 118, MAX_N = 180, MAX_E = 118, MAX_COUCHES = 7;
    var posP = [], posN = [], posE = [], rayons = [], tailleNucleon = 8, tailleElectron = 5, rayonNoyau = 0;
    function disposer() {
      var Z = el.Z, k;
      // le noyau : A places en spirale serrée, du centre vers le bord
      var pas = Math.min(13, 50 / Math.sqrt(A));
      var places = [];
      for (k = 0; k < A; k++) {
        var r = A === 1 ? 0 : pas * Math.sqrt(k + 0.5), a = k * 2.399963229728653;
        places.push([CX + r * Math.cos(a), CY + r * Math.sin(a)]);
      }
      tailleNucleon = Math.max(2.2, pas * 0.88);
      rayonNoyau = (A === 1 ? 0 : pas * Math.sqrt(A)) + tailleNucleon;
      // les Z places des protons : tirées au hasard parmi les A, mais toujours les mêmes pour un même atome
      var graine = Z * 1000 + A, ordre = places.map(function (_, i) { return i; });
      function alea() { graine = (graine * 16807) % 2147483647; return graine / 2147483647; }
      for (k = ordre.length - 1; k > 0; k--) { var h = Math.floor(alea() * (k + 1)), tmp = ordre[k]; ordre[k] = ordre[h]; ordre[h] = tmp; }
      var estProton = {};
      for (k = 0; k < Z; k++) estProton[ordre[k]] = true;
      posP = []; posN = [];
      places.forEach(function (pl, i) { (estProton[i] ? posP : posN).push(pl); });
      // les couches : des cercles de plus en plus grands, les électrons répartis dessus
      var c = el.couches, premier = Math.max(rayonNoyau + 22, 60);
      var ecart = c.length > 1 ? Math.min(46, (R_EXT - premier) / (c.length - 1)) : 0;
      tailleElectron = c.length > 1 && ecart < 20 ? 3.2 : c.length > 1 && ecart < 30 ? 4.5 : 6;
      rayons = c.map(function (_, i) { return premier + i * ecart; });
      posE = [];
      c.forEach(function (nb, i) {
        for (var j = 0; j < nb; j++) {
          var t = Math.PI / 2 + i * 0.5 + 2 * Math.PI * j / nb;
          posE.push([CX + rayons[i] * Math.cos(t), CY + rayons[i] * Math.sin(t)]);
        }
      });
    }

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
                cssStyle: 'font-weight:400;white-space:nowrap', fixed: true, highlight: false, layer: 9, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('text', [x, y, contenu], o);
    }
    function boule(pos, i, couleur, role) {
      var p = board.create('point', [function () { return pos()[i] ? pos()[i][0] : CX; }, function () { return pos()[i] ? pos()[i][1] : CY; }],
        { name: '', size: 6, fillColor: couleur, strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false,
          highlight: false, transitionDuration: 0, layer: role === 'electron' ? 7 : 6, visible: false });
      p.mvRole = role;
      return p;
    }
    function reserve(n, pos, couleur, role) { var t = []; for (var i = 0; i < n; i++) t.push(boule(pos, i, couleur, role)); return t; }

    // les couches, puis les particules
    var COUCHES = [];
    for (var ic = 0; ic < MAX_COUCHES; ic++) {
      (function (i) {
        var c = board.create('circle', [[CX, CY], function () { return rayons[i] || 1; }],
          { strokeColor: '#94a3b8', strokeWidth: 1, dash: 2, fillColor: 'none', fixed: true, highlight: false, layer: 3, visible: false });
        c.mvRole = 'couche';
        COUCHES.push(c);
      })(ic);
    }
    // les neutrons et les protons sont créés en alternance : aucun des deux ne recouvre toujours l'autre
    var PROTONS = [], NEUTRONS = [];
    for (var ib = 0; ib < MAX_N; ib++) {
      NEUTRONS.push(boule(function () { return posN; }, ib, C_N, 'neutron'));
      if (ib < MAX_P) PROTONS.push(boule(function () { return posP; }, ib, C_P, 'proton'));
    }
    var ELECTRONS = reserve(MAX_E, function () { return posE; }, C_E, 'electron');

    // la légende des boules, sous l'atome
    [[22, C_P, 'proton (+)'], [104, C_N, 'neutron'], [170, C_E, 'électron (−)']].forEach(function (l) {
      board.create('point', [l[0], 44], { name: '', size: 5, fillColor: l[1], strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false });
      texte(l[0] + 10, 44, l[2], C_GRIS, 12, { anchorX: 'left', visible: true });
    });
    var legValence = board.create('point', [264, 44], { name: '', size: 5, fillColor: C_V, strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false, visible: false });
    var labLegValence = texte(274, 44, 'de valence', C_V, 12, { anchorX: 'left', cssStyle: 'font-weight:700;white-space:nowrap' });
    labLegValence.mvRole = 'legende-valence';
    texte(12, 18, 'Pas à l\'échelle : le noyau est 100 000 fois plus petit que l\'atome.', '#94a3b8', 11, { anchorX: 'left', visible: true });

    // la phrase au-dessus de l'atome
    function commentaire() {
      var Z = el.Z, N = A - Z;
      if (!construction || depuis('ecriture')) return 'Noyau : ' + pluriel(A, 'nucléon') + '  ·  autour : ' + pluriel(Z, 'électron');
      if (depuis('electrons')) return pluriel(Z, 'électron') + ' (−) autour du noyau : l\'atome est neutre.';
      if (depuis('neutrons')) return N === 0 ? 'Aucun neutron ici : A = Z = 1 nucléon.' : 'Avec ' + pluriel(N, 'neutron') + ' : A = ' + Z + ' + ' + N + ' = ' + pluriel(A, 'nucléon') + '.';
      if (depuis('protons')) return 'Le noyau contient Z = ' + pluriel(Z, 'proton') + ' (+).';
      return 'On construit l\'atome : d\'abord son noyau.';
    }
    var labCommentaire = texte(12, 462, commentaire, C_INK, 13, { anchorX: 'left', cssStyle: 'font-weight:700;white-space:nowrap', visible: true });
    labCommentaire.mvRole = 'commentaire';

    // --- La fiche d'identité, à droite ----------------------------------------
    var FX = 498, GX = 372;
    board.create('curve', [[358, 632, 632, 358, 358], [476, 476, 78, 78, 476]],
      { strokeColor: '#e2e8f0', strokeWidth: 1.5, fillColor: '#f8fafc', fillOpacity: 1, fixed: true, highlight: false, layer: 1 });
    var labNom = texte(FX, 452, function () { return el.nom; }, C_INK, 22, { cssStyle: 'font-weight:800;white-space:nowrap', visible: true });
    labNom.mvRole = 'nom';
    var labPlace = texte(FX, 428, function () {
      var pl = el.place;
      return 'période ' + pl.periode + (pl.colonne ? '  ·  colonne ' + pl.colonne : '') + '  ·  ' + FAMILLES[el.famille][0];
    }, C_GRIS, 11.5, { visible: true });
    labPlace.mvRole = 'place';
    var labEcriture = texte(428, 372, function () { return ecriture(el, A); }, C_INK, 58, { cssStyle: 'font-weight:800;white-space:nowrap' });
    labEcriture.mvRole = 'ecriture';
    var labNoteA = texte(498, 388, '◂ nombre de masse', C_A, 11.5, { anchorX: 'left', cssStyle: 'font-weight:700;white-space:nowrap' });
    var labNoteZ = texte(498, 357, '◂ numéro atomique', C_P, 11.5, { anchorX: 'left', cssStyle: 'font-weight:700;white-space:nowrap' });
    function pastille(y, couleur) {
      return board.create('point', [GX + 8, y], { name: '', size: 6, fillColor: couleur, strokeColor: '#fff', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false, visible: false });
    }
    function ligne(y, contenu, role, opts) {
      var o = { anchorX: 'left', fontSize: 14 };
      for (var k in (opts || {})) o[k] = opts[k];
      var t = texte(GX + 24, y, contenu, o.color || C_INK, o.fontSize, o);
      t.mvRole = role;
      return t;
    }
    var pastP = pastille(312, C_P), pastN = pastille(288, C_N), pastE = pastille(208, C_E);
    var ligneP = ligne(312, function () { return b(pluriel(el.Z, 'proton')) + '  ·  ' + col(C_P, b('Z = ' + el.Z)); }, 'ligne-p');
    var ligneN = ligne(288, function () { var N = A - el.Z; return b(pluriel(N, 'neutron')) + '  ·  A − Z = ' + A + ' − ' + el.Z; }, 'ligne-n');
    var ligneA = ligne(265, function () { return col(C_A, b('A = ' + A)) + '  ·  ' + pluriel(A, 'nucléon'); }, 'ligne-a', { fontSize: 13 });
    var ligneQ = ligne(243, function () { return 'charge Q = Z × e = ' + b(sci(el.Z * 1.6e-19) + ' C'); }, 'ligne-q', { fontSize: 12.5 });
    var ligneE = ligne(208, function () { return b(pluriel(el.Z, 'électron')) + '  ·  autour du noyau'; }, 'ligne-e');
    var ligneNeutre = texte(FX, 182, function () { return 'atome neutre : ' + pluriel(el.Z, 'électron') + ' pour ' + pluriel(el.Z, 'proton'); }, C_GRIS, 11.5);
    ligneNeutre.mvRole = 'neutre';
    var labCouches = texte(FX, 144, function () { return 'Couches : ' + b(el.couches.join(el.couches.length > 5 ? '\u202f·\u202f' : ' · ')); }, C_INK, 12.5);
    labCouches.mvRole = 'couches';
    var labConfig = texte(FX, 120, function () { return auProgramme(el.Z) ? formule(el.Z) : ''; }, C_E, 15, { cssStyle: 'font-weight:800;white-space:nowrap' });
    labConfig.mvRole = 'config';
    var labValence = texte(FX, 95, function () {
      var v = valence(el.Z);
      return auProgramme(el.Z) ? b(pluriel(v.nb, 'électron') + ' de valence') + '  ·  couche n = ' + v.n : '';
    }, C_V, 12.5);
    labValence.mvRole = 'valence';
    var sepNoyau = board.create('segment', [[GX, 228], [620, 228]], { strokeColor: '#e2e8f0', strokeWidth: 1.5, fixed: true, highlight: false, layer: 2 });
    var sepCortege = board.create('segment', [[GX, 162], [620, 162]], { strokeColor: '#e2e8f0', strokeWidth: 1.5, fixed: true, highlight: false, layer: 2 });
    var sepHaut = board.create('segment', [[GX, 330], [620, 330]], { strokeColor: '#e2e8f0', strokeWidth: 1.5, fixed: true, highlight: false, layer: 2 });

    function refresh() {
      var Z = el.Z, N = A - Z;
      var nP = Math.ceil(avance('protons') * Z), nN = Math.ceil(avance('neutrons') * N), nE = Math.ceil(avance('electrons') * Z);
      PROTONS.forEach(function (p, i) { show(p, i < nP); if (i < nP) attr(p, 'size', tailleNucleon); });
      NEUTRONS.forEach(function (p, i) { show(p, i < nN); if (i < nN) attr(p, 'size', tailleNucleon); });
      // les électrons sont rangés couche après couche : ceux de valence sont les derniers
      var prog = auProgramme(Z), val = valence(Z), premierValence = Z - val.nb;
      ELECTRONS.forEach(function (p, i) {
        show(p, i < nE);
        if (i < nE) { attr(p, 'size', tailleElectron); attr(p, 'fillColor', prog && i >= premierValence ? C_V : C_E); }
      });
      COUCHES.forEach(function (c, i) {
        var externe = prog && i === val.n - 1;
        show(c, i < el.couches.length && depuis('electrons'));
        attr(c, 'strokeColor', externe ? C_V : '#94a3b8'); attr(c, 'strokeWidth', externe ? 1.5 : 1);
      });
      // la fiche d'identité se remplit au même rythme
      show(pastP, depuis('protons')); show(ligneP, depuis('protons'));
      show(pastN, depuis('neutrons')); show(ligneN, depuis('neutrons')); show(ligneA, depuis('neutrons')); show(ligneQ, depuis('protons'));
      show(pastE, depuis('electrons')); show(ligneE, depuis('electrons')); show(ligneNeutre, depuis('electrons'));
      show(labCouches, depuis('electrons')); show(labConfig, depuis('electrons') && prog);
      show(labValence, depuis('electrons') && prog); show(legValence, depuis('electrons') && prog); show(labLegValence, depuis('electrons') && prog);
      show(labEcriture, depuis('ecriture')); show(labNoteA, depuis('ecriture')); show(labNoteZ, depuis('ecriture'));
      ecrirePanneau();
      board.update();
    }

    /* ==================================================================== */
    /* Le panneau : la fiche d'identité détaillée                            */
    /* ==================================================================== */
    var panel = document.createElement('div');
    panel.className = 'props-panel atome-fiche';
    // « Sous-couches saturées : 1s, 2s — 2p ne l'est pas (4 électrons sur 6). »
    function saturation(Z) {
      var sc = occupees(Z), pleines = sc.filter(function (x) { return x.nb === x.max; }), ouverte = sc.filter(function (x) { return x.nb < x.max; })[0];
      var t = pleines.length ? 'Sous-couche' + (pleines.length > 1 ? 's' : '') + ' saturée' + (pleines.length > 1 ? 's' : '') + ' : ' + b(pleines.map(function (x) { return x.nom; }).join(', ')) : '';
      if (!ouverte) return t + ' — toutes les sous-couches occupées sont saturées.';
      var reste = b(ouverte.nom) + ' ' + (pleines.length ? 'ne l\'est pas' : 'n\'est pas saturée') + ' (' + pluriel(ouverte.nb, 'électron') + ' sur ' + ouverte.max + ').';
      return pleines.length ? t + ' — ' + reste : 'La sous-couche ' + reste;
    }
    function ecrirePanneau() {
      var Z = el.Z, N = A - Z, pl = el.place, parDefaut = A === el.A;
      var iso = parDefaut ? (radioactif(el) ? 'élément radioactif : c\'est son isotope le plus stable' : el.isotopes.length > 1 || Z > 1 ? 'c\'est l\'isotope le plus abondant' : '')
                          : 'un autre isotope : même Z, donc même élément, mais ' + pluriel(N, 'neutron');
      var h = '<div class="props-label">Fiche d\'identité · ' + el.nom.toLowerCase() + ' ' + A + '</div>' +
        '<ul class="props-list">' +
        '<li>' + b('Symbole : ' + el.sym) + ' — écriture conventionnelle ' + b('<sup style="color:' + C_A + '">' + A + '</sup><sub style="color:' + C_P + ';margin-left:-.1em">' + Z + '</sub>' + el.sym) + '.</li>' +
        '<li>' + col(C_P, b('Numéro atomique Z = ' + Z)) + ' : le noyau contient ' + b(pluriel(Z, 'proton')) + '. C\'est ce nombre qui fait que l\'atome est un atome ' + de(el.nom) + '.</li>' +
        '<li>' + col(C_A, b('Nombre de masse A = ' + A)) + ' : le noyau contient ' + b(pluriel(A, 'nucléon')) + ', dont A − Z = ' + A + ' − ' + Z + ' = ' + b(pluriel(N, 'neutron')) + '.' + (iso ? ' <em>(' + iso + ')</em>' : '') + '</li>' +
        '<li>Charge du noyau : Q = Z × e = ' + Z + ' × 1,60 × 10⁻¹⁹ = ' + b(sci(Z * 1.6e-19) + ' C') + ' (chaque proton porte la charge élémentaire e).</li>' +
        '<li>' + col(C_E, b(pluriel(Z, 'électron'))) + ' autour du noyau : autant que de protons, l\'atome est ' + b('électriquement neutre') + '.</li>' +
        '<li>Couches électroniques : ' + b(el.couches.join(' · ')) + (auProgramme(Z) ? ' — formule électronique ' + b(configuration(Z)) + '.' : '.') + '</li>' +
        (auProgramme(Z) ? '<li class="atome-saturation">' + saturation(Z) + '</li>' +
                          '<li class="atome-valence">' + col(C_V, b(pluriel(valence(Z).nb, 'électron') + ' de valence')) + ' : ceux de la dernière couche occupée, la couche n = ' + valence(Z).n +
                          ' (' + occupees(Z).filter(function (sc) { return sc.n === valence(Z).n; }).map(function (sc) { return sc.nom + exposant(sc.nb); }).join(' ') + ').</li>' : '') +
        '<li>Dans le tableau : ' + b('période ' + pl.periode) + (pl.colonne ? ', ' + b('colonne ' + pl.colonne) : '') + ' — ' + FAMILLES[el.famille][0] + '.</li>' +
        '<li>Masse : m ≈ A × m(nucléon) = ' + A + ' × 1,67 × 10⁻²⁷ = ' + b(sci(A * 1.67e-27) + ' kg') + '.</li>' +
        '</ul>';
      panel.innerHTML = h;
    }

    /* ==================================================================== */
    /* Le tableau périodique                                                 */
    /* ==================================================================== */
    var tableau = document.createElement('div');
    tableau.className = 'atome-tableau';
    var cases = {};
    ELEMENTS.forEach(function (e) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'atome-case';
      bt.innerHTML = '<span class="atome-case-z">' + e.Z + '</span><span class="atome-case-sym">' + e.sym + '</span>';
      bt.title = e.nom + ' — Z = ' + e.Z;
      bt.dataset.z = String(e.Z);
      bt.style.gridRow = String(e.place.ligne); bt.style.gridColumn = String(e.place.case);
      bt.style.background = FAMILLES[e.famille][1];
      bt.onclick = function () { choisir(e, e.A); };
      tableau.appendChild(bt); cases[e.Z] = bt;
    });
    // les renvois vers les deux lignes du bas, et l'intervalle qui les sépare du tableau
    [[6, '57–71', 'lanthanide'], [7, '89–103', 'actinide']].forEach(function (r) {
      var s = document.createElement('span');
      s.className = 'atome-renvoi'; s.textContent = r[1];
      s.style.gridRow = String(r[0]); s.style.gridColumn = '3'; s.style.background = FAMILLES[r[2]][1];
      tableau.appendChild(s);
    });
    var vide = document.createElement('span');
    vide.className = 'atome-intervalle'; vide.style.gridRow = '8'; vide.style.gridColumn = '1 / 19';
    tableau.appendChild(vide);

    var legende = document.createElement('div');
    legende.className = 'atome-legende';
    Object.keys(FAMILLES).forEach(function (k) {
      var s = document.createElement('span');
      s.innerHTML = '<i style="background:' + FAMILLES[k][1] + '"></i>' + FAMILLES[k][0];
      legende.appendChild(s);
    });

    // les isotopes de l'élément choisi
    var rangeeIso = document.createElement('div');
    rangeeIso.className = 'ineq-presets atome-isotopes';
    function ecrireIsotopes() {
      rangeeIso.innerHTML = '';
      rangeeIso.style.display = el.isotopes.length > 1 ? '' : 'none';
      var s = document.createElement('span');
      s.textContent = 'Isotopes ' + (/^d'/.test(de(el.nom)) ? 'de l\'' + el.nom.toLowerCase() : 'du ' + el.nom.toLowerCase()) + ' :';
      s.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem';
      rangeeIso.appendChild(s);
      el.isotopes.forEach(function (a) {
        var bt = document.createElement('button');
        bt.type = 'button'; bt.className = 'ineq-preset atome-isotope' + (a === A ? ' active' : '');
        bt.textContent = exposant(a) + el.sym + ' · ' + pluriel(a - el.Z, 'neutron');
        bt.dataset.a = String(a);
        bt.onclick = function () { choisir(el, a); };
        rangeeIso.appendChild(bt);
      });
    }

    /* ==================================================================== */
    /* Les choix et la construction pas à pas                                */
    /* ==================================================================== */
    var anim = null;
    function marquer() {
      ELEMENTS.forEach(function (e) { cases[e.Z].className = 'atome-case' + (e === el ? ' active' : ''); });
      ecrireIsotopes();
    }
    function choisir(e, a) {
      if (anim) anim.cancel();
      el = e; A = a; construction = false; phase = 'repos'; frac = 0;
      disposer(); marquer(); refresh();
    }
    function pose(ph, p) { construction = true; phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function construire() {
      anim.cancel();
      var steps = SEQ.slice(1).map(function (ph) {
        return { dur: DUREE[ph], step: function (p) { pose(ph, p); refresh(); }, after: function () { pose(ph, 1); refresh(); } };
      });
      raz();
      anim.runSteps(steps, raz);
    }
    function toutAfficher() { choisir(el, A); }

    mv.extras.appendChild(tableau);
    mv.extras.appendChild(legende);
    mv.extras.appendChild(rangeeIso);
    mv.addControls([
      { type: 'button', id: 'construire', label: '▶ Construire l\'atome', onClick: construire },
      { type: 'button', id: 'complet', label: 'Tout afficher', onClick: toutAfficher }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    choisir(el, A);
  }
});
