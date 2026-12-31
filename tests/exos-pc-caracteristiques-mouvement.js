/*
 * Les exercices « Décrire un mouvement : trajectoire et vitesse » (2nde,
 * physique-chimie).
 *
 * Chaque énoncé est RELU et la réponse refaite à côté.
 *   - Chronophotographies : les positions sont relues sur le dessin. Forme :
 *     alignées (rectiligne), à égale distance d'un centre (circulaire), ni
 *     l'un ni l'autre et nettement (curviligne). Allure : écarts successifs
 *     croissants, égaux ou décroissants à partir du « départ », qui doit être
 *     écrit près de la première position. La nature est la réunion des deux.
 *   - Vitesse moyenne : d ÷ Δt refait ; km et min → km/h ; m/s ↔ km/h par
 *     3,6 ; infraction : vitesse comparée à la limite. L'erreur d'unité
 *     attendue est refusée.
 *   - Enregistrements quadrillés : carreaux COMPTÉS sur le dessin entre le
 *     point et le suivant, échelle et Δt relus, v = distance (m) ÷ Δt (s) ;
 *     longueur du vecteur = v ÷ échelle. L'oubli des conversions est refusé.
 *   - Échelle des vitesses dans les deux sens ; corde M(i−1)M(i+1).
 *   - Vrai/faux : tables du contrôle.
 * La correction donne la réponse.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/caracteristiques-mouvement.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function num(t) { return +String(t).replace(',', '.'); }
function fr(x) { return String(Math.round(x * 1e6) / 1e6).replace('.', ','); }
function pres(a, b) { return Math.abs(a - b) < 1e-9; }
function d2(a, b) { return Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2)); }

var VF = {
  'la trajectoire d\'un point est l\'ensemble des positions successives qu\'il occupe au cours du mouvement': true,
  'si la trajectoire est une portion de droite, le mouvement est rectiligne': true,
  'si la trajectoire est une portion de cercle, le mouvement est curviligne': false,
  'un mouvement uniforme est un mouvement dont la vitesse reste constante': true,
  'dans un mouvement accéléré, la vitesse diminue': false,
  'un mouvement ralenti est aussi appelé mouvement décéléré': true,
  'sur une chronophotographie, des positions de plus en plus écartées indiquent que la vitesse augmente': true,
  'sur une chronophotographie, des positions régulièrement espacées indiquent un mouvement uniforme': true,
  'pour décrire un mouvement, il suffit de donner sa trajectoire': false,
  'la trajectoire d\'un point dépend du référentiel choisi': true,
  'un mouvement rectiligne est forcément uniforme': false,
  'un mouvement circulaire peut être uniforme': true
};
var VFV = {
  'le point d\'application du vecteur vitesse au point M est le point M': true,
  'la direction du vecteur vitesse en un point est celle de la tangente à la trajectoire en ce point': true,
  'le sens du vecteur vitesse est celui du mouvement': true,
  'le sens du vecteur vitesse est opposé à celui du mouvement': false,
  'la longueur du vecteur vitesse est proportionnelle à la valeur de la vitesse': true,
  'pour représenter un vecteur vitesse, on a besoin d\'une échelle': true,
  'dans un mouvement rectiligne uniforme, tous les vecteurs vitesse ont la même longueur': true,
  'dans un mouvement circulaire uniforme, le vecteur vitesse garde toujours la même direction': false,
  'dans un mouvement rectiligne accéléré, les vecteurs vitesse sont de plus en plus longs': true,
  'dans un mouvement rectiligne, le vecteur vitesse est perpendiculaire à la trajectoire': false,
  'la valeur d\'une vitesse peut s\'exprimer en mètres par seconde': true,
  'deux vecteurs vitesse de même longueur représentent la même vitesse, même si les échelles sont différentes': false
};
var TRAJS = ['rectiligne', 'circulaire', 'curviligne'], ALLURES = ['accéléré', 'uniforme', 'ralenti'];
var PALIERS = { 'trajectoire': 1, 'evolution': 1, 'notion-vf': 1, 'vmoy': 2, 'vmoy-conv': 2, 'infraction': 2, 'v-point': 3, 'longueur-vecteur': 3, 'valeur-vecteur': 3, 'corde': 3, 'nature': 4, 'vecteur-point': 4, 'vecteur-vf': 4 };
var TYPES = { 'trajectoire': 'qcm', 'evolution': 'qcm', 'notion-vf': 'vraifaux', 'vmoy': 'nombre', 'vmoy-conv': 'nombre', 'infraction': 'vraifaux', 'v-point': 'nombre', 'longueur-vecteur': 'nombre', 'valeur-vecteur': 'nombre', 'corde': 'qcm', 'nature': 'qcm', 'vecteur-point': 'nombre', 'vecteur-vf': 'vraifaux' };
var vus = { vf: {}, vfv: {}, verdict: {}, formes: {}, natures: {}, conv: {}, limites: {}, carreaux: {}, dt: {}, points: {}, ecarts: {}, echelles: {}, cordes: {} };
if (!G || G.id !== 'pc-caracteristiques-mouvement' || G.paliers !== 4) ko('générateur mal déclaré');

// une chronophotographie relue : [forme, allure], ou null avec un message
function chrono(html, nom) {
  var svg = /<svg[\s\S]*?<\/svg>/.exec(html); if (!svg) { ko(nom + ' : dessin absent'); return null; }
  var pts = [], re = /<circle class="pos" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g, m, W = +/width="(\d+)"/.exec(svg[0])[1], Hh = +/height="(\d+)"/.exec(svg[0])[1];
  while ((m = re.exec(svg[0]))) pts.push([+m[1], +m[2]]);
  if (pts.length !== 6) { ko(nom + ' : ' + pts.length + ' positions dessinées'); return null; }
  pts.forEach(function (q) { if (q[0] < 8 || q[0] > W - 8 || q[1] < 8 || q[1] > Hh - 8) ko(nom + ' : une position sort du dessin'); });
  var dep = /<text class="depart" x="([\d.]+)" y="([\d.]+)"[^>]*>départ<\/text>/.exec(svg[0]);
  if (!dep || d2([+dep[1], +dep[2]], pts[0]) > 34) ko(nom + ' : « départ » doit être écrit près de la première position');
  else if (pts.slice(1).some(function (q) { return Math.abs(q[0] - dep[1]) < 23 && Math.abs(q[1] - (dep[2] - 4)) < 10; })) ko(nom + ' : « départ » est écrit sur une autre position');
  // la trajectoire tracée passe par chaque position
  var tr = /<polyline class="traj" points="([^"]+)"/.exec(svg[0]), sommets = tr ? tr[1].split(' ').map(function (c) { return c.split(',').map(Number); }) : [];
  if (sommets.length < 40) ko(nom + ' : trajectoire non tracée');
  else pts.forEach(function (q) { if (Math.min.apply(null, sommets.map(function (c) { return d2(c, q); })) > 4) ko(nom + ' : une position n\'est pas sur la trajectoire tracée'); });
  var g = []; for (var i = 1; i < 6; i++) { g.push(d2(pts[i], pts[i - 1])); if (g[i - 1] < 13) ko(nom + ' : deux positions se chevauchent'); }
  // alignées ?
  var A = pts[0], B = pts[5], L = d2(A, B), devL = 0;
  pts.forEach(function (q) { devL = Math.max(devL, Math.abs((B[0] - A[0]) * (q[1] - A[1]) - (B[1] - A[1]) * (q[0] - A[0])) / L); });
  // sur un cercle ? centre du cercle passant par trois positions
  var P1 = pts[0], P2 = pts[2], P3 = pts[4], D = 2 * (P1[0] * (P2[1] - P3[1]) + P2[0] * (P3[1] - P1[1]) + P3[0] * (P1[1] - P2[1])), devC = Infinity;
  if (Math.abs(D) > 1) {
    var s1 = P1[0] * P1[0] + P1[1] * P1[1], s2 = P2[0] * P2[0] + P2[1] * P2[1], s3 = P3[0] * P3[0] + P3[1] * P3[1];
    var C = [(s1 * (P2[1] - P3[1]) + s2 * (P3[1] - P1[1]) + s3 * (P1[1] - P2[1])) / D, (s1 * (P3[0] - P2[0]) + s2 * (P1[0] - P3[0]) + s3 * (P2[0] - P1[0])) / D], R = d2(C, P1);
    devC = 0; pts.forEach(function (q) { devC = Math.max(devC, Math.abs(d2(C, q) - R)); });
  }
  var forme = devL < 0.6 ? 0 : devC < 0.6 ? 1 : (devL > 12 && devC > 8) ? 2 : -1;
  if (forme < 0) { ko(nom + ' : forme ambiguë (écart à la droite ' + devL.toFixed(1) + ', au cercle ' + devC.toFixed(1) + ')'); return null; }
  var mx = Math.max.apply(null, g), mn = Math.min.apply(null, g), croit = true, decroit = true;
  for (var j = 1; j < 5; j++) { if (g[j] <= g[j - 1]) croit = false; if (g[j] >= g[j - 1]) decroit = false; }
  var allure = mx / mn < 1.2 ? 1 : (croit && g[4] / g[0] > 1.8) ? 0 : (decroit && g[0] / g[4] > 1.8) ? 2 : -1;
  if (allure < 0) { ko(nom + ' : allure ambiguë (écarts ' + g.map(function (x) { return x.toFixed(0); }).join(', ') + ')'); return null; }
  return [forme, allure];
}
// un enregistrement quadrillé relu : les écarts en carreaux
function grille(html, nom) {
  var svg = /<svg[\s\S]*?<\/svg>/.exec(html); if (!svg) { ko(nom + ' : dessin absent'); return null; }
  var xs = [], qv = [], m, re = /<circle class="pos" cx="([\d.]+)" cy="([\d.]+)"/g, rv = /<line class="qv" x1="([\d.]+)"/g, ys = [];
  while ((m = re.exec(svg[0]))) { xs.push(+m[1]); ys.push(+m[2]); }
  while ((m = rv.exec(svg[0]))) qv.push(+m[1]);
  if (qv.length < 10 || xs.length < 4) { ko(nom + ' : quadrillage ou positions illisibles'); return null; }
  var c = qv[1] - qv[0], e = [];
  for (var i = 1; i < qv.length; i++) if (!pres(qv[i] - qv[i - 1], c)) ko(nom + ' : quadrillage irrégulier');
  if ((svg[0].match(/class="nom"/g) || []).length !== xs.length) ko(nom + ' : il faut un nom par position');
  for (var k = 0; k < xs.length; k++) {
    var pas = (xs[k] - qv[0]) / c;
    if (!pres(pas * 2, Math.round(pas * 2)) || xs[k] < qv[0] || xs[k] > qv[qv.length - 1] || ys[k] !== ys[0]) ko(nom + ' : une position n\'est pas sur un demi-carreau du papier');
    if (k) { e.push((xs[k] - xs[k - 1]) / c); if (e[k - 1] < 0.45) ko(nom + ' : deux positions se chevauchent'); }
    if (svg[0].indexOf('dy="3">' + k + '</tspan>') < 0) ko(nom + ' : la position ' + k + ' n\'est pas nommée');
  }
  return e;
}

for (var p = 1; p <= 4 && G; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 613 + g), p), nom = 'P' + p + ' n° ' + g + ' [' + q.famille + ']';
  cpt[q.famille] = (cpt[q.famille] || 0) + 1;
  if (PALIERS[q.famille] !== p) { ko(nom + ' : famille inattendue à ce palier'); continue; }
  if (q.type !== TYPES[q.famille]) { ko(nom + ' : type ' + q.type); continue; }
  var E = txt(q.enonce), C = (q.etapes || []).map(txt), Cj = C.join(' § '), CH = (q.choix || []).map(txt), fin = C[C.length - 1] || '';
  if (!C.length || !q.indices || !q.indices.length || !(q.duree > 0)) ko(nom + ' : étapes, indices ou durée absents');
  if (/undefined|NaN|null|\[object|£|à le |de le |d'd'|  |\d\.\d/.test(E + Cj + q.indices.map(txt).join(' ') + CH.join(' '))) ko(nom + ' : texte cassé — ' + E + ' § ' + Cj);
  if (q.type === 'qcm') {
    if (CH.length < 3 || !(q.correct >= 0 && q.correct < CH.length)) { ko(nom + ' : QCM mal formé'); continue; }
    if (CH.some(function (c, i) { return CH.indexOf(c) !== i; })) ko(nom + ' : deux choix identiques');
  }
  if (q.type === 'vraifaux' && q.correct !== 0 && q.correct !== 1) { ko(nom + ' : vrai/faux mal formé'); continue; }
  function verdict(vrai) {
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux — ' + E);
    if (!C.some(function (c) { return c.indexOf(vrai ? 'Vrai' : 'Faux') === 0; })) ko(nom + ' : la correction ne donne pas le verdict');
    vus.verdict[q.famille + vrai] = 1;
  }
  // une réponse numérique : la valeur refaite, acceptée avec une virgule ; l'erreur attendue, refusée
  function nombre(v, unite, faux, dec) {
    if (!pres(q.reponse, v)) ko(nom + ' : réponse ' + q.reponse + ', attendu ' + fr(v) + ' — ' + E);
    if (q.unite !== unite) ko(nom + ' : unité ' + q.unite + ' au lieu de ' + unite);
    if (!pres(v * Math.pow(10, dec), Math.round(v * Math.pow(10, dec)))) ko(nom + ' : ' + fr(v) + ' a trop de décimales');
    if (fin.indexOf(fr(v) + ' ' + unite) < 0) ko(nom + ' : la correction ne donne pas ' + fr(v) + ' ' + unite + ' — ' + fin);
    if (!MathsReponse.valide(q, fr(v)).ok || MathsReponse.valide(q, fr(faux)).ok) ko(nom + ' : validation de ' + fr(v) + ' (et refus de ' + fr(faux) + ')');
  }

  if (q.famille === 'notion-vf' || q.famille === 'vecteur-vf') {
    var T = q.famille === 'notion-vf' ? VF : VFV, mv = /^Vrai ou faux : (.+)\.$/.exec(E);
    if (!mv || T[mv[1]] === undefined) { ko(nom + ' : affirmation inconnue — ' + E); continue; }
    (q.famille === 'notion-vf' ? vus.vf : vus.vfv)[mv[1]] = 1; verdict(T[mv[1]]);
  } else if (q.famille === 'trajectoire' || q.famille === 'evolution' || q.famille === 'nature') {
    var fa = chrono(q.enonce, nom); if (!fa) continue;
    if (!/intervalles de temps réguliers/.test(E) || !/« départ »/.test(E)) ko(nom + ' : l\'énoncé doit dire que les intervalles de temps sont réguliers et d\'où part le point');
    vus.formes[fa[0] + '-' + fa[1]] = 1;
    if (q.famille === 'nature') {
      var att = TRAJS[fa[0]] + ' ' + ALLURES[fa[1]];
      if (CH.length !== 4 || CH[q.correct] !== att) ko(nom + ' : le dessin montre un mouvement ' + att + ', pas ' + CH[q.correct]);
      if (CH.some(function (c) { var w = c.split(' '); return TRAJS.indexOf(w[0]) < 0 || ALLURES.indexOf(w[1]) < 0; })) ko(nom + ' : choix — ' + CH.join(' | '));
      if (fin.indexOf(att) < 0 || Cj.indexOf(TRAJS[fa[0]]) < 0) ko(nom + ' : correction — ' + Cj);
      vus.natures[att] = 1;
    } else {
      var liste = q.famille === 'trajectoire' ? TRAJS : ALLURES, k = q.famille === 'trajectoire' ? fa[0] : fa[1];
      if (CH.length !== 3 || CH.some(function (c, i) { return c !== liste[i]; }) || q.correct !== k) ko(nom + ' : le dessin montre « ' + liste[k] + ' », pas « ' + CH[q.correct] + ' »');
      if (fin.indexOf(liste[k]) < 0) ko(nom + ' : correction — ' + fin);
      if (q.famille === 'evolution' && !new RegExp(['augmente', 'constante', 'diminue'][k]).test(C[0])) ko(nom + ' : constat — ' + C[0]);
    }
  } else if (q.famille === 'vmoy') {
    var m1 = /parcourt ([\d,]+) m en (\d+) s\. Calcule sa vitesse moyenne, en m\/s\.$/.exec(E); if (!m1) { ko(nom + ' : énoncé — ' + E); continue; }
    nombre(num(m1[1]) / num(m1[2]), 'm/s', num(m1[1]) * num(m1[2]), 1);
  } else if (q.famille === 'vmoy-conv') {
    var ma = /parcourt ([\d,]+) km en (\d+) min\. Calcule sa vitesse moyenne, en km\/h\.$/.exec(E), mb = /vitesse de ([\d,]+) m\/s\. Exprime cette vitesse en km\/h\.$/.exec(E), mc = /vitesse de ([\d,]+) km\/h\. Exprime cette vitesse en m\/s\.$/.exec(E);
    if (ma) { nombre(num(ma[1]) / (num(ma[2]) / 60), 'km/h', num(ma[1]) / num(ma[2]), 0); vus.conv.min = 1; if (!/÷ 60/.test(Cj)) ko(nom + ' : la correction doit convertir les minutes'); }
    else if (mb) { nombre(num(mb[1]) * 3.6, 'km/h', num(mb[1]) / 3.6, 1); vus.conv.kmh = 1; if (!/multiplie par 3,6/.test(Cj)) ko(nom + ' : correction — ' + Cj); }
    else if (mc) { nombre(num(mc[1]) / 3.6, 'm/s', num(mc[1]) * 3.6, 1); vus.conv.ms = 1; if (!/divise par 3,6/.test(Cj)) ko(nom + ' : correction — ' + Cj); }
    else { ko(nom + ' : énoncé — ' + E); continue; }
  } else if (q.famille === 'infraction') {
    var mi = /autorisée est (\d+) km\/h\. Une automobiliste y parcourt ([\d,]+) km en ([\d,]+) h,/.exec(E); if (!mi) { ko(nom + ' : énoncé — ' + E); continue; }
    var vi = num(mi[2]) / num(mi[3]), Li = +mi[1];
    if (Math.abs(vi - Li) < 1.5 || Math.abs(vi - Math.round(vi)) > 1e-6) ko(nom + ' : vitesse ' + vi + ' trop proche de la limite, ou pas entière');
    verdict(vi > Li);
    if (C[0].indexOf('= ' + fr(vi) + ' km/h') < 0 || C[1].indexOf(vi > Li ? '>' : '<') < 0) ko(nom + ' : correction — ' + Cj);
    vus.limites[Li] = 1;
  } else if (q.famille === 'v-point' || q.famille === 'vecteur-point') {
    var e = grille(q.enonce, nom); if (!e) continue;
    var mg = /Un carreau représente (\d+) cm\. La durée entre deux positions successives est Δt = (\d+) ms\./.exec(E), mp = /au point M(\d)/.exec(E);
    if (!mg || !mp || !(+mp[1] < e.length)) { ko(nom + ' : énoncé — ' + E); continue; }
    var i = +mp[1], dm = e[i] * (+mg[1]) / 100, v = dm / (+mg[2] / 1000), vFaux = e[i] * (+mg[1]) / (+mg[2]);
    if (Cj.indexOf(fr(e[i]) + ' carreau') < 0 || Cj.indexOf('= ' + fr(dm) + ' m.') < 0 || Cj.indexOf(mg[2] + ' ms = ' + fr(+mg[2] / 1000) + ' s') < 0 || Cj.indexOf('= ' + fr(v) + ' m/s') < 0) ko(nom + ' : la correction ne refait pas le calcul (' + fr(e[i]) + ' carreaux, ' + fr(dm) + ' m, ' + fr(v) + ' m/s) — ' + Cj);
    if (!(v >= 0.0499 && v <= 12.001)) ko(nom + ' : vitesse ' + fr(v) + ' m/s peu vraisemblable');
    vus.carreaux[mg[1]] = 1; vus.dt[mg[2]] = 1; vus.points[q.famille + i] = 1; vus.ecarts[e.join('/')] = 1;
    if (q.famille === 'v-point') nombre(v, 'm/s', vFaux, 3);
    else {
      var me = /avec l'échelle : 1 cm représente ([\d,]+) m\/s\./.exec(E); if (!me) { ko(nom + ' : échelle absente — ' + E); continue; }
      if (i < 1) ko(nom + ' : pas de corde possible au premier point');
      var Lv = v / num(me[1]);
      if (!(Lv >= 0.2 && Lv <= 10)) ko(nom + ' : vecteur de ' + fr(Lv) + ' cm, intraçable');
      nombre(Lv, 'cm', v * num(me[1]) === Lv ? Lv * 10 : v * num(me[1]), 2);
    }
  } else if (q.famille === 'longueur-vecteur') {
    var ml = /valeur ([\d,]+) m\/s avec l'échelle : 1 cm représente ([\d,]+) m\/s\./.exec(E); if (!ml) { ko(nom + ' : énoncé — ' + E); continue; }
    nombre(num(ml[1]) / num(ml[2]), 'cm', num(ml[1]) * num(ml[2]), 1); vus.echelles['L' + ml[2]] = 1;
  } else if (q.famille === 'valeur-vecteur') {
    var mw = /mesure ([\d,]+) cm\. L'échelle est : 1 cm représente ([\d,]+) m\/s\./.exec(E); if (!mw) { ko(nom + ' : énoncé — ' + E); continue; }
    nombre(num(mw[1]) * num(mw[2]), 'm/s', num(mw[1]) / num(mw[2]), 3); vus.echelles['v' + mw[2]] = 1;
  } else if (q.famille === 'corde') {
    var mo = /tangente à la trajectoire au point M(\d)/.exec(E); if (!mo) { ko(nom + ' : énoncé — ' + E); continue; }
    var ic = +mo[1], bon = 'la corde M' + (ic - 1) + 'M' + (ic + 1);
    if (CH.length !== 4 || CH[q.correct] !== bon || CH.some(function (c) { return !/^la corde M\dM\d$/.test(c); })) ko(nom + ' : au point M' + ic + ', ' + bon + ' — choix ' + CH.join(' | '));
    if (fin.indexOf(bon) < 0) ko(nom + ' : correction — ' + fin);
    vus.cordes[ic] = 1;
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vus.vf).length !== Object.keys(VF).length || Object.keys(vus.vfv).length !== Object.keys(VFV).length) ko('vrai/faux : toutes les affirmations doivent sortir');
['notion-vf', 'vecteur-vf', 'infraction'].forEach(function (f) { [true, false].forEach(function (v) { if (!vus.verdict[f + v]) ko('verdict jamais vu : ' + f + ' ' + v); }); });
if (Object.keys(vus.formes).length !== 9 || Object.keys(vus.natures).length !== 9) ko('les 9 natures (3 trajectoires × 3 allures) doivent toutes sortir');
if (Object.keys(vus.conv).length !== 3 || Object.keys(vus.limites).length < 5) ko('conversions ou limitations trop peu variées');
if (Object.keys(vus.carreaux).length < 4 || Object.keys(vus.dt).length < 5 || Object.keys(vus.ecarts).length < 12 || Object.keys(vus.points).length !== 7) ko('enregistrements trop peu variés');
if (Object.keys(vus.echelles).length < 12 || Object.keys(vus.cordes).length !== 5) ko('échelles ou cordes trop peu variées');

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Trajectoire et vitesse : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
