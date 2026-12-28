/*
 * La leçon « Identifier une espèce chimique » (2nde, physique-chimie), montée
 * avec le VRAI JSXGraph (renderer « no »).
 *
 * Tout ce que la figure montre est relu et REFAIT à côté.
 *   Volet 1 — masse volumique : les nombres de l'opération sont ceux des
 *   données, le quotient m ÷ V ou le produit ρ × V est recalculé, le volume
 *   en litres est converti en millilitres avant le produit, la balance
 *   n'affiche une masse cherchée qu'une fois le calcul fait. Densité : on
 *   divise par la masse volumique de l'eau (liquide) ou de l'air (gaz), dans
 *   la même unité ; le résultat n'a pas d'unité ; dans le bécher, l'espèce de
 *   plus grande masse volumique est en bas, et les couches ne sont nommées
 *   qu'une fois la densité calculée.
 *   Volet 2 — le tableau est relu cellule par cellule. Chaque mesure (masse
 *   volumique recalculée à partir de m et V, température d'ébullition,
 *   miscibilité) désigne des lignes : celles que la figure garde ou grise
 *   après chaque tri sont RECALCULÉES ici ; il reste une seule ligne à la
 *   fin, celle que la conclusion nomme ; rien n'est trié avant la mesure.
 *   Volet 3 — chaque test est jugé contre une table écrite ici (espèce →
 *   réactif, observation) ; rien n'est observé ni conclu avant l'heure ; le
 *   contenu ne change de couleur que pour l'eau et le dioxyde de carbone,
 *   le « POP » n'appartient qu'au dihydrogène, la flamme ne grandit que dans
 *   le dioxygène.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/identifier-espece.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function strip(h) { return String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(/−/g, '-').replace(',', '.')); }
function proche(u, v) { return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function lit(o) { return o && vu(o) ? strip(o.plaintext) : null; }
function lu(r) { return lit(role(r)[0]); }
function fond(o) { return String(o.visProp.fillcolor).toLowerCase(); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o) + (o.mvRole === 'rang' || o.mvRole === 'contenu' ? fond(o) : '') + (o.mvRole === 'pointe' ? o.visProp.size : ''); }).join(','),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }

var volets = H.parClasse('ide-volet'), rhos = H.parClasse('ide-rho'), physs = H.parClasse('ide-phys'), tests = H.parClasse('ide-test');
if (volets.length !== 3 || rhos.length !== 4 || physs.length !== 3 || tests.length !== 4) ko('3 volets, 4 calculs, 3 liquides inconnus et 4 tests attendus');
var n1 = 0, n2 = 0, n3 = 0, genres = {};

/* --- Volet 1 : masse volumique et densité ---------------------------------------------- */
volets[0].onclick();
rhos.forEach(function (bt) {
  bt.onclick(); n1++;
  var nom = ' [' + bt.textContent + '] ';
  if (!H.steps || H.steps.length !== 6) return ko(nom + '6 étapes attendues');
  H.remiseAZero(); board.update();
  if (lu('donnees') || lu('ligne-a') || lu('resultat') || lu('ligne1') || lu('couche-bas') || lu('volume')) ko(nom + 'au départ : ni données, ni calcul');
  var def = lu('definition') || '';
  H.jouer(2); var D = lu('donnees') || ''; if (lu('ligne-a')) ko(nom + 'le calcul arrive trop tôt');
  var balAvant = lu('balance'), basAvant = lu('couche-bas'), hautAvant = lu('couche-haut');
  H.jouer(3); var A = lu('ligne-a') || ''; if (lu('ligne-b')) ko(nom + 'ligne B trop tôt');
  H.jouer(4); var B = lu('ligne-b') || ''; if (lu('resultat')) ko(nom + 'résultat trop tôt');
  H.jouer(5); var R = lu('resultat') || ''; if (lu('ligne1')) ko(nom + 'bilan trop tôt');
  var x, dR = [], re = /ρ\(([^)]+)\) = ([\d,]+) (g\/mL|g\/L)/g;
  while ((x = re.exec(D))) dR.push({ n: x[1], t: x[2], v: nb(x[2]), u: x[3] });
  var dm = /(?:^| )m = ([\d,]+) g/.exec(D), dV = /V = ([\d,]+) (mL|L)/.exec(D);
  if (/^d = /.test(def)) {                                                   // une densité
    var gaz = /ρ\(gaz\) ÷ ρ\(air\)/.test(def), ref = gaz ? 'air' : 'eau';
    genres[gaz ? 'gaz' : 'densite'] = 1;
    if (def !== (gaz ? 'd = ρ(gaz) ÷ ρ(air)' : 'd = ρ(X) ÷ ρ(eau)')) ko(nom + 'définition : ' + def);
    if (dR.length !== 2 || dR[1].n !== ref || dR[0].u !== dR[1].u || dR[0].n === ref) return ko(nom + 'données : l\'espèce puis ' + ref + ', dans la même unité — ' + D);
    if (dR[1].v !== (gaz ? 1.3 : 1) || dR[1].u !== (gaz ? 'g/L' : 'g/mL')) ko(nom + 'masse volumique de référence fausse : ' + D);
    if (A !== 'd = ρ(' + dR[0].n + ') ÷ ρ(' + ref + ')') ko(nom + 'relation : ' + A);
    var o = /^d = ([\d,]+) ÷ ([\d,]+)$/.exec(B), r = /^d = ([\d,]+) \(sans unité\)$/.exec(R);
    if (!o || o[1] !== dR[0].t || o[2] !== dR[1].t) ko(nom + 'on divise la masse volumique de l\'espèce par celle de référence : ' + B);
    if (!r || !o || !proche(nb(o[1]) / nb(o[2]), nb(r[1]))) ko(nom + 'densité fausse, ou avec une unité : ' + R);
    // le bécher : rien n'est nommé avant le résultat ; ensuite le plus dense est en bas
    if (basAvant !== '?' || hautAvant !== '?') ko(nom + 'les couches ne doivent pas être nommées avant le calcul');
    var bas = lu('couche-bas'), haut = lu('couche-haut'), dense = dR[0].v > dR[1].v ? dR[0].n : dR[1].n, leger = dR[0].v > dR[1].v ? dR[1].n : dR[0].n;
    if (bas !== dense || haut !== leger) ko(nom + 'le plus dense (' + dense + ') doit être en bas : bas « ' + bas + ' », haut « ' + haut + ' »');
    H.jouer(6);
    var bil = lu('ligne1') || '';
    if (r && (nb(r[1]) < 1 ? !/inférieure à 1/.test(bil) || !/au-dessus/.test(bil) : !/supérieure à 1/.test(bil) || !/au fond/.test(bil))) ko(nom + 'le bilan doit situer la densité par rapport à 1 : ' + bil);
  } else {
    if (def !== 'ρ(X) = m(X) ÷ V(X)') ko(nom + 'définition : ' + def);
    if (!dV) return ko(nom + 'données illisibles : ' + D);
    if ((lu('volume') || '').indexOf('V = ' + dV[1] + ' ' + dV[2]) < 0) ko(nom + 'l\'éprouvette doit indiquer le volume des données');
    if (dm) {                                                                // on cherche ρ
      genres.rho = 1;
      var o1 = /^ρ\(([^)]+)\) = ([\d,]+) ÷ ([\d,]+)$/.exec(B), r1 = /^ρ\(([^)]+)\) = ([\d,]+) g\/mL$/.exec(R);
      if (!/^ρ\([^)]+\) = m ÷ V$/.test(A)) ko(nom + 'relation : ' + A);
      if (!o1 || o1[2] !== dm[1] || o1[3] !== dV[1] || dV[2] !== 'mL') ko(nom + 'on divise la masse par le volume en mL : ' + B);
      if (!r1 || !o1 || !proche(nb(o1[2]) / nb(o1[3]), nb(r1[2]))) ko(nom + 'masse volumique fausse : ' + R);
      if (balAvant !== dm[1] + ' g') ko(nom + 'la balance doit afficher la masse mesurée : ' + balAvant);
    } else {                                                                 // on cherche m, volume en litres
      genres.masse = 1;
      var cv = /^([\d,]+) L = ([\d,]+) mL$/.exec(A), r2 = /^m = ([\d,]+) × ([\d,]+) = ([\d,]+) g$/.exec(R);
      if (dR.length !== 1 || dR[0].u !== 'g/mL' || dV[2] !== 'L') return ko(nom + 'données attendues : ρ en g/mL et V en L — ' + D);
      if (!cv || cv[1] !== dV[1] || !proche(nb(cv[1]) * 1000, nb(cv[2]))) ko(nom + 'conversion du volume fausse : ' + A);
      if (B !== 'm = ρ(' + dR[0].n + ') × V') ko(nom + 'relation : ' + B);
      if (!r2 || !cv || r2[1] !== dR[0].t || r2[2] !== cv[2] || !proche(nb(r2[1]) * nb(r2[2]), nb(r2[3]))) ko(nom + 'produit faux, ou volume non converti : ' + R);
      if (balAvant !== '? g') ko(nom + 'la balance ne doit pas afficher la masse avant le calcul : ' + balAvant);
      if (r2 && lu('balance') !== r2[3] + ' g') ko(nom + 'la balance doit afficher la masse trouvée');
    }
    H.jouer(6);
  }
  var bilan = lu('ligne1') || '', pan = strip(H.panneau());
  if (!bilan || pan.indexOf(bilan) < 0 || pan.indexOf(R) < 0) ko(nom + 'le panneau doit reprendre le résultat et le bilan');
  rejeu(nom, 6);
});
['rho', 'masse', 'densite', 'gaz'].forEach(function (k) { if (!genres[k]) ko('volet 1 : situation manquante — ' + k); });

