/*
 * La leçon « Le parallélogramme : propriétés et aire » (5ème), montée avec le
 * VRAI JSXGraph (renderer « no » : toute la logique, aucun dessin).
 *
 * Ce qu'on vérifie, sur plus de mille figures tirées au hasard puis sur les
 * figures remarquables :
 *   - D se place bien : côtés opposés parallèles et égaux, diagonales qui se
 *     coupent en leur milieu, et le demi-tour pose ABC sur CDA ;
 *   - le découpage : la hauteur est perpendiculaire à la base, son pied est sur
 *     la base, le triangle glissé et le reste forment un vrai rectangle de
 *     même aire que le parallélogramme, et cette aire vaut base × hauteur ;
 *   - quand le découpage est impossible (rectangle, figure trop penchée), la
 *     leçon ne dessine pas de morceau et le dit ;
 *   - l'aimantation fabrique de VRAIS rectangles, losanges et carrés ;
 *   - le panneau dit la même chose que la figure, et « Précédent » redonne
 *     exactement le même affichage.
 */
var window = this;
window.setTimeout = function (f) { return 0; };
window.clearTimeout = function () {};
window.requestAnimationFrame = function (f) { return 0; };
window.addEventListener = function () {};
window.removeEventListener = function () {};
window.navigator = { userAgent: 'jsc', platform: 'mac' };
window.location = { hash: '', href: '' };
window.innerWidth = 1200; window.innerHeight = 800;
window.devicePixelRatio = 1;

/* ------------------------------------------------------------------ */
/* Un DOM de poche, juste assez fidèle pour JSXGraph et fiches.js      */
/* ------------------------------------------------------------------ */
var parId = {};
function fauxEl(tag) {
  var e = {
    tagName: String(tag).toUpperCase(), nodeName: String(tag).toUpperCase(),
    className: '', _id: '', _html: '', children: [], childNodes: [], style: {},
    dataset: {}, attributes: {}, ownerDocument: null, parentNode: null,
    offsetWidth: 220, offsetHeight: 170, clientWidth: 220, clientHeight: 170,
    scrollLeft: 0, scrollTop: 0, offsetLeft: 0, offsetTop: 0,
    classList: {
      add: function () {}, remove: function () {}, toggle: function () {},
      contains: function () { return false; }
    },
    appendChild: function (c) { c.parentNode = this; this.children.push(c); this.childNodes.push(c); return c; },
    removeChild: function (c) { var i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; },
    insertBefore: function (c) { this.children.unshift(c); return c; },
    setAttribute: function (k, v) { this.attributes[k] = v; if (k === 'id') this.id = v; },
    getAttribute: function (k) { return this.attributes[k]; },
    removeAttribute: function (k) { delete this.attributes[k]; },
    setAttributeNS: function (ns, k, v) { this.attributes[k] = v; },
    hasAttribute: function (k) { return k in this.attributes; },
    getBoundingClientRect: function () { return { left: 0, top: 0, width: 220, height: 170, right: 220, bottom: 170 }; },
    getContext: function () { return { measureText: function () { return { width: 10 }; }, save: function () {}, restore: function () {} }; },
    querySelector: function () { return null; },
    querySelectorAll: function () { return []; },
    getElementsByTagName: function () { return []; },
    addEventListener: function () {}, removeEventListener: function () {},
    focus: function () {}, blur: function () {}
  };
  e.style.setProperty = function () {};
  Object.defineProperty(e, 'id', {
    get: function () { return e._id; },
    set: function (v) { if (e._id) delete parId[e._id]; e._id = v; if (v) parId[v] = e; }
  });
  Object.defineProperty(e, 'innerHTML', {
    get: function () { return e._html; },
    set: function (v) { e._html = v; e.children = []; e.childNodes = []; }
  });
  Object.defineProperty(e, 'firstChild', { get: function () { return e.children[0] || null; } });
  Object.defineProperty(e, 'textContent', {
    get: function () { return e._txt || ''; }, set: function (v) { e._txt = v; }
  });
  return e;
}
var body = fauxEl('body');
body.classList.add = function () {};
var document = {
  createElement: fauxEl,
  createElementNS: function (ns, tag) { return fauxEl(tag); },
  createTextNode: function (t) { var e = fauxEl('#text'); e.textContent = t; return e; },
  getElementById: function (id) { return parId[id] || null; },
  getElementsByTagName: function () { return []; },
  querySelector: function () { return null; },
  querySelectorAll: function () { return []; },
  addEventListener: function () {}, removeEventListener: function () {},
  body: body, documentElement: fauxEl('html'),
  activeElement: null
};
window.document = document;

