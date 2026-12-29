/*
 * Les exercices « La classification périodique » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec un
 * tableau écrit ici (symbole → Z, période, colonne, nom), indépendant du
 * générateur, qui déduit les places des formules électroniques.
 *   - Le tableau dessiné dans l'énoncé est relu case par case : 18 éléments,
 *     chacun dans sa période et sa colonne, une seule case jaune, la bonne.
 *   - Lire une période, une colonne ; même colonne : une seule proposition
 *     partage la colonne, et un leurre partage la période.
 *   - Toute formule électronique écrite est relue (sous-couches dans l'ordre,
 *     saturées avant la suivante) : Z = somme des électrons, période = plus
 *     grand n, colonne refaite ; la période, la colonne, le nombre
 *     d'électrons de valence et Z attendus en découlent ; la période donnée
 *     pour la colonne, ou les électrons de valence pour la colonne, sont
 *     refusés.
 *   - Place d'un élément, formule d'une case : une seule proposition juste.
 *   - Bloc s ou p : dernière sous-couche, ou numéro de colonne.
 *   - Familles : colonne 1 sans l'hydrogène, 17, 18 ; même famille : une
 *     seule proposition dans la même colonne ; ion d'un alcalin +, d'un
 *     halogène −, une seule charge.
 * Dix fois la réponse est refusée, la correction donne la réponse.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/classification.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
// le texte, exposants notés ^ ; le tableau dessiné est retiré (il est relu à part)
function txt(h) { return String(h).replace(/<table[\s\S]*?<\/table>/g, ' ').replace(/<sup>/g, '^').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function dit(v) { return String(v); }
function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }

// symbole → [Z, période, colonne, nom]
var T = { H: [1, 1, 1, 'hydrogène'], He: [2, 1, 18, 'hélium'], Li: [3, 2, 1, 'lithium'], Be: [4, 2, 2, 'béryllium'], B: [5, 2, 13, 'bore'], C: [6, 2, 14, 'carbone'], N: [7, 2, 15, 'azote'], O: [8, 2, 16, 'oxygène'],
          F: [9, 2, 17, 'fluor'], Ne: [10, 2, 18, 'néon'], Na: [11, 3, 1, 'sodium'], Mg: [12, 3, 2, 'magnésium'], Al: [13, 3, 13, 'aluminium'], Si: [14, 3, 14, 'silicium'], P: [15, 3, 15, 'phosphore'],
          S: [16, 3, 16, 'soufre'], Cl: [17, 3, 17, 'chlore'], Ar: [18, 3, 18, 'argon'] };
var SYMS = Object.keys(T), PAR_NOM = {}, PAR_Z = {};
SYMS.forEach(function (k) { PAR_NOM[T[k][3]] = k; PAR_Z[T[k][0]] = k; });
var HORS = { K: ['potassium', '+'], Br: ['brome', '−'], I: ['iode', '−'] };
// une formule électronique relue : null si elle est mal formée
function lire(f) {
  var ordre = ['1s', '2s', '2p', '3s', '3p'], max = { s: 2, p: 6 }, mots = f.split(' '), Z = 0, n = 0, val = {}, der = '';
  for (var i = 0; i < mots.length; i++) {
    var m = /^(\d[sp])\^(\d)$/.exec(mots[i]);
    if (!m || m[1] !== ordre[i] || +m[2] < 1 || +m[2] > max[m[1].charAt(1)]) return null;
    if (i < mots.length - 1 && +m[2] !== max[m[1].charAt(1)]) return null;                 // une sous-couche se sature avant la suivante
    Z += +m[2]; n = +m[1].charAt(0); val[n] = (val[n] || 0) + +m[2]; der = m[1].charAt(1);
  }
  return { Z: Z, periode: n, valence: val[n], bloc: der, colonne: Z === 2 ? 18 : der === 's' ? val[n] : 10 + val[n] };
}
var RE_F = /1s\^\d(?: \d[sp]\^\d)*/g;
function nomme(E, quoi) {                              // « le carbone C », « L'argon Ar » → symbole, vérifié contre son nom
  var m = /(?:[Ll]e |[Ll]')([a-zéèê]+) ([A-Z][a-z]?)\b/.exec(E);
  if (!m || !T[m[2]] || T[m[2]][3] !== m[1]) { ko(quoi + ' : élément illisible, ou nom qui ne va pas avec le symbole'); return null; }
  return m[2];
}
// le tableau dessiné : { cases: { sym: [période, colonne] }, jaunes: [sym] }
function tableauLu(h, nom) {
  var t = /<table[\s\S]*?<\/table>/.exec(h); if (!t) { ko(nom + ' : le tableau n\'est pas dessiné'); return null; }
  var lignes = t[0].split('<tr>').slice(1), cols = (lignes[0].match(/<th[^>]*>(\d*)<\/th>/g) || []).map(function (x) { return +x.replace(/<[^>]+>/g, ''); }).slice(1);
  var out = { cases: {}, jaunes: [] };
  if (cols.join() !== '1,2,13,14,15,16,17,18') ko(nom + ' : en-têtes de colonnes ' + cols.join());
  lignes.slice(1).forEach(function (l) {
    var per = +/<th[^>]*>(\d)<\/th>/.exec(l)[1], tds = l.match(/<td[^>]*>[^<]*<\/td>/g) || [];
    if (tds.length !== 8) ko(nom + ' : une ligne du tableau n\'a pas 8 cases');
    tds.forEach(function (td, i) {
      var sym = td.replace(/<[^>]+>/g, ''); if (!sym) return;
      out.cases[sym] = [per, cols[i]];
      if (!/background:#ffffff/.test(td)) out.jaunes.push(sym);
    });
  });
  if (Object.keys(out.cases).length !== 18) ko(nom + ' : ' + Object.keys(out.cases).length + ' éléments dans le tableau');
  SYMS.forEach(function (k) { var c = out.cases[k]; if (!c || c[0] !== T[k][1] || c[1] !== T[k][2]) ko(nom + ' : ' + k + ' est mal placé dans le tableau dessiné'); });
  return out;
}
var VF = [
  [/rangés par numéro atomique croissant/, true], [/une ligne de la classification périodique s'appelle une période/, true], [/une ligne de la classification périodique s'appelle une famille/, false],
  [/compte 18 colonnes/, true], [/compte 18 périodes/, false], [/première période ne contient que deux éléments/, true], [/deuxième période contient huit éléments/, true],
  [/même colonne ont le même numéro atomique/, false],
  [/même famille chimique ont des propriétés chimiques très semblables/, true], [/hydrogène fait partie de la famille des alcalins/, false], [/gaz nobles ont une couche de valence saturée/, true],
  [/halogènes se trouvent dans la dernière colonne/, false], [/alcalins donnent facilement des anions/, false], [/halogènes ont 7 électrons de valence/, true], [/alcalins ont un seul électron de valence/, true],
  [/hélium a 8 électrons de valence/, false], [/bloc p regroupe les colonnes 13 à 18/, true], [/même période ont la même couche de valence/, true]
];
var PALIERS = { 'lire-periode': [1], 'lire-colonne': [1], 'meme-colonne': [1], 'notion-vf': [1, 4], 'periode-formule': [2], 'colonne-formule': [2], 'valence-colonne': [2], 'place-Z': [2],
                'Z-place': [3], 'formule-place': [3], 'bloc-vf': [3], famille: [4], 'meme-famille': [4], 'ion-famille': [4] };
var vfVus = {}, vus = { elements: {}, verdicts: {}, familles: {}, ions: {}, blocs: {}, colonnes: {} };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 443 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille, CH = (q.choix || []).map(txt);
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(-110);
  var tout = E + '|' + C.join('|') + '|' + CH.join('|') + '|' + (q.indices || []).map(txt).join('|');
  if (/undefined|NaN|\bnull\b|\[object|Infinity/.test(tout)) ko(nom + ' : texte douteux');
  if (/\b1 (électrons|éléments)\b/.test(tout)) ko(nom + ' : pluriel après 1');
  if (/(^| )(de|le|Le|que|du) (?:[aeiouyéèAEIOUYÉ]|h[yé])[a-zé]/.test(tout)) ko(nom + ' : élision oubliée — ' + /(?:^| )(?:de|le|Le|que|du) (?:[aeiouyéèAEIOUYÉ]|h[yé])[a-zé]+/.exec(tout)[0]);
  if (!PALIERS[fam]) { ko(nom + ' : famille inconnue'); continue; }
  if (PALIERS[fam].indexOf(p) < 0) ko(nom + ' : famille au mauvais palier');
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  cpt[fam] = (cpt[fam] || 0) + 1;
  // toute formule électronique écrite est bien formée, et ne dépasse pas l'argon
  (tout.match(RE_F) || []).forEach(function (f) { var L = lire(f); if (!L || L.Z > 18) ko(nom + ' : formule électronique mal formée — ' + f); });
  if (q.type === 'nombre') {
    if (q.unite !== undefined) ko(nom + ' : unité inattendue');
    if (!(q.reponse > 0) || q.reponse !== Math.round(q.reponse)) ko(nom + ' : la réponse doit être un entier positif');
    if (!MathsReponse.valide(q, dit(q.reponse)).ok) ko(nom + ' : la réponse « ' + q.reponse + ' » est refusée');
    if (MathsReponse.valide(q, dit(q.reponse * 10)).ok) ko(nom + ' : dix fois la réponse est acceptée');
    if (!new RegExp('(^|[^\\d^])' + q.reponse + '([^\\d]|$)').test(C[C.length - 1])) ko(nom + ' : la correction ne donne pas la réponse ' + q.reponse);
  }
  if (q.type === 'qcm' && (q.choix.length !== 4 || q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < q.choix.length))) { ko(nom + ' : 4 propositions distinctes et une bonne réponse attendues'); continue; }
  var bon = q.type === 'qcm' ? CH[q.correct] : null;
  if (q.type === 'qcm' && C.join(' ').indexOf(bon) < 0) ko(nom + ' : la correction ne reprend pas la bonne proposition');
  function attendre(v, quoi) { if (q.reponse !== v) ko(nom + ' : ' + quoi + ' = ' + q.reponse + ' au lieu de ' + v); }
  function refuser(v, quoi) { if (v !== q.reponse && v > 0 && MathsReponse.valide(q, dit(v)).ok) ko(nom + ' : ' + quoi + ' est accepté'); }
  function verdict(vrai, ligne) {
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[ligne]) !== vrai || !/^(Vrai|Faux)/.test(C[ligne])) ko(nom + ' : la correction annonce le mauvais verdict');
    vus.verdicts[fam + vrai] = 1;
  }
  function seule(juste, quoi) { var j = CH.filter(juste); if (j.length !== 1 || j[0] !== bon) ko(nom + ' : ' + quoi + ' — propositions justes : ' + j.join(' / ') + ', déclarée : ' + bon); }
  var fE = (E.match(RE_F) || []).map(lire), L = fE[0];

  if (fam === 'lire-periode' || fam === 'lire-colonne') {
    var tb = tableauLu(q.enonce, nom), sym = nomme(E, nom); if (!tb || !sym) continue;
    if (tb.jaunes.length !== 1 || tb.jaunes[0] !== sym) ko(nom + ' : la case jaune est ' + tb.jaunes.join(' ') + ' au lieu de ' + sym);
    if (!new RegExp('Dans quelle ' + (fam === 'lire-periode' ? 'période' : 'colonne') + ' se trouve').test(E)) ko(nom + ' : la question ne va pas avec la famille');
    attendre(T[sym][fam === 'lire-periode' ? 1 : 2], fam); refuser(T[sym][fam === 'lire-periode' ? 2 : 1], 'l\'autre coordonnée'); refuser(T[sym][0], 'le numéro atomique');
    vus.elements[sym] = 1;
  } else if (fam === 'meme-colonne') {
    var tb2 = tableauLu(q.enonce, nom), sym2 = nomme(E, nom); if (!tb2 || !sym2) continue;
    if (tb2.jaunes.length) ko(nom + ' : aucune case ne doit être surlignée');
    if (CH.some(function (c) { return !T[c] || c === sym2; })) ko(nom + ' : proposition inconnue, ou l\'élément lui-même');
    seule(function (c) { return T[c] && T[c][2] === T[sym2][2]; }, 'même colonne');
    if (!CH.some(function (c) { return T[c] && T[c][1] === T[sym2][1]; })) ko(nom + ' : il manque le leurre de la même période');
    if (C[0].indexOf('colonne ' + T[sym2][2] + '.') < 0) ko(nom + ' : la correction ne donne pas la colonne');
    vus.colonnes[T[sym2][2]] = 1;
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table (' + hits.length + ')'); continue; }
    verdict(hits[0][1], 0); vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'periode-formule' || fam === 'colonne-formule') {
    if (fE.length !== 1 || !L) { ko(nom + ' : une formule électronique attendue'); continue; }
    var sy = PAR_Z[L.Z];
    if (T[sy][1] !== L.periode || T[sy][2] !== L.colonne) ko(nom + ' : la formule ne mène pas à la case du tableau');
    if (fam === 'periode-formule') { attendre(T[sy][1], 'période'); refuser(L.valence, 'le nombre d\'électrons de valence'); refuser(L.Z, 'Z'); }
    else { attendre(T[sy][2], 'colonne'); refuser(L.valence, 'le nombre d\'électrons de valence'); refuser(L.periode, 'la période'); refuser(L.Z, 'Z');
           if (C.join(' ').indexOf(L.Z === 2 ? 'saturée' : s(L.valence, 'électron') + ' de valence') < 0) ko(nom + ' : la correction ne compte pas les électrons de valence'); }
    vus.elements['f' + sy] = 1;
  } else if (fam === 'valence-colonne') {
    var mv = /dans la (\d)\^e période et dans la colonne (\d+) /.exec(E);
    if (!mv || !SYMS.some(function (k) { return T[k][1] === +mv[1] && T[k][2] === +mv[2]; })) { ko(nom + ' : case illisible ou vide'); continue; }
    var el = SYMS.filter(function (k) { return T[k][1] === +mv[1] && T[k][2] === +mv[2]; })[0], Lv = lire(Array(1).join() + configDe(T[el][0]));
    attendre(Lv.valence, 'électrons de valence'); refuser(+mv[2], 'le numéro de la colonne'); refuser(+mv[1], 'la période');
  } else if (fam === 'place-Z') {
    var mz = /Le numéro atomique (?:du |de l')([a-zéèê]+) est Z = (\d+)\./.exec(E), sz = mz && PAR_NOM[mz[1]];
    if (!sz || T[sz][0] !== +mz[2]) { ko(nom + ' : Z ne va pas avec le nom'); continue; }
    seule(function (c) { var m = /^(\d)\^r?e période, colonne (\d+)$/.exec(c); if (!m) ko(nom + ' : proposition illisible — ' + c); return m && +m[1] === T[sz][1] && +m[2] === T[sz][2]; }, 'place');
    if (C[0].indexOf(configDe(+mz[2])) < 0) ko(nom + ' : la correction n\'écrit pas la formule électronique');
    vus.elements['z' + sz] = 1;
  } else if (fam === 'Z-place' || fam === 'formule-place') {
    var mp = /dans la (\d)\^e période et la colonne (\d+) /.exec(E), sp = mp && SYMS.filter(function (k) { return T[k][1] === +mp[1] && T[k][2] === +mp[2]; })[0];
    if (!sp) { ko(nom + ' : case illisible ou vide'); continue; }
    if (fam === 'Z-place') {
      attendre(T[sp][0], 'Z'); refuser(+mp[2], 'le numéro de la colonne'); refuser(+mp[2] % 10, 'le nombre d\'électrons de valence');
      if (C.join(' ').indexOf(configDe(T[sp][0])) < 0 || C[C.length - 1].indexOf(T[sp][3]) < 0) ko(nom + ' : la correction ne donne pas la formule ou le nom');
      var somme = /Z = ([\d +]+) = /.exec(C[C.length - 1]);
      if (!somme || somme[1].split(' + ').reduce(function (u, v) { return u + +v; }, 0) !== T[sp][0]) ko(nom + ' : la somme des électrons est fausse');
    } else {
      seule(function (c) { var l = lire(c); if (!l) ko(nom + ' : proposition illisible — ' + c); return l && l.periode === +mp[1] && l.colonne === +mp[2]; }, 'formule');
      if (lire(bon) && lire(bon).Z !== T[sp][0]) ko(nom + ' : la formule ne donne pas Z = ' + T[sp][0]);
    }
    vus.elements['p' + sp] = 1;
  } else if (fam === 'bloc-vf') {
    var mb = /appartient au bloc ([sp])\./.exec(E), mc = /dans la colonne (\d+) /.exec(E), vraiBloc;
    if (!mb || (!mc && !L) || (mc && L)) { ko(nom + ' : énoncé illisible'); continue; }
    vraiBloc = mc ? (+mc[1] <= 2 ? 's' : 'p') : L.bloc;
    if (mc && [1, 2, 13, 14, 15, 16, 17, 18].indexOf(+mc[1]) < 0) ko(nom + ' : colonne hors programme');
    verdict(vraiBloc === mb[1], 1);
    if (C[1].indexOf('bloc ' + vraiBloc) < 0) ko(nom + ' : la correction ne nomme pas le bon bloc');
    vus.blocs[vraiBloc + (mc ? 'c' : 'f')] = 1;
  } else if (fam === 'famille') {
    var sf = nomme(E, nom); if (!sf || !L) continue;
    if (L.Z !== T[sf][0]) ko(nom + ' : la formule n\'est pas celle de l\'élément');
    var att = sf === 'H' ? 'aucune de ces trois familles' : T[sf][2] === 1 ? 'les alcalins' : T[sf][2] === 17 ? 'les halogènes' : T[sf][2] === 18 ? 'les gaz nobles' : 'aucune de ces trois familles';
    if (bon !== att) ko(nom + ' : « ' + bon + ' » au lieu de « ' + att + ' »');
    if (['les alcalins', 'les halogènes', 'les gaz nobles', 'aucune de ces trois familles'].some(function (c) { return CH.indexOf(c) < 0; })) ko(nom + ' : les quatre réponses doivent être proposées');
    vus.familles[sf === 'H' ? 'H' : att] = 1;
  } else if (fam === 'meme-famille') {
    var sm = nomme(E, nom); if (!sm || !L) continue;
    if (L.Z !== T[sm][0] || sm === 'H') ko(nom + ' : formule étrangère à l\'élément, ou hydrogène');
    var props = CH.map(function (c) { var m = /^([A-Z][a-z]?) : (.+)$/.exec(c), l = m && lire(m[2]); if (!l || !T[m[1]] || T[m[1]][0] !== l.Z || m[1] === sm) { ko(nom + ' : proposition illisible — ' + c); return null; } return { c: c, sym: m[1], l: l }; });
    if (props.some(function (x) { return !x; })) continue;
    var memes = props.filter(function (x) { return T[x.sym][2] === T[sm][2]; });
    if (memes.length !== 1 || memes[0].c !== bon) ko(nom + ' : une seule proposition doit être dans la même colonne');
    // pas de piège injuste : hors de la bonne réponse, personne n'a autant d'électrons de valence, et l'hydrogène n'est pas proposé
    props.forEach(function (x) { if (x.c !== bon && (x.l.valence === L.valence || x.sym === 'H')) ko(nom + ' : leurre ambigu — ' + x.c); });
    if (T[sm][2] === 18 && props.some(function (x) { return x.c !== bon && T[x.sym][2] === 2; })) ko(nom + ' : face à un gaz noble, pas de leurre à 2 électrons de valence');
    vus.colonnes['f' + T[sm][2]] = 1;
  } else if (fam === 'ion-famille') {
    var mi = /^(?:Le |L')([a-zéèê]+) ([A-Z][a-z]?) est un (alcalin|halogène)\./.exec(E);
    if (!mi) { ko(nom + ' : énoncé illisible'); continue; }
    var col = T[mi[2]] ? T[mi[2]][2] : HORS[mi[2]] ? (HORS[mi[2]][1] === '+' ? 1 : 17) : 0, nomAtt = T[mi[2]] ? T[mi[2]][3] : (HORS[mi[2]] || [])[0];
    if (nomAtt !== mi[1] || mi[2] === 'H' || col !== (mi[3] === 'alcalin' ? 1 : 17)) ko(nom + ' : cet élément n\'est pas un ' + mi[3]);
    if (bon !== mi[2] + '^' + (mi[3] === 'alcalin' ? '+' : '−')) ko(nom + ' : ion déclaré ' + bon);
    if (CH.some(function (c) { return !new RegExp('^' + mi[2] + '\\^2?[+−]$').test(c); })) ko(nom + ' : proposition illisible');
    vus.ions[mi[2]] = 1;
  }
}
function configDe(Z) { var r = Z, o = []; [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]].forEach(function (c) { var n = Math.min(r, c[1]); r -= n; if (n) o.push(c[0] + '^' + n); }); return o.join(' '); }
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
SYMS.forEach(function (k) { if (!vus.elements[k] || !vus.elements['f' + k]) ko('élément jamais interrogé : ' + k); });
['bloc-vftrue', 'bloc-vffalse'].forEach(function (k) { if (!vus.verdicts[k]) ko('verdict jamais vu : ' + k); });
if (Object.keys(vus.familles).length !== 5) ko('familles vues : ' + Object.keys(vus.familles).join(', ') + ' (les trois, aucune, et l\'hydrogène attendus)');
if (Object.keys(vus.ions).length !== 7) ko('ions des familles : ' + Object.keys(vus.ions).length + ' éléments vus sur 7');
if (Object.keys(vus.blocs).length !== 4 || Object.keys(vus.colonnes).length !== 16) ko('variété insuffisante : ' + JSON.stringify([vus.blocs, Object.keys(vus.colonnes)]));

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('La classification périodique : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
