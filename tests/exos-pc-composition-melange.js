/*
 * Les exercices « Corps purs, mélanges et composition » (2nde,
 * physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec des
 * tables écrites ici (substances pures ou non, affirmations), indépendantes
 * de celles du générateur.
 *   - Corps pur ou mélange : le verdict d'un vrai/faux est jugé contre une
 *     table ; d'après une liste de formules, on recompte les formules
 *     différentes — une seule proposition dit le bon nombre.
 *   - Pourcentages : le constituant vaut pourcentage ÷ 100 × mélange, le
 *     pourcentage vaut constituant ÷ mélange × 100, le mélange vaut
 *     constituant ÷ (pourcentage ÷ 100) ; un constituant est toujours plus
 *     petit que le mélange ; l'autre constituant et le pourcentage manquant
 *     sont refaits par complément à 100.
 *   - Les réponses fautives typiques sont refusées : le pourcentage non
 *     divisé par 100, la division par l'autre constituant au lieu du mélange
 *     entier, le quotient de deux masses d'unités différentes.
 *   - Écriture décimale d'un pourcentage : chaque proposition est évaluée,
 *     une seule vaut pourcentage ÷ 100.
 * Chaque réponse numérique porte son unité (« % » pour un pourcentage), dix
 * fois la réponse est refusée, la correction donne la réponse. Paliers :
 * corps pur ou mélange au 1, utiliser et calculer un pourcentage au 2,
 * retourner la relation au 3, pièges au 4.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/composition-melange.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<\/?b>/g, '').replace(/<\/?p>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); }
function proche(u, v) { return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
function dit(v) { return String(Math.round(v * 1e6) / 1e6).replace('.', ','); }
var PURS = { 'l\'eau distillée': true, 'le dioxygène': true, 'le diazote': true, 'le cuivre': true, 'le sucre de table (saccharose)': true, 'l\'or pur': true,
             'l\'air': false, 'l\'eau salée': false, 'l\'eau minérale': false, 'le laiton': false, 'le jus d\'orange': false, 'le vinaigre': false };
var VF = [
  [/corps pur ne contient qu'une seule espèce/, true], [/mélange contient plusieurs espèces/, true], [/mélange homogène est un corps pur/, false], [/au moins deux phases à l'œil nu/, true],
  [/représentée par une formule/, true], [/miscibles forment un mélange hétérogène/, false], [/s'exprime en grammes/, false], [/somme des pourcentages .* vaut 100 %/, true],
  [/doivent être dans la même unité/, true], [/78 % de dioxygène/, false], [/0,25 s'écrit aussi 25 %/, true], [/peut dépasser 100 %/, false]
];
var PALIERS = { substance: [1], especes: [1], 'notion-vf': [1, 4], part: [2], pourcentage: [2], tout: [3], reste: [3], manque: [3], decimal: [3], 'piege-pct': [4], 'piege-total': [4], 'piege-unite': [4] };
var UNITES = { part: ['g', 'mL', 'L'], pourcentage: ['%'], tout: ['g', 'mL', 'L'], reste: ['g', 'mL'], manque: ['%'], 'piege-total': ['%'], 'piege-unite': ['%'] };
var vfVus = {}, vus = { purs: {}, nEsp: {}, grandeurs: {}, sens: {} };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 389 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille;
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(0, 110);
  var tout = E + '|' + C.join('|') + '|' + (q.choix || []).join('|') + '|' + (q.indices || []).join('|');
  if (/undefined|NaN|null|\[object|Infinity/.test(tout)) ko(nom + ' : texte douteux');
  if (/\d\.\d/.test(tout)) ko(nom + ' : un nombre est écrit avec un point décimal');
  if (!PALIERS[fam]) { ko(nom + ' : famille inconnue'); continue; }
  if (PALIERS[fam].indexOf(p) < 0) ko(nom + ' : famille au mauvais palier');
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  cpt[fam] = (cpt[fam] || 0) + 1;
  if (q.type === 'nombre') {
    if (!UNITES[fam] || UNITES[fam].indexOf(q.unite) < 0) ko(nom + ' : unité ' + q.unite);
    if (!(q.reponse > 0)) ko(nom + ' : réponse non positive');
    if (Math.abs(q.reponse * 1e4 - Math.round(q.reponse * 1e4)) > 1e-6) ko(nom + ' : la réponse ne tombe pas juste');
    if (C.join(' ').indexOf(dit(q.reponse) + ' ' + q.unite) < 0) ko(nom + ' : la correction ne donne pas la réponse ' + dit(q.reponse) + ' ' + q.unite);
    if (!MathsReponse.valide(q, dit(q.reponse)).ok) ko(nom + ' : la réponse « ' + dit(q.reponse) + ' » est refusée');
    if (MathsReponse.valide(q, dit(q.reponse * 10)).ok || MathsReponse.valide(q, dit(q.reponse / 10)).ok || MathsReponse.valide(q, dit(q.reponse * 100)).ok || MathsReponse.valide(q, dit(q.reponse / 100)).ok) ko(nom + ' : une réponse dix ou cent fois trop grande ou trop petite est acceptée');
    if (q.unite === '%' && !(q.reponse < 100)) ko(nom + ' : un pourcentage doit rester sous 100 %');
  }
  if (q.type === 'qcm' && (q.choix.length !== 4 || q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < q.choix.length))) ko(nom + ' : 4 propositions distinctes et une bonne réponse attendues');
  var bon = q.type === 'qcm' ? q.choix[q.correct] : null;
  function attendre(v, quoi) { if (!proche(q.reponse, v)) ko(nom + ' : ' + quoi + ' = ' + q.reponse + ' au lieu de ' + v); }
  function refuser(v, quoi) { if (!proche(v, q.reponse) && MathsReponse.valide(q, dit(v)).ok) ko(nom + ' : ' + quoi + ' est accepté'); }
  var mPct = /(?:en masse|en volume), ([\d,]+) %/.exec(E), mQte = /([\d,]+) (g|mL|L)\b/.exec(E.replace(/^.*?% /, ''));
  if (/en masse|massique/.test(E)) vus.grandeurs.masse = 1; if (/en volume|volumique/.test(E)) vus.grandeurs.volume = 1;

  if (fam === 'substance') {
    var s = /^Vrai ou faux : (.+) est (un corps pur|un mélange)\.$/.exec(E);
    if (!s || !(s[1] in PURS)) { ko(nom + ' : substance hors table'); continue; }
    if ((q.correct === 0) !== ((s[2] === 'un corps pur') === PURS[s[1]])) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[1]) !== (q.correct === 0) || C[1].indexOf(PURS[s[1]] ? 'un corps pur' : 'un mélange') < 0) ko(nom + ' : la correction annonce le mauvais verdict');
    vus.purs[s[1]] = 1;
  } else if (fam === 'especes') {
    var l = /en très grand nombre : (.+?)\. Cet échantillon/.exec(E);
    if (!l) { ko(nom + ' : énoncé illisible'); continue; }
    var formules = l[1].split(', '), n = formules.length;
    if (formules.some(function (f, i) { return formules.indexOf(f) !== i || !/^[A-Z]/.test(f); })) ko(nom + ' : formules en double ou illisibles');
    var juste = function (c) { var m = /^un mélange de (\d) espèces chimiques$/.exec(c); return c === 'un corps pur' ? n === 1 : !!m && +m[1] === n; };
    if (q.choix.filter(juste).length !== 1 || !juste(bon)) ko(nom + ' : ' + n + ' formule(s) recomptée(s), réponse déclarée « ' + bon + ' »');
    vus.nEsp[n] = 1;
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table'); continue; }
    if ((q.correct === 0) !== hits[0][1]) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[0]) !== (q.correct === 0)) ko(nom + ' : la correction annonce le mauvais verdict');
    vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'part') {
    var pa = /, ([\d,]+) % .* dans (\d+) (g|mL|L) de ce mélange \?$/.exec(E);
    if (!pa) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(nb(pa[1]) / 100 * +pa[2], 'la part'); refuser(nb(pa[1]) * +pa[2], 'le produit sans diviser par 100');
    if (q.unite !== pa[3] || !(q.reponse < +pa[2])) ko(nom + ' : le constituant a l\'unité du mélange et lui est inférieur');
    if (/masse/.test(E) !== (pa[3] === 'g')) ko(nom + ' : masse en grammes, volume en litres ou millilitres');
  } else if (fam === 'pourcentage') {
    var po = /^(\d+) (g|mL|L) .* contiennent ([\d,]+) (g|mL|L) /.exec(E);
    if (!po || po[2] !== po[4]) { ko(nom + ' : énoncé illisible, ou deux unités différentes'); continue; }
    attendre(100 * nb(po[3]) / +po[1], 'le pourcentage'); refuser(nb(po[3]) / +po[1], 'le quotient non multiplié par 100');
    if (/massique/.test(E) !== (po[2] === 'g')) ko(nom + ' : pourcentage massique pour des masses, volumique pour des volumes');
  } else if (fam === 'tout') {
    var to = /, ([\d,]+) % .* contient ([\d,]+) (g|mL|L) /.exec(E);
    if (!to) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(nb(to[2]) / (nb(to[1]) / 100), 'le mélange'); refuser(nb(to[2]) * nb(to[1]) / 100, 'le produit au lieu du quotient'); refuser(nb(to[2]) / nb(to[1]), 'le quotient sans passer en décimal');
    if (!(q.reponse > nb(to[2])) || q.unite !== to[3]) ko(nom + ' : le mélange dépasse son constituant, dans la même unité');
    vus.sens.tout = 1;
  } else if (fam === 'reste') {
    var re2 = /, ([\d,]+) % .* le reste est .* dans (\d+) (g|mL) de ce mélange \?$/.exec(E);
    if (!re2 || !/que deux constituants/.test(E)) { ko(nom + ' : énoncé illisible, ou il ne dit pas qu\'il n\'y a que deux constituants'); continue; }
    attendre((100 - nb(re2[1])) / 100 * +re2[2], 'l\'autre constituant'); refuser(nb(re2[1]) / 100 * +re2[2], 'la part du premier constituant');
  } else if (fam === 'manque') {
    var ma = /de A est (\d+) %, celui de B est (\d+) %/.exec(E);
    if (!ma || !/trois constituants/.test(E)) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(100 - ma[1] - ma[2], 'Pm(C)'); refuser(+ma[1] + +ma[2], 'la somme des deux autres');
  } else if (fam === 'decimal') {
    var versPct = /Comment l'écrit-on en pourcentage/.test(E), d = versPct ? /Pv = ([\d,]+)/.exec(E) : /contient ([\d,]+) % d'une espèce/.exec(E);
    if (!d) { ko(nom + ' : énoncé illisible'); continue; }
    var cible = versPct ? nb(d[1]) : nb(d[1]) / 100;                       // la valeur décimale du pourcentage
    var ok = q.choix.filter(function (c) { var m = /^([\d,]+)( %)?$/.exec(c); if (!m || !!m[2] !== versPct) { ko(nom + ' : proposition mal formée « ' + c + ' »'); return false; } return proche(m[2] ? nb(m[1]) / 100 : nb(m[1]), cible); });
    if (ok.length !== 1 || ok[0] !== bon) ko(nom + ' : une seule écriture juste, la déclarée');
    vus.sens[versPct ? 'versPct' : 'versDec'] = 1;
  } else if (fam === 'piege-pct') {
    var pp = /, (\d+) % .* Pour (\d+) (g|mL|L) de mélange, un élève calcule : « (\d+) × (\d+) = ([\d,]+) (g|mL|L) »/.exec(E);
    if (!pp) { ko(nom + ' : énoncé illisible'); continue; }
    var vrai = +pp[1] / 100 * +pp[2];
    if (pp[4] !== pp[1] || pp[5] !== pp[2] || !proche(nb(pp[6]), +pp[1] * +pp[2]) || !(nb(pp[6]) > +pp[2])) ko(nom + ' : l\'élève doit avoir oublié de diviser par 100, et trouver plus que le mélange');
    if (!proche(nb(bon), vrai) || q.choix.filter(function (c) { return proche(nb(c), vrai); }).length !== 1 || !/ (g|mL|L)$/.test(bon) || bon.split(' ').pop() !== pp[3]) ko(nom + ' : bonne valeur ' + vrai + ' ' + pp[3] + ', déclarée « ' + bon + ' »');
    if (q.choix.indexOf(pp[6] + ' ' + pp[7]) < 0) ko(nom + ' : la valeur de l\'élève doit figurer parmi les propositions');
  } else if (fam === 'piege-total') {
    var pt = /On mélange (\d+) g .* et (\d+) g d'eau/.exec(E);
    if (!pt) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(100 * +pt[1] / (+pt[1] + +pt[2]), 'Pm'); refuser(100 * +pt[1] / +pt[2], 'le quotient par la masse d\'eau seule');
    if (C[0].indexOf(pt[1] + ' + ' + pt[2] + ' = ' + (+pt[1] + +pt[2])) < 0) ko(nom + ' : la correction doit additionner les deux masses');
  } else if (fam === 'piege-unite') {
    var pu = /de ([\d,]+) kg d'eau de mer contient (\d+) g de sel/.exec(E);
    if (!pu) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(100 * +pu[2] / (nb(pu[1]) * 1000), 'Pm'); refuser(100 * +pu[2] / nb(pu[1]), 'le quotient de grammes par des kilogrammes'); refuser(+pu[2] / nb(pu[1]), 'le quotient sans conversion');
    if (C[0].indexOf(dit(nb(pu[1]) * 1000) + ' g') < 0) ko(nom + ' : la correction doit convertir les kilogrammes en grammes');
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
if (Object.keys(vus.purs).length !== 12 || Object.keys(vus.nEsp).length !== 3 || !vus.grandeurs.masse || !vus.grandeurs.volume || !vus.sens.versPct || !vus.sens.versDec) ko('variété insuffisante : ' + JSON.stringify(vus));

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Corps purs et mélanges : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
