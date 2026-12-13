/*
 * La leçon « Image et antécédents par le calcul » (2nde), montée avec le VRAI
 * JSXGraph (renderer « no »).
 *
 * La fonction est relue DEUX fois, sans le module qui l'a écrite : depuis son
 * expression (analyseur de fractions empilées, racines, parenthèses) et depuis
 * les étiquettes de ses opérations, composées une à une — les deux doivent
 * coïncider, ligne par ligne.
 *
 * L'IMAGE. Chaque nombre de la colonne qui descend est recalculé ici ; chaque
 * ligne du calcul écrit au panneau — où ce qui est calculé est remplacé par
 * son résultat — est relue et doit valoir f(a) : un « −3² » à la place de
 * « (−3)² » ne passerait pas. Une valeur interdite doit s'arrêter sur
 * « impossible » et conclure que le nombre n'a pas d'image.
 *
 * LES ANTÉCÉDENTS. Les solutions de f(x) = k sont cherchées ici par balayage
 * numérique (changements de signe et minimums qui touchent 0), sans rien
 * savoir du programme : leur nombre et leurs valeurs doivent être exactement
 * ceux que la leçon annonce — deux, un ou aucun. À chaque niveau de la
 * remontée, chaque nombre affiché, poussé à travers les opérations restantes,
 * doit redonner k ; chaque équation écrite au panneau doit être vraie pour
 * chaque antécédent ; l'étiquette de chaque flèche qui remonte doit défaire
 * l'opération d'en face. Rien n'est montré avant son étape, le rejeu redonne
 * le même écran.
 */
