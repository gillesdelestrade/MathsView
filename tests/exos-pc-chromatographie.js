/*
 * Les exercices « La chromatographie sur couche mince » (2nde, physique-chimie).
 *
 * Chaque chromatogramme dessiné (SVG) est MESURÉ : ligne de dépôt, front,
 * centre de chaque tache, d'où le rapport h ÷ H de chaque tache. Les
 * réponses sont refaites à partir de ces seules mesures.
 *   - Mélange ou non, nombre d'espèces : nombre de taches du dépôt M.
 *   - Références contenues : taches de M à la même hauteur qu'une référence.
 *   - Produit de synthèse : pur ou non, espèce attendue présente ou non,
 *     réactif restant ou impureté inconnue.
 *   - Les taches restent entre la ligne de dépôt et le front, bien séparées ;
 *     chaque référence donne une seule tache.
 *   - Rapport frontal : R_f = h ÷ H recalculé (≤ 1, deux décimales exactes),
 *     h = R_f × H, identification par le R_f.
 *   - Vocabulaire et vrai/faux : tables du contrôle.
 * La correction donne la réponse ; la bonne réponse est acceptée, des
 * réponses fausses sont refusées.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/chromatographie.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<sub>/g, '_').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function val(t) { return +String(t).replace(',', '.'); }
function ecrit(v, d) { return v.toFixed(d).replace('.', ','); }
function meme(a, b) { return Math.abs(a - b) < 0.02; }
// le chromatogramme mesuré dans le SVG de l'énoncé
function mesure(q, nom) {
  var mb = /<line data-l="base" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)"/.exec(q.enonce), mf = /<line data-l="front" x1="[\d.]+" y1="([\d.]+)"/.exec(q.enonce);
  if (!mb || !mf) { ko(nom + ' : plaque illisible'); return null; }
  var base = +mb[2], front = +mf[1], D = {}, ordre = [], re = /<text x="([\d.]+)" y="[\d.]+" text-anchor="middle"[^>]*>(\w)<\/text>/g, r;
  while ((r = re.exec(q.enonce))) { D[r[2]] = { n: r[2], x: +r[1], rf: [] }; ordre.push(r[2]); }
  var rc = /<circle data-d="(\w)" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g;
  while ((r = rc.exec(q.enonce))) {
    if (!D[r[1]] || Math.abs(D[r[1]].x - +r[2]) > 0.5) { ko(nom + ' : une tache n\'est pas à la verticale de son dépôt'); continue; }
    if (!(+r[2] > +mb[1] + 10 && +r[2] < +mb[3] - 10)) ko(nom + ' : une tache sort de la plaque');
    D[r[1]].rf.push((base - +r[3]) / (base - front));
  }
  if (!(base > front + 100)) ko(nom + ' : la ligne de dépôt doit être sous le front');
  if (q.enonce.indexOf('front de l\'éluant') < 0 || q.enonce.indexOf('ligne de dépôt') < 0) ko(nom + ' : front et ligne de dépôt doivent être légendés');
  var depots = ordre.map(function (n) { D[n].rf.sort(function (a, b) { return a - b; }); return D[n]; });
  depots.forEach(function (d) {
    if (!d.rf.length) ko(nom + ' : le dépôt ' + d.n + ' n\'a aucune tache');
    d.rf.forEach(function (x, k) { if (!(x >= 0.15 && x <= 0.9)) ko(nom + ' : tache de ' + d.n + ' hors de la zone d\'élution'); if (k && x - d.rf[k - 1] < 0.1) ko(nom + ' : deux taches de ' + d.n + ' se chevauchent'); });
  });
  // deux taches de dépôts différents sont soit à la même hauteur, soit nettement séparées
  depots.forEach(function (a) { depots.forEach(function (c) { a.rf.forEach(function (x) { c.rf.forEach(function (y) { if (!meme(x, y) && Math.abs(x - y) < 0.1) ko(nom + ' : deux taches de hauteurs trop voisines pour trancher'); }); }); }); });
  return depots;
}
function contient(S, R) { return S.rf.some(function (x) { return meme(x, R.rf[0]); }); }

var VOCABULAIRE = { 'le solvant qui monte le long de la plaque': 'l\'éluant', 'la plaque sur laquelle on fait les dépôts': 'la phase fixe', 'le trait de crayon sur lequel on dépose les échantillons': 'la ligne de dépôt',
                    'la limite atteinte par le solvant à la fin de l\'expérience': 'le front de l\'éluant', 'l\'opération qui fait apparaître les taches incolores': 'la révélation', 'la montée du solvant, qui entraîne les espèces déposées': 'l\'élution' };
var VF = {
  'la chromatographie permet de séparer les espèces d\'un mélange': true, 'l\'éluant est la phase fixe': false,
  'la ligne de dépôt doit être au-dessus du niveau de l\'éluant dans la cuve': true, 'on trace la ligne de dépôt au stylo à encre': false,
  'l\'éluant monte le long de la plaque par capillarité': true, 'toutes les espèces montent à la même hauteur sur la plaque': false,
  'on révèle un chromatogramme quand les espèces sont incolores': true, 'une lampe UV permet de révéler certaines taches incolores': true,
  'un dépôt qui donne plusieurs taches est une espèce pure': false, 'deux taches à la même hauteur, sur une même plaque, correspondent à la même espèce': true,
  'le rapport frontal s\'exprime en centimètres': false, 'un rapport frontal peut valoir 1,2': false, 'le rapport frontal est le quotient h ÷ H': true,
  'la distance h se mesure à partir de la ligne de dépôt': true, 'deux espèces de même rapport frontal, sur la même plaque, sont identiques': true,
  'H est la distance entre le bas de la plaque et le front de l\'éluant': false
};
var PALIERS = { 'vocabulaire': 1, 'notion-vf': 1, 'melange-vf': 2, 'nb-especes': 2, 'identifier': 3, 'contient-vf': 3, 'purete': 3, 'rf': 4, 'h': 4, 'identifier-rf': 4, 'rf-vf': 4 };
var TYPES = { 'vocabulaire': 'qcm', 'notion-vf': 'vraifaux', 'melange-vf': 'vraifaux', 'nb-especes': 'nombre', 'identifier': 'qcm', 'contient-vf': 'vraifaux', 'purete': 'qcm', 'rf': 'nombre', 'h': 'nombre', 'identifier-rf': 'qcm', 'rf-vf': 'vraifaux' };
var vus = { vf: {}, verdict: {}, vocab: {}, nb: {}, ident: {}, purete: {}, H: {}, identRf: {}, refs: {} };
if (!G || G.id !== 'pc-chromatographie' || G.paliers !== 4) ko('générateur mal déclaré');

for (var p = 1; p <= 4 && G; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 487 + g), p), nom = 'P' + p + ' n° ' + g + ' [' + q.famille + ']';
  cpt[q.famille] = (cpt[q.famille] || 0) + 1;
  if (PALIERS[q.famille] !== p) { ko(nom + ' : famille inattendue à ce palier'); continue; }
  if (q.type !== TYPES[q.famille]) { ko(nom + ' : type ' + q.type); continue; }
  var E = txt(q.enonce), C = (q.etapes || []).map(txt), Cj = C.join(' § '), CH = (q.choix || []).map(txt), fin = C[C.length - 1] || '';
  if (!C.length || !q.indices || !q.indices.length || !(q.duree > 0)) ko(nom + ' : étapes, indices ou durée absents');
  if (/undefined|NaN|null|\[object|R_f/.test(q.enonce.replace(/<svg[\s\S]*?<\/svg>/g, '') + (q.etapes || []).join(' ') + q.indices.join(' ') + (q.choix || []).join(' '))) ko(nom + ' : texte cassé');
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
  function nombre(attendu, d, unite) {
    if (Math.abs(q.reponse - attendu) > 1e-9) ko(nom + ' : réponse ' + q.reponse + ' au lieu de ' + attendu + ' — ' + E);
    if ((q.unite || '') !== (unite || '')) ko(nom + ' : unité « ' + q.unite + ' »');
    if (fin.indexOf(ecrit(attendu, d)) < 0) ko(nom + ' : la correction ne donne pas ' + ecrit(attendu, d) + ' — ' + fin);
    if (!MathsReponse.valide(q, ecrit(attendu, d)).ok || MathsReponse.valide(q, ecrit(attendu * 2, d)).ok || MathsReponse.valide(q, ecrit(attendu + (d ? 0.1 : 1), d)).ok) ko(nom + ' : validation de la réponse');
  }

  if (q.famille === 'notion-vf' || q.famille === 'rf-vf') {
    var mv = /^Vrai ou faux : (.+)\.$/.exec(E);
    if (!mv || VF[mv[1]] === undefined) { ko(nom + ' : affirmation inconnue — ' + E); continue; }
    if (/rapport frontal|distance h|^H est/.test(mv[1]) !== (q.famille === 'rf-vf')) ko(nom + ' : affirmation rangée dans la mauvaise famille');
    vus.vf[mv[1]] = 1; verdict(VF[mv[1]]);
  } else if (q.famille === 'vocabulaire') {
    var mo = /comment appelle-t-on (.+) \?$/.exec(E);
    if (!mo || !VOCABULAIRE[mo[1]]) { ko(nom + ' : définition inconnue — ' + E); continue; }
    if (CH[q.correct] !== VOCABULAIRE[mo[1]] || CH.length !== 4) ko(nom + ' : « ' + mo[1] + ' » → ' + VOCABULAIRE[mo[1]] + ', pas ' + CH[q.correct]);
    CH.forEach(function (c) { if (Object.keys(VOCABULAIRE).every(function (k) { return VOCABULAIRE[k] !== c; })) ko(nom + ' : choix inconnu — ' + c); });
    if (C[0].indexOf(VOCABULAIRE[mo[1]]) < 0) ko(nom + ' : correction — ' + C[0]);
    vus.vocab[mo[1]] = 1;
  } else if (q.famille === 'rf' || q.famille === 'h' || q.famille === 'identifier-rf') {
    var mH = /H = ([\d,]+) cm/.exec(E), mh = /h = ([\d,]+) cm/.exec(E), mr = /R_f = (0,\d\d)\. L'éluant/.exec(E);
    if (!mH || (q.famille === 'h' ? !mr : !mh)) { ko(nom + ' : mesures illisibles — ' + E); continue; }
    var Hc = val(mH[1]); vus.H[Hc] = 1;
    if (q.famille === 'h') {
      var hh = val(mr[1]) * Hc;
      if (Math.abs(hh * 10 - Math.round(hh * 10)) > 1e-9) ko(nom + ' : h ne tombe pas juste au dixième');
      if (!/à quelle distance h/i.test(E)) ko(nom + ' : question — ' + E);
      nombre(Math.round(hh * 10) / 10, 1, 'cm');
      if (Cj.indexOf('h = R_f × H') < 0 || fin.indexOf(mr[1] + ' × ' + mH[1]) < 0) ko(nom + ' : correction — ' + Cj);
      continue;
    }
    var hc = val(mh[1]), rf = hc / Hc;
    if (!(hc > 0 && hc < Hc) || Math.abs(rf * 100 - Math.round(rf * 100)) > 1e-9) { ko(nom + ' : R_f = ' + rf + ' ne tombe pas juste ou dépasse 1'); continue; }
    rf = Math.round(rf * 100) / 100;
    if (Cj.indexOf('R_f = ' + mh[1] + ' ÷ ' + mH[1] + ' = ' + ecrit(rf, 2)) < 0) ko(nom + ' : la correction ne fait pas le calcul — ' + Cj);
    if (q.famille === 'rf') { nombre(rf, 2, ''); if (!/sans unité/.test(fin)) ko(nom + ' : la correction doit dire que R_f n\'a pas d\'unité'); continue; }
    var refs = [], rr = /([ABC]) : R_f = (0,\d\d)/g, x;
    while ((x = rr.exec(E))) refs.push([x[1], val(x[2])]);
    if (refs.length !== 3 || CH.length !== 4 || CH[3] !== 'aucune des trois') { ko(nom + ' : références ou choix — ' + E); continue; }
    refs.forEach(function (a, i) { refs.forEach(function (c, j) { if (j > i && Math.abs(a[1] - c[1]) < 0.045) ko(nom + ' : deux références ont presque le même R_f'); }); if (a[1] !== rf && Math.abs(a[1] - rf) < 0.095) ko(nom + ' : une référence a un R_f trop proche de l\'inconnue'); });
    var k = refs.map(function (a) { return a[1]; }).indexOf(rf), att = k < 0 ? 3 : k;
    if (q.correct !== att || (k >= 0 && CH[k] !== 'l\'espèce ' + refs[k][0])) ko(nom + ' : espèce attendue ' + (k < 0 ? 'aucune' : refs[k][0]) + ' — ' + E);
    if (fin.indexOf(CH[att]) < 0) ko(nom + ' : correction — ' + fin);
    vus.identRf[att] = 1;
  } else {
    var D = mesure(q, nom); if (!D) continue;
    if (q.famille === 'purete') {
      if (D.map(function (d) { return d.n; }).join() !== 'P,R,A' || D[1].rf.length !== 1 || D[2].rf.length !== 1 || meme(D[1].rf[0], D[2].rf[0])) { ko(nom + ' : dépôts — ' + D.map(function (d) { return d.n + ':' + d.rf.length; }).join()); continue; }
      var aR = contient(D[0], D[1]), aA = contient(D[0], D[2]), n = D[0].rf.length;
      var att2 = !aR ? 3 : n === 1 ? 0 : aA ? 1 : 2;
      if (aR && n > 2) ko(nom + ' : cas ambigu (réactif et impureté à la fois)');
      if (CH.length !== 4 || !/pur et c'est bien/.test(CH[0]) || !/reste du réactif/.test(CH[1]) || !/impureté inconnue/.test(CH[2]) || !/ne contient pas l'espèce attendue/.test(CH[3])) ko(nom + ' : choix — ' + CH.join(' | '));
      if (q.correct !== att2) ko(nom + ' : conclusion attendue n° ' + (att2 + 1) + ', donnée n° ' + (q.correct + 1));
      if (fin.indexOf(CH[att2]) < 0 || C[0].indexOf('P donne ' + n + ' tache') !== 0) ko(nom + ' : correction — ' + Cj);
      if (C[1].indexOf(aR ? 'P a tache' : 'P n\'a pas de tache') !== 0 && C[1].indexOf(aR ? 'P a ' : 'P n\'a pas de ') !== 0) ko(nom + ' : correction (hauteur de R) — ' + C[1]);
      vus.purete[att2] = 1;
      continue;
    }
    var M = D[0], R = D.slice(1);
    if (M.n !== 'M' || R.length < 2 || R.some(function (r, i) { return r.n !== 'ABC'.charAt(i) || r.rf.length !== 1; })) { ko(nom + ' : dépôts — ' + D.map(function (d) { return d.n + ':' + d.rf.length; }).join()); continue; }
    R.forEach(function (a, i) { R.forEach(function (c, j) { if (j > i && meme(a.rf[0], c.rf[0])) ko(nom + ' : deux références à la même hauteur'); }); });
    if (E.indexOf(R.length === 2 ? 'deux espèces de référence A et B' : 'trois espèces de référence A, B et C') < 0) ko(nom + ' : l\'énoncé n\'annonce pas les bonnes références');
    vus.refs[R.length] = 1;
    if (q.famille === 'melange-vf') {
      var dit = /M est un mélange\.$/.test(E) ? true : /M ne contient qu'une seule espèce chimique\.$/.test(E) ? false : null;
      if (dit === null) { ko(nom + ' : question — ' + E); continue; }
      verdict(dit === (M.rf.length > 1));
      if (C[0].indexOf('on compte ' + M.rf.length + ' tache') < 0) ko(nom + ' : correction — ' + C[0]);
    } else if (q.famille === 'nb-especes') {
      if (M.rf.length < 2) ko(nom + ' : M devrait être un mélange');
      nombre(M.rf.length, 0, ''); vus.nb[M.rf.length] = 1;
    } else if (q.famille === 'identifier') {
      if (R.length !== 2 || CH.join('|') !== 'A seulement|B seulement|A et B|ni A ni B') { ko(nom + ' : choix — ' + CH.join(' | ')); continue; }
      var a = contient(M, R[0]), bb = contient(M, R[1]), att3 = a && bb ? 2 : a ? 0 : bb ? 1 : 3;
      if (q.correct !== att3) ko(nom + ' : attendu « ' + CH[att3] + ' », donné « ' + CH[q.correct] + ' »');
      if (fin.indexOf(CH[att3]) < 0 || C[0].indexOf(a ? 'M a une tache à la hauteur de celle de A' : 'M n\'a pas de tache à la hauteur de celle de A') !== 0) ko(nom + ' : correction — ' + Cj);
      vus.ident[att3] = 1;
    } else if (q.famille === 'contient-vf') {
      var mc = /M contient l'espèce ([ABC])\.$/.exec(E);
      if (!mc || R.length !== 3) { ko(nom + ' : question — ' + E); continue; }
      verdict(contient(M, R['ABC'.indexOf(mc[1])]));
    }
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vus.vf).length !== Object.keys(VF).length) ko('vrai/faux : ' + Object.keys(vus.vf).length + ' affirmations vues sur ' + Object.keys(VF).length);
['notion-vf', 'rf-vf', 'melange-vf', 'contient-vf'].forEach(function (f) { [true, false].forEach(function (v) { if (!vus.verdict[f + v]) ko('verdict jamais vu : ' + f + ' ' + v); }); });
if (Object.keys(vus.vocab).length !== 6) ko('vocabulaire : ' + Object.keys(vus.vocab).length + ' définitions vues sur 6');
if (Object.keys(vus.ident).length !== 4 || Object.keys(vus.purete).length !== 4 || Object.keys(vus.identRf).length !== 4) ko('cas non tous vus (identifier, pureté ou identification par R_f)');
if (!vus.nb[2] || !vus.nb[3] || Object.keys(vus.H).length < 4 || !vus.refs[2] || !vus.refs[3]) ko('variété insuffisante (nombre de taches, valeurs de H, nombre de références)');

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('La chromatographie sur couche mince : 4000 énoncés relus, chromatogrammes mesurés — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