/* Le conteneur que fiches.js remplit. */
var conteneur = fauxEl('div'); conteneur.id = 'lesson-fiche';

/* ------------------------------------------------------------------ */
/* Le vrai JSXGraph, sans dessin                                       */
/* ------------------------------------------------------------------ */
load('vendor/jsxgraphcore.js');
if (typeof JXG === 'undefined') { print('ÉCHEC : JSXGraph ne se charge pas sous jsc.'); throw new Error('JSXGraph'); }
window.JXG = JXG;
var initBoardVrai = JXG.JSXGraph.initBoard;
JXG.JSXGraph.initBoard = function (id, opts) {
  opts = opts || {};
  opts.renderer = 'no';
  return initBoardVrai.call(JXG.JSXGraph, id, opts);
};


/* ------------------------------------------------------------------ */
/* Le moteur, puis la leçon                                            */
/* ------------------------------------------------------------------ */
var erreursConsole = [];
var console = { log: function () {}, warn: function () {}, error: function (m) { erreursConsole.push(String(m)); } };
load('js/app.js');
var LECON = null;
var registerVrai = MathsView.register;
MathsView.register = function (l) { LECON = l; registerVrai(l); };
load('lessons/5eme/parallelogramme.js');

var err = [];
function ko(m) { if (err.length < 15) err.push(m); }

var boardEl = fauxEl('div'); boardEl.id = 'board-test';
var extras = fauxEl('div'); extras.id = 'lesson-extras';
var opts = {}; for (var k in LECON.board) opts[k] = LECON.board[k];
var board = JXG.JSXGraph.initBoard('board-test', opts);

var steps = null, remiseAZero = null, boutons = {};
function fauxBouton() {
  var b = { actif: false };
  b.classList = { toggle: function (c, v) { if (c === 'active') b.actif = !!v; } };
  return b;
}
var mv = {
  hideBoard: function () {}, typeset: function () {}, onCleanup: function () {},
  extras: extras,
  addControls: function (specs) {
    var r = {};
    specs.forEach(function (s) { r[s.id] = fauxBouton(); r[s.id].onClick = s.onClick; boutons[s.id] = r[s.id]; });
    return r;
  },
  createAnimator: function () { return { cancel: function () {},
    runSteps: function (s, r) { steps = s; remiseAZero = r; } }; }
};
try { LECON.setup(board, mv); }
catch (e) { ko('setup() plante : ' + e + (e.stack ? ' — ' + String(e.stack).split('\n')[0] : '')); }
if (!steps) ko('runSteps jamais appelé : setup() s\'est arrêté avant l\'animation');

/* ------------------------------------------------------------------ */
/* Lire la figure                                                      */
/* ------------------------------------------------------------------ */
function nomme(n) { return board.objectsList.filter(function (o) { return o.elType === 'point' && o.name === n; })[0]; }
var A = nomme('A'), B = nomme('B'), C = nomme('C'), D = nomme('D'), O = nomme('O');
function polygone(n) { return board.objectsList.filter(function (o) { return o.elType === 'polygon' && o.name === n; })[0]; }
var pFantome = polygone('demi-tour'), pReste = polygone('reste'), pMorceau = polygone('morceau'), pMoitie = polygone('moitie');
if (!A || !B || !C || !D || !O) ko('les points A, B, C, D, O doivent exister');
if (!pFantome || !pReste || !pMorceau || !pMoitie) ko('les polygones demi-tour, reste, morceau, moitie doivent exister');
var panneau = extras.children.filter(function (e) { return e.className === 'props-panel'; })[0];
if (!panneau) ko('le panneau doit être ajouté sous la figure');

