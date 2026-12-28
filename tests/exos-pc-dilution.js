/*
 * Les exercices « La dilution » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec des
 * tables écrites ici (pipettes et fioles jaugées usuelles, ce que devient
 * chaque grandeur, ordre des gestes, verrerie), indépendantes de celles du
 * générateur.
 *   - F = t(mère) ÷ t(fille) = V(fille) ÷ V(mère), t(fille) = t(mère) ÷ F,
 *     V(mère) = V(fille) ÷ F et la loi t(mère) × V(mère) = t(fille) ×
 *     V(fille) : les grandeurs sont relues avec leur unité, le résultat
 *     annoncé doit sortir du calcul et tomber juste ; la mère est toujours la
 *     plus concentrée, le facteur plus grand que 1, la pipette et la fiole
 *     existent.
 *   - Le volume d'eau à ajouter est V(fille) − V(mère) : le volume total est
 *     refusé comme réponse. « Que faut-il faire ? » : chaque proposition est
 *     jugée (compléter jusqu'au bon volume total, ou ajouter le bon volume
 *     d'eau) — une seule est juste.
 *   - Le choix de la verrerie : chaque couple proposé est relu ; un seul est
 *     jaugé ET au bon rapport de volumes, et un couple imprécis au bon
 *     rapport tend bien le piège.
 *   - Ce qui se conserve, augmente, diminue : jugé contre une table, une
 *     seule proposition a le comportement demandé.
 *   - Vrai/faux, instrument de chaque geste, geste suivant : contre des
 *     listes de référence.
 * Chaque réponse numérique porte son unité (F n'en a pas), dix fois la
 * réponse et l'inverse du facteur sont refusés, la correction donne la
 * réponse. Paliers : diluer au 1, le facteur au 2, la loi au 3, pièges,
 * verrerie et protocole au 4.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/dilution.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<\/?b>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); }
function proche(u, v) { return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
function dit(v) { return String(Math.round(v * 1e6) / 1e6).replace('.', ','); }
var PIPETTES = [1, 2, 5, 10, 20, 25, 50], FIOLES_J = [50, 100, 200, 250, 500, 1000];
// ce que devient chaque grandeur quand on ajoute de l'eau à un prélèvement
var DEVENIR = { 'la masse de soluté': '=', 'la quantité de soluté': '=', 'le volume de la solution': '+', 'la concentration en masse': '-', 'la masse de solvant': '+' };
var VF = [
  [/c'est lui ajouter du solvant/, true], [/fille est plus concentrée que la solution mère/, false], [/se retrouve entière dans la solution fille/, true], [/teinte devient plus foncée/, false],
  [/diviser sa concentration en masse par 10/, true], [/dissoudre davantage de soluté/, false], [/toujours plus grand que 1/, true], [/facteur de dilution s'exprime en g\/L/, false],
  [/laisser les deux volumes en millilitres/, true], [/directement dans son flacon/, false], [/5 fois plus petit que le volume de la fiole/, true], [/aussi précise qu'une pipette jaugée/, false]
];
var ORDRE = [/^verser un peu de solution mère/, /^prélever/, /^vider la pipette/, /deux tiers/, /^compléter .*trait de jauge/, /^boucher/];
function rangGeste(g) { var r = -1; ORDRE.forEach(function (re, i) { if (re.test(g)) r = r === -1 ? i : -2; }); return r; }
var VERRERIE = [[/^prélever avec précision/, 'une pipette jaugée'], [/^aspirer/, 'une propipette'], [/fixer son volume/, 'une fiole jaugée'], [/eau distillée/, 'une pissette'], [/^recevoir/, 'un bécher']];
var PALIERS = { vocabulaire: [1], conserve: [1], diviser: [1], 'notion-vf': [1, 4], 'facteur-t': [2], 'facteur-V': [2], 'tf-par-F': [2], 'Vm-par-F': [2], 'loi-tf': [3], 'loi-Vm': [3], 'loi-tm': [3], eau: [3],
                'piege-F': [4], 'piege-eau': [4], 'materiel-F': [4], 'materiel-t': [4], verrerie: [4], 'protocole-suite': [4] };
var UNITES = { diviser: 'g/L', 'facteur-t': undefined, 'facteur-V': undefined, 'tf-par-F': 'g/L', 'Vm-par-F': 'mL', 'loi-tf': 'g/L', 'loi-Vm': 'mL', 'loi-tm': 'g/L', eau: 'mL' };
var vfVus = {}, vus = { facteurs: {}, gestes: {}, instruments: {}, vocab: {}, devenir: {} };
function verrerieReelle(nom, Vm, Vf) { if (PIPETTES.indexOf(Vm) < 0 || FIOLES_J.indexOf(Vf) < 0) ko(nom + ' : pas de pipette jaugée de ' + Vm + ' mL ou de fiole jaugée de ' + Vf + ' mL'); }

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 733 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille;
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
  // les grandeurs de l'énoncé, relues avec leur unité
  var mtm = /t\(mère\) = ([\d,]+) g\/L/.exec(E), mtf = /t\(fille\) = ([\d,]+) g\/L/.exec(E), mvm = /V\(mère\) = (\d+) mL/.exec(E), mvf = /V\(fille\) = ([\d ]+) mL/.exec(E), mF = /F = (\d+)/.exec(E) || /(\d+) fois/.exec(E);
  var tm = mtm ? nb(mtm[1]) : null, tf = mtf ? nb(mtf[1]) : null, Vm = mvm ? +mvm[1] : null, Vf = mvf ? nb(mvf[1]) : null, F = mF ? +mF[1] : null;
  function attendre(v, quoi) { if (!proche(q.reponse, v)) ko(nom + ' : ' + quoi + ' = ' + q.reponse + ' au lieu de ' + v); }

  if (fam === 'vocabulaire') {
    var att = /Comment s'appelle cette opération/.test(E) ? 'une dilution' : /solution de départ/.test(E) ? 'la solution mère' : /solution obtenue/.test(E) ? 'la solution fille' : null;
    if (bon !== att) ko(nom + ' : réponse déclarée « ' + bon + ' » au lieu de « ' + att + ' »');
    var v0 = /prélève (\d+) mL .* obtenir ([\d ]+) mL/.exec(E);
    if (!v0 || !(nb(v0[2]) > +v0[1])) ko(nom + ' : le volume final doit dépasser le volume prélevé');
    vus.vocab[att] = 1;
  } else if (fam === 'conserve') {
    var signe = /reste la même/.test(E) ? '=' : /diminue/.test(E) ? '-' : /augmente/.test(E) ? '+' : null;
    if (q.choix.some(function (c) { return !DEVENIR[c]; })) { ko(nom + ' : grandeur hors table'); continue; }
    if (DEVENIR[bon] !== signe || q.choix.filter(function (c) { return DEVENIR[c] === signe; }).length !== 1) ko(nom + ' : une seule grandeur doit avoir le comportement demandé, la déclarée');
    vus.devenir[signe] = 1;
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table'); continue; }
    if ((q.correct === 0) !== hits[0][1]) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[0]) !== (q.correct === 0)) ko(nom + ' : la correction annonce le mauvais verdict');
    vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'diviser') {
    var dv = /dilue (\d+) fois .* concentration en masse ([\d,]+) g\/L/.exec(E);
    if (!dv) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(nb(dv[2]) / +dv[1], 't(fille)');
    if (MathsReponse.valide(q, dit(nb(dv[2]) * +dv[1])).ok) ko(nom + ' : la concentration multipliée par F est acceptée');
  } else if (fam === 'facteur-t') {
    if (tm === null || tf === null) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(tm / tf, 'F');
    if (!(tm > tf) || tm > 200 || q.reponse !== Math.round(q.reponse)) ko(nom + ' : la mère doit être la plus concentrée (au plus 200 g/L), F entier');
    if (MathsReponse.valide(q, dit(tf / tm)).ok) ko(nom + ' : le facteur inversé est accepté');
    vus.facteurs[q.reponse] = 1;
  } else if (fam === 'facteur-V') {
    if (Vm === null || Vf === null) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(Vf / Vm, 'F'); verrerieReelle(nom, Vm, Vf);
    if (MathsReponse.valide(q, dit(Vm / Vf)).ok) ko(nom + ' : le facteur inversé est accepté');
    vus.facteurs[q.reponse] = 1;
  } else if (fam === 'tf-par-F') {
    if (tm === null || F === null) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(tm / F, 't(fille)');
    if (!(F > 1)) ko(nom + ' : F doit être plus grand que 1');
  } else if (fam === 'Vm-par-F') {
    if (Vf === null || F === null) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(Vf / F, 'V(mère)'); verrerieReelle(nom, q.reponse, Vf);
  } else if (fam === 'loi-tf' || fam === 'loi-Vm' || fam === 'loi-tm') {
    var manque = fam === 'loi-tf' ? tf : fam === 'loi-Vm' ? Vm : tm;
    if (manque !== null || [tm, tf, Vm, Vf].filter(function (x) { return x === null; }).length !== 1) { ko(nom + ' : trois données attendues, pas celle qu\'on cherche'); continue; }
    var r = fam === 'loi-tf' ? tm * Vm / Vf : fam === 'loi-Vm' ? tf * Vf / tm : tf * Vf / Vm;
    attendre(r, fam);
    var tm2 = tm === null ? r : tm, tf2 = tf === null ? r : tf, Vm2 = Vm === null ? r : Vm;
    verrerieReelle(nom, Vm2, Vf);
    if (!(tm2 > tf2) || tm2 > 200) ko(nom + ' : la mère doit être la plus concentrée, au plus 200 g/L');
    if (!/t\(mère\) × V\(mère\) = t\(fille\) × V\(fille\)/.test(C[0])) ko(nom + ' : la correction doit écrire la loi de la dilution');
    var ver = /F = ([\d, ]+) ÷ ([\d,]+) = (\d+)/.exec(C[2] || '');
    if (!ver || !proche(nb(ver[1]) / nb(ver[2]), +ver[3]) || !proche(+ver[3], Vf / Vm2)) ko(nom + ' : la vérification par F est fausse');
    vus.facteurs[Vf / Vm2] = 1;
  } else if (fam === 'eau') {
    if (Vm === null || F === null) { ko(nom + ' : énoncé illisible'); continue; }
    attendre(F * Vm - Vm, 'volume d\'eau'); verrerieReelle(nom, Vm, F * Vm);
    if (MathsReponse.valide(q, dit(F * Vm)).ok) ko(nom + ' : le volume total est accepté comme volume d\'eau');
    if (!/volume total/.test(C[0])) ko(nom + ' : la correction doit nommer le volume total');
  } else if (fam === 'piege-F') {
    var pf = /de ([\d,]+) g\/L, la solution fille de ([\d,]+) g\/L\. Un élève calcule : « F = ([\d,]+) ÷ ([\d,]+) = ([\d,]+) »/.exec(E);
    if (!pf) { ko(nom + ' : énoncé illisible'); continue; }
    var a = nb(pf[1]), f2 = nb(pf[2]);
    if (pf[3] !== pf[2] || pf[4] !== pf[1] || !proche(nb(pf[5]), f2 / a) || !(nb(pf[5]) < 1)) ko(nom + ' : l\'élève doit avoir inversé le quotient');
    if (!proche(nb(bon), a / f2) || q.choix.filter(function (c) { return proche(nb(c), a / f2); }).length !== 1) ko(nom + ' : F = ' + bon + ' au lieu de ' + (a / f2));
    if (q.choix.indexOf(pf[5]) < 0) ko(nom + ' : la réponse de l\'élève doit figurer parmi les propositions');
  } else if (fam === 'piege-eau') {
    var pe = /prélevé (\d+) mL .* diluer (\d+) fois/.exec(E);
    if (!pe) { ko(nom + ' : énoncé illisible'); continue; }
    var total = +pe[1] * +pe[2];
    var justes = q.choix.filter(function (c) {
      var t1 = /^compléter .* volume total de ([\d ]+) mL$/.exec(c), t2 = /^ajouter ([\d ]+) mL d'eau distillée$/.exec(c);
      if (!t1 && !t2) { ko(nom + ' : proposition illisible « ' + c + ' »'); return false; }
      return t1 ? nb(t1[1]) === total : nb(t2[1]) === total - +pe[1];
    });
    if (justes.length !== 1 || justes[0] !== bon) ko(nom + ' : une seule proposition juste, la déclarée');
    if (q.choix.indexOf('ajouter ' + (total === 1000 ? '1 000' : total) + ' mL d\'eau distillée') < 0) ko(nom + ' : le piège « ajouter V(fille) d\'eau » doit être proposé');
    verrerieReelle(nom, +pe[1], total);
  } else if (fam === 'materiel-F' || fam === 'materiel-t') {
    var Fm = F;
    if (fam === 'materiel-t') { var mt = /à ([\d,]+) g\/L\. .* à ([\d,]+) g\/L/.exec(E); if (!mt) { ko(nom + ' : énoncé illisible'); continue; } Fm = nb(mt[1]) / nb(mt[2]); if (!/^Le facteur de dilution/.test(C[0])) ko(nom + ' : la correction commence par calculer F'); }
    if (!(Fm > 1)) { ko(nom + ' : facteur illisible'); continue; }
    var lus = q.choix.map(function (c) {
      var m = /^une (pipette jaugée|éprouvette graduée) de (\d+) mL et (une fiole jaugée|un bécher) de ([\d ]+) mL$/.exec(c);
      return m ? { jauge: m[1] === 'pipette jaugée' && m[3] === 'une fiole jaugée', mixte: (m[1] === 'pipette jaugée') !== (m[3] === 'une fiole jaugée'), vm: +m[2], vf: nb(m[4]), c: c } : null;
    });
    if (lus.some(function (x) { return !x || x.mixte; })) { ko(nom + ' : proposition illisible'); continue; }
    var ok = lus.filter(function (x) { return x.jauge && proche(x.vf / x.vm, Fm); });
    if (ok.length !== 1 || ok[0].c !== bon) ko(nom + ' : un seul couple jaugé au bon rapport, le déclaré');
    if (!lus.some(function (x) { return !x.jauge && proche(x.vf / x.vm, Fm); })) ko(nom + ' : le piège de la verrerie imprécise au bon rapport doit être proposé');
    lus.forEach(function (x) { if (x.jauge) verrerieReelle(nom, x.vm, x.vf); });
    vus.facteurs[Fm] = 1;
  } else if (fam === 'verrerie') {
    var pour = /utilise-t-on pour (.+?) \?$/.exec(E)[1], v = VERRERIE.filter(function (y) { return y[0].test(pour); });
    if (v.length !== 1 || bon !== v[0][1]) ko(nom + ' : instrument déclaré « ' + bon + ' »');
    if (/éprouvette/.test(q.choix.join())) ko(nom + ' : pas d\'éprouvette (elle rendrait la question discutable)');
    vus.instruments[bon] = 1;
  } else if (fam === 'protocole-suite') {
    var fait = /On vient de : (.+?)\. Que fait-on/.exec(E)[1], i0 = rangGeste(fait), rangs = q.choix.map(rangGeste);
    if (i0 < 0 || rangs.some(function (x) { return x < 0; })) { ko(nom + ' : geste hors liste'); continue; }
    if (rangs[q.correct] !== i0 + 1) ko(nom + ' : après « ' + fait + ' » vient le geste n° ' + (i0 + 2) + ', pas « ' + bon + ' »');
    if (rangs.filter(function (x) { return x === i0 + 1; }).length !== 1 || rangs.indexOf(i0) >= 0) ko(nom + ' : une seule proposition possible, sans le geste déjà fait');
    vus.gestes[i0] = 1;
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
if (Object.keys(vus.gestes).length !== 5 || Object.keys(vus.instruments).length !== 5 || Object.keys(vus.vocab).length !== 3 || Object.keys(vus.devenir).length !== 3) ko('variété insuffisante : ' + JSON.stringify(vus));
if (Object.keys(vus.facteurs).length < 7) ko('au moins sept facteurs de dilution différents attendus : ' + Object.keys(vus.facteurs).join());

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Dilution : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
