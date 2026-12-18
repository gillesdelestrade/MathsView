/*
 * Les exercices « Le rayon de lumière et les ombres » (5ème, physique-chimie).
 *
 * Les schémas sont relus dans leur SVG (lampe, balle, écran, œil, lettres,
 * rayons) et la géométrie refaite ICI avec la distance d'un point à un
 * segment : un point voit la lampe si le segment qui les joint ne touche pas
 * la balle. C'est le contrôle qui dit dans quelle zone se trouve chaque
 * lettre, si l'œil est dans l'ombre, et lequel des trois rayons est correct
 * (droit, fléché depuis la lampe, sans traverser la balle). Pour la taille de
 * l'ombre, chaque geste est rejoué sur un modèle chiffré.
 */
load('tests/exos-pc-circuit-decor.js');
load('exos/pc/5eme/rayon-ombres.js');
if (!G || G.id !== 'pc-rayon-ombres' || G.level !== '5eme' || G.competence !== 'pc-rayon-ombres') { print('ÉCHEC : le générateur ne s\'enregistre pas comme prévu'); throw new Error('register'); }

function d2(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
function dSeg(p, a, b) {
  var vx = b[0] - a[0], vy = b[1] - a[1], l2 = vx * vx + vy * vy, t = l2 ? ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / l2 : 0;
  t = Math.max(0, Math.min(1, t));
  return d2(p, [a[0] + t * vx, a[1] + t * vy]);
}
function num(re, s) { var m = re.exec(s); return m ? +m[1] : NaN; }
function lire(enonce, nom) {
  var m = /<svg class="exo-figure ombres"[\s\S]*?<\/svg>/.exec(enonce);
  if (!m) { ko(nom + ' : pas de schéma'); return null; }
  var svg = m[0], src = /<circle class="source"[^>]*>/.exec(svg), bal = /<circle class="balle"[^>]*>/.exec(svg), ec = /<line class="ecran"[^>]*>/.exec(svg), oe = /<ellipse class="oeil"[^>]*>/.exec(svg), g;
  if (!src || !bal) { ko(nom + ' : lampe ou balle absente du schéma'); return null; }
  var f = { svg: svg, S: [num(/cx="([\d.]+)"/, src[0]), num(/cy="([\d.]+)"/, src[0])], C: [num(/cx="([\d.]+)"/, bal[0]), num(/cy="([\d.]+)"/, bal[0])], R: num(/ r="([\d.]+)"/, bal[0]) };
  if (ec) { f.XE = num(/x1="([\d.]+)"/, ec[0]); f.YB = num(/y1="([\d.]+)"/, ec[0]); f.YT = num(/y2="([\d.]+)"/, ec[0]); }
  if (oe) f.E = [num(/cx="([\d.]+)"/, oe[0]), num(/cy="([\d.]+)"/, oe[0])];
  f.cone = /class="cone"/.test(svg);
  f.cache = function (p) { return dSeg(f.C, f.S, p) < f.R; };          // la lampe est-elle cachée depuis p ?
  f.lettres = []; var rl = /<text class="lettre" x="([\d.]+)" y="([\d.]+)"[^>]*>(\w)<\/text>/g;
  while ((g = rl.exec(svg))) f.lettres.push({ p: [+g[1], +g[2] - 4], l: g[3] });
  f.numeros = []; var rn = /<text class="numero" x="([\d.]+)" y="([\d.]+)"[^>]*>(\d)<\/text>/g;
  while ((g = rn.exec(svg))) f.numeros.push({ y: +g[2] - 4, n: +g[3] });
  f.pointes = []; var rp = /<polygon class="pointe" points="([^"]+)"/g;
  while ((g = rp.exec(svg))) f.pointes.push(g[1].split(' ').map(function (c) { return c.split(',').map(Number); }));
  f.rayons = []; var rr = /<(line|path) class="rayon"([^>]*)>/g;
  while ((g = rr.exec(svg))) {
    if (g[1] === 'line') f.rayons.push({ courbe: false, a: [num(/x1="([\d.]+)"/, g[2]), num(/y1="([\d.]+)"/, g[2])], b: [num(/x2="([\d.]+)"/, g[2]), num(/y2="([\d.]+)"/, g[2])] });
    else { var q = /d="M ([\d.]+) ([\d.]+) Q ([\d.-]+) ([\d.-]+) ([\d.]+) ([\d.]+)"/.exec(g[2]); if (!q) { ko(nom + ' : courbe illisible'); continue; } f.rayons.push({ courbe: true, a: [+q[1], +q[2]], b: [+q[5], +q[6]], ctrl: [+q[3], +q[4]] }); }
  }
  // l'ombre portée dessinée doit être celle que le contrôle calcule
  var op = /<line class="ombre-portee"[^>]*>/.exec(svg);
  if (op) {
    var y1 = num(/y1="([\d.]+)"/, op[0]), y2 = num(/y2="([\d.]+)"/, op[0]), bas = null, haut = null;
    for (var y = f.YB; y <= f.YT; y += 0.1) if (f.cache([f.XE, y])) { if (bas === null) bas = y; haut = y; }
    if (bas === null || Math.abs(bas - y1) > 0.3 || Math.abs(haut - y2) > 0.3) ko(nom + ' : l\'ombre portée dessinée n\'est pas à sa place');
    if (!(y1 > f.YB + 10 && y2 < f.YT - 10)) ko(nom + ' : l\'écran doit garder une partie éclairée de chaque côté');
  }
  if (f.S[0] >= f.C[0] - f.R - 20) ko(nom + ' : la lampe doit être nettement à gauche de la balle');
  return f;
}
// dans quelle zone se trouve ce point ?
function zoneDe(f, p) {
  if (d2(p, f.C) < f.R) return (f.S[0] - p[0]) * (p[0] - f.C[0]) + (f.S[1] - p[1]) * (p[1] - f.C[1]) < 0 ? 'propre' : 'face-eclairee';
  if (p[0] > f.XE) return f.cache([f.XE, p[1]]) ? 'portee' : 'eclairee';
  return f.cache(p) ? 'cone' : 'lumiere';
}
var DEMANDE = [[/l'ombre propre/, 'propre'], [/le cône d'ombre/, 'cone'], [/l'ombre portée/, 'portee'], [/partie éclairée de l'écran/, 'eclairee']];

