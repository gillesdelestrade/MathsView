/*
 * Les exercices « Aire d'une figure complexe » (5ème).
 *
 * Chaque réponse est recalculée par un autre chemin que celui du générateur :
 *   - l'aire d'une figure cotée est remesurée SUR LE DESSIN (aire du contour en
 *     pixels, moins celle du trou, ramenée à l'échelle par la cote du bord
 *     gauche) ; les autres cotes sont comparées aux longueurs dessinées ;
 *   - sur le quadrillage, l'aire est celle du polygone tracé, à l'échelle des
 *     carreaux ;
 *   - la longueur manquante est celle du côté dessiné près du « ? » ;
 *   - « quel calcul ? » : chaque proposition est ÉVALUÉE, une seule donne
 *     l'aire dessinée ;
 *   - conversions, carrelage et mur sont recalculés d'après les nombres de
 *     l'énoncé (et le plan de la pièce, quand il y en a un, est remesuré).
 */
var window = this;
load('js/alea.js'); load('exos/outils.js'); load('exos/repere-outils.js');
var G = null; var MathsExos = { register: function (g) { G = g; } };
window.MathsExos = MathsExos;
load('exos/5eme/aire-figures-complexes.js');

var err = [], cpt = {};
function ko(m) { if (err.length < 14) err.push(m); }
function compte(k) { cpt[k] = (cpt[k] || 0) + 1; }
function nb(t) { return +String(t).replace(/[\s\u202f]/g, '').replace('{,}', '.').replace(',', '.'); }
function surface(P) {                       // formule des lacets
  var s = 0;
  for (var i = 0; i < P.length; i++) {
    var q = P[(i + 1) % P.length];
    s += P[i][0] * q[1] - q[0] * P[i][1];
  }
  return Math.abs(s) / 2;
}
function polygones(svg) {
  var r = [], m, re = /<polygon points="([^"]+)"/g;
  while ((m = re.exec(svg))) r.push(m[1].split(' ').map(function (p) { return p.split(',').map(Number); }));
  return r;
}
function textes(svg) {                      // les cotes écrites, avec leur place et leur boîte
  var r = [], m, re = /<text x="([\d.]+)" y="([\d.]+)"[^>]*text-anchor="(\w+)">([^<]*)<\/text>/g;
  while ((m = re.exec(svg))) {
    var l = 8.6 * m[4].length, x = +m[1], g = m[3] === 'end' ? x - l : m[3] === 'start' ? x : x - l / 2;
    r.push({ x: g + l / 2, y: +m[2] - 5, t: m[4], g: g, d: g + l });
  }
  return r;
}
function dist(p, q) { return Math.hypot(p[0] - q[0], p[1] - q[1]); }
function milieu(p, q) { return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
function proche(a, b, tol) { return Math.abs(a - b) <= (tol || 0.03); }

/* Relit une figure cotée : l'échelle vient de la PREMIÈRE cote, celle du bord
   gauche, qui va du dernier point du contour au premier. */
function relit(svg, unite) {
  var P = polygones(svg), C = P[0], T = textes(svg);
  var cotes = T.filter(function (t) { return t.t !== '?'; }).map(function (t) {
    if (t.t.slice(-unite.length - 1) !== ' ' + unite) ko('cote sans unité « ' + unite + ' » : ' + t.t);
    return nb(t.t.replace(' ' + unite, ''));
  });
  var k = dist(C[C.length - 1], C[0]) / cotes[0];
  if (Math.abs(C[C.length - 1][0] - C[0][0]) > 0.11) ko('le bord gauche n\'est pas vertical');
  // la figure et ses cotes tiennent dans le dessin
  var vb = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  C.concat(T.map(function (t) { return [t.g, t.y]; }), T.map(function (t) { return [t.d, t.y]; })).forEach(function (p) {
    if (p[0] < 2 || p[0] > +vb[1] - 2 || p[1] < 4 || p[1] > +vb[2] - 4) ko('la figure sort du dessin : ' + p);
  });
  // deux cotes ne se superposent pas
  for (var i = 0; i < T.length; i++) for (var j = i + 1; j < T.length; j++) {
    if (T[i].g < T[j].d + 3 && T[j].g < T[i].d + 3 && Math.abs(T[i].y - T[j].y) < 15) ko('deux cotes se chevauchent : ' + T[i].t + ' / ' + T[j].t);
  }
  return { C: C, trou: P[1] || null, cotes: cotes, k: k, T: T,
           aire: (surface(C) - (P[1] ? surface(P[1]) : 0)) / (k * k),
           L: function (i, j) { return dist(C[i], C[j]) / k; } };
}

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1500; g++) {
  var q = G.genere(MathsAlea(p * 7919 + g * 13), p);
  var tout = q.enonce + '|' + (q.etapes || []).join('|') + '|' + (q.choix || []).join('|') +
             '|' + (q.indices || []).join('|');
  if (/undefined|NaN|\[object|Infinity/.test(tout)) ko('P' + p + ' texte douteux : ' + tout.slice(0, 160));
  if (/\d\.\d/.test(tout.replace(/<svg[\s\S]*?<\/svg>/g, ''))) ko('P' + p + ' nombre écrit avec un point : ' + tout.replace(/<svg[\s\S]*?<\/svg>/g, '').match(/.{0,30}\d\.\d.{0,10}/)[0]);
  if (!q.etapes || !q.etapes.length) ko('P' + p + ' pas de correction');
  if (!q.indices || !q.indices.length) ko('P' + p + ' pas d\'indice');
  var svg = q.enonce.indexOf('<svg') >= 0
    ? q.enonce.slice(q.enonce.indexOf('<svg'), q.enonce.indexOf('</svg>') + 6) : null;
  if (q.type === 'nombre') {
    if (!(q.reponse > 0)) ko('P' + p + ' réponse non positive : ' + q.reponse);
    if (Math.abs(q.reponse * 100 - Math.round(q.reponse * 100)) > 1e-7) ko('réponse non décimale simple : ' + q.reponse);
    if (String(q.reponse).length > 9) ko('réponse mal arrondie : ' + q.reponse);
    if (!q.unite) ko('P' + p + ' pas d\'unité');
    // la correction doit annoncer la réponse, en gras
    var plat = q.etapes.join('|').replace(/\\,|[\s\u202f]/g, '').replace(/\{,\}/g, '.').replace(/,/g, '.');
    if (plat.indexOf('mathbf{' + q.reponse + '}') < 0 && plat.indexOf('<b>' + q.reponse) < 0)
      ko('P' + p + ' la correction n\'affiche pas la réponse ' + q.reponse + ' : ' + q.etapes[q.etapes.length - 1]);
  }
  var f;

  /* --- sur quadrillage --- */
  if (/chaque carreau mesure/.test(q.enonce)) {
    compte('grille');
    var P = polygones(svg)[0];
    var xs = [], m, re = /<line x1="([\d.]+)" y1="[\d.]+" x2="\1"/g;
    while ((m = re.exec(svg))) xs.push(+m[1]);
    xs.sort(function (a, b) { return a - b; });
    var pas = xs[1] - xs[0];
    var mesure = surface(P) / (pas * pas);
    if (Math.abs(mesure - q.reponse) > 0.15) ko('grille : ' + q.reponse + ' annoncé, ' + mesure.toFixed(2) + ' dessiné');
    // chaque sommet est sur un nœud du quadrillage, et dans le quadrillage
    P.forEach(function (s) {
      var u = (s[0] - xs[0]) / pas;
      if (Math.abs(u - Math.round(u)) > 0.03) ko('grille : sommet hors des nœuds');
      if (s[0] < xs[0] - 0.5 || s[0] > xs[xs.length - 1] + 0.5) ko('grille : la figure sort du quadrillage');
    });
    if (p >= 3) ko('grille : absente des paliers 3 et 4');
  }

  /* --- la longueur manquante --- */
  else if (/marqué d'un/.test(q.enonce)) {
    compte('manque');
    f = relit(svg, 'cm');
    var qm = f.T.filter(function (t) { return t.t === '?'; });
    if (qm.length !== 1) ko('manque : il faut un seul « ? »');
    else {
      var pos = [qm[0].x, qm[0].y];
      var horizontal = dist(pos, milieu(f.C[2], f.C[3])) < dist(pos, milieu(f.C[3], f.C[4]));
      var vrai = horizontal ? f.L(2, 3) : f.L(3, 4);
      if (!proche(vrai, q.reponse)) ko('manque : ' + q.reponse + ' annoncé, côté dessiné ' + vrai.toFixed(2));
      compte(horizontal ? 'manque-horizontal' : 'manque-vertical');
    }
    if (f.cotes.length !== 4) ko('manque : 4 cotes attendues');
  }

  /* --- quel calcul ? --- */
  else if (/Quel calcul donne/.test(q.enonce)) {
    compte('strategie');
    f = relit(svg, 'cm');
    if (q.type !== 'qcm' || q.choix.length !== 4) ko('strategie : QCM à 4 choix attendu');
    var vus = {};
    q.choix.forEach(function (c, i) {
      if (vus[c]) ko('deux choix identiques : ' + c); vus[c] = 1;
      if (!/^[\d ×+−()]+$/.test(c)) { ko('strategie : choix illisible ' + c); return; }
      var v = eval(c.replace(/×/g, '*').replace(/−/g, '-'));
      if ((i === q.correct) !== proche(v, f.aire, 0.2)) ko('strategie : « ' + c + ' » = ' + v + ', aire dessinée ' + f.aire.toFixed(2) + (i === q.correct ? ' (donné pour juste)' : ' (donné pour faux)'));
    });
    compte(/−/.test(q.choix[q.correct]) ? 'strategie-soustraction' : 'strategie-addition');
  }

  /* --- l'aire d'une figure cotée --- */
  else if (/Calcule l'<b>aire<\/b> de la partie colorée/.test(q.enonce)) {
    f = relit(svg, 'cm');
    var sorte = /Tous les angles/.test(q.enonce) ? 'L' : /découpé un rectangle/.test(q.enonce) ? 'cadre'
              : /et d'un demi-disque/.test(q.enonce) ? 'plus' : /retiré un demi-disque/.test(q.enonce) ? 'moins'
              : /et d'un triangle/.test(q.enonce) ? 'maison' : '?';
    compte('cotee-' + sorte);
    var rond = sorte === 'plus' || sorte === 'moins';
    if (Math.abs(f.aire - q.reponse) > (rond ? 0.1 : 0.03) + 0.005 * q.reponse) ko(sorte + ' : ' + q.reponse + ' annoncé, ' + f.aire.toFixed(3) + ' dessiné');
    if (rond !== /dixième/.test(q.enonce)) ko(sorte + ' : la consigne d\'arrondi ne va pas avec la figure');
    if (rond && (q.tolerance !== 0.1 || Math.abs(q.reponse * 10 - Math.round(q.reponse * 10)) > 1e-9)) ko(sorte + ' : réponse au dixième et tolérance 0,1 attendues');
    if (rond && p <= 2) ko('demi-disque au palier ' + p);
    // les cotes écrites sont les longueurs dessinées
    if (sorte === 'L') {
      if (!proche(f.L(0, 1), f.cotes[1]) || !proche(f.L(4, 5), f.cotes[2]) || !proche(f.L(1, 2), f.cotes[3])) ko('L : une cote ne correspond pas au dessin ' + f.cotes);
      if (f.cotes.length !== 4) ko('L : la longueur manquante ne doit pas être écrite');
    } else if (sorte === 'maison') {
      if (!proche(f.L(0, 1), f.cotes[1])) ko('maison : largeur fausse');
      if (!proche((f.C[2][1] - f.C[3][1]) / f.k, f.cotes[2])) ko('maison : hauteur du toit fausse');
      if (!/stroke-dasharray/.test(svg)) ko('maison : la hauteur du toit doit être tracée');
    } else if (sorte === 'cadre') {
      if (!f.trou) ko('cadre : pas de trou dessiné');
      else if (!proche(f.L(0, 1), f.cotes[1]) || !proche(dist(f.trou[0], f.trou[1]) / f.k, f.cotes[2]) ||
               !proche(dist(f.trou[1], f.trou[2]) / f.k, f.cotes[3])) ko('cadre : une cote ne correspond pas au dessin');
    } else if (sorte === 'plus') {
      if (!proche(f.L(0, 1), f.cotes[1])) ko('plus : largeur fausse');
    } else if (sorte === 'moins') {
      if (!proche(f.L(f.C.length - 2, f.C.length - 1), f.cotes[1])) ko('moins : largeur fausse');
      // l'ouverture du demi-disque : du 2e point au 26e (arc de 24 segments)
      if (!proche(dist(f.C[1], f.C[25]) / f.k, f.cotes[2])) ko('moins : diamètre faux');
    } else ko('figure cotée de sorte inconnue');
  }

  /* --- convertir --- */
  else if (/Exprime cette aire/.test(q.enonce)) {
    compte('conversion');
    var EXP = { 'm²': 0, 'dm²': 2, 'cm²': 4 };
    var mc = q.enonce.match(/aire de <b>([\d\s\u202f,]+) (m²|dm²|cm²)<\/b>.*en <b>(m²|dm²|cm²)<\/b>/);
    if (!mc) ko('conversion : énoncé illisible ' + q.enonce);
    else {
      var attendu = nb(mc[1]) * Math.pow(10, EXP[mc[3]] - EXP[mc[2]]);
      if (Math.abs(attendu - q.reponse) > 1e-6 * attendu) ko('conversion : ' + mc[1] + ' ' + mc[2] + ' → ' + q.reponse + ' ' + mc[3]);
      if (mc[2] === mc[3] || q.unite !== mc[3]) ko('conversion : unités incohérentes');
      compte(EXP[mc[3]] > EXP[mc[2]] ? 'conversion-multiplier' : 'conversion-diviser');
      if (Math.abs(EXP[mc[3]] - EXP[mc[2]]) === 4) { compte('conversion-deux-rangs'); if (p < 3) ko('conversion m² ↔ cm² avant le palier 3'); }
    }
    if (p === 1) ko('conversion au palier 1');
  }

  /* --- le carrelage --- */
  else if (/carreaux carrés/.test(q.enonce)) {
    compte('carrelage');
    var c = +q.enonce.match(/<b>(\d+) cm<\/b>/)[1], m2;
    if (svg) { f = relit(svg, 'm'); m2 = f.aire; compte('carrelage-en-L'); }
    else { var mm = q.enonce.match(/\\\((\d+)\\\) m sur \\\((\d+)\\\) m/); m2 = mm[1] * mm[2]; }
    var combien = m2 / ((c / 100) * (c / 100));
    if (Math.abs(combien - q.reponse) > 0.02 * combien || q.reponse !== Math.round(q.reponse)) ko('carrelage : ' + q.reponse + ' annoncé, ' + combien.toFixed(1) + ' recalculé');
    if (100 % c) ko('carrelage : des carreaux de ' + c + ' cm ne tombent pas juste');
    if (tout.indexOf('10\\,000') < 0) ko('carrelage : la correction ne donne pas 1 m² = 10 000 cm²');
    if (p <= 2) ko('carrelage avant le palier 3');
  }

  /* --- le mur --- */
  else if (/aire à peindre/.test(q.enonce)) {
    compte('mur');
    var mu = q.enonce.match(/mesure \\\(([\d{},]+)\\\) m de long et \\\(([\d{},]+)\\\) m de haut.*de \\\((\d+)\\\) cm sur \\\((\d+)\\\) cm/);
    if (!mu) ko('mur : énoncé illisible ' + q.enonce);
    else {
      var Lm = nb(mu[1]), hm = nb(mu[2]), am = mu[3] / 100, bm = mu[4] / 100;
      if (Math.abs(Lm * hm - am * bm - q.reponse) > 1e-9) ko('mur : ' + q.reponse + ' annoncé, ' + (Lm * hm - am * bm) + ' recalculé');
      if (am >= Lm || bm >= hm) ko('mur : l\'ouverture (' + am + ' × ' + bm + ') ne tient pas dans le mur (' + Lm + ' × ' + hm + ')');
      if (q.unite !== 'm²') ko('mur : réponse attendue en m²');
    }
  }
  else ko('question non reconnue : ' + q.enonce.slice(0, 120));
}

/* Chaque famille sort, et les deux formes de chaque question aussi. */
['grille', 'manque', 'manque-horizontal', 'manque-vertical', 'strategie', 'strategie-addition',
 'strategie-soustraction', 'cotee-L', 'cotee-maison', 'cotee-cadre', 'cotee-plus', 'cotee-moins',
 'conversion', 'conversion-multiplier', 'conversion-diviser', 'conversion-deux-rangs',
 'carrelage', 'carrelage-en-L', 'mur'].forEach(function (k) {
  if (!cpt[k] || cpt[k] < 20) ko('famille trop rare ou absente : ' + k + ' (' + (cpt[k] || 0) + ')');
});

/* Même graine, même question. */
for (var s = 0; s < 40; s++) {
  if (JSON.stringify(G.genere(MathsAlea(s), 1 + s % 4)) !== JSON.stringify(G.genere(MathsAlea(s), 1 + s % 4))) ko('tirage non reproductible');
}

if (err.length) { print('ÉCHECS :'); err.forEach(function (m) { print('  - ' + m); }); }
else print('Aire d\'une figure complexe, 6000 énoncés : TOUTES LES AIRES SONT REMESURÉES SUR LE DESSIN — ' +
  Object.keys(cpt).sort().map(function (k) { return k + ' ' + cpt[k]; }).join(', '));
