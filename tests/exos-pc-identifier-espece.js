/*
 * Les exercices « Identifier une espèce chimique » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec des
 * tables écrites ici (tests chimiques, affirmations), indépendantes de
 * celles du générateur.
 *   - Tests chimiques : le réactif ou l'espèce déclarés sont jugés contre la
 *     table espèce → réactif ; les quatre propositions sont les quatre tests.
 *   - Masse volumique : ρ = m ÷ V, m = ρ × V, V = m ÷ ρ refaits ; un volume
 *     en litres est converti avant le produit, et le produit non converti
 *     est refusé ; g/mL ↔ g/L par un facteur 1 000.
 *   - Densité : ρ ÷ ρ(eau) pour un liquide ; pour un gaz ρ ÷ ρ(air), et le
 *     quotient par ρ(eau) est refusé ; pas d'unité.
 *   - Identifier dans un tableau : les données sont relues dans l'énoncé,
 *     la masse volumique est recalculée, et les mesures doivent désigner UNE
 *     SEULE espèce du tableau, celle déclarée ; avec deux grandeurs, la masse
 *     volumique seule doit laisser plusieurs candidats.
 *   - Au-dessus ou en dessous de l'eau : densité comparée à 1.
 * Chaque réponse numérique porte la bonne unité, dix fois la réponse est
 * refusée, la correction donne la réponse.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/identifier-espece.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<\/?b>/g, '').replace(/<\/?p>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); }
function proche(u, v) { return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
function dit(v) { return String(Math.round(v * 1e6) / 1e6).replace('.', ','); }
var TESTS = [
  { espece: /^l'eau$/, e: /mettre en évidence l'eau,/, reactif: /sulfate de cuivre anhydre/, obs: /sulfate de cuivre anhydre.*bleu/ },
  { espece: /^le dioxyde de carbone$/, e: /mettre en évidence le dioxyde de carbone,/, reactif: /eau de chaux/, obs: /eau de chaux.*trouble/ },
  { espece: /^le dihydrogène$/, e: /mettre en évidence le dihydrogène,/, reactif: /allumette enflammée/, obs: /détonation.*allumette/ },
  { espece: /^le dioxygène$/, e: /mettre en évidence le dioxygène,/, reactif: /bûchette incandescente/, obs: /bûchette incandescente se rallume/ }
];
var VF = [
  [/température d'ébullition .* permet de l'identifier/, true], [/eau de chaux sert à mettre en évidence le dioxygène/, false], [/sulfate de cuivre anhydre est blanc/, true],
  [/se rallume dans le dihydrogène/, false], [/reste blanc, le liquide testé ne contient pas d'eau/, true], [/tous les liquides incolores sont de l'eau/, false],
  [/densité s'exprime en g\/mL/, false], [/densité d'un gaz se calcule par rapport à l'air/, true], [/densité de l'eau vaut 1/, true], [/1,0 g\/mL est égale à 1,0 g\/L/, false],
  [/peuvent avoir la même masse volumique/, true], [/doivent être dans la même unité/, true]
];
var PALIERS = { 'test-reactif': [1], 'test-espece': [1], 'par-teb': [1], 'notion-vf': [1, 4], rho: [2], masse: [2], densite: [2], volume: [3], litres: [3], 'par-rho': [3], dessus: [3],
                'densite-gaz': [4], conversion: [4], 'deux-grandeurs': [4] };
var UNITES = { rho: ['g/mL'], masse: ['g'], densite: [undefined], volume: ['mL'], litres: ['g'], 'densite-gaz': [undefined], conversion: ['g/L', 'g/mL'] };
var vfVus = {}, vus = { tests: {}, sens: {}, places: {} };
// le tableau de données d'un énoncé : nom → { rho, teb }
function donnees(E) {
  var m = /Données : (.+?)\. Quel est ce liquide/.exec(E), T = [];
  if (!m) return T;
  m[1].split(' ; ').forEach(function (s) { var x = /^(.+) \(ρ = ([\d,]+) g\/mL(?:, T éb = (\d+) °C)?\)$/.exec(s); if (x) T.push({ nom: x[1], rho: nb(x[2]), teb: x[3] ? +x[3] : null }); });
  return T;
}

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 421 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille;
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
    if (C.join(' ').indexOf(dit(q.reponse) + (q.unite ? ' ' + q.unite : '')) < 0) ko(nom + ' : la correction ne donne pas la réponse ' + dit(q.reponse));
    if (!MathsReponse.valide(q, dit(q.reponse)).ok) ko(nom + ' : la réponse « ' + dit(q.reponse) + ' » est refusée');
    if (MathsReponse.valide(q, dit(q.reponse * 10)).ok || MathsReponse.valide(q, dit(q.reponse / 10)).ok || MathsReponse.valide(q, dit(q.reponse * 1000)).ok || MathsReponse.valide(q, dit(q.reponse / 1000)).ok) ko(nom + ' : une réponse dix ou mille fois trop grande ou trop petite est acceptée');
  }
  if (q.type === 'qcm' && (q.choix.length !== 4 || q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < q.choix.length))) ko(nom + ' : 4 propositions distinctes et une bonne réponse attendues');
  var bon = q.type === 'qcm' ? q.choix[q.correct] : null;
  if (q.type === 'qcm' && typeof bon !== 'string') { ko(nom + ' : la bonne réponse ne figure pas parmi les propositions'); continue; }
  function attendre(v, quoi) { if (!proche(q.reponse, v)) ko(nom + ' : ' + quoi + ' = ' + q.reponse + ' au lieu de ' + v); }
  function refuser(v, quoi) { if (!proche(v, q.reponse) && MathsReponse.valide(q, dit(v)).ok) ko(nom + ' : ' + quoi + ' est accepté'); }
  var mRho = /masse volumique .*? est ([\d,]+) (g\/mL|g\/L)/.exec(E), mMV = /^([\d,]+) mL .* ont une masse de ([\d,]+) g/.exec(E);

  if (fam === 'test-reactif') {
    var t1 = TESTS.filter(function (t) { return t.e.test(E); });
    if (t1.length !== 1) { ko(nom + ' : espèce hors table'); continue; }
    if (!t1[0].reactif.test(bon) || q.choix.filter(function (c) { return t1[0].reactif.test(c); }).length !== 1) ko(nom + ' : réactif déclaré « ' + bon + ' »');
    if (TESTS.some(function (t) { return q.choix.filter(function (c) { return t.reactif.test(c); }).length !== 1; })) ko(nom + ' : les quatre réactifs doivent être proposés');
    vus.tests['r' + TESTS.indexOf(t1[0])] = 1;
  } else if (fam === 'test-espece') {
    var t2 = TESTS.filter(function (t) { return t.obs.test(E); });
    if (t2.length !== 1) { ko(nom + ' : observation hors table'); continue; }
    if (!t2[0].espece.test(bon)) ko(nom + ' : espèce déclarée « ' + bon + ' »');
    if (TESTS.some(function (t) { return q.choix.filter(function (c) { return t.espece.test(c); }).length !== 1; })) ko(nom + ' : les quatre espèces doivent être proposées');
    vus.tests['e' + TESTS.indexOf(t2[0])] = 1;
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table'); continue; }
    if ((q.correct === 0) !== hits[0][1]) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[0]) !== (q.correct === 0)) ko(nom + ' : la correction annonce le mauvais verdict');
    vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'par-teb' || fam === 'par-rho' || fam === 'deux-grandeurs') {
    var T = donnees(E), teb = /il bout à (\d+) °C/i.exec(E);
    if (T.length !== 4 || T.map(function (l) { return l.nom; }).sort().join() !== q.choix.slice().sort().join()) { ko(nom + ' : les quatre espèces du tableau doivent être les quatre propositions'); continue; }
    var parR = mMV ? T.filter(function (l) { return proche(l.rho, nb(mMV[2]) / nb(mMV[1])); }) : T, parT = teb ? T.filter(function (l) { return l.teb === +teb[1]; }) : T;
    var cand = parR.filter(function (l) { return parT.indexOf(l) >= 0; });
    if (fam === 'par-teb' && (!teb || mMV)) ko(nom + ' : une température d\'ébullition seule attendue');
    if (fam === 'par-rho' && (teb || !mMV)) ko(nom + ' : une masse et un volume seuls attendus');
    if (fam === 'deux-grandeurs' && (!teb || !mMV || parR.length < 2)) ko(nom + ' : la masse volumique seule doit laisser plusieurs candidats (' + parR.length + ')');
    if (cand.length !== 1 || cand[0].nom !== bon) ko(nom + ' : les mesures désignent ' + cand.map(function (l) { return l.nom; }).join('/') + ', déclaré « ' + bon + ' »');
    if (C.join(' ').indexOf(bon.replace(/^l'|^le /, '')) < 0) ko(nom + ' : la correction ne nomme pas l\'espèce');
  } else if (fam === 'rho') {
    if (!mMV) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(nb(mMV[2]) / nb(mMV[1]), 'ρ'); refuser(nb(mMV[1]) / nb(mMV[2]), 'le quotient inversé V ÷ m');
  } else if (fam === 'masse') {
    var v1 = /masse de (\d+) mL de ce liquide/.exec(E);
    if (!mRho || !v1 || mRho[2] !== 'g/mL') { ko(nom + ' : énoncé illisible'); continue; }
    attendre(nb(mRho[1]) * +v1[1], 'm'); refuser(+v1[1] / nb(mRho[1]), 'le quotient V ÷ ρ');
  } else if (fam === 'densite') {
    if (!mRho || !/celle de l'eau est 1,00 g\/mL/.test(E) || mRho[2] !== 'g/mL') { ko(nom + ' : énoncé illisible, ou unités différentes'); continue; }
    attendre(nb(mRho[1]) / 1, 'd');
  } else if (fam === 'volume') {
    var m1 = /a une masse de ([\d,]+) g \?/.exec(E);
    if (!mRho || !m1 || mRho[2] !== 'g/mL') { ko(nom + ' : énoncé illisible'); continue; }
    attendre(nb(m1[1]) / nb(mRho[1]), 'V'); refuser(nb(m1[1]) * nb(mRho[1]), 'le produit m × ρ');
  } else if (fam === 'litres') {
    var v2 = /masse de ([\d,]+) L de ce liquide/.exec(E);
    if (!mRho || !v2 || mRho[2] !== 'g/mL') { ko(nom + ' : énoncé illisible'); continue; }
    attendre(nb(mRho[1]) * nb(v2[1]) * 1000, 'm'); refuser(nb(mRho[1]) * nb(v2[1]), 'le produit sans convertir les litres');
    if (C[0].indexOf(dit(nb(v2[1])) + ' L = ' + dit(nb(v2[1]) * 1000) + ' mL') < 0) ko(nom + ' : la correction doit convertir le volume');
  } else if (fam === 'dessus') {
    var d = /densité d = ([\d,]+)\./.exec(E), place = /il se place (au-dessus|en dessous) de l'eau/.exec(E);
    if (!d || !place || !/non miscible/.test(E) || nb(d[1]) === 1) { ko(nom + ' : énoncé illisible'); continue; }
    if ((q.correct === 0) !== ((nb(d[1]) < 1) === (place[1] === 'au-dessus'))) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[1]) !== (q.correct === 0) || C[1].indexOf('il se place ' + (nb(d[1]) < 1 ? 'au-dessus' : 'en dessous')) < 0) ko(nom + ' : la correction place mal le liquide');
    vus.places[place[1] + (q.correct === 0)] = 1;
  } else if (fam === 'densite-gaz') {
    if (!mRho || mRho[2] !== 'g/L' || !/ρ\(air\) = 1,3 g\/L/.test(E)) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(nb(mRho[1]) / 1.3, 'd'); refuser(nb(mRho[1]) / 1000, 'le quotient par la masse volumique de l\'eau'); refuser(nb(mRho[1]) * 1.3, 'le produit');
    if (C[1].indexOf(q.reponse > 1 ? 'plus dense' : 'moins dense') < 0) ko(nom + ' : la correction compare mal à l\'air');
  } else if (fam === 'conversion') {
    var vers = /Exprime-la en (g\/L|g\/mL)\./.exec(E);
    if (!mRho || !vers || vers[1] === mRho[2] || q.unite !== vers[1]) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(vers[1] === 'g/L' ? nb(mRho[1]) * 1000 : nb(mRho[1]) / 1000, 'la conversion'); refuser(nb(mRho[1]), 'la valeur inchangée');
    vus.sens[vers[1]] = 1;
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
if (Object.keys(vus.tests).length !== 8 || Object.keys(vus.sens).length !== 2 || Object.keys(vus.places).length !== 4) ko('variété insuffisante : ' + JSON.stringify(vus));

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Identifier une espèce : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
