/*
 * Les exercices « Patrons du prisme droit et du cylindre » (5ème).
 *
 * Le contrôle ne croit pas le générateur : il relit chaque patron DESSINÉ
 * (rectangles, polygones, cercles du SVG) et décide lui-même.
 *   - Un patron de prisme est vrai si : il a autant de rectangles que la base
 *     a de côtés ; les deux bases sont de part et d'autre de la bande ; et, en
 *     partant du rectangle qui porte une base, chaque rectangle voisin a pour
 *     largeur le côté de la base qui part du même coin — on fait ainsi tout le
 *     tour, vers la droite puis vers la gauche. C'est le pliage, fait à la main.
 *   - La largeur marquée « ? » est retrouvée par ce même tour.
 *   - Un patron de cylindre est vrai si le rectangle dessiné mesure 2 × π × le
 *     rayon du cercle dessiné.
 *   - Les cotes écrites sont comparées aux longueurs tracées, et deux bases ne
 *     se chevauchent jamais.
 * Les questions sans figure sont recalculées d'après les nombres de l'énoncé.
 */
var window = this;
load('js/alea.js'); load('exos/outils.js');
var G = null; var MathsExos = { register: function (g) { G = g; } };
window.MathsExos = MathsExos;
load('exos/5eme/patrons-prisme-cylindre.js');

var err = [], cpt = {};
function ko(m) { if (err.length < 14) err.push(m); }
function compte(k) { cpt[k] = (cpt[k] || 0) + 1; }
function nb(t) { return +String(t).replace(/[\s\u202f]/g, '').replace('{,}', '.').replace(',', '.'); }
function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
function proche(a, b, tol) { return Math.abs(a - b) <= (tol || 0.06); }

