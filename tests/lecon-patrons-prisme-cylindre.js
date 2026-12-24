/*
 * La leçon « Patrons du prisme droit et du cylindre » (5ème), montée avec le
 * VRAI JSXGraph (renderer « no » : toute la logique, aucun dessin).
 *
 * Le patron est relu tel qu'il est DESSINÉ, à plat puis plié :
 *   - à plat (vraie grandeur) : autant de rectangles que la base a de côtés,
 *     tous de la hauteur du prisme, de largeurs égales aux côtés de la base ;
 *     deux bases superposables, de part et d'autre, sans chevauchement ;
 *     pour le cylindre, le rectangle mesure 2 × π × le rayon du disque dessiné ;
 *   - plié : les deux bords de couture se confondent, chaque sommet des bases
 *     tombe sur un coin des rectangles, chaque arête est tracée une seule fois,
 *     et le pavé a exactement trois arêtes cachées ; le cylindre fermé est bordé
 *     de deux ellipses, celle du bas à moitié en pointillés ;
 *   - le pliage est continu, et la figure ne sort jamais du cadre ;
 *   - les faux patrons se trahissent par la géométrie (trou, bases confondues),
 *     et le verdict n'est annoncé qu'à la dernière étape ;
 *   - curseurs et « Précédent » redonnent exactement le même dessin.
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
load('lessons/5eme/patrons-prisme-cylindre.js');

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
    specs.forEach(function (s) { r[s.id] = fauxBouton(); r[s.id].onClick = s.onClick; r[s.id].onInput = s.onInput; boutons[s.id] = r[s.id]; });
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
function courbe(n) { return board.objectsList.filter(function (o) { return o.elType === 'curve' && o.name === n; })[0]; }
var NOMS = ['face0', 'face1', 'face2', 'face3', 'face4', 'surface', 'base0', 'base1', 'generatrices', 'cache', 'plein',
            'couleur0', 'couleur1', 'couleur2', 'couleur3', 'couleur4', 'coutureCachee', 'couture', 'rayon', 'barre'];
var C = {};
NOMS.forEach(function (n) { C[n] = courbe(n); if (!C[n]) ko('courbe absente : ' + n); });
var panneau = extras.children.filter(function (e) { return e.className === 'props-panel'; })[0];
if (!panneau) ko('le panneau doit être ajouté sous la figure');

function visible(o) { return o.visProp.visible !== false; }
function texte() { return panneau.innerHTML.replace(/<\/div>/g, '\n').replace(/<[^>]+>/g, ''); }
function pts(n) { var c = C[n]; c.updateDataArray(); return c.dataX.map(function (x, i) { return [x, c.dataY[i]]; }); }
function poly(n) { return pts(n).slice(0, -1); }                 // contour fermé, sans le point répété
function segs(n) {                                               // les morceaux séparés par des NaN
  var r = [], cur = [];
  pts(n).forEach(function (p) { if (isNaN(p[0])) { if (cur.length > 1) r.push(cur); cur = []; } else cur.push(p); });
  if (cur.length > 1) r.push(cur);
  return r;
}
function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
function cotes(P) { return P.map(function (p, i) { return dist(p, P[(i + 1) % P.length]); }); }
function tri(a) { return a.slice().sort(function (x, y) { return x - y; }); }
function memes(a, b, tol) { a = tri(a); b = tri(b); return a.length === b.length && a.every(function (v, i) { return Math.abs(v - b[i]) < (tol || 1e-9); }); }
function boite(P) {
  var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
  return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) };
}
function jusqua(n) { remiseAZero(); for (var i = 0; i < n; i++) steps[i].step(1); board.update(); }
function plie(v) { boutons.pli.onInput(v); board.update(); }
function empreinte() {
  return NOMS.map(function (n) { return n + ':' + visible(C[n]) + ':' + pts(n).map(function (p) { return p[0].toFixed(6) + ',' + p[1].toFixed(6); }).join(' '); }).join('|') + '#' + texte();
}
// tout ce qui est tracé reste dans le cadre
var BB = [-8.5, 6.4, 8.5, -6.35];
function dansLeCadre(quoi) {
  NOMS.forEach(function (n) {
    if (!visible(C[n])) return;
    pts(n).forEach(function (p) {
      if (isNaN(p[0]) && isNaN(p[1])) return;
      if (!isFinite(p[0]) || !isFinite(p[1])) ko(quoi + ' : point non fini dans ' + n);
      else if (p[0] < BB[0] + 0.05 || p[0] > BB[2] - 0.05 || p[1] > BB[1] - 0.05 || p[1] < BB[3] + 0.05) ko(quoi + ' : ' + n + ' sort du cadre en ' + p[0].toFixed(2) + ' ; ' + p[1].toFixed(2));
    });
  });
  board.objectsList.forEach(function (o) {
    if (o.elType !== 'text' || o.visProp.visible !== true) return;
    var x = o.X(), y = o.Y();
    if (x < BB[0] + 0.5 || x > BB[2] - 0.5 || y > BB[1] - 0.2 || y < BB[3] + 0.2) ko(quoi + ' : une étiquette sort du cadre en ' + x.toFixed(2) + ' ; ' + y.toFixed(2));
  });
}

var ZOOM = 1.2, K = 0.5;
var N_COTES = { pave: 4, triangle: 3, trapeze: 4, pentagone: 5 };
var nCas = 0;

function controlePrisme(nom, n, h) {
  nCas++;
  var quoi = nom + ' h=' + h, j;
  /* --- à plat --- */
  jusqua(0);
  if (visible(C.surface)) ko(quoi + ' : la surface du cylindre est affichée');
  var larg = [], x0 = Infinity, x1 = -Infinity, yBas, yHaut;
  for (j = 0; j < 5; j++) {
    if (visible(C['face' + j]) !== (j < n)) ko(quoi + ' : ' + n + ' rectangles attendus');
    if (j >= n) continue;
    var b = boite(poly('face' + j)), Q = poly('face' + j);
    if (Q.length !== 4) ko(quoi + ' : la face ' + j + ' n\'est pas un quadrilatère');
    // un vrai rectangle, droit, de la hauteur du prisme
    Q.forEach(function (p) { if (Math.min(Math.abs(p[0] - b.x0), Math.abs(p[0] - b.x1)) > 1e-9 || Math.min(Math.abs(p[1] - b.y0), Math.abs(p[1] - b.y1)) > 1e-9) ko(quoi + ' : face ' + j + ' pas rectangulaire à plat'); });
    if (Math.abs((b.y1 - b.y0) / ZOOM - h) > 1e-9) ko(quoi + ' : face ' + j + ' de hauteur ' + (b.y1 - b.y0) / ZOOM);
    larg.push((b.x1 - b.x0) / ZOOM); x0 = Math.min(x0, b.x0); x1 = Math.max(x1, b.x1); yBas = b.y0; yHaut = b.y1;
  }
  var total = larg.reduce(function (a, v) { return a + v; }, 0);
  if (Math.abs((x1 - x0) / ZOOM - total) > 1e-9) ko(quoi + ' : les rectangles ne sont pas bout à bout');
  if (Math.abs(x0 + x1) > 1e-9) ko(quoi + ' : le patron n\'est pas centré');
  var B0 = poly('base0'), B1 = poly('base1');
  if (B0.length !== n || B1.length !== n) ko(quoi + ' : les bases doivent avoir ' + n + ' côtés');
  var c0 = cotes(B0).map(function (v) { return v / ZOOM; }), c1 = cotes(B1).map(function (v) { return v / ZOOM; });
  if (!memes(c0, c1)) ko(quoi + ' : les deux bases ne sont pas superposables');
  if (!memes(c0, larg)) ko(quoi + ' : largeurs ' + larg.map(function (v) { return v.toFixed(2); }) + ' ≠ côtés de la base ' + c0.map(function (v) { return v.toFixed(2); }));
  if (!new RegExp(n + ' rectangles|6 rectangles').test(texte())) ko(quoi + ' : le panneau n\'annonce pas ' + n + ' rectangles');
  dansLeCadre(quoi + ' à plat');

  /* --- le pliage est continu et reste dans le cadre --- */
  var avant = null;
  for (var v = 0; v <= 100; v += 2) {
    plie(v);
    var ici = poly('face' + (n - 1)).concat(poly('base0'), poly('base1'));
    if (avant) ici.forEach(function (p, i) { if (dist(p, avant[i]) > 0.75) ko(quoi + ' : saut pendant le pliage à ' + v + ' %'); });
    avant = ici;
    if (v % 10 === 0) dansLeCadre(quoi + ' plié à ' + v + ' %');
  }

  /* --- fermé --- */
  var parCurseur = NOMS.map(function (nn) { return pts(nn).join(';'); }).join('|');
  jusqua(2);
  if (NOMS.map(function (nn) { return pts(nn).join(';'); }).join('|') !== parCurseur) ko(quoi + ' : le curseur à 100 % et l\'étape 2 ne donnent pas le même dessin');
  var coins = [];
  for (j = 0; j < n; j++) coins = coins.concat(poly('face' + j));
  poly('base0').concat(poly('base1')).forEach(function (p) {
    if (!coins.some(function (c) { return dist(c, p) < 1e-9; })) ko(quoi + ' : un sommet de base ne tombe pas sur un coin de rectangle');
  });
  var coutures = segs('couture').concat(segs('coutureCachee'));
  if (coutures.length !== 1) ko(quoi + ' fermé : ' + coutures.length + ' coutures au lieu d\'une');
  var nAretes = segs('plein').length + segs('cache').length + coutures.length;
  if (nAretes !== 3 * n) ko(quoi + ' fermé : ' + nAretes + ' arêtes tracées, ' + 3 * n + ' attendues');
  var nCachees = segs('cache').length + segs('coutureCachee').length;
  if (nom === 'pave' && nCachees !== 3) ko('pavé : ' + nCachees + ' arêtes cachées au lieu de 3');
  if (nCachees < 1 || nCachees > n + 1) ko(quoi + ' : ' + nCachees + ' arêtes cachées');
  // la face du devant (n° 0) est restée dans le plan de face, en vraie grandeur
  var f0 = boite(poly('face0'));
  if (Math.abs((f0.y1 - f0.y0) / ZOOM - h) > 1e-9) ko(quoi + ' : la face de devant a bougé');
  for (j = 0; j < 5; j++) if (segs('couleur' + j).length) ko(quoi + ' fermé : il reste des traits de couleur');

  /* --- on rouvre, et on lit le périmètre --- */
  jusqua(3);
  if (!visible(C.barre)) ko(quoi + ' : la barre du périmètre n\'apparaît pas à la fin');
  var bar = boite(segs('barre')[0]);
  if (Math.abs((bar.x1 - bar.x0) / ZOOM - total) > 1e-9) ko(quoi + ' : la barre ne mesure pas le périmètre');
  var mp = texte().match(/= ([\d,]+) cm\n/);
  if (!mp || Math.abs(+mp[1].replace(',', '.') - total) > 0.006) ko(quoi + ' : périmètre annoncé ' + (mp && mp[1]) + ', dessiné ' + total);
  jusqua(1);
  if (visible(C.barre)) ko(quoi + ' : la barre est montrée trop tôt');
}

