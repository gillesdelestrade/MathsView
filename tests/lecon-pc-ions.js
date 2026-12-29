/*
 * La leçon « Ions et solides ioniques » (2nde, physique-chimie), montée avec
 * le VRAI JSXGraph (renderer « no »).
 *
 * Tout ce que la figure montre est relu et REFAIT à côté, avec une table des
 * numéros atomiques écrite ici.
 *   Volet 1 — de l'atome à l'ion : les électrons sont COMPTÉS sur le dessin,
 *   couche par couche. L'atome en a Z (rangés 2, 8, 8…), l'ion Z − q ; le
 *   noyau et la ligne des protons ne changent jamais ; la charge écrite est
 *   Z moins le nombre d'électrons dessinés ; la formule porte cette charge ;
 *   cation si des électrons sont partis, anion s'il en est arrivé (ceux-là
 *   sont verts, et il y en a |q|) ; rien n'est annoncé avant son étape.
 *   Volet 2 — lire une formule : symbole, chiffre et signe affichés sont ceux
 *   de la pastille ; Z vient de la table ; « perdu » va avec +, « gagné » avec
 *   − ; pas de chiffre quand la charge vaut 1 ; électrons = Z − q.
 *   Volet 3 — le solide ionique : les jetons sont comptés ; leurs charges se
 *   compensent exactement et leurs nombres sont premiers entre eux ; les sommes
 *   affichées, l'égalité de neutralité et la formule (cation d'abord, indices
 *   = nombres de jetons, pas d'indice 1) sont refaites ; quand on cherche un
 *   ion, sa charge reste « ? » jusqu'au résultat, et l'équation en n est
 *   résolue ici.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/ions.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function strip(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lit(o) { return o && vu(o) ? strip(o.plaintext) : null; }
function lu(r) { return lit(role(r)[0]); }
function couleur(o, cle) { var v = o.visProp[cle]; return String(typeof v === 'function' ? v() : v).toLowerCase(); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o) + (o.elType === 'point' && vu(o) ? '@' + o.X().toFixed(2) + ',' + o.Y().toFixed(2) + couleur(o, 'fillcolor') : ''); }).join(','),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
function pgcd(u, v) { while (v) { var t = u % v; u = v; v = t; } return u; }

var Z_DE = { H: 1, Li: 3, O: 8, F: 9, Na: 11, Mg: 12, Al: 13, S: 16, Cl: 17, K: 19, Ca: 20, Fe: 26, Cu: 29 };
var EXPOSANTS = { '⁺': [1, 1], '⁻': [1, -1], '²⁺': [2, 1], '²⁻': [2, -1], '³⁺': [3, 1], '³⁻': [3, -1] };
// « Al³⁺ » (pastille) → { sym, q }
function ionPastille(t) { var m = /^([A-Z][a-z]?)([²³]?[⁺⁻])$/.exec(t), e = m && EXPOSANTS[m[2]]; return e ? { sym: m[1], q: e[0] * e[1] } : null; }
// « Al3+ », « Cl− » (figure, balises retirées) → { sym, q }
function ionFigure(t) { var m = /^([A-Z][a-z]?)([23]?)([+−])$/.exec(t); return m ? { sym: m[1], q: (m[2] ? +m[2] : 1) * (m[3] === '+' ? 1 : -1) } : null; }
function couchesDe(Z) { var c = [], r = Z; [2, 8, 8, 2].forEach(function (m) { if (r > 0) { c.push(Math.min(r, m)); r -= Math.min(r, m); } }); return c; }

var volets = H.parClasse('ion-volet'), atomes = H.parClasse('ion-atome'), lectures = H.parClasse('ion-lecture'), solides = H.parClasse('ion-solide');
if (volets.length !== 3 || atomes.length < 4 || lectures.length < 4 || solides.length < 5) ko('3 volets, au moins 4 ions à former, 4 formules à lire et 5 solides attendus');
var n1 = 0, n2 = 0, n3 = 0, genres = {};

/* --- Volet 1 : de l'atome à l'ion --------------------------------------------------- */
// les électrons dessinés, comptés sur chaque cercle visible (du plus petit au plus grand)
function recompte(nom) {
  var C = vus('couche'), E = vus('electron'), noyau = vus('noyau')[0];
  if (!C.length || !noyau) { ko(nom + 'ni couche ni noyau'); return null; }
  var cx = C[0].center.X(), cy = C[0].center.Y(), rayons = C.map(function (c) { return c.Radius(); }).sort(function (u, v) { return u - v; });
  var par = rayons.map(function () { return 0; }), places = {};
  E.forEach(function (p) {
    var d = Math.sqrt(Math.pow(p.X() - cx, 2) + Math.pow(p.Y() - cy, 2)), k = -1;
    rayons.forEach(function (r, j) { if (Math.abs(d - r) < 0.01) k = j; });
    if (k < 0) ko(nom + 'un électron n\'est sur aucune couche'); else par[k]++;
    var cle = p.X().toFixed(1) + ';' + p.Y().toFixed(1);
    if (places[cle]) ko(nom + 'deux électrons au même endroit'); places[cle] = 1;
    if (p.X() < 6 || p.X() > 330 || p.Y() < 100 || p.Y() > 410) ko(nom + 'un électron sort de sa zone');
  });
  return { total: E.length, par: par, verts: E.filter(function (p) { return couleur(p, 'fillcolor') === '#16a34a'; }).length };
}
volets[0].onclick();
atomes.forEach(function (bt) {
  bt.onclick(); n1++;
  var nom = ' [' + bt.textContent + '] ', ion = ionPastille(bt.textContent);
  if (!ion || !Z_DE[ion.sym]) return ko(nom + 'pastille illisible, ou élément hors table');
  var Z = Z_DE[ion.sym], q = ion.q, N = Z - q, n = Math.abs(q);
  genres[q > 0 ? 'cation' : 'anion'] = 1; genres['charge' + n] = 1;
  if (!H.steps || H.steps.length !== 6) return ko(nom + '6 étapes attendues');
  H.remiseAZero(); board.update();
  if (vus('electron').length || vus('couche').length || lu('protons') || lu('ion') || lu('ligne1')) ko(nom + 'au départ : ni atome, ni ion');
  H.jouer(1);
  var a = recompte(nom), protons = lu('protons'), noyau = lu('noyau');
  if (!a) return;
  if (a.total !== Z || a.par.join() !== couchesDe(Z).join()) ko(nom + 'l\'atome doit avoir ' + Z + ' électrons rangés ' + couchesDe(Z).join('·') + ' : compté ' + a.par.join('·'));
  if (protons !== 'Noyau : ' + s(Z, 'proton') + ' (+)' || noyau !== Z + '+') ko(nom + 'noyau : ' + protons + ' / ' + noyau);
  if (lu('electrons') !== 'Autour : ' + s(Z, 'électron') + ' (−)') ko(nom + 'électrons de l\'atome : ' + lu('electrons'));
  if (lu('charge') !== 'Charge : +' + Z + ' − ' + Z + ' = 0 (atome neutre)') ko(nom + 'charge de l\'atome : ' + lu('charge'));
  if (lu('ion') || lu('nature')) ko(nom + 'la formule de l\'ion arrive trop tôt');
  H.jouer(2);
  var i = recompte(nom);
  if (i.total !== N) ko(nom + 'après le transfert, ' + i.total + ' électrons dessinés au lieu de ' + N);
  if (i.verts !== (q < 0 ? n : 0)) ko(nom + i.verts + ' électrons verts (arrivés) pour ' + (q < 0 ? n : 0) + ' attendus');
  if (i.par.some(function (x) { return x === 0; })) ko(nom + 'une couche vide reste dessinée');
  if (i.par.some(function (x, k) { return x > [2, 8, 8, 2][k]; })) ko(nom + 'une couche déborde : ' + i.par.join('·'));
  if ((lu('legende') || '').indexOf(q > 0 ? 'perd ' + s(n, 'électron') : 'gagne ' + s(n, 'électron')) < 0) ko(nom + 'légende du transfert : ' + lu('legende'));
  H.jouer(3);
  if (lu('electrons') !== 'Autour : ' + Z + (q > 0 ? ' − ' : ' + ') + n + ' = ' + s(i.total, 'électron') + ' (−)') ko(nom + 'recompte des électrons : ' + lu('electrons'));
  if (!/= \?$/.test(lu('charge') || '')) ko(nom + 'la charge ne doit pas être donnée avant son étape : ' + lu('charge'));
  H.jouer(4);
  var ch = /^Charge : \+(\d+) − (\d+) = ([+−])(\d+)$/.exec(lu('charge') || '');
  if (!ch || +ch[1] !== Z || +ch[2] !== i.total || (ch[3] === '+' ? 1 : -1) * +ch[4] !== Z - i.total) ko(nom + 'charge : ' + lu('charge') + ' pour ' + Z + ' protons et ' + i.total + ' électrons dessinés');
  if (lu('ion')) ko(nom + 'la formule arrive avant son étape');
  H.jouer(5);
  var f = ionFigure(lu('ion') || '');
  if (!f || f.sym !== ion.sym || f.q !== Z - i.total) ko(nom + 'formule « ' + lu('ion') + ' » pour une charge de ' + (Z - i.total));
  var nat = lu('nature') || '';
  if (nat.indexOf(q > 0 ? 'un cation' : 'un anion') < 0 || nat.indexOf(s(n, 'électron') + ' ' + (q > 0 ? 'perdu' : 'gagné') + (n > 1 ? 's' : '') + ')') < 0) ko(nom + 'nature de l\'ion : ' + nat);
  if (lu('ligne1')) ko(nom + 'le bilan arrive trop tôt');
  H.jouer(6);
  if (lu('protons') !== protons || lu('noyau') !== noyau) ko(nom + 'le noyau ne doit pas changer');
  var bil = lu('ligne1') || '', pan = strip(H.panneau());
  if (bil.indexOf('Z = ' + Z + ' : ' + ion.sym + ' et ' + lu('ion') + ' sont le même élément') !== 0) ko(nom + 'bilan : ' + bil);
  if (pan.indexOf(s(Z, 'proton') + ' (+) et ' + s(N, 'électron') + ' (−)') < 0 || pan.indexOf(bil) < 0) ko(nom + 'le panneau doit reprendre le compte des charges et le bilan');
  rejeu(nom, 6); rejeu(nom, 2);
});
['cation', 'anion', 'charge1', 'charge2', 'charge3'].forEach(function (k) { if (!genres[k]) ko('volet 1 : situation manquante — ' + k); });

