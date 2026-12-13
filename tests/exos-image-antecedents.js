/*
 * Les exercices « Image et antécédents par le calcul » (2nde).
 *
 * La fonction est relue depuis son LaTeX par un analyseur écrit ici, puis
 * relue une seconde fois comme une CHAÎNE d'opérations partant de x — sans
 * rien emprunter à js/programmes-base.js. Tout est alors refait à côté :
 *
 *   — image : f(a) est recalculée ; chaque ligne « f(a) = … » de la
 *     correction est un calcul numérique qui doit valoir f(a) ; la
 *     validation accepte l'entier ou la fraction, refuse le voisin ;
 *   — antécédents : la chaîne est remontée ici (un carré positif se défait
 *     en deux nombres, un carré nul en un, un négatif en aucun ; un inverse
 *     ne vaut jamais 0 ; une racine n'est jamais négative), et l'ensemble
 *     annoncé doit être exactement celui-là. Contre-épreuve sans remontée :
 *     on balaie toutes les fractions de dénominateur ⩽ 12 entre −60 et 60 et
 *     l'on garde celles dont l'image vaut k — ce doit être le même ensemble.
 *     Chaque équation écrite dans la correction est vérifiée : tout
 *     antécédent doit satisfaire l'une des équations de chaque ligne, et
 *     aucune équation, résolue ici, ne donne autre chose qu'un antécédent ;
 *   — combien d'antécédents ? : recompté (ils peuvent alors être irrationnels,
 *     on ne demande pas de les écrire) ;
 *   — vocabulaire : f(a) = b est recalculé, et la phrase jugée contre lui.
 *
 * Une réponse à saisir s'écrit toujours (entier ou fraction de petit
 * dénominateur) ; la validation accepte l'ensemble dans l'autre ordre, et
 * refuse l'ensemble amputé ou augmenté d'un élément. Paliers : affine et
 * positif au 1, négatifs et fractions au 2, un carré au 3 (deux, un, aucun),
 * racine ou inverse au 4 (les deux impossibilités doivent être rencontrées).
 */
