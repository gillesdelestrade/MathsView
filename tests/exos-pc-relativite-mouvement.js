/*
 * Les exercices « La relativité du mouvement » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et la réponse refaite avec les tables du contrôle.
 *   - Immobile ou en mouvement par rapport à… : la scène est reconnue, le
 *     système et le référentiel sont relus dans la question ; ils sont
 *     immobiles l'un par rapport à l'autre s'ils se déplacent ensemble
 *     (groupes écrits ici). QCM : un seul bon référentiel parmi les choix.
 *   - Référentiel adapté : sur Terre, autour de la Terre, autour du Soleil,
 *     d'après le mouvement cité. À quoi est-il lié. Satellite
 *     géostationnaire : immobile en terrestre, mobile en géocentrique.
 *   - Chronophotographie : les positions sont COMPTÉES sur le dessin ;
 *     durée = (n − 1) × intervalle, intervalle = durée ÷ (n − 1), nombre de
 *     positions = durée ÷ intervalle + 1. La bonne réponse est acceptée
 *     (avec une virgule), l'erreur « n × intervalle » est refusée.
 *   - Vocabulaire : tables du contrôle.
 * La correction donne la réponse.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/relativite-mouvement.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function num(t) { return +String(t).replace(',', '.'); }
function fr(x) { return String(Math.round(x * 1000) / 1000).replace('.', ','); }
function pres(a, b) { return Math.abs(a - b) < 1e-9; }

var VF = {
  'le système est le corps dont on étudie le mouvement': true, 'le référentiel est l\'objet de référence par rapport auquel on étudie le mouvement': true,
  'on associe à un référentiel un repère d\'espace et une horloge': true, 'sur une chronophotographie, les photos sont prises à intervalles de temps réguliers': true,
  'sur une chronophotographie, deux positions successives sont toujours séparées par la même distance': false, 'le point matériel est en général le centre de gravité du système': true,
  'tous les points d\'un objet en mouvement ont forcément la même trajectoire': false, 'le mouvement d\'un système est le même dans tous les référentiels': false,
  'un objet immobile dans un référentiel est immobile dans tous les autres': false, 'pour décrire un mouvement, il faut préciser le référentiel choisi': true,
  'le référentiel terrestre est lié au sol': true, 'le référentiel géocentrique est lié au centre du Soleil': false
};
// ce qui se déplace ensemble, scène par scène (0 : le sol ; 1 : le véhicule ; 2 : quelqu'un qui marche dedans)
var SCENES = [
  [/^Un train/, { 'Léa': 1, 'le train': 1, 'le siège de Léa': 1, 'Sam': 0, 'le quai': 0, 'le contrôleur': 2 }],
  [/^Dans un aéroport/, { 'Inès': 1, 'la valise': 1, 'le tapis roulant': 1, 'Tom': 0, 'le sol de l\'aéroport': 0 }],
  [/^Dans un magasin/, { 'Noé': 1, 'la marche qui porte Noé': 1, 'Zoé': 0, 'le banc': 0, 'le sol du magasin': 0 }],
  [/^Une voiture/, { 'le conducteur': 1, 'la voiture': 1, 'le piéton': 0, 'l\'arrêt de bus': 0, 'la route': 0 }],
  [/^Un bateau/, { 'le capitaine': 1, 'le bateau': 1, 'le pêcheur': 0, 'la rive': 0 }],
  [/^Un bus/, { 'Alain': 1, 'le bus': 1, 'Brigitte': 0, 'Claude': 0, 'la route': 0 }],
  [/^Un avion/, { 'la passagère': 1, 'l\'avion': 1, 'le berger': 0, 'le sol': 0, 'le steward': 2 }]
];
var FEMININS = { 'Léa': 1, 'Inès': 1, 'Zoé': 1, 'Brigitte': 1, 'la valise': 1, 'la marche qui porte Noé': 1, 'la voiture': 1, 'la route': 1, 'la rive': 1, 'la passagère': 1 };
function scene(E) { for (var i = 0; i < SCENES.length; i++) if (SCENES[i][0].test(E)) return i; return -1; }
function nomDe(par) { return /^au /.test(par) ? 'le ' + par.slice(3) : /^à /.test(par) ? par.slice(2) : null; }     // « au train » → « le train »
var MOTS = [[/corps dont on étudie|dont on veut décrire/, 'le système'], [/référence/, 'le référentiel'], [/point/, 'le point matériel'], [/photos|image/, 'la chronophotographie']];
var LIE = { 'terrestre': /^au sol/, 'géocentrique': /^au centre de la Terre$/, 'héliocentrique': /^au centre du Soleil$/ }, REFS = ['terrestre', 'géocentrique', 'héliocentrique'];
var PALIERS = { 'notion-vf': 1, 'definition': 1, 'relatif-vf': 2, 'ref-immobile': 2, 'adapte': 3, 'lie': 3, 'geostationnaire': 3, 'duree': 4, 'intervalle': 4, 'nb-positions': 4 };
var TYPES = { 'notion-vf': 'vraifaux', 'definition': 'qcm', 'relatif-vf': 'vraifaux', 'ref-immobile': 'qcm', 'adapte': 'qcm', 'lie': 'qcm', 'geostationnaire': 'vraifaux', 'duree': 'nombre', 'intervalle': 'nombre', 'nb-positions': 'nombre' };
var vus = { vf: {}, verdict: {}, mots: {}, scenesVf: {}, scenesQcm: {}, adapte: {}, mouvements: {}, lie: {}, geo: {}, n: {}, tau: {}, allure: {} };
if (!G || G.id !== 'pc-relativite-mouvement' || G.paliers !== 4) ko('générateur mal déclaré');

for (var p = 1; p <= 4 && G; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 499 + g), p), nom = 'P' + p + ' n° ' + g + ' [' + q.famille + ']';
  cpt[q.famille] = (cpt[q.famille] || 0) + 1;
  if (PALIERS[q.famille] !== p) { ko(nom + ' : famille inattendue à ce palier'); continue; }
  if (q.type !== TYPES[q.famille]) { ko(nom + ' : type ' + q.type); continue; }
  var E = txt(q.enonce), C = (q.etapes || []).map(txt), Cj = C.join(' § '), CH = (q.choix || []).map(txt), fin = C[C.length - 1] || '';
  if (!C.length || !q.indices || !q.indices.length || !(q.duree > 0)) ko(nom + ' : étapes, indices ou durée absents');
  if (/undefined|NaN|null|\[object|£|à le |de le |d'd'|  /.test(E + Cj + q.indices.join(' ') + CH.join(' '))) ko(nom + ' : texte cassé — ' + E + ' § ' + Cj);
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

  if (q.famille === 'notion-vf') {
    var mv = /^Vrai ou faux : (.+)\.$/.exec(E);
    if (!mv || VF[mv[1]] === undefined) { ko(nom + ' : affirmation inconnue — ' + E); continue; }
    vus.vf[mv[1]] = 1; verdict(VF[mv[1]]);
  } else if (q.famille === 'definition') {
    var md = /^Comment appelle-t-on (.+) \?$/.exec(E), mot = md && MOTS.filter(function (m) { return m[0].test(md[1]); })[0];
    if (!mot) { ko(nom + ' : définition inconnue — ' + E); continue; }
    if (CH[q.correct] !== mot[1] || CH.length !== 4) ko(nom + ' : « ' + md[1] + ' » est ' + mot[1] + ', pas ' + CH[q.correct]);
    if (fin.indexOf(mot[1]) < 0) ko(nom + ' : correction — ' + fin);
    vus.mots[md[1]] = 1;
  } else if (q.famille === 'relatif-vf') {
    var is = scene(E), mr = /Vrai ou faux : par rapport (.+?), (.+) est (immobile|en mouvement)\.$/.exec(E);
    if (is < 0 || !mr) { ko(nom + ' : scène ou question illisible — ' + E); continue; }
    var GR = SCENES[is][1], Y = nomDe(mr[1]), X = mr[2];
    if (GR[X] === undefined || GR[Y] === undefined || X === Y) { ko(nom + ' : objet inconnu dans la scène — ' + mr[2] + ' / ' + mr[1]); continue; }
    var meme = GR[X] === GR[Y];
    verdict(meme === (mr[3] === 'immobile'));
    if (fin.indexOf('est ' + (meme ? 'immobile' : 'en mouvement') + '.') < 0 || !new RegExp(meme ? 'ne change pas' : ' change au').test(C[1])) ko(nom + ' : correction — ' + Cj);
    vus.scenesVf[is] = 1; vus.verdict['meme' + meme] = 1;
  } else if (q.famille === 'ref-immobile') {
    var is2 = scene(E), mq = /Par rapport à quoi (.+) est-(il|elle) immobile \?$/.exec(E);
    if (is2 < 0 || !mq) { ko(nom + ' : scène ou question illisible — ' + E); continue; }
    var GR2 = SCENES[is2][1], X2 = mq[1], noms = CH.map(function (c) { return /^par rapport /.test(c) ? nomDe(c.slice(12)) : null; });
    if (GR2[X2] === undefined || noms.some(function (n) { return n === null || GR2[n] === undefined || n === X2; })) { ko(nom + ' : objet inconnu — ' + E + ' | ' + CH.join(' | ')); continue; }
    if ((mq[2] === 'elle') !== !!FEMININS[X2]) ko(nom + ' : pronom « ' + mq[2] + ' » pour ' + X2);
    var bons = noms.filter(function (n) { return GR2[n] === GR2[X2]; });
    if (CH.length !== 3 || bons.length !== 1 || noms[q.correct] !== bons[0]) ko(nom + ' : ' + X2 + ' — choix ' + CH.join(' | ') + ' — réponse ' + CH[q.correct]);
    if (Cj.indexOf(CH[q.correct]) < 0) ko(nom + ' : correction — ' + Cj);
    vus.scenesQcm[is2] = 1;
  } else if (q.famille === 'adapte') {
    var ma = /^Quel référentiel est le mieux adapté pour étudier le mouvement (.+) \?$/.exec(E);
    if (!ma) { ko(nom + ' : question — ' + E); continue; }
    var ka = /autour de la Terre/.test(ma[1]) ? 1 : /autour du Soleil/.test(ma[1]) ? 2 : 0;
    if (ka === 0 && /Lune|satellite|Station|Mars|Jupiter|Vénus|comète|planète/.test(ma[1])) ko(nom + ' : mouvement ambigu — ' + ma[1]);
    if (CH.length !== 3 || CH.some(function (c, i) { return c !== 'le référentiel ' + REFS[i]; }) || q.correct !== ka) ko(nom + ' : ' + ma[1] + ' → ' + REFS[ka] + ', pas ' + CH[q.correct]);
    if (fin.indexOf('le référentiel ' + REFS[ka]) < 0) ko(nom + ' : correction — ' + fin);
    vus.adapte[ka] = 1; vus.mouvements[ma[1]] = 1;
  } else if (q.famille === 'lie') {
    var ml = /^À quoi le référentiel (terrestre|géocentrique|héliocentrique) est-il lié \?$/.exec(E);
    if (!ml) { ko(nom + ' : question — ' + E); continue; }
    if (!LIE[ml[1]].test(CH[q.correct]) || CH.length !== 3) ko(nom + ' : le référentiel ' + ml[1] + ' est lié ' + CH[q.correct] + ' ?');
    REFS.forEach(function (r) { if (CH.filter(function (c) { return LIE[r].test(c); }).length !== 1) ko(nom + ' : choix — ' + CH.join(' | ')); });
    if (fin.indexOf(CH[q.correct]) < 0) ko(nom + ' : correction — ' + fin);
    vus.lie[ml[1]] = 1;
  } else if (q.famille === 'geostationnaire') {
    var mg = /dans le référentiel (terrestre|géocentrique), ce satellite est (immobile|en mouvement)\.$/.exec(E);
    if (!mg || !/au-dessus du même point du sol/.test(E)) { ko(nom + ' : question — ' + E); continue; }
    var imm = mg[1] === 'terrestre';
    verdict(imm === (mg[2] === 'immobile'));
    if (fin.indexOf('le satellite est ' + (imm ? 'immobile' : 'en mouvement')) < 0) ko(nom + ' : correction — ' + fin);
    vus.geo[mg[1] + mg[2]] = 1;
  } else {
    var svg = /<svg[\s\S]*?<\/svg>/.exec(q.enonce), n = 0, v, faux;
    if (q.famille !== 'nb-positions') {
      if (!svg) { ko(nom + ' : dessin absent'); continue; }
      var xs = [], re = /<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g, m, W = +/width="(\d+)"/.exec(svg[0])[1];
      while ((m = re.exec(svg[0]))) xs.push(+m[1]);
      n = xs.length;
      for (var i = 0; i < n; i++) { if (i && xs[i] - xs[i - 1] < 9) ko(nom + ' : deux positions se chevauchent sur le dessin'); if (xs[i] < 8 || xs[i] > W - 8) ko(nom + ' : une position sort du dessin'); }
      if (n < 4) { ko(nom + ' : ' + n + ' positions dessinées'); continue; }
      if (/\d+ positions/.test(E)) ko(nom + ' : l\'énoncé donne le nombre de positions, qui doit être compté');
      var e1 = xs[1] - xs[0], e2 = xs[n - 1] - xs[n - 2]; vus.allure[e2 > e1 + 1 ? 'acc' : e2 < e1 - 1 ? 'ral' : 'uni'] = 1;
    } else if (svg) ko(nom + ' : dessin inattendu');
    if (q.famille === 'duree') {
      var mt = /séparées par une durée de ([\d,]+) s\./.exec(E); if (!mt) { ko(nom + ' : énoncé — ' + E); continue; }
      v = (n - 1) * num(mt[1]); faux = n * num(mt[1]); vus.tau[mt[1]] = 1;
      if (q.unite !== 's' || C[0].indexOf(n + ' positions, donc ' + (n - 1) + ' intervalles') < 0) ko(nom + ' : unité ou correction — ' + Cj);
    } else if (q.famille === 'intervalle') {
      var mT = /écoulé ([\d,]+) s entre la première et la dernière position/.exec(E); if (!mT) { ko(nom + ' : énoncé — ' + E); continue; }
      v = num(mT[1]) / (n - 1); faux = num(mT[1]) / n; vus.tau[fr(v)] = 1;
      if (q.unite !== 's' || C[0].indexOf(n + ' positions, donc ' + (n - 1) + ' intervalles') < 0) ko(nom + ' : unité ou correction — ' + Cj);
    } else {
      var mD = /qui dure ([\d,]+) s\. On prend une photo toutes les ([\d,]+) s/.exec(E); if (!mD) { ko(nom + ' : énoncé — ' + E); continue; }
      var ni = num(mD[1]) / num(mD[2]);
      if (Math.abs(ni - Math.round(ni)) > 1e-6) ko(nom + ' : la durée n\'est pas un multiple de l\'intervalle');
      v = Math.round(ni) + 1; faux = Math.round(ni); n = v;
      if (q.unite) ko(nom + ' : un nombre de positions n\'a pas d\'unité');
    }
    vus.n[n] = 1;
    if (Math.abs(q.reponse - v) > 1e-9) ko(nom + ' : réponse ' + q.reponse + ', attendu ' + fr(v) + ' — ' + E);
    if (fin.indexOf(fr(v) + (q.famille === 'nb-positions' ? ' positions' : ' s')) < 0) ko(nom + ' : la correction ne donne pas ' + fr(v) + ' — ' + fin);
    if (!MathsReponse.valide(q, fr(v)).ok || MathsReponse.valide(q, fr(faux)).ok || MathsReponse.valide(q, fr(v * 10)).ok) ko(nom + ' : validation de la réponse ' + fr(v));
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vus.vf).length !== Object.keys(VF).length) ko('vrai/faux : ' + Object.keys(vus.vf).length + ' affirmations vues sur ' + Object.keys(VF).length);
['notion-vf', 'relatif-vf', 'geostationnaire'].forEach(function (f) { [true, false].forEach(function (v) { if (!vus.verdict[f + v]) ko('verdict jamais vu : ' + f + ' ' + v); }); });
if (!vus.verdict.memetrue || !vus.verdict.memefalse) ko('il faut des paires immobiles et des paires en mouvement');
if (Object.keys(vus.scenesVf).length !== SCENES.length || Object.keys(vus.scenesQcm).length !== SCENES.length) ko('toutes les scènes doivent servir dans les deux familles du palier 2');
if (Object.keys(vus.mots).length < 8 || Object.keys(vus.adapte).length !== 3 || Object.keys(vus.mouvements).length < 14 || Object.keys(vus.lie).length !== 3 || Object.keys(vus.geo).length !== 4) ko('cas non tous vus (définitions, référentiels adaptés, liés, géostationnaire)');
if (Object.keys(vus.n).length < 12 || Object.keys(vus.tau).length < 7 || Object.keys(vus.allure).length !== 3) ko('chronophotographies trop peu variées');

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('La relativité du mouvement : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
