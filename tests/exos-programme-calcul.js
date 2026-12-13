/*
 * Les exercices « Programme de calcul et expression » (2nde).
 *
 * Rien n'est cru sur parole, et rien n'est emprunté à js/programmes-base.js :
 * le programme est relu depuis ses PHRASES (« Multiplier par −2 ») par un
 * interpréteur écrit ici, l'expression depuis son LaTeX (fractions, racines,
 * carrés, parenthèses) par un analyseur écrit ici, et les deux sont comparés
 * en nombres.
 *
 *   — programme → expression : une proposition, et une seule, vaut le
 *     programme pour tout x ; c'est la déclarée ; les leurres sont des
 *     fonctions toutes différentes ;
 *   — expression → programme : chaque programme proposé est exécuté ; un
 *     seul redonne l'expression, et c'est aussi celui qu'on RELIT dans
 *     l'écriture (la chaîne d'opérations retrouvée depuis le LaTeX) ;
 *   — appliquer le programme : le résultat est recalculé, la validation
 *     accepte l'entier ou la fraction et refuse le voisin ; chaque ligne de
 *     la correction est un calcul juste, qui repart du résultat précédent ;
 *   — première / dernière opération : relue dans l'écriture ; et la question
 *     n'est posée que si aucun autre ordre des mêmes opérations ne donne la
 *     même fonction (−1/x se lit dans les deux sens) ;
 *   — vrai/faux : le programme et l'expression montrée sont comparés.
 *
 * La correction écrit le résultat après CHAQUE opération : chaque ligne est
 * confrontée au programme exécuté jusque-là. Les paliers tiennent leur
 * promesse (+ − × au 1 ; carré et opposé au 2 ; inverse et division au 3 ;
 * racine carrée et 3 ou 4 opérations au 4).
 */
