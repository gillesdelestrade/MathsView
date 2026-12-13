/*
 * La leçon « Programme de calcul et expression de f(x) » (2nde), montée avec
 * le VRAI JSXGraph (renderer « no »).
 *
 * Rien de ce que la leçon écrit n'est cru sur parole, et rien n'est relu avec
 * le module qui l'a écrit. Les CONSIGNES affichées (« Multiplier par 2 ») sont
 * interprétées ici, composées une à une, et chaque EXPRESSION de la figure et
 * du panneau — fractions empilées, racines, parenthèses, produits implicites —
 * est relue par un analyseur puis comparée, en plusieurs x, à cette
 * composition : une parenthèse oubliée donnerait une autre fonction. La
 * colonne du nombre est refaite de même, « impossible » compris.
 *
 * Dans les deux sens de lecture : du programme à l'expression (les consignes
 * sont données, l'expression reste cachée jusqu'au bout) et de l'expression au
 * programme (l'expression est donnée, aucune consigne avant son étape, le
 * morceau surligné est exactement ce qui est déjà calculé). Les six exemples
 * sont confrontés à une table écrite à la main ; le dé, l'atelier « fabrique
 * ton programme » et ses refus, le changement de nombre et le rejeu sont
 * éprouvés.
 */
load('tests/lecon-pc-grandeurs-decor.js');
load('tests/lecon-programmes-decor.js');
load('js/programmes-base.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/2nde/fonctions-programme-calcul.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;

function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function visibles(r) { return role(r).filter(vu); }
function lignes() {
  var out = [], re = /<div class="eq-line( eq-sol)?">([\s\S]*?)<\/div>/g, m, h = H.parClasse('eq-lines')[0].innerHTML;
  while ((m = re.exec(h))) out.push({ h: m[2], fin: !!m[1] });
  return out;
}
function etat() {
  return [H.parClasse('eq-lines')[0].innerHTML, H.panneau(), H.parClasse('eq-note')[0].innerHTML,
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function sensActif() {
  var b = H.parClasse('pg-sens');
  if (b.length !== 2) { ko('deux sens de lecture attendus'); return 'prog'; }
  var a = b.filter(function (x) { return x.className.indexOf('active') >= 0; });
  if (a.length !== 1) ko('un seul sens doit être allumé');
  return b[0].className.indexOf('active') >= 0 ? 'prog' : 'expr';
}
var inX = H.parClasse('pg-x')[0], inN = H.parClasse('pg-n')[0];
if (!inX || !inN) ko('les deux saisies (nombre d\'essai, nombre de l\'atelier) sont attendues');
var n = 0, vus = { paren: 0, frac: 0, racine: 0, impossible: 0, quatre: 0, autreOrdre: 0, aussi: 0 };

/* Vérifie le programme affiché. `attendu` : la fonction écrite à la main, pour les exemples. */
function verifier(attendu) {
  var sens = sensActif(), form = H.parClasse('eq-form-txt')[0].innerHTML, nom = ' [' + sens + ' : ' + strip(form) + '] ';
  n++;
  if (!H.steps || H.steps.length < 3 || H.steps.length > 6) return ko(nom + '3 à 6 étapes attendues');
  var N = H.steps.length, nOps = N - 2;
  if (nOps === 4) vus.quatre++;

  /* ---- avant la première étape -------------------------------------------- */
  H.remiseAZero(); board.update();
  if (visibles('expr').length || visibles('nombre').length || visibles('etiquette').length) ko(nom + 'aucune expression ni aucun nombre avant la première étape');
  if (lignes().length) ko(nom + 'le panneau n\'écrit rien avant la première étape');
  if (strip(H.panneau()).indexOf('… (lance l\'animation)') < 0) ko(nom + 'le panneau ne doit pas donner la réponse avant la fin');
  var ent = role('entete')[0], F0 = null;
  if (sens === 'prog') {
    if (strip(ent.plaintext) !== 'f(x) = ?') ko(nom + 'l\'en-tête doit cacher l\'expression : ' + strip(ent.plaintext));
    if (visibles('consigne').length !== nOps + 1) ko(nom + 'le programme entier est donné dès le départ');
    if (/f\(x\)/.test(strip(form))) ko(nom + 'l\'énoncé ne doit pas montrer l\'expression');
  } else {
    if (visibles('consigne').length) ko(nom + 'aucune consigne ne doit être donnée d\'avance');
    var a0 = lireExpr(form.replace(/^f\(x\) = /, ''));
    if (!a0) return ko(nom + 'expression de l\'énoncé illisible');
    F0 = a0.f;
    var e0 = lireExpr(ent.plaintext.replace('f(x) = ', ''));
    if (!e0 || !memeFonction(e0.f, F0)) ko(nom + 'l\'en-tête ne montre pas l\'expression de l\'énoncé');
    if (e0 && e0.surligne) ko(nom + 'rien n\'est surligné avant la première étape');
  }

  /* ---- étape par étape ------------------------------------------------------ */
  var G = [function (x) { return x; }];                  // G[i] : après i consignes, refait ici
  for (var k = 1; k <= N; k++) {
    H.jouer(k);
    var rangs = Math.min(k, nOps + 1);
    var cons = visibles('consigne'), ex = visibles('expr'), nb = visibles('nombre'), etq = visibles('etiquette');
    if (ex.length !== rangs || nb.length !== rangs) { ko(nom + 'étape ' + k + ' : ' + rangs + ' lignes attendues, ' + ex.length + ' écrites'); continue; }
    if (etq.length !== rangs - 1) ko(nom + 'étape ' + k + ' : une étiquette par flèche');
    if (cons.length !== (sens === 'prog' ? nOps + 1 : rangs)) ko(nom + 'étape ' + k + ' : nombre de consignes visibles');
    if (strip(role('consigne')[0].plaintext) !== 'Choisir un nombre') ko(nom + 'la première consigne est « Choisir un nombre »');
    // la consigne de la nouvelle ligne, interprétée ici
    if (k >= 2 && k <= nOps + 1) {
      var c = lireConsigne(role('consigne')[k - 1].plaintext);
      if (!c) { ko(nom + 'consigne illisible : ' + strip(role('consigne')[k - 1].plaintext)); return; }
      G.push((function (g, c0) { return function (x) { return c0(g(x)); }; })(G[k - 2], c));
      var e = lireEtiquette(etq[k - 2].plaintext);
      if (!e || !e.f || ![-3, 0.5, 2, 4].every(function (v) { return memeNombre(e.f(v), c(v)); })) ko(nom + 'l\'étiquette « ' + strip(etq[k - 2].plaintext) + ' » ne dit pas la consigne « ' + strip(role('consigne')[k - 1].plaintext) + ' »');
    }
    // les expressions de la figure valent la composition des consignes
    for (var i = 0; i < rangs; i++) {
      var a = lireExpr(ex[i].plaintext);
      if (!a) { ko(nom + 'expression illisible : ' + ex[i].plaintext); continue; }
      if (!memeFonction(a.f, G[i])) ko(nom + 'ligne ' + i + ' : « ' + strip(ex[i].plaintext) + ' » n\'est pas le résultat des ' + i + ' premières consignes');
      if (i > 0 && !(ex[i].Y() < ex[i - 1].Y() - 30)) ko(nom + 'les lignes se lisent de haut en bas');
      if (ex[i].Y() < 20 || ex[i].Y() > 460) ko(nom + 'une ligne sort de la figure');
      if (Math.abs(ex[i].Y() - nb[i].Y()) > 1e-6 || Math.abs(ex[i].Y() - role('consigne')[i].Y()) > 1e-6) ko(nom + 'consigne, expression et nombre ne sont pas alignés');
      if (/undefined|NaN|null|\[object|\+ −|− −|\(\)/.test(strip(ex[i].plaintext))) ko(nom + 'écriture douteuse : ' + strip(ex[i].plaintext));
    }
    // l'en-tête
    var et = ent.plaintext;
    if (k <= nOps + 1) {
      if (sens === 'prog') { if (strip(et) !== 'f(x) = ?') ko(nom + 'l\'expression ne doit apparaître en en-tête qu\'à la fin'); }
      else {
        var h = lireExpr(et.replace('f(x) = ', ''));
        if (!h || !memeFonction(h.f, F0)) ko(nom + 'étape ' + k + ' : l\'en-tête ne vaut plus l\'expression');
        else if (!h.surligne) ko(nom + 'étape ' + k + ' : rien n\'est surligné dans l\'expression');
        else if (!memeFonction(h.surligne, G[k - 1])) ko(nom + 'étape ' + k + ' : le morceau surligné n\'est pas ce qui est déjà calculé');
      }
    }
    // le panneau : une ligne par étape jouée
    var L = lignes();
    if (L.length !== k) ko(nom + 'étape ' + k + ' : ' + k + ' lignes de calcul attendues, ' + L.length + ' écrites');
    L.forEach(function (l, j) {
      if (l.fin !== (j === N - 1)) ko(nom + 'seule la dernière ligne est le résultat');
      if (j > nOps) return;
      var q = lireExpr(l.h);
      if (!q || !memeFonction(q.f, G[j])) ko(nom + 'panneau, ligne ' + (j + 1) + ' : ' + strip(l.h) + ' n\'est pas le résultat des ' + j + ' premières consignes');
    });
    if (!strip(role('legende')[0].plaintext)) ko(nom + 'étape ' + k + ' : pas de légende');
    if (!strip(H.parClasse('eq-note')[0].innerHTML)) ko(nom + 'étape ' + k + ' : pas de remarque');
  }
  var F = G[nOps];
  if (G.length !== nOps + 1) return ko(nom + 'toutes les consignes n\'ont pas été lues');
  if (F0 && !memeFonction(F0, F)) ko(nom + 'le programme trouvé ne fabrique pas l\'expression donnée');
  if (attendu && !memeFonction(attendu, F)) ko(nom + 'ce n\'est pas la fonction de la table');

  /* ---- la fin --------------------------------------------------------------- */
  var fin = lireExpr(ent.plaintext.replace('f(x) = ', ''));
  if (!fin || !memeFonction(fin.f, F) || fin.surligne) ko(nom + 'à la fin, l\'en-tête donne f(x), sans surlignage');
  var L2 = lignes(), der = L2[L2.length - 1], Pn = H.panneau();
  if (sens === 'prog') {
    var q2 = lireExpr(der.h.replace(/^f\(x\) = /, ''));
    if (!/^f\(x\) = /.test(strip(der.h)) || !q2 || !memeFonction(q2.f, F)) ko(nom + 'la dernière ligne doit être f(x) = l\'expression');
  } else {
    var ph = strip(der.h).split(' → ');
    if (ph[0] !== 'Choisir un nombre' || ph.length !== nOps + 1) ko(nom + 'la dernière ligne doit être le programme complet');
    var g2 = function (x) { return x; };
    ph.slice(1).forEach(function (p) { var c2 = lireConsigne(p); if (!c2) return ko(nom + 'consigne finale illisible : ' + p); g2 = (function (g, c0) { return function (x) { return c0(g(x)); }; })(g2, c2); });
    if (!memeFonction(g2, F)) ko(nom + 'le programme écrit en dernière ligne ne fabrique pas l\'expression');
  }
  var tout = role('expr').map(function (o) { return o.plaintext; }).join(' ');
  if (/\(/.test(strip(tout))) vus.paren++;
  if (/eq-frac/.test(tout)) vus.frac++;
  if (/pg-rac/.test(tout)) vus.racine++;
  // « dans un autre ordre » : ce doit être une AUTRE fonction
  var mo = /Dans un autre ordre<\/div><p[^>]*>[\s\S]*?<strong>([\s\S]*?)<\/strong>, une autre fonction/.exec(Pn);
  if (mo) { vus.autreOrdre++; var ao = lireExpr(mo[1]); if (!ao) ko(nom + '« autre ordre » illisible'); else if (memeFonction(ao.f, F)) ko(nom + '« dans un autre ordre » montre la même fonction'); }
  var ma = /s'écrit aussi <strong>([\s\S]*?)<\/strong>\./.exec(Pn);
  if (ma) { vus.aussi++; var au = lireExpr(ma[1]); if (!au || !memeFonction(au.f, F)) ko(nom + '« s\'écrit aussi » ne vaut pas f(x)'); }

  /* ---- la colonne du nombre, pour plusieurs nombres --------------------------- */
  [5, -3, 0, 2].forEach(function (x) {
    inX.value = String(x); inX.onchange(); board.update();
    if (strip(role('colonne')[2].plaintext) !== 'Avec le nombre ' + String(x).replace('-', '−')) ko(nom + 'la colonne de droite n\'annonce pas le nombre ' + x);
    var nbs = visibles('nombre'), casse = false;
    for (var i = 0; i <= nOps; i++) {
      var t = strip(nbs[i].plaintext), v = G[i](x);
      if (isNaN(v)) {
        if (t !== (casse ? '—' : 'impossible')) ko(nom + 'x = ' + x + ', ligne ' + i + ' : « ' + t + ' » au lieu de ' + (casse ? '—' : 'impossible'));
        casse = true;
      } else if (!memeNombre(lireValeur(nbs[i].plaintext), v)) ko(nom + 'x = ' + x + ', ligne ' + i + ' : ' + t + ' au lieu de ' + v);
      else if (/,/.test(t) && t.indexOf('≈') < 0) ko(nom + 'une valeur décimale doit être exacte ou annoncée « ≈ » : ' + t);
    }
    var P1 = strip(H.panneau());
    if (casse) { vus.impossible++; if (P1.indexOf('n\'a pas d\'image') < 0) ko(nom + 'x = ' + x + ' : le panneau doit dire que le nombre n\'a pas d\'image'); }
    else {
      var mr = /Le résultat : <strong[^>]*>f\((−?\d+)\) = ([\s\S]*?)<\/strong>/.exec(H.panneau());
      if (!mr || nbFr(mr[1]) !== x || !memeNombre(lireValeur(mr[2]), F(x))) ko(nom + 'x = ' + x + ' : f(x) annoncé au panneau est faux');
    }
  });
  inX.value = '5'; inX.onchange();

  var e1 = etat(); H.jouer(N);
  if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran');
  H.sain(nom, ko);
}

/* Les exemples, contre une table écrite à la main. */
var TABLE = [
  ['× 2 ; + 3', 'f(x) = 2x + 3', function (x) { return 2 * x + 3; }],
  ['+ 3 ; × 2', 'f(x) = 2(x + 3)', function (x) { return 2 * (x + 3); }],
  ['inverse ; opposé ; + 3', 'f(x) = −1/x + 3', function (x) { return x === 0 ? NaN : -1 / x + 3; }],
  ['+ 1 ; carré ; − 4', 'f(x) = (x + 1)² − 4', function (x) { return (x + 1) * (x + 1) - 4; }],
  ['carré ; + 1 ; inverse', 'f(x) = 1/(x² + 1)', function (x) { return 1 / (x * x + 1); }],
  ['× 2 ; − 5 ; racine', 'f(x) = √(2x − 5)', function (x) { return 2 * x - 5 < 0 ? NaN : Math.sqrt(2 * x - 5); }]
];
['prog', 'expr'].forEach(function (sens, si) {
  H.parClasse('pg-sens')[si].onclick();
  if (sensActif() !== sens) ko('le sens « ' + sens + ' » ne s\'allume pas');
  TABLE.forEach(function (T, i) {
    var chips = H.parClasse('pg-prog');
    if (chips.length !== TABLE.length) return ko(chips.length + ' exemples au lieu de ' + TABLE.length);
    if (chips[i].textContent !== T[si]) return ko('exemple ' + (i + 1) + ' (' + sens + ') : « ' + chips[i].textContent + ' » au lieu de « ' + T[si] + ' »');
    if (sens === 'prog' && /x/.test(chips[i].textContent.replace(/×/g, ''))) ko('dans le sens programme → expression, la pastille ne doit pas montrer l\'expression');
    chips[i].onclick();
    if (H.parClasse('pg-prog')[i].className.indexOf('active') < 0) ko('l\'exemple « ' + T[si] + ' » ne s\'allume pas');
    verifier(T[2]);
  });
  // le dé : des programmes variés, tous relus
  var tires = {};
  for (var r = 0; r < 70; r++) {
    H.parClasse('eq-rand').filter(function (b) { return b.className.indexOf('pg-') < 0; })[0].onclick();
    tires[H.parClasse('eq-form-txt')[0].innerHTML] = 1;
    verifier(null);
  }
  if (Object.keys(tires).length < 40) ko('sens ' + sens + ' : le dé ne varie pas assez (' + Object.keys(tires).length + ' programmes sur 70)');
});

/* L'atelier : chaque bouton ajoute une opération au programme courant. */
H.parClasse('pg-sens')[0].onclick();
H.parClasse('pg-prog')[0].onclick();                      // × 2 ; + 3
var fab = H.parClasse('pg-fab'), msg = H.parClasse('pg-msg')[0], retire = H.parClasse('pg-retire')[0];
if (fab.length !== 8 || !msg || !retire) ko('atelier : 8 boutons d\'opération, un message et « retirer » attendus');
else {
  var parNom = {}; fab.forEach(function (b) { parNom[b.textContent] = b; });
  function programme() { return strip(H.parClasse('eq-form-txt')[0].innerHTML); }
  parNom['carré'].onclick();
  if (programme() !== 'Choisir un nombre → Multiplier par 2 → Ajouter 3 → Élever au carré') ko('atelier : « carré » doit s\'ajouter à la fin — ' + programme());
  verifier(function (x) { return (2 * x + 3) * (2 * x + 3); });
  inN.value = '4'; parNom['÷'].onclick();
  if (programme().split(' → ').pop() !== 'Diviser par 4') ko('atelier : « ÷ 4 » attendu en dernière consigne — ' + programme());
  verifier(function (x) { return (2 * x + 3) * (2 * x + 3) / 4; });
  parNom['inverse'].onclick();
  if (programme().split(' → ').length !== 5 || !/maximum/.test(msg.textContent)) ko('atelier : une cinquième opération doit être refusée, avec un message');
  retire.onclick(); retire.onclick(); retire.onclick();
  if (programme() !== 'Choisir un nombre → Multiplier par 2') ko('atelier : « retirer » enlève la dernière opération — ' + programme());
  if (msg.textContent) ko('atelier : le message doit s\'effacer après une action acceptée');
  retire.onclick();
  if (programme() !== 'Choisir un nombre → Multiplier par 2' || !/au moins/.test(msg.textContent)) ko('atelier : il doit rester au moins une opération');
  inN.value = '1'; parNom['×'].onclick();
  if (programme() !== 'Choisir un nombre → Multiplier par 2' || !/par 1/.test(msg.textContent)) ko('atelier : multiplier par 1 doit être refusé');
  inN.value = '7'; parNom['−'].onclick(); parNom['opposé'].onclick(); parNom['racine'].onclick();
  verifier(function (x) { var v = -(2 * x - 7); return v < 0 ? NaN : Math.sqrt(v); });
  H.parClasse('pg-sens')[1].onclick();
  verifier(function (x) { var v = -(2 * x - 7); return v < 0 ? NaN : Math.sqrt(v); });
}

['paren', 'frac', 'racine', 'impossible', 'quatre', 'autreOrdre', 'aussi'].forEach(function (k) { if (!vus[k]) ko('cas jamais rencontré : ' + k); });
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Programme de calcul : ' + n + ' programmes relus dans les deux sens (consignes interprétées, expressions comparées en 11 valeurs de x), ' +
           vus.paren + ' avec parenthèses, ' + vus.frac + ' avec fraction, ' + vus.racine + ' avec racine, ' + vus.quatre + ' de quatre opérations ; ' +
           'colonne du nombre refaite (' + vus.impossible + ' calculs impossibles), atelier, rejeu.');