/* --- Volet 2 : lire la formule d'un ion --------------------------------------------- */
var lus = {};
volets[1].onclick();
lectures.forEach(function (bt) {
  bt.onclick(); n2++;
  var nom = ' [lire ' + bt.textContent + '] ', ion = ionPastille(bt.textContent);
  if (!ion || !Z_DE[ion.sym]) return ko(nom + 'pastille illisible, ou élément hors table');
  var Z = Z_DE[ion.sym], q = ion.q, n = Math.abs(q), N = Z - q;
  lus[(q > 0 ? '+' : '−') + n] = 1;
  if (!H.steps || H.steps.length !== 6) return ko(nom + '6 étapes attendues');
  H.remiseAZero(); board.update();
  if (lu('lire-symbole') || lu('lire-signe') || lu('lire-a') || lu('ligne1')) ko(nom + 'au départ : rien');
  H.jouer(1);
  if (lu('lire-symbole') !== ion.sym || lu('lire-signe') !== (q > 0 ? '+' : '−') || lu('lire-chiffre') !== (n > 1 ? String(n) : null)) ko(nom + 'formule affichée : ' + lu('lire-symbole') + ' ' + lu('lire-chiffre') + ' ' + lu('lire-signe'));
  var xs = role('lire-symbole')[0].X(), xc = role('lire-chiffre')[0].X(), xg = role('lire-signe')[0].X();
  if (xc < xs || (n > 1 ? xg <= xc : xg < xs)) ko(nom + 'la charge s\'écrit à droite du symbole, le chiffre avant le signe');
  if (lu('lire-a')) ko(nom + 'les explications arrivent trop tôt');
  H.jouer(2);
  if ((lu('lire-a') || '').indexOf('Z = ' + Z + ' → ' + s(Z, 'proton')) < 0 || lu('lire-a').indexOf(ion.sym + ' : l\'élément ') !== 0) ko(nom + 'symbole : ' + lu('lire-a'));
  if (lu('lire-b')) ko(nom + 'le signe arrive trop tôt');
  H.jouer(3);
  if (lu('lire-b') !== (q > 0 ? '+ : l\'atome a perdu des électrons → cation' : '− : l\'atome a gagné des électrons → anion')) ko(nom + 'signe : ' + lu('lire-b'));
  if (lu('lire-c')) ko(nom + 'le chiffre arrive trop tôt');
  H.jouer(4);
  var v = q > 0 ? 'perdu' : 'gagné';
  if (lu('lire-c') !== (n > 1 ? n + ' : il en a ' + v + ' ' + n : 'pas de chiffre : il en a ' + v + ' 1 seul')) ko(nom + 'chiffre : ' + lu('lire-c'));
  if (lu('lire-d')) ko(nom + 'le nombre d\'électrons arrive trop tôt');
  H.jouer(5);
  if (lu('lire-d') !== Z + (q > 0 ? ' − ' : ' + ') + n + ' = ' + s(N, 'électron')) ko(nom + 'électrons : ' + lu('lire-d') + ' (attendu ' + N + ')');
  if (lu('ligne1')) ko(nom + 'le bilan arrive trop tôt');
  H.jouer(6);
  var bil = lu('ligne1') || '';
  if (bil.indexOf(s(Z, 'proton') + ' et ' + s(N, 'électron') + '.') < 0 || !/l'ion /.test(bil)) ko(nom + 'bilan : ' + bil);
  if (strip(H.panneau()).indexOf(bil) < 0) ko(nom + 'le panneau doit reprendre le bilan');
  rejeu(nom, 6);
});
['+1', '+2', '+3', '−1', '−2'].forEach(function (k) { if (!lus[k]) ko('volet 2 : il manque un ion de charge ' + k); });

/* --- Volet 3 : le solide ionique ------------------------------------------------- */
var types = {}, rapports = {};
function jetons(cote) { return vus('etiquette-' + cote).map(function (o) { return strip(o.plaintext); }); }
volets[2].onclick();
solides.forEach(function (bt) {
  bt.onclick(); n3++;
  var nom = ' [' + bt.textContent + '] ', cherche = /^l'ion/.test(bt.textContent);
  if (!H.steps || H.steps.length !== 5) return ko(nom + '5 étapes attendues');
  H.remiseAZero(); board.update();
  if (jetons('cat').length || jetons('an').length || lu('sol-a') || lu('sol-resultat') || lu('ligne1') || lu('somme-cat')) ko(nom + 'au départ : ni ions, ni calcul');
  H.jouer(1);
  var c1 = jetons('cat'), a1 = jetons('an');
  if (vus('jeton-cat').length !== c1.length || vus('jeton-an').length !== a1.length) ko(nom + 'un jeton sans étiquette, ou l\'inverse');
  if (lu('sol-b')) ko(nom + 'la suite arrive trop tôt');
  H.jouer(5);
  var C = jetons('cat'), A = jetons('an'), ic = ionFigure(C[0]), ia = ionFigure(A[0]);
  if (!ic || !ia || ic.q <= 0 || ia.q >= 0) return ko(nom + 'ions illisibles, ou cation et anion du mauvais côté : ' + C[0] + ' / ' + A[0]);
  if (C.some(function (x) { return x !== C[0]; }) || A.some(function (x) { return x !== A[0]; })) ko(nom + 'tous les jetons d\'une colonne portent le même ion');
  var nc = C.length, na = A.length, qc = ic.q, qa = -ia.q;
  if (nc * qc !== na * qa) ko(nom + nc + ' × (+' + qc + ') et ' + na + ' × (−' + qa + ') ne se compensent pas');
  if (pgcd(nc, na) !== 1) ko(nom + 'les nombres d\'ions ne sont pas les plus petits possibles : ' + nc + ' et ' + na);
  rapports[nc + ':' + na] = 1;
  if (lu('somme-cat') !== '+' + nc * qc || lu('somme-an') !== '−' + na * qa) ko(nom + 'sommes affichées : ' + lu('somme-cat') + ' et ' + lu('somme-an'));
  role('jeton-cat').concat(role('jeton-an')).filter(vu).forEach(function (p) { if (p.Y() < 170 || p.Y() > 370) ko(nom + 'un jeton sort de sa zone'); });
  function ind(k) { return k > 1 ? String(k) : ''; }
  var formule = ic.sym + ind(nc) + ia.sym + ind(na), egalite = nc + ' × (+' + qc + ') + ' + na + ' × (−' + qa + ') = 0';
  if (!cherche) {
    types.formule = 1;
    if (c1.length !== 1 || a1.length !== 1) ko(nom + 'étape 1 : un ion de chaque sorte');
    H.jouer(1);
    if (lu('sol-a') !== C[0] + ' : charge +' + qc + ' · ' + A[0] + ' : charge −' + qa) ko(nom + 'charges : ' + lu('sol-a'));
    H.jouer(2);
    if (jetons('cat').length !== nc || jetons('an').length !== na) ko(nom + 'étape 2 : tous les ions du rapport');
    if (lu('sol-b') !== s(nc, 'ion') + ' ' + C[0] + ' pour ' + s(na, 'ion') + ' ' + A[0]) ko(nom + 'rapport : ' + lu('sol-b'));
    if (lu('sol-c') || lu('somme-cat')) ko(nom + 'le calcul arrive trop tôt');
    H.jouer(3);
    if (lu('sol-c') !== egalite) ko(nom + 'neutralité : ' + lu('sol-c') + ' au lieu de ' + egalite);
    if (lu('sol-resultat')) ko(nom + 'la formule arrive trop tôt');
    H.jouer(4);
    if (lu('sol-resultat') !== 'Formule : ' + formule) ko(nom + 'formule : ' + lu('sol-resultat') + ' au lieu de ' + formule);
    if (lu('ligne1')) ko(nom + 'le bilan arrive trop tôt');
    H.jouer(5);
    if ((lu('ligne1') || '').indexOf(formule + ' : ') !== 0) ko(nom + 'bilan : ' + lu('ligne1'));
  } else {
    var coteX = /\?$/.test(c1[0]) ? 'cat' : /\?$/.test(a1[0]) ? 'an' : null;
    if (!coteX || (/\?$/.test(c1[0]) && /\?$/.test(a1[0]))) return ko(nom + 'un seul des deux ions doit être inconnu au départ : ' + c1[0] + ' / ' + a1[0]);
    types[coteX] = 1;
    var nx = coteX === 'cat' ? nc : na, qx = coteX === 'cat' ? qc : qa, autre = coteX === 'cat' ? na * qa : nc * qc;
    if (c1.length !== nc || a1.length !== na) ko(nom + 'la formule donne tout de suite le nombre de chaque ion');
    if ((lu('sol-a') || '').indexOf(formule + ' : ' + s(nc, 'ion') + ' ') !== 0 || lu('sol-a').indexOf(' pour ' + s(na, 'ion') + ' ') < 0) ko(nom + 'lecture de la formule : ' + lu('sol-a'));
    if (strip(role('titre')[0].plaintext).indexOf('Dans ' + formule + ',') !== 0) ko(nom + 'titre : ' + strip(role('titre')[0].plaintext));
    H.jouer(2);
    var eq = coteX === 'cat' ? nc + ' × (+n) + ' + na + ' × (−' + qa + ') = 0' : nc + ' × (+' + qc + ') + ' + na + ' × (−n) = 0';
    if (lu('sol-b') !== eq) ko(nom + 'équation : ' + lu('sol-b') + ' au lieu de ' + eq);
    H.jouer(3);
    if (lu('sol-c') !== nx + ' × n = ' + autre + ', donc n = ' + autre / nx) ko(nom + 'résolution : ' + lu('sol-c'));
    if (autre / nx !== qx) ko(nom + 'la charge trouvée (' + autre / nx + ') n\'est pas celle des jetons (' + qx + ')');
    if (jetons(coteX).some(function (x) { return !/\?$/.test(x); }) || lu('sol-resultat') || lu('somme-cat')) ko(nom + 'la charge cherchée est donnée avant le résultat');
    H.jouer(4);
    var trouve = (coteX === 'cat' ? C : A)[0];
    if ((lu('sol-resultat') || '').slice(-(' : ' + trouve).length) !== ' : ' + trouve || !/^Ion /.test(lu('sol-resultat'))) ko(nom + 'résultat : ' + lu('sol-resultat'));
    if (jetons(coteX).some(function (x) { return x !== trouve; })) ko(nom + 'les jetons doivent porter l\'ion trouvé');
    H.jouer(5);
    if (lu('ligne1') !== 'Vérification : ' + egalite + '.') ko(nom + 'vérification : ' + lu('ligne1'));
  }
  var pan = strip(H.panneau());
  if (pan.indexOf(lu('sol-resultat')) < 0 || pan.indexOf(lu('ligne1')) < 0) ko(nom + 'le panneau doit reprendre le résultat et le bilan');
  rejeu(nom, 5); rejeu(nom, 2);
});
if (!types.formule || !types.cat || !types.an) ko('volet 3 : une formule à trouver, un cation à trouver et un anion à trouver sont attendus');
['1:1', '1:2', '2:1', '2:3'].forEach(function (k) { if (!rapports[k]) ko('volet 3 : il manque un solide de rapport ' + k); });
H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Ions et solides ioniques : ' + n1 + ' ions formés (électrons recomptés couche par couche), ' + n2 + ' formules d\'ions lues, ' + n3 + ' solides ioniques (neutralité et formule refaites), rejeu vérifié.');