/* --- Volet 2 : identifier par les mesures ---------------------------------------------- */
var NEUTRE = '#ffffff', CANDIDAT = '#fef08a', ELIMINE = '#e2e8f0', TROUVE = '#86efac', types = {}, especes = {};
volets[1].onclick();
physs.forEach(function (bt) {
  bt.onclick(); n2++;
  var nom = ' [' + bt.textContent + '] ';
  if (!H.steps || H.steps.length !== 7) return ko(nom + '7 étapes attendues');
  H.remiseAZero(); board.update();
  // le tableau, relu cellule par cellule
  var T = [], rangs = role('rang');
  role('cellule').forEach(function (c) { if (!T[c.mvK]) T[c.mvK] = []; T[c.mvK][c.mvCol] = lit(c); });
  if (T.length !== 5 || rangs.length !== 5 || T.some(function (l) { return !l || l.length !== 4 || l.some(function (c) { return !c; }); })) return ko(nom + 'tableau de 5 espèces et 4 colonnes attendu');
  function couleurs() { return rangs.slice().sort(function (u, v) { return u.mvK - v.mvK; }).map(fond); }
  if (couleurs().some(function (c) { return c !== NEUTRE; }) || role('mesure').some(vu) || role('valeur').some(vu) || lu('ligne1') || lu('ligne2')) ko(nom + 'au départ : ni mesure, ni tri');
  // un critère lu sur la figure → les lignes qu'il garde
  function critere(k) {
    var v = lit(role('valeur').filter(function (o) { return o.mvK === k; })[0]) || '', m = lit(role('mesure').filter(function (o) { return o.mvK === k; })[0]) || '';
    var r = /^ρ = ([\d,]+) ÷ ([\d,]+) = ([\d,]+) g\/mL$/.exec(v), t = /^T éb = (\d+) °C$/.exec(v);
    if (r) {
      var d = /m = ([\d,]+) g · V = ([\d,]+) mL/.exec(m);
      if (!d || d[1] !== r[1] || d[2] !== r[2] || !proche(nb(r[1]) / nb(r[2]), nb(r[3]))) ko(nom + 'masse volumique mal calculée : ' + m + ' / ' + v);
      types.rho = 1; return function (l) { return proche(nb(l[1]), nb(r[3])); };
    }
    if (t) { types.teb = 1; return function (l) { return +l[2] === +t[1]; }; }
    if (/non miscible/.test(v)) { types.misc = 1; return function (l) { return l[3] === 'non'; }; }
    ko(nom + 'mesure illisible : ' + v); return function () { return true; };
  }
  H.jouer(1); if (role('valeur').some(vu)) ko(nom + 'la valeur arrive avant la mesure');
  H.jouer(2); if (couleurs().some(function (c) { return c !== NEUTRE; })) ko(nom + 'le tri arrive avant la fin de la mesure');
  var g1 = critere(0);
  H.jouer(3);
  var att1 = T.map(function (l) { return g1(l) ? CANDIDAT : ELIMINE; });
  if (couleurs().join() !== att1.join()) ko(nom + 'premier tri : attendu ' + att1.join() + ', affiché ' + couleurs().join());
  if (role('mesure').filter(vu).length !== 1 || lu('ligne1')) ko(nom + 'la deuxième mesure ou la conclusion arrive trop tôt');
  var reste1 = att1.filter(function (c) { return c === CANDIDAT; }).length, leg = lu('legende') || '';
  if (reste1 > 1 ? leg.indexOf('il reste ' + reste1 + ' candidats') < 0 : leg.indexOf('il reste un candidat') < 0) ko(nom + 'la légende doit compter les candidats restants (' + reste1 + ') : ' + leg);
  H.jouer(5); if (couleurs().join() !== att1.join()) ko(nom + 'le second tri arrive avant la fin de la mesure');
  var g2 = critere(1);
  H.jouer(6);
  var att2 = T.map(function (l) { return g1(l) && g2(l) ? TROUVE : ELIMINE; }), gagnants = T.filter(function (l) { return g1(l) && g2(l); });
  if (couleurs().join() !== att2.join()) ko(nom + 'second tri : attendu ' + att2.join() + ', affiché ' + couleurs().join());
  if (gagnants.length !== 1) return ko(nom + 'les deux mesures doivent désigner une seule espèce, pas ' + gagnants.length);
  var c1 = lu('ligne1') || '', lettre = / ([A-Z])$/.exec(bt.textContent);
  if (!lettre || !new RegExp('^Le liquide ' + lettre[1] + ', c\'est (l\'|le )' + gagnants[0][0] + '\\.$').test(c1)) ko(nom + 'conclusion attendue : ' + gagnants[0][0] + ' — ' + c1);
  if (lu('ligne2')) ko(nom + 'le bilan arrive trop tôt');
  especes[gagnants[0][0]] = 1;
  H.jouer(7);
  var b2 = lu('ligne2') || '', pan = strip(H.panneau());
  if (!b2 || pan.indexOf(c1) < 0 || pan.indexOf(b2) < 0) ko(nom + 'le panneau doit reprendre la conclusion et le bilan');
  if (/ne suffisait pas/.test(b2) !== (reste1 > 1) && /suffisait/.test(b2)) ko(nom + 'le bilan dit à tort si la première mesure suffisait : ' + b2);
  rejeu(nom, 7);
});
if (!types.rho || !types.teb || !types.misc || Object.keys(especes).length !== 3) ko('volet 2 : trois espèces différentes et les trois sortes de mesures attendues');

