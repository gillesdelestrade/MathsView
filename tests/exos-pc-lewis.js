/*
 * Les exercices « Molécules et schéma de Lewis » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données. Le schéma
 * dessiné (SVG) est relu trait par trait : un trait dont les deux bouts
 * touchent deux atomes est un doublet liant, un trait à côté d'un seul atome
 * un doublet non liant. Les électrons de valence viennent d'une table écrite
 * ici.
 *   - Atome seul : liaisons = électrons manquants pour le duet ou l'octet,
 *     doublets non liants = le reste, par deux ; nom, symbole et formule
 *     électronique confrontés.
 *   - Compter : doublets liants, non liants, électrons de valence recomptés
 *     sur le dessin ; le schéma présenté comme juste l'est vraiment (duet,
 *     octet, somme des électrons de valence) et ses atomes sont ceux de la
 *     formule brute annoncée.
 *   - Électrons autour d'un atome : recomptés. Schéma d'élève : le verdict
 *     est celui du recompte, et l'atome fautif cité par la correction l'est
 *     bien ; les atomes restent ceux de la molécule. Doublets oubliés : les
 *     autres atomes sont justes, la réponse rend l'octet.
 *   - Énergie : toutes les liaisons sont simples et du type annoncé ;
 *     E = n × E(liaison), une seule proposition convient ; nombre de liaisons
 *     d'après l'énergie : le quotient tombe sur un entier.
 * Dix fois la réponse est refusée, la correction donne la réponse.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/lewis.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<svg[\s\S]*?<\/svg>/g, ' [schéma] ').replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
function dist(x1, y1, x2, y2) { return Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2)); }

// symbole → [Z, électrons de valence, « d'hydrogène »]
var T = { H: [1, 1, 'd\'hydrogène'], C: [6, 4, 'de carbone'], N: [7, 5, 'd\'azote'], O: [8, 6, 'd\'oxygène'], F: [9, 7, 'de fluor'], Cl: [17, 7, 'de chlore'] };
function config(n) { var r = n, o = []; [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]].forEach(function (c) { var k = Math.min(r, c[1]); r -= k; if (k) o.push(c[0] + '^' + k); }); return o.join(' '); }
function plein(sym) { return sym === 'H' ? 2 : 8; }
function nLiaisons(sym) { return plein(sym) - T[sym][1]; }
function nDnl(sym) { return (T[sym][1] - nLiaisons(sym)) / 2; }
function brute(t) { var out = {}, re = /([A-Z][a-z]?)(?:_(\d))?/g, m; while ((m = re.exec(t))) out[m[1]] = (out[m[1]] || 0) + (m[2] ? +m[2] : 1); return Object.keys(out).sort().map(function (k) { return k + out[k]; }).join(' '); }
function sciLu(t) { var m = /^(\d),(\d\d) × 10\^−(\d+)/.exec(t); return m ? +(m[1] + '.' + m[2]) * Math.pow(10, -m[3]) : NaN; }
function meme(a, b) { return Math.abs(a - b) <= 0.006 * Math.max(a, b); }

// le schéma, relu sur le dessin : { atomes: [{ sym, x, y, liants, nl }], paires, liants, nl, juste, valence, formule }
function schema(html, nom) {
  var sv = /<svg[\s\S]*?<\/svg>/.exec(html); if (!sv) { ko(nom + ' : pas de schéma'); return null; }
  var At = [], L = [], re = /<text x="([\d.]+)" y="([\d.]+)"[^>]*>([A-Za-z]+)<\/text>/g, m, w = +/width="(\d+)"/.exec(sv[0])[1], h = +/height="(\d+)"/.exec(sv[0])[1];
  while ((m = re.exec(sv[0]))) At.push({ sym: m[3], x: +m[1], y: +m[2] - 6, liants: 0, nl: 0 });
  re = /<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g;
  while ((m = re.exec(sv[0]))) L.push({ x1: +m[1], y1: +m[2], x2: +m[3], y2: +m[4] });
  if (At.length < 2 || !L.length) { ko(nom + ' : schéma vide'); return null; }
  var okAll = true, paires = {}, liants = 0, nl = 0;
  At.forEach(function (a, i) {
    if (!T[a.sym]) { ko(nom + ' : atome inconnu ' + a.sym); okAll = false; }
    if (a.x < 8 || a.x > w - 8 || a.y < 8 || a.y > h - 8) ko(nom + ' : un atome sort du dessin');
    At.forEach(function (b2, j) { if (j > i && dist(a.x, a.y, b2.x, b2.y) < 30) ko(nom + ' : deux atomes se chevauchent'); });
  });
  function proches(x, y, r) { return At.map(function (a, i) { return dist(x, y, a.x, a.y) < r ? i : -1; }).filter(function (i) { return i >= 0; }); }
  L.forEach(function (t, k) {
    if ([t.x1, t.x2].some(function (x) { return x < 0 || x > w; }) || [t.y1, t.y2].some(function (y) { return y < 0 || y > h; })) ko(nom + ' : un trait sort du dessin');
    L.forEach(function (u, k2) { if (k2 > k && dist((t.x1 + t.x2) / 2, (t.y1 + t.y2) / 2, (u.x1 + u.x2) / 2, (u.y1 + u.y2) / 2) < 4) ko(nom + ' : deux traits sont confondus'); });
    var a = proches(t.x1, t.y1, 16), b2 = proches(t.x2, t.y2, 16), mx = (t.x1 + t.x2) / 2, my = (t.y1 + t.y2) / 2;
    if (a.length === 1 && b2.length === 1 && a[0] !== b2[0]) {
      var cle = Math.min(a[0], b2[0]) + '-' + Math.max(a[0], b2[0]); paires[cle] = (paires[cle] || 0) + 1; At[a[0]].liants++; At[b2[0]].liants++; liants++; return;
    }
    var c = proches(mx, my, 20);
    if (c.length !== 1) { ko(nom + ' : un trait n\'est ni une liaison ni un doublet non liant'); okAll = false; return; }
    var A = At[c[0]], rx = mx - A.x, ry = my - A.y, dx = t.x2 - t.x1, dy = t.y2 - t.y1;
    if (Math.abs(rx * dx + ry * dy) > 0.02 * Math.sqrt((rx * rx + ry * ry) * (dx * dx + dy * dy))) ko(nom + ' : un doublet non liant n\'est pas en travers');
    A.nl++; nl++;
  });
  if (!okAll) return null;
  var val = 0, f = {};
  At.forEach(function (a) { val += T[a.sym][1]; f[a.sym] = (f[a.sym] || 0) + 1; a.e = 2 * a.liants + 2 * a.nl; });
  return { atomes: At, paires: paires, liants: liants, nl: nl, valence: val, formule: Object.keys(f).sort().map(function (k) { return k + f[k]; }).join(' '),
           juste: At.every(function (a) { return a.e === plein(a.sym); }) };
}
// un schéma présenté comme juste : duet, octet, liaisons et doublets voulus par la valence, tous les électrons de valence
function exigerJuste(S, nom) {
  S.atomes.forEach(function (a) { if (a.e !== plein(a.sym) || a.liants !== nLiaisons(a.sym) || a.nl !== nDnl(a.sym)) ko(nom + ' : dans le schéma donné pour juste, un atome ' + a.sym + ' a ' + a.liants + ' liaisons et ' + a.nl + ' doublets non liants'); });
  if (2 * (S.liants + S.nl) !== S.valence) ko(nom + ' : le schéma montre ' + 2 * (S.liants + S.nl) + ' électrons pour ' + S.valence + ' de valence');
}
function formuleAnnoncee(E, S, nom) { var m = /, ([A-Z][A-Za-z_\d]*),? /.exec(E); if (!m || brute(m[1]) !== S.formule) ko(nom + ' : la formule brute annoncée (' + (m && m[1]) + ') n\'est pas celle des atomes dessinés (' + S.formule + ')'); }

var VF = [
  [/mise en commun de deux électrons, un par atome/, true], [/doublet non liant est partagé entre deux atomes/, false], [/hydrogène est entouré de 2 électrons/, true], [/carbone forme 4 liaisons covalentes/, true],
  [/oxygène forme 3 liaisons covalentes/, false], [/peut être simple, double ou triple/, true], [/hydrogène porte un doublet non liant/, false], [/liant ou non liant, compte 2 électrons/, true],
  [/énergie qu'il faut fournir pour rompre la liaison/, true], [/une molécule a plus d'énergie que ses atomes séparés/, false], [/évolue spontanément vers un état de moindre énergie/, true],
  [/rompre une liaison covalente libère de l'énergie/, false], [/représente tous les électrons de valence de la molécule/, true], [/électrons des couches internes/, false],
  [/4 fois l'énergie de la liaison C–H/, true], [/liaison double apporte 4 électrons à chacun/, true]
];
var PALIERS = { 'liaisons-atome': [1], 'dnl-atome': [1], 'notion-vf': [1, 4], 'compter-liants': [2], 'compter-nl': [2], 'valence-totale': [2], autour: [3], 'respecte-vf': [3], 'manque-dnl': [3], energie: [4], 'nb-liaisons': [4] };
var vfVus = {}, vus = { atomes: {}, formules: {}, verdicts: {}, fautes: {}, ordres: {}, liaisons: {}, dnl: {} };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 457 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille, CH = (q.choix || []).map(txt);
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(0, 110);
  var tout = E + '|' + C.join('|') + '|' + CH.join('|') + '|' + (q.indices || []).map(txt).join('|');
  if (/undefined|NaN|\bnull\b|\[object|Infinity/.test(tout + q.enonce)) ko(nom + ' : texte douteux');
  if (/\b1 (électrons|doublets|liaisons)\b|\b[2-9] (électron|doublet|liaison)\b(?! [A-Z])/.test(tout)) ko(nom + ' : accord en nombre — ' + /\b1 (électrons|doublets|liaisons)\b|\b[2-9] (électron|doublet|liaison)\b/.exec(tout)[0]);
  if (/(^| )(de|le|Le|que|du) (?:[aeiouyéèAEIOUYÉ]|h[yé])[a-zé]/.test(tout)) ko(nom + ' : élision oubliée — ' + /(?:^| )(?:de|le|Le|que|du) (?:[aeiouyéèAEIOUYÉ]|h[yé])[a-zé]+/.exec(tout)[0]);
  if (!PALIERS[fam]) { ko(nom + ' : famille inconnue'); continue; }
  if (PALIERS[fam].indexOf(p) < 0) ko(nom + ' : famille au mauvais palier');
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  cpt[fam] = (cpt[fam] || 0) + 1;
  if (q.type === 'nombre') {
    if (q.unite !== undefined) ko(nom + ' : unité inattendue');
    if (!(q.reponse > 0) || q.reponse !== Math.round(q.reponse)) ko(nom + ' : la réponse doit être un entier positif');
    if (!MathsReponse.valide(q, String(q.reponse)).ok) ko(nom + ' : la réponse « ' + q.reponse + ' » est refusée');
    if (MathsReponse.valide(q, String(q.reponse * 10)).ok) ko(nom + ' : dix fois la réponse est acceptée');
    if (!new RegExp('(^|[^\\d^,])' + q.reponse + '([^\\d,]|$)').test(C[C.length - 1])) ko(nom + ' : la correction ne donne pas la réponse ' + q.reponse);
  }
  if (q.type === 'qcm' && (q.choix.length !== 4 || q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < q.choix.length))) { ko(nom + ' : 4 propositions distinctes et une bonne réponse attendues'); continue; }
  var bon = q.type === 'qcm' ? CH[q.correct] : null;
  function attendre(v, quoi) { if (q.reponse !== v) ko(nom + ' : ' + quoi + ' = ' + q.reponse + ' au lieu de ' + v); }
  function refuser(v, quoi) { if (v !== q.reponse && v > 0 && MathsReponse.valide(q, String(v)).ok) ko(nom + ' : ' + quoi + ' est accepté'); }
  function verdict(vrai, ligne) {
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[ligne]) !== vrai || !/^(Vrai|Faux)/.test(C[ligne])) ko(nom + ' : la correction annonce le mauvais verdict');
    vus.verdicts[fam + vrai] = 1;
  }

  if (fam === 'liaisons-atome' || fam === 'dnl-atome') {
    var ma = /^L'atome (d'[a-zéè]+|de [a-zéè]+) ([A-Z][a-z]?) a pour formule électronique (1s\^\d(?: \d[sp]\^\d)*)\./.exec(E);
    if (!ma || !T[ma[2]] || T[ma[2]][2] !== ma[1] || ma[3] !== config(T[ma[2]][0])) { ko(nom + ' : nom, symbole et formule ne vont pas ensemble'); continue; }
    var sy = ma[2];
    if (fam === 'liaisons-atome') { attendre(nLiaisons(sy), 'liaisons'); refuser(T[sy][1], 'le nombre d\'électrons de valence'); refuser(nDnl(sy), 'le nombre de doublets non liants'); }
    else { if (bon !== String(nDnl(sy))) ko(nom + ' : ' + bon + ' doublets non liants au lieu de ' + nDnl(sy)); if (CH.join() !== '0,1,2,3') ko(nom + ' : propositions 0, 1, 2, 3 attendues'); if (C.join(' ').indexOf(T[sy][1] + ' − ' + nLiaisons(sy) + ' = ' + (T[sy][1] - nLiaisons(sy))) < 0) ko(nom + ' : la correction ne compte pas les électrons non engagés'); }
    vus.atomes[fam + sy] = 1;
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table (' + hits.length + ')'); continue; }
    verdict(hits[0][1], 0); vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'compter-liants' || fam === 'compter-nl' || fam === 'valence-totale' || fam === 'autour') {
    var S = schema(q.enonce, nom); if (!S) continue;
    exigerJuste(S, nom); formuleAnnoncee(E, S, nom);
    vus.formules[S.formule] = 1; Object.keys(S.paires).forEach(function (k) { vus.ordres[S.paires[k]] = 1; });
    if (fam === 'compter-liants') { attendre(S.liants, 'doublets liants'); refuser(S.nl, 'le nombre de doublets non liants'); refuser(Object.keys(S.paires).length, 'le nombre de liaisons sans compter les multiples'); refuser(S.liants + S.nl, 'le total des traits'); }
    else if (fam === 'compter-nl') { if (bon !== String(S.nl)) ko(nom + ' : ' + bon + ' doublets non liants pour ' + S.nl + ' sur le dessin'); if (CH.some(function (c) { return !/^\d+$/.test(c); })) ko(nom + ' : propositions illisibles'); if (C.join(' ').indexOf(String(S.nl)) < 0) ko(nom + ' : la correction ne donne pas la réponse'); }
    else if (fam === 'valence-totale') { attendre(S.valence, 'électrons de valence'); refuser(S.liants + S.nl, 'le nombre de doublets'); refuser(2 * S.liants, 'les seuls électrons liants'); }
    else {
      var mau = /entourent (?:l'|un )atome (d'[a-zéè]+|de [a-zéè]+) ([A-Z][a-z]?) \?/.exec(E);
      if (!mau || !T[mau[2]] || T[mau[2]][2] !== mau[1] || mau[2] === 'H') { ko(nom + ' : atome illisible, ou hydrogène'); continue; }
      var cibles = S.atomes.filter(function (a) { return a.sym === mau[2]; });
      if (!cibles.length || (cibles.length > 1) !== /entourent un atome/.test(E)) ko(nom + ' : « l\'atome » ou « un atome » ne va pas avec le dessin');
      if (cibles.some(function (a) { return a.e !== cibles[0].e; })) ko(nom + ' : la question est ambiguë');
      attendre(cibles[0].e, 'électrons autour de ' + mau[2]); refuser(2 * cibles[0].liants, 'les seuls électrons liants'); refuser(cibles[0].liants + cibles[0].nl, 'le nombre de traits');
    }
  } else if (fam === 'respecte-vf') {
    var S2 = schema(q.enonce, nom); if (!S2) continue;
    formuleAnnoncee(E, S2, nom);
    verdict(S2.juste, 1);
    if (S2.juste) exigerJuste(S2, nom);
    else {
      var md = /Autour de l'atome ([A-Z][a-z]?) : .* = (\d+) électrons\. Il en faudrait (\d)\./.exec(C[1]);
      if (!md || +md[3] !== plein(md[1]) || +md[2] === +md[3] || !S2.atomes.some(function (a) { return a.sym === md[1] && a.e === +md[2]; })) ko(nom + ' : l\'atome fautif cité par la correction ne l\'est pas — ' + C[1]);
      vus.fautes[2 * (S2.liants + S2.nl) > S2.valence ? 'trop' : 2 * (S2.liants + S2.nl) < S2.valence ? 'pas assez' : 'autant'] = 1;
    }
  } else if (fam === 'manque-dnl') {
    var S3 = schema(q.enonce, nom), mm = /Combien de doublets non liants faut-il ajouter sur (?:chaque atome|l'atome) ([A-Z][a-z]?) \?/.exec(E); if (!S3 || !mm) { ko(nom + ' : énoncé illisible'); continue; }
    formuleAnnoncee(E, S3, nom);
    var vides = S3.atomes.filter(function (a) { return a.sym === mm[1]; });
    if (!vides.length || vides.some(function (a) { return a.nl !== 0 || a.liants !== nLiaisons(a.sym); })) ko(nom + ' : l\'atome à compléter porte déjà des doublets, ou n\'a pas ses liaisons');
    if ((vides.length > 1) !== /chaque atome/.test(E)) ko(nom + ' : « chaque atome » ne va pas avec le dessin');
    S3.atomes.forEach(function (a) { if (a.sym !== mm[1] && a.e !== plein(a.sym)) ko(nom + ' : un autre atome (' + a.sym + ') est faux lui aussi'); });
    var att = (8 - 2 * vides[0].liants) / 2;
    if (bon !== String(att) || att !== nDnl(mm[1]) || att < 1) ko(nom + ' : ' + bon + ' doublets à ajouter au lieu de ' + att);
    if (CH.join() !== '1,2,3,4') ko(nom + ' : propositions 1, 2, 3, 4 attendues');
    vus.dnl[att] = 1;
  } else if (fam === 'energie') {
    var S4 = schema(q.enonce, nom), me = /Énergie de la liaison ([A-Z][a-z]?)–([A-Z][a-z]?) : E_\1–\2 = (\S+ × 10\^−\d+) J\./.exec(E); if (!S4 || !me) { ko(nom + ' : énoncé illisible'); continue; }
    exigerJuste(S4, nom); formuleAnnoncee(E, S4, nom);
    var types = {}; Object.keys(S4.paires).forEach(function (k) { var ij = k.split('-'); types[[S4.atomes[ij[0]].sym, S4.atomes[ij[1]].sym].sort().join('–') + '×' + S4.paires[k]] = 1; });
    if (Object.keys(types).join() !== [me[1], me[2]].sort().join('–') + '×1') ko(nom + ' : les liaisons du dessin (' + Object.keys(types).join() + ') ne sont pas toutes des ' + me[1] + '–' + me[2] + ' simples');
    var E1 = sciLu(me[3]), Eatt = S4.liants * E1;
    if (!(E1 > 3e-19 && E1 < 1e-18)) ko(nom + ' : énergie de liaison invraisemblable');
    var justes = CH.filter(function (c) { if (!/^\d,\d\d × 10\^−\d+ J$/.test(c)) ko(nom + ' : proposition illisible — ' + c); return meme(sciLu(c), Eatt); });
    if (justes.length !== 1 || justes[0] !== bon) ko(nom + ' : ' + bon + ' déclaré pour ' + S4.liants + ' × ' + me[3] + ' (justes : ' + justes.join(' / ') + ')');
    if (C.join(' ').indexOf(bon) < 0 || C[0].indexOf(S4.liants + ' liaison') < 0) ko(nom + ' : la correction ne compte pas les liaisons ou ne donne pas le résultat');
    vus.liaisons[me[1] + me[2]] = 1;
  } else if (fam === 'nb-liaisons') {
    var mn = /E_([A-Z][a-z]?–[A-Z][a-z]?) = (\S+ × 10\^−\d+) J\. Rompre toutes ses liaisons demande (\S+ × 10\^−\d+) J\./.exec(E); if (!mn) { ko(nom + ' : énoncé illisible'); continue; }
    var rapport = sciLu(mn[3]) / sciLu(mn[2]), nAtt = Math.round(rapport);
    if (Math.abs(rapport - nAtt) > 0.02 || nAtt < 2) ko(nom + ' : le quotient (' + rapport.toFixed(3) + ') ne tombe pas sur un entier supérieur à 1');
    attendre(nAtt, 'nombre de liaisons'); refuser(1, 'une seule liaison');
    vus.liaisons['n' + mn[1]] = 1;
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
Object.keys(T).forEach(function (k) { if (!vus.atomes['liaisons-atome' + k] || !vus.atomes['dnl-atome' + k]) ko('atome jamais interrogé : ' + k); });
if (Object.keys(vus.formules).length < 12) ko('molécules vues : ' + Object.keys(vus.formules).length);
[1, 2, 3].forEach(function (o) { if (!vus.ordres[o]) ko('aucune liaison d\'ordre ' + o); if (!vus.dnl[o]) ko('doublets oubliés : jamais ' + o); });
['respecte-vftrue', 'respecte-vffalse'].forEach(function (k) { if (!vus.verdicts[k]) ko('verdict jamais vu : ' + k); });
if (!vus.fautes.trop || !vus.fautes['pas assez']) ko('schémas faux : il en faut avec trop et avec trop peu d\'électrons — ' + Object.keys(vus.fautes).join());
if (Object.keys(vus.liaisons).length < 10) ko('énergies : variété insuffisante — ' + Object.keys(vus.liaisons).join());

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Molécules et schéma de Lewis : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
