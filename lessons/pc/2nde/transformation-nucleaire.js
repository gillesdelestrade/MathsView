/*
 * La transformation nucléaire (2nde, physique-chimie — fiche A12 du livre
 * de la classe).
 *
 * Trois volets :
 *
 *  1. NOYAUX STABLES, NOYAUX RADIOACTIFS. Les trois isotopes de l'hydrogène ;
 *     le tritium, instable, se désintègre spontanément.
 *
 *  2. ÉCRIRE UNE ÉQUATION NUCLÉAIRE. Les lois de Soddy : le nombre de masse A
 *     et le nombre de charge Z se conservent. On s'en sert pour trouver le
 *     noyau ou la particule qui manque.
 *
 *  3. PHYSIQUE, CHIMIQUE OU NUCLÉAIRE ? On regarde ce qui se conserve : les
 *     espèces, les éléments, ou ni les unes ni les autres.
 *
 * Rien n'est écrit en table dans les volets 2 et 3 :
 *   - le noyau manquant d'une équation est CALCULÉ par les lois de Soddy
 *     (son A, son Z), puis nommé d'après son Z ; le type de la réaction
 *     (désintégration, fusion, fission) est déduit de ses réactifs ;
 *   - le classement d'une transformation est déduit de la comparaison des
 *     espèces puis des éléments, de part et d'autre de la flèche.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle
 * d'un ÉTAT (le volet, l'équation, la phase, son avancement) que refresh()
 * traduit en attributs AVANT board.update().
 */