var window = this;
load('js/alea.js'); load('js/reponse.js'); load('js/programmes-base.js');
load('tests/exos-programmes-decor.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/2nde/image-antecedents.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function compte(k) { cpt[k] = (cpt[k] || 0) + 1; }
function a(ops, t) { return ops.some(function (o) { return o.t === t; }); }
function ecrit(v) {                                   // un rationnel de petit dénominateur, écrit comme le taperait l'élève
  for (var d = 1; d <= 30; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return (d === 1 ? String(Math.round(v)) : Math.round(v * d) + '/' + d).replace('-', '−');
  return null;
}
function valeur(r) { return typeof r === 'object' ? r.n / r.d : r; }
// toutes les fractions de dénominateur ⩽ 12 entre −60 et 60 dont l'image vaut k
function balayage(E, k) {
  var out = [];
  for (var d = 1; d <= 12; d++) for (var n = -60 * d; n <= 60 * d; n++) {
    var x = n / d;
    if (proche(vaut(E, x), k) && !out.some(function (u) { return Math.abs(u - x) < 1e-9; })) out.push(x);
  }
  return out.sort(function (u, v) { return u - v; });
}
function memes(A, B) { return A.length === B.length && A.every(function (u, i) { return Math.abs(u - B[i]) < 1e-7; }); }
/* Les équations en x de la correction : la première est f(x) = k ; ensuite,
   sur chaque ligne, tout antécédent satisfait l'une des équations écrites. */
function equations(nom, etapes, E, k, sols) {
  var n = 0;
  etapes.forEach(function (e, j) {
    var eqs = blocs(e).filter(function (b) { return / = /.test(b) && /x/.test(b) && !/^f\(|^S =/.test(b); }).map(function (b) {
      var i = b.lastIndexOf(' = '), L = lireTex(b.slice(0, i)), R = lireTex(b.slice(i + 3));
      if (!L || !R) ko(nom + ' : équation illisible dans la correction : ' + b);
      return L && R ? { L: L, R: vaut(R, 0), t: b } : null;
    }).filter(function (q) { return !!q; });
    if (!eqs.length) return;
    if (j === 0) {
      if (eqs.length !== 1 || !proche(eqs[0].R, k) || !GRILLE.every(function (x) { var u = vaut(eqs[0].L, x), v = vaut(E, x); return (isNaN(u) && isNaN(v)) || proche(u, v); })) ko(nom + ' : la correction ne part pas de f(x) = k : ' + e);
    }
    if (eqs.length > 2) ko(nom + ' : plus de deux équations sur une ligne : ' + e);
    sols.forEach(function (s) {
      if (!eqs.some(function (q) { return proche(vaut(q.L, s), q.R); })) ko(nom + ' : l\'antécédent ' + s + ' ne vérifie aucune équation de la ligne : ' + e);
    });
    // et aucune équation écrite n'invente de solution : résolue ici, elle ne donne que des antécédents de k
    eqs.forEach(function (q) {
      var debut = chaine(q.L);
      if (!debut) return ko(nom + ' : le membre de gauche n\'est pas un début du programme : ' + q.t);
      remonte(debut, q.R).forEach(function (s) { if (!proche(vaut(E, s), k)) ko(nom + ' : l\'équation « ' + q.t + ' » a pour solution ' + s + ', qui n\'est pas un antécédent de ' + k); });
    });
    n += eqs.length;
  });
  return n;
}
var nbEq = 0, nbLignes = 0, combien = { 0: 0, 1: 0, 2: 0 }, tailles = { 0: 0, 1: 0, 2: 0 }, vf = { vrai: 0, faux: 0 }, fractions = 0, raisons = { inverse: 0, racine: 0, carre: 0, zero: 0 }, irr = 0;

for (var p = 1; p <= 4; p++) for (var g = 0; g < 900; g++) {
  var q = G.genere(MathsAlea(p * 1543 + g), p);
  var tout = q.enonce + '|' + (q.tex || '') + '|' + (q.etapes || []).join('|') + '|' + (q.choix || []).join('|') + '|' + (q.indices || []).join('|') + '|' + (typeof q.reponse === 'string' ? q.reponse : '');
  var nom = 'P' + p + ' [' + q.type + '] ' + q.tex + ' ← ' + q.enonce.replace(/^.*?ci-dessous[.,]? ?/, '').slice(0, 90);
  if (DOUTEUX.test(tout)) ko(nom + ' : texte douteux : ' + tout.slice(0, 300));
  if (!q.etapes || q.etapes.length < 3) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  if (!/<b>.+<\/b>/.test(q.etapes[q.etapes.length - 1] || '')) ko(nom + ' : la dernière ligne ne porte pas le résultat en gras');
  if (!/^f\(x\) = /.test(q.tex || '')) { ko(nom + ' : la fonction n\'est pas donnée'); continue; }
  var E = lireTex(q.tex.replace(/^f\(x\) = /, '')), ops = E && chaine(E);
  if (!ops || ops.length < 2 || ops.length > 3) { ko(nom + ' : expression illisible, ou qui n\'est pas une chaîne de 2 ou 3 opérations'); continue; }
  if (!GRILLE.every(function (x) { var u = vaut(E, x), v = calcule(ops, x); return (isNaN(u) && isNaN(v)) || proche(u, v); })) ko(nom + ' : la chaîne relue ne vaut pas l\'expression');
  if ((q.tex.match(/\\dfrac/g) || []).length > 1) ko(nom + ' : fractions empilées');
  if (p === 1 && ops.some(function (o) { return ['add', 'sub', 'mul'].indexOf(o.t) < 0 || o.k < 0; })) ko(nom + ' : au palier 1, une chaîne affine à coefficients positifs');
  if (p <= 2 && a(ops, 'racine')) ko(nom + ' : pas de racine avant le palier 4');
  if (p === 3 && (!a(ops, 'carre') || a(ops, 'racine') || a(ops, 'inverse'))) ko(nom + ' : au palier 3, un carré, sans racine ni inverse');
  if (p === 4 && !(a(ops, 'racine') || a(ops, 'inverse'))) ko(nom + ' : au palier 4, une racine ou un inverse');
  var m, k, sols, scan, x0;

  if (q.type === 'nombre' && (m = /Calcule l'image de \\\((-?\d+)\\\)/.exec(q.enonce))) {
    compte('P' + p + ' image');
    x0 = +m[1];
    var y = vaut(E, x0), rep = valeur(q.reponse), txt = ecrit(rep);
    if (isNaN(y) || !proche(y, rep)) ko(nom + ' : f(' + x0 + ') vaut ' + y + ', pas ' + rep);
    if (!txt) { ko(nom + ' : la réponse ne s\'écrit pas'); continue; }
    if (/\//.test(txt)) { fractions++; if (!/fraction/.test(q.enonce)) ko(nom + ' : l\'énoncé doit prévenir qu\'une fraction est attendue'); }
    if (p === 1 && (x0 <= 0 || /\//.test(txt))) ko(nom + ' : au palier 1, un nombre positif et une image entière');
    if (p === 2 && x0 >= 0) ko(nom + ' : au palier 2, l\'image d\'un nombre négatif');
    if (!MathsReponse.valide(q, txt).ok) ko(nom + ' : la bonne réponse « ' + txt + ' » est refusée');
    if (MathsReponse.valide(q, ecrit(rep + 1)).ok || MathsReponse.valide(q, ecrit(-rep === rep ? 5 : -rep)).ok) ko(nom + ' : une mauvaise réponse est acceptée');
    // chaque ligne « f(a) = … » est un calcul qui vaut f(a)
    var nl = 0;
    q.etapes.forEach(function (e) {
      blocs(e).forEach(function (b) {
        var mm = /^f\((-?\d+)\) = (.+)$/.exec(b);
        if (!mm) return;
        var L = lireTex(mm[2]);
        if (+mm[1] !== x0 || !L || avecX(L)) return ko(nom + ' : ligne de calcul illisible : ' + b);
        if (!proche(vaut(L, 0), y)) ko(nom + ' : ligne de calcul fausse : ' + b);
        nl++;
      });
    });
    if (nl < 2) ko(nom + ' : la correction ne détaille pas le calcul');
    nbLignes += nl;
    var fin = /<b>\\\(f\((-?\d+)\) = (.+?)\\\)<\/b>/.exec(q.etapes[q.etapes.length - 1]), Fv = fin && lireTex(fin[2]);
    if (!Fv || !proche(vaut(Fv, 0), y) || (Fv.t !== 'num' && !(Fv.t === 'neg' || Fv.t === 'quot'))) ko(nom + ' : le résultat en gras n\'est pas l\'image, réduite');
    if (x0 < 0 && !/parenthèses/.test(q.etapes[0])) ko(nom + ' : un nombre négatif se remplace entre parenthèses — la correction doit le dire');

  } else if (q.type === 'nombre' && (m = /Détermine l'antécédent de \\\((-?\d+)\\\)/.exec(q.enonce))) {
    compte('P' + p + ' antécédent');
    if (p > 2) ko(nom + ' : l\'antécédent unique est réservé aux paliers 1 et 2');
    if (a(ops, 'carre')) ko(nom + ' : avec un carré, l\'antécédent n\'est pas forcément unique');
    k = +m[1]; sols = remonte(ops, k); scan = balayage(E, k);
    var r = valeur(q.reponse), t = ecrit(r);
    if (sols.length !== 1 || !proche(sols[0], r)) ko(nom + ' : antécédent(s) recalculé(s) : ' + sols.join(' ; ') + ', annoncé ' + r);
    if (!memes(scan, sols)) ko(nom + ' : le balayage trouve ' + scan.join(' ; '));
    if (!proche(vaut(E, r), k)) ko(nom + ' : l\'image de la réponse n\'est pas ' + k);
    if (!t) { ko(nom + ' : la réponse ne s\'écrit pas'); continue; }
    if (/\//.test(t)) fractions++;
    if (p === 1 && /\//.test(t)) ko(nom + ' : au palier 1, un antécédent entier');
    if (!MathsReponse.valide(q, t).ok || MathsReponse.valide(q, ecrit(r + 1)).ok || MathsReponse.valide(q, ecrit(k === r ? r + 2 : k)).ok) ko(nom + ' : validation');
    nbEq += equations(nom, q.etapes, E, k, sols);
    var fb = blocs(q.etapes[q.etapes.length - 1]).filter(function (x) { return x !== 'f'; }).map(lireTex);
    if (fb.length !== 2 || !fb[0] || !fb[1] || !proche(vaut(fb[0], 0), k) || !proche(vaut(fb[1], 0), r)) ko(nom + ' : la conclusion en gras ne dit pas « l\'antécédent de k est … »');

  } else if (q.type === 'intervalle' || (q.type === 'qcm' && /Combien/.test(q.enonce))) {
    if (p < 3) ko(nom + ' : ensembles d\'antécédents et décomptes sont réservés aux paliers 3 et 4');
    m = /(?:antécédents de|le nombre) \\\((-?\d+)\\\)/.exec(q.enonce);
    if (!m) { ko(nom + ' : énoncé illisible'); continue; }
    k = +m[1]; sols = remonte(ops, k);
    sols.forEach(function (s) { if (!proche(vaut(E, s), k)) ko(nom + ' : ' + s + ' n\'a pas pour image ' + k); });
    if (sols.length > 2) ko(nom + ' : plus de deux antécédents');
    nbEq += equations(nom, q.etapes, E, k, sols);
    var corr = q.etapes.join(' ');
    if (!sols.length) {
      if (/n'a pour inverse 0/.test(corr)) raisons.inverse++;
      else if (/racine carrée n'est jamais négative/.test(corr)) raisons.racine++;
      else if (/un carré n'est jamais négatif/.test(corr)) raisons.carre++;
      else ko(nom + ' : aucun antécédent, et la correction ne dit pas pourquoi');
      if (!/n'a aucun antécédent/.test(q.etapes[q.etapes.length - 1])) ko(nom + ' : la conclusion doit dire qu\'il n\'y a aucun antécédent');
    }
    if (sols.length === 1 && a(ops, 'carre') && /seul 0 a pour carré 0/.test(corr)) raisons.zero++;
    if (sols.length === 2 && !/deux nombres ont pour carré/.test(corr)) ko(nom + ' : deux antécédents, et la correction ne dit pas d\'où ils viennent');

    if (q.type === 'qcm') {
      compte('P' + p + ' combien'); combien[sols.length]++;
      if (q.choix.join('|') !== 'Aucun|Un seul|Deux') ko(nom + ' : propositions inattendues');
      if (q.correct !== sols.length) ko(nom + ' : ' + sols.length + ' antécédent(s), déclaré « ' + q.choix[q.correct] + ' »');
      if (sols.some(function (s) { return !ecrit(s); })) irr++;
      else if (sols.every(function (s) { return Math.abs(s) <= 60 && [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].some(function (d) { return Math.abs(s * d - Math.round(s * d)) < 1e-9; }); }) && !memes(balayage(E, k), sols)) ko(nom + ' : le balayage ne retrouve pas les antécédents');
    } else {
      compte('P' + p + ' ensemble'); tailles[sols.length]++;
      scan = balayage(E, k);
      if (!memes(scan, sols)) ko(nom + ' : le balayage trouve {' + scan.join(' ; ') + '}, la remontée {' + sols.join(' ; ') + '}');
      var mor = (q.morceaux || []).map(function (c) { if (c.a !== c.b || c.oa || c.ob) ko(nom + ' : un morceau n\'est pas un point'); return c.a; }).sort(function (u, v) { return u - v; });
      if (!memes(mor, sols)) ko(nom + ' : ensemble annoncé {' + mor.join(' ; ') + '}, recalculé {' + sols.join(' ; ') + '}');
      var es = sols.map(ecrit);
      if (es.some(function (s) { return !s; })) { ko(nom + ' : un antécédent ne s\'écrit pas'); continue; }
      if (es.some(function (s) { return /\//.test(s); })) fractions++;
      var bonne = sols.length ? '{' + es.join(' ; ') + '}' : '∅';
      if (q.reponse !== bonne) ko(nom + ' : réponse affichée « ' + q.reponse + ' », attendue « ' + bonne + ' »');
      var relu = MathsReponse.intervalle(q.reponse, false);
      if (!relu || !MathsReponse.memeEnsemble(relu, q.morceaux)) ko(nom + ' : la réponse affichée ne se relit pas comme l\'ensemble attendu');
      [bonne, bonne.replace(/−/g, '-').replace(/ /g, ''), sols.length ? '{' + es.slice().reverse().join(';') + '}' : 'aucune solution'].forEach(function (s) {
        if (!MathsReponse.valide(q, s).ok) ko(nom + ' : la bonne réponse « ' + s + ' » est refusée');
      });
      var mauvaises = sols.length === 2 ? ['{' + es[0] + '}', '{' + es[1] + '}', '∅', '{' + es.join(' ; ') + ' ; ' + ecrit(sols[1] + 1) + '}']
                    : sols.length === 1 ? ['∅', '{' + ecrit(-sols[0] === sols[0] ? 1 : -sols[0]) + '}', '{' + es[0] + ' ; ' + ecrit(sols[0] + 1) + '}']
                    : ['{0}', '{' + ecrit(k) + '}'];
      mauvaises.forEach(function (s) { if (MathsReponse.valide(q, s).ok) ko(nom + ' : la mauvaise réponse « ' + s + ' » est acceptée'); });
      var S = /\\\(S = (.+?)\\\)\.<\/b>$/.exec(q.etapes[q.etapes.length - 1]);
      if (!S) ko(nom + ' : la conclusion en gras n\'écrit pas S');
      else if (!sols.length) { if (S[1] !== '\\varnothing') ko(nom + ' : S devrait être vide'); }
      else {
        var elts = S[1].replace(/^\\\{|\\\}$/g, '').split(' \\,; ').map(lireTex);
        if (elts.some(function (x) { return !x; }) || !memes(elts.map(function (x) { return vaut(x, 0); }), sols)) ko(nom + ' : S en gras n\'est pas l\'ensemble des antécédents : ' + S[1]);
      }
    }

  } else if (q.type === 'vraifaux') {
    compte('P' + p + ' vocabulaire');
    if (p < 2) ko(nom + ' : le vocabulaire arrive au palier 2');
    var eg = /on a calculé \\\(f\((-?\d+)\) = (-?\d+)\\\)/.exec(q.enonce), ph = /« \\\((-?\d+)\\\) est (l'image|un antécédent) de \\\((-?\d+)\\\) par/.exec(q.enonce);
    if (!eg || !ph) { ko(nom + ' : énoncé illisible'); continue; }
    var A = +eg[1], B = +eg[2];
    if (!proche(vaut(E, A), B)) ko(nom + ' : f(' + A + ') ne vaut pas ' + B);
    if (A === B) ko(nom + ' : a et b sont égaux, la question ne distingue rien');
    var U = +ph[1], W = +ph[3];
    if (!((U === A && W === B) || (U === B && W === A))) ko(nom + ' : la phrase ne porte pas sur a et b');
    var vrai = ph[2] === 'l\'image' ? proche(vaut(E, W), U) : proche(vaut(E, U), W);
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux');
    if (/^<b>Vrai/.test(q.etapes[0]) !== vrai || /^<b>Faux/.test(q.etapes[0]) === vrai) ko(nom + ' : la correction annonce le mauvais verdict');
    vf[vrai ? 'vrai' : 'faux']++;
    var der = blocs(q.etapes[q.etapes.length - 1]).map(Number);
    if (der.length !== 4 || der[0] !== B || der[1] !== A || der[2] !== A || der[3] !== B) ko(nom + ' : la conclusion doit dire « b est l\'image de a, et a est un antécédent de b »');
  } else ko(nom + ' : forme inattendue');
}

['P1 image', 'P1 antécédent', 'P2 image', 'P2 antécédent', 'P2 vocabulaire', 'P3 image', 'P3 ensemble', 'P3 combien', 'P3 vocabulaire',
 'P4 image', 'P4 ensemble', 'P4 combien', 'P4 vocabulaire'].forEach(function (key) { if (!cpt[key] || cpt[key] < 60) ko('forme trop rare ou jamais tirée : ' + key + ' (' + (cpt[key] || 0) + ')'); });
[0, 1, 2].forEach(function (n) {
  if (tailles[n] < 60) ko('ensembles à ' + n + ' antécédent(s) trop rares : ' + tailles[n]);
  if (combien[n] < 30) ko('« combien ? » avec ' + n + ' antécédent(s) trop rare : ' + combien[n]);
});
if (vf.vrai < 100 || vf.faux < 100) ko('vrai/faux déséquilibrés : ' + JSON.stringify(vf));
if (fractions < 150) ko('trop peu de réponses en fraction (' + fractions + ')');
['inverse', 'racine', 'carre', 'zero'].forEach(function (r) { if (raisons[r] < 20) ko('cas trop rare : ' + r + ' (' + raisons[r] + ')'); });

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Image et antécédents : 3600 énoncés relus et refaits — ' + Object.keys(cpt).map(function (key) { return cpt[key] + ' ' + key; }).join(', ') +
           ' ; ensembles à 0/1/2 antécédents : ' + tailles[0] + '/' + tailles[1] + '/' + tailles[2] + ' ; sans antécédent : ' + raisons.carre + ' carrés négatifs, ' + raisons.inverse +
           ' inverses nuls, ' + raisons.racine + ' racines négatives ; ' + nbLignes + ' lignes de calcul et ' + nbEq + ' équations de correction vérifiées, ' + fractions + ' réponses en fraction, vrai/faux ' + vf.vrai + '/' + vf.faux + '.');