var window = this;
load('js/alea.js'); load('js/reponse.js'); load('js/programmes-base.js');
load('tests/exos-programmes-decor.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/2nde/programme-calcul.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function compte(k) { cpt[k] = (cpt[k] || 0) + 1; }
function fProg(ops) { return function (x) { return calcule(ops, x); }; }
function fTex(A) { return function (x) { return vaut(A, x); }; }
function a(ops, t) { return ops.some(function (o) { return o.t === t; }); }

// le programme d'un énoncé : ses puces, la première étant « Choisir un nombre »
function programme(enonce) {
  var out = [], re = /• ([^<]+)/g, m, premier = true;
  while ((m = re.exec(enonce))) {
    if (premier) { premier = false; if (m[1].trim() !== 'Choisir un nombre') return null; continue; }
    var o = lirePhrase(m[1]);
    if (!o) return null;
    out.push(o);
  }
  return premier ? null : out;
}
// « Ajouter 1, puis multiplier par 3. » → les opérations
function ligne(t) {
  if (!/\.$/.test(t)) return null;
  var ops = t.replace(/\.$/, '').split(', puis ').map(lirePhrase);
  return ops.some(function (o) { return !o; }) ? null : ops;
}
/* La promesse du palier, sur les opérations d'un programme. */
function promesse(nom, p, ops) {
  var n = ops.length;
  if (p === 1 && (n !== 2 || ops.some(function (o) { return ['add', 'sub', 'mul'].indexOf(o.t) < 0; }))) ko(nom + ' : au palier 1, deux opérations parmi + − ×');
  if (p === 2 && (n < 2 || n > 3 || a(ops, 'inverse') || a(ops, 'div') || a(ops, 'racine') || !(a(ops, 'carre') || a(ops, 'oppose')))) ko(nom + ' : au palier 2, 2 ou 3 opérations avec un carré ou un opposé, sans inverse ni division');
  if (p === 3 && (n < 2 || n > 3 || a(ops, 'racine') || !(a(ops, 'inverse') || a(ops, 'div')))) ko(nom + ' : au palier 3, 2 ou 3 opérations avec un inverse ou une division, sans racine');
  if (p === 4 && (n < 3 || n > 4 || !a(ops, 'racine'))) ko(nom + ' : au palier 4, 3 ou 4 opérations dont une racine carrée');
  if (ops.some(function (o) { return (o.t === 'mul' || o.t === 'div') && (o.k === 0 || Math.abs(o.k) === 1); })) ko(nom + ' : on ne multiplie ni ne divise par 0 ou ±1');
}
/* Les lignes « Opération : \( résultat \) » de la correction : ce sont celles
   du programme, dans l'ordre, et chaque résultat vaut le programme exécuté
   jusque-là. Rend le nombre de lignes relues. */
function construction(nom, etapes, ops) {
  var vues = [];
  etapes.forEach(function (e) {
    var m = /^([^:<]+?) : \\\((.*?)\\\)/.exec(e), o = m && lirePhrase(m[1]);
    if (!o) return;
    var A = lireTex(m[2]);
    if (!A) return ko(nom + ' : ligne de correction illisible : ' + m[2]);
    vues.push(o);
    if (vues.length > ops.length) return;
    if (dire(o) !== dire(ops[vues.length - 1])) ko(nom + ' : la correction ne suit pas le programme : ' + e);
    var jusque = ops.slice(0, vues.length), f = fTex(A), g = fProg(jusque);
    if (!GRILLE.every(function (x) { var u = f(x), v = g(x); return (isNaN(u) && isNaN(v)) || proche(u, v); })) ko(nom + ' : après « ' + m[1] + ' », la correction écrit ' + m[2]);
    if (/parenthèses/.test(e)) parentheses++;
    if (/\\left\(/.test(m[2]) && !/\\left\(/.test(String(precTex)) && !/parenthèses/.test(e) && (o.t === 'mul' || o.t === 'carre' || o.t === 'oppose')) ko(nom + ' : des parenthèses apparaissent sans être expliquées : ' + e);
    precTex = m[2];
  });
  if (vues.length !== ops.length) ko(nom + ' : la correction écrit ' + vues.length + ' lignes pour ' + ops.length + ' opérations');
  return vues.length;
}
var parentheses = 0, precTex = '', lignesRelues = 0, vf = { vrai: 0, faux: 0 }, ordre = { 'première': 0, 'dernière': 0 }, fractions = 0, negatifs = 0, autreOrdre = 0;

for (var p = 1; p <= 4; p++) for (var g = 0; g < 900; g++) {
  var q = G.genere(MathsAlea(p * 977 + g), p);
  var tout = q.enonce + '|' + (q.tex || '') + '|' + (q.etapes || []).join('|') + '|' + (q.choix || []).join('|') + '|' + (q.indices || []).join('|');
  var nom = 'P' + p + ' ' + (q.tex || q.enonce.replace(/<br>/g, ' ').slice(0, 150));
  if (DOUTEUX.test(tout)) ko(nom + ' : texte douteux : ' + tout.slice(0, 300));
  if (!q.etapes || q.etapes.length < 3) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  if (!/<b>.+<\/b>/.test(q.etapes[q.etapes.length - 1] || '')) ko(nom + ' : la dernière ligne ne porte pas le résultat en gras');
  if (!q.duree) ko(nom + ' : pas de durée');
  precTex = '';
  var ops, E, F;

  if (q.type === 'qcm' && /Quelle est l'expression/.test(q.enonce)) {
    compte('P' + p + ' expression');
    ops = programme(q.enonce);
    if (!ops) { ko(nom + ' : programme illisible'); continue; }
    promesse(nom, p, ops);
    lignesRelues += construction(nom, q.etapes, ops);
    if (q.choix.length !== 4) ko(nom + ' : 4 propositions attendues');
    var fs = q.choix.map(function (c) { var A = lireTex(c.replace(/^\\\(|\\\)$/g, '')); return A ? fTex(A) : null; });
    if (fs.some(function (f) { return !f; })) { ko(nom + ' : proposition illisible : ' + q.choix.join(' | ')); continue; }
    var justes = []; fs.forEach(function (f, i) { if (memeFonction(f, fProg(ops))) justes.push(i); });
    if (justes.length !== 1 || justes[0] !== q.correct) ko(nom + ' : ' + justes.length + ' proposition(s) juste(s) [' + justes + '], déclarée ' + q.correct + ' : ' + q.choix.join(' | '));
    fs.forEach(function (f, i) { fs.forEach(function (h, j) { if (i < j && memeFonction(f, h)) ko(nom + ' : deux propositions sont la même fonction : ' + q.choix[i] + ' et ' + q.choix[j]); }); });
    if (q.etapes[q.etapes.length - 1].indexOf(q.choix[q.correct]) < 0 && q.etapes[q.etapes.length - 1].indexOf(q.choix[q.correct].replace(/^\\\(/, '\\(f(x) = ')) < 0) ko(nom + ' : le résultat en gras n\'est pas la bonne proposition');
    // un leurre au moins est « les mêmes opérations dans un autre ordre »
    var autres = permutations(ops).map(fProg);
    if (fs.some(function (f, i) { return i !== q.correct && autres.some(function (h) { return memeFonction(f, h) && GRILLE.every(function (x) { return isNaN(f(x)) === isNaN(h(x)); }); }); })) autreOrdre++;
    if (p === 1 && /dfrac|sqrt|\^2/.test(q.choix.join(''))) ko(nom + ' : au palier 1, ni fraction, ni racine, ni carré dans les propositions');
    if (p <= 2 && /dfrac|sqrt/.test(q.choix.join(''))) ko(nom + ' : au palier 2, ni fraction ni racine');
    if (p === 3 && /sqrt/.test(q.choix.join(''))) ko(nom + ' : au palier 3, pas de racine');

  } else if (q.type === 'qcm' && /Quel programme/.test(q.enonce)) {
    compte('P' + p + ' programme');
    E = lireTex(String(q.tex).replace(/^f\(x\) = /, ''));
    if (!E || !/^f\(x\) = /.test(q.tex)) { ko(nom + ' : expression illisible'); continue; }
    F = fTex(E);
    if (q.choix.length !== 4) ko(nom + ' : 4 propositions attendues');
    var progs = q.choix.map(ligne);
    if (progs.some(function (o) { return !o; })) { ko(nom + ' : programme proposé illisible : ' + q.choix.join(' | ')); continue; }
    var bons = []; progs.forEach(function (o, i) { if (memeFonction(fProg(o), F)) bons.push(i); });
    if (bons.length !== 1 || bons[0] !== q.correct) ko(nom + ' : ' + bons.length + ' programme(s) juste(s), déclaré ' + q.correct + ' : ' + q.choix.join(' | '));
    progs.forEach(function (o, i) { progs.forEach(function (o2, j) { if (i < j && memeFonction(fProg(o), fProg(o2))) ko(nom + ' : deux programmes proposés font la même chose : ' + q.choix[i] + ' / ' + q.choix[j]); }); });
    ops = progs[q.correct];
    promesse(nom, p, ops);
    // le programme se RELIT dans l'écriture
    var lu = chaine(E);
    if (!lu || lu.map(dire).join('|') !== ops.map(dire).join('|')) ko(nom + ' : le programme déclaré n\'est pas celui qu\'on lit dans l\'expression (' + (lu ? lu.map(dire).join(', ') : 'illisible') + ')');
    lignesRelues += construction(nom, q.etapes, ops);
    if (q.etapes[q.etapes.length - 1] !== '<b>' + q.choix[q.correct] + '</b>') ko(nom + ' : le résultat en gras n\'est pas le bon programme');
    progs.forEach(function (o) { if (p === 1 && o.some(function (x) { return ['add', 'sub', 'mul'].indexOf(x.t) < 0; })) ko(nom + ' : au palier 1, les programmes proposés n\'utilisent que + − ×'); });

  } else if (q.type === 'nombre') {
    compte('P' + p + ' applique');
    ops = programme(q.enonce);
    var md = /au nombre \\\((-?\d+)\\\)/.exec(q.enonce);
    if (!ops || !md) { ko(nom + ' : énoncé illisible'); continue; }
    promesse(nom, p, ops);
    var x0 = +md[1], att = calcule(ops, x0), rep = typeof q.reponse === 'object' ? q.reponse.n / q.reponse.d : q.reponse;
    if (isNaN(att) || !proche(att, rep)) ko(nom + ' : le programme appliqué à ' + x0 + ' donne ' + att + ', pas ' + rep);
    if (p === 1 && (x0 <= 0 || typeof q.reponse !== 'number')) ko(nom + ' : au palier 1, un nombre de départ positif et un résultat entier');
    if (p === 2 && typeof q.reponse !== 'number') ko(nom + ' : au palier 2, le résultat est entier');
    if (x0 < 0) negatifs++;
    var ecrit;
    if (typeof q.reponse === 'object') {
      fractions++;
      if (q.reponse.d < 2 || q.reponse.d > 30 || q.reponse.n % 1 || q.reponse.d % 1) ko(nom + ' : fraction mal formée');
      ecrit = q.reponse.n + '/' + q.reponse.d;
      if (!/fraction/.test(q.enonce)) ko(nom + ' : l\'énoncé doit prévenir qu\'une fraction est attendue');
    } else ecrit = String(q.reponse).replace('-', '−');
    if (!MathsReponse.valide(q, ecrit).ok) ko(nom + ' : la bonne réponse « ' + ecrit + ' » est refusée');
    if (MathsReponse.valide(q, String(Math.round(rep) + 1)).ok || MathsReponse.valide(q, String(-rep === rep ? 3 : -rep).replace('.', ',')).ok) ko(nom + ' : une mauvaise réponse est acceptée');
    // la correction : une ligne par opération, chaque calcul juste, chaque résultat repris à la ligne suivante
    var courant = x0, n = 0;
    q.etapes.forEach(function (e) {
      var m = /^([^:<]+?) : \\\((.*?)\\\)\.$/.exec(e), o = m && lirePhrase(m[1]);
      if (!o) return;
      if (n >= ops.length || dire(o) !== dire(ops[n])) return ko(nom + ' : la correction ne suit pas le programme : ' + e);
      var membres = m[2].split(' = ').map(lireTex);
      if (membres.some(function (A) { return !A; })) return ko(nom + ' : calcul illisible : ' + m[2]);
      courant = applique(o, courant);
      membres.forEach(function (A) { if (!proche(vaut(A, 0), courant)) ko(nom + ' : calcul faux dans la correction : ' + e + ' (attendu ' + courant + ')'); });
      n++; lignesRelues++;
    });
    if (n !== ops.length) ko(nom + ' : la correction ne détaille pas chaque opération');
    var fin = blocs(q.etapes[q.etapes.length - 1]).map(lireTex)[0];
    if (!fin || !proche(vaut(fin, 0), att)) ko(nom + ' : le résultat en gras n\'est pas la réponse');

  } else if (q.type === 'qcm' && /(première|dernière)<\/strong> opération/.test(q.enonce)) {
    var quoi = /(première|dernière)<\/strong>/.exec(q.enonce)[1];
    compte('P' + p + ' ordre'); ordre[quoi]++;
    if (p < 3) ko(nom + ' : « première / dernière opération » est réservé aux paliers 3 et 4');
    E = lireTex(String(q.tex).replace(/^f\(x\) = /, ''));
    ops = E && chaine(E);
    if (!ops) { ko(nom + ' : expression illisible'); continue; }
    promesse(nom, p, ops);
    var rang = quoi === 'dernière' ? ops.length - 1 : 0, attendu = dire(ops[rang]);
    if (q.choix[q.correct] !== attendu) ko(nom + ' : la ' + quoi + ' opération est « ' + attendu + ' », pas « ' + q.choix[q.correct] + ' »');
    if (q.choix.length < 3 || q.choix.length > 4) ko(nom + ' : 3 ou 4 propositions attendues');
    if (q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i || !lirePhrase(c); })) ko(nom + ' : propositions en double ou illisibles : ' + q.choix.join(' | '));
    // aucun autre ordre des mêmes opérations ne donne la même fonction avec une autre réponse
    permutations(ops).forEach(function (o) { if (dire(o[rang]) !== attendu && memeFonction(fProg(o), fProg(ops))) ko(nom + ' : question ambiguë, « ' + o.map(dire).join(', ') + ' » donne la même fonction'); });
    lignesRelues += construction(nom, q.etapes, ops);
    if (q.etapes[q.etapes.length - 1].indexOf('<b>' + attendu.charAt(0).toLowerCase() + attendu.slice(1) + '</b>') < 0) ko(nom + ' : la réponse en gras n\'est pas la bonne opération');

  } else if (q.type === 'vraifaux') {
    compte('P' + p + ' vraifaux');
    ops = programme(q.enonce);
    E = lireTex(String(q.tex).replace(/^f\(x\) = /, ''));
    if (!ops || !E) { ko(nom + ' : énoncé illisible'); continue; }
    promesse(nom, p, ops);
    var vrai = memeFonction(fTex(E), fProg(ops));
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux');
    if (/^<b>Vrai/.test(q.etapes[0]) !== vrai || /^<b>Faux/.test(q.etapes[0]) === vrai) ko(nom + ' : la correction annonce le mauvais verdict');
    vf[vrai ? 'vrai' : 'faux']++;
    lignesRelues += construction(nom, q.etapes, ops);
    var bm = /<b>\\\(f\(x\) = (.*?)\\\)<\/b>/.exec(q.etapes[q.etapes.length - 1]), B = bm && lireTex(bm[1]);
    if (!B || !memeFonction(fTex(B), fProg(ops))) ko(nom + ' : l\'expression en gras n\'est pas celle du programme');
    if (vrai !== /bien l'expression proposée/.test(q.etapes[q.etapes.length - 1])) ko(nom + ' : la conclusion ne suit pas le verdict');
  } else ko(nom + ' : forme inattendue (' + q.type + ')');
}

['P1 expression', 'P1 programme', 'P1 applique', 'P2 expression', 'P2 programme', 'P2 applique', 'P2 vraifaux',
 'P3 expression', 'P3 programme', 'P3 applique', 'P3 ordre', 'P4 expression', 'P4 programme', 'P4 applique', 'P4 ordre', 'P4 vraifaux']
  .forEach(function (k) { if (!cpt[k] || cpt[k] < 40) ko('forme trop rare ou jamais tirée : ' + k + ' (' + (cpt[k] || 0) + ')'); });
if (vf.vrai < 80 || vf.faux < 80) ko('vrai/faux déséquilibrés : ' + JSON.stringify(vf));
if (ordre['première'] < 40 || ordre['dernière'] < 40) ko('première / dernière opération : ' + JSON.stringify(ordre));
if (fractions < 40) ko('trop peu de résultats en fraction (' + fractions + ')');
if (negatifs < 100) ko('trop peu de nombres de départ négatifs (' + negatifs + ')');
if (parentheses < 300) ko('les parenthèses ne sont presque jamais expliquées (' + parentheses + ')');
if (autreOrdre < 0.8 * ((cpt['P1 expression'] || 0) + (cpt['P2 expression'] || 0) + (cpt['P3 expression'] || 0) + (cpt['P4 expression'] || 0))) ko('le leurre « mêmes opérations, autre ordre » manque trop souvent (' + autreOrdre + ')');

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Programme de calcul : 3600 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') +
           ' ; vrai/faux ' + vf.vrai + '/' + vf.faux + ' ; ' + lignesRelues + ' lignes de correction confrontées au programme, ' + fractions + ' résultats en fraction.');
