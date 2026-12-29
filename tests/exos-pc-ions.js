/*
 * Les exercices « Ions et solides ioniques » (2nde, physique-chimie).
 *
 * Chaque énoncé est RELU et REFAIT à partir de ses seules données, avec des
 * tables écrites ici (numéros atomiques, charges possibles, noms des ions,
 * affirmations), indépendantes de celles du générateur.
 *   - Tout ion écrit dans un énoncé existe (symbole et charge dans la table),
 *     et son nom va avec sa formule.
 *   - Cation ou anion : jugé sur le signe. Protons = Z, électrons = Z − q ;
 *     les autres nombres (Z + q, Z…) sont refusés.
 *   - Formule d'un ion : charge = protons − électrons, une seule proposition
 *     la porte. Perdu ou gagné : des électrons, jamais des protons.
 *   - Même élément : même nombre de protons, et rien d'autre.
 *   - Formule d'un solide : nombres d'ions refaits par le plus petit multiple
 *     commun des charges ; la bonne proposition est la seule à être neutre ET
 *     réduite ; cation en premier ; le nom du solide va avec ses ions.
 *   - Compenser, compter : produits en croix refaits, neutralité vérifiée,
 *     la proportion inversée refusée. Neutre ou non : somme des charges.
 *   - Ion manquant : la charge est résolue ici à partir de la formule.
 * Dix fois la réponse est refusée, la correction donne la réponse.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/ions.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
// le texte, avec les exposants notés ^ et les indices _ : « Al^3+ », « Fe_2O_3 »
function txt(h) { return String(h).replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function dit(v) { return String(Math.round(v * 1e6) / 1e6).replace('.', ','); }
function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
function pgcd(u, v) { while (v) { var t = u % v; u = v; v = t; } return u; }

var Z_DE = { Li: 3, Na: 11, K: 19, Ag: 47, Mg: 12, Ca: 20, Zn: 30, Cu: 29, Fe: 26, Al: 13, F: 9, Cl: 17, Br: 35, I: 53, O: 8, S: 16, N: 7 };
var CHARGES = { Li: [1], Na: [1], K: [1], Ag: [1], Mg: [2], Ca: [2], Zn: [2], Cu: [2], Fe: [2, 3], Al: [3], F: [-1], Cl: [-1], Br: [-1], I: [-1], O: [-2], S: [-2], N: [-3] };
var NOMS = { lithium: 'Li^+', sodium: 'Na^+', potassium: 'K^+', argent: 'Ag^+', 'magnésium': 'Mg^2+', calcium: 'Ca^2+', zinc: 'Zn^2+', 'cuivre(II)': 'Cu^2+', 'fer(II)': 'Fe^2+', 'fer(III)': 'Fe^3+',
             aluminium: 'Al^3+', fluorure: 'F^−', chlorure: 'Cl^−', bromure: 'Br^−', iodure: 'I^−', oxyde: 'O^2−', sulfure: 'S^2−', nitrure: 'N^3−' };
function ions(t) {                                     // tous les ions écrits dans un texte : [{ sym, q, t }]
  var out = [], re = /([A-Z][a-z]?)\^([23]?)([+−])/g, m;
  while ((m = re.exec(t))) out.push({ sym: m[1], q: (m[2] ? +m[2] : 1) * (m[3] === '+' ? 1 : -1), t: m[0] });
  return out;
}
function formuleLue(t) {                               // « Fe_2O_3 » → { c, nc, a, na }
  var m = /^([A-Z][a-z]?)(?:_(\d))?([A-Z][a-z]?)(?:_(\d))?$/.exec(t);
  return m ? { c: m[1], nc: m[2] ? +m[2] : 1, a: m[3], na: m[4] ? +m[4] : 1, un: m[2] === '1' || m[4] === '1' } : null;
}
var VF = [
  [/ion monoatomique est un atome qui a perdu ou gagné/, true], [/un cation est un ion chargé négativement/, false], [/gagne des électrons devient un anion/, true],
  [/perd des électrons devient un ion chargé négativement/, false], [/son nombre de protons change/, false], [/l'ion qu'il forme appartiennent au même élément/, true],
  [/: un ion est électriquement neutre/, false], [/défini par son numéro atomique Z/, true],
  [/un solide ionique est électriquement neutre/, true], [/on écrit le cation en premier/, true], [/on écrit les charges des ions/, false],
  [/toujours autant de cations que d'anions/, false], [/constitué de molécules NaCl/, false], [/isotopes d'un élément ont le même numéro atomique/, true],
  [/Na\^\+ et l'atome Na ont le même nombre d'électrons/, false], [/Cl\^− et l'atome Cl ont le même nombre de protons/, true]
];
var PALIERS = { nature: [1], 'protons-ion': [1], 'electrons-ion': [1], 'notion-vf': [1, 4], 'formule-ion': [2], echange: [2], 'meme-element': [2],
                'formule-solide': [3], compenser: [3], 'neutre-vf': [3], 'ion-manquant': [4], 'compter-ions': [4], entites: [4] };
var vfVus = {}, vus = { ions: {}, rapports: {}, verdicts: {}, cotes: {}, entites: {} };

for (var p = 1; p <= 4; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 439 + g), p), E = txt(q.enonce), C = (q.etapes || []).map(txt), fam = q.famille, CH = (q.choix || []).map(txt);
  var nom = 'P' + p + ' [' + fam + '] ' + E.slice(0, 110);
  var tout = E + '|' + C.join('|') + '|' + CH.join('|') + '|' + (q.indices || []).join('|');
  if (/undefined|NaN|\bnull\b|\[object|Infinity/.test(tout)) ko(nom + ' : texte douteux');
  if (/\d\.\d/.test(tout)) ko(nom + ' : un nombre est écrit avec un point décimal');
  if (/\b1 (protons|électrons|ions)\b/.test(tout)) ko(nom + ' : pluriel après 1');
  if (/(^| )(de|le|Le|que|Que) [aeiouyéèAEIOUYÉ][a-zé]/.test(tout)) ko(nom + ' : élision oubliée — ' + /(?:^| )(?:de|le|Le|que|Que) [aeiouyéèAEIOUYÉ][a-zé]+/.exec(tout)[0]);
  if (!PALIERS[fam]) { ko(nom + ' : famille inconnue'); continue; }
  if (PALIERS[fam].indexOf(p) < 0) ko(nom + ' : famille au mauvais palier');
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  cpt[fam] = (cpt[fam] || 0) + 1;
  // tout ion écrit existe, et son nom (s'il est donné juste avant) va avec lui
  var I = ions(E);
  ions(tout).forEach(function (i) { if (!CHARGES[i.sym]) ko(nom + ' : élément inconnu ' + i.sym); });
  I.forEach(function (i) { if (CHARGES[i.sym].indexOf(i.q) < 0) ko(nom + ' : l\'ion ' + i.t + ' n\'existe pas'); vus.ions[i.t] = 1; });
  Object.keys(NOMS).forEach(function (n) {
    var re = new RegExp('ions? ' + n.replace(/[()]/g, '\\$&') + ' ([A-Z][a-z]?\\^[23]?[+−])'), m = re.exec(E);
    if (m && m[1] !== NOMS[n]) ko(nom + ' : « ion ' + n + ' » ne va pas avec ' + m[1]);
  });
  if (q.type === 'nombre') {
    if (q.unite !== undefined) ko(nom + ' : unité inattendue');
    if (!(q.reponse > 0) || q.reponse !== Math.round(q.reponse)) ko(nom + ' : la réponse doit être un entier positif');
    if (!MathsReponse.valide(q, dit(q.reponse)).ok) ko(nom + ' : la réponse « ' + dit(q.reponse) + ' » est refusée');
    if (MathsReponse.valide(q, dit(q.reponse * 10)).ok) ko(nom + ' : dix fois la réponse est acceptée');
    var fin = C.slice(-2).join(' ').replace(/(\d) (\d{3})/g, '$1$2');
    if (!new RegExp('(^|[^\\d])' + q.reponse + '([^\\d]|$)').test(fin)) ko(nom + ' : la correction ne donne pas la réponse ' + q.reponse);
  }
  if (q.type === 'qcm' && (q.choix.length !== 4 || q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; }) || !(q.correct >= 0 && q.correct < q.choix.length))) ko(nom + ' : 4 propositions distinctes et une bonne réponse attendues');
  var bon = q.type === 'qcm' ? CH[q.correct] : null;
  if (q.type === 'qcm' && typeof bon !== 'string') { ko(nom + ' : la bonne réponse ne figure pas parmi les propositions'); continue; }
  if (q.type === 'qcm' && C.join(' ').indexOf(bon) < 0 && fam !== 'entites') ko(nom + ' : la correction ne reprend pas la bonne proposition');
  function attendre(v, quoi) { if (q.reponse !== v) ko(nom + ' : ' + quoi + ' = ' + q.reponse + ' au lieu de ' + v); }
  function refuser(v, quoi) { if (v !== q.reponse && v > 0 && MathsReponse.valide(q, dit(v)).ok) ko(nom + ' : ' + quoi + ' est accepté'); }
  function verdict(vrai, ligne) {
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux');
    if (/^Vrai/.test(C[ligne]) !== vrai || !/^(Vrai|Faux)/.test(C[ligne])) ko(nom + ' : la correction annonce le mauvais verdict');
    vus.verdicts[fam + vrai] = 1;
  }

  if (fam === 'nature') {
    var d1 = /est un (cation|anion)\./.exec(E);
    if (I.length !== 1 || !d1) { ko(nom + ' : énoncé illisible'); continue; }
    verdict((I[0].q > 0) === (d1[1] === 'cation'), 1);
    if (C[1].indexOf('c\'est un ' + (I[0].q > 0 ? 'cation' : 'anion')) < 0) ko(nom + ' : la correction ne nomme pas la nature de l\'ion');
  } else if (fam === 'protons-ion' || fam === 'electrons-ion') {
    var m1 = /symbole est ([A-Z][a-z]?) a pour numéro atomique Z = (\d+)\./.exec(E);
    if (!m1 || I.length !== 1 || I[0].sym !== m1[1] || Z_DE[m1[1]] !== +m1[2]) { ko(nom + ' : énoncé illisible, ou Z qui ne va pas avec le symbole'); continue; }
    var Z = +m1[2], qi = I[0].q;
    if (!new RegExp('Combien d[e\'] ?' + (fam === 'protons-ion' ? 'protons' : 'électrons') + ' l\'ion').test(E)) ko(nom + ' : la question ne va pas avec la famille');
    attendre(fam === 'protons-ion' ? Z : Z - qi, fam); [Z, Z - qi, Z + qi, Math.abs(qi)].forEach(function (v) { refuser(v, 'un autre nombre (' + v + ')'); });
  } else if (fam === 'notion-vf') {
    var hits = VF.filter(function (x) { return x[0].test(E); });
    if (hits.length !== 1) { ko(nom + ' : affirmation hors table (' + hits.length + ')'); continue; }
    verdict(hits[0][1], 0);
    vfVus[String(hits[0][0])] = 1;
  } else if (fam === 'formule-ion') {
    var m2 = /élément ([A-Z][a-z]?) possède (\d+) protons? et (\d+) électrons?\./.exec(E);
    if (!m2 || Z_DE[m2[1]] !== +m2[2]) { ko(nom + ' : énoncé illisible, ou Z qui ne va pas avec le symbole'); continue; }
    var qf = +m2[2] - +m2[3], justes = CH.filter(function (c) { var i = ions(c)[0]; if (!i || i.t !== c || i.sym !== m2[1]) ko(nom + ' : proposition « ' + c + ' » illisible'); return i && i.q === qf; });
    if (justes.length !== 1 || justes[0] !== bon) ko(nom + ' : formule déclarée ' + bon + ' pour une charge de ' + qf);
    if (CHARGES[m2[1]].indexOf(qf) < 0) ko(nom + ' : cet ion n\'existe pas');
    if (!CH.some(function (c) { return ions(c)[0] && ions(c)[0].q === -qf; })) ko(nom + ' : il manque le leurre de signe opposé');
  } else if (fam === 'echange') {
    if (I.length !== 1) { ko(nom + ' : énoncé illisible'); continue; }
    var att = (I[0].q > 0 ? 'perdu ' : 'gagné ') + s(Math.abs(I[0].q), 'électron');
    if (bon !== att) ko(nom + ' : « ' + bon + ' » au lieu de « ' + att + ' »');
    if (CH.filter(function (c) { return /proton/.test(c); }).length !== 2) ko(nom + ' : deux leurres doivent parler de protons');
  } else if (fam === 'meme-element') {
    var m3 = /possède (\d+) protons? et (\d+) électrons? ; une autre (\d+) protons? et (\d+) électrons?\./.exec(E);
    if (!m3) { ko(nom + ' : énoncé illisible'); continue; }
    if (m3[1] === m3[3] && m3[2] === m3[4]) ko(nom + ' : deux fois la même entité');
    if (m3[1] !== m3[3] && m3[2] !== m3[4]) ko(nom + ' : quand les protons diffèrent, le piège est d\'avoir autant d\'électrons');
    verdict(m3[1] === m3[3], 1);
  } else if (fam === 'formule-solide') {
    if (I.length !== 2 || I[0].q < 0 || I[1].q > 0) { ko(nom + ' : un cation puis un anion attendus'); continue; }
    var qc = I[0].q, qa = -I[1].q, L = qc * qa / pgcd(qc, qa), nc = L / qc, na = L / qa;
    var m4 = /^(?:L'|Le )(\S+) d(?:e |')(\S+) est un solide ionique/.exec(E);
    if (!m4 || NOMS[m4[1]] !== I[1].t || NOMS[m4[2]] !== I[0].t) ko(nom + ' : le nom du solide ne va pas avec ses ions');
    var bons = CH.filter(function (c) {
      var f = formuleLue(c);
      if (!f || f.un || f.c !== I[0].sym || f.a !== I[1].sym) { ko(nom + ' : proposition « ' + c + ' » illisible, ou anion en premier'); return false; }
      return f.nc * qc === f.na * qa && pgcd(f.nc, f.na) === 1;
    });
    if (bons.length !== 1 || bons[0] !== bon) ko(nom + ' : formule déclarée ' + bon + ', une seule doit être neutre et réduite (' + bons.join('/') + ')');
    var fb = formuleLue(bon);
    if (fb && (fb.nc !== nc || fb.na !== na)) ko(nom + ' : ' + bon + ' au lieu de ' + nc + ' cation(s) pour ' + na + ' anion(s)');
    if (C[1].indexOf(nc + ' × (+' + qc + ') + ' + na + ' × (−' + qa + ') = 0') < 0) ko(nom + ' : la correction n\'écrit pas la neutralité');
    vus.rapports[nc + ':' + na] = 1;
  } else if (fam === 'compenser') {
    var m5 = /compenser la charge de (\d+) ions? /.exec(E);
    if (!m5 || I.length !== 2 || I[0].q * I[1].q > 0) { ko(nom + ' : énoncé illisible, ou deux ions de même signe'); continue; }
    var k = +m5[1], tot = k * Math.abs(I[1].q);
    if (tot % Math.abs(I[0].q)) ko(nom + ' : la division ne tombe pas juste');
    attendre(tot / Math.abs(I[0].q), 'nombre d\'ions'); refuser(k, 'le même nombre d\'ions'); refuser(tot, 'la charge totale'); refuser(k * Math.abs(I[0].q), 'le produit à l\'envers');
    vus.cotes['compenser' + (I[0].q > 0)] = 1;
  } else if (fam === 'neutre-vf') {
    var m6 = /contient (\d+) ions? \S+ et (\d+) ions? /.exec(E);
    if (!m6 || I.length !== 2 || I[0].q < 0 || I[1].q > 0) { ko(nom + ' : énoncé illisible'); continue; }
    var plus = +m6[1] * I[0].q, moins = +m6[2] * -I[1].q;
    verdict(plus === moins, 1);
    if (C[0].indexOf('= +' + plus + '.') < 0 || C[0].indexOf('= −' + moins + '.') < 0) ko(nom + ' : les sommes de la correction sont fausses');
  } else if (fam === 'ion-manquant' || fam === 'compter-ions') {
    var m7 = /de formule (\S+?),? contient/.exec(E), F = m7 && formuleLue(m7[1]);
    if (!F || F.un) { ko(nom + ' : formule illisible'); continue; }
    if (fam === 'ion-manquant') {
      if (I.length !== 1) { ko(nom + ' : un seul ion doit être donné'); continue; }
      var connu = I[0], coteConnu = connu.q > 0 ? 'c' : 'a';
      if (F[coteConnu] !== connu.sym) { ko(nom + ' : l\'ion donné n\'est pas à sa place dans la formule (cation en premier)'); continue; }
      var symX = coteConnu === 'c' ? F.a : F.c, nX = coteConnu === 'c' ? F.na : F.nc, nConnu = coteConnu === 'c' ? F.nc : F.na;
      if ((nConnu * connu.q) % nX) { ko(nom + ' : la charge cherchée n\'est pas entière'); continue; }
      var qX = -(nConnu * connu.q) / nX, justes2 = CH.filter(function (c) { var i = ions(c)[0]; if (!i || i.t !== c || i.sym !== symX) ko(nom + ' : proposition « ' + c + ' » illisible'); return i && i.q === qX; });
      if (justes2.length !== 1 || justes2[0] !== bon) ko(nom + ' : ion déclaré ' + bon + ', charge attendue ' + qX);
      if ((CHARGES[symX] || []).indexOf(qX) < 0) ko(nom + ' : l\'ion trouvé n\'existe pas');
      if (pgcd(F.nc, F.na) !== 1) ko(nom + ' : formule non réduite');
      vus.cotes['manquant-' + coteConnu] = 1; vus.rapports[F.nc + ':' + F.na] = 1;
    } else {
      var m8 = /contient ([\d ]+) ions /.exec(E);
      if (!m8 || I.length !== 2 || I[0].q * I[1].q > 0) { ko(nom + ' : énoncé illisible'); continue; }
      var K = +m8[1].replace(/ /g, ''), nDonne = I[0].q > 0 ? F.nc : F.na, nCherche = I[0].q > 0 ? F.na : F.nc;
      if ((I[0].q > 0 ? F.c : F.a) !== I[0].sym || (I[1].q > 0 ? F.c : F.a) !== I[1].sym) ko(nom + ' : les ions ne sont pas ceux de la formule');
      if (F.nc * (I[0].q > 0 ? I[0].q : I[1].q) + F.na * (I[0].q > 0 ? I[1].q : I[0].q) !== 0) ko(nom + ' : la formule n\'est pas neutre');
      attendre(K * nCherche / nDonne, 'nombre d\'ions'); refuser(K, 'le même nombre'); refuser(K * nDonne / nCherche, 'la proportion inversée');
      if (K * I[0].q + q.reponse * I[1].q !== 0) ko(nom + ' : le grain n\'est pas neutre');
      var m9 = /Un grain d(?:e |')(\S+) d(?:e |')(\S+), de formule/.exec(E);
      if (!m9 || (NOMS[m9[1]] || '').indexOf(F.a + '^') !== 0 || (NOMS[m9[2]] || '').indexOf(F.c + '^') !== 0) ko(nom + ' : le nom du solide ne va pas avec sa formule');
    }
  } else if (fam === 'entites') {
    var att2 = /clou en fer|fil de cuivre/.test(E) ? 'd\'atomes' : /^L'eau|dioxygène/.test(E) ? 'de molécules' : /solide ionique/.test(E) ? 'd\'ions' : null;
    if (!att2 || bon !== att2) ko(nom + ' : « ' + bon + ' » au lieu de « ' + att2 + ' »');
    if (['d\'atomes', 'de molécules', 'd\'ions'].some(function (c) { return CH.indexOf(c) < 0; })) ko(nom + ' : atomes, molécules et ions doivent être proposés');
    vus.entites[att2] = 1;
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vfVus).length !== VF.length) ko('vrai/faux : ' + Object.keys(vfVus).length + ' affirmations vues sur ' + VF.length);
if (Object.keys(vus.ions).length !== 18) ko('ions vus : ' + Object.keys(vus.ions).length + ' sur 18');
['1:1', '1:2', '2:1', '2:3', '1:3', '3:1', '3:2'].forEach(function (r) { if (!vus.rapports[r]) ko('aucun solide de rapport ' + r); });
['naturetrue', 'naturefalse', 'meme-elementtrue', 'meme-elementfalse', 'neutre-vftrue', 'neutre-vffalse'].forEach(function (k) { if (!vus.verdicts[k]) ko('verdict jamais vu : ' + k); });
if (Object.keys(vus.cotes).length !== 4 || Object.keys(vus.entites).length !== 3) ko('variété insuffisante : ' + JSON.stringify([vus.cotes, vus.entites]));

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Ions et solides ioniques : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
