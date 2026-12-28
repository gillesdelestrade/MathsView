/*
 * Les exercices « Dosage par étalonnage » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec des
 * tables écrites ici (vocabulaire, ordre des teintes, pipettes jaugées),
 * indépendantes de celles du générateur.
 *   - La gamme : la concentration d'un étalon est celle de la mère divisée
 *     par le facteur autant de fois qu'on compte de dilutions dans le récit ;
 *     le facteur entre deux étalons consécutifs est le quotient de leurs
 *     concentrations (l'inverse est refusé) ; le volume à prélever est
 *     V(fiole) ÷ F et c'est celui d'une vraie pipette jaugée.
 *   - L'échelle de teinte : la gamme est relue (concentrations décroissantes),
 *     chaque proposition est jugée — seul l'encadrement par les deux étalons
 *     voisins est juste, une valeur exacte ou une simple inégalité ne le
 *     sont pas.
 *   - Sans graphique : par proportionnalité quand la droite passe par
 *     l'origine ; par interpolation entre les deux étalons qui encadrent la
 *     mesure, les points étant vérifiés alignés.
 *   - Les pièges : hors de la gamme on dilue (une seule proposition le dit) ;
 *     une solution diluée F fois avant le dosage est F fois plus concentrée
 *     que le résultat (le résultat brut et le quotient sont refusés) ; les
 *     conditions de comparaison des teintes.
 *   - Vocabulaire, teintes, vrai/faux : contre des tables de référence.
 * Chaque réponse numérique porte son unité (F n'en a pas), dix fois la
 * réponse est refusée, la correction donne la réponse. Paliers : vocabulaire
 * au 1, la gamme au 2, encadrer et lire au 3, pièges au 4.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/dosage-etalonnage.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<\/?b>/g, '').replace(/<\/?p>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); }
function proche(u, v) { return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
function dit(v) { return String(Math.round(v * 1e6) / 1e6).replace('.', ','); }
function tous(re, s) { var out = [], m; while ((m = re.exec(s))) out.push(m); return out; }
var PIPETTES = [1, 2, 5, 10, 20, 25, 50];
var VOCAB = [[/sert de référence/, 'une solution étalon'], [/ensemble des solutions de concentrations connues/, 'une gamme d\'étalonnage'], [/cherche-t-on à déterminer/, 'sa concentration'], [/Par quelle opération/, 'par dilution']];
var FONCE = { 'presque incolore': 0, 'jaune très pâle': 1, 'jaune': 2, 'jaune orangé': 3, 'orange foncé': 4, 'brun': 5 };
var VF = [
  [/étalon est une solution dont la concentration est connue/, true], [/doser une espèce .* c'est déterminer sa concentration/, true], [/plus la solution est concentrée, plus elle est claire/, false],
  [/toutes les solutions étalons ont la même concentration/, false], [/en diluant une solution mère/, true], [/ne peut servir que pour une espèce colorée/, true],
  [/donne un encadrement de la concentration, pas une valeur/, true], [/moins précise que l'échelle de teinte/, false], [/la même unité que celle des étalons/, true],
  [/n'ont pas le même diamètre/, false], [/plus foncée que tous les étalons, on la dilue/, true], [/il suffit de mesurer la solution à doser/, false]
];
var PALIERS = { vocabulaire: [1], teinte: [1], 'notion-vf': [1, 4], 'gamme-t': [2], 'gamme-F': [2], 'gamme-V0': [2], encadrer: [3], proportion: [3], interpoler: [3], 'hors-gamme': [4], 'dilue-avant': [4], conditions: [4] };
var UNITES = { 'gamme-t': 'mg/L', 'gamme-F': undefined, 'gamme-V0': 'mL', proportion: 'mg/L', interpoler: 'mg/L', 'dilue-avant': 'mg/L' };
var vfVus = {}, vus = { vocab: {}, sens: {}, dilutions: {}, places: {}, hors: {}, facteurs: {} };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 577 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille;
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(0, 110);
  var tout = E + '|' + C.join('|') + '|' + (q.choix || []).join('|') + '|' + (q.indices || []).join('|');
  if (/undefined|NaN|null|\[object|Infinity/.test(tout)) ko(nom + ' : texte douteux');
  if (/\d\.\d/.test(tout)) ko(nom + ' : un nombre est écrit avec un point décimal');
  if (/<(?!\/?[bp]>| )/.test(String(q.enonce) + (q.etapes || []).join(''))) ko(nom + ' : balise inattendue');
  if (!PALIERS[fam]) { ko(nom + ' : famille inconnue'); continue; }
  if (PALIERS[fam].indexOf(p) < 0) ko(nom + ' : famille au mauvais palier');
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  cpt[fam] = (cpt[fam] || 0) + 1;
  if (q.type === 'nombre') {
    if (!(fam in UNITES) || UNITES[fam] !== q.unite) ko(nom + ' : unité ' + q.unite);
    if (!(q.reponse > 0)) ko(nom + ' : réponse non positive');
    if (Math.abs(q.reponse * 1e4 - Math.round(q.reponse * 1e4)) > 1e-6) ko(nom + ' : la réponse ne tombe pas juste');
    var ecrite = q.unite ? dit(q.reponse) + ' ' + q.unite : 'F = ' + dit(q.reponse);
    if (C.slice(1).join(' ').indexOf(ecrite) < 0) ko(nom + ' : la correction ne donne pas la réponse « ' + ecrite + ' »');
    if (!MathsReponse.valide(q, dit(q.reponse)).ok) ko(nom + ' : la réponse « ' + dit(q.reponse) + ' » est refusée');
    if (MathsReponse.valide(q, dit(q.reponse * 10)).ok || MathsReponse.valide(q, dit(q.reponse / 10)).ok) ko(nom + ' : une réponse dix fois trop grande ou trop petite est acceptée');
  }
  if (q.type === 'qcm' && (q.choix.length !== 4 || q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < q.choix.length))) ko(nom + ' : 4 propositions distinctes et une bonne réponse attendues');
  var bon = q.type === 'qcm' ? q.choix[q.correct] : null;
  function attendre(v, quoi) { if (!proche(q.reponse, v)) ko(nom + ' : ' + quoi + ' = ' + q.reponse + ' au lieu de ' + v); }
  function refuser(v, quoi) { if (!proche(v, q.reponse) && MathsReponse.valide(q, dit(v)).ok) ko(nom + ' : ' + quoi + ' est accepté'); }

  if (fam === 'vocabulaire') {
    var v = VOCAB.filter(function (x) { return x[0].test(E); });
    if (v.length !== 1 || bon !== v[0][1]) ko(nom + ' : réponse déclarée « ' + bon + ' »');
    else vus.vocab[bon] = 1;
  } else if (fam === 'teinte') {
    var sols = tous(/([A-D]) est (.+?)(?:,|\.)/g, E), veutMax = /la plus concentrée/.test(E), veutMin = /la moins concentrée/.test(E);
    if (sols.length !== 4 || veutMax === veutMin || sols.some(function (s) { return !(s[2] in FONCE); })) { ko(nom + ' : énoncé illisible'); continue; }
    var rangs = sols.map(function (s) { return FONCE[s[2]]; });
    if (rangs.some(function (r, i) { return rangs.indexOf(r) !== i; })) ko(nom + ' : deux solutions ont la même teinte');
    var cible = veutMax ? Math.max.apply(null, rangs) : Math.min.apply(null, rangs);
    if (bon !== 'la solution ' + sols[rangs.indexOf(cible)][1]) ko(nom + ' : réponse déclarée « ' + bon + ' »');
    vus.sens[veutMax ? 'plus' : 'moins'] = 1;
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table'); continue; }
    if ((q.correct === 0) !== hits[0][1]) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[0]) !== (q.correct === 0)) ko(nom + ' : la correction annonce le mauvais verdict');
    vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'gamme-t') {
    var mere = /concentration en masse de ([\d,]+) mg\/L/.exec(E), dils = tous(/dilue (?:E(\d) )?(\d+) fois pour obtenir (?:l'étalon )?E(\d)/g, E), demande = /concentration en masse de l'étalon E(\d) \?$/.exec(E);
    if (!mere || !dils.length || !demande) { ko(nom + ' : énoncé illisible'); continue; }
    var t = nb(mere[1]);
    dils.forEach(function (d, i) {
      if (+d[3] !== i + 1 || (i ? +d[1] !== i : d[1] !== undefined) || +d[2] !== +dils[0][2]) ko(nom + ' : la chaîne des dilutions n\'est pas mère → E1 → E2…');
      t = t / +d[2];
    });
    if (+demande[1] !== dils.length) ko(nom + ' : on demande E' + demande[1] + ' après ' + dils.length + ' dilutions');
    attendre(t, 't(E' + dils.length + ')');
    if (dils.length < 2) ko(nom + ' : au moins deux dilutions successives attendues');
    refuser(nb(mere[1]) / +dils[0][2], 'la concentration après une seule dilution');
    vus.dilutions[dils.length] = 1; vus.facteurs[dils[0][2]] = 1;
  } else if (fam === 'gamme-F') {
    var f = /étalon E(\d) a une concentration en masse de ([\d,]+) mg\/L\. L'étalon E(\d), obtenu en diluant E(\d), a une concentration de ([\d,]+) mg\/L/.exec(E);
    if (!f) { ko(nom + ' : énoncé illisible'); continue; }
    if (+f[3] !== +f[1] + 1 || f[4] !== f[1] || !(nb(f[2]) > nb(f[5]))) ko(nom + ' : deux étalons consécutifs, le second moins concentré');
    attendre(nb(f[2]) / nb(f[5]), 'F'); refuser(nb(f[5]) / nb(f[2]), 'le facteur inversé');
  } else if (fam === 'gamme-V0') {
    var v0 = /dilue (\d+) fois l'étalon E(\d) dans une fiole jaugée de (\d+) mL\. Quel volume de l'étalon E(\d)/.exec(E);
    if (!v0 || v0[2] !== v0[4]) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(+v0[3] / +v0[1], 'V(prélevé)'); refuser(+v0[3] * +v0[1], 'le volume multiplié par F');
    if (PIPETTES.indexOf(q.reponse) < 0) ko(nom + ' : pas de pipette jaugée de ' + q.reponse + ' mL');
  } else if (fam === 'encadrer') {
    var et = tous(/E(\d) : ([\d,]+) mg\/L/g, E).map(function (m) { return nb(m[2]); }), entre = /entre celles de E(\d) et de E(\d)/.exec(E);
    if (et.length !== 5 || !entre || +entre[2] !== +entre[1] + 1) { ko(nom + ' : énoncé illisible'); continue; }
    if (et.some(function (x, i) { return i && !(x < et[i - 1]); })) ko(nom + ' : la gamme doit aller du plus concentré au moins concentré');
    var hautT = et[+entre[1] - 1], basT = et[+entre[2] - 1];
    var justes = q.choix.filter(function (c) {
      var m = /^([\d,]+) mg\/L < t\(X\) < ([\d,]+) mg\/L$/.exec(c);
      if (m) { if (!(nb(m[1]) < nb(m[2]))) ko(nom + ' : encadrement à l\'envers « ' + c + ' »'); return nb(m[1]) === basT && nb(m[2]) === hautT; }
      if (!/^t\(X\) (=|<|>) [\d,]+ mg\/L$/.test(c)) ko(nom + ' : proposition illisible « ' + c + ' »');
      return false;
    });
    if (justes.length !== 1 || justes[0] !== bon) ko(nom + ' : un seul encadrement juste, le déclaré');
    if (!q.choix.some(function (c) { return /^t\(X\) = /.test(c); })) ko(nom + ' : le piège de la valeur exacte doit être proposé');
    vus.places[entre[1]] = 1;
  } else if (fam === 'proportion') {
    var pr = /concentration (\d+) mg\/L a une absorbance A = ([\d,]+)\. La solution à doser a une absorbance A\(X\) = ([\d,]+)/.exec(E);
    if (!pr || !/passe par l'origine/.test(E)) { ko(nom + ' : énoncé illisible, ou la proportionnalité n\'est pas dite'); continue; }
    attendre(+pr[1] * nb(pr[3]) / nb(pr[2]), 't(X)'); refuser(+pr[1] * nb(pr[2]) / nb(pr[3]), 'la proportion inversée');
    if (pr[2] === pr[3]) ko(nom + ' : la solution à doser ne doit pas être l\'étalon');
    if (/plus grande/.test(C[2]) !== (nb(pr[3]) > nb(pr[2]))) ko(nom + ' : la vérification compare mal les absorbances');
  } else if (fam === 'interpoler') {
    var pts = tous(/E(\d) : (\d+) mg\/L → ([\d,]+)/g, E).map(function (m) { return { t: +m[2], s: nb(m[3]) }; }), mes = /conductivité de ([\d,]+) mS\/m/.exec(E);
    if (pts.length !== 5 || !mes || !/alignés/.test(E)) { ko(nom + ' : énoncé illisible'); continue; }
    var pente = (pts[1].s - pts[0].s) / (pts[1].t - pts[0].t), s = nb(mes[1]), att = null, i;
    for (i = 1; i < 5; i++) if (!proche((pts[i].s - pts[i - 1].s) / (pts[i].t - pts[i - 1].t), pente) || !(pts[i].t > pts[i - 1].t)) ko(nom + ' : les points ne sont pas alignés');
    for (i = 0; i < 4; i++) if (s > pts[i].s && s < pts[i + 1].s) att = pts[i].t + (pts[i + 1].t - pts[i].t) * (s - pts[i].s) / (pts[i + 1].s - pts[i].s);
    if (att === null) { ko(nom + ' : la mesure doit tomber strictement entre deux étalons'); continue; }
    attendre(att, 't(X)');
    pts.forEach(function (x) { refuser(x.t, 'la concentration d\'un étalon voisin'); });
  } else if (fam === 'hors-gamme') {
    if (!/^diluer la solution à doser/.test(bon) || q.choix.filter(function (c) { return /dilu/.test(c); }).length !== 1) ko(nom + ' : la seule issue est de diluer la solution à doser');
    if (!/plus foncée que tous les étalons|plus grande que celle de l'étalon le plus concentré/.test(E)) ko(nom + ' : l\'énoncé doit dire que la solution sort de la gamme');
    if (!/multiplier le résultat par le facteur de dilution/.test(C[1])) ko(nom + ' : la correction doit rappeler de multiplier par F');
    vus.hors[/foncée/.test(E) ? 'teinte' : 'courbe'] = 1;
  } else if (fam === 'dilue-avant') {
    var da = /dilue (\d+) fois avant de la doser\. Le dosage de la solution diluée donne (\d+) mg\/L/.exec(E);
    if (!da) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(+da[1] * +da[2], 't de départ'); refuser(+da[2], 'le résultat brut'); refuser(+da[2] / +da[1], 'le résultat divisé par F');
  } else if (fam === 'conditions') {
    if (!/tubes identiques.*même hauteur.*même éclairage/.test(bon) || q.choix.filter(function (c) { return /identiques|même/.test(c); }).length !== 1) ko(nom + ' : une seule proposition respecte les mêmes conditions');
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
if (Object.keys(vus.vocab).length !== 4 || Object.keys(vus.sens).length !== 2 || Object.keys(vus.dilutions).length < 2 || Object.keys(vus.places).length !== 4 || Object.keys(vus.hors).length !== 2 || Object.keys(vus.facteurs).length !== 3) ko('variété insuffisante : ' + JSON.stringify(vus));

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Dosage par étalonnage : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
