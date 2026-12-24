/* Les exercices « Construire un parallélogramme » (5ème).
 *
 * Deux choses doivent tenir, comme pour « Construire un triangle ».
 *
 * Les MATHS : sur l'ardoise, les points donnés sont relus tels qu'ils sont
 * posés, leurs distances comparées à celles de l'énoncé, et la mesure demandée
 * recalculée à côté. Dans le repère, le centre annoncé est le milieu de [AC]
 * lu sur le dessin, et aucun leurre n'y tombe.
 *
 * La FAISABILITÉ : on rejoue de vrais gestes — deux arcs de compas, ou un coup
 * de rapporteur, un cercle et un trait de règle — et on vérifie que les points
 * à construire apparaissent bien comme points d'accroche, à leur place, dans
 * le cadre. Une construction qui ne tomberait pas juste rendrait l'exercice
 * faux, quelles que soient ses valeurs.
 */
var window = this;

/* ---------------- DOM et JSXGraph de poche ---------------- */
function fauxEl(tag) {
  var e = { tag: tag, className: '', _html: '', children: [], dataset: {}, onclick: null,
            classList: { _l: [],
              add: function (c) { if (this._l.indexOf(c) < 0) this._l.push(c); },
              remove: function (c) { var i = this._l.indexOf(c); if (i >= 0) this._l.splice(i, 1); },
              contains: function (c) { return this._l.indexOf(c) >= 0; },
              toggle: function (c, v) { v ? this.add(c) : this.remove(c); } },
            appendChild: function (c) { this.children.push(c); return c; },
            querySelectorAll: function (sel) {
              var cls = sel.replace('.', ''), out = [];
              (function marche(n) {
                if (n.classList && n.classList.contains(cls)) out.push(n);
                n.children.forEach(marche);
              })(e);
              return out;
            } };
  Object.defineProperty(e, 'innerHTML', {
    get: function () { return e._html; },
    set: function (v) {
      e._html = v; e.children = [];
      var m, re = /<(button|span)[^>]*class="([^"]+)"([^>]*)>/g;
      while ((m = re.exec(v))) {
        var b = fauxEl(m[1]);
        m[2].split(' ').forEach(function (c) { b.classList.add(c); });
        var d = /data-o="([^"]+)"/.exec(m[3]);
        if (d) b.dataset.o = d[1];
        e.children.push(b);
      }
    }
  });
  return e;
}
var document = { createElement: fauxEl };
window.document = document;
var JXG = { COORDS_BY_USER: 1 };
window.JXG = JXG;

load('js/alea.js');
load('exos/outils.js');
load('exos/repere-outils.js');
load('exos/instruments.js');
var G = null;
var MathsExos = { register: function (g) { G = g; } };
window.MathsExos = MathsExos;
load('exos/5eme/construire-parallelogramme.js');

