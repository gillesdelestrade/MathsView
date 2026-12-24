/*
 * La leçon « Aire d'une figure complexe » (5ème), montée avec le VRAI JSXGraph
 * (renderer « no » : toute la logique, aucun dessin).
 *
 * Sur des centaines de positions des poignées, pour chacune des quatre figures :
 *   - l'aire annoncée est celle du CONTOUR DESSINÉ, remesurée par la formule
 *     des lacets ;
 *   - « j'additionne » : les morceaux dessinés ont l'aire que le panneau leur
 *     donne, et leur somme est l'aire de la figure ;
 *   - « je soustrais » : le rectangle englobant contient la figure, et son aire
 *     moins celle des parties retirées redonne la même aire ;
 *   - quand une stratégie ne mène nulle part (demi-disque), la leçon le dit et
 *     ne dessine rien de faux ;
 *   - le carrelage : le nombre de carreaux annoncé est RECOMPTÉ un par un sur
 *     la pièce, et la conversion en cm² est la bonne (× 10 000) ;
 *   - les poignées restent sur des positions permises, et « Précédent »
 *     redonne exactement le même affichage.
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
load('lessons/5eme/aire-figures-complexes.js');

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
function courbe(n) { return board.objectsList.filter(function (o) { return o.elType === 'curve' && o.name === n; })[0]; }
var P = nomme('P'), Q = nomme('Q');
var cContour = courbe('contour'), cM = [courbe('morceau1'), courbe('morceau2')], cCadre = courbe('cadre');
var cT = [courbe('trou1'), courbe('trou2')], cCarrelage = courbe('carrelage');
if (!P || !Q) ko('les poignées P et Q doivent exister');
if (!cContour || !cM[0] || !cM[1] || !cCadre || !cT[0] || !cT[1] || !cCarrelage) ko('les courbes nommées doivent exister');
var panneau = extras.children.filter(function (e) { return e.className === 'props-panel'; })[0];
if (!panneau) ko('le panneau doit être ajouté sous la figure');

function visible(o) { return o.visProp.visible === true; }
function texte() { return panneau.innerHTML.replace(/<\/div>/g, '\n').replace(/<[^>]+>/g, ''); }
function pts(c) { c.updateDataArray(); return c.dataX.map(function (x, i) { return [x, c.dataY[i]]; }); }
function lacets(p) {
  var s = 0;
  for (var i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1]; }
  return Math.abs(s) / 2;
}
function num(t) { return +String(t).replace(/\s/g, '').replace(',', '.'); }
function total() {                       // « Aire = 24 + 10 = 34 cm² »
  var m = texte().match(/Aire = .*[=≈] ([\d,]+) cm²/);
  return m ? num(m[1]) : null;
}
function dedans(p, poly) {
  var c = false;
  for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    if ((poly[i][1] > p[1]) !== (poly[j][1] > p[1]) &&
        p[0] < (poly[j][0] - poly[i][0]) * (p[1] - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  }
  return c;
}
function jusqua(n) { remiseAZero(); for (var i = 0; i < n; i++) steps[i].step(1); board.update(); }
function glisse(pt, pos) { pt.setPosition(JXG.COORDS_BY_USER, pos); pt.triggerEventHandlers(['drag'], [{}]); board.update(); }

var graine = 20261225;
function alea() { graine = (graine * 1103515245 + 12345) & 0x7fffffff; return graine / 0x7fffffff; }
var ROND = { L: false, maison: false, plus: true, moins: true };
var nFig = 0;

if (!err.length) try {
  if (!boutons.v1.actif || !boutons.L.actif || !boutons.add.actif) ko('au départ : volet 1, figure en L, addition');
  if (steps.length !== 3) ko('volet 1 : 3 étapes attendues, ' + steps.length);

  ['L', 'maison', 'plus', 'moins'].forEach(function (f) {
    for (var k1 = 0; k1 < 120; k1++) {
      boutons[f].onClick();
      glisse(P, [alea() * 12 - 1, alea() * 9 - 1]);
      glisse(Q, [alea() * 12 - 1, alea() * 10 - 1]);
      glisse(P, [P.X() + (alea() < 0.3 ? 1 : 0), P.Y()]);          // P bouge après Q : Q doit suivre
      nFig++;
      var W = P.X(), H = P.Y();
      if (W !== Math.round(W) || H !== Math.round(H)) ko(f + ' : P hors du quadrillage ' + [W, H]);
      var tol = ROND[f] ? 0.06 : 1e-9;
      var C = pts(cContour).slice(0, -1), vraie = lacets(C);
      // la figure tient dans le tableau
      C.forEach(function (p) { if (p[0] < -0.01 || p[0] > 11.01 || p[1] < -0.01 || p[1] > 8.01) ko(f + ' : le contour sort du cadre ' + p); });
      if (vraie < 1) ko(f + ' : figure dégénérée');
      var resultats = [];

      /* --- j'additionne --- */
      boutons.add.onClick(); jusqua(3);
      if (f === 'moins') {
        if (total() !== null) ko('moins / addition : une aire est annoncée');
        if (!/on soustrait/.test(texte())) ko('moins / addition : la leçon ne renvoie pas à la soustraction');
        if (visible(cM[0])) ko('moins / addition : un morceau est dessiné');
      } else {
        var somme = 0;
        cM.forEach(function (c, i) {
          if (!visible(c)) { ko(f + ' / addition : morceau ' + (i + 1) + ' absent'); return; }
          var a = lacets(pts(c).slice(0, -1));
          somme += a;
          // le calcul écrit dans le panneau pour ce morceau donne son aire dessinée
          var ligne = texte().split('\n').filter(function (l) { return l.indexOf(['①', '②'][i]) === 0 && /[=≈]/.test(l); })[0];
          if (!ligne) { ko(f + ' : pas de calcul pour le morceau ' + (i + 1)); return; }
          if (Math.abs(num(ligne.split(/[=≈]/).pop()) - a) > tol + 0.006) ko(f + ' : morceau ' + (i + 1) + ' annoncé « ' + ligne + ' », dessiné ' + a.toFixed(3));
        });
        if (Math.abs(somme - vraie) > tol) ko(f + ' / addition : les morceaux font ' + somme + ', la figure ' + vraie);
        if (total() === null || Math.abs(total() - vraie) > tol + 0.006) ko(f + ' / addition : total annoncé ' + total() + ', figure ' + vraie.toFixed(3));
        resultats.push(total());
      }

      /* --- je soustrais --- */
      boutons.sub.onClick(); jusqua(3);
      if (f === 'plus') {
        if (total() !== null) ko('plus / soustraction : une aire est annoncée');
        if (!/on additionne/.test(texte())) ko('plus / soustraction : la leçon ne renvoie pas à l\'addition');
        if (visible(cCadre)) ko('plus / soustraction : un cadre est dessiné');
      } else {
        var K = pts(cCadre).slice(0, -1), reste = lacets(K);
        var xs = K.map(function (p) { return p[0]; }), ys = K.map(function (p) { return p[1]; });
        C.forEach(function (p) {
          if (p[0] < Math.min.apply(null, xs) - 1e-9 || p[0] > Math.max.apply(null, xs) + 1e-9 ||
              p[1] < Math.min.apply(null, ys) - 1e-9 || p[1] > Math.max.apply(null, ys) + 1e-9) ko(f + ' : le cadre ne contient pas la figure');
        });
        var nTrous = 0;
        cT.forEach(function (c) { if (visible(c)) { nTrous++; reste -= lacets(pts(c).slice(0, -1)); } });
        if (!nTrous) ko(f + ' / soustraction : rien n\'est retiré');
        if (Math.abs(reste - vraie) > tol) ko(f + ' / soustraction : cadre − trous = ' + reste + ', figure ' + vraie);
        if (total() === null || Math.abs(total() - vraie) > tol + 0.006) ko(f + ' / soustraction : total annoncé ' + total());
        resultats.push(total());
      }
      if (resultats.length === 2 && resultats[0] !== resultats[1]) ko(f + ' : les deux stratégies annoncent ' + resultats);
      if (ROND[f] && !/≈/.test(texte().split('Aire =').pop() || '≈') && total() !== null) ko(f + ' : aire avec π annoncée comme exacte');
    }
  });

  /* Le carrelage : on recompte les carreaux un par un. */
  boutons.v2.onClick();
  if (steps.length !== 5) ko('volet 2 : 5 étapes attendues, ' + steps.length);
  if (!boutons.v2.actif || boutons.L.actif) ko('volet 2 : boutons mal marqués');
  for (var k2 = 0; k2 < 150; k2++) {
    glisse(P, [alea() * 12 - 1, alea() * 9 - 1]);
    glisse(Q, [alea() * 12 - 1, alea() * 10 - 1]);
    jusqua(5);
    var C2 = pts(cContour).slice(0, -1), m2 = lacets(C2), n = 0;
    for (var x = 0.25; x < 11; x += 0.5) for (var y = 0.25; y < 8; y += 0.5) if (dedans([x, y], C2)) n++;
    var t = texte();
    if (t.indexOf(' = ' + n + ' carreaux') < 0) ko('carrelage : ' + n + ' carreaux comptés, panneau : ' + (t.match(/= \d+ carreaux/) || ['rien'])[0]);
    var cm2 = String(Math.round(m2 * 10000)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
    if (t.indexOf('= ' + cm2 + ' cm² ✔') < 0) ko('carrelage : ' + m2 + ' m² devrait donner ' + cm2 + ' cm²');
    if (!visible(cCarrelage)) ko('carrelage : le quadrillage des carreaux n\'apparaît pas à la fin');
    // chaque trait du carrelage reste dans la pièce
    var L = pts(cCarrelage);
    for (var i = 0; i + 1 < L.length; i += 3) {
      var mx = (L[i][0] + L[i + 1][0]) / 2, my = (L[i][1] + L[i + 1][1]) / 2;
      var e1 = [L[i][0] * 0.999 + mx * 0.001, L[i][1] * 0.999 + my * 0.001], e2 = [L[i + 1][0] * 0.999 + mx * 0.001, L[i + 1][1] * 0.999 + my * 0.001];
      if (!dedans([mx + 1e-4, my + 1e-4], C2) || !dedans([e1[0] + 1e-4, e1[1] + 1e-4], C2) && !dedans([e1[0] - 1e-4, e1[1] - 1e-4], C2) ||
          !dedans([e2[0] - 1e-4, e2[1] - 1e-4], C2) && !dedans([e2[0] + 1e-4, e2[1] + 1e-4], C2)) { ko('carrelage : un trait sort de la pièce'); break; }
    }
    jusqua(2);
    if (visible(cCarrelage)) ko('carrelage : le quadrillage est montré avant la fin');
    if (/carreaux<|= \d+ carreaux/.test(texte())) ko('carrelage : la réponse est donnée dès l\'étape 2');
  }

  /* Les valeurs de la fiche et du départ. */
  boutons.L.onClick(); boutons.add.onClick(); jusqua(3);
  if (total() !== 34 || !/8 × 3 = 24/.test(texte()) || !/5 × 2 = 10/.test(texte())) ko('figure en L de départ : 24 + 10 = 34 attendu — ' + texte().slice(-120));
  boutons.sub.onClick(); jusqua(3);
  if (total() !== 34 || !/8 × 5 = 40/.test(texte()) || !/3 × 2 = 6/.test(texte())) ko('figure en L de départ : 40 − 6 = 34 attendu');
  boutons.maison.onClick(); boutons.add.onClick(); jusqua(3);
  if (total() !== 33) ko('maison de départ : 33 attendu, ' + total());
  boutons.moins.onClick(); jusqua(3);
  if (!boutons.sub.actif) ko('demi-disque en moins : la leçon doit s\'ouvrir sur la soustraction');
  if (Math.abs(total() - (40 - Math.PI * 2)) > 0.006) ko('demi-disque en moins de départ : ' + total());
  boutons.plus.onClick(); jusqua(3);
  if (!boutons.add.actif) ko('demi-disque en plus : la leçon doit s\'ouvrir sur l\'addition');
  boutons.v2.onClick(); jusqua(5);
  if (texte().indexOf('= 340\u202f000 cm² ✔') < 0 || !/= 136 carreaux/.test(texte()) || texte().indexOf('34 m² = 3\u202f400 cm²') < 0)
    ko('carrelage de départ : 34 m² = 340 000 cm² (et l\'erreur 3 400 barrée), 136 carreaux attendus');

  /* « Précédent » : rejouer redonne le même affichage. */
  [['v1', 3], ['v2', 5]].forEach(function (z) {
    boutons[z[0]].onClick();
    for (var n = 0; n <= z[1]; n++) {
      jusqua(n); var avant = texte() + '|' + visible(cCarrelage) + visible(cM[0]) + visible(cCadre);
      jusqua(z[1]); jusqua(n);
      if (texte() + '|' + visible(cCarrelage) + visible(cM[0]) + visible(cCadre) !== avant) ko(z[0] + ', étape ' + n + ' : le rejeu ne redonne pas le même affichage');
    }
  });
} catch (e) { ko('le contrôle plante : ' + e + (e.stack ? ' — ' + String(e.stack).split('\n').slice(0, 3).join(' / ') : '')); }

if (erreursConsole.length) ko('erreurs console : ' + erreursConsole.slice(0, 3).join(' | '));
if (err.length) { print('ÉCHECS :'); err.forEach(function (m) { print('  - ' + m); }); }
else print('Aire d\'une figure complexe : ' + nFig + ' figures, deux stratégies, une seule aire ; carrelage recompté — vérifié avec le vrai JSXGraph.');
