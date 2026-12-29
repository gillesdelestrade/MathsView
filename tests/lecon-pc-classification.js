/*
 * La leçon « La classification périodique » (2nde, physique-chimie), montée
 * avec le VRAI JSXGraph (renderer « no »).
 *
 * Tout ce que la figure montre est relu et REFAIT à côté, avec un tableau des
 * 18 premiers éléments écrit ici (symbole, période, colonne) et un remplissage
 * des sous-couches refait ici.
 *   Le tableau — chaque case est à sa place : même ordonnée que le numéro de
 *   sa période, même abscisse que l'en-tête de sa colonne ; le numéro écrit
 *   dans la case est son Z.
 *   Volet 1 — les éléments arrivent dans l'ordre des Z, une période entière à
 *   la fois (2, 10, 18) ; la formule électronique affichée est celle du
 *   dernier posé ; les en-têtes de colonnes n'apparaissent qu'à leur étape ;
 *   bloc s = dernière sous-couche s (6 cases), bloc p = 12 cases.
 *   Volet 2 — la case cherchée reste vide jusqu'au résultat, et une seule
 *   case se remplit, la bonne. Formule électronique refaite ; période = plus
 *   grand n ; colonne = électrons de valence (+ 10 dans le bloc p ; hélium à
 *   part) ; dans l'autre sens Z = somme des électrons ; les cadres entourent
 *   la bonne ligne et la bonne colonne.
 *   Volet 3 — les cases allumées sont exactement celles de la famille
 *   (l'hydrogène n'est pas un alcalin) ; les formules affichées ont le nombre
 *   d'électrons de valence annoncé, ou une couche saturée ; cations pour les
 *   alcalins, anions pour les halogènes.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/classification.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
// les exposants notés ^ : « 1s^2 2s^2 2p^2 »
function exp(h) { return String(h).replace(/<sup>/g, '^').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function fond(o) { return String(o.visProp.fillcolor).toLowerCase(); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o) + (o.mvRole === 'case' ? fond(o) : ''); }).join(','),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }

// le tableau, écrit ici : symbole → [Z, période, colonne]
var T = { H: [1, 1, 1], He: [2, 1, 18], Li: [3, 2, 1], Be: [4, 2, 2], B: [5, 2, 13], C: [6, 2, 14], N: [7, 2, 15], O: [8, 2, 16], F: [9, 2, 17], Ne: [10, 2, 18],
          Na: [11, 3, 1], Mg: [12, 3, 2], Al: [13, 3, 13], Si: [14, 3, 14], P: [15, 3, 15], S: [16, 3, 16], Cl: [17, 3, 17], Ar: [18, 3, 18], K: [19, 4, 1], Br: [35, 4, 17], I: [53, 5, 17] };
var SYM = {}; Object.keys(T).forEach(function (k) { SYM[T[k][0]] = k; });
var ORDRE = Object.keys(T).filter(function (k) { return T[k][0] <= 18; }).sort(function (a, b) { return T[a][0] - T[b][0]; });
function config(Z) { var r = Z, o = []; [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]].forEach(function (c) { var n = Math.min(r, c[1]); r -= n; if (n) o.push(c[0] + '^' + n); }); return o.join(' '); }
// une formule lue : { Z, n (couche de valence), valence, derniere }
function lire(f) {
  var Z = 0, n = 0, par = {}, der = '';
  f.split(' ').forEach(function (m) { var x = /^(\d)([sp])\^(\d)$/.exec(m); if (!x) { Z = NaN; return; } Z += +x[3]; n = Math.max(n, +x[1]); par[x[1]] = (par[x[1]] || 0) + +x[3]; der = x[2]; });
  return { Z: Z, n: n, valence: par[n], derniere: der };
}

var volets = H.parClasse('cla-volet'), places = H.parClasse('cla-place'), familles = H.parClasse('cla-famille');
if (volets.length !== 3 || places.length < 5 || familles.length !== 3) ko('3 volets, au moins 5 recherches et 3 familles attendus');

// les cases visibles : chacune à sa place, avec son numéro ; renvoie { symboles écrits, cases }
function tableau(nom) {
  var ent = {}, per = {};
  vus('entete').forEach(function (t) { ent[+strip(t.plaintext)] = t.X(); });
  vus('periode').forEach(function (t) { per[+strip(t.plaintext)] = t.Y(); });
  var ecrits = [];
  vus('case').forEach(function (c) {
    var sym = SYM[c.mvZ], t = T[sym];
    if (!t) { ko(nom + 'case d\'un élément inconnu (Z = ' + c.mvZ + ')'); return; }
    if (ent[t[2]] !== undefined && Math.abs(ent[t[2]] - c.mvX) > 0.5) ko(nom + sym + ' n\'est pas sous l\'en-tête de la colonne ' + t[2]);
    if (per[t[1]] !== undefined && Math.abs(per[t[1]] - c.mvY) > 0.5) ko(nom + sym + ' n\'est pas sur la ligne de la période ' + t[1]);
    if (ent[t[2]] === undefined && vus('entete').length) ko(nom + 'pas d\'en-tête pour la colonne ' + t[2]);
    var xs = c.dataX, ys = c.dataY;
    if (Math.abs((Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2 - c.mvX) > 0.5 || Math.abs((Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2 - c.mvY) > 0.5) ko(nom + 'la case de ' + sym + ' n\'est pas dessinée à sa place');
  });
  vus('symbole').forEach(function (o) {
    var sym = strip(o.plaintext);
    if (SYM[o.mvZ] !== sym) ko(nom + 'la case Z = ' + o.mvZ + ' porte le symbole ' + sym);
    if (!vus('case').some(function (c) { return c.mvZ === o.mvZ; })) ko(nom + sym + ' est écrit hors d\'une case');
    var num = vus('numero').filter(function (x) { return x.mvZ === o.mvZ; })[0];
    if (!num || +strip(num.plaintext) !== T[sym][0]) ko(nom + 'le numéro atomique de ' + sym + ' est mal écrit');
    ecrits.push(sym);
  });
  if (vus('numero').length !== ecrits.length) ko(nom + 'un numéro atomique est écrit dans une case vide');
  // deux cases ne se recouvrent jamais ; les colonnes vont de gauche à droite, les périodes de haut en bas
  var C = vus('case');
  C.forEach(function (a) { C.forEach(function (b2) {
    if (a === b2) return; var ta = T[SYM[a.mvZ]], tb = T[SYM[b2.mvZ]];
    if (ta[2] < tb[2] && !(a.mvX < b2.mvX - 40)) ko(nom + 'les colonnes ' + ta[2] + ' et ' + tb[2] + ' se chevauchent ou sont inversées');
    if (ta[1] < tb[1] && !(a.mvY > b2.mvY + 30)) ko(nom + 'les périodes ' + ta[1] + ' et ' + tb[1] + ' se chevauchent ou sont inversées');
  }); });
  return ecrits;
}

/* --- Volet 1 : comment le tableau est rangé ------------------------------------------ */
volets[0].onclick();
(function () {
  var nom = '[rangement] ', N = H.steps.length, attendus = [0, 2, 10, 18];
  if (N !== 7) { ko(nom + '7 étapes attendues, ' + N + ' trouvées'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var E = tableau(nom + 'étape ' + n + ' : '), nb = attendus[Math.min(n, 3)];
    if (E.length !== nb || E.some(function (x, i) { return ORDRE.indexOf(x) < 0 || ORDRE.indexOf(x) >= nb; })) ko(nom + 'étape ' + n + ' : ' + E.length + ' éléments posés au lieu des ' + nb + ' premiers');
    if (vus('case').length !== nb) ko(nom + 'étape ' + n + ' : ' + vus('case').length + ' cases dessinées pour ' + nb + ' éléments');
    if (n >= 1 && n <= 3) {
      var a = lu('ligne-a'), dern = ORDRE[nb - 1];
      if (!a || a.indexOf('Z = ' + nb + ' ') !== 0 || a.indexOf(' ' + dern + ' : ' + config(nb)) < 0) ko(nom + 'étape ' + n + ' : formule du dernier élément posé — ' + a);
      if (vus('periode').length !== n) ko(nom + 'étape ' + n + ' : ' + vus('periode').length + ' numéros de période affichés');
      if (!/saturée/.test(lu('ligne-b') || '')) ko(nom + 'étape ' + n + ' : la fin de période n\'est pas expliquée');
    }
    if ((vus('entete').length > 0) !== (n >= 5)) ko(nom + 'étape ' + n + ' : les numéros de colonne apparaissent à l\'étape 5');
    if (n >= 5 && vus('entete').map(function (t) { return strip(t.plaintext); }).join(',') !== '1,2,13,14,15,16,17,18') ko(nom + 'colonnes attendues : 1, 2, 13 à 18');
    var teintes = {}; vus('case').forEach(function (c) { (teintes[fond(c)] = teintes[fond(c)] || []).push(SYM[c.mvZ]); });
    if (n < 6) { if (Object.keys(teintes).length > 1) ko(nom + 'étape ' + n + ' : les blocs sont coloriés trop tôt'); }
    else {
      var gr = Object.keys(teintes).map(function (k) { return teintes[k]; });
      if (gr.length !== 2) { ko(nom + 'deux blocs attendus'); continue; }
      gr.forEach(function (g) {
        var ders = g.map(function (x) { return lire(config(T[x][0])).derniere; });
        if (ders.some(function (d) { return d !== ders[0]; })) ko(nom + 'un bloc mélange des éléments s et p');
        if (g.length !== (ders[0] === 's' ? 6 : 12)) ko(nom + 'le bloc ' + ders[0] + ' a ' + g.length + ' cases');
      });
      if (!/Bloc s : colonnes 1 et 2, et l'hélium .* Bloc p : colonnes 13 à 18/.test(lu('ligne-c') || '')) ko(nom + 'la ligne des blocs manque');
    }
    if ((lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : le bilan n\'arrive qu\'à la fin');
  }
  rejeu(nom, 3); rejeu(nom, N);
})();

/* --- Volet 2 : de la place à la formule, et inversement ------------------------------ */
volets[1].onclick();
var n2 = 0, sens = {};
places.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[' + lab + '] ', N = H.steps.length;
  var m1 = /^la place de ([A-Z][a-z]?) \(Z = (\d+)\)$/.exec(lab), m2 = /^l'élément : période (\d), colonne (\d+)$/.exec(lab), sym, t;
  if (m1) { sym = m1[1]; if (!T[sym] || T[sym][0] !== +m1[2]) { ko(nom + 'Z ne va pas avec le symbole'); return; } }
  else if (m2) { sym = ORDRE.filter(function (k) { return T[k][1] === +m2[1] && T[k][2] === +m2[2]; })[0]; if (!sym) { ko(nom + 'aucun élément dans cette case'); return; } }
  else { ko(nom + 'pastille illisible'); return; }
  t = T[sym]; n2++; sens[m1 ? 'place' : 'element'] = 1;
  var Z = t[0], per = t[1], colonne = t[2], f = config(Z), L = lire(f);
  // ce que le raisonnement doit trouver, refait ici à partir de la seule formule
  var colCalc = Z === 2 ? 18 : L.derniere === 's' ? L.valence : 10 + L.valence;
  if (L.n !== per || colCalc !== colonne) ko(nom + 'la formule ' + f + ' ne mène pas à la case du tableau');
  if (N !== 5) { ko(nom + '5 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var E = tableau(nom + 'étape ' + n + ' : ');
    if (vus('case').length !== 18) ko(nom + 'étape ' + n + ' : le tableau doit montrer ses 18 cases');
    if (n < 4 && E.length) ko(nom + 'étape ' + n + ' : la réponse (' + E.join(' ') + ') est écrite avant le résultat');
    if (n >= 4 && (E.length !== 1 || E[0] !== sym)) ko(nom + 'étape ' + n + ' : la case remplie est ' + E.join(' ') + ' au lieu de ' + sym);
    var teintees = vus('case').filter(function (c) { return fond(c) !== '#ffffff'; });
    if (teintees.some(function (c) { return SYM[c.mvZ] !== sym; }) || teintees.length !== (m2 || n >= 4 ? 1 : 0)) ko(nom + 'étape ' + n + ' : mauvaise case coloriée');
    var titre = lu('titre') || '';
    if (m2 && n < 4 && [lu('titre'), lu('legende'), lu('ligne-a'), lu('ligne-b'), lu('ligne-c'), strip(H.panneau())].join(' ').match(new RegExp('\\b' + sym + '\\b|Z = ' + Z + '\\b'))) ko(nom + 'étape ' + n + ' : l\'élément cherché est dévoilé');
    if (m1 && titre.indexOf('(Z = ' + Z + ')') < 0) ko(nom + 'le titre ne donne pas Z');
    if (m2 && titre.indexOf(per + '^e période, colonne ' + colonne) < 0) ko(nom + 'le titre ne donne pas la case');
    var A = lu('ligne-a'), B = lu('ligne-b'), Cc = lu('ligne-c'), D = lu('ligne-d');
    if ((A !== null) !== (n >= 1) || (B !== null) !== (n >= 2) || (Cc !== null) !== (n >= 3) || (D !== null) !== (n >= 4)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    var cl = vus('cadre-ligne')[0], cc = vus('cadre-colonne')[0];
    if (!!cl !== (n >= (m1 ? 2 : 1)) || !!cc !== (n >= (m1 ? 3 : 2))) ko(nom + 'étape ' + n + ' : les cadres ne suivent pas le raisonnement');
    var laCase = vus('case').filter(function (c) { return SYM[c.mvZ] === sym; })[0];
    function dedans(o, c, seul) {
      var x0 = Math.min.apply(null, o.dataX), x1 = Math.max.apply(null, o.dataX), y0 = Math.min.apply(null, o.dataY), y1 = Math.max.apply(null, o.dataY);
      var pris = vus('case').filter(function (k) { return k.mvX > x0 && k.mvX < x1 && k.mvY > y0 && k.mvY < y1; });
      return pris.indexOf(c) >= 0 && pris.every(function (k) { return T[SYM[k.mvZ]][seul] === T[sym][seul]; }) && pris.length === ORDRE.filter(function (k) { return T[k][seul] === T[sym][seul]; }).length;
    }
    if (cl && !dedans(cl, laCase, 1)) ko(nom + 'le cadre de la période n\'entoure pas la période ' + per);
    if (cc && !dedans(cc, laCase, 2)) ko(nom + 'le cadre de la colonne n\'entoure pas la colonne ' + colonne);
    if (m1) {
      if (A !== null && A !== sym + ' (Z = ' + Z + ') : ' + f) ko(nom + 'formule électronique : ' + A);
      if (B !== null && B !== 'Couche de valence : n = ' + L.n + ' → ' + L.n + (L.n === 1 ? '^re' : '^e') + ' période') ko(nom + 'période : ' + B);
      if (Cc !== null && (Cc.indexOf(s(L.valence, 'électron') + ' de valence') !== 0 || !new RegExp('→ colonne ' + colCalc + '( |$)').test(Cc))) ko(nom + 'colonne : ' + Cc);
      if (Cc !== null && colCalc > 10 && Z !== 2 && Cc.indexOf('chiffre des unités : ' + (colCalc % 10)) < 0) ko(nom + 'le chiffre des unités n\'est pas rappelé');
      if (Cc !== null && Z === 2 && !/saturée/.test(Cc)) ko(nom + 'l\'exception de l\'hélium n\'est pas expliquée');
      if (D !== null && !new RegExp(': ' + per + '\\^r?e période, colonne ' + colonne + '$').test(D)) ko(nom + 'résultat : ' + D);
    } else {
      if (A !== null && A !== per + '^e période → couche de valence n = ' + per) ko(nom + 'couche de valence : ' + A);
      if (B !== null && B !== 'Colonne ' + colonne + ' → ' + s(colonne % 10, 'électron') + ' de valence') ko(nom + 'électrons de valence : ' + B);
      if (Cc !== null && Cc !== 'Formule électronique : ' + f) ko(nom + 'formule électronique : ' + Cc);
      var md = D !== null && /^Z = ([\d +]+) = (\d+) : (?:le |l')\S+ ([A-Z][a-z]?)$/.exec(D);
      if (D !== null && (!md || md[1].split(' + ').reduce(function (u, v) { return u + +v; }, 0) !== Z || +md[2] !== Z || md[3] !== sym || md[1] !== f.split(' ').map(function (x) { return x.split('^')[1]; }).join(' + '))) ko(nom + 'résultat : ' + D);
      if (L.valence !== colonne % 10) ko(nom + 'le chiffre des unités ne donne pas les électrons de valence');
    }
    if ((lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : le bilan n\'arrive qu\'à la fin');
    if (n === N && strip(H.panneau()).indexOf(strip(role('ligne-d')[0].plaintext)) < 0) ko(nom + 'le panneau ne reprend pas le résultat');
    if (n < 4 && /période, colonne \d+(?!.*\?)/.test(strip(H.panneau()).split('Le résultat')[1] || '')) ko(nom + 'le panneau donne le résultat trop tôt');
  }
  rejeu(nom, 2); rejeu(nom, N);
});
if (!sens.place || !sens.element) ko('volet 2 : les deux sens doivent être proposés');
if (!places.some(function (c) { return /de He /.test(c.textContent); })) ko('volet 2 : le cas de l\'hélium doit être proposé');

/* --- Volet 3 : les familles ---------------------------------------------------------- */
volets[2].onclick();
var FAM = { 'les alcalins': { col: 1, sauf: 'H', valence: 1, signe: '+' }, 'les halogènes': { col: 17, valence: 7, signe: '−' }, 'les gaz nobles': { col: 18, sature: true } };
familles.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[' + lab + '] ', F = FAM[lab], N = H.steps.length;
  if (!F) { ko(nom + 'famille inconnue'); return; }
  var membres = Object.keys(T).filter(function (k) { return T[k][2] === F.col && k !== F.sauf; }).sort();
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var E = tableau(nom + 'étape ' + n + ' : ');
    var allumes = vus('case').filter(function (c) { return fond(c) !== '#ffffff'; }).map(function (c) { return SYM[c.mvZ]; }).sort();
    if (n === 0 ? allumes.length : allumes.join() !== membres.join()) ko(nom + 'étape ' + n + ' : cases allumées ' + allumes.join(' ') + ' au lieu de ' + membres.join(' '));
    ORDRE.forEach(function (k) { if (E.indexOf(k) < 0) ko(nom + 'étape ' + n + ' : ' + k + ' manque dans le tableau'); });
    E.forEach(function (k) { if (T[k][0] > 18 && membres.indexOf(k) < 0) ko(nom + 'étape ' + n + ' : ' + k + ' n\'appartient pas à cette famille'); });
    var fa = lu('famille'), fv = lu('famille-valence'), ff = lu('famille-formules'), fp = lu('famille-propriete');
    if ((fa !== null) !== (n >= 1) || (fv !== null) !== (n >= 2) || (ff !== null) !== (n >= 2) || (fp !== null) !== (n >= 3)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    if (fa !== null && fa.toLowerCase().indexOf(lab + ' : colonne ' + F.col) !== 0) ko(nom + 'famille : ' + fa);
    if (fa !== null && F.sauf && !/sauf l'hydrogène/.test(fa)) ko(nom + 'l\'hydrogène doit être exclu');
    if (ff !== null) {
      var lues = ff.split(' · ');
      if (lues.length !== membres.filter(function (k) { return T[k][0] <= 18; }).length) ko(nom + 'il manque une formule électronique');
      lues.forEach(function (x) {
        var mm = /^([A-Z][a-z]?) : (.+)$/.exec(x); if (!mm || membres.indexOf(mm[1]) < 0) { ko(nom + 'formule d\'un élément étranger à la famille : ' + x); return; }
        if (mm[2] !== config(T[mm[1]][0])) ko(nom + 'formule de ' + mm[1] + ' : ' + mm[2]);
        var Lx = lire(mm[2]);
        if (F.sature ? Lx.valence !== (Lx.n === 1 ? 2 : 8) : Lx.valence !== F.valence) ko(nom + mm[1] + ' n\'a pas la couche de valence annoncée');
      });
      if (F.sature ? !/saturée/.test(fv) : fv !== s(F.valence, 'électron') + ' de valence') ko(nom + 'électrons de valence : ' + fv);
    }
    if (fp !== null && F.signe) {
      var ions = fp.match(/[A-Z][a-z]?\^[+−]/g) || [];
      if (!ions.length || ions.some(function (i) { var p = i.split('^'); return membres.indexOf(p[0]) < 0 || p[1] !== F.signe; })) ko(nom + 'ions de la famille : ' + fp);
      if (fp.indexOf(F.signe === '+' ? 'cations' : 'anions') < 0) ko(nom + 'cations ou anions ?');
    }
    if (fp !== null && !F.signe && /\^[+−]/.test(fp)) ko(nom + 'les gaz nobles ne donnent pas d\'ions');
    if ((lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : le bilan n\'arrive qu\'à la fin');
  }
  if (F.sature && /même nombre d'électrons de valence/.test(lu('ligne1'))) ko(nom + 'l\'hélium n\'a pas autant d\'électrons de valence que le néon');
  rejeu(nom, 2); rejeu(nom, N);
});

H.sain('leçon', ko);
if (erreursConsole.length) ko('erreur console : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('La classification périodique : rangement vérifié (2, 10, 18 éléments, cases à leur place, blocs s et p), ' + n2 + ' recherches refaites (formule, période, colonne, Z), 3 familles vérifiées, rejeu vérifié.');
