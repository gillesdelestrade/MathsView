/*
 * Les exercices « Équations x² = k et a² − b² » (2nde).
 *
 * L'équation de chaque énoncé — x² − 49 = 0, 4x² = 25, (2x − 1)² = 9,
 * (x + 3)² + 8 = 0, x² − 5 = 0 — est relue depuis son LaTeX, réduite à un
 * polynôme du second degré par évaluation, et ses racines sont retrouvées ICI
 * par le discriminant. L'ensemble annoncé doit être exactement cet ensemble :
 * deux solutions, une seule, ou aucune. Le lecteur de réponses doit accepter
 * l'autre ordre et REFUSER la réponse amputée — {4} pour {−4 ; 4}, le piège
 * de la leçon. Les QCM sont jugés proposition par proposition (une seule
 * juste), les formes factorisées comparées numériquement, les vrai/faux
 * rejugés d'après les racines, le nombre manquant remis dans son égalité.
 * Dans les corrections, chaque égalité est vérifiée et chaque équation écrite
 * garde les mêmes solutions que celle de l'énoncé. Enfin les paliers tiennent
 * leur promesse : entiers au palier 1, pas de parenthèse avant le palier 3,
 * pas de racine carrée avant le palier 4, et jamais de « m ± √k » à saisir.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/2nde/equations-carres.js');

function txt(h) { return String(h).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, '').replace(/\s+/g, ' ').trim(); }
var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function compte(k) { cpt[k] = (cpt[k] || 0) + 1; }

/* Un membre en LaTeX → fonction de x (multiplications implicites rétablies). */
function expr(t) {
  var s = t.replace(/\\dfrac\{([^{}]*)\}\{([^{}]*)\}/g, '(($1)/($2))').replace(/\\sqrt\{(\d+)\}/g, 'S($1)')
    .replace(/\[/g, '(').replace(/\]/g, ')').replace(/−/g, '-').replace(/\s+/g, '').replace(/\^2/g, '**2')
    .replace(/\\times/g, '*').replace(/(\d)x/g, '$1*x').replace(/(\d)\(/g, '$1*(').replace(/\)\(/g, ')*(').replace(/x\(/g, 'x*(').replace(/\)x/g, ')*x')
    .replace(/(^|[^\d*)])x/g, '$1(x)').replace(/\)\(/g, ')*(');
  if (/[\\{}a-wyzA-RT-Z]/.test(s)) return null;                 // il reste du LaTeX non compris
  try { var f = new Function('x', 'S', 'return (' + s + ');'); return function (x) { return f(x, Math.sqrt); }; } catch (e) { return null; }
}
var XS = [0, 1, -1, 2, -3, 0.5, 7];
function egaux(f, g) { return XS.every(function (x) { return Math.abs(f(x) - g(x)) < 1e-9; }); }
/* « gauche = droite » → { L, R } */
function membres(tex) {
  var m = /^([^=]*) = ([^=]*)$/.exec(tex);
  if (!m) return null;
  var L = expr(m[1]), R = expr(m[2]);
  return L && R ? { L: L, R: R } : null;
}
/* L'équation → ses racines réelles, retrouvées par le discriminant. */
function racines(tex) {
  var M = membres(tex);
  if (!M) return null;
  function P(x) { return M.L(x) - M.R(x); }
  var p0 = P(0), p1 = P(1), p2 = P(-1);
  var A = (p1 + p2) / 2 - p0, B = (p1 - p2) / 2, C = p0;
  // le polynôme est bien de degré ⩽ 2 : on vérifie en deux autres points
  if (Math.abs(A * 4 + B * 2 + C - P(2)) > 1e-9 || Math.abs(A * 9 - B * 3 + C - P(-3)) > 1e-9) return null;
  if (Math.abs(A) < 1e-12) return Math.abs(B) < 1e-12 ? null : [-C / B];
  var delta = B * B - 4 * A * C;
  if (delta < -1e-9) return [];
  if (delta < 1e-9) return [-B / (2 * A)];
  var r1 = (-B - Math.sqrt(delta)) / (2 * A), r2 = (-B + Math.sqrt(delta)) / (2 * A);
  return [Math.min(r1, r2), Math.max(r1, r2)];
}
function memeListe(u, v) { return u.length === v.length && u.every(function (x, i) { return Math.abs(x - v[i]) < 1e-9; }); }
function tri(t) { return t.slice().sort(function (u, v) { return u - v; }); }
function sansDouble(t) { return tri(t).filter(function (x, i, s) { return i === 0 || Math.abs(x - s[i - 1]) > 1e-9; }); }
function liste(R) { return '{' + R.map(function (v) { return Math.round(v * 1e4) / 1e4; }).join(' ; ') + '}'; }
/* Un ensemble écrit en LaTeX : \{a\,;\ b\} ou \varnothing → valeurs, dans l'ordre écrit */
function ensembleTex(t) {
  t = t.trim();
  if (t === '\\varnothing') return [];
  var m = /^\\\{(.*)\\\}$/.exec(t);
  if (!m) return null;
  var vals = m[1].split('\\,;\\ ').map(function (b) { var f = expr(b); return f ? f(0) : NaN; });
  return vals.some(isNaN) ? null : vals;
}
function blocs(h) { var out = [], re = /\\\((.*?)\\\)/g, m; while ((m = re.exec(h))) out.push(m[1]); return out; }

