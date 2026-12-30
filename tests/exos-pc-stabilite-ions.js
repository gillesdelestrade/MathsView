/*
 * Les exercices « Stabilité et ions monoatomiques » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec une
 * table écrite ici (symbole → Z, nom, charge de l'ion stable), alors que le
 * générateur calcule tout par le chemin le plus court vers 2, 10 ou 18
 * électrons.
 *   - Toute formule électronique écrite est relue (ordre et saturation des
 *     sous-couches) ; quand l'énoncé nomme l'atome, Z, nom, symbole et formule
 *     doivent aller ensemble.
 *   - Couche saturée : vraie pour He, Ne, Ar seulement ; électrons de
 *     valence recomptés sur la formule.
 *   - Gaz noble le plus proche, électrons à perdre ou à gagner : refaits ;
 *     les quatre propositions (perdre k, gagner m, et les deux inverses)
 *     sont exigées, une seule est juste.
 *   - Formule de l'ion : la charge de la table, une seule proposition la
 *     porte, le signe opposé est proposé. Formule électronique de l'ion :
 *     Z − q électrons, celle d'un gaz noble. Nombre d'électrons : Z et la
 *     charge de l'ion sont refusés.
 *   - Charge selon la colonne (1, 2, 13 → +, 15, 16, 17 → −), y compris pour
 *     K, Ca, Br, I, Se, Rb ; ions de même formule électronique qu'un gaz
 *     noble : Z − q recompté pour chaque proposition, un seul convient.
 * Dix fois la réponse est refusée, la correction donne la réponse.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/stabilite-ions.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<sup>/g, '^').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }

// symbole → [Z, nom, charge de l'ion stable (0 : aucun ion à prévoir ici)]
var T = { H: [1, 'hydrogène', 0], He: [2, 'hélium', 0], Li: [3, 'lithium', 1], Be: [4, 'béryllium', 2], B: [5, 'bore', 0], C: [6, 'carbone', 0], N: [7, 'azote', -3], O: [8, 'oxygène', -2], F: [9, 'fluor', -1], Ne: [10, 'néon', 0],
          Na: [11, 'sodium', 1], Mg: [12, 'magnésium', 2], Al: [13, 'aluminium', 3], Si: [14, 'silicium', 0], P: [15, 'phosphore', -3], S: [16, 'soufre', -2], Cl: [17, 'chlore', -1], Ar: [18, 'argon', 0] };
var PAR_Z = {}, PAR_NOM = {}; Object.keys(T).forEach(function (k) { PAR_Z[T[k][0]] = k; PAR_NOM[T[k][1]] = k; });
var NOBLE = { 2: 'l\'hélium He', 10: 'le néon Ne', 18: 'l\'argon Ar' };
var Q_COL = { 1: 1, 2: 2, 13: 3, 15: -3, 16: -2, 17: -1 }, LOIN = { K: ['potassium', 1], Ca: ['calcium', 2], Br: ['brome', 17], I: ['iode', 17], Se: ['sélénium', 16], Rb: ['rubidium', 1] };
function config(n) { var r = n, o = []; [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]].forEach(function (c) { var k = Math.min(r, c[1]); r -= k; if (k) o.push(c[0] + '^' + k); }); return o.join(' '); }
function lire(f) {
  var ordre = ['1s', '2s', '2p', '3s', '3p'], max = { s: 2, p: 6 }, mots = f.split(' '), Z = 0, n = 0, val = {};
  for (var i = 0; i < mots.length; i++) {
    var m = /^(\d[sp])\^(\d)$/.exec(mots[i]);
    if (!m || m[1] !== ordre[i] || +m[2] < 1 || +m[2] > max[m[1].charAt(1)]) return null;
    if (i < mots.length - 1 && +m[2] !== max[m[1].charAt(1)]) return null;
    Z += +m[2]; n = +m[1].charAt(0); val[n] = (val[n] || 0) + +m[2];
  }
  return { Z: Z, n: n, valence: val[n] };
}
var RE_F = /1s\^\d(?: \d[sp]\^\d)*/g;
function ion(t) { var m = /^([A-Z][a-z]?)\^(\d?)([+−])$/.exec(t); return m ? { sym: m[1], q: (m[2] ? +m[2] : 1) * (m[3] === '+' ? 1 : -1) } : null; }
// « Le fluor F (Z = 9) a pour formule électronique … » → symbole, tout vérifié
function atomeNomme(E, nom) {
  var m = /^(?:Le |L')([a-zéèê]+) ([A-Z][a-z]?) \(Z = (\d+)\) a pour formule électronique (1s\^\d(?: \d[sp]\^\d)*)\./.exec(E);
  if (!m || !T[m[2]] || T[m[2]][1] !== m[1] || T[m[2]][0] !== +m[3] || m[4] !== config(+m[3])) { ko(nom + ' : nom, symbole, Z et formule ne vont pas ensemble'); return null; }
  return m[2];
}
var VF = [
  [/gaz nobles sont des éléments très réactifs/, false], [/couche de valence d'un gaz noble est saturée/, true], [/hélium a une configuration en duet/, true], [/néon a une configuration en octet/, true],
  [/un octet, ce sont 8 électrons/, true], [/un duet, ce sont 2 électrons/, true], [/argon a 18 électrons sur sa couche de valence/, false], [/tendent à acquérir la configuration électronique du gaz noble le plus proche/, true],
  [/change son nombre de protons/, false], [/Na\^\+ et l'atome de néon ont la même formule électronique/, true], [/Na\^\+ et l'atome de néon appartiennent au même élément/, false],
  [/même colonne forment des ions monoatomiques de même charge/, true], [/gaz nobles forment facilement des ions/, false], [/se lier à d'autres atomes et former une molécule/, true],
  [/halogènes forment des ions qui portent une charge négative/, true], [/colonne 2 forme un ion de charge 2−/, false], [/Cl\^− a 8 électrons sur sa couche de valence/, true], [/Li\^\+ a une configuration en duet/, true]
];
var PALIERS = { 'sature-vf': [1], valence: [1], 'notion-vf': [1, 4], 'noble-proche': [2], echange: [2], 'ion-formule': [3], 'config-ion': [3], 'electrons-ion': [3], 'charge-colonne': [4], 'ion-colonne': [4], 'meme-config': [4] };
var vfVus = {}, vus = { atomes: {}, verdicts: {}, colonnes: {}, loin: {}, nobles: {} };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 449 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille, CH = (q.choix || []).map(txt);
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(0, 120);
  var tout = E + '|' + C.join('|') + '|' + CH.join('|') + '|' + (q.indices || []).map(txt).join('|');
  if (/undefined|NaN|\bnull\b|\[object|Infinity/.test(tout)) ko(nom + ' : texte douteux');
  if (/\b1 électrons\b/.test(tout)) ko(nom + ' : pluriel après 1');
  if (/(^| )(de|le|Le|que|du) (?:[aeiouyéèAEIOUYÉ]|h[yé])[a-zé]/.test(tout)) ko(nom + ' : élision oubliée — ' + /(?:^| )(?:de|le|Le|que|du) (?:[aeiouyéèAEIOUYÉ]|h[yé])[a-zé]+/.exec(tout)[0]);
  if (!PALIERS[fam]) { ko(nom + ' : famille inconnue'); continue; }
  if (PALIERS[fam].indexOf(p) < 0) ko(nom + ' : famille au mauvais palier');
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  cpt[fam] = (cpt[fam] || 0) + 1;
  (tout.match(RE_F) || []).forEach(function (f) { var L = lire(f); if (!L || L.Z > 18) ko(nom + ' : formule électronique mal formée — ' + f); });
  if (q.type === 'nombre') {
    if (q.unite !== undefined) ko(nom + ' : unité inattendue');
    if (!(q.reponse > 0) || q.reponse !== Math.round(q.reponse)) ko(nom + ' : la réponse doit être un entier positif');
    if (!MathsReponse.valide(q, String(q.reponse)).ok) ko(nom + ' : la réponse « ' + q.reponse + ' » est refusée');
    if (MathsReponse.valide(q, String(q.reponse * 10)).ok) ko(nom + ' : dix fois la réponse est acceptée');
    if (!new RegExp('(^|[^\\d^])' + q.reponse + ' électron').test(C[C.length - 1])) ko(nom + ' : la correction ne donne pas la réponse ' + q.reponse);
  }
  if (q.type === 'qcm' && (q.choix.length !== 4 || q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < q.choix.length))) { ko(nom + ' : 4 propositions distinctes et une bonne réponse attendues'); continue; }
  var bon = q.type === 'qcm' ? CH[q.correct] : null;
  if (q.type === 'qcm' && C.join(' ').indexOf(bon) < 0) ko(nom + ' : la correction ne reprend pas la bonne proposition');
  function attendre(v, quoi) { if (q.reponse !== v) ko(nom + ' : ' + quoi + ' = ' + q.reponse + ' au lieu de ' + v); }
  function refuser(v, quoi) { if (v !== q.reponse && v > 0 && MathsReponse.valide(q, String(v)).ok) ko(nom + ' : ' + quoi + ' est accepté'); }
  function verdict(vrai, ligne) {
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[ligne]) !== vrai || !/^(Vrai|Faux)/.test(C[ligne])) ko(nom + ' : la correction annonce le mauvais verdict');
    vus.verdicts[fam + vrai] = 1;
  }
  function seule(juste, quoi) { var j = CH.filter(juste); if (j.length !== 1 || j[0] !== bon) ko(nom + ' : ' + quoi + ' — propositions justes : ' + j.join(' / ') + ', déclarée : ' + bon); }
  // le chemin, refait ici à partir de Z
  function chemin(Z) { var av = [2, 10].filter(function (z) { return z < Z; }).pop(), ap = [2, 10, 18].filter(function (z) { return z > Z; })[0]; return { av: av, ap: ap, perdre: Z - av, gagner: ap - Z }; }
  // les quatre propositions « X^q » : le bon ion, son opposé, une seule juste
  function ionsProposes(sym, qAtt) {
    var I = CH.map(ion);
    if (I.some(function (i) { return !i || i.sym !== sym; })) { ko(nom + ' : proposition illisible'); return; }
    seule(function (c) { return ion(c).q === qAtt; }, 'ion');
    if (!I.some(function (i) { return i.q === -qAtt; })) ko(nom + ' : il manque le leurre de signe opposé');
  }

  if (fam === 'sature-vf') {
    var f1 = (E.match(RE_F) || []).map(lire)[0]; if (!f1) { ko(nom + ' : formule attendue'); continue; }
    verdict([2, 10, 18].indexOf(f1.Z) >= 0, 1);
    if (C[0].indexOf('avec ' + s(f1.valence, 'électron')) < 0) ko(nom + ' : la correction ne compte pas les électrons de valence');
    if ((f1.valence === (f1.n === 1 ? 2 : 8)) !== ([2, 10, 18].indexOf(f1.Z) >= 0)) ko(nom + ' : la table des gaz nobles ne va pas avec le compte');
  } else if (fam === 'valence') {
    var sv = atomeNomme(E, nom); if (!sv) continue;
    var Lv = lire(config(T[sv][0]));
    attendre(Lv.valence, 'électrons de valence'); refuser(T[sv][0], 'Z'); refuser(Lv.n, 'le numéro de la couche');
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table (' + hits.length + ')'); continue; }
    verdict(hits[0][1], 0); vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'noble-proche' || fam === 'echange' || fam === 'ion-formule' || fam === 'electrons-ion') {
    var sa = atomeNomme(E, nom); if (!sa) continue;
    var Z = T[sa][0], qa = T[sa][2], k = chemin(Z);
    if (!qa) { ko(nom + ' : cet atome ne forme pas d\'ion à prévoir'); continue; }
    if ((qa > 0 ? k.perdre : k.gagner) !== Math.abs(qa) || (qa > 0) !== (k.perdre < k.gagner) || k.perdre === k.gagner) ko(nom + ' : la table du contrôle ne suit pas le chemin le plus court');
    var vers = qa > 0 ? k.av : k.ap;
    if (C[0].indexOf('Perdre ' + s(k.perdre, 'électron') + ' ou en gagner ' + k.gagner) < 0 || C[0].indexOf(NOBLE[k.av]) < 0 || C[0].indexOf(NOBLE[k.ap]) < 0) ko(nom + ' : la correction ne compare pas les deux chemins');
    if (fam === 'noble-proche') {
      if (bon !== NOBLE[vers]) ko(nom + ' : « ' + bon + ' » au lieu de « ' + NOBLE[vers] + ' »');
      if ([NOBLE[2], NOBLE[10], NOBLE[18]].some(function (c) { return CH.indexOf(c) < 0; })) ko(nom + ' : hélium, néon et argon doivent être proposés');
      vus.nobles[vers] = 1;
    } else if (fam === 'echange') {
      var att = (qa > 0 ? 'perdre ' : 'gagner ') + s(Math.abs(qa), 'électron');
      if (bon !== att) ko(nom + ' : « ' + bon + ' » au lieu de « ' + att + ' »');
      ['perdre ' + s(k.perdre, 'électron'), 'gagner ' + s(k.gagner, 'électron'), 'gagner ' + s(k.perdre, 'électron'), 'perdre ' + s(k.gagner, 'électron')].forEach(function (c) { if (CH.indexOf(c) < 0) ko(nom + ' : il manque « ' + c + ' »'); });
    } else if (fam === 'ion-formule') ionsProposes(sa, qa);
    else { attendre(Z - qa, 'électrons de l\'ion'); if (Z - qa !== vers) ko(nom + ' : l\'ion n\'a pas autant d\'électrons que le gaz noble'); refuser(Z, 'le nombre d\'électrons de l\'atome'); refuser(Math.abs(qa), 'la charge'); refuser(Z + qa, 'Z + q'); }
    vus.atomes[fam + sa] = 1;
  } else if (fam === 'config-ion') {
    var mc = /^L'atome d(?:e |')([a-zéèê]+) \(Z = (\d+)\) forme l'ion (\S+)\./.exec(E), sc = mc && PAR_NOM[mc[1]], ic = mc && ion(mc[3]);
    if (!sc || T[sc][0] !== +mc[2] || !ic || ic.sym !== sc || ic.q !== T[sc][2] || !ic.q) { ko(nom + ' : nom, Z et ion ne vont pas ensemble'); continue; }
    var nEl = +mc[2] - ic.q;
    seule(function (c) { var l = lire(c); if (!l) ko(nom + ' : proposition illisible — ' + c); return l && l.Z === nEl; }, 'formule de l\'ion');
    if ([2, 10, 18].indexOf(nEl) < 0) ko(nom + ' : l\'ion n\'a pas la formule d\'un gaz noble');
    if (CH.indexOf(config(+mc[2])) < 0) ko(nom + ' : il manque le leurre « formule de l\'atome »');
    if (C[0].indexOf('= ' + nEl + ' électrons') < 0) ko(nom + ' : la correction ne compte pas les électrons de l\'ion');
    vus.atomes[fam + sc] = 1;
  } else if (fam === 'charge-colonne' || fam === 'ion-colonne') {
    var mcol = /dans la colonne (\d+) de la classification/.exec(E), col = mcol && +mcol[1], qc = Q_COL[col];
    if (!qc) { ko(nom + ' : colonne sans ion'); continue; }
    if (fam === 'charge-colonne') {
      var bonQ = Math.abs(qc) + (qc > 0 ? '+' : '−');
      if (bon !== bonQ) ko(nom + ' : charge ' + bon + ' au lieu de ' + bonQ);
      if (CH.indexOf(Math.abs(qc) + (qc > 0 ? '−' : '+')) < 0 || CH.some(function (c) { return !/^\d[+−]$/.test(c); })) ko(nom + ' : propositions illisibles, ou signe opposé absent');
      vus.colonnes[col] = 1;
    } else {
      var ml = /^(?:Le |L')([a-zéèê]+) ([A-Z][a-z]?) se trouve/.exec(E);
      if (!ml || !LOIN[ml[2]] || LOIN[ml[2]][0] !== ml[1] || LOIN[ml[2]][1] !== col) { ko(nom + ' : élément inconnu, ou mauvaise colonne'); continue; }
      ionsProposes(ml[2], qc); vus.loin[ml[2]] = 1;
    }
    if (C.join(' ').indexOf('Colonne ' + col + ' : ' + s(col % 10, 'électron') + ' de valence') < 0) ko(nom + ' : la correction ne part pas des électrons de valence');
  } else if (fam === 'meme-config') {
    var mm = /même formule électronique que (l'hélium He|le néon Ne|l'argon Ar) \((1s\^\d(?: \d[sp]\^\d)*)\)/.exec(E), cible = mm && lire(mm[2]);
    if (!cible || NOBLE[cible.Z] !== mm[1]) { ko(nom + ' : gaz noble et formule ne vont pas ensemble'); continue; }
    var P = CH.map(function (c) { var x = /^(\S+) \(Z = (\d+)\)$/.exec(c), i = x && ion(x[1]); if (!i || !T[i.sym] || T[i.sym][0] !== +x[2] || T[i.sym][2] !== i.q) { ko(nom + ' : proposition illisible, ou ion qui n\'est pas l\'ion stable — ' + c); return null; } return { c: c, n: +x[2] - i.q }; });
    if (P.some(function (x) { return !x; })) continue;
    var ok = P.filter(function (x) { return x.n === cible.Z; });
    if (ok.length !== 1 || ok[0].c !== bon) ko(nom + ' : un seul ion doit avoir ' + cible.Z + ' électrons');
    vus.nobles['m' + cible.Z] = 1;
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
var ION_ATT = Object.keys(T).filter(function (k) { return T[k][2]; });
['noble-proche', 'echange', 'ion-formule', 'electrons-ion', 'config-ion'].forEach(function (f) { ION_ATT.forEach(function (k) { if (!vus.atomes[f + k]) ko(f + ' : atome jamais interrogé — ' + k); }); });
if (Object.keys(vus.colonnes).length !== 6 || Object.keys(vus.loin).length !== 6 || Object.keys(vus.nobles).length !== 6) ko('variété insuffisante : ' + JSON.stringify(vus));
['sature-vftrue', 'sature-vffalse'].forEach(function (k) { if (!vus.verdicts[k]) ko('verdict jamais vu : ' + k); });

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Stabilité et ions monoatomiques : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