// La taille de l'ombre : lampe en 0, balle (rayon r) en b, écran en e — hauteur de l'ombre par les rayons tangents.
function ombre(m) { if (!m.allumee) return 0; return 2 * (m.e - m.s) * Math.tan(Math.asin(m.r / (m.b - m.s))); }
var GESTES = [[/approche la lampe/, function (m) { m.s += 30; }], [/éloigne la lampe/, function (m) { m.s -= 30; }], [/éloigne l'écran/, function (m) { m.e += 40; }], [/approche l'écran/, function (m) { m.e -= 40; }],
              [/balle plus grosse/, function (m) { m.r += 5; }], [/balle plus petite/, function (m) { m.r -= 5; }], [/éteint la lampe/, function (m) { m.allumee = false; }], [/fait tourner la balle/, function (m) { }]];

var VF = [[/se propage en ligne droite/, true], [/peut contourner un objet opaque/, false], [/flèche d'un rayon indique le sens/, true], [/L'ombre propre est la partie de l'objet/, true], [/L'ombre portée se trouve sur l'objet/, false],
          [/Le cône d'ombre est la zone située derrière/, true], [/dans le cône d'ombre voit la source/, false], [/Un objet opaque laisse passer/, false], [/Sans source de lumière/, true], [/éloigne l'écran de l'objet, l'ombre portée grandit/, true],
          [/par une ligne courbe/, false], [/Les rayons limites sont ceux qui frôlent/, true]];
var SAVOIR = [[/Pourquoi une ombre se forme/, /ligne droite et ne peut pas le contourner/], [/tache sombre qui apparaît sur un écran/, /^l'ombre portée$/], [/partie non éclairée d'un objet/, /^l'ombre propre$/], [/zone de l'espace, derrière l'objet/, /^le cône d'ombre$/],
              [/cône d'ombre d'un arbre/, /^l'arbre, qui cache le Soleil$/], [/Dans quel sens trace-t-on/, /^de la source vers l'objet éclairé$/]];
var MOTS = [[/se propage en ligne…/, 'droite'], [/ne laisse pas passer/, 'opaque'], [/sur l'écran ?, derrière un objet/, 'ombre portée']];
function parmi(table, s, nom) {
  var r = table.filter(function (x) { return x[0].test(s); });
  if (r.length !== 1) { ko(nom + ' : question inconnue ou ambiguë : « ' + s + ' »'); return null; }
  vu(nom.replace(/^.*, /, '') + '#' + table.indexOf(r[0]));
  return r[0][1];
}

tirer(500, function (q, nom, s, palier) {
  var f, bonne = q.type === 'qcm' ? q.choix[q.correct] : null;
  if (/^zone/.test(q.famille)) {
    f = lire(q.enonce, nom); if (!f) return;
    var dem = parmi(DEMANDE, s, nom); if (!dem) return;
    if (!f.cone || f.XE == null) ko(nom + ' : le cône et l\'écran doivent être dessinés');
    var zs = f.lettres.map(function (l) { return zoneDe(f, l.p); });
    if (f.lettres.length !== (palier >= 2 ? 4 : 3) || zs.slice().sort().join() !== (palier >= 2 ? 'cone,eclairee,portee,propre' : 'cone,portee,propre')) { ko(nom + ' : les lettres ne désignent pas chacune une zone différente (' + zs.join() + ')'); return; }
    var l = f.lettres[zs.indexOf(dem)];
    if (bonne !== l.l) ko(nom + ' : sur le dessin, « ' + dem + ' » est la lettre ' + l.l + ', annoncé ' + bonne);
    if (q.choix.slice().sort().join() !== f.lettres.map(function (x) { return x.l; }).sort().join()) ko(nom + ' : les choix doivent être les lettres du schéma');
    // une lettre du cône ne doit pas être à cheval sur un rayon limite
    var lc = f.lettres[zs.indexOf('cone')];
    if (f.R - dSeg(f.C, f.S, lc.p) < 4) ko(nom + ' : la lettre du cône d\'ombre est trop près de son bord');
    vu('zone-lettre-' + bonne);
  }
  else if (/^voit/.test(q.famille)) {
    f = lire(q.enonce, nom); if (!f) return;
    if (!f.E) { ko(nom + ' : œil absent du schéma'); return; }
    var ds = dSeg(f.C, f.S, f.E), cache = ds < f.R;
    if (q.correct !== (cache ? 1 : 0)) ko(nom + ' : l\'œil est ' + (cache ? 'dans l\'ombre' : 'dans la lumière') + ', la réponse annoncée dit le contraire');
    if (Math.abs(ds - f.R) < 6) ko(nom + ' : l\'œil est trop près d\'un rayon limite pour trancher (' + (ds - f.R).toFixed(1) + ')');
    if (d2(f.E, f.C) < f.R + 12) ko(nom + ' : l\'œil est collé à la balle');
    if (f.cone !== (palier <= 2)) ko(nom + ' : le cône d\'ombre n\'est dessiné qu\'aux paliers 1 et 2');
    if (/-aide$/.test(q.famille) !== f.cone) ko(nom + ' : famille mal nommée');
    vu('voit-' + (cache ? 'cache' : 'vu') + (f.cone ? '-cone' : '-nu'));
  }
  else if (/^trace/.test(q.famille)) {
    f = lire(q.enonce, nom); if (!f) return;
    if (f.rayons.length !== 3 || f.numeros.length !== 3 || f.pointes.length !== 3) { ko(nom + ' : trois rayons numérotés et fléchés attendus'); return; }
    if (f.cone) ko(nom + ' : le cône d\'ombre ne doit pas être dessiné ici');
    var bons = [], libres = f.pointes.slice();
    // la flèche de la courbe d'abord (au milieu de la courbe), puis celles des droites parmi les flèches restantes
    f.rayons.slice().sort(function (u, v) { return (v.courbe ? 1 : 0) - (u.courbe ? 1 : 0); }).forEach(function (r) {
      var n = f.numeros.slice().sort(function (u, v) { return Math.abs(u.y - r.b[1]) - Math.abs(v.y - r.b[1]); })[0];
      if (Math.abs(n.y - r.b[1]) > 3) ko(nom + ' : un numéro n\'est pas en face de son rayon');
      if (d2(r.a, f.S) > 0.5 || Math.abs(r.b[0] - f.XE) > 0.5) ko(nom + ' : chaque rayon va de la lampe à l\'écran');
      // sa flèche : la pointe la plus proche de son milieu (pour une courbe, le milieu de la courbe)
      var mil = r.courbe ? [0.25 * r.a[0] + 0.5 * r.ctrl[0] + 0.25 * r.b[0], 0.25 * r.a[1] + 0.5 * r.ctrl[1] + 0.25 * r.b[1]] : null;
      var p = libres.slice().sort(function (u, v) { return (mil ? d2(u[0], mil) - d2(v[0], mil) : dSeg(u[0], r.a, r.b) - dSeg(v[0], r.a, r.b)); })[0];
      libres.splice(libres.indexOf(p), 1);
      if ((mil ? d2(p[0], mil) : dSeg(p[0], r.a, r.b)) > 8) ko(nom + ' : une flèche n\'est pas sur son rayon');
      var base = [(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2], versEcran = p[0][0] > base[0];
      var defauts = [];
      if (r.courbe) defauts.push('courbe');
      else if (dSeg(f.C, r.a, r.b) < f.R) defauts.push('traverse');
      if (!versEcran) defauts.push('inverse');
      // une courbe doit vraiment contourner la balle, sinon elle la traverse aussi
      if (r.courbe) for (var t = 0; t <= 1; t += 0.02) { var pt = [(1 - t) * (1 - t) * r.a[0] + 2 * t * (1 - t) * r.ctrl[0] + t * t * r.b[0], (1 - t) * (1 - t) * r.a[1] + 2 * t * (1 - t) * r.ctrl[1] + t * t * r.b[1]]; if (d2(pt, f.C) < f.R + 3) { ko(nom + ' : le rayon courbe doit contourner la balle sans la toucher'); break; } if (pt[1] < 2 || pt[1] > 178) { ko(nom + ' : le rayon courbe sort du schéma'); break; } }
      if (!r.courbe && !defauts.length && Math.abs(dSeg(f.C, r.a, r.b) - f.R) < 5) ko(nom + ' : le bon rayon frôle la balle de trop près');
      if (defauts.length > 1) ko(nom + ' : un rayon cumule deux défauts');
      if (!defauts.length) bons.push(n.n); else { vu('defaut-' + defauts[0]); if (q.etapes[0].indexOf('Le rayon ' + n.n + ' est faux') < 0) ko(nom + ' : la correction doit dire pourquoi le rayon ' + n.n + ' est faux'); }
      var motDefaut = { courbe: /courbe/, traverse: /traverse/, inverse: /flèche va vers la lampe/ }[defauts[0]];
      if (motDefaut && !motDefaut.test((new RegExp('Le rayon ' + n.n + ' est faux : ([^.]*)\\.').exec(q.etapes[0]) || [])[1] || '')) ko(nom + ' : la correction ne donne pas le bon défaut du rayon ' + n.n);
    });
    vu('trace-avec-' + (f.rayons.some(function (r) { return r.courbe; }) ? 'courbe' : 'inverse'));
    if (f.rayons.some(function (r) { return r.courbe; }) !== (q.famille === 'trace-courbe')) ko(nom + ' : famille mal nommée');
    if (bons.length !== 1) { ko(nom + ' : un seul rayon doit être correct (' + bons.length + ')'); return; }
    if (bonne !== 'le rayon ' + bons[0]) ko(nom + ' : sur le dessin le rayon correct est le ' + bons[0] + ', annoncé « ' + bonne + ' »');
    vu('trace-bon-' + bons[0]);
  }
  else if (q.famille === 'taille') {
    var geste = parmi(GESTES, s, nom); if (!geste) return;
    var m = { s: 0, b: 100, r: 10, e: 200, allumee: true }, avant = ombre(m); geste(m); var apres = ombre(m);
    var attendu = !m.allumee ? 'elle disparaît' : apres > avant + 1e-9 ? 'elle grandit' : apres < avant - 1e-9 ? 'elle rapetisse' : 'elle ne change pas';
    if (bonne !== attendu) ko(nom + ' : « ' + s.slice(60, 120) + ' » → ' + attendu + ', annoncé « ' + bonne + ' »');
    if (q.choix.length !== 4) ko(nom + ' : quatre réponses proposées');
    if (palier <= 2 && /éteint|tourner/.test(s)) ko(nom + ' : question réservée aux paliers 3 et 4');
    vu('taille-' + attendu.replace('elle ', ''));
  }
  else if (q.famille === 'vf') vraiFaux(q, nom, VF);
  else if (q.famille === 'savoir') { var a = parmi(SAVOIR, s, nom); if (a && !a.test(bonne)) ko(nom + ' : « ' + s.slice(0, 50) + ' » — annoncé « ' + bonne + ' »'); }
  else if (q.famille === 'mot') {
    var mo = parmi(MOTS, s, nom), reps = [].concat(q.reponse);
    if (mo && reps[0] !== mo) ko(nom + ' : « ' + s.slice(0, 50) + ' » → ' + mo + ', annoncé « ' + reps[0] + ' »');
    if (reps.length < 3) ko(nom + ' : accepter plusieurs écritures');
  }
  else ko(nom + ' : famille inconnue du contrôle');
});

var attendues = ['zone-propre', 'zone-cone', 'zone-portee', 'zone-eclairee', 'zone-lettre-A', 'zone-lettre-B', 'zone-lettre-C', 'zone-lettre-D', 'voit-oui', 'voit-non', 'voit-oui-aide', 'voit-non-aide',
                 'voit-cache-cone', 'voit-vu-cone', 'voit-cache-nu', 'voit-vu-nu', 'trace-traverse', 'trace-courbe', 'trace-avec-inverse', 'trace-avec-courbe', 'defaut-traverse', 'defaut-courbe', 'defaut-inverse', 'trace-bon-1', 'trace-bon-2', 'trace-bon-3',
                 'taille', 'taille-grandit', 'taille-rapetisse', 'taille-ne change pas', 'taille-disparaît', 'vf', 'savoir', 'mot'];
for (var i = 0; i < 12; i++) attendues.push('vf-' + i);
for (i = 0; i < 8; i++) attendues.push('taille#' + i);
for (i = 0; i < 6; i++) attendues.push('savoir#' + i);
for (i = 0; i < 3; i++) attendues.push('mot#' + i);
conclure(attendues, 'ZONES D\'OMBRE, ŒIL ET RAYONS JUGÉS PAR LA GÉOMÉTRIE DU CONTRÔLE, TAILLE DE L\'OMBRE REJOUÉE SUR UN MODÈLE : %n QUESTIONS CONFORMES AU PROGRAMME');