/* La correction : toute égalité est vraie, toute équation garde les solutions R
   (R = null : la question n'a pas d'équation, tout « = » doit être une égalité). */
function corrections(nom, q, R) {
  var vuS = false;
  q.etapes.forEach(function (e, i) {
    blocs(e).forEach(function (b) {
      if (b.indexOf('=') < 0 || /^k = \d+$/.test(b)) return;
      var mS = /^S = (.*)$/.exec(b);
      if (mS) {
        var E = ensembleTex(mS[1]); vuS = true;
        if (!R) ko(nom + ' : un S sans équation');
        else if (!E || !memeListe(E, R)) ko(nom + ' : la correction annonce S = ' + mS[1] + ', les racines sont ' + liste(R));
        return;
      }
      b.split('\\iff').forEach(function (cote) {
        var parts = cote.split('\\ \\text{ou}\\ '), toutes = [];
        if (parts.length === 1) {
          var M = membres(cote);
          if (!M) return ko(nom + ' : égalité illisible « ' + cote + ' »');
          if (egaux(M.L, M.R)) return;                                   // une égalité vraie pour tout x
          if (!R) return ko(nom + ' : égalité fausse « ' + cote + ' »');
        }
        for (var k = 0; k < parts.length; k++) {
          var r = racines(parts[k]);
          if (!r) return ko(nom + ' : équation illisible ou fausse « ' + parts[k] + ' »');
          toutes = toutes.concat(r);
        }
        if (!memeListe(sansDouble(toutes), R)) ko(nom + ' : la ligne « ' + cote.trim() + ' » a pour solutions ' + liste(sansDouble(toutes)) + ', l\'énoncé ' + liste(R));
      });
    });
  });
  var fin = q.etapes[q.etapes.length - 1];
  if (!/^<b>.*<\/b>/.test(fin)) ko(nom + ' : la dernière ligne de la correction doit être en gras');
  return vuS;
}