var err = [], vus = {}, nb = 0;
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
function di(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
function lit(s) { return parseFloat(String(s).replace('−', '-').replace(',', '.')); }

function board() {
  var B = { objets: [], ecouteurs: {}, bb: [-2.5, 9.5, 13.5, -2.5],
    create: function (t, p, a) {
      var o = { type: t, parents: p, attr: a || {}, visible: true, txt: '' };
      o.setPosition = function (m, q) { o.parents = [q[0], q[1]]; };
      o.setAttribute = function (x) { for (var k in x) o.attr[k] = x[k];
                                      if ('visible' in x) o.visible = x.visible; };
      o.setText = function (s) { o.txt = s; };
      if (a && a.visible === false) o.visible = false;
      B.objets.push(o);
      return o;
    },
    on: function (e, f) { B.ecouteurs[e] = f; },
    update: function () {},
    removeObject: function (o) { var i = B.objets.indexOf(o); if (i >= 0) B.objets.splice(i, 1); },
    getBoundingBox: function () { return B.bb; },
    getUsrCoordsOfMouse: function (e) { return [e.x, e.y]; } };
  return B;
}
function geste(B, a, b, milieu) {
  B.ecouteurs.down({ x: a[0], y: a[1] });
  if (milieu) B.ecouteurs.move({ x: milieu[0], y: milieu[1] });
  B.ecouteurs.move({ x: b[0], y: b[1] });
  B.ecouteurs.up({ x: b[0], y: b[1] });
}
function aimants(B) {
  return B.objets.filter(function (o) {
    return o.type === 'point' && o.attr.name === '' && o.attr.color === '#94a3b8';
  }).map(function (o) { return o.parents; });
}


function num(t) { return +String(t).replace('{,}', '.').replace(',', '.').replace('−', '-'); }
function donnee(e, nom) { var m = e.match(new RegExp(nom + ' = ([\\d{},]+)')); return m ? num(m[1]) : null; }
function coords(txt) { var m = txt.match(/\(([−\-\d,]+) ; ([−\-\d,]+)\)/); return m ? [num(m[1]), num(m[2])] : null; }
function compte(k) { vus[k] = (vus[k] || 0) + 1; }
function monte(q) {
  var Bd = board(); Bd.bb = q.board.boundingbox;
  var zone = fauxEl('div');
  q.figure(Bd, { zone: zone });
  var boutons = zone.children[0].querySelectorAll('.exo-outil');
  var pts = {};
  Bd.objets.forEach(function (o) { if (o.type === 'point' && o.attr.name) pts[o.attr.name] = o.parents; });
  return { B: Bd, pts: pts,
    outils: boutons.map(function (b) { return b.dataset.o; }).filter(Boolean),
    outil: function (n) { boutons.forEach(function (b) { if (b.dataset.o === n) b.onclick(); }); },
    present: function (p) { return aimants(Bd).some(function (a) { return di(a, p) < 1e-6; }); },
    dedans: function (p) { var bb = Bd.bb; return p[0] > bb[0] + 0.5 && p[0] < bb[2] - 0.5 && p[1] < bb[1] - 0.5 && p[1] > bb[3] + 0.5; } };
}
var PROPS = { compas: 'Les côtés opposés ont la même longueur', milieu: 'Les diagonales se coupent en leur milieu',
              paralleles: 'Les côtés opposés sont parallèles' };
function sorte(e) { return /arc de cercle/.test(e) ? 'compas' : /milieu/.test(e) ? 'milieu' : 'paralleles'; }

for (var p = 1; p <= 4; p++) for (var g = 0; g < 900; g++) {
  var q = G.genere(MathsAlea(p * 104729 + g * 7), p);
  nb++;
  var tout = q.enonce + '|' + (q.etapes || []).join('|') + '|' + (q.choix || []).join('|') + '|' + (q.indices || []).join('|') + '|' + (q.consigneFig || '');
  if (/undefined|NaN|\[object|Infinity/.test(tout)) ko('P' + p + ' texte douteux : ' + tout.slice(0, 160));
  if (!q.etapes || !q.etapes.length || !q.indices || !q.indices.length) ko('P' + p + ' correction ou indice absent');
  if (q.type === 'qcm') {
    var deja = {};
    q.choix.forEach(function (c) { if (deja[c]) ko('deux choix identiques : ' + c); deja[c] = 1; });
    if (!(q.correct >= 0 && q.correct < q.choix.length)) ko('bonne réponse hors des choix');
  }

  /* --- construire D au compas, mesurer [BD] --- */
  if (/diagonale \\\(\[BD\]\\\)/.test(q.enonce)) {
    compte('mesure');
    var f = monte(q), A = f.pts.A, B0 = f.pts.B, C = f.pts.C;
    if (!A || !B0 || !C) { ko('mesure : A, B ou C absent de l\'ardoise'); continue; }
    var ab = donnee(q.enonce, 'AB'), bc = donnee(q.enonce, 'BC');
    if (Math.abs(di(A, B0) - ab) > 1e-9 || Math.abs(di(B0, C) - bc) > 1e-9) ko('mesure : la figure ne respecte pas AB = ' + ab + ' et BC = ' + bc);
    var D = [A[0] + C[0] - B0[0], A[1] + C[1] - B0[1]];
    if (Math.abs(q.reponse - Math.round(di(B0, D) * 10) / 10) > 1e-9) ko('mesure : BD annoncé ' + q.reponse + ', figure ' + di(B0, D).toFixed(2));
    if (q.tolerance !== 0.2) ko('mesure : tolérance ' + q.tolerance);
    if (/BD = /.test(q.enonce)) ko('mesure : BD est déjà dans l\'énoncé');
    if (!f.dedans(D) || !f.dedans(C)) ko('mesure : C ou D trop près du bord');
    // les deux traits de départ sont là
    if (f.B.objets.filter(function (o) { return o.type === 'segment' && o.attr.strokeColor === '#334155' && o.attr.strokeWidth === 2.5; }).length !== 2) ko('mesure : il faut [AB] et [BC] tracés');
    // la correction donne les bons écartements
    if (q.etapes[1].indexOf('écartement <b>' + String(bc).replace('.', ',') + ' cm') < 0) ko('mesure : écartement en A mal annoncé');
    // les gestes : arc de centre A et de rayon BC, arc de centre C et de rayon AB
    f.outil('compas');
    geste(f.B, A, [A[0] + bc, A[1]]);
    geste(f.B, C, [C[0], C[1] - ab]);
    if (!f.present(D)) ko('mesure : les deux arcs ne marquent pas D (' + [ab, bc] + ')');
    // l'autre croisement existe aussi, et il ne donne pas la même diagonale
    var autres = aimants(f.B).filter(function (a) { return di(a, D) > 0.1 && Math.abs(di(a, A) - bc) < 1e-6 && Math.abs(di(a, C) - ab) < 1e-6; });
    autres.forEach(function (a) { if (Math.abs(di(B0, a) - di(B0, D)) < 0.25) ko('mesure : le mauvais croisement donnerait la même réponse'); });
    if (f.outils.indexOf('compas') < 0 || f.outils.indexOf('regle') < 0) ko('mesure : compas ou règle manquant');
    continue;
  }

  /* --- à partir des diagonales --- */
  if (/de centre \\\(O\\\) tel que/.test(q.enonce)) {
    compte('diag');
    if (p < 3) ko('diag : proposé au palier ' + p);
    var h = monte(q), A2 = h.pts.A, C2 = h.pts.C, O2 = h.pts.O;
    if (!A2 || !C2 || !O2) { ko('diag : A, C ou O absent'); continue; }
    var ac = donnee(q.enonce, 'AC'), bd = donnee(q.enonce, 'BD');
    var ang = +q.enonce.match(/widehat\{AOB\} = (\d+)°/)[1];
    if (Math.abs(di(A2, C2) - ac) > 1e-9 || di(O2, [(A2[0] + C2[0]) / 2, (A2[1] + C2[1]) / 2]) > 1e-9) ko('diag : [AC] ou son milieu mal placés');
    // B recalculé à côté : à OB de O, l'angle AOB valant `ang`
    var u = [(A2[0] - O2[0]) / (ac / 2), (A2[1] - O2[1]) / (ac / 2)], t = ang * Math.PI / 180;
    var Bq = [O2[0] + bd / 2 * (u[0] * Math.cos(t) + u[1] * Math.sin(t)), O2[1] + bd / 2 * (-u[0] * Math.sin(t) + u[1] * Math.cos(t))];
    var Dq = [2 * O2[0] - Bq[0], 2 * O2[1] - Bq[1]];
    var cote = q.enonce.match(/côté \\\(\[(\w+)\]\\\)/)[1];
    var att = cote === 'AB' ? di(A2, Bq) : di(Bq, C2);
    if (Math.abs(q.reponse - Math.round(att * 10) / 10) > 1e-9) ko('diag : ' + cote + ' annoncé ' + q.reponse + ', recalculé ' + att.toFixed(2));
    if (Math.abs(di(A2, Bq) - di(Bq, C2)) < 0.55) ko('diag : AB et BC trop proches, on ne distingue pas le bon côté');
    if (new RegExp(cote + ' = ').test(q.enonce)) ko('diag : le côté demandé est dans l\'énoncé');
    if (!h.dedans(Bq) || !h.dedans(Dq)) ko('diag : B ou D trop près du bord');
    // les gestes : rapporteur en O depuis [OA), cercle de centre O, règle de B à O
    h.outil('rapporteur');
    geste(h.B, O2, [O2[0] + (Bq[0] - O2[0]) * 1.3, O2[1] + (Bq[1] - O2[1]) * 1.3], [O2[0] + u[0] * 2, O2[1] + u[1] * 2 + 0.02]);
    h.outil('compas');
    geste(h.B, O2, [O2[0] + bd / 2, O2[1]]);
    if (!h.present(Bq)) { ko('diag : rapporteur puis compas ne marquent pas B (' + [ac, bd, ang] + ')'); continue; }
    h.outil('regle');
    geste(h.B, Bq, O2);
    if (!h.present(Dq)) ko('diag : le prolongement de (BO) ne marque pas D (' + [ac, bd, ang] + ')');
    ['rapporteur', 'compas', 'regle'].forEach(function (o) { if (h.outils.indexOf(o) < 0) ko('diag : instrument « ' + o + ' » manquant'); });
    continue;
  }
  if (q.figure) { ko('ardoise non reconnue : ' + q.enonce.slice(0, 80)); continue; }

  /* --- l'écartement du compas --- */
  if (/Quel écartement/.test(q.enonce)) {
    compte('rayon');
    var AB = donnee(q.enonce, 'AB'), BC = donnee(q.enonce, 'BC'), AC = donnee(q.enonce, 'AC');
    if (!(AC < AB + BC && AC > Math.abs(AB - BC))) ko('rayon : triangle ABC impossible (' + [AB, BC, AC] + ')');
    var centre = q.enonce.match(/centre \\\((\w)\\\)<\/b>/)[1];
    if (q.choix[q.correct] !== (centre === 'A' ? BC : AB) + ' cm') ko('rayon : centre ' + centre + ', réponse ' + q.choix[q.correct]);
    continue;
  }

  /* --- les programmes --- */
  if (/Quelle est l'étape qui manque/.test(q.enonce)) {
    compte('etape');
    var s = sorte(q.enonce), bon = q.choix[q.correct];
    var doit = s === 'compas' ? /centre \\\(C\\\) et de rayon \\\(AB\\\)/ : s === 'milieu' ? /OD = OB/ : /parallèle à \\\(\(AB\)\\\) passant par \\\(C\\\)/;
    if (!doit.test(bon)) ko('étape (' + s + ') : « ' + bon + ' »');
    q.choix.forEach(function (c, i) { if (i !== q.correct && doit.test(c)) ko('étape : un leurre est aussi juste'); });
    if (q.enonce.indexOf(bon) >= 0) ko('étape : la réponse est écrite dans l\'énoncé');
    continue;
  }
  if (/Sur quelle propriété/.test(q.enonce)) {
    compte('propriete');
    if (q.choix[q.correct] !== PROPS[sorte(q.enonce)]) ko('propriété : « ' + q.choix[q.correct] + ' » pour un programme ' + sorte(q.enonce));
    continue;
  }

  /* --- le centre, dans le repère --- */
  if (/coordonnées du <b>centre<\/b>/.test(q.enonce)) {
    compte('centre');
    var svg = q.enonce.slice(q.enonce.indexOf('<svg'), q.enonce.indexOf('</svg>') + 6);
    var px = {}, m, rc = /<circle cx="([\d.]+)" cy="([\d.]+)" r="4.5" fill="([^"]+)"/g;
    while ((m = rc.exec(svg))) px[m[3]] = [+m[1], +m[2]];
    var Ap = px['#2563eb'], Bp = px['#7c3aed'], Cp = px['#ea580c'];
    if (!Ap || !Bp || !Cp) { ko('centre : A, B ou C absent du repère'); continue; }
    var cA = coords(q.etapes[1]), cC = coords(q.etapes[1].split('et \\(C\\)')[1]);
    // l'échelle, d'après A et C tels que la correction les lit
    var k = cA[0] !== cC[0] ? (Cp[0] - Ap[0]) / (cC[0] - cA[0]) : -(Cp[1] - Ap[1]) / (cC[1] - cA[1]);
    function enPx(c) { return [Ap[0] + (c[0] - cA[0]) * k, Ap[1] - (c[1] - cA[1]) * k]; }
    if (di(enPx(cC), Cp) > 0.3) ko('centre : la correction ne lit pas les points dessinés');
    var mil = [(Ap[0] + Cp[0]) / 2, (Ap[1] + Cp[1]) / 2];
    q.choix.forEach(function (ch, i) {
      var z = enPx(coords(ch));
      if ((di(z, mil) < 0.3) !== (i === q.correct)) ko('centre : ' + ch + (i === q.correct ? ' n\'est pas le milieu de [AC]' : ' est aussi le milieu'));
      if (z[0] < 20 || z[0] > 410 || z[1] < 20 || z[1] > 330) ko('centre : ' + ch + ' sort du repère');
    });
    var aire2 = Math.abs((Ap[0] - Bp[0]) * (Cp[1] - Bp[1]) - (Ap[1] - Bp[1]) * (Cp[0] - Bp[0]));
    if (aire2 < 400) ko('centre : figure trop aplatie');
    continue;
  }

  if (/Lequel est le point/.test(q.enonce)) {
    compte('piege');
    if (!/autre côté/.test(q.choix[q.correct])) ko('piège : « ' + q.choix[q.correct] + ' »');
    if (p < 3) ko('piège : proposé au palier ' + p);
    continue;
  }
  if (q.type === 'vraifaux') { compte('vf'); continue; }
  ko('question non classée : ' + q.enonce.slice(0, 100));
}

['mesure', 'diag', 'rayon', 'etape', 'propriete', 'centre', 'piege', 'vf'].forEach(function (f) {
  if (!vus[f]) ko('famille jamais tirée : ' + f);
});
/* Le même tirage redonne le même énoncé (rejeu depuis la graine). */
for (var r = 0; r < 200; r++) {
  var a1 = G.genere(MathsAlea(700 + r), 1 + r % 4), a2 = G.genere(MathsAlea(700 + r), 1 + r % 4);
  if (a1.enonce !== a2.enonce || a1.reponse !== a2.reponse || a1.correct !== a2.correct) ko('rejeu : la graine ' + (700 + r) + ' ne redonne pas le même énoncé');
}

print(nb + ' questions vérifiées — ' + JSON.stringify(vus));
if (err.length) { print('ÉCHECS :'); err.forEach(function (m) { print('  - ' + m); }); }
else print('CHAQUE CONSTRUCTION EST FAISABLE ET DONNE LA RÉPONSE ANNONCÉE');
