/*
 * Les exercices « Le parallélogramme : propriétés et aire » (5ème).
 *
 * Chaque réponse est recalculée par un autre chemin que celui du générateur :
 *   - l'aire d'une figure cotée est remesurée SUR LE DESSIN (aire du polygone
 *     en pixels, ramenée à l'échelle par la cote de la base) — une figure qui
 *     ne serait pas à l'échelle, ou une cote qui mentirait, se voit ;
 *   - sur le quadrillage, l'aire est celle du polygone tracé, à l'échelle des
 *     carreaux ;
 *   - le quatrième sommet est relu d'après les points dessinés : les diagonales
 *     doivent avoir le même milieu, et aucun leurre ne doit y arriver ;
 *   - les questions sans figure sont recalculées d'après les nombres de l'énoncé.
 */
var window = this;
load('js/alea.js'); load('exos/outils.js'); load('exos/repere-outils.js');
var G = null; var MathsExos = { register: function (g) { G = g; } };
window.MathsExos = MathsExos;
load('exos/5eme/parallelogramme.js');

var err = [], cpt = {};
function ko(m) { if (err.length < 14) err.push(m); }
function compte(k) { cpt[k] = (cpt[k] || 0) + 1; }
function nb(t) { return +String(t).replace('{,}', '.').replace(',', '.').replace('−', '-'); }
function coords(txt) {
  var m = txt.match(/\(([−\-\d,]+) ; ([−\-\d,]+)\)/);
  return m ? [nb(m[1]), nb(m[2])] : null;
}
function surface(P) {                       // formule des lacets
  var s = 0;
  for (var i = 0; i < P.length; i++) {
    var q = P[(i + 1) % P.length];
    s += P[i][0] * q[1] - q[0] * P[i][1];
  }
  return Math.abs(s) / 2;
}
function polygone(svg) {
  var m = svg.match(/<polygon points="([^"]+)"/);
  return m ? m[1].split(' ').map(function (p) { return p.split(',').map(Number); }) : null;
}
function cotes(svg) {                       // les textes « 7,5 cm » de la figure, dans l'ordre
  var r = [], m, re = />([\d,]+) cm<\/text>/g;
  while ((m = re.exec(svg))) r.push(nb(m[1]));
  return r;
}
function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
function donnee(enonce, nom) {              // « AB = 7{,}5 » dans l'énoncé
  var m = enonce.match(new RegExp(nom + ' = ([\\d{},]+)'));
  return m ? nb(m[1]) : null;
}

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1500; g++) {
  var q = G.genere(MathsAlea(p * 7919 + g * 13), p);
  var tout = q.enonce + '|' + (q.etapes || []).join('|') + '|' + (q.choix || []).join('|') +
             '|' + (q.indices || []).join('|');
  if (/undefined|NaN|\[object|Infinity/.test(tout)) ko('P' + p + ' texte douteux : ' + tout.slice(0, 160));
  if (!q.etapes || !q.etapes.length) ko('P' + p + ' pas de correction');
  if (!q.indices || !q.indices.length) ko('P' + p + ' pas d\'indice');
  var svg = q.enonce.indexOf('<svg') >= 0
    ? q.enonce.slice(q.enonce.indexOf('<svg'), q.enonce.indexOf('</svg>') + 6) : null;
  if (q.type === 'nombre') {
    if (!(q.reponse > 0)) ko('P' + p + ' réponse non positive : ' + q.reponse);
    // la réponse doit s'écrire : au plus deux décimales
    if (Math.abs(q.reponse * 100 - Math.round(q.reponse * 100)) > 1e-9) ko('réponse non décimale simple : ' + q.reponse);
    if (!q.unite) ko('P' + p + ' pas d\'unité');
    // la dernière étape de calcul doit annoncer la réponse
    if (tout.indexOf('\\mathbf{' + String(q.reponse).replace('.', '{,}') + '}') < 0 &&
        tout.indexOf('<b>' + q.reponse + '</b>') < 0)
      ko('P' + p + ' la correction n\'affiche pas la réponse ' + q.reponse + ' : ' + q.etapes[q.etapes.length - 1]);
  }
  if (q.type === 'qcm') {
    var vus = {};
    q.choix.forEach(function (c) { if (vus[c]) ko('deux choix identiques : ' + c); vus[c] = 1; });
    if (!(q.correct >= 0 && q.correct < q.choix.length)) ko('index de bonne réponse hors des choix');
  }

  /* --- l'aire sur le quadrillage --- */
  if (/chaque carreau mesure/.test(q.enonce)) {
    compte('grille');
    var P = polygone(svg);
    // l'échelle : l'écart entre deux lignes verticales voisines du quadrillage
    var xs = [], m, re = /<line x1="([\d.]+)" y1="[\d.]+" x2="\1"/g;
    while ((m = re.exec(svg))) xs.push(+m[1]);
    xs.sort(function (a, b) { return a - b; });
    var pas = xs[1] - xs[0];
    var mesure = surface(P) / (pas * pas);
    if (Math.abs(mesure - q.reponse) > 0.15) ko('grille : ' + q.reponse + ' annoncé, ' + mesure.toFixed(2) + ' dessiné');
    // deux côtés horizontaux, sinon « la base est le côté horizontal » est faux
    if (Math.abs(P[0][1] - P[1][1]) > 0.01 || Math.abs(P[2][1] - P[3][1]) > 0.01) ko('grille : base non horizontale');
    if ((p === 1) !== /stroke-dasharray/.test(svg)) ko('grille : hauteur tracée au mauvais palier');
    continue;
  }

  /* --- une figure cotée : aire du parallélogramme ou du triangle --- */
  if (svg && /cm<\/text>/.test(svg)) {
    var tri = /triangle/.test(q.enonce);
    compte(tri ? 'triangle-figure' : 'aire');
    var Q = polygone(svg), c = cotes(svg);
    var echelle = dist(Q[0], Q[1]) / c[0];              // pixels par cm, d'après la base
    var aire = surface(Q) / (echelle * echelle);
    var att = tri ? aire / 2 : aire;
    if (Math.abs(att - q.reponse) > 0.012 * att + 0.05) ko('figure : ' + q.reponse + ' annoncé, ' + att.toFixed(2) + ' dessiné');
    if (Math.abs(c[0] * c[1] / (tri ? 2 : 1) - q.reponse) > 1e-9) ko('figure : base × hauteur ne donne pas la réponse');
    // la hauteur dessinée : trait en pointillés, vertical, de la bonne longueur
    var h = svg.match(/<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"[^>]*stroke-dasharray/);
    if (!h) { ko('figure : hauteur absente'); continue; }
    if (Math.abs(+h[1] - +h[3]) > 0.01) ko('figure : hauteur non perpendiculaire à la base');
    if (Math.abs(Math.abs(+h[2] - +h[4]) / echelle - c[1]) > 0.05) ko('figure : hauteur dessinée ≠ cote');
    // son pied est SUR la base
    var xa = Math.min(Q[0][0], Q[1][0]), xb = Math.max(Q[0][0], Q[1][0]);
    if (+h[1] < xa - 0.01 || +h[1] > xb + 0.01) ko('figure : le pied de la hauteur sort de la base');
    // le côté penché, quand il est coté, a bien la longueur dessinée
    if (c.length === 3) {
      var pen = Math.min(dist(Q[1], Q[2]), dist(Q[3], Q[0])) / echelle;
      if (Math.abs(pen - c[2]) > 0.06) ko('figure : côté penché coté ' + c[2] + ', dessiné ' + pen.toFixed(2));
      if (c[2] <= c[1]) ko('figure : côté penché plus court que la hauteur');
      if (p === 1) ko('figure : côté penché coté dès le palier 1');
    } else if (!tri && p >= 2) ko('figure : pas de côté penché coté au palier ' + p);
    // le triangle coloré est bien la moitié du parallélogramme
    if (tri) {
      var t = svg.match(/<path d="M ([\d.,]+) L ([\d.,]+) L ([\d.,]+) Z"/);
      var T = [t[1], t[2], t[3]].map(function (z) { return z.split(',').map(Number); });
      if (Math.abs(surface(T) * 2 - surface(Q)) > 0.01 * surface(Q)) ko('triangle : la partie colorée n\'est pas la moitié');
      var nom = q.enonce.match(/triangle<\/b> \\\((\w+)\\\)/)[1];
      var S = { A: Q[0], B: Q[1], C: Q[2], D: Q[3] };
      nom.split('').forEach(function (l) {
        if (!T.some(function (z) { return dist(z, S[l]) < 0.2; })) ko('triangle : ' + nom + ' n\'est pas le triangle coloré');
      });
    }
    continue;
  }

  /* --- le quatrième sommet --- */
  if (/Où faut-il placer/.test(q.enonce)) {
    compte('sommet');
    var pts = {}, mm, rc = /<circle cx="([\d.]+)" cy="([\d.]+)" r="4.5" fill="([^"]+)"/g;
    while ((mm = rc.exec(svg))) pts[mm[3]] = [+mm[1], +mm[2]];
    var A = pts['#2563eb'], B = pts['#7c3aed'], C = pts['#ea580c'];
    if (!A || !B || !C) { ko('sommet : A, B ou C absent'); continue; }
    // les coordonnées annoncées dans la correction, pour retrouver l'échelle
    var cB = coords(q.etapes[1]), cA = coords(q.etapes[1].split('à')[1]), cC = coords(q.etapes[2]);
    var kx = cA[0] !== cB[0] ? (A[0] - B[0]) / (cA[0] - cB[0]) : (C[0] - B[0]) / (cC[0] - cB[0]);
    function px(c) { return [B[0] + (c[0] - cB[0]) * kx, B[1] - (c[1] - cB[1]) * kx]; }
    if (dist(px(cA), A) > 0.3 || dist(px(cC), C) > 0.3) ko('sommet : la correction ne lit pas les points dessinés');
    q.choix.forEach(function (ch, i) {
      var D = px(coords(ch));
      var para = dist([(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], [(B[0] + D[0]) / 2, (B[1] + D[1]) / 2]) < 0.3;
      if (para !== (i === q.correct)) ko('sommet : ' + ch + (para ? ' convient aussi' : ' ne convient pas'));
      if (D[0] < 20 || D[0] > 410 || D[1] < 20 || D[1] > 330) ko('sommet : ' + ch + ' sort du repère');
    });
    // A, B, C ne sont pas alignés
    if (surface([A, B, C]) < 200) ko('sommet : figure trop aplatie');
    continue;
  }

  /* --- aire, base, hauteur : à l'envers --- */
  if (/a une aire de .* cm².<br>(Sa base|La hauteur)/.test(q.enonce)) {
    compte('inverse');
    var n = q.enonce.match(/\\\(([\d{},]+)\\\)/g).map(function (z) { return nb(z.slice(2, -2)); });
    if (Math.abs(n[0] / n[1] - q.reponse) > 1e-9) ko('inverse : ' + n[0] + ' ÷ ' + n[1] + ' ≠ ' + q.reponse);
    continue;
  }
  if (/hauteur relative à la base \\\(\[BC\]\\\)/.test(q.enonce)) {
    compte('deuxHauteurs');
    var ab = donnee(q.enonce, 'AB'), bc = donnee(q.enonce, 'BC');
    var h1 = nb(q.enonce.match(/mesure \\\(([\d{},]+)\\\) cm/)[1]);
    if (Math.abs(ab * h1 - bc * q.reponse) > 1e-9) ko('deux hauteurs : les deux calculs d\'aire diffèrent');
    // un parallélogramme qui existe : une hauteur est plus courte que l'autre côté
    if (!(h1 < bc && q.reponse < ab)) ko('deux hauteurs : parallélogramme impossible (' + [ab, bc, h1, q.reponse] + ')');
    continue;
  }
  if (/Le triangle \\\(ABD\\\) a une aire/.test(q.enonce)) {
    compte('triangle-double');
    var ta = nb(q.enonce.match(/aire de \\\(([\d{},]+)\\\)/)[1]);
    if (Math.abs(2 * ta - q.reponse) > 1e-9) ko('triangle : le double de ' + ta + ' n\'est pas ' + q.reponse);
    continue;
  }

  /* --- côtés, périmètre, diagonales --- */
  if (q.type === 'nombre') {
    var AB = donnee(q.enonce, 'AB'), BC = donnee(q.enonce, 'BC');
    var dem = (q.enonce.match(/Combien mesure \\\((\w+)\\\)/) || [])[1];
    var attendu = null;
    if (/périmètre<\/b>/.test(q.enonce)) { compte('perimetre'); attendu = 2 * (AB + BC); }
    else if (/de périmètre/.test(q.enonce)) {
      compte('perimInv');
      attendu = nb(q.enonce.match(/périmètre \\\(([\d{},]+)\\\)/)[1]) / 2 - AB;
    }
    else if (dem === 'CD') { compte('cote'); attendu = AB; }
    else if (dem === 'AD') { compte('cote'); attendu = BC; }
    else if (/de centre/.test(q.enonce)) {
      compte('diag');
      if (!/<circle/.test(svg)) ko('diag : le centre O n\'est pas dessiné');
      var AC = donnee(q.enonce, 'AC'), BD = donnee(q.enonce, 'BD');
      var OA = donnee(q.enonce, 'OA') || donnee(q.enonce, 'OC'), OB = donnee(q.enonce, 'OB') || donnee(q.enonce, 'OD');
      if (dem === 'AC') attendu = 2 * OA;
      else if (dem === 'BD') attendu = 2 * OB;
      else if (dem === 'OA' || dem === 'OC') attendu = AC / 2;
      else if (dem === 'OB' || dem === 'OD') attendu = BD / 2;
    }
    if (attendu === null || isNaN(attendu)) { ko('question non reconnue : ' + q.enonce.slice(-120)); continue; }
    if (Math.abs(attendu - q.reponse) > 1e-9) ko((dem || 'périmètre') + ' : ' + q.reponse + ' au lieu de ' + attendu);
    continue;
  }

  /* --- parallélogrammes particuliers --- */
  if (q.type === 'qcm') {
    compte('particulier');
    var e = q.enonce;
    var memeLg = /diagonales ont la <b>même longueur/.test(e), perp = /perpendiculaires/.test(e);
    var droit = /angle droit/.test(e), consec = /consécutifs/.test(e);
    var rect = memeLg || droit, los = perp || consec;
    var doit = rect && los ? 'Un carré' : rect ? 'Un rectangle' : los ? 'Un losange' : 'On ne peut rien dire de plus';
    if (q.choix[q.correct] !== doit) ko('particulier : « ' + q.choix[q.correct] + ' » au lieu de « ' + doit + ' »');
    continue;
  }
  if (q.type === 'vraifaux') { compte('vf'); continue; }
  ko('question non classée : ' + q.enonce.slice(0, 100));
}

/* Chaque palier propose plusieurs familles, et toutes sont sorties. */
var FAMILLES = ['grille', 'aire', 'triangle-figure', 'triangle-double', 'inverse', 'deuxHauteurs',
                'cote', 'perimetre', 'perimInv', 'diag', 'sommet', 'particulier', 'vf'];
FAMILLES.forEach(function (f) { if (!cpt[f]) ko('famille jamais tirée : ' + f); });

/* Vrai/faux : autant de vrai que de faux possibles, et les deux sortent. */
var vf = { 0: 0, 1: 0 };
for (var s = 0; s < 3000; s++) {
  var v = G.genere(MathsAlea(500000 + s), 2);
  if (v.type === 'vraifaux') vf[v.correct]++;
}
if (!vf[0] || !vf[1]) ko('vrai/faux : une seule réponse possible');

/* Le même tirage redonne le même énoncé (rejeu depuis la graine). */
for (var r = 0; r < 200; r++) {
  var a1 = G.genere(MathsAlea(900 + r), 1 + r % 4), a2 = G.genere(MathsAlea(900 + r), 1 + r % 4);
  if (a1.enonce !== a2.enonce || a1.reponse !== a2.reponse) ko('rejeu : la graine ' + (900 + r) + ' ne redonne pas le même énoncé');
}

print('familles : ' + JSON.stringify(cpt));
print('vrai/faux : ' + vf[0] + ' vrai, ' + vf[1] + ' faux');
print(err.length ? 'ÉCHECS :\n - ' + err.join('\n - ') : 'TOUTES LES RÉPONSES SONT VÉRIFIÉES');
