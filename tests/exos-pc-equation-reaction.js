/*
 * Les exercices « Équilibrer une équation de réaction » (2nde, physique-chimie).
 *
 * Chaque équation affichée est RELUE terme à terme (coefficient, formule,
 * charge) et ses atomes recomptés avec un lecteur de formules écrit ici.
 *   - Réactif ou produit : l'espèce est cherchée de chaque côté de la flèche.
 *   - Compter dans « k X » ou d'un côté de l'équation : recompte.
 *   - L'équation est-elle équilibrée ? Le verdict est celui du recompte ;
 *     l'élément fautif cité par la correction l'est bien, avec ses nombres.
 *   - Coefficient manquant : la réponse mise à la place des pointillés
 *     équilibre l'équation (atomes et charge), avec des coefficients entiers
 *     premiers entre eux ; la famille « ions » contient bien des ions.
 *   - Combustion complète : le combustible est celui du nom, les produits
 *     sont CO2 et H2O, une seule proposition est équilibrée.
 *   - Conservation de la charge : les atomes sont conservés dans tous les
 *     cas, le verdict est celui de la charge recomptée.
 *   - Vrai/faux : chaque affirmation est dans la table du contrôle.
 * La correction donne la réponse ; dix fois la réponse est refusée.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/equation-reaction.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function atomes(f) {
  var at = {}, i = 0;
  function nombre() { var m = /^_(\d+)/.exec(f.slice(i)); if (!m) return 1; i += m[0].length; return +m[1]; }
  while (i < f.length) {
    if (f.charAt(i) === '(') {
      var fin = f.indexOf(')', i); if (fin < 0) return null;
      var dedans = atomes(f.slice(i + 1, fin)); i = fin + 1; if (!dedans) return null;
      var k = nombre(); Object.keys(dedans).forEach(function (e) { at[e] = (at[e] || 0) + dedans[e] * k; });
    } else {
      var m = /^[A-Z][a-z]?/.exec(f.slice(i)); if (!m) return null;
      i += m[0].length; var n = nombre(); at[m[0]] = (at[m[0]] || 0) + n;
    }
  }
  return at;
}
function terme(x) {
  var m = /^(?:(\d+|…) )?([A-Za-z_\d()]+?)(?:\^(\d?)([+−]))?$/.exec(x);
  if (!m || !atomes(m[2])) return null;
  return { c: m[1] === '…' ? NaN : m[1] ? +m[1] : 1, trou: m[1] === '…', ecrit: m[1] || '', nom: x.replace(/^(\d+|…) /, ''), f: m[2], q: m[4] ? (m[3] ? +m[3] : 1) * (m[4] === '+' ? 1 : -1) : 0, at: atomes(m[2]) };
}
function equation(t) {
  var cotes = String(t).split(' → '); if (cotes.length !== 2) return null;
  var out = cotes.map(function (c) { return c.split(' + ').map(terme); });
  if (out[0].concat(out[1]).some(function (x) { return !x || x.ecrit === '1'; })) return null;
  return { g: out[0], d: out[1], tous: out[0].concat(out[1]) };
}
function compte(cote, el) { return cote.reduce(function (t, x) { return t + x.c * (el === 'charge' ? x.q : (x.at[el] || 0)); }, 0); }
function elements(eq) { var L = []; eq.tous.forEach(function (x) { Object.keys(x.at).forEach(function (k) { if (L.indexOf(k) < 0) L.push(k); }); }); return L; }
function fautifs(eq) { return elements(eq).concat(['charge']).filter(function (el) { return compte(eq.g, el) !== compte(eq.d, el); }); }
function pgcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
function sg(n) { return n > 0 ? '+' + n : n < 0 ? '−' + (-n) : '0'; }
// l'équation mise en évidence dans l'énoncé (le paragraphe décalé)
function eqEnonce(q) { var m = /<p style="font-size:1\.1em[^>]*>([\s\S]*?)<\/p>/.exec(q.enonce); return m ? equation(txt(m[1])) : null; }

var NOM_EL = { 'de carbone': 'C', 'd\'hydrogène': 'H', 'd\'oxygène': 'O', 'd\'azote': 'N', 'de chlore': 'Cl' }, ELS = Object.keys(NOM_EL).join('|');
var COMBUSTIBLE = { 'du méthane': 'CH_4', 'de l\'éthane': 'C_2H_6', 'du propane': 'C_3H_8', 'du butane': 'C_4H_10', 'du pentane': 'C_5H_12', 'de l\'hexane': 'C_6H_14', 'de l\'éthanol': 'C_2H_6O', 'du méthanol': 'CH_4O', 'de l\'éthène': 'C_2H_4', 'du glucose': 'C_6H_12O_6' };
var VF = [
  [/un réactif est une espèce chimique consommée/, true], [/un produit est une espèce chimique consommée/, false], [/les produits s'écrivent à droite de la flèche/, true], [/ions spectateurs apparaissent dans l'équation/, false],
  [/coefficient stœchiométrique 1 ne s'écrit pas/, true], [/le 2 placé devant la formule est un coefficient/, true], [/il y a 2 atomes d'hydrogène en tout/, false],
  [/on peut modifier les indices des formules/, false], [/nombres entiers, les plus petits possible/, true], [/conservation des éléments et de la charge/, true], [/on peut écrire H_2 \+ O_2 → H_2O_2/, false],
  [/multiplier par 2 tous les coefficients/, true], [/le nombre d'atomes de chaque élément change/, false], [/forme du dioxyde de carbone et de l'eau/, true], [/autant de molécules à gauche qu'à droite/, false]
];
var PALIERS = { 'role-vf': [1], 'compter-atomes': [1], 'notion-vf': [1, 3], 'equilibree-vf': [2], 'compter-cote': [2], 'coef-manquant': [3], 'combustion': [4], 'coef-ions': [4], 'charge-vf': [4] };
var vfVus = {}, vus = { verdict: {}, eq: {}, comb: {}, coef: {}, cote: {}, fautif: {} };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 463 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille, CH = (q.choix || []).map(txt);
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(0, 130);
  var tout = E + '|' + C.join('|') + '|' + CH.join('|') + '|' + (q.indices || []).map(txt).join('|');
  if (/undefined|NaN|\bnull\b|\[object|Infinity/.test(tout + q.enonce)) ko(nom + ' : texte douteux');
  if (/\b1 (atomes|entités)\b|\b[2-9]\d* atome\b/.test(tout)) ko(nom + ' : accord en nombre');
  if (/[²³⁺⁻₀-₉]/.test(tout)) ko(nom + ' : exposant ou indice Unicode');
  if (!PALIERS[fam]) { ko(nom + ' : famille inconnue'); continue; }
  if (PALIERS[fam].indexOf(p) < 0) ko(nom + ' : famille au mauvais palier');
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  cpt[fam] = (cpt[fam] || 0) + 1;
  if (q.type === 'nombre') {
    if (!(q.reponse > 0) || q.reponse !== Math.round(q.reponse)) ko(nom + ' : la réponse doit être un entier positif');
    if (!MathsReponse.valide(q, String(q.reponse)).ok) ko(nom + ' : la réponse « ' + q.reponse + ' » est refusée');
    if (MathsReponse.valide(q, String(q.reponse * 10)).ok || MathsReponse.valide(q, String(q.reponse + 1)).ok) ko(nom + ' : une réponse fausse est acceptée');
    if (!new RegExp('(^|[^\\d])' + q.reponse + '([^\\d]|$)').test(C[fam === 'coef-ions' ? C.length - 2 : C.length - 1])) ko(nom + ' : la correction ne donne pas la réponse ' + q.reponse);
  }
  function verdict(vrai, ligne) {
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux');
    if (!/^(Vrai|Faux)/.test(C[ligne]) || /^Vrai/.test(C[ligne]) !== vrai) ko(nom + ' : la correction annonce le mauvais verdict — ' + C[ligne]);
    vus.verdict[fam + vrai] = 1;
  }
  var eq = null;
  if (fam !== 'compter-atomes' && fam !== 'notion-vf' && fam !== 'combustion') {
    eq = eqEnonce(q);
    if (!eq) { ko(nom + ' : équation illisible'); continue; }
    vus.eq[eq.tous.map(function (x) { return x.nom; }).join(' ')] = 1;
  }

  if (fam === 'role-vf') {
    var mr = /Vrai ou faux : (\S+) est un (réactif|produit)\.$/.exec(E);
    if (!mr) { ko(nom + ' : énoncé illisible'); continue; }
    var aG = eq.g.some(function (x) { return x.nom === mr[1]; }), aD = eq.d.some(function (x) { return x.nom === mr[1]; });
    if (aG === aD) { ko(nom + ' : l\'espèce est absente ou des deux côtés'); continue; }
    verdict((mr[2] === 'réactif') === aG, 1);
    if (C[1].indexOf('c\'est un ' + (aG ? 'réactif, consommé' : 'produit, formé')) < 0) ko(nom + ' : la correction ne dit pas le bon rôle');
    if (!fautifs(eq).every(function () { return false; })) ko(nom + ' : l\'équation de l\'énoncé n\'est pas équilibrée');
  } else if (fam === 'compter-atomes') {
    var ma = new RegExp('^On écrit (\\d) (\\S+)\\. Combien d\'atomes (' + ELS + ') cela représente-t-il \\?$').exec(E), t = ma && terme(ma[2]);
    if (!t || t.q) { ko(nom + ' : énoncé illisible'); continue; }
    var att = +ma[1] * (t.at[NOM_EL[ma[3]]] || 0);
    if (!att || q.reponse !== att) ko(nom + ' : ' + q.reponse + ' au lieu de ' + att);
    if (MathsReponse.valide(q, String(t.at[NOM_EL[ma[3]]])).ok && +ma[1] !== 1) ko(nom + ' : l\'indice seul est accepté');
    vus.coef['a' + (t.at[NOM_EL[ma[3]]] === 1)] = 1;
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table (' + hits.length + ')'); continue; }
    verdict(hits[0][1], 0); vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'equilibree-vf') {
    var F = fautifs(eq);
    if (eq.tous.some(function (x) { return x.q; })) ko(nom + ' : pas d\'ions attendus à ce palier');
    verdict(F.length === 0, 1);
    if (F.length) {
      var mf = /^Faux\. Élément ([A-Z][a-z]?) : (\d+) à gauche, (\d+) à droite : ce n'est pas égal\.$/.exec(C[1]);
      if (!mf || F.indexOf(mf[1]) < 0 || +mf[2] !== compte(eq.g, mf[1]) || +mf[3] !== compte(eq.d, mf[1])) ko(nom + ' : l\'élément fautif cité ne l\'est pas — ' + C[1]);
      vus.fautif[compte(eq.g, F[0]) > compte(eq.d, F[0])] = 1;
    } else elements(eq).forEach(function (el) { if (C[1].indexOf('Élément ' + el + ' : ' + compte(eq.g, el) + ' à gauche, ' + compte(eq.d, el) + ' à droite.') < 0) ko(nom + ' : la correction ne recompte pas ' + el); });
  } else if (fam === 'compter-cote') {
    var mc = new RegExp('Combien d\'atomes (' + ELS + ') compte-t-on du côté des (réactifs|produits) \\?$').exec(E);
    if (!mc) { ko(nom + ' : énoncé illisible'); continue; }
    var attc = compte(mc[2] === 'réactifs' ? eq.g : eq.d, NOM_EL[mc[1]]);
    if (!attc || q.reponse !== attc) ko(nom + ' : ' + q.reponse + ' au lieu de ' + attc);
    if (fautifs(eq).length) ko(nom + ' : l\'équation de l\'énoncé n\'est pas équilibrée');
    vus.cote[mc[2]] = 1;
  } else if (fam === 'coef-manquant' || fam === 'coef-ions') {
    var trous = eq.tous.filter(function (x) { return x.trou; });
    if (trous.length !== 1) { ko(nom + ' : un seul coefficient doit manquer'); continue; }
    trous[0].c = q.reponse;
    if (fautifs(eq).length) ko(nom + ' : avec ' + q.reponse + ', l\'équation n\'est pas équilibrée (' + fautifs(eq).join(', ') + ')');
    if (eq.tous.map(function (x) { return x.c; }).reduce(pgcd) !== 1) ko(nom + ' : les coefficients ne sont pas les plus petits possible');
    if (eq.tous.some(function (x) { return x.q; }) !== (fam === 'coef-ions')) ko(nom + ' : la famille ne va pas avec la présence d\'ions');
    if (fam === 'coef-ions' && C[C.length - 1] !== 'Vérification de la charge : ' + sg(compte(eq.g, 'charge')) + ' à gauche, ' + sg(compte(eq.d, 'charge')) + ' à droite.') ko(nom + ' : vérification de la charge — ' + C[C.length - 1]);
    if (!/réponds 1/.test(E)) ko(nom + ' : la consigne pour le coefficient 1 manque');
    vus.coef[fam + (q.reponse === 1)] = 1;
  } else if (fam === 'combustion') {
    var mb = new RegExp('combustion complète (' + Object.keys(COMBUSTIBLE).join('|') + '), de formule (\\S+) \\?$').exec(E);
    if (!mb || COMBUSTIBLE[mb[1]] !== mb[2]) { ko(nom + ' : nom et formule du combustible ne vont pas ensemble'); continue; }
    if (q.choix.length !== 4 || CH.some(function (c, i) { return CH.indexOf(c) !== i; })) { ko(nom + ' : 4 propositions distinctes attendues'); continue; }
    var justes = CH.filter(function (c) {
      var e2 = equation(c);
      if (!e2 || e2.tous.map(function (x) { return x.f; }).join(' ') !== mb[2] + ' O_2 CO_2 H_2O' || e2.g.length !== 2) { ko(nom + ' : proposition illisible ou d\'une autre réaction — ' + c); return false; }
      return fautifs(e2).length === 0;
    });
    if (justes.length !== 1 || justes[0] !== CH[q.correct]) ko(nom + ' : ' + CH[q.correct] + ' déclaré, équilibrées : ' + justes.join(' / '));
    else if (equation(justes[0]).tous.map(function (x) { return x.c; }).reduce(pgcd) !== 1) ko(nom + ' : les coefficients ne sont pas les plus petits possible');
    if (C[C.length - 1].indexOf(CH[q.correct]) < 0) ko(nom + ' : la correction ne donne pas l\'équation');
    vus.comb[mb[1]] = 1;
  } else if (fam === 'charge-vf') {
    if (!eq.tous.some(function (x) { return x.q; })) ko(nom + ' : une équation avec des ions était attendue');
    var Fa = fautifs(eq);
    if (Fa.some(function (el) { return el !== 'charge'; })) ko(nom + ' : les atomes doivent être conservés dans tous les cas (' + Fa.join(', ') + ')');
    verdict(Fa.length === 0, 1);
    if (C[1].indexOf('Charge : ' + sg(compte(eq.g, 'charge')) + ' à gauche, ' + sg(compte(eq.d, 'charge')) + ' à droite') < 0) ko(nom + ' : la correction ne recompte pas la charge — ' + C[1]);
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
['role-vf', 'notion-vf', 'equilibree-vf', 'charge-vf'].forEach(function (f) { [true, false].forEach(function (v) { if (!vus.verdict[f + v]) ko('verdict jamais vu : ' + f + ' ' + v); }); });
if (Object.keys(vus.comb).length !== Object.keys(COMBUSTIBLE).length) ko('combustibles vus : ' + Object.keys(vus.comb).length);
if (Object.keys(vus.eq).length < 25) ko('équations vues : ' + Object.keys(vus.eq).length);
['coef-manquanttrue', 'coef-manquantfalse', 'coef-ionstrue', 'coef-ionsfalse', 'atrue', 'afalse'].forEach(function (k) { if (!vus.coef[k]) ko('cas jamais vu : ' + k); });
if (!vus.cote['réactifs'] || !vus.cote['produits'] || !vus.fautif[true] || !vus.fautif[false]) ko('variété insuffisante (côtés comptés, excès à gauche ou à droite)');

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Équilibrer une équation de réaction : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