/* ------------------------------------------------------------------ */
/* Relire un patron de prisme                                          */
/* ------------------------------------------------------------------ */
function relit(svg) {
  var R = [], P = [], T = [], m, re;
  re = /<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g;
  while ((m = re.exec(svg))) R.push({ x: +m[1], y: +m[2], w: +m[3], h: +m[4] });
  re = /<polygon points="([^"]+)"/g;
  while ((m = re.exec(svg))) P.push(m[1].split(' ').map(function (p) { return p.split(',').map(Number); }));
  re = /<text x="([\d.]+)" y="([\d.]+)"[^>]*text-anchor="(\w+)">([^<]*)<\/text>/g;
  while ((m = re.exec(svg))) T.push({ x: +m[1], y: +m[2], a: m[3], t: m[4] });
  R.sort(function (a, b) { return a.x - b.x; });
  return { R: R, P: P, T: T };
}
/* Sur quel rectangle, et de quel côté, ce polygone est-il accroché ? */
function accroche(F, poly) {
  for (var j = 0; j < F.R.length; j++) {
    var r = F.R[j];
    for (var i = 0; i < poly.length; i++) {
      var a = poly[i], b = poly[(i + 1) % poly.length];
      var gauche = Math.min(a[0], b[0]), droite = Math.max(a[0], b[0]);
      if (Math.abs(a[1] - b[1]) > 0.6 || Math.abs(gauche - r.x) > 0.6) continue;
      var haut = Math.abs(a[1] - r.y) < 0.6, bas = Math.abs(a[1] - (r.y + r.h)) < 0.6;
      if (!haut && !bas) continue;
      // le polygone doit être tout entier du bon côté
      var dehors = poly.every(function (p) { return haut ? p[1] <= r.y + 0.6 : p[1] >= r.y + r.h - 0.6; });
      if (dehors) return { rect: j, cote: i, haut: haut, colle: Math.abs(droite - (r.x + r.w)) < 0.6,
                           gaucheEnPremier: a[0] < b[0] };
    }
  }
  return null;
}
/* La largeur que DEVRAIT avoir chaque rectangle, d'après une base accrochée. */
function attendues(F, poly, acc) {
  var n = poly.length, c = poly.map(function (p, i) { return dist(p, poly[(i + 1) % n]); });
  // en allant vers la droite sur la bande, on tourne autour de la base dans le
  // sens qui part de l'extrémité droite du côté d'accroche
  var pas = acc.gaucheEnPremier ? 1 : -1, att = {};
  for (var d = -n; d <= n; d++) {
    var j = acc.rect + d;
    if (j < 0 || j >= F.R.length) continue;
    att[j] = c[((acc.cote + pas * d) % n + n) % n];
  }
  return { att: att, cotes: c };
}
function estUnPatron(F) {
  if (F.P.length !== 2) return false;
  var n = F.P[0].length;
  if (F.P[1].length !== n || F.R.length !== n) return false;
  var a0 = accroche(F, F.P[0]), a1 = accroche(F, F.P[1]);
  if (!a0 || !a1 || a0.haut === a1.haut) return false;
  return [[F.P[0], a0], [F.P[1], a1]].every(function (z) {
    var A = attendues(F, z[0], z[1]).att;
    return F.R.every(function (r, j) { return A[j] !== undefined && Math.abs(A[j] - r.w) < 1.2; });
  });
}
/* L'échelle : la cote de hauteur, écrite à gauche de la bande. */
function echelle(F) {
  var t = F.T.filter(function (x) { return x.a === 'end'; })[0];
  return t ? F.R[0].h / nb(t.t) : null;
}
/* Deux polygones se chevauchent-ils ? (boîtes englobantes, bases du même côté) */
function boites(F) {
  return F.P.map(function (P) {
    var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
    return [Math.min.apply(null, xs), Math.max.apply(null, xs), Math.min.apply(null, ys), Math.max.apply(null, ys)];
  });
}

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1500; g++) {
  var q = G.genere(MathsAlea(p * 7919 + g * 13), p);
  var tout = q.enonce + '|' + (q.etapes || []).join('|') + '|' + (q.choix || []).join('|') +
             '|' + (q.indices || []).join('|');
  var horsFigure = tout.replace(/<svg[\s\S]*?<\/svg>/g, '');
  if (/undefined|NaN|\[object|Infinity/.test(tout)) ko('P' + p + ' texte douteux : ' + horsFigure.slice(0, 160));
  if (/\d\.\d/.test(horsFigure)) ko('P' + p + ' nombre écrit avec un point : ' + horsFigure.match(/.{0,30}\d\.\d.{0,10}/)[0]);
  if (/\d{1,3},\d{4,}/.test(tout)) ko('P' + p + ' nombre à rallonge : ' + tout.match(/.{0,20}\d,\d{4,}.{0,6}/)[0]);
  if (!q.etapes || !q.etapes.length) ko('P' + p + ' pas de correction');
  if (!q.indices || !q.indices.length) ko('P' + p + ' pas d\'indice');
  var svg = q.enonce.indexOf('<svg') >= 0
    ? q.enonce.slice(q.enonce.indexOf('<svg'), q.enonce.indexOf('</svg>') + 6) : null;
  if (q.type === 'nombre') {
    if (!(q.reponse > 0)) ko('P' + p + ' réponse non positive : ' + q.reponse);
    if (String(q.reponse).length > 6) ko('réponse mal arrondie : ' + q.reponse);
    if (!q.unite) ko('P' + p + ' pas d\'unité');
    var plat = q.etapes.join('|').replace(/\\,|[\s\u202f]/g, '').replace(/\{,\}/g, '.').replace(/,/g, '.');
    if (plat.indexOf('mathbf{' + q.reponse + '}') < 0 && plat.indexOf('<b>' + q.reponse) < 0)
      ko('P' + p + ' la correction n\'affiche pas la réponse ' + q.reponse + ' : ' + q.etapes[q.etapes.length - 1]);
  }
  if (svg) {
    var vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/), dedans = true;
    (svg.match(/(?:x|cx|x1|x2)="([\d.]+)"/g) || []).forEach(function (a) { var v = +a.split('"')[1]; if (v < 2 || v > +vb[1] - 2) dedans = false; });
    (svg.match(/(?:[^c]y|cy|y1|y2)="([\d.]+)"/g) || []).forEach(function (a) { var v = +a.split('"')[1]; if (v < 2 || v > +vb[2] - 2) dedans = false; });
    (svg.match(/points="([^"]+)"/g) || []).forEach(function (a) {
      a.slice(8, -1).split(' ').forEach(function (c) { var xy = c.split(',').map(Number); if (xy[0] < 2 || xy[0] > +vb[1] - 2 || xy[1] < 2 || xy[1] > +vb[2] - 2) dedans = false; });
    });
    if (!dedans) ko('P' + p + ' la figure sort du dessin : ' + q.enonce.slice(0, 60));
  }
  var F, k;

  /* --- quel solide ? --- */
  if (/Quel solide obtient-on/.test(q.enonce)) {
    compte('solide');
    var vus = {};
    q.choix.forEach(function (c) { if (vus[c]) ko('deux choix identiques : ' + c); vus[c] = 1; });
    var dit = q.choix[q.correct];
    if (/<circle/.test(svg)) { if (dit !== 'Un cylindre') ko('solide : deux disques, réponse « ' + dit + ' »'); compte('solide-cylindre'); }
    else {
      F = relit(svg);
      if (!estUnPatron(F)) ko('solide : le patron montré n\'en est pas un');
      var nc = F.P[0].length;
      // un quadrilatère à quatre angles droits est un rectangle : pavé
      var droit = nc === 4 && F.P[0].every(function (a, i) {
        var b = F.P[0][(i + 1) % 4], c = F.P[0][(i + 2) % 4];
        return Math.abs((b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])) < 2;
      });
      var attendu = nc === 3 ? 'Un prisme droit à base triangulaire' : droit ? 'Un pavé droit' : 'Un prisme droit à base trapèze';
      if (dit !== attendu) ko('solide : base à ' + nc + ' côtés, réponse « ' + dit + ' »');
      if (F.T.length) ko('solide : pas de cote sur cette figure');
      compte('solide-' + (nc === 3 ? 'triangle' : droit ? 'pave' : 'trapeze'));
    }
  }

  /* --- vrai ou faux patron de prisme --- */
  else if (/est le patron d'un prisme droit\./.test(q.enonce)) {
    compte('vraiFaux');
    F = relit(svg); k = echelle(F);
    var vrai = estUnPatron(F);
    if ((q.correct === 0) !== vrai) ko('vraiFaux : le patron dessiné est ' + (vrai ? 'vrai' : 'faux') + ', la réponse dit le contraire — ' + q.etapes[0]);
    compte(vrai ? 'vraiFaux-vrai' : 'vraiFaux-faux');
    if (!/^<b>(Vrai|Faux)\.<\/b>/.test(q.etapes[0]) || /^<b>Vrai/.test(q.etapes[0]) !== vrai) ko('vraiFaux : la correction ne commence pas par le bon verdict');
    // la raison donnée est la bonne
    var n = F.P[0].length;
    if (!vrai) {
      var a0 = accroche(F, F.P[0]), a1 = accroche(F, F.P[1]);
      var genre = F.R.length !== n ? 'nombre' : (a0 && a1 && a0.haut === a1.haut) ? 'bases' : 'largeur';
      compte('vraiFaux-' + genre);
      if (genre === 'nombre' && !/il faut \d rectangles/.test(q.etapes[0])) ko('vraiFaux : mauvaise raison (nombre) — ' + q.etapes[0]);
      if (genre === 'bases' && !/même côté/.test(q.etapes[0])) ko('vraiFaux : mauvaise raison (bases) — ' + q.etapes[0]);
      if (genre === 'largeur' && !/de large/.test(q.etapes[0])) ko('vraiFaux : mauvaise raison (largeur) — ' + q.etapes[0]);
      if (genre === 'largeur' && p === 1) ko('vraiFaux : largeur fausse dès le palier 1');
    }
    // les cotes écrites sont les longueurs dessinées
    F.R.forEach(function (r) {
      var t = F.T.filter(function (x) { return x.a === 'middle' && Math.abs(x.x - (r.x + r.w / 2)) < 0.6 && Math.abs(x.y - (r.y + r.h - 8)) < 0.6; })[0];
      if (!t) ko('vraiFaux : un rectangle sans cote');
      else if (!proche(nb(t.t), r.w / k)) ko('vraiFaux : cote ' + t.t + ' pour une largeur dessinée ' + (r.w / k).toFixed(2));
    });
    var ecrites = F.T.filter(function (x) { return x.a === 'middle'; }).length;
    if (ecrites !== F.R.length + n - 1) ko('vraiFaux : il faut coter les ' + (n - 1) + ' côtés libres de la base (' + ecrites + ' cotes)');
    // deux bases ne se chevauchent pas
    var B = boites(F);
    if (B[0][0] < B[1][1] && B[1][0] < B[0][1] && B[0][2] < B[1][3] && B[1][2] < B[0][3]) ko('vraiFaux : les deux bases se chevauchent');
    var acc0 = accroche(F, F.P[0]), acc1 = accroche(F, F.P[1]);
    if (!acc0 || !acc1) ko('vraiFaux : une base n\'est accrochée à aucun rectangle');
    // … et son côté d'accroche a exactement la largeur de ce rectangle : pas de débord
    else if (!acc0.colle || !acc1.colle) ko('vraiFaux : une base déborde de son rectangle');
  }

  /* --- la largeur qui manque --- */
  else if (/marqué <b/.test(q.enonce)) {
    compte('manque');
    F = relit(svg); k = echelle(F);
    if (!estUnPatron(F)) ko('manque : le patron montré n\'en est pas un');
    var qm = F.T.filter(function (x) { return x.t === '?'; });
    if (qm.length !== 1) ko('manque : il faut un seul « ? »');
    else {
      var jr = -1;
      F.R.forEach(function (r, j) { if (Math.abs(qm[0].x - (r.x + r.w / 2)) < 0.6) jr = j; });
      var acc = accroche(F, F.P[0]), A = attendues(F, F.P[0], acc);
      if (jr < 0 || jr === acc.rect) ko('manque : le « ? » doit être sur un rectangle qui ne porte pas la base');
      else if (!proche(A.att[jr] / k, q.reponse)) ko('manque : ' + q.reponse + ' annoncé, le pliage donne ' + (A.att[jr] / k).toFixed(2));
      // la réponse est bien écrite quelque part sur la base : on peut la lire
      var lues = F.T.filter(function (x) { return x.a === 'middle' && x.t !== '?'; }).map(function (x) { return nb(x.t); });
      if (!lues.some(function (v) { return proche(v, q.reponse, 1e-9); })) ko('manque : la réponse ' + q.reponse + ' n\'est lisible nulle part sur la figure');
      compte(Math.abs(jr - acc.rect) === 1 ? 'manque-voisin' : 'manque-loin');
    }
  }

  /* --- vrai ou faux patron de cylindre --- */
  else if (/est le patron d'un cylindre\./.test(q.enonce)) {
    compte('cylVF');
    var rc = +svg.match(/<circle[^>]* r="([\d.]+)"/)[1], rw = +svg.match(/<rect[^>]* width="([\d.]+)"/)[1];
    var ferme = Math.abs(rw - 2 * Math.PI * rc) < 0.03 * rw;
    if ((q.correct === 0) !== ferme) ko('cylVF : rectangle dessiné ' + rw + ', tour du disque ' + (2 * Math.PI * rc).toFixed(1) + ', réponse contraire');
    compte(ferme ? 'cylVF-vrai' : 'cylVF-faux');
    var tx = relit(svg).T.map(function (x) { return nb(x.t); });
    if (tx.length !== 3) ko('cylVF : trois cotes attendues');
    else if (Math.abs(tx[1] / tx[0] - rw / rc) > 0.02 * rw / rc) ko('cylVF : les cotes ne sont pas à l\'échelle du dessin');
    if (/^<b>Vrai/.test(q.etapes[1]) !== ferme) ko('cylVF : verdict de la correction');
  }

  /* --- compter --- */
  else if (/est formé de <b>|Combien de <b>rectangles|De combien de <b>polygones/.test(q.enonce)) {
    compte('compter');
    var NOMS = { 'un triangle': 3, 'un quadrilatère': 4, 'un pentagone': 5, 'un hexagone': 6, 'un octogone': 8 };
    var mi = q.enonce.match(/formé de <b>(\d+)<\/b> polygones/);
    if (mi) { if (q.reponse !== mi[1] - 2) ko('compter (inverse) : ' + q.reponse); if (p === 1) ko('compter inverse au palier 1'); }
    else {
      var nm = q.enonce.match(/est (un [a-zè]+)\./), nn = nm && NOMS[nm[1]];
      if (!nn) ko('compter : base illisible ' + q.enonce);
      else if (q.reponse !== (/rectangles/.test(q.enonce) ? nn : nn + 2)) ko('compter : ' + q.reponse + ' pour ' + nm[1]);
    }
  }

  /* --- le périmètre --- */
  else if (/mises? bout à bout/.test(q.enonce)) {
    compte('perimetre');
    var nbs = (q.enonce.match(/\\\(([\d{},]+)\\\) cm/g) || []).map(function (x) { return nb(x.slice(2, -5)); });
    if (/pavé droit/.test(q.enonce)) {
      if (!proche(nbs[0] / 2 - nbs[1], q.reponse, 1e-9)) ko('périmètre (pavé) : ' + q.reponse + ' pour ' + nbs);
    } else {
      var somme = nbs.slice(1).reduce(function (a, v) { return a + v; }, 0);
      if (!proche(somme, q.reponse, 1e-9)) ko('périmètre : ' + q.reponse + ' annoncé, somme des côtés ' + somme);
      if (nbs.length < 4) ko('périmètre : il manque des côtés dans l\'énoncé');
    }
  }

  /* --- le rectangle du cylindre --- */
  else if (/cylindre/.test(q.enonce)) {
    compte('cylindre');
    var mr = q.enonce.match(/pour (rayon|diamètre) \\\((\d+)\\\)/), ml = q.enonce.match(/cm sur \\\(([\d{},]+)\\\)/);
    if (mr) {
      var ray = mr[1] === 'rayon' ? +mr[2] : mr[2] / 2;
      if (Math.abs(2 * Math.PI * ray - q.reponse) > 0.051) ko('cylindre : ' + q.reponse + ' pour un rayon ' + ray);
      if (q.tolerance !== 0.1) ko('cylindre : tolérance 0,1 attendue');
      if (mr[1] === 'diamètre') { compte('cylindre-diametre'); if (p === 1) ko('diamètre au palier 1'); }
    } else if (ml) {
      compte('cylindre-inverse');
      if (Math.round(nb(ml[1]) / (2 * Math.PI)) !== q.reponse) ko('cylindre inverse : ' + q.reponse + ' pour ' + ml[1]);
      if (p !== 4) ko('cylindre inverse avant le palier 4');
    } else ko('cylindre : énoncé illisible');
  }
  else ko('question non reconnue : ' + q.enonce.slice(0, 120));
}