var N = 1500, vf = { vrai: 0, faux: 0 }, nSol = [0, 0, 0], combienSol = [0, 0, 0], places = [0, 0, 0, 0];
for (var p = 1; p <= 4; p++) for (var g = 0; g < N; g++) {
  var q = G.genere(MathsAlea(p * 7919 + g), p);
  var tout = q.enonce + '|' + (q.tex || '') + '|' + (q.etapes || []).join('|') + '|' + (q.choix || []).join('|') + '|' + (q.indices || []).join('|') + '|' + (q.reponse === undefined ? '' : q.reponse);
  if (/undefined|NaN|\[object|\+ -|- -|\+-|--|1x|\(0x|[^\d]0x/.test(tout)) ko('P' + p + ' texte douteux : ' + tout.slice(0, 200));
  if (!q.etapes || !q.etapes.length || !q.indices || !q.indices.length || !q.duree) { ko('P' + p + ' correction, indices ou durée manquants'); continue; }
  var nom = 'P' + p + ' ' + txt((q.tex || '') + ' ' + q.enonce).slice(0, 70);
  var mEq = /Combien vaut/.test(q.enonce) ? null : /L'équation \\\((.*?)\\\)/.exec(q.enonce) || /Combien de solutions l'équation \\\((.*?)\\\)/.exec(q.enonce);
  var estEq = q.type === 'intervalle' || /ensemble des solutions/.test(q.enonce) || !!mEq;
  var eqTex = estEq ? (mEq ? mEq[1] : q.tex) : null, R = null;
  if (estEq) {
    R = racines(eqTex);
    if (!R) { ko(nom + ' : équation illisible ' + eqTex); continue; }
    var forme = /^(.*)\^2 (?:- \d+ = 0|\+ \d+ = 0|= -?\d+)$/.exec(eqTex);
    if (!forme) ko(nom + ' : l\'équation n\'a pas la forme (…)² = K');
    var parenthese = /\)\^2/.test(eqTex), entiers = R.every(function (v) { return Math.abs(v - Math.round(v)) < 1e-9; });
    var rationnels = R.every(function (v) { return [1, 2, 3, 4, 5].some(function (d) { return Math.abs(v * d - Math.round(v * d)) < 1e-9; }); });
    if (p === 1 && (!/^x\^2 /.test(eqTex) || !entiers)) ko(nom + ' : au palier 1, x² et des solutions entières');
    if (p <= 2 && parenthese) ko(nom + ' : pas de parenthèse avant le palier 3');
    if (p === 3 && !parenthese) ko(nom + ' : au palier 3, le carré est celui d\'une parenthèse');
    if (p <= 3 && !rationnels) ko(nom + ' : pas de racine carrée avant le palier 4');
    if (!corrections(nom, q, R)) ko(nom + ' : la correction ne donne pas S');
    var c = txt(q.etapes.join(' '));
    if (R.length === 2 && !/produit est nul/.test(c)) ko(nom + ' : la règle du produit nul doit être écrite');
    if (R.length === 2 && !/factorise/.test(c)) ko(nom + ' : la correction doit factoriser');
    if (R.length === 2 && /\[\(/.test(q.etapes.join('')) !== parenthese) ko(nom + ' : les crochets vont avec la parenthèse, et seulement avec elle');
    if (R.length === 0 && !/jamais négatif/.test(c)) ko(nom + ' : « un carré n\'est jamais négatif » doit être écrit');
    if (R.length === 1 && !/seulement si/.test(c)) ko(nom + ' : le carré nul doit être expliqué');
    if (R.length === 2 && !parenthese && !/négative/.test(c)) ko(nom + ' : la solution négative doit être rappelée');
  } else if (corrections(nom, q, null)) ko(nom + ' : un S inattendu');

  if (q.type === 'intervalle') {
    compte(R.length === 2 ? (rationnels ? (entiers ? (parenthese ? 'parenthèse' : 'x² = n²') : (parenthese ? 'parenthèse' : 'fractions')) : '±√k') : R.length === 1 ? 'carré nul' : 'impossible');
    if (R.length !== 2 && parenthese) compte(R.length ? 'carré nul avec parenthèse' : 'impossible avec parenthèse');
    nSol[R.length]++;
    var pts = (q.morceaux || [{ a: NaN }]).map(function (mo) { if (mo.a !== mo.b || mo.oa || mo.ob) ko(nom + ' : S doit être un ensemble de points'); return mo.a; });
    if (!q.morceaux || !memeListe(tri(pts), R)) ko(nom + ' : S = ' + q.reponse + ' alors que les racines sont ' + liste(R));
    if (!MathsReponse.valide(q, q.reponse).ok) ko(nom + ' : la réponse attendue « ' + q.reponse + ' » est refusée');
    if (/\d [+−] √/.test(q.reponse)) ko(nom + ' : « m ± √k » ne doit pas être à saisir');
    if (R.length === 0 && (!MathsReponse.valide(q, 'aucune solution').ok || MathsReponse.valide(q, '{0}').ok)) ko(nom + ' : ∅ mal lu');
    if (R.length === 2) {
      var bouts = q.reponse.replace(/^\{|\}$/g, '').split(' ; ');
      if (bouts.length !== 2) ko(nom + ' : réponse mal écrite ' + q.reponse);
      if (!MathsReponse.valide(q, '{' + bouts[1] + ';' + bouts[0] + '}').ok) ko(nom + ' : les mêmes solutions dans l\'autre ordre sont refusées');
      bouts.forEach(function (b) { if (MathsReponse.valide(q, '{' + b + '}').ok) ko(nom + ' : la réponse amputée « {' + b + '} » est acceptée'); });
    }
    if (R.length === 1 && MathsReponse.valide(q, '{' + q.reponse.replace(/[{}]/g, '') + ' ; ' + (R[0] + 1) + '}').ok) ko(nom + ' : une solution en trop est acceptée');
  } else if (q.type === 'qcm' && /Combien de solutions/.test(q.enonce)) {
    compte('combien'); combienSol[R.length]++;
    if (q.choix.join('|') !== 'Aucune|Une seule|Deux') ko(nom + ' : choix inattendus');
    if (q.correct !== R.length) ko(nom + ' : ' + R.length + ' solution(s), mais la réponse annoncée est « ' + q.choix[q.correct] + ' »');
  } else if (q.type === 'qcm' && /forme factorisée/.test(q.enonce)) {
    compte('forme factorisée');
    var F = expr(q.tex), bons = 0;
    if (!F || !/^.*\^2 - \d+$/.test(q.tex)) { ko(nom + ' : expression illisible'); continue; }
    if (p <= 2 && /\)\^2/.test(q.tex) || p === 3 && !/\)\^2/.test(q.tex)) ko(nom + ' : parenthèse hors de son palier');
    q.choix.forEach(function (ch, i) {
      var f = expr(ch.replace(/^\\\(|\\\)$/g, ''));
      if (!f) return ko(nom + ' : choix illisible ' + ch);
      var ok = egaux(f, F); if (ok) bons++;
      if (ok !== (i === q.correct)) ko(nom + ' : ' + ch + (ok ? ' est égal' : ' n\'est pas égal') + ' à l\'expression, mais ' + (i === q.correct ? 'est annoncé juste' : 'ne l\'est pas'));
      if (q.choix.indexOf(ch) !== i) ko(nom + ' : deux choix identiques');
    });
    if (bons !== 1 || q.choix.length !== 4) ko(nom + ' : ' + bons + ' bon(s) choix sur ' + q.choix.length);
    places[q.correct]++;
  } else if (q.type === 'qcm' && /ensemble des solutions/.test(q.enonce)) {
    compte('m ± √k (QCM)');
    if (rationnels || !parenthese) ko(nom + ' : ce QCM est réservé aux solutions m ± √k');
    var bons2 = 0;
    q.choix.forEach(function (ch, i) {
      var E = ensembleTex(ch.replace(/^\\\(|\\\)$/g, ''));
      if (!E) return ko(nom + ' : ensemble illisible ' + ch);
      var ok = memeListe(E, R); if (ok) bons2++;
      if (ok !== (i === q.correct)) ko(nom + ' : ' + ch + (ok ? ' est' : ' n\'est pas') + ' l\'ensemble des racines, mais ' + (i === q.correct ? 'est annoncé juste' : 'ne l\'est pas'));
      if (q.choix.indexOf(ch) !== i) ko(nom + ' : deux choix identiques');
    });
    if (bons2 !== 1 || q.choix.length !== 4) ko(nom + ' : ' + bons2 + ' bon(s) choix sur ' + q.choix.length);
  } else if (q.type === 'vraifaux' && estEq) {
    compte('vrai/faux solutions'); vf[q.correct === 0 ? 'vrai' : 'faux']++;
    var m2 = /a pour solutions \\\((.*?)\\\) et \\\((.*?)\\\)\.$/.exec(q.enonce), m1 = /a pour seule solution \\\((.*?)\\\)\.$/.exec(q.enonce), vrai;
    if (m2) vrai = memeListe(tri([expr(m2[1])(0), expr(m2[2])(0)]), R);
    else if (m1) vrai = memeListe([expr(m1[1])(0)], R);
    else if (/n'a aucune solution\.$/.test(q.enonce)) vrai = R.length === 0;
    else { ko(nom + ' : affirmation non reconnue'); continue; }
    if ((q.correct === 0) !== vrai) ko(nom + ' : affirmation mal jugée (racines ' + liste(R) + ')');
    if (!new RegExp(vrai ? '^<b>Vrai' : '^<b>Faux').test(q.etapes[0])) ko(nom + ' : la correction ne dit pas ' + (vrai ? 'vrai' : 'faux'));
  } else if (q.type === 'vraifaux') {
    compte('vrai/faux égalité'); vf[q.correct === 0 ? 'vrai' : 'faux']++;
    var M = membres(q.tex);
    if (!M) { ko(nom + ' : égalité illisible'); continue; }
    if ((q.correct === 0) !== egaux(M.L, M.R)) ko(nom + ' : égalité mal jugée');
    if (!new RegExp(q.correct === 0 ? '^<b>Vrai' : '^<b>Faux').test(q.etapes[0])) ko(nom + ' : la correction contredit la réponse');
  } else if (q.type === 'nombre' && /Combien vaut \\\(k\\\)/.test(q.enonce)) {
    compte('k manquant');
    var mk = /solutions \\\((-?\d+)\\\) et \\\((-?\d+)\\\)/.exec(q.enonce);
    if (!mk || +mk[1] !== -mk[2] || q.reponse !== mk[1] * mk[1]) ko(nom + ' : k = ' + q.reponse + ' ne convient pas');
    if (!MathsReponse.valide(q, String(q.reponse)).ok) ko(nom + ' : réponse refusée');
  } else if (q.type === 'nombre' && /\\ldots/.test(q.tex || '')) {
    compte('nombre manquant');
    if (p > 2) ko(nom + ' : nombre manquant hors des paliers 1 et 2');
    var conv = [];
    for (var v = 1; v <= 150; v++) { var Mv = membres(q.tex.replace(/\\ldots ?/g, String(v))); if (Mv && egaux(Mv.L, Mv.R)) conv.push(v); }
    if (conv.length !== 1 || conv[0] !== q.reponse) ko(nom + ' : le nombre qui complète l\'égalité est ' + conv.join(', ') + ', annoncé ' + q.reponse);
    if (!MathsReponse.valide(q, String(q.reponse)).ok) ko(nom + ' : réponse refusée');
  } else ko(nom + ' : énoncé non reconnu (' + q.type + ')');
}
[0, 1, 2].forEach(function (n) {
  if (nSol[n] < 100) ko('seulement ' + nSol[n] + ' équations à résoudre ayant ' + n + ' solution(s)');
  if (combienSol[n] < 40) ko('« combien de solutions » : la réponse ' + n + ' tirée ' + combienSol[n] + ' fois seulement');
});
if (vf.vrai < 60 || vf.faux < 60) ko('vrai/faux déséquilibré : ' + vf.vrai + ' vrais, ' + vf.faux + ' faux');
if (places.some(function (n) { return n < 20; })) ko('la bonne forme factorisée est toujours à la même place : ' + places.join(', '));
['x² = n²', 'fractions', 'parenthèse', '±√k', 'carré nul', 'impossible', 'carré nul avec parenthèse', 'impossible avec parenthèse', 'combien', 'forme factorisée',
 'm ± √k (QCM)', 'vrai/faux solutions', 'vrai/faux égalité', 'k manquant', 'nombre manquant'].forEach(function (k) { if (!cpt[k]) ko('forme jamais tirée : ' + k); });

print(Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', '));
if (err.length) { print('ÉCHECS :'); err.forEach(function (m) { print('  - ' + m); }); }
else print(4 * N + ' ÉNONCÉS : CHAQUE ENSEMBLE ANNONCÉ EST EXACTEMENT CELUI DES RACINES RETROUVÉES PAR LE DISCRIMINANT, ET {4} NE PASSE PAS POUR {−4 ; 4}');
