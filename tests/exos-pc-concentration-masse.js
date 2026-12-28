/*
 * Les exercices « Concentration en masse et dissolution » (2nde,
 * physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec des
 * tables écrites ici (charge des ions, solubilités, ordre des gestes,
 * verrerie), indépendantes de celles du générateur.
 *   - t = m ÷ V, m = t × V, V = m ÷ t : masse, volume (mL convertis en L) et
 *     concentration sont relus avec leur unité, le résultat annoncé doit
 *     sortir du calcul, dans l'unité demandée, et tomber juste.
 *   - Équations de dissolution : chaque proposition est redécomposée atome
 *     par atome ; une seule conserve les éléments et la charge avec les bons
 *     ions (charges d'une table) — ou garde la molécule entière — et c'est
 *     celle déclarée. La nature (ionique, moléculaire) est jugée sur les
 *     charges des espèces (aq).
 *   - Saturation : la masse maximale s × V est recalculée avec la solubilité
 *     de la table ; le verdict « tout se dissout » en découle.
 *   - Pièges : la masse de toute la solution ne doit pas servir à t ; l'unité
 *     d'un quotient g ÷ mL est g/mL ; le bon quotient est celui du soluté.
 *   - Protocole : le geste proposé comme suivant est bien le suivant dans la
 *     liste de référence, et il est seul à pouvoir l'être ; la verrerie vient
 *     d'une table.
 * Chaque réponse numérique porte son unité, dix fois la réponse est refusée,
 * la correction donne la réponse. Paliers : la solution au 1, t = m ÷ V au 2,
 * m, V et la saturation au 3, pièges et protocole au 4.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/concentration-masse.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<\/?b>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); }
function proche(u, v) { return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
function dit(v) { return String(v).replace('.', ','); }
var SUB = '₀₁₂₃₄₅₆₇₈₉';
// la charge des ions rencontrés, et les solubilités dans l'eau (g/L)
var CHARGE = { Na: 1, K: 1, Cl: -1, Ca: 2, Mg: 2, Cu: 2, 'SO₄': -2 };
var SOLUBILITE = { sel: 360, glucose: 900, saccharose: 2000, 'sulfate de cuivre': 200, 'chlorure de potassium': 340 };
var NATURE = { NaCl: 'ionique', 'C₆H₁₂O₆': 'moléculaire', 'C₁₂H₂₂O₁₁': 'moléculaire', 'CuSO₄': 'ionique', KCl: 'ionique', 'CaCl₂': 'ionique', 'MgCl₂': 'ionique', 'Na₂SO₄': 'ionique' };
// « 2 Cl⁻(aq) » → { k, coeur, atomes, charge, etat }
function terme(t) {
  var m = /^(\d*) ?((?:[A-Z][a-z]?[₀-₉]*)+|e)([²³]?)([⁺⁻]?)\((s|l|aq)\)$/.exec(t);
  if (!m) return null;
  var atomes = {}, re = /([A-Z][a-z]?)([₀-₉]*)/g, a;
  while ((a = re.exec(m[2]))) atomes[a[1]] = (atomes[a[1]] || 0) + (a[2] === '' ? 1 : +a[2].split('').map(function (c) { return SUB.indexOf(c); }).join(''));
  return { k: m[1] ? +m[1] : 1, coeur: m[2], atomes: atomes, charge: m[4] === '' ? 0 : (m[3] === '²' ? 2 : m[3] === '³' ? 3 : 1) * (m[4] === '⁺' ? 1 : -1), etat: m[5] };
}
function cote(s) { return s.split(' + ').map(terme); }
function somme(ts) {
  var at = {}, q = 0;
  ts.forEach(function (t) { q += t.k * t.charge; Object.keys(t.atomes).forEach(function (a) { at[a] = (at[a] || 0) + t.k * t.atomes[a]; }); });
  return Object.keys(at).sort().map(function (a) { return a + at[a]; }).join(' ') + ' | ' + q;
}
// une équation de dissolution juste : solide à gauche, tout en (aq) à droite, éléments et charge conservés, et
// soit la molécule entière (soluté moléculaire), soit des ions portant la charge de la table (soluté ionique)
function equationJuste(eq, formule) {
  var p = eq.split(' → ');
  if (p.length !== 2) return false;
  var g = cote(p[0]), d = cote(p[1]);
  if (g.some(function (t) { return !t; }) || d.some(function (t) { return !t; })) return false;
  if (g.length !== 1 || g[0].coeur !== formule || g[0].etat !== 's' || g[0].charge !== 0 || d.some(function (t) { return t.etat !== 'aq'; })) return false;
  if (somme(g) !== somme(d)) return false;
  if (NATURE[formule] === 'moléculaire') return d.length === 1 && d[0].coeur === formule && d[0].charge === 0;
  return d.length >= 2 && d.every(function (t) { return CHARGE[t.coeur] === t.charge; });
}
var VF = [
  [/le sel est le soluté et l'eau est le solvant/, true], [/dont le solvant est l'eau/, true], [/dissous sous forme d'ions/, true], [/l'eau sucrée est une solution ionique/, false],
  [/toujours dissoudre davantage/, false], [/concentration en masse d'une solution saturée/, true], [/s'exprime en g\/L/, true], [/masse de solvant contenue/, false],
  [/sa concentration en masse double/, false], [/forcément la même masse de soluté/, false], [/sont la même grandeur/, false], [/le bas du ménisque sur le trait/, true]
];
var ORDRE = [/^calculer la masse/, /^peser/, /^verser le soluté/, /deux tiers/, /dissolution complète/, /^compléter .*trait de jauge/, /dernière fois/];
function rangGeste(g) { var r = -1; ORDRE.forEach(function (re, i) { if (re.test(g)) r = r === -1 ? i : -2; }); return r; }
var VERRERIE = [[/^peser/, 'une balance'], [/^prélever/, 'une spatule'], [/^verser/, 'un entonnoir à solide'], [/volume de solution/, 'une fiole jaugée'], [/eau distillée/, 'une pissette']];
var PALIERS = { vocabulaire: [1], nature: [1], equation: [1], 'notion-vf': [1, 4], 'calculer-t': [2], 'calculer-t-mL': [2], comparer: [2], 'calculer-m': [3], 'calculer-V': [3], saturee: [3], 'm-max': [3],
                'piege-rho': [4], 'piege-formule': [4], 'piege-unite': [4], 'protocole-suite': [4], verrerie: [4], preparer: [4] };
var UNITES = { 'calculer-t': ['g/L'], 'calculer-t-mL': ['g/L'], 'calculer-m': ['g'], 'calculer-V': ['mL', 'L'], 'm-max': ['g'], 'piege-rho': ['g/L'], preparer: ['g'] };
var vfVus = {}, vus = { ionique: 0, 'moléculaire': 0, mL: 0, L: 0, sature: 0, nonSature: 0, gestes: {}, instruments: {} };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 911 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille;
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(0, 100);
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
    if (MathsReponse.valide(q, dit(q.reponse * 10)).ok || MathsReponse.valide(q, dit(q.reponse * 1000)).ok || MathsReponse.valide(q, dit(q.reponse / 1000)).ok) ko(nom + ' : une réponse dix ou mille fois trop grande ou trop petite est acceptée');
  }
  if (q.type === 'qcm' && (q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < q.choix.length))) ko(nom + ' : propositions en double ou bonne réponse absente');
  var bon = q.type === 'qcm' ? q.choix[q.correct] : null;
  // les grandeurs de l'énoncé, relues avec leur unité (le volume ramené en litres)
  var mt = /t = ([\d,]+) g\/L/.exec(E), mm = /(?:m = |dissout |dissoudre )([\d,]+) g/.exec(E), mv = /(?:V = |obtient |obtenir |fiole jaugée de )([\d,]+) (mL|L)/.exec(E);
  var t = mt ? nb(mt[1]) : null, m = mm ? nb(mm[1]) : null, V = mv ? nb(mv[1]) / (mv[2] === 'mL' ? 1000 : 1) : null;
  if (mv) vus[mv[2]]++;

  if (fam === 'vocabulaire') {
    var sol = /g de (.+?) dans de l'eau/.exec(E)[1];
    var att = /Quel est le soluté/.test(E) ? 'le ' + sol : /Quel est le solvant/.test(E) ? 'l\'eau' : /mélange homogène/.test(E) ? 'une solution aqueuse' : null;
    if (bon !== att) ko(nom + ' : réponse déclarée « ' + bon + ' » au lieu de « ' + att + ' »');
    if (q.choix.length !== 4) ko(nom + ' : 4 propositions attendues');
  } else if (fam === 'nature') {
    var eq = /est : (.+?)\. Vrai/.exec(E)[1], f = terme(eq.split(' → ')[0]).coeur, ions = cote(eq.split(' → ')[1]).some(function (x) { return x.charge !== 0; });
    if (!equationJuste(eq, f)) ko(nom + ' : l\'équation donnée est fausse');
    var dite = /une solution (ionique|moléculaire)\.$/.exec(E)[1];
    if ((q.correct === 0) !== ((dite === 'ionique') === ions)) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[1]) !== (q.correct === 0)) ko(nom + ' : la correction annonce le mauvais verdict');
    vus[ions ? 'ionique' : 'moléculaire']++;
  } else if (fam === 'equation') {
    var f2 = /de formule (\S+?),/.exec(E)[1], justes = q.choix.filter(function (c) { return equationJuste(c, f2); });
    if (!(f2 in NATURE)) { ko(nom + ' : formule hors table'); continue; }
    if (q.choix.length !== 4 || justes.length !== 1 || justes[0] !== bon) ko(nom + ' : une seule équation juste attendue, la déclarée — ' + q.choix.join(' / '));
    if (/solide ionique/.test(E) !== (NATURE[f2] === 'ionique')) ko(nom + ' : la nature annoncée ne convient pas à ' + f2);
    if (NATURE[f2] === 'ionique') {
      var annonces = /constitué d'ions (.+?)\./.exec(E)[1].split(' et ').sort().join(), ecrits = cote(bon.split(' → ')[1]).map(function (x) { return x.coeur + (Math.abs(x.charge) > 1 ? '²' : '') + (x.charge > 0 ? '⁺' : '⁻'); }).sort().join();
      if (annonces !== ecrits) ko(nom + ' : les ions annoncés (' + annonces + ') ne sont pas ceux de l\'équation (' + ecrits + ')');
    }
    if (C[1].indexOf(bon) < 0) ko(nom + ' : la correction ne donne pas l\'équation');
  } else if (fam === 'notion-vf') {
    var hit = VF.filter(function (x) { return x[0].test(E); });
    if (hit.length !== 1) ko(nom + ' : affirmation hors table');
    else { vfVus[VF.indexOf(hit[0])] = 1; if ((q.correct === 0) !== hit[0][1]) ko(nom + ' : verdict faux'); if ((/^Vrai/.test(C[0])) !== hit[0][1]) ko(nom + ' : la correction annonce le mauvais verdict'); }
  } else if (fam === 'calculer-t' || fam === 'calculer-t-mL') {
    if (m === null || V === null) { ko(nom + ' : données illisibles'); continue; }
    if ((fam === 'calculer-t-mL') !== (mv[2] === 'mL')) ko(nom + ' : unité du volume inattendue');
    if (!proche(m / V, q.reponse)) ko(nom + ' : t = ' + q.reponse + ' au lieu de ' + (m / V));
    if (fam === 'calculer-t-mL' && C[0].indexOf(mv[1] + ' mL = ' + dit(V) + ' L') < 0) ko(nom + ' : la correction doit commencer par convertir le volume');
  } else if (fam === 'comparer') {
    var re = /Solution ([ABC]) : ([\d,]+) g dans (\d+) mL/g, x, ts = [], ms = [];
    while ((x = re.exec(E))) { ts.push(nb(x[2]) / (+x[3] / 1000)); ms.push(nb(x[2])); }
    var max = Math.max.apply(null, ts), k = ts.indexOf(max);
    if (ts.length !== 3 || ts.filter(function (v) { return proche(v, max); }).length !== 1) ko(nom + ' : trois solutions, une seule plus concentrée');
    if (q.correct !== k || bon !== 'Solution ' + 'ABC'.charAt(k)) ko(nom + ' : la plus concentrée est la solution ' + 'ABC'.charAt(k));
    if (ms[k] === Math.max.apply(null, ms)) ko(nom + ' : la plus concentrée ne doit pas être celle qui contient le plus de soluté');
    ts.forEach(function (v) { if (C[0].indexOf('= ' + dit(Math.round(v * 1e4) / 1e4) + ' g/L') < 0) ko(nom + ' : la correction ne donne pas les trois concentrations'); });
  } else if (fam === 'calculer-m' || fam === 'preparer') {
    if (t === null || V === null || mv[2] !== 'mL') { ko(nom + ' : données illisibles'); continue; }
    if (!proche(t * V, q.reponse)) ko(nom + ' : m = ' + q.reponse + ' au lieu de ' + (t * V));
    if (C[0].indexOf(mv[1] + ' mL = ' + dit(V) + ' L') < 0) ko(nom + ' : la correction doit convertir le volume');
    if (fam === 'preparer' && (!/fiole jaugée/.test(E) || !/trait de jauge/.test(C[2] || ''))) ko(nom + ' : la préparation doit parler de fiole jaugée et de trait de jauge');
  } else if (fam === 'calculer-V') {
    if (t === null || m === null) { ko(nom + ' : données illisibles'); continue; }
    var demande = /Réponds en (mL|L)\.$/.exec(E)[1];
    if (q.unite !== demande) ko(nom + ' : unité ' + q.unite + ' au lieu de ' + demande);
    if (!proche(m / t * (demande === 'mL' ? 1000 : 1), q.reponse)) ko(nom + ' : V = ' + q.reponse + ' ' + q.unite + ' au lieu de ' + (m / t) + ' L');
    vus[demande]++;
  } else if (fam === 'saturee' || fam === 'm-max') {
    var sm = /solubilité d[ue] (.+?) dans l'eau est s = (\d+) g\/L/.exec(E);
    if (!sm || SOLUBILITE[sm[1]] !== +sm[2]) { ko(nom + ' : solubilité hors table'); continue; }
    if (V === null) { ko(nom + ' : volume illisible'); continue; }
    var maxi = +sm[2] * V;
    if (fam === 'm-max') { if (!proche(maxi, q.reponse)) ko(nom + ' : masse maximale ' + q.reponse + ' au lieu de ' + maxi); }
    else {
      if (m === null || proche(m, maxi)) { ko(nom + ' : masse illisible ou pile à la limite'); continue; }
      if ((q.correct === 0) !== (m < maxi)) ko(nom + ' : verdict faux (' + m + ' g pour ' + maxi + ' g au plus)');
      if (/^Vrai/.test(C[1]) !== (q.correct === 0)) ko(nom + ' : la correction annonce le mauvais verdict');
      if (C[0].indexOf('= ' + dit(Math.round(maxi * 1e4) / 1e4) + ' g') < 0) ko(nom + ' : la correction ne donne pas la masse maximale');
      vus[m < maxi ? 'nonSature' : 'sature']++;
    }
  } else if (fam === 'piege-rho') {
    var r = /^(\d+) mL d'eau salée ont une masse de ([\d,]+) g et contiennent ([\d,]+) g de sel/.exec(E);
    if (!r) { ko(nom + ' : énoncé illisible'); continue; }
    var VL = +r[1] / 1000, mSol = nb(r[2]), mSel = nb(r[3]);
    if (!proche(mSel / VL, q.reponse)) ko(nom + ' : t = ' + q.reponse + ' au lieu de ' + (mSel / VL));
    if (!(mSol > +r[1] && mSol < 1.1 * +r[1])) ko(nom + ' : la masse de la solution n\'est pas vraisemblable');
    if (MathsReponse.valide(q, dit(Math.round(mSol / VL * 10) / 10)).ok) ko(nom + ' : la masse volumique est acceptée comme réponse');
    if (!/masse volumique/.test(C[1]) || C[1].indexOf(dit(Math.round(mSol / VL * 10) / 10) + ' g/L') < 0) ko(nom + ' : la correction doit nommer le piège et chiffrer ρ');
  } else if (fam === 'piege-formule') {
    var veut = /concentration en masse du soluté \?$/.test(E) ? 'm(soluté) ÷ V(solution)' : /masse volumique de la solution \?$/.test(E) ? 'm(solution) ÷ V(solution)' : null;
    if (bon !== veut || q.choix.length !== 4) ko(nom + ' : quotient déclaré « ' + bon + ' » au lieu de « ' + veut + ' »');
  } else if (fam === 'piege-unite') {
    var u = /dissout ([\d,]+) g .* fiole jaugée de (\d+) mL\. Il écrit : « t = ([\d,]+) ÷ (\d+) = ([\d,]+) »/.exec(E);
    if (!u) { ko(nom + ' : énoncé illisible'); continue; }
    if (u[1] !== u[3] || u[2] !== u[4] || !proche(nb(u[1]) / +u[2], nb(u[5]))) ko(nom + ' : le calcul de l\'élève n\'est pas m ÷ V(mL)');
    if (bon !== 'g/mL') ko(nom + ' : des g divisés par des mL donnent des g/mL');
    var gl = /= ([\d,]+) g\/L/.exec(C[1]);
    if (!gl || !proche(nb(gl[1]), nb(u[5]) * 1000)) ko(nom + ' : la correction doit donner la valeur en g/L, mille fois plus grande');
  } else if (fam === 'protocole-suite') {
    var fait = /On vient de : (.+?)\. Que fait-on/.exec(E)[1], i0 = rangGeste(fait), rangs = q.choix.map(rangGeste);
    if (i0 < 0 || rangs.some(function (v) { return v < 0; })) { ko(nom + ' : geste hors liste'); continue; }
    if (rangs[q.correct] !== i0 + 1) ko(nom + ' : après « ' + fait + ' » vient le geste n° ' + (i0 + 2) + ', pas « ' + bon + ' »');
    if (rangs.filter(function (v) { return v === i0 + 1; }).length !== 1 || rangs.indexOf(i0) >= 0 || q.choix.length !== 4) ko(nom + ' : 4 propositions, une seule possible, sans le geste déjà fait');
    if (/^boucher/.test(bon) && q.choix.filter(function (c) { return /^boucher/.test(c); }).length > 1) ko(nom + ' : deux « boucher et agiter » se font concurrence');
    vus.gestes[i0] = 1;
  } else if (fam === 'verrerie') {
    var pour = /utilise-t-on pour (.+?) \?$/.exec(E)[1], v = VERRERIE.filter(function (y) { return y[0].test(pour); });
    if (v.length !== 1 || bon !== v[0][1]) ko(nom + ' : instrument déclaré « ' + bon + ' »');
    if (q.choix.length !== 4 || /éprouvette|bécher/.test(q.choix.join())) ko(nom + ' : 4 propositions, sans éprouvette ni bécher (ils rendraient la question discutable)');
    vus.instruments[bon] = 1;
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
if (!vus.ionique || !vus['moléculaire'] || !vus.mL || !vus.L || !vus.sature || !vus.nonSature) ko('variété insuffisante : ' + JSON.stringify(vus));
if (Object.keys(vus.gestes).length !== 6 || Object.keys(vus.instruments).length !== 5) ko('les six enchaînements de gestes et les cinq instruments doivent tous sortir');

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Concentration en masse : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
