/*
 * Les exercices « L'atome » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec des
 * tables écrites ici (symboles, noms, affirmations) et un remplissage des
 * sous-couches refait électron par électron, indépendants du générateur.
 *   - Composition : A et Z sont relus dans l'écriture conventionnelle (A en
 *     haut, Z en bas), le symbole et le nom confrontés à Z ; protons = Z,
 *     neutrons = A − Z, nucléons = A, électrons = Z ; les autres nombres de
 *     l'atome sont refusés.
 *   - A et Z depuis la composition : une seule proposition juste.
 *   - Isotopes : même Z, A différent — et rien d'autre parmi les propositions.
 *   - Masse et charge : m = A × m(nucléon), Q = Z × e, relus en écriture
 *     scientifique ; leurres à plus de 3 % ; A et Z retrouvés par division.
 *   - Formule électronique : refaite pour Z ≤ 18 ; aucun leurre n'est une
 *     formule valable de l'atome ; Z = somme des exposants ; électrons de
 *     valence = ceux de la couche de plus grand n ; sous-couche saturée ou non.
 *   - Échelle : facteur 100 000 et conversions refaits.
 * Chaque réponse numérique porte la bonne unité, dix fois la réponse est
 * refusée, la correction donne la réponse.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/atome.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); }
function dit(v) { return String(Math.round(v * 1e6) / 1e6).replace('.', ','); }
function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }

var SYMBOLES = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ');
var NOMS = ['d\'hydrogène', 'd\'hélium', 'de lithium', 'de béryllium', 'de bore', 'de carbone', 'd\'azote', 'd\'oxygène', 'de fluor', 'de néon', 'de sodium', 'de magnésium',
            'd\'aluminium', 'de silicium', 'de phosphore', 'de soufre', 'de chlore', 'd\'argon'];
var SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
var MAXI = { s: 2, p: 6 };
// le remplissage refait électron par électron : { '1s': 2, '2s': 2, … }
function remplissage(Z) {
  var ordre = ['1s', '2s', '2p', '3s', '3p'], occ = {}, i = 0;
  for (var e = 0; e < Z; e++) { while (i < ordre.length && (occ[ordre[i]] || 0) >= MAXI[ordre[i].charAt(1)]) i++; if (i >= ordre.length) return null; occ[ordre[i]] = (occ[ordre[i]] || 0) + 1; }
  return occ;
}
// « 1s² 2s² 2p³ » → [['1s', 2], ['2s', 2], ['2p', 3]]
function lireFormule(t) {
  var out = [], re = /([123][sp])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, m;
  while ((m = re.exec(t))) out.push([m[1], +m[2].split('').map(function (c) { return SUP.indexOf(c); }).join('')]);
  return out;
}
function ecrire(occ) { return Object.keys(occ).map(function (k) { return k + String(occ[k]).split('').map(function (d) { return SUP.charAt(+d); }).join(''); }).join(' '); }
function somme(f) { return f.reduce(function (t, x) { return t + x[1]; }, 0); }
function valenceDe(f) { var n = Math.max.apply(null, f.map(function (x) { return +x[0].charAt(0); })); return somme(f.filter(function (x) { return +x[0].charAt(0) === n; })); }
// « 3,84 × 10⁻²⁶ » → 3.84e-26
function lireSci(t) {
  var m = /(\d,\d\d) × 10(⁻?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/.exec(t);
  if (!m) return NaN;
  return nb(m[1]) * Math.pow(10, (m[2] ? -1 : 1) * +m[3].split('').map(function (c) { return SUP.indexOf(c); }).join(''));
}
function pres(u, v, tol) { return Math.abs(u - v) <= tol * Math.abs(v); }
function elementDe(E) { var k = -1; NOMS.forEach(function (n, i) { if (E.indexOf('atome ' + n + ' ') >= 0 || E.indexOf('noyau ' + n + ' ') >= 0) k = i; }); return k + 1; }

var VF = [
  [/noyau d'un atome contient des protons et des neutrons/, true], [/électrons se trouvent dans le noyau/, false], [/: un atome est électriquement neutre/, true],
  [/neutron porte une charge électrique négative/, false], [/Z est le nombre de neutrons/, false], [/A est le nombre de nucléons/, true],
  [/proton porte une charge électrique positive/, true], [/toujours autant de neutrons que de protons/, false],
  [/essentiellement constitué de vide/, true], [/presque entièrement celle de son noyau/, true], [/noyau d'un atome est électriquement neutre/, false],
  [/diamètre d'un atome est de l'ordre de 10⁻¹⁰ m/, true], [/noyau occupe presque tout le volume/, false], [/masses très voisines/, true],
  [/environ la moitié de la masse/, false], [/électrons de valence sont ceux de la première couche/, false]
];
var PALIERS = { 'compo-protons': [1], 'compo-neutrons': [1], 'compo-nucleons': [1], 'compo-electrons': [1], ecriture: [1], 'notion-vf': [1, 4],
                isotope: [2], 'isotope-vf': [2], masse: [2], charge: [2],
                formule: [3], 'Z-depuis-formule': [3], 'valence-Z': [3], 'valence-formule': [3], saturee: [3],
                'echelle-atome': [4], 'echelle-noyau': [4], 'A-depuis-masse': [4], 'Z-depuis-charge': [4], 'A-depuis-formule': [4] };
var UNITES = { 'echelle-atome': 'km', 'echelle-noyau': 'mm' };
var vfVus = {}, vus = { elements: {}, isoVf: {}, sat: {}, valences: {}, formules: {} };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 433 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille;
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(0, 110);
  var tout = E + '|' + C.join('|') + '|' + (q.choix || []).join('|') + '|' + (q.indices || []).join('|');
  if (/undefined|NaN|null|\[object|Infinity/.test(tout)) ko(nom + ' : texte douteux');
  if (/\d\.\d/.test(tout)) ko(nom + ' : un nombre est écrit avec un point décimal');
  if (/\b1 (protons|neutrons|électrons|nucléons)\b/.test(tout)) ko(nom + ' : pluriel après 1');
  if (!PALIERS[fam]) { ko(nom + ' : famille inconnue'); continue; }
  if (PALIERS[fam].indexOf(p) < 0) ko(nom + ' : famille au mauvais palier');
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  cpt[fam] = (cpt[fam] || 0) + 1;
  if (q.type === 'nombre') {
    if (q.unite !== UNITES[fam]) ko(nom + ' : unité ' + q.unite);
    if (!(q.reponse > 0)) ko(nom + ' : réponse non positive');
    if (!MathsReponse.valide(q, dit(q.reponse)).ok) ko(nom + ' : la réponse « ' + dit(q.reponse) + ' » est refusée');
    if (MathsReponse.valide(q, dit(q.reponse * 10)).ok || MathsReponse.valide(q, dit(q.reponse / 10)).ok) ko(nom + ' : une réponse dix fois trop grande ou trop petite est acceptée');
    if (!new RegExp('(^|[^\\d,])' + dit(q.reponse).replace('.', '\\.') + '([^\\d,]|$)').test(C[C.length - 1] + ' ' + C[C.length - 2])) ko(nom + ' : la correction ne donne pas la réponse ' + dit(q.reponse));
  }
  if (q.type === 'qcm' && (q.choix.length !== 4 || q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < q.choix.length))) ko(nom + ' : 4 propositions distinctes et une bonne réponse attendues');
  var bon = q.type === 'qcm' ? q.choix[q.correct] : null;
  if (q.type === 'qcm' && typeof bon !== 'string') { ko(nom + ' : la bonne réponse ne figure pas parmi les propositions'); continue; }
  if (q.type === 'qcm' && C.join(' ').indexOf(bon) < 0) ko(nom + ' : la correction ne reprend pas la bonne proposition');
  function attendre(v, quoi) { if (q.reponse !== v) ko(nom + ' : ' + quoi + ' = ' + q.reponse + ' au lieu de ' + v); }
  function refuser(v, quoi) { if (v !== q.reponse && MathsReponse.valide(q, dit(v)).ok) ko(nom + ' : ' + quoi + ' est accepté'); }
  // l'écriture conventionnelle, relue dans le HTML : A au-dessus de Z, puis le symbole
  var ec = /exo-A">(\d+)<\/span><span class="exo-Z">(\d+)<\/span><\/span><span class="exo-sym">([A-Za-z]+)</.exec(q.enonce), nomZ = elementDe(E), f = lireFormule(E);
  if (ec) {
    if (SYMBOLES[+ec[2] - 1] !== ec[3]) ko(nom + ' : le symbole ' + ec[3] + ' ne va pas avec Z = ' + ec[2]);
    if (nomZ !== +ec[2]) ko(nom + ' : le nom de l\'élément ne va pas avec Z = ' + ec[2]);
    if (+ec[1] < +ec[2] || +ec[1] > 2.5 * +ec[2]) ko(nom + ' : nombre de masse invraisemblable');
  }

  if (fam.indexOf('compo-') === 0) {
    if (!ec) { ko(nom + ' : écriture conventionnelle illisible'); continue; }
    var A = +ec[1], Z = +ec[2], N = A - Z, quoi = fam.slice(6);
    var demande = /Combien cet atome a-t-il (de protons|de neutrons|de nucléons|d'électrons) \?/.exec(E);
    if (!demande || demande[1].replace(/^d['e] ?/, '').replace('é', 'e') !== quoi) { ko(nom + ' : la question ne va pas avec la famille'); continue; }
    attendre({ protons: Z, neutrons: N, nucleons: A, electrons: Z }[quoi], quoi);
    [Z, N, A].forEach(function (v) { refuser(v, 'un autre nombre de l\'atome (' + v + ')'); });
    vus.elements[Z] = 1;
  } else if (fam === 'ecriture') {
    var m1 = /contient (\d+) protons? et (\d+) neutrons?\./.exec(E);
    if (!m1 || nomZ !== +m1[1]) { ko(nom + ' : énoncé illisible, ou nom qui ne va pas avec Z'); continue; }
    var justes = q.choix.filter(function (c) { var x = /^A = (\d+) et Z = (\d+)$/.exec(c); return x && +x[2] === +m1[1] && +x[1] === +m1[1] + +m1[2]; });
    if (justes.length !== 1 || justes[0] !== bon) ko(nom + ' : A et Z déclarés « ' + bon + ' »');
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table'); continue; }
    if ((q.correct === 0) !== hits[0][1]) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[0]) !== (q.correct === 0)) ko(nom + ' : la correction annonce le mauvais verdict');
    vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'isotope') {
    var m2 = /numéro atomique Z = (\d+) et pour nombre de masse A = (\d+)\./.exec(E);
    if (!m2 || nomZ !== +m2[1]) { ko(nom + ' : énoncé illisible, ou nom qui ne va pas avec Z'); continue; }
    var iso = q.choix.filter(function (c) { var x = /^Z = (\d+) et A = (\d+)$/.exec(c); if (!x || +x[2] < +x[1] || +x[1] < 1) ko(nom + ' : proposition « ' + c + ' » impossible'); return x && +x[1] === +m2[1] && +x[2] !== +m2[2]; });
    if (iso.length !== 1 || iso[0] !== bon) ko(nom + ' : isotope déclaré « ' + bon + ' »');
    if (!q.choix.some(function (c) { return new RegExp('et A = ' + m2[2] + '$').test(c); })) ko(nom + ' : il manque le leurre « même A »');
  } else if (fam === 'isotope-vf') {
    var m3 = /premier noyau a Z = (\d+) et A = (\d+), un second Z = (\d+) et A = (\d+)\./.exec(E);
    if (!m3) { ko(nom + ' : énoncé illisible'); continue; }
    var isotopes = m3[1] === m3[3] && m3[2] !== m3[4];
    if (m3[1] === m3[3] && m3[2] === m3[4]) ko(nom + ' : deux fois le même noyau');
    if ((q.correct === 0) !== isotopes) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[1]) !== isotopes) ko(nom + ' : la correction annonce le mauvais verdict');
    vus.isoVf[(m3[1] === m3[3]) + '/' + (m3[2] === m3[4])] = 1;
  } else if (fam === 'masse' || fam === 'charge') {
    if (!ec) { ko(nom + ' : écriture conventionnelle illisible'); continue; }
    var juste = fam === 'masse' ? +ec[1] * 1.67e-27 : +ec[2] * 1.6e-19, unite = fam === 'masse' ? ' kg' : ' C';
    if (fam === 'masse' ? !/m\(nucléon\) = 1,67 × 10⁻²⁷ kg/.test(E) : !/e = 1,60 × 10⁻¹⁹ C/.test(E) || !/charge électrique de ce noyau/.test(E)) ko(nom + ' : la donnée manque');
    var vals = q.choix.map(function (c) { if (c.slice(-unite.length) !== unite) ko(nom + ' : proposition sans unité « ' + c + ' »'); return c === '0 C' ? 0 : lireSci(c); });
    if (vals.some(isNaN)) { ko(nom + ' : proposition illisible'); continue; }
    if (!pres(vals[q.correct], juste, 0.005)) ko(nom + ' : ' + bon + ' déclaré, ' + juste + ' attendu');
    vals.forEach(function (v, i) { if (i !== q.correct && pres(v, juste, 0.03)) ko(nom + ' : un leurre est à moins de 3 % de la bonne réponse'); });
    if (fam === 'charge' && !pres(vals[q.correct], juste, 1e-9)) ko(nom + ' : Z × e doit tomber juste');
  } else if (fam === 'formule') {
    var m4 = /numéro atomique Z = (\d+)\./.exec(E);
    if (!m4 || nomZ !== +m4[1] || +m4[1] > 18) { ko(nom + ' : énoncé illisible, nom qui ne va pas avec Z, ou Z hors programme'); continue; }
    if (bon !== ecrire(remplissage(+m4[1]))) ko(nom + ' : formule déclarée « ' + bon + ' », attendue « ' + ecrire(remplissage(+m4[1])) + ' »');
    q.choix.forEach(function (c, i) {
      var fc = lireFormule(c);
      if (!fc.length || fc.map(function (x) { return x[0] + '?'; }).join(' ').length !== c.length) ko(nom + ' : proposition illisible « ' + c + ' »');
      if (i !== q.correct && somme(fc) === +m4[1] && fc.every(function (x) { return x[1] <= MAXI[x[0].charAt(1)]; })) ko(nom + ' : le leurre « ' + c + ' » est une formule défendable');
    });
    vus.formules[m4[1]] = 1;
  } else if (fam === 'Z-depuis-formule' || fam === 'valence-formule' || fam === 'A-depuis-formule' || fam === 'saturee' || fam === 'valence-Z') {
    var Zf;
    if (fam === 'valence-Z') {
      var m5 = /numéro atomique Z = (\d+)\./.exec(E);
      if (!m5 || nomZ !== +m5[1]) { ko(nom + ' : énoncé illisible, ou nom qui ne va pas avec Z'); continue; }
      Zf = +m5[1]; f = lireFormule(ecrire(remplissage(Zf)));
      if (C[0].indexOf(ecrire(remplissage(Zf))) < 0) ko(nom + ' : la correction doit écrire la formule électronique');
    } else {
      Zf = somme(f);
      if (!f.length || Zf > 18 || E.indexOf(ecrire(remplissage(Zf))) < 0) { ko(nom + ' : la formule de l\'énoncé n\'est pas celle d\'un atome de Z ≤ 18'); continue; }
    }
    if (fam === 'Z-depuis-formule') { attendre(Zf, 'Z'); refuser(valenceDe(f), 'le nombre d\'électrons de valence'); refuser(f.length, 'le nombre de sous-couches'); }
    if (fam === 'valence-Z' || fam === 'valence-formule') {
      attendre(valenceDe(f), 'électrons de valence'); refuser(Zf, 'le nombre total d\'électrons'); refuser(f[f.length - 1][1], 'la dernière sous-couche seule');
      if (C.join(' ').indexOf(s(valenceDe(f), 'électron') + ' de valence') < 0) ko(nom + ' : la correction ne compte pas les électrons de valence');
      vus.valences[valenceDe(f)] = 1;
    }
    if (fam === 'A-depuis-formule') {
      var m6 = /Son noyau contient (\d+) neutrons?\./.exec(E);
      if (!m6) { ko(nom + ' : énoncé illisible'); continue; }
      attendre(Zf + +m6[1], 'A'); refuser(Zf, 'Z'); refuser(+m6[1], 'le nombre de neutrons');
      if (+m6[1] < Zf - 1 || +m6[1] > 1.5 * Zf) ko(nom + ' : nombre de neutrons invraisemblable');
    }
    if (fam === 'saturee') {
      var m7 = /sa sous-couche ([123][sp]) est saturée\./.exec(E), sc = m7 && f.filter(function (x) { return x[0] === m7[1]; })[0];
      if (!sc || nomZ !== Zf) { ko(nom + ' : sous-couche absente de la formule, ou nom qui ne va pas avec Z'); continue; }
      var pleine = sc[1] === MAXI[sc[0].charAt(1)];
      if ((q.correct === 0) !== pleine) ko(nom + ' : verdict faux');
      if (/^Vrai/.test(C[1]) !== pleine) ko(nom + ' : la correction annonce le mauvais verdict');
      vus.sat[sc[0].charAt(1) + pleine] = 1;
    }
  } else if (fam === 'echelle-atome') {
    var m8 = /de ([\d,]+) cm de diamètre\. Un atome est 100 000 fois/.exec(E);
    if (!m8 || !/en kilomètres/.test(E)) { ko(nom + ' : énoncé illisible'); continue; }
    if (!pres(q.reponse, nb(m8[1]) * 100000 / 100 / 1000, 1e-9)) ko(nom + ' : diamètre ' + q.reponse + ' km');
    refuser(nb(m8[1]) * 1000, 'le diamètre en mètres'); refuser(nb(m8[1]) * 100000, 'le diamètre en centimètres');
  } else if (fam === 'echelle-noyau') {
    var m9 = /de ([\d ]+) m de diamètre\. Un atome est 100 000 fois/.exec(E);
    if (!m9 || !/en millimètres/.test(E)) { ko(nom + ' : énoncé illisible'); continue; }
    if (!pres(q.reponse, nb(m9[1]) / 100000 * 1000, 1e-9)) ko(nom + ' : diamètre ' + q.reponse + ' mm');
    refuser(nb(m9[1]) / 100000, 'le diamètre en mètres');
  } else if (fam === 'A-depuis-masse') {
    var mA = lireSci(E);
    if (isNaN(mA) || !/m\(nucléon\) = 1,67 × 10⁻²⁷ kg/.test(E)) { ko(nom + ' : énoncé illisible'); continue; }
    if (Math.abs(mA / 1.67e-27 - q.reponse) > 0.06 || q.reponse !== Math.round(q.reponse)) ko(nom + ' : A = ' + q.reponse + ' pour un quotient de ' + (mA / 1.67e-27));
  } else if (fam === 'Z-depuis-charge') {
    var QZ = lireSci(E);
    if (isNaN(QZ) || !/e = 1,60 × 10⁻¹⁹ C/.test(E)) { ko(nom + ' : énoncé illisible'); continue; }
    if (Math.abs(QZ / 1.6e-19 - q.reponse) > 1e-6 || q.reponse !== Math.round(q.reponse)) ko(nom + ' : Z = ' + q.reponse + ' pour un quotient de ' + (QZ / 1.6e-19));
    if (C[1].indexOf('atome ' + NOMS[q.reponse - 1]) < 0) ko(nom + ' : la correction nomme mal l\'élément');
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
if (Object.keys(vus.elements).length !== 17 || Object.keys(vus.isoVf).length !== 3 || Object.keys(vus.sat).length !== 4 || Object.keys(vus.valences).length !== 8 || Object.keys(vus.formules).length !== 14)
  ko('variété insuffisante : ' + JSON.stringify(vus));

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('L\'atome : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