function controleCylindre(h, r) {
  nCas++;
  var quoi = 'cylindre h=' + h + ' r=' + r;
  jusqua(0);
  if (!visible(C.surface) || visible(C.face0)) ko(quoi + ' : mauvaise surface affichée');
  var S = boite(poly('surface')), D0 = boite(poly('base0')), D1 = boite(poly('base1'));
  var rd = (D0.x1 - D0.x0) / 2 / ZOOM;
  if (Math.abs(rd - r) > 1e-9 || Math.abs((D0.y1 - D0.y0) / 2 / ZOOM - r) > 1e-9) ko(quoi + ' : le disque dessiné a pour rayon ' + rd);
  if (Math.abs((D1.x1 - D1.x0) / 2 / ZOOM - r) > 1e-9) ko(quoi + ' : les deux disques ne sont pas superposables');
  if (Math.abs((S.x1 - S.x0) / ZOOM - 2 * Math.PI * rd) > 1e-9) ko(quoi + ' : le rectangle mesure ' + (S.x1 - S.x0) / ZOOM + ', le tour du disque ' + 2 * Math.PI * rd);
  if (Math.abs((S.y1 - S.y0) / ZOOM - h) > 1e-9) ko(quoi + ' : hauteur du rectangle');
  if (Math.abs(D0.y0 - S.y1) > 1e-9 || Math.abs(D1.y1 - S.y0) > 1e-9) ko(quoi + ' : les disques ne touchent pas le rectangle');
  dansLeCadre(quoi + ' à plat');
  var avant = null;
  for (var v = 0; v <= 100; v += 2) {
    plie(v);
    var ici = poly('surface').concat(poly('base0'));
    if (avant) ici.forEach(function (p, i) { if (dist(p, avant[i]) > 0.75) ko(quoi + ' : saut pendant le pliage à ' + v + ' %'); });
    avant = ici;
    if (v % 10 === 0) dansLeCadre(quoi + ' plié à ' + v + ' %');
  }
  /* --- fermé : deux ellipses de demi-axes r et r × k --- */
  jusqua(2);
  var cy = (h / 2) * ZOOM + r * K * ZOOM, a = r * ZOOM, b = r * K * ZOOM;
  poly('base0').forEach(function (p) {
    if (Math.abs(Math.pow(p[0] / a, 2) + Math.pow((p[1] - cy) / b, 2) - 1) > 1e-9) ko(quoi + ' fermé : le disque du haut n\'est pas l\'ellipse attendue');
  });
  var cache = segs('cache'), plein = segs('plein');
  // la moitié arrière du cercle du bas : deux arcs, qui se rejoignent à la couture
  if (cache.length !== 2) ko(quoi + ' fermé : ' + cache.length + ' arcs cachés au lieu de 2');
  var yb = -(h / 2) * ZOOM + r * K * ZOOM;                       // centre de l'ellipse du bas
  cache.forEach(function (arc) {
    if (arc.some(function (p) { return p[1] < yb - 1e-9; })) ko(quoi + ' : un arc caché n\'est pas dans la moitié arrière');
    if (arc.length < 15) ko(quoi + ' : chaque arc caché doit être d\'un seul tenant (pointillés réguliers)');
    arc.forEach(function (p) { if (Math.abs(Math.pow(p[0] / a, 2) + Math.pow((p[1] - yb) / b, 2) - 1) > 1e-9) ko(quoi + ' : l\'arc caché n\'est pas sur l\'ellipse du bas'); });
  });
  if (cache.length === 2 && dist(cache[0][0], cache[1][cache[1].length - 1]) > 1e-9 && dist(cache[1][0], cache[0][cache[0].length - 1]) > 1e-9) ko(quoi + ' : les deux arcs cachés ne se rejoignent pas');
  var gen = plein.filter(function (s) { return s.length === 2 && Math.abs(s[0][0] - s[1][0]) < 1e-9; });
  if (gen.length !== 2 || Math.abs(Math.abs(gen[0][0][0]) - a) > 1e-9 || Math.abs(gen[0][0][0] + gen[1][0][0]) > 1e-9) ko(quoi + ' : les deux génératrices du contour doivent être en x = ± r');
  if (segs('couture').length || segs('coutureCachee').length !== 1) ko(quoi + ' fermé : la couture doit être un seul trait caché');
  // le haut et le bas du rectangle enroulé sont les bords des disques
  plein.filter(function (s) { return s.length > 60; })[0].forEach(function (p) {
    if (Math.abs(Math.pow(p[0] / a, 2) + Math.pow((p[1] - cy) / b, 2) - 1) > 1e-9) ko(quoi + ' : le rectangle enroulé ne suit pas le bord du disque');
  });
  jusqua(3);
  var mp = texte().match(/≈ ([\d,]+) cm\n/);
  if (!mp || Math.abs(+mp[1].replace(',', '.') - 2 * Math.PI * r) > 0.006) ko(quoi + ' : périmètre annoncé ' + (mp && mp[1]));
}

