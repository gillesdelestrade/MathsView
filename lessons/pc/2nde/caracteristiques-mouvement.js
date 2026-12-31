/*
 * Décrire un mouvement : trajectoire et vitesse (2nde, physique-chimie —
 * fiche B2 du livre de la classe, « Caractéristiques du mouvement »).
 *
 * Trois volets :
 *
 *  1. LA TRAJECTOIRE. Un point se déplace et laisse sa trace : une portion de
 *     droite, de cercle, ou une courbe quelconque. Le mouvement est alors
 *     rectiligne, circulaire ou curviligne.
 *
 *  2. LA VITESSE. La vitesse moyenne v = d ÷ Δt (l'automobiliste de
 *     l'exercice résolu n° 1 du livre : 50,5 km en 0,55 h), puis la vitesse
 *     en un point d'un enregistrement : v_i = M_iM_{i+1} ÷ Δt.
 *
 *  3. LE VECTEUR VITESSE. Sa direction (la corde M_{i−1}M_{i+1}, puis sa
 *     parallèle en M_i), son sens, sa valeur, sa longueur à l'échelle ; puis
 *     tous les vecteurs, et la nature du mouvement. Le premier enregistrement
 *     est le palet de l'exercice résolu n° 2 (Δt = 60 ms).
 *
 * Rien n'est écrit en table :
 *   - un enregistrement n'est qu'une liste de positions, une durée Δt et une
 *     échelle des vitesses ; distances, vitesses, longueurs des vecteurs,
 *     direction de la tangente et nature du mouvement en sont CALCULÉES ;
 *   - une vitesse moyenne est le quotient des deux données de l'exemple.
 *
 * La figure est mise en page en pixels (640 × 480) ; une graduation du papier
 * de l'enregistrement fait 40 px et représente 1 cm. Tout le dessin découle
 * d'un ÉTAT (volet, choix, phase, avancement) que refresh() traduit en
 * attributs AVANT board.update().
 */