function xy(p) { return [p.X(), p.Y()]; }
function sommets(poly) { return poly.vertices.slice(0, poly.vertices.length - 1).map(xy); }
function visible(o) { return o.visProp.visible === true; }
function texte() { return panneau.innerHTML.replace(/<\/div>/g, '\n').replace(/<[^>]+>/g, ''); }
function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
function add(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
function dot(a, b) { return a[0] * b[0] + a[1] * b[1]; }
function cross(a, b) { return a[0] * b[1] - a[1] * b[0]; }
function len(a) { return Math.hypot(a[0], a[1]); }
function pres(a, b, e) { return len(sub(a, b)) < (e || 1e-9); }
function airePoly(p) {
  var s = 0;
  for (var i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1]; }
  return Math.abs(s) / 2;
}
function fr(v) { return (Math.round(v * 10) / 10).toString().replace('.', ','); }
function place(a, b, c) {
  A.setPosition(JXG.COORDS_BY_USER, a); B.setPosition(JXG.COORDS_BY_USER, b); C.setPosition(JXG.COORDS_BY_USER, c);
}
// Joue les étapes 0..n-1 du volet courant, jusqu'au bout de chacune.
function jusqua(n) {
  remiseAZero();
  for (var i = 0; i < n; i++) { steps[i].step(1); if (steps[i].after) steps[i].after(); }
  board.update();
}
function glisser(pt, pos) {
  pt.setPosition(JXG.COORDS_BY_USER, pos);
  pt.triggerEventHandlers(['drag'], [{}]);
  board.update();
}

var graine = 20261223;
function alea() { graine = (graine * 1103515245 + 12345) & 0x7fffffff; return graine / 0x7fffffff; }
function tirage() {
  return [[(alea() * 2 - 1) * 4, (alea() * 2 - 1) * 3], [(alea() * 2 - 1) * 4, (alea() * 2 - 1) * 3],
          [(alea() * 2 - 1) * 4, (alea() * 2 - 1) * 3]];
}