load('tests/lecon-pc-grandeurs-decor.js');
load('tests/lecon-programmes-decor.js');
load('js/programmes-base.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/2nde/fonctions-image-antecedents.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;

function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function visibles(r) { return role(r).filter(vu); }
function lignes() {
  var out = [], re = /<div class="eq-line-note">([\s\S]*?)<\/div><div class="eq-line( eq-sol)?">([\s\S]*?)<\/div>/g, m, h = H.parClasse('eq-lines')[0].innerHTML;
  while ((m = re.exec(h))) out.push({ pq: m[1], fin: !!m[2], h: m[3] });
  return out;
}
function etat() {
  return [H.parClasse('eq-lines')[0].innerHTML, H.panneau(), H.parClasse('eq-note')[0].innerHTML,
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
var OU = '<span class="pg-ou">ou</span>';
function modeActif() {
  var b = H.parClasse('pg-mode');
  if (b.filter(function (x) { return x.className.indexOf('active') >= 0; }).length !== 1) ko('un seul mode doit être allumé');
  return b[0].className.indexOf('active') >= 0 ? 'image' : 'antec';
}
function fr(v) { return String(v).replace('-', '−'); }
var inX = H.parClasse('pg-x')[0];
if (!inX || H.parClasse('pg-mode').length !== 2) ko('deux modes et une saisie attendus');
var n = { image: 0, antec: 0 }, vus = { interdit: 0, zero: 0, un: 0, deux: 0, carreNeg: 0, inverseNul: 0, racineNeg: 0, irrationnel: 0, fraction: 0, parNeg: 0 };

/* La fonction, relue depuis la colonne de gauche : G[i] après i opérations. */
function machine(nom) {
  var ex = visibles('expr'), ops = visibles('operation');
  if (ex.length < 2 || ops.length !== ex.length - 1) { ko(nom + 'la colonne des opérations est incomplète'); return null; }
  var G = [function (x) { return x; }], O = [];
  for (var i = 1; i < ex.length; i++) {
    var e = lireEtiquette(ops[i - 1].plaintext);
    if (!e || !e.f) { ko(nom + 'opération illisible : ' + strip(ops[i - 1].plaintext)); return null; }
    O.push(e.f);
    G.push((function (g, f) { return function (x) { return f(g(x)); }; })(G[i - 1], e.f));
  }
  ex.forEach(function (o, i) {
    var a = lireExpr(o.plaintext);
    if (!a || !memeFonction(a.f, G[i])) ko(nom + 'ligne ' + i + ' : « ' + strip(o.plaintext) + ' » n\'est pas le résultat des ' + i + ' premières opérations');
    if (i > 0 && !(o.Y() < ex[i - 1].Y() - 30)) ko(nom + 'les opérations se lisent de haut en bas');
    if (o.Y() < 20 || o.Y() > 460) ko(nom + 'une ligne sort de la figure');
  });
  var form = lireExpr(H.parClasse('eq-form-txt')[0].innerHTML.replace('f(x) = ', ''));
  if (!form || !memeFonction(form.f, G[G.length - 1])) ko(nom + 'l\'expression de l\'énoncé n\'est pas celle de la figure');
  return { G: G, O: O, n: O.length, rangY: ex.map(function (o) { return o.Y(); }) };
}

function verifierImage(a, attendu) {
  var nom = ' [image de ' + a + ' par ' + strip(H.parClasse('eq-form-txt')[0].innerHTML) + '] ';
  inX.value = String(a); inX.onchange();
  if (modeActif() !== 'image') return ko(nom + 'mode image attendu');
  n.image++;
  H.remiseAZero(); board.update();
  var M = machine(nom); if (!M) return;
  var F = M.G[M.n], ya = F(a);
  if (attendu !== undefined && !memeNombre(attendu, ya)) ko(nom + 'la fonction n\'est pas celle de la table');
  if (visibles('valeur').length || visibles('descend').length || visibles('remonte').length) ko(nom + 'aucun nombre avant la première étape');
  if (lignes().length) ko(nom + 'aucun calcul écrit avant la première étape');
  var ent = role('entete')[0];
  if (strip(ent.plaintext) !== 'f(' + fr(a) + ') = ?') ko(nom + 'l\'en-tête pose la question : ' + strip(ent.plaintext));
  if (strip(H.panneau()).indexOf('… (lance l\'animation)') < 0) ko(nom + 'le panneau ne doit pas donner la réponse d\'avance');
  // où le calcul s'arrête-t-il ?
  var casse = -1;
  for (var i = 1; i <= M.n; i++) if (isNaN(M.G[i](a))) { casse = i; break; }
  var N = H.steps.length, prevu = (casse < 0 ? M.n : casse) + 2;
  if (N !== prevu) return ko(nom + N + ' étapes au lieu de ' + prevu);

  for (var k = 1; k <= N; k++) {
    H.jouer(k);
    var vals = role('valeur'), rangs = Math.min(k, N - 1);
    if (visibles('valeur').length !== rangs) { ko(nom + 'étape ' + k + ' : ' + rangs + ' nombres attendus'); continue; }
    if (visibles('descend').length !== rangs - 1 || visibles('remonte').length) ko(nom + 'étape ' + k + ' : les flèches descendent, une par opération faite');
    for (var j = 0; j < rangs; j++) {
      var t = strip(vals[j].plaintext), v = M.G[j](a);
      if (Math.abs(vals[j].Y() - M.rangY[j]) > 1e-6) ko(nom + 'le nombre ' + j + ' n\'est pas en face de son opération');
      if (isNaN(v)) { if (t !== 'impossible') ko(nom + 'ligne ' + j + ' : « impossible » attendu, « ' + t + ' » écrit'); }
      else if (!memeNombre(lireValeur(vals[j].plaintext), v)) ko(nom + 'ligne ' + j + ' : ' + t + ' au lieu de ' + v);
      else if (/,/.test(t) && t.indexOf('≈') < 0) ko(nom + 'valeur décimale non annoncée « ≈ » : ' + t);
      if (/eq-frac/.test(vals[j].plaintext)) vus.fraction++;
    }
    visibles('descend').forEach(function (o, j) {
      var e = lireEtiquette(o.plaintext);
      if (!e || !e.f || ![-3, 0.5, 2, 4].every(function (v) { return memeNombre(e.f(v), M.O[j](v)); })) ko(nom + 'l\'étiquette qui descend ne dit pas l\'opération ' + (j + 1));
    });
    if (!strip(role('legende')[0].plaintext) || !strip(H.parClasse('eq-note')[0].innerHTML)) ko(nom + 'étape ' + k + ' : légende et remarque attendues');
  }
  // le calcul écrit : chaque ligne vaut f(a)
  var L = lignes(), der = L[L.length - 1];
  if (!L.length || !der.fin || L.filter(function (l) { return l.fin; }).length !== 1) return ko(nom + 'une seule ligne de résultat, la dernière');
  if (strip(L[0].h).indexOf('f(' + fr(a) + ') = ') !== 0) ko(nom + 'la première ligne commence par f(' + a + ') =');
  if (casse < 0) {
    L.forEach(function (l, j) {
      var corps = l.h.replace('f(' + fr(a) + ') = ', '').replace(/^= /, '');
      if (j > 0 && j < L.length - 1 && !/^= /.test(strip(l.h))) ko(nom + 'une ligne de calcul commence par « = » : ' + strip(l.h));
      if (!memeNombre(lireValeur(corps), ya)) ko(nom + 'cette ligne ne vaut pas f(' + a + ') = ' + ya + ' : ' + strip(l.h));
      if (/x/.test(strip(corps))) ko(nom + 'il reste un x dans le calcul : ' + strip(l.h));
    });
    if (a < 0 && /\(−\d+\)/.test(strip(L[0].h))) vus.parNeg++;
    if (L.length < 2) ko(nom + 'au moins la substitution et le résultat');
    if (!memeNombre(lireValeur(ent.plaintext.replace('f(' + fr(a) + ') = ', '')), ya)) ko(nom + 'l\'en-tête ne donne pas f(' + a + ')');
    var P1 = strip(H.panneau());
    if (P1.indexOf('est l\'image de ' + fr(a)) < 0 || P1.indexOf(fr(a) + ' est un antécédent de') < 0) ko(nom + 'le panneau doit dire qui est l\'image et qui est un antécédent');
    if (strip(der.h).indexOf('≈') >= 0) vus.irrationnel++;
  } else {
    vus.interdit++;
    if (strip(der.h) !== fr(a) + ' n\'a pas d\'image par f') ko(nom + 'conclusion attendue : pas d\'image — ' + strip(der.h));
    if (!L.some(function (l) { return strip(l.h) === 'impossible'; })) ko(nom + 'le calcul doit s\'arrêter sur « impossible »');
    if (strip(ent.plaintext) !== fr(a) + ' n\'a pas d\'image') ko(nom + 'en-tête : ' + strip(ent.plaintext));
    if (strip(H.panneau()).indexOf('n\'a pas d\'image') < 0) ko(nom + 'le panneau doit dire que le nombre n\'a pas d\'image');
  }
  var e1 = etat(); H.jouer(N);
  if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran');
  H.sain(nom, ko);
}

function verifierAntec(k, attendus) {
  var nom = ' [antécédents de ' + k + ' par ' + strip(H.parClasse('eq-form-txt')[0].innerHTML) + '] ';
  inX.value = String(k); inX.onchange();
  if (modeActif() !== 'antec') return ko(nom + 'mode antécédents attendu');
  n.antec++;
  H.remiseAZero(); board.update();
  var M = machine(nom); if (!M) return;
  var F = M.G[M.n];
  if (visibles('valeur').length || visibles('descend').length || visibles('remonte').length) ko(nom + 'aucun nombre avant la première étape');
  if (lignes().length) ko(nom + 'aucun calcul écrit avant la première étape');
  var ent = role('entete')[0], q = ent.plaintext.split(' = ');
  var e0 = lireExpr(q.slice(0, -1).join(' = '));
  if (!e0 || !memeFonction(e0.f, F) || nbFr(strip(q[q.length - 1])) !== k) ko(nom + 'l\'en-tête pose l\'équation f(x) = ' + k + ' : ' + strip(ent.plaintext));
  // de la fin vers le début : ce qui reste à appliquer à partir du niveau i
  function reste(i) { return function (u) { var v = u; for (var j = i; j < M.n; j++) v = M.O[j](v); return v; }; }

  var N = H.steps.length, niveaux = {}, arret = false;
  for (var s = 1; s <= N; s++) {
    H.jouer(s);
    var vals = role('valeur'), montes = Math.min(s, N - 1);        // nombre de niveaux écrits, en partant du bas
    if (visibles('valeur').length !== montes) { ko(nom + 'étape ' + s + ' : ' + montes + ' niveaux attendus, ' + visibles('valeur').length + ' écrits'); continue; }
    if (visibles('remonte').length !== montes - 1 || visibles('descend').length) ko(nom + 'étape ' + s + ' : les flèches remontent, une par opération défaite');
    for (var m = 0; m < montes; m++) {
      var i = M.n - m, o = vals[i];
      if (!vu(o)) { ko(nom + 'étape ' + s + ' : le niveau ' + i + ' devrait être écrit (on remonte depuis le bas)'); continue; }
      if (Math.abs(o.Y() - M.rangY[i]) > 1e-6) ko(nom + 'le niveau ' + i + ' n\'est pas en face de son expression');
      var t = strip(o.plaintext);
      if (t === 'impossible') { niveaux[i] = []; arret = true; continue; }
      var liste = o.plaintext.split(OU).map(lireValeur);
      niveaux[i] = liste;
      liste.forEach(function (u) {
        if (isNaN(u)) return ko(nom + 'niveau ' + i + ' illisible : ' + t);
        if (!memeNombre(reste(i)(u), k)) ko(nom + 'niveau ' + i + ' : en partant de ' + u + ', les opérations restantes ne donnent pas ' + k);
      });
      if (/,/.test(t) && t.indexOf('≈') < 0) ko(nom + 'valeur décimale non annoncée « ≈ » : ' + t);
      if (/≈/.test(t)) vus.irrationnel++;
      if (/eq-frac/.test(o.plaintext)) vus.fraction++;
    }
    if (!strip(role('legende')[0].plaintext) || !strip(H.parClasse('eq-note')[0].innerHTML)) ko(nom + 'étape ' + s + ' : légende et remarque attendues');
  }
  if (!niveaux[M.n] || niveaux[M.n].length !== 1 || niveaux[M.n][0] !== k) ko(nom + 'on part du résultat ' + k + ', en bas');
  // les étiquettes qui remontent défont l'opération d'en face
  var rem = role('remonte');
  for (var j = 1; j <= M.n; j++) {
    if (!vu(rem[j - 1])) continue;
    var e = lireEtiquette(rem[j - 1].plaintext);
    if (!e) { ko(nom + 'étiquette de retour illisible : ' + strip(rem[j - 1].plaintext)); continue; }
    if (e.retourCarre) { if (!memeNombre(M.O[j - 1](-3), 9) || !memeNombre(M.O[j - 1](3), 9)) ko(nom + '« ± racine » ne défait qu\'un carré'); }
    else if (![-3, 0.5, 2, 4].every(function (v) { var w = M.O[j - 1](v); return isNaN(w) || memeNombre(e.f(w), v); })) ko(nom + 'l\'étiquette « ' + strip(rem[j - 1].plaintext) + ' » ne défait pas l\'opération ' + j);
  }

  // les antécédents, cherchés ici par balayage
  var sols = niveaux[0] || [], cherche = sols.every(function (u) { return Math.abs(u) < 140; });
  if (arret !== (sols.length === 0)) ko(nom + '« impossible » et « aucun antécédent » vont ensemble');
  if (cherche) {
    var R = racines(function (x) { return F(x) - k; }, 160);
    if (R.length !== sols.length) ko(nom + sols.length + ' antécédent(s) annoncé(s) : ' + sols.join(' ; ') + ' — le balayage en trouve ' + R.length + ' : ' + R.join(' ; '));
    else sols.slice().sort(function (u, v) { return u - v; }).forEach(function (u, i) { if (Math.abs(u - R[i]) > 1e-5) ko(nom + 'antécédent ' + u + ' annoncé, ' + R[i] + ' trouvé'); });
  }
  sols.forEach(function (u) { if (!memeNombre(F(u), k)) ko(nom + 'f(' + u + ') ne vaut pas ' + k); });
  if (attendus && (attendus.length !== sols.length || !attendus.every(function (u, i) { return memeNombre(u, sols[i]); }))) ko(nom + 'antécédents ' + sols.join(' ; ') + ' au lieu de ' + attendus.join(' ; '));
  vus[sols.length === 0 ? 'zero' : sols.length === 1 ? 'un' : 'deux']++;

  // le panneau : chaque équation est vraie pour chaque antécédent
  var L = lignes(), der = L[L.length - 1], notes = L.map(function (l) { return strip(l.pq); }).join(' | ');
  if (!der || !der.fin || L.filter(function (l) { return l.fin; }).length !== 1) return ko(nom + 'une seule ligne de résultat, la dernière');
  if (L.length !== N) ko(nom + 'une ligne par étape : ' + L.length + ' pour ' + N + ' étapes');
  L.slice(0, -1).forEach(function (l, j) {
    if (strip(l.h) === 'impossible') return;
    var eqs = l.h.split(OU), niv = M.n - j;
    if (!niveaux[niv] || eqs.length !== niveaux[niv].length) ko(nom + 'ligne ' + (j + 1) + ' : autant d\'égalités que de nombres sur la figure');
    var droites = [];
    eqs.forEach(function (eq) {
      var p = eq.split(' = '), g = lireExpr(p.slice(0, -1).join(' = ')), d = lireValeur(p[p.length - 1]);
      if (!g || isNaN(d)) return ko(nom + 'égalité illisible : ' + strip(eq));
      if (!memeFonction(g.f, M.G[niv])) ko(nom + 'ligne ' + (j + 1) + ' : le membre de gauche n\'est pas l\'expression du niveau ' + niv);
      droites.push(d);
    });
    sols.forEach(function (u) {
      var v = M.G[niv](u);
      if (!droites.some(function (d) { return memeNombre(d, v); })) ko(nom + 'ligne ' + (j + 1) + ' (' + strip(l.h) + ') : fausse pour l\'antécédent ' + u);
    });
  });
  var fin = strip(der.h), P1 = strip(H.panneau()), tete = strip(ent.plaintext);
  if (sols.length === 0) {
    if (fin !== fr(k) + ' n\'a pas d\'antécédent par f') ko(nom + 'conclusion attendue : pas d\'antécédent — ' + fin);
    if (tete !== fr(k) + ' n\'a pas d\'antécédent' || P1.indexOf('n\'a pas d\'antécédent') < 0) ko(nom + 'en-tête et panneau doivent dire qu\'il n\'y a pas d\'antécédent');
    if (/jamais négatif/.test(notes)) vus.carreNeg++;
    if (/jamais 0/.test(notes)) vus.inverseNul++;
    if (/jamais négative/.test(notes)) vus.racineNeg++;
    if (!/jamais/.test(notes)) ko(nom + 'l\'impossibilité doit être expliquée');
  } else {
    if (fin.indexOf(sols.length === 1 ? 'L\'antécédent de ' + fr(k) + ' est ' : 'Les antécédents de ' + fr(k) + ' sont ') !== 0) ko(nom + 'conclusion : ' + fin);
    var annonces = der.h.replace(/<span class="pg-prog-fin">|<\/span>$/g, '').replace(/^.*? (est|sont) /, '').split(/, | et /).map(lireValeur);
    if (annonces.length !== sols.length || !annonces.every(function (u, i) { return memeNombre(u, sols[i]); })) ko(nom + 'la conclusion ne donne pas les antécédents de la figure : ' + fin);
    var enTete = ent.plaintext.replace(/<span style="[^"]*">|<\/span>$/g, '').split(OU).map(function (x) { return lireValeur(x.replace('x = ', '')); });
    if (enTete.length !== sols.length || !enTete.every(function (u, i) { return memeNombre(u, sols[i]); })) ko(nom + 'l\'en-tête ne donne pas les antécédents : ' + tete);
    // la vérification écrite : « f(−4) = 5 »
    var pq = strip(der.pq), claims = pq.replace(/^.*? : /, '').replace(/\.$/, '').split(' et ');
    claims.forEach(function (c) {
      var mm = /^f\(.+\) (=|≈) (−?[\d,]+)$/.exec(c);
      if (!mm) ko(nom + 'vérification illisible : ' + c);
      else if (Math.abs(nbFr(mm[2]) - k) > 0.006) ko(nom + 'vérification fausse : ' + c);
    });
    if (claims.length !== sols.length) ko(nom + 'une vérification par antécédent : ' + pq);
    if (sols.length === 2 && !/Deux nombres ont pour carré/.test(notes)) ko(nom + 'deux antécédents : le carré défait en deux nombres doit être dit');
  }
  var e1 = etat(); H.jouer(N);
  if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran');
  H.sain(nom, ko);
}

/* Les exemples, contre une table écrite à la main : l'expression, des images, des antécédents. */
var S5 = Math.sqrt(5);
var TABLE = [
  ['f(x) = 2x + 3', [[-3, -3], [0, 3], [4, 11]], [[7, [2]], [0, [-1.5]], [-4, [-3.5]]]],
  ['f(x) = (x + 1)² − 4', [[-3, 0], [0, -3], [2, 5]], [[5, [-4, 2]], [-4, [-1]], [-6, []], [1, [-S5 - 1, S5 - 1]], [0, [-3, 1]]]],
  ['f(x) = −1/x + 3', [[5, 14 / 5], [0, NaN], [-2, 3.5]], [[1, [0.5]], [3, []], [5, [-0.5]], [0, [1 / 3]]]],
  ['f(x) = 1/(x² + 1)', [[2, 0.2], [0, 1], [-3, 0.1]], [[1, [0]], [0, []], [-2, []], [2, []]]],
  ['f(x) = √(2x − 5)', [[7, 3], [1, NaN], [3, 1], [5, S5]], [[3, [7]], [-3, []], [0, [2.5]], [2, [4.5]]]],
  ['f(x) = −(x − 1)²', [[4, -9], [1, 0], [-2, -9]], [[-4, [-1, 3]], [0, [1]], [2, []], [-5, [1 - S5, 1 + S5]]]]
];
var modes = H.parClasse('pg-mode');
TABLE.forEach(function (T, i) {
  var chips = H.parClasse('pg-prog');
  if (chips.length !== TABLE.length) return ko(chips.length + ' fonctions au lieu de ' + TABLE.length);
  if (chips[i].textContent !== T[0]) return ko('fonction ' + (i + 1) + ' : « ' + chips[i].textContent + ' » au lieu de « ' + T[0] + ' »');
  chips[i].onclick();
  if (chips[i].className.indexOf('active') < 0) ko('la fonction « ' + T[0] + ' » ne s\'allume pas');
  modes[0].onclick();
  if (H.parClasse('eq-entry-lab')[0].textContent !== 'Calculer l\'image de') ko('la saisie doit dire « Calculer l\'image de »');
  T[1].forEach(function (c) { verifierImage(c[0], c[1]); });
  [-9, -1, 6, 12].forEach(function (a) { verifierImage(a); });
  modes[1].onclick();
  if (H.parClasse('eq-entry-lab')[0].textContent !== 'Chercher les antécédents de') ko('la saisie doit dire « Chercher les antécédents de »');
  T[2].forEach(function (c) { verifierAntec(c[0], c[1]); });
  [-9, -1, 4, 16].forEach(function (k) { verifierAntec(k); });
});

/* Le dé : des fonctions variées ; le nombre proposé est gardé, puis d'autres sont essayés. */
var tirees = {};
for (var r = 0; r < 60; r++) {
  modes[r % 2].onclick();
  H.parClasse('eq-rand')[0].onclick();
  tirees[H.parClasse('eq-form-txt')[0].innerHTML] = 1;
  var propose = parseInt(inX.value, 10);
  if (isNaN(propose)) { ko('le dé doit proposer un nombre'); continue; }
  if (r % 2 === 0) { verifierImage(propose); verifierImage(-2); verifierImage(0); }
  else { verifierAntec(propose); verifierAntec(-3); verifierAntec(0); verifierAntec(4); }
}
if (Object.keys(tirees).length < 35) ko('le dé ne varie pas assez (' + Object.keys(tirees).length + ' fonctions sur 60)');

Object.keys(vus).forEach(function (k) { if (!vus[k]) ko('cas jamais rencontré : ' + k); });
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Image et antécédents : ' + n.image + ' images recalculées ligne à ligne (' + vus.interdit + ' valeurs interdites) et ' + n.antec +
           ' recherches d\'antécédents confrontées à un balayage numérique — ' + vus.deux + ' à deux antécédents, ' + vus.un + ' à un seul, ' + vus.zero +
           ' sans aucun (carré négatif, inverse nul, racine négative) ; chaque niveau de la remontée et chaque équation vérifiés, rejeu.');