if (!err.length) try {
  if (!boutons.prisme.actif || !boutons.triangle.actif) ko('au départ : prisme à base triangle');
  if (steps.length !== 3) ko('3 étapes attendues, ' + steps.length);

  [2, 3, 4].forEach(function (h) {
    boutons.haut.onInput(h);
    boutons.pave.onClick(); controlePrisme('pave', 4, h);
    ['triangle', 'trapeze', 'pentagone'].forEach(function (b) {
      boutons[b].onClick();
      if (!boutons.prisme.actif || !boutons[b].actif || boutons.pave.actif) ko('boutons mal marqués pour ' + b);
      controlePrisme(b, N_COTES[b], h);
    });
    boutons.cylindre.onClick();
    [0.8, 1, 1.2, 1.4].forEach(function (r) { boutons.rayon.onInput(r); controleCylindre(h, r); });
  });
  boutons.haut.onInput(3); boutons.rayon.onInput(1.2);

  /* --- vrai ou faux patron --- */
  var ATTENDU = { A: true, B: false, C: false, D: false };
  ['A', 'B', 'C', 'D'].forEach(function (f) {
    boutons[f].onClick();
    if (!boutons.faux.actif || !boutons[f].actif) ko('patron ' + f + ' : boutons mal marqués');
    for (var n = 0; n <= 2; n++) {
      jusqua(n);
      if (/✔|✘/.test(texte())) ko('patron ' + f + ' : le verdict est donné dès l\'étape ' + n);
      if (visible(C.barre)) ko('patron ' + f + ' : pas de barre de périmètre ici');
    }
    jusqua(0); dansLeCadre('patron ' + f + ' à plat');
    jusqua(3); dansLeCadre('patron ' + f + ' plié');
    var vrai = /✔ C'est un patron/.test(texte()), fauxDit = /✘ Ce n'est pas un patron/.test(texte());
    if (vrai === fauxDit || vrai !== ATTENDU[f]) ko('patron ' + f + ' : verdict « ' + texte().split('\n').slice(-3).join(' / ') + ' »');
    var cout = segs('couture').concat(segs('coutureCachee'));
    if (f === 'A') {
      if (cout.length !== 1) ko('patron A : il doit se refermer');
      var b0 = boite(poly('base0')), b1 = boite(poly('base1'));
      if (!(b0.y0 > b1.y1 - 1e-9)) ko('patron A : une base en haut, une en bas');
    }
    if (f === 'B' || f === 'D') {
      if (cout.length !== 2) ko('patron ' + f + ' : deux bords de couture distincts attendus');
      else if (dist(cout[0][0], cout[1][0]) < 0.3) ko('patron ' + f + ' : le trou ne se voit pas');
      if (segs('cache').length) ko('patron ' + f + ' : pas de pointillés sur un solide non fermé');
    }
    if (f === 'C') {
      var P0 = poly('base0'), P1 = poly('base1');
      if (!P0.every(function (p) { return P1.some(function (q) { return dist(p, q) < 1e-9; }); })) ko('patron C : les deux bases doivent se rabattre l\'une sur l\'autre');
      // le tour, lui, se referme : les deux bords de couture se confondent
      if (cout.length !== 2 || dist(cout[0][0], cout[1][0]) > 1e-9 || dist(cout[0][1], cout[1][1]) > 1e-9) ko('patron C : le tour doit se refermer');
    }
  });
  // patron B : à plat, un rectangle n'a PAS la largeur d'un côté de la base
  boutons.B.onClick(); jusqua(0);
  var lB = [0, 1, 2].map(function (j) { var b = boite(poly('face' + j)); return (b.x1 - b.x0) / ZOOM; });
  if (memes(lB, cotes(poly('base0')).map(function (v) { return v / ZOOM; }))) ko('patron B : les largeurs correspondent à la base, il serait vrai');
  // patron D : le rectangle est plus court que le tour du disque
  boutons.D.onClick(); jusqua(0);
  var sD = boite(poly('surface')), dD = boite(poly('base0'));
  if (!((sD.x1 - sD.x0) < Math.PI * (dD.x1 - dD.x0) - 0.5)) ko('patron D : le rectangle n\'est pas trop court');

  /* --- « Précédent » : rejouer redonne le même affichage --- */
  ['pave', 'pentagone', 'cylindre', 'B', 'D'].forEach(function (b) {
    boutons[b].onClick();
    for (var n = 0; n <= 3; n++) {
      jusqua(n); var e1 = empreinte();
      jusqua(3); jusqua(n);
      if (empreinte() !== e1) ko(b + ', étape ' + n + ' : le rejeu ne redonne pas le même affichage');
    }
  });
} catch (e) { ko('le contrôle plante : ' + e + (e.stack ? ' — ' + String(e.stack).split('\n').slice(0, 3).join(' / ') : '')); }

if (erreursConsole.length) ko('erreurs console : ' + erreursConsole.slice(0, 3).join(' | '));
if (err.length) { print('ÉCHECS :'); err.forEach(function (m) { print('  - ' + m); }); }
else print('Patrons du prisme et du cylindre : ' + nCas + ' solides pliés et remesurés, 4 patrons à juger — vérifié avec le vrai JSXGraph.');