if (!err.length) try {
  /* ---------------------------------------------------------------- */
  /* 1. Volet 1 : ABCD est toujours un parallélogramme                 */
  /* ---------------------------------------------------------------- */
  if (steps.length !== 5) ko('volet 1 : 5 étapes attendues, ' + steps.length);
  var n1 = 0;
  jusqua(4);
  for (var k1 = 0; k1 < 800; k1++) {
    var t = tirage();
    if (Math.abs(cross(sub(t[0], t[1]), sub(t[2], t[1]))) < 1) continue;
    n1++;
    place(t[0], t[1], t[2]);
    steps[3].step(1); board.update();            // le demi-tour terminé, sur cette figure
    var a = xy(A), b = xy(B), c = xy(C), d = xy(D), o = xy(O);
    if (Math.abs(cross(sub(b, a), sub(c, d))) > 1e-9) ko('(AB) et (DC) ne sont pas parallèles');
    if (Math.abs(cross(sub(c, b), sub(d, a))) > 1e-9) ko('(BC) et (AD) ne sont pas parallèles');
    if (Math.abs(len(sub(b, a)) - len(sub(c, d))) > 1e-9) ko('AB ≠ DC');
    if (Math.abs(len(sub(c, b)) - len(sub(d, a))) > 1e-9) ko('BC ≠ AD');
    if (!pres(o, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]) || !pres(o, [(b[0] + d[0]) / 2, (b[1] + d[1]) / 2]))
      ko('O n\'est pas le milieu des deux diagonales');
    // le demi-tour terminé pose A sur C, B sur D, C sur A
    var f = sommets(pFantome);
    if (!pres(f[0], c) || !pres(f[1], d) || !pres(f[2], a)) ko('le demi-tour ne pose pas ABC sur CDA');
    if (!visible(pFantome)) ko('le triangle du demi-tour doit être visible à l\'étape 4');
    if (visible(pMorceau) || visible(pReste) || visible(pMoitie)) ko('volet 1 : rien du volet 2 ne doit être visible');
    // les longueurs écrites sont celles de la figure
    var tx = texte();
    if (tx.indexOf('AB = DC = ' + fr(len(sub(b, a)))) < 0) ko('panneau : AB = DC = ' + fr(len(sub(b, a))) + ' attendu');
    if (tx.indexOf('OA = OC = ' + fr(len(sub(a, o)))) < 0) ko('panneau : OA = OC = ' + fr(len(sub(a, o))) + ' attendu');
  }
  // à mi-parcours, le demi-tour est un quart de tour : OA' ⟂ OA et OA' = OA
  place([-4, -2], [2, -2], [4, 2]);
  remiseAZero(); steps[0].step(1); steps[1].step(1); steps[2].step(1); steps[3].step(0.5); board.update();
  var fm = sommets(pFantome), oo = xy(O);
  if (Math.abs(dot(sub(fm[0], oo), sub(xy(A), oo))) > 1e-9 || Math.abs(len(sub(fm[0], oo)) - len(sub(xy(A), oo))) > 1e-9)
    ko('à mi-course le demi-tour doit être un quart de tour autour de O');

  /* ---------------------------------------------------------------- */
  /* 2. Volet 2 : le découpage donne un rectangle de même aire         */
  /* ---------------------------------------------------------------- */
  boutons.v2.onClick();
  if (steps.length !== 6) ko('volet 2 : 6 étapes attendues, ' + steps.length);
  if (!boutons.v2.actif || boutons.v1.actif) ko('le bouton du volet 2 doit être le seul allumé');
  var n2 = 0, vus = { gauche: 0, droite: 0, dehors: 0 };
  jusqua(5);
  for (var k2 = 0; k2 < 800; k2++) {
    var t2 = tirage();
    if (Math.abs(cross(sub(t2[0], t2[1]), sub(t2[2], t2[1]))) < 1) continue;
    n2++;
    place(t2[0], t2[1], t2[2]);
    steps[4].step(1); board.update();            // triangle glissé, formule écrite
    var a2 = xy(A), b2 = xy(B), c2 = xy(C), d2 = xy(D);
    var u = sub(b2, a2), tt = dot(sub(d2, a2), u) / dot(u, u);
    var S = airePoly([a2, b2, c2, d2]), base = len(u), haut = Math.abs(cross(u, sub(d2, a2))) / base;
    if (Math.abs(base * haut - S) > 1e-9) ko('base × hauteur ≠ aire');
    var cas = tt > 0 && tt <= 1 ? 'gauche' : tt < 0 && tt >= -1 ? 'droite' : 'dehors';
    vus[cas]++;
    var tx2 = texte();
    if (cas === 'dehors') {
      if (visible(pMorceau) || visible(pReste)) ko('figure trop penchée : aucun morceau ne doit être dessiné');
      if (tx2.indexOf('trop penché') < 0) ko('figure trop penchée : le panneau doit le dire');
      if (tx2.indexOf('en dehors de [AB]') < 0) ko('pied hors de la base : le panneau doit le dire');
    } else {
      if (!visible(pMorceau) || !visible(pReste)) ko('les deux morceaux doivent être visibles');
      var m = sommets(pMorceau), r = sommets(pReste);
      // le rectangle final : pied, pied + base, C, D
      var H = add(a2, [u[0] * tt, u[1] * tt]), H2 = add(H, u), rect = [H, H2, c2, d2];
      for (var i = 0; i < 4; i++) {
        var p0 = rect[i], p1 = rect[(i + 1) % 4], p2 = rect[(i + 2) % 4];
        if (Math.abs(dot(sub(p1, p0), sub(p2, p1))) > 1e-9) ko('la figure obtenue n\'est pas un rectangle');
      }
      if (Math.abs(airePoly(rect) - S) > 1e-9) ko('le rectangle n\'a pas l\'aire du parallélogramme');
      if (Math.abs(airePoly(m) + airePoly(r) - S) > 1e-9) ko('morceau + reste ≠ aire : ' + cas);
      // le triangle glissé est arrivé DANS le rectangle, et le reste y est aussi :
      // les deux morceaux le remplissent sans dépasser (leurs aires font le compte)
      var e1 = sub(H2, H), e2 = sub(d2, H);
      m.concat(r).forEach(function (s) {
        var x = dot(sub(s, H), e1) / dot(e1, e1), y = dot(sub(s, H), e2) / dot(e2, e2);
        if (x < -1e-9 || x > 1 + 1e-9 || y < -1e-9 || y > 1 + 1e-9) ko('un morceau dépasse du rectangle (' + cas + ')');
      });
      // et il a un angle droit : c'est bien le long de la hauteur qu'on a coupé
      if (Math.abs(dot(sub(m[0], m[1]), sub(m[2], m[1]))) > 1e-9) ko('le triangle découpé n\'a pas d\'angle droit au pied');
      if (tx2.indexOf('découpe le triangle ' + (cas === 'droite' ? 'BHC' : 'AHD')) < 0) ko('panneau : mauvais triangle nommé (' + cas + ')');
      if (tx2.indexOf('h = ' + (cas === 'droite' ? 'C' : 'D') + 'H = ' + fr(haut)) < 0) ko('panneau : hauteur mal écrite (' + cas + ')');
    }
    if (tx2.indexOf('Aire = base × hauteur') < 0) ko('la formule doit être écrite dans tous les cas');
    if (tx2.indexOf('≈ ' + fr(S)) < 0 && tx2.indexOf('= ' + fr(S)) < 0) ko('panneau : aire ' + fr(S) + ' attendue — ' + tx2.split('\n').filter(function (l) { return /Aire =/.test(l); })[0]);
    // dernière étape : le triangle ABD vaut la moitié, et le découpage a disparu
    steps[5].step(1); board.update();
    var mo = sommets(pMoitie);
    if (Math.abs(airePoly(mo) - S / 2) > 1e-9) ko('le triangle ABD ne vaut pas la moitié');
    if (!visible(pMoitie) || visible(pMorceau)) ko('étape 6 : seul le triangle moitié doit rester');
  }
  if (vus.gauche < 60 || vus.droite < 60 || vus.dehors < 60) ko('les trois cas doivent être couverts : ' + JSON.stringify(vus));

  /* ---------------------------------------------------------------- */
  /* 3. Les figures de départ, et les nombres qui tombent juste        */
  /* ---------------------------------------------------------------- */
  boutons.quelconque.onClick(); jusqua(6);
  var tq = texte();
  if (tq.indexOf('Aire = base × hauteur = 6 × 4 = 24') < 0) ko('figure de départ : « 6 × 4 = 24 » attendu');
  if (tq.indexOf('(base × hauteur) ÷ 2 = 12') < 0) ko('figure de départ : triangle = 12 attendu');
  if (tq.indexOf('n\'est pas le côté penché (BC = 4,5)') < 0) ko('figure de départ : la mise en garde sur le côté penché manque');
  boutons.rectangle.onClick(); jusqua(5);
  if (texte().indexOf('rien à découper') < 0 || visible(pMorceau)) ko('rectangle : rien à découper, et aucun morceau dessiné');
  if (texte().indexOf('= 7 × 4 = 28') < 0) ko('rectangle : 7 × 4 = 28 attendu');
  // une demi-unité : le produit s'écrit avec deux décimales, sans « ≈ »
  place([-4, -2], [2.5, -2], [4, 1.5]); jusqua(5);
  if (texte().indexOf('= 6,5 × 3,5 = 22,75') < 0) ko('6,5 × 3,5 = 22,75 attendu : ' + texte().split('\n').filter(function (l) { return /Aire =/.test(l); })[0]);

  boutons.v1.onClick();
  [['quelconque', 'Parallélogramme'], ['rectangle', 'Rectangle'], ['losange', 'Losange'], ['carre', 'Carré']].forEach(function (c) {
    boutons[c[0]].onClick(); jusqua(5);
    var titre = texte().split('\n')[0];
    if (titre.indexOf(c[1]) !== 0) ko('bouton ' + c[0] + ' : titre « ' + titre + ' »');
    ['quelconque', 'rectangle', 'losange', 'carre'].forEach(function (f) {
      if (boutons[f].actif !== (f === c[0])) ko('bouton ' + c[0] + ' : seul ce bouton doit être allumé');
    });
    var tc = texte();
    var memeLong = tc.indexOf('même longueur (AC = BD') >= 0, perp = tc.indexOf('diagonales perpendiculaires') >= 0;
    if (memeLong !== (c[0] === 'rectangle' || c[0] === 'carre')) ko(c[0] + ' : diagonales de même longueur mal annoncées');
    if (perp !== (c[0] === 'losange' || c[0] === 'carre')) ko(c[0] + ' : diagonales perpendiculaires mal annoncées');
    // et c'est vrai sur la figure
    var ac = len(sub(xy(C), xy(A))), bd = len(sub(xy(D), xy(B)));
    if (memeLong && Math.abs(ac - bd) > 1e-9) ko(c[0] + ' : AC ≠ BD sur la figure');
    if (perp && Math.abs(dot(sub(xy(C), xy(A)), sub(xy(D), xy(B)))) > 1e-9) ko(c[0] + ' : diagonales non perpendiculaires sur la figure');
  });

  /* ---------------------------------------------------------------- */
  /* 4. L'aimantation fabrique de vraies figures remarquables          */
  /* ---------------------------------------------------------------- */
  function droitEnB() { return Math.abs(dot(sub(xy(A), xy(B)), sub(xy(C), xy(B)))); }
  function ecartCotes() { return Math.abs(len(sub(xy(A), xy(B))) - len(sub(xy(C), xy(B)))); }
  function titre() { return texte().split('\n')[0]; }
  // C lâché près de la perpendiculaire en B : rectangle
  place([-4, -2], [2, -1], [0, 0]); glisser(C, [1.45, 2.6]);
  if (droitEnB() > 1e-9 || titre().indexOf('Rectangle') !== 0) ko('aimantation : rectangle attendu en glissant C (' + titre() + ')');
  // A lâché près du cercle de centre B : losange
  place([0, 0], [2, -1], [5, 3]); glisser(A, [-2.9, -0.9]);
  if (ecartCotes() > 1e-9 || titre().indexOf('Losange') !== 0) ko('aimantation : losange attendu en glissant A (' + titre() + ')');
  // B lâché près du cercle de diamètre [AC] : rectangle ; près de la médiatrice : losange
  place([-4, 0], [0, 0], [4, 0.5]); glisser(B, [2.9, -2.9]);
  if (droitEnB() > 1e-9 || titre().indexOf('Rectangle') !== 0) ko('aimantation : rectangle attendu en glissant B (' + titre() + ')');
  place([-4, 0], [0, 0], [4, 1]); glisser(B, [0.6, -1.9]);
  if (ecartCotes() > 1e-9 || titre().indexOf('Losange') !== 0) ko('aimantation : losange attendu en glissant B (' + titre() + ')');
  // C lâché près du coin du carré
  place([-3, -2], [1, -1], [0, 0]); glisser(C, [0.1, 3.1]);
  if (droitEnB() > 1e-9 || ecartCotes() > 1e-9 || titre().indexOf('Carré') !== 0) ko('aimantation : carré attendu (' + titre() + ')');
  // loin de tout : le nœud de quadrillage le plus proche
  place([-4, -2], [2, -2], [4, 2]); glisser(C, [5.13, 1.31]);
  if (!pres(xy(C), [5, 1.5])) ko('quadrillage : C attendu en (5 ; 1,5), obtenu ' + xy(C));
  if (titre() !== 'Parallélogramme') ko('quadrillage : parallélogramme quelconque attendu (' + titre() + ')');
  // presque alignés : la leçon le dit
  place([-4, -2], [0, -2], [4, -2]); glisser(C, [4, -1.9]);
  if (texte().indexOf('presque alignés') < 0) ko('points alignés : le panneau doit le dire');

  /* ---------------------------------------------------------------- */
  /* 5. « Précédent » : le rejeu redonne exactement le même affichage  */
  /* ---------------------------------------------------------------- */
  function etat() {
    return panneau.innerHTML + '§' + board.objectsList.map(function (o) { return visible(o) ? 1 : 0; }).join('') +
      '§' + sommets(pFantome).concat(sommets(pMorceau)).map(function (p) { return p.map(function (v) { return v.toFixed(9); }).join(','); }).join(';');
  }
  ['v1', 'v2'].forEach(function (v) {
    place([-4, -2], [2, -2], [4, 2]);
    boutons[v].onClick();
    var refsEtat = [];
    remiseAZero();
    steps.forEach(function (s) { s.step(1); board.update(); refsEtat.push(etat()); });
    for (var cible = steps.length; cible >= 1; cible--) {
      remiseAZero();
      for (var j = 0; j < cible; j++) { steps[j].step(0.3); steps[j].step(1); }
      board.update();
      if (etat() !== refsEtat[cible - 1]) ko(v + ' : revenir à l\'étape ' + cible + ' ne redonne pas le même affichage');
    }
    // chaque étape se joue aussi image par image, sans exception
    remiseAZero();
    steps.forEach(function (s) { [0, 0.25, 0.5, 0.75, 1].forEach(function (p) { s.step(p); board.update(); }); });
  });
} catch (e) { ko('exception : ' + e + (e.stack ? ' — ' + String(e.stack).split('\n').slice(0, 3).join(' / ') : '')); }
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Parallélogramme : ' + n1 + ' + ' + n2 + ' figures (' + JSON.stringify(vus).replace(/"/g, '') + ') — côtés, diagonales, demi-tour, découpage en rectangle de même aire, aimantation et rejeu vérifiés avec le vrai JSXGraph.');