MathsView.register({
  id: 'caracteristiques-mouvement',
  title: 'Décrire un mouvement : trajectoire et vitesse',
  level: '2nde',
  matiere: 'pc',
  category: 'mouvement',
  subcategory: 'Décrire un mouvement',
  exercices: ['pc-caracteristiques-mouvement'],
  theme: 'Mouvement, trajectoire, rectiligne, circulaire, curviligne, vitesse moyenne, vitesse en un point, vecteur vitesse, tangente, corde, échelle, accéléré, uniforme, ralenti, décéléré, km/h, m/s',
  description:
    'Pour décrire le mouvement d\'un point, il faut deux choses : sa <strong>trajectoire</strong> et l\'<strong>évolution de sa vitesse</strong>.' +
    '<br>Trois volets : <strong>la trajectoire</strong> (rectiligne, circulaire, curviligne), <strong>la vitesse</strong> (moyenne, puis en un point d\'un enregistrement) ' +
    'et <strong>le vecteur vitesse</strong>, que l\'on trace pas à pas avant de nommer le mouvement.' +
    '<br>Choisis un volet et un exemple, puis clique sur <strong>▶ Rejouer</strong> (ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Trajectoire</strong> : dans un référentiel donné, l\'ensemble des positions successives occupées par le point au cours du mouvement. ' +
    'Portion de droite : mouvement <strong>rectiligne</strong>. Portion de cercle : mouvement <strong>circulaire</strong>. Courbe quelconque : mouvement <strong>curviligne</strong>.</li>' +
    '<li><strong>Vitesse moyenne</strong> : v<sub>moy</sub> = d ÷ Δt, avec d la distance parcourue en mètres, Δt la durée du parcours en secondes et v<sub>moy</sub> en m·s<sup>−1</sup> (mètres par seconde, m/s).</li>' +
    '<li>Pour passer des m·s<sup>−1</sup> aux km/h, on <strong>multiplie par 3,6</strong> ; des km/h aux m·s<sup>−1</sup>, on <strong>divise par 3,6</strong>.</li>' +
    '<li><strong>Vitesse en un point</strong> M<sub>i</sub> d\'un enregistrement : v<sub>i</sub> = M<sub>i</sub>M<sub>i+1</sub> ÷ Δt, où Δt est la durée entre deux positions successives. ' +
    'C\'est une approximation, bonne quand les positions sont proches. Attention aux unités : la distance en mètres, la durée en secondes (60 ms = 0,060 s).</li>' +
    '<li>Le <strong>vecteur vitesse</strong> \\(\\vec{v}_i\\) au point M<sub>i</sub> a quatre caractéristiques : son <strong>point d\'application</strong> (M<sub>i</sub>), ' +
    'sa <strong>direction</strong> (la tangente à la trajectoire en M<sub>i</sub>), son <strong>sens</strong> (celui du mouvement) et sa <strong>valeur</strong> v<sub>i</sub>, ' +
    'représentée par la longueur du vecteur : il faut une <strong>échelle</strong>.</li>' +
    '<li><strong>Tracer la tangente</strong> en M<sub>i</sub> : tracer la corde qui passe par M<sub>i−1</sub> et M<sub>i+1</sub>, puis la parallèle à cette corde qui passe par M<sub>i</sub>.</li>' +
    '<li><strong>Nature du mouvement</strong> : on donne la trajectoire, puis l\'évolution de la vitesse. La vitesse augmente : mouvement <strong>accéléré</strong>. ' +
    'Elle est constante : <strong>uniforme</strong>. Elle diminue : <strong>ralenti</strong> (on dit aussi <strong>décéléré</strong>). Exemple : « mouvement rectiligne accéléré ».</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Trajectoire et vecteur vitesse',
    figures: [{
      legende: 'Tracer le vecteur vitesse en un point.',
      boundingbox: [0, 6, 10, 0],
      keepaspectratio: false,
      largeur: 62, hauteur: 38,
      dessine: function (board) {
        function t(x, y, s, c, taille, g) { board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 9, color: c || '#1e293b', cssStyle: 'font-weight:' + (g ? 800 : 400) + ';white-space:nowrap', fixed: true, highlight: false }); }
        var cx = 5, cy = -0.6, R = 4.6, A = [2.25, Math.PI / 2, Math.PI - 2.25];
        function q(a) { return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; }
        board.create('curve', [function (a) { return q(a)[0]; }, function (a) { return q(a)[1]; }, 0.55, Math.PI - 0.55], { strokeColor: '#94a3b8', strokeWidth: 1.2, fixed: true, highlight: false });
        var M = A.map(q);
        board.create('segment', [[M[0][0] - 0.9, M[0][1]], [M[2][0] + 0.9, M[2][1]]], { strokeColor: '#2563eb', strokeWidth: 1.2, dash: 2, fixed: true, highlight: false });
        board.create('segment', [[1.3, M[1][1]], [9, M[1][1]]], { strokeColor: '#16a34a', strokeWidth: 1.2, dash: 2, fixed: true, highlight: false });
        board.create('arrow', [M[1], [M[1][0] + 2.1, M[1][1]]], { strokeColor: '#dc2626', strokeWidth: 2.5, lastArrow: { type: 2, size: 4 }, fixed: true, highlight: false });
        M.forEach(function (m) { board.create('point', m, { name: '', size: 2.2, fillColor: '#1e293b', strokeColor: '#1e293b', fixed: true, highlight: false }); });
        t(M[0][0] - 0.1, M[0][1] - 0.6, 'M<sub>1</sub>', '#1e293b', 9, true); t(M[1][0] - 0.35, M[1][1] + 0.6, 'M<sub>2</sub>', '#1e293b', 9, true); t(M[2][0] + 0.1, M[2][1] - 0.6, 'M<sub>3</sub>', '#1e293b', 9, true);
        t(5, M[0][1] - 0.5, 'corde', '#2563eb', 8.5, true); t(2.3, M[1][1] + 0.5, 'tangente', '#16a34a', 8.5, true);
        t(5, 0.6, '1. corde M<sub>1</sub>M<sub>3</sub> \u2003 2. parallèle en M<sub>2</sub> \u2003 3. vecteur', '#1e293b', 8.5, false);
      }
    }],
    points: [
      'Droite : mouvement <b>rectiligne</b>. Cercle : <b>circulaire</b>. Courbe : <b>curviligne</b>.',
      '<b>Vitesse moyenne</b> : v = d ÷ Δt (m, s, m·s<sup>−1</sup>). Pour passer en km/h : × 3,6.',
      '<b>Vitesse au point M<sub>i</sub></b> : v<sub>i</sub> = M<sub>i</sub>M<sub>i+1</sub> ÷ Δt.',
      '<b>Vecteur vitesse</b> : part de M<sub>i</sub>, suit la tangente, dans le sens du mouvement ; sa longueur donne v<sub>i</sub> (échelle).',
      'La vitesse augmente : <b>accéléré</b>. Constante : <b>uniforme</b>. Diminue : <b>ralenti</b>.'
    ],
    exemples: [
      '2,1 cm parcourus en 60 ms : v = 0,021 ÷ 0,060 = 0,35 m·s<sup>−1</sup>.'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Les données                                                           */
    /* ==================================================================== */
    var VOLETS = [{ cle: 'trajectoire', nom: '1 · La trajectoire' }, { cle: 'vitesse', nom: '2 · La vitesse' }, { cle: 'vecteur', nom: '3 · Le vecteur vitesse' }];
    var DUREE = { mouvement: 3200, trajet: 2600, tangente: 1400, vecteur: 1400, tous: 1600 };
    var GRAD = 40;                                                      // une graduation du papier, en pixels : elle représente 1 cm

    // volet 1 : la position du point au cours du mouvement (u de 0 à 1)
    var TRAJS = [
      { cle: 'droite', chip: 'une droite', objet: 'un palet lancé sur la glace', forme: 'une portion de droite', mvt: 'rectiligne',
        pos: function (u) { return [90 + 460 * u, 205 + 90 * u]; } },
      { cle: 'cercle', chip: 'un cercle', objet: 'une nacelle de grande roue', forme: 'une portion de cercle', mvt: 'circulaire',
        pos: function (u) { var a = -Math.PI / 2 - 2 * Math.PI * 0.9 * u; return [320 + 105 * Math.cos(a), 258 + 105 * Math.sin(a)]; } },
      { cle: 'courbe', chip: 'une courbe', objet: 'un ballon de basket lancé vers le panier', forme: 'une courbe quelconque', mvt: 'curviligne',
        pos: function (u) { return [100 + 440 * u, 180 + 640 * u * (1 - u) + 40 * u]; } }
    ];

    // volet 2 : une distance et une durée, dans les unités de l'énoncé
    var EXEMPLES = [
      { cle: 'auto', chip: 'automobiliste (livre)', qui: 'l\'automobiliste', d: 50.5, uD: 'km', t: 0.55, uT: 'h', limite: 90 },
      { cle: 'sprint', chip: 'sprinteuse', qui: 'la sprinteuse', d: 100, uD: 'm', t: 12.5, uT: 's' },
      { cle: 'point', chip: 'en un point' }
    ];

    // volets 2 et 3 : un enregistrement = 6 positions (en pixels), la durée Δt (ms) entre deux positions, l'échelle des vitesses (m/s par cm)
    function enLigne(abscisses) { return abscisses.map(function (x) { return [100 + x * GRAD, 285]; }); }
    var THETA = 2 * Math.asin(0.2), ARC = { c: [320, 130], r: 5 * GRAD };            // des cordes de 2 cm sur un cercle de 5 cm de rayon
    function enArc() { var p = []; for (var k = 0; k < 6; k++) { var a = Math.PI / 2 + (2.5 - k) * THETA; p.push([ARC.c[0] + ARC.r * Math.cos(a), ARC.c[1] + ARC.r * Math.sin(a)]); } return p; }
    function dehors(pts) { return function (k) { return unit(sub(pts[k], ARC.c)); }; }
    function haut() { return [0, 1]; }
    function bas() { return [0, -1]; }
    var ENREGS = [
      { cle: 'palet', chip: 'palet (livre)', lettre: 'B', objet: 'un palet sur une table inclinée', dt: 60, eV: 0.25, traj: 'rectiligne', pts: enLigne([0, 0.9, 2.4, 4.5, 7.2, 10.5]) },
      { cle: 'mobile', chip: 'mobile autoporteur', lettre: 'M', objet: 'un mobile autoporteur lancé sur une table horizontale', dt: 40, eV: 0.5, traj: 'rectiligne', pts: enLigne([0, 2, 4, 6, 8, 10]) },
      { cle: 'bille', chip: 'bille qui remonte', lettre: 'M', objet: 'une bille qui remonte une pente', dt: 50, eV: 0.4, traj: 'rectiligne', pts: enLigne([0, 3, 5.6, 7.8, 9.6, 11]) },
      { cle: 'virage', chip: 'voiture sur un circuit', lettre: 'M', objet: 'une voiture miniature sur un circuit circulaire', dt: 40, eV: 0.5, traj: 'circulaire', pts: enArc() }
    ];
    ENREGS.forEach(function (E) {
      var arc = E.traj === 'circulaire';
      E.nL = arc ? dehors(E.pts) : bas; E.dL = arc ? 32 : 20;             // côté des noms des points
      E.nV = arc ? dehors(E.pts) : haut;                                  // côté des étiquettes des vecteurs
      E.nD = arc ? function (k) { return mul(dehors(E.pts)(k), -1); } : haut;   // côté de la distance mesurée et du mot « corde »
      E.cordeFin = arc;
    });
    var EVOLUTIONS = {
      'accéléré': { constat: 'la vitesse augmente', vecteurs: 'Les vecteurs s\'allongent', nom: 'accéléré' },
      'uniforme': { constat: 'la vitesse est constante', vecteurs: 'Les vecteurs gardent la même longueur', nom: 'uniforme' },
      'ralenti': { constat: 'la vitesse diminue', vecteurs: 'Les vecteurs raccourcissent', nom: 'ralenti (décéléré)' }
    };

    /* ==================================================================== */
    /* L'état                                                                */
    /* ==================================================================== */
    var volet = 'trajectoire', phase = 'repos', frac = 0, traj = TRAJS[0], ex = EXEMPLES[0], enr = ENREGS[0], ip = 2;
    function enPoint() { return volet === 'vitesse' && ex.cle === 'point'; }
    function seq() {
      if (volet === 'trajectoire') return ['repos', 'mouvement', 'forme', 'nom', 'bilan'];
      if (volet === 'vecteur') return ['repos', 'enreg', 'corde', 'tangente', 'valeur', 'vecteur', 'tous', 'bilan'];
      if (enPoint()) return ['repos', 'enreg', 'mesure', 'calcul', 'bilan'];
      return ['repos', 'trajet', 'formule', 'calcul', 'conversion', 'bilan'];
    }
    function idx(ph) { return seq().indexOf(ph); }
    function rang() { return idx(phase); }
    function depuis(ph) { var i = idx(ph); return i > 0 && rang() >= i; }
    function fini(ph) { var i = idx(ph); return i > 0 && (rang() > i || (phase === ph && frac >= 1)); }
    function av(ph) { var i = idx(ph); return i <= 0 || rang() < i ? 0 : rang() > i ? 1 : frac; }

    /* ==================================================================== */
    /* Les calculs                                                           */
    /* ==================================================================== */
    function sub(a, c) { return [a[0] - c[0], a[1] - c[1]]; }
    function add(a, c) { return [a[0] + c[0], a[1] + c[1]]; }
    function mul(a, k) { return [a[0] * k, a[1] * k]; }
    function dot(a, c) { return a[0] * c[0] + a[1] * c[1]; }
    function norme(a) { return Math.sqrt(dot(a, a)); }
    function unit(a) { var n = norme(a) || 1; return [a[0] / n, a[1] / n]; }
    function arr(x, n) { var p = Math.pow(10, n); return Math.round(x * p) / p; }
    function P(k) { return enr.pts[k]; }
    // la direction de la tangente en M_k : celle de la corde M_{k−1}M_{k+1}
    function dir(k) { return unit(sub(P(k + 1), P(k - 1))); }
    function dcm(k) { return arr(norme(sub(P(k + 1), P(k))) / GRAD, 2); }            // M_kM_{k+1}, en cm
    function vit(k) { return arr(dcm(k) * 0.01 / (enr.dt / 1000), 3); }               // en m/s
    function lcm(k) { return arr(vit(k) / enr.eV, 2); }                               // longueur du vecteur, en cm
    function evolution() {
      var monte = true, descend = true;
      for (var k = 2; k <= 4; k++) { if (vit(k) > vit(k - 1) + 1e-9) descend = false; if (vit(k) < vit(k - 1) - 1e-9) monte = false; }
      return EVOLUTIONS[monte && descend ? 'uniforme' : monte ? 'accéléré' : 'ralenti'];
    }
    function aligne() {
      var u = unit(sub(P(5), P(0)));
      return enr.pts.every(function (q) { var w = sub(q, P(0)); return Math.abs(w[0] * u[1] - w[1] * u[0]) < 0.5; });
    }
    function trajNom() { return aligne() ? 'rectiligne' : enr.traj; }
    function nature() { return 'mouvement ' + trajNom() + ' ' + evolution().nom; }
    // la vitesse moyenne de l'exemple, dans ses unités puis dans l'autre
    function vMoy() { return ex.d / ex.t; }
    function uV(e) { return e.uD === 'km' ? 'km/h' : MS; }
    function vAutre() { return ex.uD === 'km' ? vMoy() / 3.6 : vMoy() * 3.6; }

    /* ==================================================================== */
    /* Les outils de dessin et d'écriture                                    */
    /* ==================================================================== */
    var C_INK = '#1e293b', C_GR = '#64748b', C_V = '#dc2626', C_OK = '#16a34a', C_D = '#2563eb', C_T = '#16a34a', C_MVT = '#ea580c';
    var MS = 'm·s<sup>−1</sup>';
    function b(t) { return '<b>' + t + '</b>'; }
    function col(c, t) { return '<span style="color:' + c + '">' + t + '</span>'; }
    function nb(x) { return String(arr(x, 3)).replace('.', ','); }
    function nb1(x) { return x.toFixed(1).replace('.', ','); }
    function nb3(x) { return x.toFixed(3).replace('.', ','); }
    function mille(x) { return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ' '); }
    function egal(x, n) { return Math.abs(arr(x, n) - x) < 1e-9 ? '=' : '≈'; }
    function ind(l, k) { return l + '<sub>' + k + '</sub>'; }
    function M(k) { return ind(enr.lettre, k); }
    function vec(s) { return '<span style="position:relative;display:inline-block">' + s + '<span style="position:absolute;left:0;right:0;top:-.62em;text-align:center;font-size:.75em;line-height:1">→</span></span>'; }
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
    function fp(f) { return pt(function () { return f()[0]; }, function () { return f()[1]; }); }
    function fx(f) { return function () { return f()[0]; }; }
    function fy(f) { return function () { return f()[1]; }; }
    function rond(x, y, taille, couleur, opts) {
      var o = { name: '', size: taille, fillColor: couleur, strokeColor: couleur, fixed: true, highlight: false, layer: 7, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('point', [x, y], o);
    }
    function trait(p1, p2, couleur, epaisseur, opts) {
      var o = { strokeColor: couleur, strokeWidth: epaisseur || 2, fixed: true, highlight: false, layer: 5, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('segment', [p1, p2], o);
    }
    function fleche(p1, p2, couleur, epaisseur, opts) {
      var o = { strokeColor: couleur, strokeWidth: epaisseur || 2, fixed: true, highlight: false, layer: 8, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('arrow', [p1, p2], o);
    }
    var FIN = { cssStyle: 'font-weight:400;white-space:nowrap' }, ENCADRE = { cssStyle: 'font-weight:800;white-space:nowrap;background:#f1f5f9;padding:3px 10px;border-radius:8px' };
    var GRAS = { cssStyle: 'font-weight:800;white-space:nowrap' }, GAUCHE = { anchorX: 'left' };

    /* ==================================================================== */
    /* Volet 1 : un point et sa trajectoire                                  */
    /* ==================================================================== */
    function uMobile() { return av('mouvement'); }
    var trace = board.create('curve', [function (t) { return traj.pos(t)[0]; }, function (t) { return traj.pos(t)[1]; }, 0, function () { return Math.max(0.001, uMobile()); }],
      { strokeColor: C_D, strokeWidth: 3, fixed: true, highlight: false, layer: 4, visible: false });
    var mobile = rond(function () { return traj.pos(uMobile())[0]; }, function () { return traj.pos(uMobile())[1]; }, 7, C_MVT, { layer: 8 });
    mobile.mvRole = 'mobile';
    var labForme = texte(320, 122, function () { return 'Trajectoire : ' + traj.forme; }, C_D, 15, GRAS);
    labForme.mvRole = 'forme';
    var labNomMvt = texte(320, 88, function () { return 'Mouvement ' + traj.mvt; }, C_INK, 16, ENCADRE);
    labNomMvt.mvRole = 'nom-mvt';

    /* ==================================================================== */
    /* Volet 2 : la vitesse moyenne                                          */
    /* ==================================================================== */
    var X_DEP = 100, X_ARR = 540, Y_ROUTE = 300;
    var route = trait(pt(50, Y_ROUTE), pt(590, Y_ROUTE), C_GR, 2.5);
    var bornes = [trait(pt(X_DEP, Y_ROUTE - 8), pt(X_DEP, Y_ROUTE + 8), C_INK, 2.5), trait(pt(X_ARR, Y_ROUTE - 8), pt(X_ARR, Y_ROUTE + 8), C_INK, 2.5)];
    var labDep = texte(X_DEP, Y_ROUTE - 22, 'départ', C_GR, 12, FIN), labArr = texte(X_ARR, Y_ROUTE - 22, 'arrivée', C_GR, 12, FIN);
    var coureur = rond(function () { return X_DEP + (X_ARR - X_DEP) * av('trajet'); }, Y_ROUTE + 13, 8, C_MVT, { layer: 8 });
    coureur.mvRole = 'coureur';
    var cote = [fleche(pt(320, 350), pt(X_DEP, 350), C_D, 1.5), fleche(pt(320, 350), pt(X_ARR, 350), C_D, 1.5)];
    var labD = texte(320, 366, function () { return 'd = ' + nb(ex.d) + ' ' + ex.uD; }, C_D, 14, GRAS);
    labD.mvRole = 'donnee-d';
    var labT = texte(320, 392, function () { return 'durée du parcours : Δt = ' + nb(ex.t) + ' ' + ex.uT; }, C_INK, 14, GRAS);
    labT.mvRole = 'donnee-t';
    var panneauRond = board.create('circle', [pt(596, 338), 17], { strokeColor: '#dc2626', strokeWidth: 4, fillColor: '#ffffff', fillOpacity: 1, fixed: true, highlight: false, layer: 6, visible: false });
    var labLimite = texte(596, 338, function () { return String(ex.limite || ''); }, C_INK, 14, GRAS);
    labLimite.mvRole = 'limite';
    var labFormule = texte(320, 232, 'v<sub>moy</sub> = d ÷ Δt', C_INK, 16, GRAS);
    labFormule.mvRole = 'formule';
    var labCalcul = texte(320, 196, function () {
      return 'v<sub>moy</sub> = ' + nb(ex.d) + ' ' + ex.uD + ' ÷ ' + nb(ex.t) + ' ' + ex.uT + ' ' + egal(vMoy(), 1) + ' ' + nb(arr(vMoy(), 1)) + ' ' + uV(ex);
    }, C_V, 15.5, GRAS);
    labCalcul.mvRole = 'calcul-moy';
    var labConv = texte(320, 160, function () {
      if (ex.uD === 'km') return 'en mètres par seconde : ' + mille(ex.d * 1000) + ' m ÷ ' + mille(ex.t * 3600) + ' s ' + egal(vAutre(), 1) + ' ' + nb(arr(vAutre(), 1)) + ' ' + MS;
      return 'en kilomètres par heure : ' + nb(arr(vMoy(), 1)) + ' × 3,6 ' + egal(vAutre(), 1) + ' ' + nb(arr(vAutre(), 1)) + ' km/h';
    }, C_INK, 14, GRAS);
    labConv.mvRole = 'conv-moy';
    var labVerdict = texte(320, 116, function () {
      if (!ex.limite) return nb(arr(vMoy(), 1)) + ' mètres chaque seconde, soit ' + nb(arr(vAutre(), 1)) + ' kilomètres en une heure';
      var trop = vMoy() > ex.limite;
      return nb(arr(vMoy(), 1)) + ' km/h ' + (trop ? '>' : '≤') + ' ' + ex.limite + ' km/h : ' + ex.qui + (trop ? ' est en infraction' : ' n\'est pas en infraction');
    }, C_OK, 14.5, GRAS);
    labVerdict.mvRole = 'verdict';

    /* ==================================================================== */
    /* Volets 2 et 3 : l'enregistrement                                      */
    /* ==================================================================== */
    // le papier : un quadrillage dont chaque carreau fait 1 cm
    var PAPIER = { x0: 60, x1: 580, y0: 205, y1: 365 };
    var qx = [], qy = [];
    for (var gx = PAPIER.x0; gx <= PAPIER.x1; gx += GRAD) { qx.push(gx, gx, NaN); qy.push(PAPIER.y0, PAPIER.y1, NaN); }
    for (var gy = PAPIER.y0; gy <= PAPIER.y1; gy += GRAD) { qx.push(PAPIER.x0, PAPIER.x1, NaN); qy.push(gy, gy, NaN); }
    var papier = board.create('curve', [qx, qy], { strokeColor: '#cbd5e1', strokeWidth: 1, fixed: true, highlight: false, layer: 1, visible: false });
    var POS = [];
    for (var kP = 0; kP < 6; kP++) (function (k) {
      function ici() { return P(k); }
      var o = { k: k, rond: rond(fx(ici), fy(ici), 3.5, C_INK) };
      function nom() { return add(P(k), mul(enr.nL(k), enr.dL)); }
      o.lab = texte(fx(nom), fy(nom), function () { return M(k); }, C_INK, 13, GRAS);
      o.rond.mvRole = 'pos'; o.rond.mvK = k; o.lab.mvRole = 'pos-nom'; o.lab.mvK = k;
      POS.push(o);
    })(kP);
    var labDt = texte(64, 386, function () { return 'Δt = ' + enr.dt + ' ms entre deux positions'; }, C_INK, 13, { anchorX: 'left', cssStyle: 'font-weight:700;white-space:nowrap' });
    labDt.mvRole = 'dt';
    var flecheSens = fleche(pt(330, 386), pt(376, 386), C_GR, 1.5), labSens = texte(386, 386, 'sens du mouvement', C_GR, 11.5, { anchorX: 'left', cssStyle: 'font-weight:400;white-space:nowrap' });
    var barre = trait(pt(520, 378), pt(520 + GRAD, 378), C_INK, 2.5), barreT = [trait(pt(520, 373), pt(520, 383), C_INK, 2), trait(pt(520 + GRAD, 373), pt(520 + GRAD, 383), C_INK, 2)];
    var labBarre = texte(520 + GRAD / 2, 393, '1,0 cm', C_INK, 12, GRAS);
    labBarre.mvRole = 'barre';
    barre.mvRole = 'barre-trait';

    // la distance M_iM_{i+1}
    var segD = trait(fp(function () { return P(ip); }), fp(function () { return P(ip + 1); }), C_D, 5, { strokeOpacity: 0.55, layer: 6 });
    segD.mvRole = 'distance';
    function milieuD() { return add(mul(add(P(ip), P(ip + 1)), 0.5), mul(enr.nD(ip), 20)); }
    var labDist = texte(fx(milieuD), fy(milieuD), function () { return M(ip) + M(ip + 1) + ' = ' + nb1(dcm(ip)) + ' cm'; }, C_D, 13, GRAS);
    labDist.mvRole = 'dist';

    // la corde M_{i−1}M_{i+1}, puis sa parallèle en M_i : la tangente
    function cordeA() { return sub(P(ip - 1), mul(dir(ip), 30)); }
    function cordeB() { return add(P(ip + 1), mul(dir(ip), 30)); }
    var corde = trait(fp(cordeA), fp(cordeB), C_D, 1.8, { dash: 2, layer: 4 });
    corde.mvRole = 'corde';
    function nomCorde() { return add(enr.cordeFin ? cordeB() : cordeA(), mul(enr.nD(ip), 14)); }
    var labCorde = texte(fx(nomCorde), fy(nomCorde), 'corde', C_D, 12, GRAS);
    // l'écart entre la corde et M_i, perpendiculairement à la corde
    function ecart() { var w = sub(P(ip), P(ip - 1)), u = dir(ip); return sub(w, mul(u, dot(w, u))); }
    function glisse() { return mul(ecart(), av('tangente') - 1); }
    function tanA() { return add(sub(P(ip), mul(dir(ip), norme(sub(P(ip), P(ip - 1))) + 30)), glisse()); }
    function tanB() { return add(add(P(ip), mul(dir(ip), norme(sub(P(ip + 1), P(ip))) + (enr.cordeFin ? 40 : 60))), glisse()); }
    var tangente = trait(fp(tanA), fp(tanB), C_T, 1.8, { dash: 2, layer: 4 });
    tangente.mvRole = 'tangente';
    // sur une droite, le mot se pose au-dessus du bout du trait ; sur un arc, dans son prolongement
    function nomTan() { return enr.cordeFin ? add(tanB(), mul(dir(ip), 8)) : add(tanB(), [0, 14]); }
    var labTan = texte(fx(nomTan), fy(nomTan), 'tangente', C_T, 12, { anchorX: 'right', cssStyle: 'font-weight:800;white-space:nowrap' });

    // les vecteurs vitesse : celui du point choisi, puis les autres
    var VECTEURS = [];
    for (var kV = 1; kV <= 4; kV++) (function (k) {
      function pousse() { return Math.max(0.02, k === ip ? av('vecteur') : av('tous')); }
      function pointe() { return add(P(k), mul(dir(k), lcm(k) * GRAD * pousse())); }
      function nom() { return add(pointe(), mul(enr.nV(k), 15)); }
      var o = { k: k, fl: fleche(POS[k].rond, fp(pointe), C_V, 3.5, { lastArrow: { type: 2, size: 4 } }) };
      o.lab = texte(fx(nom), fy(nom), function () { return depuis('tous') ? nb(vit(k)) : vec('v') + '<sub>' + k + '</sub>'; }, C_V, 12.5, GRAS);
      o.fl.mvRole = 'vecteur'; o.fl.mvK = k; o.lab.mvRole = 'vecteur-nom'; o.lab.mvK = k;
      VECTEURS.push(o);
    })(kV);
    var labEchelle = texte(576, 190, function () { return 'échelle des vitesses : 1 cm ↔ ' + nb(enr.eV) + ' ' + MS; }, C_V, 12.5, { anchorX: 'right', cssStyle: 'font-weight:700;white-space:nowrap' });
    labEchelle.mvRole = 'echelle';

    // les deux lignes de calcul
    function ligneVitesse() {
      return 'v<sub>' + ip + '</sub> = ' + M(ip) + M(ip + 1) + ' ÷ Δt = ' + nb3(dcm(ip) / 100) + ' m ÷ ' + nb3(enr.dt / 1000) + ' s = ' + nb(vit(ip)) + ' ' + MS;
    }
    var labCalc1 = texte(320, 152, function () {
      if (volet === 'vitesse') return 'en mètres et en secondes : ' + nb1(dcm(ip)) + ' cm = ' + nb3(dcm(ip) / 100) + ' m\u2003·\u2003' + enr.dt + ' ms = ' + nb3(enr.dt / 1000) + ' s';
      return ligneVitesse();
    }, C_INK, 14, GRAS);
    labCalc1.mvRole = 'calc1';
    var labCalc2 = texte(320, 118, function () {
      if (volet === 'vitesse') return ligneVitesse();
      return 'longueur du vecteur : ' + nb(vit(ip)) + ' ÷ ' + nb(enr.eV) + ' = ' + nb1(lcm(ip)) + ' cm';
    }, C_V, 14, GRAS);
    labCalc2.mvRole = 'calc2';

    /* ==================================================================== */
    /* Les textes communs                                                    */
    /* ==================================================================== */
    function titreDe() {
      if (volet === 'trajectoire') return 'La trajectoire d\'un point';
      if (volet === 'vecteur') return 'Le vecteur vitesse au point ' + M(ip);
      return enPoint() ? 'La vitesse au point ' + M(ip) : 'La vitesse moyenne';
    }
    var titre = texte(320, 458, titreDe, C_INK, 19, GRAS);
    titre.mvRole = 'titre';
    function legende() {
      if (volet === 'trajectoire') {
        if (depuis('nom')) return 'Le nom du mouvement vient de la forme de la trajectoire.';
        if (depuis('forme')) return 'La trajectoire : l\'ensemble des positions successives du point.';
        return 'Le point étudié : ' + traj.objet + '.';
      }
      if (volet === 'vecteur') {
        var E = evolution();
        if (depuis('bilan')) return 'On donne la trajectoire, puis l\'évolution de la vitesse.';
        if (depuis('tous')) return E.vecteurs + ' : ' + E.constat + (trajNom() !== 'rectiligne' ? ', mais leur direction change.' : '.') + ' (valeurs en ' + MS + ')';
        if (depuis('vecteur')) return 'Le vecteur part de ' + M(ip) + ', dans le sens du mouvement ; sa longueur suit l\'échelle.';
        if (depuis('valeur')) return 'La valeur de la vitesse : la distance ' + M(ip) + M(ip + 1) + ' divisée par Δt.';
        if (depuis('tangente')) return aligne() ? 'Mouvement rectiligne : la tangente est la droite elle-même.' : 'La parallèle à la corde qui passe par ' + M(ip) + ' : c\'est la tangente.';
        if (depuis('corde')) return 'La corde passe par ' + M(ip - 1) + ' et ' + M(ip + 1) + ', les deux voisins de ' + M(ip) + '.';
        return 'L\'enregistrement : ' + enr.objet + '.';
      }
      if (enPoint()) {
        if (depuis('calcul')) return 'On divise la distance (en m) par la durée (en s).';
        if (depuis('mesure')) return 'On mesure la distance entre ' + M(ip) + ' et le point suivant.';
        return 'L\'enregistrement : ' + enr.objet + '.';
      }
      if (depuis('bilan')) return 'Une vitesse se compare dans la même unité.';
      if (depuis('conversion')) return ex.uD === 'km' ? nb(ex.d) + ' km = ' + mille(ex.d * 1000) + ' m et ' + nb(ex.t) + ' h = ' + nb(ex.t) + ' × 3 600 s.' : '1 ' + MS + ' = 3,6 km/h.';
      if (depuis('formule')) return 'La vitesse moyenne : la distance parcourue divisée par la durée du parcours.';
      return 'Le trajet de ' + ex.qui + '.';
    }
    var labLegende = texte(320, 432, legende, C_GR, 13, FIN);
    labLegende.mvRole = 'legende';
    function ligne1() {
      if (volet === 'trajectoire') return 'Droite : rectiligne\u2003·\u2003Cercle : circulaire\u2003·\u2003Courbe : curviligne';
      if (volet === 'vecteur') return 'Trajectoire ' + (trajNom() === 'rectiligne' ? 'droite' : 'en arc de cercle') + ', ' + evolution().constat + ' : ' + nature();
      if (enPoint()) return 'Vitesse en un point : v<sub>i</sub> = M<sub>i</sub>M<sub>i+1</sub> ÷ Δt\u2003(m ÷ s)';
      return 'v<sub>moy</sub> = d ÷ Δt\u2003·\u2003' + MS + ' → km/h : × 3,6\u2003·\u2003km/h → ' + MS + ' : ÷ 3,6';
    }
    var labLigne1 = texte(320, function () { return volet === 'trajectoire' ? 50 : 72; }, ligne1, C_INK, 13.5, ENCADRE);
    labLigne1.mvRole = 'ligne1';

    function refresh() {
      var V1 = volet === 'trajectoire', V3 = volet === 'vecteur', VP = enPoint(), VM = volet === 'vitesse' && !VP;
      // volet 1
      show(trace, V1 && depuis('mouvement')); show(mobile, V1);
      attr(trace, 'strokeWidth', V1 && depuis('forme') ? 4.5 : 3);
      show(labForme, V1 && depuis('forme')); show(labNomMvt, V1 && depuis('nom'));
      // volet 2, vitesse moyenne
      var tr = VM && depuis('trajet');
      [route, bornes[0], bornes[1], labDep, labArr, coureur, cote[0], cote[1], labD, labT].forEach(function (o) { show(o, tr); });
      show(panneauRond, tr && !!ex.limite); show(labLimite, tr && !!ex.limite);
      show(labFormule, VM && depuis('formule')); show(labCalcul, VM && depuis('calcul')); show(labConv, VM && depuis('conversion')); show(labVerdict, VM && depuis('bilan'));
      attr(labVerdict, 'strokeColor', ex.limite && vMoy() > ex.limite ? C_V : C_OK);
      // l'enregistrement
      var en = (VP || V3) && depuis('enreg');
      show(papier, en); POS.forEach(function (o) { show(o.rond, en); show(o.lab, en); });
      [labDt, flecheSens, labSens, barre, barreT[0], barreT[1], labBarre].forEach(function (o) { show(o, en); });
      var mesure = (VP && depuis('mesure')) || (V3 && depuis('valeur') && !depuis('vecteur'));
      show(segD, mesure); show(labDist, mesure);
      show(corde, V3 && depuis('corde') && !depuis('tous')); show(labCorde, V3 && depuis('corde') && !depuis('tous'));
      show(tangente, V3 && depuis('tangente') && !depuis('tous')); show(labTan, V3 && fini('tangente') && !depuis('tous'));
      attr(labTan, 'anchorX', enr.cordeFin ? 'left' : 'right');
      VECTEURS.forEach(function (o) {
        var v = V3 && (o.k === ip ? depuis('vecteur') : depuis('tous'));
        show(o.fl, v); show(o.lab, v && (o.k === ip ? fini('vecteur') : fini('tous')));
        attr(o.fl, 'strokeOpacity', o.k === ip || !V3 ? 1 : 0.6);
      });
      show(labEchelle, V3 && depuis('vecteur'));
      show(labCalc1, (VP && depuis('mesure')) || (V3 && depuis('valeur')));
      show(labCalc2, (VP && depuis('calcul')) || (V3 && depuis('vecteur')));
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
    function coche(fait, t) { return '<li style="margin:.15rem 0;color:' + (fait ? C_INK : '#94a3b8') + '">' + t + '</li>'; }
    function ecrirePanneau() {
      var t, attente = 'Lance l\'animation.';
      if (volet === 'trajectoire') {
        t = '<div class="props-label">La trajectoire</div>' +
            '<p style="margin:.2rem 0 .5rem">L\'ensemble des positions successives occupées par le point au cours du mouvement, dans un référentiel donné.</p>' +
            '<div class="props-label">Ici : ' + traj.objet + '</div>' +
            '<p style="margin:.2rem 0 0">' + (depuis('nom') ? 'Sa trajectoire est ' + b(traj.forme) + ' : le mouvement est ' + b(traj.mvt) + '.' : attente) + '</p>';
      } else if (volet === 'vecteur') {
        t = '<div class="props-label">Le vecteur vitesse ' + vec('v') + '<sub>' + ip + '</sub> au point ' + M(ip) + '</div>' +
            '<ul style="margin:.2rem 0 .5rem;padding-left:1.1rem">' +
            coche(depuis('enreg'), b('Point d\'application') + ' : ' + M(ip) + '.') +
            coche(fini('tangente'), b('Direction') + ' : la tangente à la trajectoire en ' + M(ip) + (fini('tangente') ? ', parallèle à la corde ' + M(ip - 1) + M(ip + 1) : '') + '.') +
            coche(depuis('vecteur'), b('Sens') + ' : celui du mouvement.') +
            coche(depuis('valeur'), b('Valeur') + ' : ' + (depuis('valeur') ? 'v<sub>' + ip + '</sub> = ' + b(nb(vit(ip)) + ' ' + MS) + (depuis('vecteur') ? ', soit un vecteur de ' + b(nb1(lcm(ip)) + ' cm') : '') : 'la distance ' + M(ip) + M(ip + 1) + ' divisée par Δt') + '.') +
            '</ul>' +
            '<div class="props-label">La nature du mouvement</div>' +
            '<p style="margin:.2rem 0 0">' + (fini('tous') ? 'Trajectoire ' + (trajNom() === 'rectiligne' ? 'droite' : 'en arc de cercle') + ' ; ' + evolution().constat + ' : ' + b(nature()) + '.' : 'On la donne quand tous les vecteurs sont tracés.') + '</p>';
      } else if (enPoint()) {
        t = '<div class="props-label">La vitesse en un point</div>' +
            '<p style="margin:.2rem 0 .5rem">On l\'assimile à la vitesse moyenne entre ce point et le suivant : v<sub>i</sub> = M<sub>i</sub>M<sub>i+1</sub> ÷ Δt. C\'est une approximation, bonne quand les positions sont proches.</p>' +
            '<div class="props-label">Au point ' + M(ip) + '</div>' +
            '<p style="margin:.2rem 0 0">' + (depuis('calcul') ? M(ip) + M(ip + 1) + ' = ' + nb1(dcm(ip)) + ' cm et Δt = ' + enr.dt + ' ms : v<sub>' + ip + '</sub> = ' + b(nb(vit(ip)) + ' ' + MS) + '.' : attente) + '</p>';
      } else {
        t = '<div class="props-label">La vitesse moyenne</div>' +
            '<p style="margin:.2rem 0 .5rem">v<sub>moy</sub> = d ÷ Δt : la distance parcourue (en m) divisée par la durée du parcours (en s). Elle s\'exprime en ' + MS + '.</p>' +
            '<div class="props-label">Ici : ' + ex.qui + '</div>' +
            '<p style="margin:.2rem 0 0">' + (depuis('calcul') ? nb(ex.d) + ' ' + ex.uD + ' en ' + nb(ex.t) + ' ' + ex.uT + ' : v<sub>moy</sub> ' + egal(vMoy(), 1) + ' ' + b(nb(arr(vMoy(), 1)) + ' ' + uV(ex)) +
              (depuis('conversion') ? ', soit ' + b(nb(arr(vAutre(), 1)) + ' ' + (ex.uD === 'km' ? MS : 'km/h')) : '') + '.' : attente) + '</p>';
      }
      panel.innerHTML = t;
    }

    /* ==================================================================== */
    /* Les animations et les choix                                           */
    /* ==================================================================== */
    var anim = null, chips = { volets: {}, trajs: {}, exs: {}, enrs: {}, pts: {} }, rowTrajs, rowExs, rowEnrs, rowPts, INDICES = ['₀', '₁', '₂', '₃', '₄', '₅'];
    function pose(ph, p) { phase = ph; frac = p; }
    function raz() { pose('repos', 0); refresh(); }
    function marquer() {
      VOLETS.forEach(function (v) { chips.volets[v.cle].className = 'ineq-preset cmv-volet' + (v.cle === volet ? ' active' : ''); });
      TRAJS.forEach(function (x) { chips.trajs[x.cle].className = 'ineq-preset cmv-traj' + (x === traj ? ' active' : ''); });
      EXEMPLES.forEach(function (x) { chips.exs[x.cle].className = 'ineq-preset cmv-ex' + (x === ex ? ' active' : ''); });
      ENREGS.forEach(function (x) { chips.enrs[x.cle].className = 'ineq-preset cmv-enr' + (x === enr ? ' active' : ''); });
      [1, 2, 3, 4].forEach(function (k) { chips.pts[k].className = 'ineq-preset cmv-pt' + (k === ip ? ' active' : ''); chips.pts[k].textContent = enr.lettre + INDICES[k]; });
      var e = volet === 'vecteur' || enPoint();
      rowTrajs.style.display = volet === 'trajectoire' ? '' : 'none';
      rowExs.style.display = volet === 'vitesse' ? '' : 'none';
      rowEnrs.style.display = e ? '' : 'none';
      rowPts.style.display = e ? '' : 'none';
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
    var rowVolets = rangee('cmv-volets');
    VOLETS.forEach(function (v) { pastille(rowVolets, chips.volets, v.cle, v.nom, function () { volet = v.cle; lancer(); }); });
    rowTrajs = rangee('cmv-trajs', 'Trajectoire :');
    TRAJS.forEach(function (x) { pastille(rowTrajs, chips.trajs, x.cle, x.chip, function () { traj = x; lancer(); }); });
    rowExs = rangee('cmv-exs', 'Vitesse :');
    EXEMPLES.forEach(function (x) { pastille(rowExs, chips.exs, x.cle, x.chip, function () { ex = x; lancer(); }); });
    rowEnrs = rangee('cmv-enrs', 'Enregistrement :');
    ENREGS.forEach(function (x) { pastille(rowEnrs, chips.enrs, x.cle, x.chip, function () { enr = x; lancer(); }); });
    rowPts = rangee('cmv-pts', 'Point :');
    [1, 2, 3, 4].forEach(function (k) { pastille(rowPts, chips.pts, k, 'M' + INDICES[k], function () { ip = k; lancer(); }); });
    [rowVolets, rowTrajs, rowExs, rowEnrs, rowPts].forEach(function (r) { mv.extras.appendChild(r); });

    mv.addControls([
      { type: 'button', id: 'rejouer', label: '▶ Rejouer', onClick: lancer }
    ]);
    anim = mv.createAnimator();
    mv.extras.appendChild(panel);
    lancer();
  }
});
