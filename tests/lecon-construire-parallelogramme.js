/*
 * La leçon « Construire un parallélogramme » (5ème), montée avec le VRAI
 * JSXGraph (renderer « no » : toute la logique, aucun dessin).
 *
 * Le point D affiché n'est pas posé d'avance : chaque méthode le CALCULE par sa
 * construction. On vérifie donc, sur une centaine de figures tirées au hasard :
 *   - que les trois méthodes tombent sur le même point, et que ce point fait
 *     bien de ABCD un parallélogramme (diagonales de même milieu) ;
 *   - au compas : D est à la distance BC de A et AB de C, de l'autre côté de
 *     (AC) par rapport à B ; le second croisement D′ est aux mêmes distances,
 *     du côté de B, et ABCD′ est bien un quadrilatère croisé ;
 *   - par les diagonales : O est le milieu de [AC], et B, O, D sont alignés
 *     avec OD = OB ;
 *   - par les parallèles : l'équerre a un vrai angle droit, son bord est posé
 *     sur la droite de départ, et après le glissement il passe par le point
 *     visé en restant parallèle — la règle, elle, n'a pas bougé ;
 *   - que D n'apparaît qu'à la dernière étape de construction, que le panneau
 *     annonce les longueurs mesurées, et que « Précédent » redonne exactement
 *     le même affichage.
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
load('lessons/5eme/construire-parallelogramme.js');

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
var A = nomme('A'), B = nomme('B'), C = nomme('C'), D = nomme('D'), O = nomme('O'), D2 = nomme('D′');
function polygone(n) { return board.objectsList.filter(function (o) { return o.elType === 'polygon' && o.name === n; })[0]; }
var eq1 = polygone('equerre1'), eq2 = polygone('equerre2'), rg1 = polygone('regle1'), rg2 = polygone('regle2');
if (!A || !B || !C || !D || !O || !D2) ko('les points A, B, C, D, O, D′ doivent exister');
if (!eq1 || !eq2 || !rg1 || !rg2) ko('les équerres et les règles doivent exister');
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
function fr(v) { return (Math.round(v * 10) / 10).toString().replace('.', ','); }
function place(a, b, c) {
  A.setPosition(JXG.COORDS_BY_USER, a); B.setPosition(JXG.COORDS_BY_USER, b); C.setPosition(JXG.COORDS_BY_USER, c);
}
function jusqua(n) {
  remiseAZero();
  for (var i = 0; i < n; i++) steps[i].step(1);
  board.update();
}
// deux segments [p ; q] et [r ; s] se coupent-ils franchement ?
function secants(p, q, r, s) {
  var d1 = cross(sub(q, p), sub(r, p)), d2 = cross(sub(q, p), sub(s, p));
  var d3 = cross(sub(s, r), sub(p, r)), d4 = cross(sub(s, r), sub(q, r));
  return d1 * d2 < -1e-9 && d3 * d4 < -1e-9;
}

var graine = 20261224;
function alea() { graine = (graine * 1103515245 + 12345) & 0x7fffffff; return graine / 0x7fffffff; }
function tirage() {
  return [[(alea() * 2 - 1) * 4, (alea() * 2 - 1) * 3], [(alea() * 2 - 1) * 4, (alea() * 2 - 1) * 3],
          [(alea() * 2 - 1) * 4, (alea() * 2 - 1) * 3]];
}
var NB = { 1: 6, 2: 5, 3: 5 }, FIN = 5, nFig = 0;

if (!err.length) try {
  if (!boutons.m1.actif || boutons.m2.actif) ko('au départ, c\'est la méthode ① qui est active');
  if (visible(D)) ko('D est visible avant toute construction');

  for (var k1 = 0; k1 < 130; k1++) {
    var t = tirage();
    if (Math.abs(cross(sub(t[0], t[1]), sub(t[2], t[1]))) < 1.2) continue;
    nFig++;
    var vrai = sub(add(t[0], t[2]), t[1]), trouves = [];

    for (var m = 1; m <= 3; m++) {
      boutons['m' + m].onClick();
      if (steps.length !== NB[m]) ko('méthode ' + m + ' : ' + NB[m] + ' étapes attendues, ' + steps.length);
      place(t[0], t[1], t[2]);
      jusqua(FIN - 1);
      if (visible(D)) ko('méthode ' + m + ' : D apparaît avant la fin de la construction');
      jusqua(FIN);
      if (!visible(D)) ko('méthode ' + m + ' : D n\'apparaît pas à l\'étape ' + FIN);
      var a = xy(A), b = xy(B), c = xy(C), d = xy(D);
      trouves.push(d);
      if (len(sub(d, vrai)) > 1e-7) ko('méthode ' + m + ' : D en ' + d + ' au lieu de ' + vrai);
      // le panneau annonce les longueurs mesurées sur la figure construite
      var att = 'AB = DC = ' + fr(len(sub(c, d))) + ' et BC = AD = ' + fr(len(sub(a, d)));
      if (texte().indexOf(att) < 0) ko('méthode ' + m + ' : le panneau n\'annonce pas « ' + att + ' »');
      if (Math.abs(len(sub(c, d)) - len(sub(a, b))) > 1e-7 || Math.abs(len(sub(a, d)) - len(sub(b, c))) > 1e-7)
        ko('méthode ' + m + ' : côtés opposés inégaux');

      if (m === 1) {
        // D est du côté opposé à B par rapport à (AC)
        if (cross(sub(c, a), sub(d, a)) * cross(sub(c, a), sub(b, a)) >= 0) ko('compas : D est du côté de B');
        jusqua(6);
        var e = xy(D2);
        if (Math.abs(len(sub(e, a)) - len(sub(b, c))) > 1e-7 || Math.abs(len(sub(e, c)) - len(sub(a, b))) > 1e-7)
          ko('compas : D′ n\'est pas sur les deux cercles');
        if (len(sub(e, b)) > 0.05) {
          if (!visible(D2)) ko('compas : D′ n\'est pas montré à l\'étape du piège');
          if (cross(sub(c, a), sub(e, a)) * cross(sub(c, a), sub(b, a)) <= 0) ko('compas : D′ n\'est pas du côté de B');
          if (len(sub(e, d)) < 1e-6) ko('compas : D′ confondu avec D');
          // ABCD′ est croisé : deux côtés opposés se coupent
          if (!secants(a, b, c, e) && !secants(b, c, e, a)) ko('compas : ABCD′ annoncé croisé ne l\'est pas');
          if (!/croisé/.test(texte())) ko('compas : le panneau ne signale pas le quadrilatère croisé');
        }
      }
      if (m === 2) {
        var o = xy(O);
        if (len(sub(o, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2])) > 1e-9) ko('diagonales : O n\'est pas le milieu de [AC]');
        if (Math.abs(cross(sub(o, b), sub(d, b))) > 1e-7) ko('diagonales : B, O, D non alignés');
        if (Math.abs(len(sub(o, d)) - len(sub(o, b))) > 1e-7 || dot(sub(d, o), sub(b, o)) > 0) ko('diagonales : OD ≠ OB, ou D du côté de B');
      }
      if (m === 3) {
        // l'équerre 1 : posée sur (BC), puis glissée jusqu'à A ; la 2 : sur (AB), jusqu'à C
        [[eq1, rg1, 1, b, c, a], [eq2, rg2, 3, b, a, c]].forEach(function (z) {
          var nom = 'équerre ' + (z[2] === 1 ? 1 : 2);
          jusqua(z[2]);                                   // posée
          if (!visible(z[0]) || !visible(z[1])) ko(nom + ' : absente à l\'étape ' + z[2]);
          var s0 = sommets(z[0]), r0 = sommets(z[1]), dir = sub(z[4], z[3]);
          if (Math.abs(dot(sub(s0[1], s0[0]), sub(s0[2], s0[0]))) > 1e-9) ko(nom + ' : pas d\'angle droit');
          if (Math.abs(cross(sub(s0[0], z[3]), dir)) > 1e-7 || Math.abs(cross(sub(s0[1], z[3]), dir)) > 1e-7)
            ko(nom + ' : son bord n\'est pas posé sur la droite de départ');
          jusqua(z[2] + 1);                               // glissée, parallèle tracée
          var s1 = sommets(z[0]), r1 = sommets(z[1]);
          if (Math.abs(cross(sub(s1[1], s1[0]), dir)) > 1e-7) ko(nom + ' : elle a tourné en glissant');
          if (Math.abs(cross(sub(z[5], s1[0]), sub(s1[1], s1[0]))) > 1e-7) ko(nom + ' : après glissement, son bord ne passe pas par le point visé');
          // le point visé est SUR le bord, pas sur son prolongement
          var tt = dot(sub(z[5], s1[0]), sub(s1[1], s1[0])) / dot(sub(s1[1], s1[0]), sub(s1[1], s1[0]));
          if (tt < 0 || tt > 1) ko(nom + ' : le point visé est hors du bord de l\'équerre');
          // elle a glissé le long de la règle : déplacement perpendiculaire à la droite de départ
          if (Math.abs(dot(sub(s1[0], s0[0]), dir)) > 1e-7) ko(nom + ' : elle n\'a pas glissé le long de la règle');
          for (var q = 0; q < 4; q++) if (len(sub(r0[q], r1[q])) > 1e-9) ko(nom + ' : la règle a bougé');
          // la règle est contre l'autre bord de l'équerre, sur toute la course
          if (Math.abs(cross(sub(r0[1], r0[0]), sub(s0[2], s0[0]))) > 1e-9) ko(nom + ' : la règle n\'est pas le long de l\'équerre');
        });
        jusqua(FIN);
        if (visible(eq1) || visible(eq2)) ko('parallèles : une équerre reste à la fin');
      }
    }
    if (len(sub(trouves[0], trouves[1])) > 1e-7 || len(sub(trouves[1], trouves[2])) > 1e-7) ko('les trois méthodes ne donnent pas le même D');
  }
  if (nFig < 90) ko('trop peu de figures tirées : ' + nFig);

  /* Le losange : AB = BC, le second croisement est B lui-même. */
  boutons.m1.onClick(); place([-4, -2], [1, -2], [4, 2]); jusqua(6);
  if (visible(D2)) ko('losange : D′ est montré alors qu\'il est confondu avec B');
  if (!/B lui-même/.test(texte())) ko('losange : le panneau ne dit pas que le second croisement est B');
  if (/croisé/.test(texte())) ko('losange : le panneau parle encore d\'un quadrilatère croisé');

  /* Trois points alignés : pas de construction. */
  place([-4, 0], [0, 0], [3, 0]); jusqua(5);
  if (visible(D)) ko('points alignés : D est affiché');
  if (!/presque alignés/.test(texte())) ko('points alignés : le panneau ne le dit pas');

  /* Le glissement des sommets accroche le quadrillage. */
  boutons.m2.onClick(); place([-4, -2], [1, -2], [3, 1.5]); jusqua(5);
  A.setPosition(JXG.COORDS_BY_USER, [-3.62, -1.21]); A.triggerEventHandlers(['drag'], [{}]); board.update();
  if (len(sub(xy(A), [-3.5, -1])) > 1e-9) ko('aimantation : A en ' + xy(A) + ' au lieu de (−3,5 ; −1)');
  if (len(sub(xy(D), sub(add(xy(A), xy(C)), xy(B)))) > 1e-7) ko('après glissement, D ne suit pas');

  /* « Précédent » : rejouer les mêmes étapes redonne le même affichage. */
  [1, 2, 3].forEach(function (m) {
    boutons['m' + m].onClick(); place([-4, -2], [1, -2], [3, 1.5]);
    for (var n = 0; n <= NB[m]; n++) {
      jusqua(n); var avant = texte() + '|' + xy(D) + '|' + visible(D);
      jusqua(NB[m]); jusqua(n);
      if (texte() + '|' + xy(D) + '|' + visible(D) !== avant) ko('méthode ' + m + ', étape ' + n + ' : le rejeu ne redonne pas le même affichage');
    }
    if (!boutons['m' + m].actif) ko('le bouton de la méthode ' + m + ' n\'est pas marqué actif');
  });
} catch (e) { ko('le contrôle plante : ' + e + (e.stack ? ' — ' + String(e.stack).split('\n').slice(0, 3).join(' / ') : '')); }

if (erreursConsole.length) ko('erreurs console : ' + erreursConsole.slice(0, 3).join(' | '));
if (err.length) { print('ÉCHECS :'); err.forEach(function (m) { print('  - ' + m); }); }
else print('Construire un parallélogramme : ' + nFig + ' figures, trois méthodes, un seul point D — vérifié avec le vrai JSXGraph.');
