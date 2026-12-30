/*
 * Les exercices « La transformation physique » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec des
 * tables écrites ici (changement → états de départ et d'arrivée, endo ou exo ;
 * espèce → formule) alors que le générateur déduit tout de l'ordre des états.
 *   - Nommer : l'équation relue (même formule des deux côtés) donne le nom ;
 *     une seule proposition convient. Choisir l'équation : chaque proposition
 *     est relue, une seule est celle du changement demandé, pour la formule
 *     de l'espèce nommée.
 *   - Endothermique ou exothermique, signe de Q : le verdict est celui de la
 *     table ; les quatre phrases sur Q sont toutes proposées. Situations :
 *     le changement et son caractère sont ceux de la table.
 *   - Q = m × L : masse relue (g ou kg), convertie, produit refait ; la
 *     réponse arrondie ou sans conversion est refusée. Changement inverse :
 *     L opposé. Exothermique : Q négatif, une seule proposition juste, le
 *     même nombre sans le signe est proposé. Retrouver m ou L : quotient
 *     refait.
 *   - Vrai/faux : chaque affirmation est dans la table du contrôle.
 * La correction donne la réponse ; dix fois la réponse est refusée.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/transformation-physique.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/\s+/g, ' ').trim(); }
function num(t) { return +String(t).replace('−', '-').replace(',', '.'); }
function fr(x) { return String(Math.round(x * 1000) / 1000).replace('.', ',').replace('-', '−'); }

// changement → [départ, arrivée, endothermique]
var T = { 'fusion': ['s', 'l', true], 'vaporisation': ['l', 'g', true], 'sublimation': ['s', 'g', true], 'solidification': ['l', 's', false], 'liquéfaction': ['g', 'l', false], 'condensation': ['g', 's', false] };
var INV = { 'fusion': 'solidification', 'vaporisation': 'liquéfaction', 'sublimation': 'condensation', 'solidification': 'fusion', 'liquéfaction': 'vaporisation', 'condensation': 'sublimation' };
function nomDe(a, b) { return Object.keys(T).filter(function (k) { return T[k][0] === a && T[k][1] === b; })[0]; }
// « de l'eau » → formule ; « d'eau » → vrai
var FORMULE = { 'de l\'eau': 'H_2O', 'de l\'éthanol': 'C_2H_6O', 'du fer': 'Fe', 'du cuivre': 'Cu', 'de l\'aluminium': 'Al', 'du plomb': 'Pb', 'du diazote': 'N_2', 'du dioxyde de carbone': 'CO_2', 'du diiode': 'I_2' };
var COURT = { 'd\'eau': 'l\'eau', 'd\'éthanol': 'l\'éthanol', 'de fer': 'le fer', 'd\'aluminium': 'l\'aluminium', 'de plomb': 'le plomb', 'de diazote': 'le diazote' };
var ESP = Object.keys(FORMULE).join('|'), CRT = Object.keys(COURT).join('|'), CHG = Object.keys(T).join('|');
function eqLue(t) { var m = /^(\S+)\(([slg])\) → (\S+)\(([slg])\)$/.exec(t); return m && m[1] === m[3] && m[2] !== m[4] ? { f: m[1], de: m[2], vers: m[4], nom: nomDe(m[2], m[4]) } : null; }

var VF = [
  [/la formule de l'espèce ne change pas/, true], [/Na\^\+\(aq\) \+ Cl\^−\(aq\) est l'équation d'une fusion/, false], [/NaCl\(s\) → NaCl\(l\) est l'équation d'une fusion/, true], [/sucre qui disparaît dans le café fond/, false],
  [/la lettre \(l\) désigne l'état liquide/, true], [/gazeux à l'état liquide s'appelle la condensation/, false], [/sublimation est le passage direct de l'état solide à l'état gazeux/, true], [/la température reste constante/, true],
  [/la masse m s'exprime en kilogrammes/, true], [/L s'exprime en J·kg\^−1/, true], [/solidification d'une espèce est égale à son énergie massique de fusion/, false], [/deux fois plus d'énergie/, true],
  [/vaporisation d'une espèce est négative/, false], [/donne Q en kJ/, true], [/liquéfaction d'une espèce est négative/, true], [/250 g s'écrit m = 2,5 kg/, false]
];
// situation → changement
var SIT = [[/glaçon fond/, 'fusion'], [/beurre fond/, 'fusion'], [/flaque s'évapore/, 'vaporisation'], [/casserole bout/, 'vaporisation'], [/lac gèle/, 'solidification'], [/lave refroidit/, 'solidification'],
           [/buée/, 'liquéfaction'], [/givre/, 'condensation'], [/glace carbonique/, 'sublimation']];
var PALIERS = { nommer: [1], equation: [1], 'notion-vf': [1, 4], 'endo-vf': [2], 'signe-q': [2], situation: [2], 'q-kg': [3], 'l-inverse': [3], 'q-exo': [3], 'q-g': [4], 'q-g-exo': [4], 'm-depuis-q': [4], 'l-depuis-q': [4] };
var vfVus = {}, vus = { chg: {}, esp: {}, sit: {}, verdict: {}, L: {}, dec: 0 };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 461 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille, CH = (q.choix || []).map(txt);
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(0, 120);
  var tout = E + '|' + C.join('|') + '|' + CH.join('|') + '|' + (q.indices || []).map(txt).join('|');
  if (/undefined|NaN|\bnull\b|\[object|Infinity/.test(tout + q.enonce)) ko(nom + ' : texte douteux');
  if (/(^| )(de|le|Le|que|du|la|La) (?:[aeiouyéèAEIOUYÉ]|h[yé])[a-zé]/.test(tout)) ko(nom + ' : élision oubliée — ' + /(?:^| )(?:de|le|Le|que|du|la|La) (?:[aeiouyéèAEIOUYÉ]|h[yé])[a-zé]+/.exec(tout)[0]);
  if (/[²³⁺⁻₀-₉]/.test(tout)) ko(nom + ' : exposant ou indice Unicode');
  if (!PALIERS[fam]) { ko(nom + ' : famille inconnue'); continue; }
  if (PALIERS[fam].indexOf(p) < 0) ko(nom + ' : famille au mauvais palier');
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  cpt[fam] = (cpt[fam] || 0) + 1;
  if (q.type === 'nombre') {
    if (!(q.reponse > 0)) ko(nom + ' : la réponse doit être positive');
    if (!MathsReponse.valide(q, String(q.reponse).replace('.', ',')).ok) ko(nom + ' : la réponse « ' + q.reponse + ' » est refusée');
    if (MathsReponse.valide(q, String(q.reponse * 10)).ok || MathsReponse.valide(q, String(q.reponse * 1000)).ok || MathsReponse.valide(q, String(q.reponse / 1000)).ok) ko(nom + ' : une réponse à une puissance de 10 près est acceptée');
    if (C[C.length - 1].indexOf(fr(q.reponse) + ' ') < 0) ko(nom + ' : la dernière étape ne donne pas la réponse ' + fr(q.reponse));
    if (String(q.reponse) !== String(Math.round(q.reponse * 1000) / 1000)) ko(nom + ' : réponse à plus de 3 décimales');
    if (q.reponse !== Math.round(q.reponse)) vus.dec++;
  }
  if (q.type === 'qcm' && (q.choix.length !== 4 || CH.some(function (c, i) { return CH.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < 4))) { ko(nom + ' : 4 propositions distinctes et une bonne réponse attendues — ' + CH.join(' | ')); continue; }
  var bon = q.type === 'qcm' ? CH[q.correct] : null;
  function verdict(vrai, ligne) {
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux');
    if (!/^(Vrai|Faux)/.test(C[ligne]) || /^Vrai/.test(C[ligne]) !== vrai) ko(nom + ' : la correction annonce le mauvais verdict');
    vus.verdict[fam + vrai] = 1;
  }
  // les énoncés de calcul : changement, masse, espèce, donnée L
  function calculLu() {
    var m = new RegExp('On réalise la (' + CHG + ') de ([\\d,]+) (g|kg) (' + CRT + ')\\. Donnée : L_(' + CHG + ') = (\\d+) kJ·kg\\^−1\\.').exec(E);
    if (!m) { ko(nom + ' : énoncé illisible'); return null; }
    var k = { chg: m[1], mkg: m[3] === 'kg' ? num(m[2]) : num(m[2]) / 1000, unite: m[3], brut: num(m[2]), esp: m[4], Ldonne: m[5], L: +m[6] };
    if (!T[k.Ldonne][2]) ko(nom + ' : la donnée doit être l\'énergie massique d\'un changement endothermique');
    if (k.chg !== k.Ldonne && k.chg !== INV[k.Ldonne]) ko(nom + ' : la donnée L ne concerne pas le changement réalisé');
    if (!(k.mkg > 0) || !(k.L > 10 && k.L < 3000)) ko(nom + ' : valeurs invraisemblables');
    vus.L[k.esp + k.Ldonne] = k.L; vus.chg[fam + k.chg] = 1;
    return k;
  }

  if (fam === 'nommer') {
    var me = /équation d'un changement d'état : (\S+ → \S+)\./.exec(E), eq = me && eqLue(me[1]);
    if (!eq || !eq.nom) { ko(nom + ' : équation illisible'); continue; }
    if (bon !== eq.nom) ko(nom + ' : ' + bon + ' déclaré pour ' + me[1] + ' (' + eq.nom + ')');
    if (CH.some(function (c) { return !T[c]; }) || CH.indexOf(INV[eq.nom]) < 0) ko(nom + ' : les propositions doivent être des changements d\'état, dont l\'inverse');
    if (C.join(' ').indexOf('la ' + eq.nom) < 0) ko(nom + ' : la correction ne nomme pas le changement');
    vus.chg['nommer' + eq.nom] = 1; vus.esp[eq.f] = 1;
  } else if (fam === 'equation') {
    var mq = new RegExp('équation de la (' + CHG + ') (' + ESP + '), de formule (\\S+) \\?').exec(E);
    if (!mq || FORMULE[mq[2]] !== mq[3]) { ko(nom + ' : énoncé illisible, ou formule qui ne va pas avec l\'espèce'); continue; }
    var justes = CH.filter(function (c) { var e2 = eqLue(c); if (!e2 || e2.f !== mq[3]) ko(nom + ' : proposition illisible ou d\'une autre espèce — ' + c); return e2 && e2.nom === mq[1]; });
    if (justes.length !== 1 || justes[0] !== bon) ko(nom + ' : ' + bon + ' déclaré pour la ' + mq[1]);
    if (!CH.some(function (c) { var e2 = eqLue(c); return e2 && e2.nom === INV[mq[1]]; })) ko(nom + ' : l\'équation inverse doit être proposée');
    if (C.join(' ').indexOf(bon) < 0) ko(nom + ' : la correction ne donne pas l\'équation');
    vus.chg['equation' + mq[1]] = 1; vus.esp[mq[3]] = 1;
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table (' + hits.length + ')'); continue; }
    verdict(hits[0][1], 0); vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'endo-vf') {
    var mv = new RegExp('^Vrai ou faux : la (' + CHG + ') (' + ESP + ') est une transformation (endo|exo)thermique\\.$').exec(E);
    if (!mv) { ko(nom + ' : énoncé illisible'); continue; }
    verdict((mv[3] === 'endo') === T[mv[1]][2], 1);
    if (C[1].indexOf('la ' + mv[1] + ' est ' + (T[mv[1]][2] ? 'endothermique (Q > 0)' : 'exothermique (Q < 0)')) < 0) ko(nom + ' : la correction ne donne pas le bon caractère — ' + C[1]);
    if (C[0].indexOf(T[mv[1]][2] ? 'moins ordonné : elle reçoit' : 'plus ordonné : elle cède') < 0) ko(nom + ' : l\'explication ne va pas avec le changement — ' + C[0]);
    vus.chg['endo' + mv[1] + mv[3]] = 1;
  } else if (fam === 'signe-q') {
    var ms = new RegExp('^Au cours de la (' + CHG + ') (' + ESP + '), que peut-on dire du transfert thermique Q \\?$').exec(E);
    if (!ms) { ko(nom + ' : énoncé illisible'); continue; }
    var endo = T[ms[1]][2], att = endo ? 'Q > 0 : l\'espèce reçoit de l\'énergie' : 'Q < 0 : l\'espèce cède de l\'énergie';
    if (bon !== att) ko(nom + ' : ' + bon + ' au lieu de ' + att);
    if (CH.slice().sort().join('|') !== ['Q < 0 : l\'espèce cède de l\'énergie', 'Q < 0 : l\'espèce reçoit de l\'énergie', 'Q > 0 : l\'espèce cède de l\'énergie', 'Q > 0 : l\'espèce reçoit de l\'énergie'].join('|')) ko(nom + ' : les quatre phrases doivent être proposées');
    if (C[2].indexOf('La ' + ms[1] + ' est ' + (endo ? 'endo' : 'exo') + 'thermique') < 0) ko(nom + ' : la correction ne conclut pas');
    vus.chg['signe' + ms[1]] = 1;
  } else if (fam === 'situation') {
    var hs = SIT.filter(function (x) { return x[0].test(E); });
    if (hs.length !== 1) { ko(nom + ' : situation hors table'); continue; }
    var cs = hs[0][1], attS = cs + ', ' + (T[cs][2] ? 'endothermique' : 'exothermique');
    if (bon !== attS) ko(nom + ' : ' + bon + ' au lieu de ' + attS);
    CH.forEach(function (c) { var mm = /^([a-zé]+), (endo|exo)thermique$/.exec(c); if (!mm || !T[mm[1]]) ko(nom + ' : proposition illisible — ' + c); else if (mm[1] !== cs && (mm[2] === 'endo') !== T[mm[1]][2]) ko(nom + ' : un leurre associe mal un autre changement — ' + c); });
    if (CH.indexOf(cs + ', ' + (T[cs][2] ? 'exothermique' : 'endothermique')) < 0) ko(nom + ' : le bon changement avec le mauvais caractère doit être proposé');
    if (cs === 'liquéfaction' && !CH.some(function (c) { return /^condensation/.test(c); })) ko(nom + ' : pour la buée, « condensation » doit être proposé');
    if (C[0].indexOf('c\'est une ' + cs) < 0) ko(nom + ' : la correction ne nomme pas le changement');
    vus.sit[String(hs[0][0])] = 1;
  } else if (fam === 'q-kg' || fam === 'q-g') {
    var k = calculLu(); if (!k) continue;
    if (k.chg !== k.Ldonne) ko(nom + ' : un changement endothermique était attendu');
    if ((k.unite === 'kg') !== (fam === 'q-kg') || q.unite !== 'kJ' || !/en kJ\.$/.test(E)) ko(nom + ' : unité de masse ou de réponse inattendue');
    var Q = Math.round(k.mkg * k.L * 1000) / 1000;
    if (Math.abs(q.reponse - Q) > 1e-9) ko(nom + ' : Q = ' + q.reponse + ' au lieu de ' + k.mkg + ' × ' + k.L + ' = ' + Q);
    if (fam === 'q-g' && MathsReponse.valide(q, String(k.brut * k.L)).ok) ko(nom + ' : le produit sans conversion est accepté');
    if (fam === 'q-g' && C[0].indexOf(k.brut + ' g = ' + fr(k.mkg) + ' kg') < 0) ko(nom + ' : la correction ne convertit pas la masse — ' + C[0]);
    if (COURT[k.esp] === undefined || C[C.length - 1].indexOf(COURT[k.esp] + ' reçoit') < 0) ko(nom + ' : la correction ne dit pas qui reçoit l\'énergie');
  } else if (fam === 'l-inverse') {
    var ml = new RegExp('^Pour (.+), L_(' + CHG + ') = (\\d+) kJ·kg\\^−1\\. Que vaut L_(' + CHG + ') \\?$').exec(E);
    if (!ml || INV[ml[2]] !== ml[4] || !T[ml[2]][2]) { ko(nom + ' : énoncé illisible, ou changements non inverses'); continue; }
    if (bon !== '−' + ml[3] + ' kJ·kg^−1') ko(nom + ' : ' + bon + ' au lieu de −' + ml[3]);
    if (CH.indexOf(ml[3] + ' kJ·kg^−1') < 0) ko(nom + ' : la valeur sans le signe doit être proposée');
    if (C[1].indexOf('L_' + ml[4] + ' = −L_' + ml[2]) < 0) ko(nom + ' : la correction ne donne pas la relation');
  } else if (fam === 'q-exo' || fam === 'q-g-exo') {
    var k2 = calculLu(); if (!k2) continue;
    if (k2.chg !== INV[k2.Ldonne]) ko(nom + ' : un changement exothermique était attendu');
    if ((k2.unite === 'kg') !== (fam === 'q-exo')) ko(nom + ' : unité de masse inattendue');
    var Q2 = -Math.round(k2.mkg * k2.L * 1000) / 1000, justes2 = CH.filter(function (c) { if (!/^−?[\d,]+ kJ$/.test(c)) ko(nom + ' : proposition illisible — ' + c); return Math.abs(num(c.replace(' kJ', '')) - Q2) < 1e-9; });
    if (justes2.length !== 1 || justes2[0] !== bon) ko(nom + ' : ' + bon + ' déclaré pour ' + k2.mkg + ' × (−' + k2.L + ') = ' + Q2);
    if (CH.indexOf(fr(-Q2) + ' kJ') < 0) ko(nom + ' : la valeur sans le signe doit être proposée');
    if (C.join(' ').indexOf('L_' + k2.chg + ' = −L_' + k2.Ldonne + ' = −' + k2.L) < 0 || C.join(' ').indexOf(bon) < 0) ko(nom + ' : la correction ne donne pas L ou le résultat');
  } else if (fam === 'm-depuis-q') {
    var mm2 = new RegExp('^La (' + CHG + ') d\'un échantillon (' + CRT + ') demande Q = ([\\d,]+) kJ\\. Donnée : L_(' + CHG + ') = (\\d+) kJ·kg\\^−1\\. Quelle est la masse de l\'échantillon, en grammes \\?$').exec(E);
    if (!mm2 || mm2[1] !== mm2[4] || !T[mm2[1]][2]) { ko(nom + ' : énoncé illisible'); continue; }
    var mAtt = num(mm2[3]) / +mm2[5] * 1000;
    if (Math.abs(q.reponse - mAtt) > 1e-6 || q.unite !== 'g' || q.reponse !== Math.round(q.reponse)) ko(nom + ' : m = ' + q.reponse + ' g au lieu de ' + mAtt);
    if (C.join(' ').indexOf(fr(mAtt / 1000) + ' kg') < 0) ko(nom + ' : la correction ne passe pas par les kilogrammes');
    vus.L[mm2[2] + mm2[4]] = +mm2[5];
  } else if (fam === 'l-depuis-q') {
    var m3 = new RegExp('^Pour réaliser la (' + CHG + ') de (\\d+) g (' + CRT + '), il faut fournir Q = ([\\d,]+) kJ\\. Calculer l\'énergie massique de (' + CHG + ') (' + ESP + '), en kJ·kg\\^−1\\.$').exec(E);
    if (!m3 || m3[1] !== m3[5] || !T[m3[1]][2] || FORMULE[m3[6]] === undefined) { ko(nom + ' : énoncé illisible'); continue; }
    var Latt = num(m3[4]) / (+m3[2] / 1000);
    if (Math.abs(q.reponse - Latt) > 1e-6 || q.unite !== 'kJ/kg') ko(nom + ' : L = ' + q.reponse + ' au lieu de ' + Latt);
    if (vus.L[m3[3] + m3[1]] !== undefined && vus.L[m3[3] + m3[1]] !== q.reponse) ko(nom + ' : L change d\'un énoncé à l\'autre pour la même espèce');
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
if (Object.keys(vus.sit).length !== SIT.length) ko('situations : ' + Object.keys(vus.sit).length + ' vues sur ' + SIT.length);
Object.keys(T).forEach(function (k) {
  ['nommer', 'equation', 'signe'].forEach(function (f) { if (!vus.chg[f + k]) ko('changement jamais interrogé (' + f + ') : ' + k); });
  if (!vus.chg['endo' + k + 'endo'] || !vus.chg['endo' + k + 'exo']) ko('vrai/faux endo/exo incomplet pour : ' + k);
});
['notion-vftrue', 'notion-vffalse', 'endo-vftrue', 'endo-vffalse'].forEach(function (k) { if (!vus.verdict[k]) ko('verdict jamais vu : ' + k); });
if (Object.keys(vus.esp).length < 9) ko('espèces vues dans les équations : ' + Object.keys(vus.esp).length);
if (Object.keys(vus.L).length < 8) ko('énergies massiques vues : ' + Object.keys(vus.L).length);
if (vus.L['d\'eauvaporisation'] !== 2258) ko('l\'énergie massique de vaporisation de l\'eau doit être celle du livre, 2258 kJ/kg');
if (vus.dec < 50) ko('trop peu de réponses décimales : ' + vus.dec);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('La transformation physique : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