MathsView.register({
  id: 'transformation-nucleaire',
  title: 'La transformation nucléaire',
  level: '2nde',
  matiere: 'pc',
  category: 'chimie',
  subcategory: 'Transformations de la matière',
  exercices: ['pc-transformation-nucleaire'],
  theme: 'Isotope stable, isotope radioactif, radioactivité, désintégration, transformation nucléaire spontanée ou provoquée, fusion, fission, lois de Soddy, nombre de masse, nombre de charge, équation nucléaire, transformation physique, chimique, nucléaire',
  description:
    'Certains noyaux sont <strong>instables</strong> : ils se désintègrent spontanément, ils sont <strong>radioactifs</strong>. D\'autres transformations nucléaires sont provoquées : la <strong>fusion</strong> et la <strong>fission</strong>. ' +
    'Dans tous les cas, les noyaux changent : les éléments chimiques ne sont pas conservés.' +
    '<br>Trois volets : <strong>noyaux stables ou radioactifs</strong>, <strong>écrire une équation nucléaire</strong> avec les lois de Soddy, et reconnaître une transformation <strong>physique, chimique ou nucléaire</strong>.' +
    '<br>Choisis un volet, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Stabilité des isotopes.</strong> Certains isotopes sont stables ; d\'autres sont instables et se décomposent spontanément : ils sont dits <strong>radioactifs</strong>. ' +
    'L\'hydrogène a trois isotopes : deux sont stables, le troisième, le tritium, est radioactif.</li>' +
    '<li><strong>Désintégration radioactive</strong> : transformation spontanée d\'un noyau instable, qui donne un nouveau noyau et une particule. Ce phénomène est la radioactivité.</li>' +
    '<li>Par 14 désintégrations successives, l\'uranium 238, instable, aboutit au plomb 206, stable.</li>' +
    '<li><strong>Réaction nucléaire provoquée</strong> : un noyau cible est frappé par un projectile et donne de nouveaux noyaux. La <strong>fusion</strong> (deux noyaux légers s\'assemblent) et la <strong>fission</strong> (un noyau lourd se casse) sont provoquées.</li>' +
    '<li><strong>Lois de Soddy.</strong> Au cours d\'une réaction nucléaire, il y a conservation du nombre de masse A (les nucléons) et du nombre de charge Z.</li>' +
    '<li><strong>Attention</strong> : au cours d\'une réaction nucléaire, les éléments chimiques ne sont pas conservés.</li>' +
    '<li><strong>Particules</strong> : proton (A = 1, Z = 1), neutron (A = 1, Z = 0), électron (A = 0, Z = −1), positron (A = 0, Z = 1). Sur les schémas, α désigne un noyau d\'hélium et β un électron.</li>' +
    '<li><strong>Conversion d\'énergie.</strong> L\'énergie nucléaire des noyaux est transformée en énergie thermique et en rayonnement. ' +
    'Dans les étoiles ont lieu des fusions : le Soleil libère environ 3,9 × 10<sup>26</sup> J par seconde. Dans les centrales nucléaires ont lieu des fissions : un réacteur libère environ 10<sup>9</sup> J par seconde.</li>' +
    '<li><strong>Identifier une transformation</strong> : on compare réactifs et produits. Physique : la nature de l\'espèce se conserve, seul son état change. ' +
    'Chimique : les espèces changent, mais les éléments et la charge électrique se conservent. Nucléaire : les éléments chimiques ne se conservent pas.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'La transformation nucléaire',
    figures: [{
      legende: 'Lois de Soddy : A et Z se conservent.',
      boundingbox: [0, 6, 10, 0],
      keepaspectratio: false,
      largeur: 62, hauteur: 34,
      dessine: function (board) {
        function t(x, y, s, c, taille, g) { board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 9, color: c || '#1e293b', cssStyle: 'font-weight:' + (g ? 800 : 400), fixed: true, highlight: false }); }
        function n(A, Z, X) { return '<span style="display:inline-block;text-align:right;line-height:1.05;vertical-align:middle;font-size:.68em;margin-right:1px"><span style="display:block">' + A + '</span><span style="display:block">' + Z + '</span></span>' + X; }
        t(5, 4.7, n(14, 6, 'C') + ' → ' + n(14, 7, 'N') + ' + ' + n(0, '−1', 'e'), '#1e293b', 13, true);
        t(5, 2.9, 'A : 14 = 14 + 0', '#7c3aed', 9.5, true);
        t(5, 1.7, 'Z : 6 = 7 + (−1)', '#dc2626', 9.5, true);
        t(5, 0.6, 'C devient N : l\'élément change', '#64748b', 8.5);
      }
    }],
    points: [
      'Un noyau <b>instable</b> se désintègre spontanément : il est <b>radioactif</b>. Il donne un nouveau noyau et une particule.',
      '<b>Fusion</b> (noyaux légers qui s\'assemblent, étoiles) et <b>fission</b> (noyau lourd qui se casse, centrales) sont des réactions <b>provoquées</b>.',
      '<b>Lois de Soddy</b> : conservation du nombre de masse A et du nombre de charge Z.',
      'Les <b>éléments chimiques ne sont pas conservés</b> ; l\'énergie nucléaire devient énergie thermique et rayonnement.',
      'Physique : même espèce. Chimique : mêmes éléments. Nucléaire : les éléments changent.'
    ],
    exemples: [
      'Fusion : \\( {}^{2}_{1}\\text{H} + {}^{3}_{1}\\text{H} \\rightarrow {}^{4}_{2}\\text{He} + {}^{1}_{0}\\text{n} \\) : 2 + 3 = 4 + 1 et 1 + 1 = 2 + 0.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    var Z_DE = { H: 1, He: 2, C: 6, N: 7, Si: 14, P: 15, Sr: 38, Xe: 54, Th: 90, U: 92 };
    var NOM = { H: 'l\'hydrogène', He: 'l\'hélium', C: 'le carbone', N: 'l\'azote', Si: 'le silicium', P: 'le phosphore', Sr: 'le strontium', Xe: 'le xénon', Th: 'le thorium', U: 'l\'uranium' };
    var PARTICULES = [{ s: 'n', A: 1, Z: 0, nom: 'un neutron' }, { s: 'e', A: 0, Z: -1, nom: 'un électron' }, { s: 'e', A: 0, Z: 1, nom: 'un positron' }];
    // un terme : [coefficient, symbole, A] ; 'n', 'e-', 'e+' pour les particules ; null à la place du terme à trouver
    function terme(t) {
      if (t === null) return null;
      var p = t[1] === 'n' ? PARTICULES[0] : t[1] === 'e-' ? PARTICULES[1] : t[1] === 'e+' ? PARTICULES[2] : null;
      return p ? { c: t[0], s: p.s, A: p.A, Z: p.Z, particule: p } : { c: t[0], s: t[1], A: t[2], Z: Z_DE[t[1]] };
    }
    var EQUATIONS = [
      { cle: 'carbone', chip: 'carbone 14', g: [[1, 'C', 14]], d: [null, [1, 'e-']] },
      { cle: 'uranium', chip: 'uranium 238', g: [[1, 'U', 238]], d: [null, [1, 'He', 4]] },
      { cle: 'phosphore', chip: 'phosphore 30', g: [[1, 'P', 30]], d: [[1, 'Si', 30], null] },
      { cle: 'fusion', chip: 'fusion', g: [[1, 'H', 2], [1, 'H', 3]], d: [[1, 'He', 4], null] },
      { cle: 'fission', chip: 'fission', g: [[1, 'n'], [1, 'U', 235]], d: [[1, 'Sr', 94], null, [2, 'n']] }
    ];
    // le terme manquant, CALCULÉ par les lois de Soddy, puis nommé d'après son Z
    EQUATIONS.forEach(function (e) {
      e.g = e.g.map(terme); e.d = e.d.map(terme);
      function somme(cote, k) { return cote.reduce(function (t, x) { return t + (x ? x.c * x[k] : 0); }, 0); }
      var A = somme(e.g, 'A') - somme(e.d, 'A'), Z = somme(e.g, 'Z') - somme(e.d, 'Z');
      var p = PARTICULES.filter(function (x) { return x.A === A && x.Z === Z; })[0], sym = p ? p.s : Object.keys(Z_DE).filter(function (k) { return Z_DE[k] === Z; })[0];
      e.x = { c: 1, s: sym, A: A, Z: Z, particule: p || null, trouve: true };
      e.complet = { g: e.g, d: e.d.map(function (t) { return t || e.x; }) };
      // le type, déduit des réactifs
      e.type = e.g.length === 1 ? 'desintegration' : e.g.some(function (t) { return t.particule; }) ? 'fission' : 'fusion';
    });
    // volet 3 : trois transformations ; une espèce = [coefficient, écriture, état] ou un terme nucléaire
    var TRANSFOS = [
      { nom: 'vaporisation de l\'eau', g: [[1, 'H2O', 'l']], d: [[1, 'H2O', 'g']] },
      { nom: 'combustion du méthane', g: [[1, 'CH4', 'g'], [2, 'O2', 'g']], d: [[1, 'CO2', 'g'], [2, 'H2O', 'l']] },
      { nom: 'fusion de l\'hydrogène', nucl: EQUATIONS[3] }
    ];
    // le classement, DÉDUIT : mêmes espèces → physique ; sinon mêmes éléments → chimique ; sinon nucléaire
    TRANSFOS.forEach(function (t) {
      function especes(c) { return c.map(function (x) { return x[1]; }).sort().join(); }
      function elements(c) { var E = {}; c.forEach(function (x) { (x[1].match(/[A-Z][a-z]?/g) || []).forEach(function (el) { E[el] = 1; }); }); return Object.keys(E).sort().join(); }
      var g = t.nucl ? t.nucl.complet.g.filter(function (x) { return !x.particule; }).map(function (x) { return [x.c, x.s]; }) : t.g;
      var d = t.nucl ? t.nucl.complet.d.filter(function (x) { return !x.particule; }).map(function (x) { return [x.c, x.s]; }) : t.d;
      t.memesEspeces = !t.nucl && especes(g) === especes(d);
      t.memesElements = elements(g) === elements(d);
      t.type = t.memesEspeces ? 'physique' : t.memesElements ? 'chimique' : 'nucleaire';
    });
    var VOLETS = [{ cle: 'stabilite', nom: '1 · Stables ou radioactifs' }, { cle: 'equation', nom: '2 · Écrire une équation nucléaire' }, { cle: 'identifier', nom: '3 · Physique, chimique ou nucléaire ?' }];
    var DUREE = { desintegration: 2000 };

    /* ==================================================================== */
    /* Les écritures                                                         */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_A = '#7c3aed', C_Z = '#dc2626', C_P = '#dc2626', C_N = '#94a3b8', C_E = '#2563eb', C_OK = '#16a34a', C_X = '#ea580c';
    var C_TYPE = { physique: '#0369a1', chimique: '#16a34a', nucleaire: '#ea580c' }, NOM_TYPE = { physique: 'Physique', chimique: 'Chimique', nucleaire: 'Nucléaire' };
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
    function signe(z) { return z < 0 ? '−' + (-z) : String(z); }
    function par(z) { return z < 0 ? '(' + signe(z) + ')' : String(z); }
    // l'écriture d'un noyau : A au-dessus de Z, à gauche du symbole
    function nuc(A, Z, X) {
      return '<span class="mv-nuc" style="display:inline-block;text-align:right;line-height:1.05;vertical-align:middle;font-size:.66em;margin-right:1px"><span style="display:block">' + A + '</span><span style="display:block">' + Z + '</span></span>' + X;
    }
    function ecritTerme(t, cache) {
      if (!t || (t.trouve && cache)) return col(C_X, nuc('A', 'Z', 'X'));
      var h = (t.c > 1 ? t.c + ' ' : '') + nuc(t.A, signe(t.Z), t.s);
      return t.trouve ? col(C_X, h) : h;
    }
    function ecritEq(e, complete) {
      function cote(c) { return c.map(function (t) { return ecritTerme(t || e.x, !complete); }).join(' + '); }
      return cote(e.g) + ' → ' + cote(e.d);
    }
    function sommeEcrite(cote, k, lettre) {
      return cote.map(function (t) { return t === null ? lettre : (t.c > 1 ? t.c + ' × ' : '') + (cote.length > 1 || t.c > 1 ? par(t[k]) : signe(t[k])); }).join(' + ');
    }
    function chimie(c) { return c.map(function (x) { return (x[0] > 1 ? x[0] + ' ' : '') + x[1].replace(/(\d+)/g, '<sub>$1</sub>') + '(' + x[2] + ')'; }).join(' + '); }
    function identite(x) {
      if (x.particule) return 'A = ' + x.A + ' et Z = ' + signe(x.Z) + ' : c\'est ' + b(x.particule.nom) + '.';
      return 'Z = ' + x.Z + ' : c\'est ' + b(NOM[x.s] + ', ' + x.s) + '.' + (x.A === 4 && x.Z === 2 ? ' Ce noyau d\'hélium est aussi appelé particule α.' : '');
    }
    function phraseType(e) {
      if (e.type === 'desintegration') return b('Désintégration spontanée') + ' : ' + NOM[e.g[0].s] + ' ' + e.g[0].A + ' est radioactif.';
      if (e.type === 'fusion') return b('Fusion') + ' (provoquée) : deux noyaux légers s\'assemblent. C\'est ce qui se passe dans les étoiles.';
      return b('Fission') + ' (provoquée) : frappé par un neutron, un noyau lourd se casse. C\'est le cas dans les centrales.';
    }

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'stabilite', phase = 'repos', frac = 0, eq = EQUATIONS[0];
    function seq() {
      if (volet === 'stabilite') return ['repos', 'isotopes', 'stables', 'radioactif', 'desintegration', 'bilan'];
      if (volet === 'equation') return ['repos', 'equation', 'masse', 'charge', 'identite', 'energie', 'bilan'];
      return ['repos', 'physique', 'chimique', 'nucleaire', 'bilan'];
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
    function pt(x, y) { return board.create('point', [x, y], { visible: false, name: '', fixed: true }); }
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' }, GAUCHE = { anchorX: 'left' };

    // --- Volet 1 : les trois isotopes de l'hydrogène ------------------------------------------
    var ISOTOPES = [
      { A: 1, nom: 'hydrogène 1', stable: true, nucleons: [['p', 0, 0]] },
      { A: 2, nom: 'deutérium', stable: true, nucleons: [['p', -8, 0], ['n', 8, 0]] },
      { A: 3, nom: 'tritium', stable: false, nucleons: [['p', 0, 8], ['n', -9, -6], ['n', 9, -6]] }
    ];
    var Y_ISO = 300, R_ORB = 50;
    ISOTOPES.forEach(function (iso, i) {
      var cx = 130 + i * 190;
      iso.cx = cx;
      iso.orbite = board.create('circle', [pt(cx, Y_ISO), R_ORB], { strokeColor: C_GR, strokeWidth: 1, dash: 2, fillOpacity: 0, fixed: true, highlight: false, layer: 3, visible: false });
      iso.electron = board.create('point', [cx + R_ORB * 0.7, Y_ISO + R_ORB * 0.714], { name: '', size: 3, fillColor: C_E, strokeColor: C_E, fixed: true, highlight: false, layer: 6, visible: false });
      iso.points = iso.nucleons.map(function (n, k) {
        var p = board.create('point', [cx + n[1], Y_ISO + n[2]], { name: '', size: 8, fillColor: n[0] === 'p' ? C_P : C_N, strokeColor: '#ffffff', strokeWidth: 1, fixed: true, highlight: false, layer: 7, visible: false });
        p.mvRole = 'nucleon'; p.mvI = i; p.mvK = k; p.mvType = n[0];
        return p;
      });
      iso.labNotation = texte(cx, Y_ISO - 78, nuc(iso.A, 1, 'H'), C_INK, 22, GRAS);
      iso.labNom = texte(cx, Y_ISO - 106, iso.nom, C_GR, 12.5, FIN);
      iso.labStatut = texte(cx, Y_ISO - 132, iso.stable ? 'stable' : 'instable : radioactif', iso.stable ? C_OK : C_X, 14, GRAS);
      iso.labNotation.mvRole = 'iso-notation'; iso.labNom.mvRole = 'iso-nom'; iso.labStatut.mvRole = 'statut';
      iso.labNotation.mvI = iso.labNom.mvI = iso.labStatut.mvI = i;
    });
    var TRITIUM = ISOTOPES[2];
    var emis = board.create('point', [function () { return TRITIUM.cx + 12 + 40 * av('desintegration'); }, function () { return Y_ISO + 12 + 72 * av('desintegration'); }],
      { name: '', size: 3.5, fillColor: C_E, strokeColor: C_E, fixed: true, highlight: false, layer: 8, visible: false });
    emis.mvRole = 'emis';
    var labEmis = texte(function () { return emis.X() - 10; }, function () { return emis.Y() + 2; }, 'électron émis', C_E, 11.5, { anchorX: 'right' });
    var labDesint = texte(320, 116, function () { return nuc(3, 1, 'H') + ' → ' + nuc(3, 2, 'He') + ' + ' + nuc(0, '−1', 'e') + ' : un neutron est devenu un proton, le noyau est devenu de l\'hélium.'; }, C_INK, 14);
    labDesint.mvRole = 'desint';
    var labLegendeNoyau = texte(320, 392, col(C_P, '● proton') + '   ' + col(C_N, '● neutron') + '   ' + col(C_E, '● électron'), C_INK, 12.5, FIN);

    // --- Volet 2 : l'équation et les lois de Soddy ---------------------------------------------
    var labEq = texte(320, 372, function () { return ecritEq(eq, false); }, C_INK, 24, GRAS);
    var labMasse = texte(60, 304, function () { return col(C_A, b('Nombre de masse')) + ' : ' + sommeEcrite(eq.g, 'A', 'A') + ' = ' + sommeEcrite(eq.d, 'A', 'A') + ', donc ' + b('A = ' + eq.x.A); }, C_INK, 14.5, GAUCHE);
    var labCharge = texte(60, 266, function () { return col(C_Z, b('Nombre de charge')) + ' : ' + sommeEcrite(eq.g, 'Z', 'Z') + ' = ' + sommeEcrite(eq.d, 'Z', 'Z') + ', donc ' + b('Z = ' + signe(eq.x.Z)); }, C_INK, 14.5, GAUCHE);
    var labIdentite = texte(60, 228, function () { return identite(eq.x); }, C_X, 14.5, GAUCHE);
    var labEqComplete = texte(320, 176, function () { return ecritEq(eq, true); }, C_INK, 22, ENCADRE);
    var labType = texte(320, 126, function () { return phraseType(eq); }, C_INK, 13.5, FIN);
    var labEnergie = texte(320, 100, 'L\'énergie nucléaire est convertie en énergie thermique et en rayonnement.', C_GR, 13, FIN);
    labEq.mvRole = 'eq'; labMasse.mvRole = 'l-masse'; labCharge.mvRole = 'l-charge'; labIdentite.mvRole = 'l-identite'; labEqComplete.mvRole = 'eq-complete'; labType.mvRole = 'type'; labEnergie.mvRole = 'energie';

    // --- Volet 3 : trois transformations comparées ----------------------------------------------
    var X_ESP = 478, X_EL = 580, Y_TETE = 392;
    var tete1 = texte(X_ESP, Y_TETE, 'espèces<br>conservées ?', C_GR, 11.5, { cssStyle: 'font-weight:700;text-align:center;line-height:1.15' });
    var tete2 = texte(X_EL, Y_TETE, 'éléments<br>conservés ?', C_GR, 11.5, { cssStyle: 'font-weight:700;text-align:center;line-height:1.15' });
    var LIGNES = TRANSFOS.map(function (t, k) {
      var y = 326 - k * 74;
      var L = { t: t, ph: ['physique', 'chimique', 'nucleaire'][k],
        nom: texte(24, y + 14, function () { return NOM_TYPE[t.type]; }, C_TYPE[t.type], 15, { anchorX: 'left', cssStyle: 'font-weight:800;white-space:nowrap' }),
        sous: texte(24, y - 8, maj(t.nom), C_GR, 11.5, { anchorX: 'left', cssStyle: 'font-weight:400;white-space:nowrap' }),
        eq: texte(305, y + 4, function () { return t.nucl ? ecritEq(t.nucl, true).replace(/<span style="color:[^"]*">([\s\S]*?)<\/span>$/, '$1') : chimie(t.g) + ' → ' + chimie(t.d); }, C_INK, t.nucl ? 17 : 13),
        esp: texte(X_ESP, y + 4, function () { return t.memesEspeces ? 'OUI' : 'NON'; }, C_INK, 14.5, GRAS),
        el: texte(X_EL, y + 4, function () { return t.memesElements ? 'OUI' : 'NON'; }, C_INK, 14.5, GRAS) };
      L.nom.mvRole = 'tr-nom'; L.eq.mvRole = 'tr-eq'; L.esp.mvRole = 'tr-esp'; L.el.mvRole = 'tr-el';
      L.nom.mvK = L.eq.mvK = L.esp.mvK = L.el.mvK = k;
      return L;
    });

    function titreDe() { return volet === 'stabilite' ? 'Les trois isotopes de l\'hydrogène' : volet === 'equation' ? 'Compléter une équation nucléaire' : 'Physique, chimique ou nucléaire ?'; }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'stabilite') {
        if (depuis('bilan')) return 'La radioactivité est une transformation nucléaire spontanée.';
        if (depuis('desintegration')) return 'Le noyau de tritium se désintègre : il émet une particule et devient un autre noyau.';
        if (depuis('radioactif')) return 'Le troisième est instable : il se décompose spontanément.';
        if (depuis('stables')) return 'Deux de ces isotopes sont stables : leur noyau ne change pas.';
        return 'Même nombre de protons (Z = 1), nombre de neutrons différent.';
      }
      if (volet === 'equation') {
        if (depuis('bilan')) return 'L\'élément a changé : c\'est la marque d\'une transformation nucléaire.';
        if (depuis('energie')) return 'Une transformation nucléaire libère beaucoup d\'énergie.';
        if (depuis('identite')) return 'Le nombre de charge Z donne l\'identité du noyau ou de la particule.';
        if (depuis('charge')) return 'Seconde loi de Soddy : le nombre de charge Z se conserve.';
        if (depuis('masse')) return 'Première loi de Soddy : le nombre de masse A (les nucléons) se conserve.';
        return 'Il manque un noyau ou une particule : on le note X, avec son A et son Z.';
      }
      if (depuis('bilan')) return 'Pour identifier une transformation, on compare les réactifs et les produits.';
      if (depuis('nucleaire')) return 'Nucléaire : les éléments chimiques ne se conservent pas (H devient He).';
      if (depuis('chimique')) return 'Chimique : les espèces changent, mais les éléments (C, H, O) se conservent.';
      return 'Physique : la nature de l\'espèce se conserve, seul son état change.';
    }
    var labLegende = texte(320, 430, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'stabilite') return 'Noyau instable : il se désintègre spontanément, il est radioactif';
      if (volet === 'equation') return 'Lois de Soddy : A et Z se conservent ; les éléments chimiques, eux, changent';
      return 'Physique : même espèce   ·   Chimique : mêmes éléments   ·   Nucléaire : les éléments changent';
    }
    var labLigne1 = texte(320, function () { return volet === 'stabilite' ? 70 : volet === 'equation' ? 56 : 92; }, ligne1, C_INK, 13.5, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'stabilite', V2 = volet === 'equation', V3 = volet === 'identifier';
      // volet 1
      ISOTOPES.forEach(function (iso) {
        var v = V1 && depuis('isotopes');
        show(iso.orbite, v); show(iso.electron, v); iso.points.forEach(function (p) { show(p, v); });
        show(iso.labNotation, v); show(iso.labNom, v);
        show(iso.labStatut, V1 && depuis(iso.stable ? 'stables' : 'radioactif'));
      });
      // le tritium désintégré : un de ses neutrons est devenu un proton
      attr(TRITIUM.points[2], 'fillColor', V1 && fini('desintegration') ? C_P : C_N);
      show(emis, V1 && depuis('desintegration')); show(labEmis, V1 && depuis('desintegration'));
      show(labDesint, V1 && fini('desintegration')); show(labLegendeNoyau, V1 && depuis('isotopes'));
      // volet 2
      show(labEq, V2 && depuis('equation')); show(labMasse, V2 && depuis('masse')); show(labCharge, V2 && depuis('charge'));
      show(labIdentite, V2 && depuis('identite')); show(labEqComplete, V2 && depuis('identite'));
      show(labType, V2 && depuis('energie')); show(labEnergie, V2 && depuis('energie'));
      // volet 3
      show(tete1, V3 && depuis('physique')); show(tete2, V3 && depuis('physique'));
      LIGNES.forEach(function (L) {
        var v = V3 && depuis(L.ph);
        show(L.nom, v); show(L.sous, v); show(L.eq, v); show(L.esp, v); show(L.el, v);
        attr(L.esp, 'color', L.t.memesEspeces ? C_OK : C_Z); attr(L.el, 'color', L.t.memesElements ? C_OK : C_Z);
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
    function ecrirePanneau() {
      var t;
      if (volet === 'stabilite') {
        t = '<div class="props-label">Stable ou radioactif</div>' +
            '<p style="margin:.2rem 0 .5rem">Un isotope ' + b('stable') + ' garde son noyau. Un isotope ' + b('instable') + ' se décompose spontanément : il est ' + b('radioactif') + '.</p>' +
            '<div class="props-label">La désintégration du tritium</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('desintegration') ? 'Le noyau a émis un électron et il est devenu un noyau d\'hélium 3 : l\'élément a changé.' : 'Lance l\'animation.') + '</p>';
      } else if (volet === 'equation') {
        t = '<div class="props-label">Les lois de Soddy</div>' +
            '<p style="margin:.2rem 0 .5rem">Conservation du ' + b(col(C_A, 'nombre de masse A')) + ' et du ' + b(col(C_Z, 'nombre de charge Z')) + '. Les éléments chimiques, eux, ne sont pas conservés.</p>' +
            '<div class="props-label">Ce qui manquait</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('identite') ? 'A = ' + eq.x.A + ', Z = ' + signe(eq.x.Z) + ' : ' + b(eq.x.particule ? eq.x.particule.nom : NOM[eq.x.s] + ' ' + eq.x.A) + '.' : 'Lance l\'animation.') + '</p>';
      } else {
        t = '<div class="props-label">Que regarde-t-on ?</div>' +
            '<p style="margin:.2rem 0 .5rem">Les réactifs et les produits : les ' + b('espèces') + ' sont-elles les mêmes ? Les ' + b('éléments') + ' sont-ils les mêmes ?</p>' +
            '<div class="props-label">Le classement</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('nucleaire') ? TRANSFOS.map(function (x) { return maj(x.nom) + ' : ' + b(col(C_TYPE[x.type], NOM_TYPE[x.type].toLowerCase())); }).join(' · ') + '.' : 'Lance l\'animation.') + '</p>';
      }
      panel.innerHTML = t;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, eqs: {} }, rowEqs;
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset tnu-volet' + (v.cle === volet ? ' active' : ''); });
      EQUATIONS.forEach(function (e) { chips.eqs[e.cle].className = 'ineq-preset tnu-equation' + (e === eq ? ' active' : ''); });
      rowEqs.style.display = volet === 'equation' ? '' : 'none';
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
      if (libelle) { var sp = document.createElement('span'); sp.textContent = libelle; sp.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem'; d.appendChild(sp); }
      return d;
    }
    function pastille(rangeeEl, registre, cle, libelle, onclick) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset'; bt.textContent = libelle; bt.onclick = onclick;
      rangeeEl.appendChild(bt); registre[cle] = bt;
    }
    var rowVolets = rangee('tnu-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rowEqs = rangee('tnu-equations', 'La réaction :');
    EQUATIONS.forEach(function (e) { pastille(rowEqs, chips.eqs, e.cle, e.chip, function () { eq = e; lancer(); }); });
    [rowVolets, rowEqs].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