['solide', 'solide-cylindre', 'solide-triangle', 'solide-pave', 'solide-trapeze', 'compter', 'vraiFaux',
 'vraiFaux-vrai', 'vraiFaux-faux', 'vraiFaux-nombre', 'vraiFaux-bases', 'vraiFaux-largeur', 'manque',
 'manque-voisin', 'manque-loin', 'perimetre', 'cylindre', 'cylindre-diametre', 'cylindre-inverse',
 'cylVF', 'cylVF-vrai', 'cylVF-faux'].forEach(function (k) {
  if (!cpt[k] || cpt[k] < 20) ko('famille trop rare ou absente : ' + k + ' (' + (cpt[k] || 0) + ')');
});
// un vrai/faux ne doit pas se deviner : ni presque toujours vrai, ni presque toujours faux
if (cpt.vraiFaux && (cpt['vraiFaux-vrai'] < 0.3 * cpt.vraiFaux || cpt['vraiFaux-vrai'] > 0.6 * cpt.vraiFaux)) ko('vraiFaux déséquilibré : ' + cpt['vraiFaux-vrai'] + ' vrais sur ' + cpt.vraiFaux);

for (var s = 0; s < 40; s++) {
  if (JSON.stringify(G.genere(MathsAlea(s), 1 + s % 4)) !== JSON.stringify(G.genere(MathsAlea(s), 1 + s % 4))) ko('tirage non reproductible');
}

if (err.length) { print('ÉCHECS :'); err.forEach(function (m) { print('  - ' + m); }); }
else print('Patrons du prisme et du cylindre, 6000 énoncés : CHAQUE PATRON DESSINÉ EST REPLIÉ PAR LE CONTRÔLE — ' +
  Object.keys(cpt).sort().map(function (k) { return k + ' ' + cpt[k]; }).join(', '));