/* --- Volet 3 : les tests chimiques ---------------------------------------------- */
var TABLE = {
  'H₂O': { nom: /de l'eau H₂O/, materiel: /sulfate de cuivre anhydre, blanc/, obs: /bleu/, change: true },
  'CO₂': { nom: /dioxyde de carbone CO₂/, materiel: /eau de chaux/, obs: /se trouble/, change: true, bulles: true },
  'H₂': { nom: /dihydrogène H₂/, materiel: /allumette enflammée/, obs: /détonation.*pop/, effet: true },
  'O₂': { nom: /dioxygène O₂/, materiel: /bûchette incandescente/, obs: /se rallume/, flamme: true }
}, vusT = {};
volets[2].onclick();
tests.forEach(function (bt) {
  bt.onclick(); n3++;
  var nom = ' [test : ' + bt.textContent + '] ';
  if (!H.steps || H.steps.length !== 5) return ko(nom + '5 étapes attendues');
  H.remiseAZero(); board.update();
  var contenu = role('contenu')[0], pointe = role('pointe')[0];
  if (lu('materiel') || lu('observation') || lu('conclusion') || lu('ligne1') || lu('effet') || role('bulle').some(vu) || vu(pointe)) ko(nom + 'au départ : ni réactif, ni observation');
  var c0 = fond(contenu);
  H.jouer(1); var M = lu('materiel') || '';
  H.jouer(2);
  var taille0 = vu(pointe) ? pointe.visProp.size : 0;
  if (lu('observation') || lu('effet') || fond(contenu) !== c0) ko(nom + 'rien ne doit être observé avant la fin du geste');
  H.jouer(3);
  var O = lu('observation') || '', c1 = fond(contenu), effet = lu('effet'), bulles = role('bulle').some(vu), taille1 = vu(pointe) ? pointe.visProp.size : 0;
  if (lu('conclusion')) ko(nom + 'la conclusion arrive trop tôt');
  H.jouer(4);
  var C = lu('conclusion') || '', f = /(H₂O|CO₂|H₂|O₂)\.$/.exec(C), t = f && TABLE[f[1]];
  if (!t) return ko(nom + 'conclusion sans formule connue : ' + C);
  vusT[f[1]] = 1;
  if (!t.nom.test(C) || !t.materiel.test(M) || !t.obs.test(O)) ko(nom + 'réactif, observation et espèce ne vont pas ensemble : ' + M + ' / ' + O + ' / ' + C);
  if ((c1 !== c0) !== !!t.change) ko(nom + 'le contenu ne change de couleur que pour l\'eau et le dioxyde de carbone');
  if (!!effet !== !!t.effet || (t.effet && !/POP/.test(effet))) ko(nom + 'le « POP » n\'appartient qu\'au dihydrogène');
  if (bulles !== !!t.bulles) ko(nom + 'les bulles n\'appartiennent qu\'au barbotage');
  if ((taille1 > taille0) !== !!t.flamme) ko(nom + 'la flamme ne grandit que dans le dioxygène (' + taille0 + ' → ' + taille1 + ')');
  if (lu('ligne1')) ko(nom + 'le bilan arrive trop tôt');
  H.jouer(5);
  var bil = lu('ligne1') || '', pan = strip(H.panneau());
  if (!bil || pan.indexOf(O) < 0 || pan.indexOf(C) < 0 || pan.indexOf(bil) < 0) ko(nom + 'le panneau doit reprendre l\'observation, la conclusion et le bilan');
  rejeu(nom, 5);
});
if (Object.keys(vusT).length !== 4) ko('volet 3 : les quatre tests (eau, CO₂, H₂, O₂) sont attendus');
H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Identifier une espèce : ' + n1 + ' calculs de masse volumique et de densité refaits, ' + n2 + ' liquides identifiés (tris recalculés ligne par ligne), ' + n3 + ' tests chimiques jugés contre la table, rejeu vérifié.');
