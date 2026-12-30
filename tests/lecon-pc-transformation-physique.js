/*
 * La leçon « La transformation physique » (2nde, physique-chimie), montée avec
 * le VRAI JSXGraph (renderer « no »).
 *
 * Tout ce que la figure montre est relu et REFAIT à côté, avec une table
 * écrite ici (changement → état de départ, état d'arrivée, endo ou exo),
 * alors que la leçon déduit tout de l'ordre solide < liquide < gaz.
 *   Volet 1 — le triangle : trois états, six flèches, chacune partant du
 *   sommet de son état de départ vers celui de son état d'arrivée, deux
 *   flèches opposées jamais confondues ; seule la flèche choisie est mise en
 *   avant ; l'équation garde la même formule des deux côtés et ses lettres
 *   sont celles de la table ; l'avertissement fusion ≠ dissolution arrive
 *   après l'équation.
 *   Volet 2 — la flèche d'énergie va du milieu extérieur vers l'espèce pour
 *   un changement endothermique (Q > 0), de l'espèce vers l'extérieur pour un
 *   exothermique (Q < 0) ; couleur, phrase et panneau suivent ; les deux
 *   familles citent chacune leurs trois changements ; rien n'est dit avant
 *   son étape.
 *   Volet 3 — m, L et son signe relus sur l'écran, la conversion en kg
 *   refaite, Q = m × L recalculé, le signe et le sens de la flèche confrontés ;
 *   l'exemple du livre (20 g d'eau, 2258 kJ/kg) donne 45,16 kJ.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/transformation-physique.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function exp(h) { return String(h).replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function coul(o, cle) { return String(o.visProp[cle]).toLowerCase(); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) {
    return o.mvRole + ':' + vu(o) + (/^fleche-(chg|q)$/.test(o.mvRole) ? coul(o, 'strokecolor') + o.visProp.strokewidth + '@' + o.point2.X().toFixed(2) : '');
  }).join(','), H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function num(t) { return +String(t).replace('−', '-').replace(',', '.'); }

// changement → [départ, arrivée, endothermique]
var T = { 'fusion': ['s', 'l', true], 'vaporisation': ['l', 'g', true], 'sublimation': ['s', 'g', true], 'solidification': ['l', 's', false], 'liquéfaction': ['g', 'l', false], 'condensation': ['g', 's', false] };
var INV = { 'solidification': 'fusion', 'liquéfaction': 'vaporisation', 'condensation': 'sublimation' };
var NOM_ETAT = { s: 'solide', l: 'liquide', g: 'gazeux' };
var FORMULES = { 'eau H₂O': 'H_2O', 'éthanol C₂H₆O': 'C_2H_6O', 'fer Fe': 'Fe', 'dioxyde de carbone CO₂': 'CO_2', 'diiode I₂': 'I_2' };
var DE = { 'eau H₂O': 'de l\'eau', 'éthanol C₂H₆O': 'de l\'éthanol', 'fer Fe': 'du fer', 'dioxyde de carbone CO₂': 'du dioxyde de carbone', 'diiode I₂': 'du diiode' };

var volets = H.parClasse('tph-volet'), chgs = H.parClasse('tph-chg'), esps = H.parClasse('tph-espece'), calcs = H.parClasse('tph-calcul');
if (volets.length !== 3 || chgs.length !== 6 || esps.length < 4 || calcs.length < 4) ko('3 volets, 6 changements, au moins 4 espèces et 4 calculs attendus');
chgs.forEach(function (c) { if (!T[c.textContent]) ko('changement inconnu : ' + c.textContent); });
esps.forEach(function (c) { if (!FORMULES[c.textContent]) ko('espèce inconnue : ' + c.textContent); });
function eqAttendue(chg, esp) { var f = FORMULES[esp]; return f + '(' + T[chg][0] + ') → ' + f + '(' + T[chg][1] + ')'; }

/* --- Volet 1 : écrire l'équation ------------------------------------------------------ */
volets[0].onclick();
var n1 = 0;
chgs.forEach(function (cc, ic) {
  cc.onclick();
  esps.forEach(function (ce, ie) {
    if (ic > 0 && ie !== ic % esps.length) return;      // toutes les espèces pour la fusion, une par changement ensuite
    ce.onclick();
    var chg = cc.textContent, esp = ce.textContent, nom = '[équation ' + chg + ' ' + esp + '] ', N = H.steps.length;
    if (N !== 5) { ko(nom + '5 étapes attendues, ' + N + ' trouvées'); return; }
    n1++;
    for (var n = 0; n <= N; n++) {
      H.jouer(n);
      var noeuds = {}; vus('noeud').forEach(function (t) { noeuds[t.mvEtat] = t; });
      if (Object.keys(noeuds).sort().join() !== 'g,l,s') { ko(nom + 'les trois états doivent être affichés'); continue; }
      ['s', 'l', 'g'].forEach(function (k) { if (exp(noeuds[k].plaintext).indexOf('(' + k + ')') < 0) ko(nom + 'le sommet ' + k + ' ne porte pas sa lettre'); });
      if (!(noeuds.g.Y() > noeuds.s.Y() + 60) || Math.abs(noeuds.s.Y() - noeuds.l.Y()) > 1 || !(noeuds.s.X() < noeuds.l.X())) ko(nom + 'le triangle est mal posé');
      var F = vus('fleche-chg'), Nm = vus('nom-chg');
      if (F.length !== 6 || Nm.length !== 6) { ko(nom + 'six flèches et six noms attendus'); continue; }
      F.forEach(function (f) {
        var t = T[f.mvNom], A = noeuds[t[0]], B = noeuds[t[1]];
        function d(p, q) { return Math.sqrt(Math.pow(p.X() - q.X(), 2) + Math.pow(p.Y() - q.Y(), 2)); }
        if (!(d(f.point1, A) < d(f.point1, B) && d(f.point2, B) < d(f.point2, A)) || d(f.point1, A) > 75 || d(f.point2, B) > 75) ko(nom + 'la flèche « ' + f.mvNom + ' » ne va pas de ' + t[0] + ' vers ' + t[1]);
        F.forEach(function (g2) { if (g2 !== f && Math.abs((f.point1.X() + f.point2.X()) / 2 - (g2.point1.X() + g2.point2.X()) / 2) + Math.abs((f.point1.Y() + f.point2.Y()) / 2 - (g2.point1.Y() + g2.point2.Y()) / 2) < 8) ko(nom + 'deux flèches sont confondues'); });
        var lab = Nm.filter(function (x) { return x.mvNom === f.mvNom; })[0];
        if (!lab || exp(lab.plaintext) !== f.mvNom) { ko(nom + 'nom de flèche manquant : ' + f.mvNom); return; }
        var mx = (f.point1.X() + f.point2.X()) / 2, my = (f.point1.Y() + f.point2.Y()) / 2;
        if (Math.abs(lab.X() - mx) + Math.abs(lab.Y() - my) > 60) ko(nom + 'le nom « ' + f.mvNom + ' » est loin de sa flèche');
        // seule la flèche choisie est mise en avant, à partir de l'étape 1
        var avant = F.every(function (g2) { return g2 === f || f.visProp.strokewidth > g2.visProp.strokewidth; });
        if (avant !== (n >= 1 && f.mvNom === chg)) ko(nom + 'étape ' + n + ' : mise en avant de « ' + f.mvNom + ' »');
        if ((coul(lab, 'color') === coul(f, 'strokecolor')) !== (n >= 1 && f.mvNom === chg) && n >= 1 && f.mvNom === chg) ko(nom + 'le nom de la flèche choisie ne prend pas sa couleur');
      });
      // les noms ne se chevauchent pas (même hauteur ⇒ écart horizontal suffisant)
      function large(t) { var w = 7.2 * t.mvNom.length, ax = t.visProp.anchorx, x = t.X(); return ax === 'left' ? [x, x + w] : ax === 'right' ? [x - w, x] : [x - w / 2, x + w / 2]; }
      Nm.forEach(function (a, i) { Nm.forEach(function (b2, j) { var A = large(a), B = large(b2); if (j > i && Math.abs(a.Y() - b2.Y()) < 14 && A[0] < B[1] + 4 && B[0] < A[1] + 4) ko(nom + 'les noms « ' + a.mvNom + ' » et « ' + b2.mvNom + ' » se chevauchent'); }); });
      var Et = lu('etats'), Eq = lu('equation');
      if ((Et !== null) !== (n >= 2) || (Eq !== null) !== (n >= 3) || (lu('diss1') !== null) !== (n >= 4) || (lu('diss2') !== null) !== (n >= 4) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
      if (Et !== null && Et !== 'état ' + NOM_ETAT[T[chg][0]] + ' (' + T[chg][0] + ') → état ' + NOM_ETAT[T[chg][1]] + ' (' + T[chg][1] + ')') ko(nom + 'états : ' + Et);
      if (Eq !== null && Eq !== eqAttendue(chg, esp)) ko(nom + 'équation : ' + Eq + ' au lieu de ' + eqAttendue(chg, esp));
      if (n < 3 && exp(H.panneau()).indexOf(eqAttendue(chg, esp)) >= 0) ko(nom + 'étape ' + n + ' : le panneau donne l\'équation trop tôt');
      if (lu('titre') !== 'Quelle équation pour la ' + chg + ' ' + DE[esp] + ' ?') ko(nom + 'titre : ' + lu('titre'));
      if (vus('esp-boite').length || vus('fleche-q').length || vus('calcul').length) ko(nom + 'un élément d\'un autre volet est visible');
    }
    if (exp(H.panneau()).indexOf(eqAttendue(chg, esp)) < 0) ko(nom + 'le panneau ne reprend pas l\'équation');
    var d1 = lu('diss1'), d2 = lu('diss2');
    if (!/NaCl\(s\) → NaCl\(l\)/.test(d1) || !/fusion/.test(d1) || !/NaCl\(s\) → Na\^\+\(aq\) \+ Cl\^−\(aq\)/.test(d2) || !/dissolution/.test(d2)) ko(nom + 'fusion ≠ dissolution : ' + d1 + ' / ' + d2);
    rejeu(nom, 2); rejeu(nom, N);
  });
});

/* --- Volet 2 : endothermique ou exothermique ------------------------------------------ */
volets[1].onclick();
var n2 = 0, coulVues = {};
chgs.forEach(function (cc, ic) {
  cc.onclick(); esps[ic % esps.length].onclick();
  var chg = cc.textContent, esp = esps[ic % esps.length].textContent, endo = T[chg][2], nom = '[énergie ' + chg + '] ', N = H.steps.length;
  if (N !== 6) { ko(nom + '6 étapes attendues'); return; }
  n2++;
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var bo = vus('esp-boite')[0], ex = vus('ext')[0], fl = vus('fleche-q')[0], S = lu('signe'), Q = lu('q-signe');
    if ((!!bo) !== (n >= 1) || (!!ex) !== (n >= 1) || (!!fl) !== (n >= 2) || (Q !== null) !== (n >= 3) || (S !== null) !== (n >= 3) || (lu('palier') !== null) !== (n >= 4) ||
        (lu('fam-endo') !== null) !== (n >= 5) || (lu('fam-exo') !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (n < 3 && /thermique\b/.test([lu('legende'), exp(H.panneau()).split('Le verdict')[1]].join(' ').replace(/transfert thermique/g, ''))) ko(nom + 'étape ' + n + ' : le verdict est donné trop tôt');
    if (vus('noeud').length || vus('fleche-chg').length || vus('calcul').length || vus('donnees').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (!bo) continue;
    if (lu('esp-eq') !== eqAttendue(chg, esp)) ko(nom + 'équation dans la boîte : ' + lu('esp-eq'));
    var bx = bo.dataX, ex2 = ex.dataX, bMin = Math.min.apply(null, bx), bMax = Math.max.apply(null, bx), eMin = Math.min.apply(null, ex2), eMax = Math.max.apply(null, ex2);
    if (!(eMin < bMin && bMax < eMax)) ko(nom + 'l\'espèce n\'est pas dans le milieu extérieur');
    if (!fl) continue;
    var x1 = fl.point1.X(), x2 = fl.point2.X();
    // la flèche est entre le bord du milieu extérieur et la boîte de l'espèce, et pointe vers celui qui reçoit
    if (Math.min(x1, x2) < eMin || Math.max(x1, x2) > bMin + 0.01) ko(nom + 'la flèche d\'énergie sort de la zone entre l\'extérieur et l\'espèce');
    if ((x2 > x1) !== endo) ko(nom + 'étape ' + n + ' : la flèche d\'énergie pointe dans le mauvais sens');
    if (n >= 3 && Math.abs(x2 - x1) < 80) ko(nom + 'la flèche d\'énergie est trop courte');
    coulVues[endo] = coul(fl, 'strokecolor');
    if (Q !== null) {
      if (Q !== (endo ? 'Q > 0' : 'Q < 0')) ko(nom + 'signe : ' + Q);
      if (!new RegExp((endo ? 'reçoit' : 'cède') + ' de l\'énergie : Q ' + (endo ? '>' : '<') + ' 0, la ' + chg + ' est ' + (endo ? 'endo' : 'exo') + 'thermique\\.$').test(S)) ko(nom + 'phrase : ' + S);
      if (coul(role('signe')[0], 'color') !== coul(fl, 'strokecolor')) ko(nom + 'la phrase n\'a pas la couleur de la flèche');
      if (exp(H.panneau()).indexOf('La ' + chg + ' est ' + (endo ? 'endothermique' : 'exothermique')) < 0) ko(nom + 'le panneau ne donne pas le verdict');
    }
    if (n === N && lu('ligne1') !== 'Vers un état ' + (endo ? 'moins' : 'plus') + ' ordonné : l\'espèce ' + (endo ? 'reçoit' : 'cède') + ' de l\'énergie.') ko(nom + 'bilan : ' + lu('ligne1'));
  }
  var fe = lu('fam-endo'), fx = lu('fam-exo');
  Object.keys(T).forEach(function (k) { if ((fe.indexOf(k) >= 0) !== T[k][2] || (fx.indexOf(k) >= 0) !== !T[k][2]) ko(nom + '« ' + k + ' » est rangée dans la mauvaise famille'); });
  if (!/^Endothermiques \(Q > 0\)/.test(fe) || !/^Exothermiques \(Q < 0\)/.test(fx) || !/température reste constante/.test(lu('palier'))) ko(nom + 'familles ou palier mal énoncés');
  rejeu(nom, 2); rejeu(nom, N);
});
if (!coulVues[true] || !coulVues[false] || coulVues[true] === coulVues[false]) ko('volet 2 : endothermique et exothermique doivent avoir deux couleurs');

/* --- Volet 3 : Q = m × L --------------------------------------------------------------- */
volets[2].onclick();
var n3 = 0, livre = false, signes = {}, enKg = false;
calcs.forEach(function (cc) {
  cc.onclick();
  var lab = cc.textContent, nom = '[' + lab + '] ', N = H.steps.length;
  if (N !== 6) { ko(nom + '6 étapes attendues'); return; }
  n3++;
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var D = lu('donnees'), Cv = lu('convertir'), Fo = lu('formule'), Ca = lu('calcul'), S3 = lu('signe3'), fl = vus('fleche-q')[0];
    if ((D !== null) !== (n >= 1) || (Cv !== null) !== (n >= 2) || (Fo !== null) !== (n >= 3) || (Ca !== null) !== (n >= 4) || (S3 !== null) !== (n >= 5) || (!!fl) !== (n >= 5) ||
        (lu('q-signe') !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N) || (vus('esp-boite').length === 1) !== (n >= 1)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('noeud').length || vus('signe').length || vus('fam-endo').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (D === null) continue;
    var md = /^m = ([\d,]+) (g|kg) · L_([a-zé]+) = (?:−L_([a-zé]+) = )?(−?\d+) kJ·kg\^−1$/.exec(D);
    if (!md || !T[md[3]]) { ko(nom + 'données illisibles : ' + D); continue; }
    var chg = md[3], endo = T[chg][2], L = num(md[5]), mkg = md[2] === 'kg' ? num(md[1]) : num(md[1]) / 1000, Q = Math.round(mkg * L * 1000) / 1000;
    if ((L > 0) !== endo || (!!md[4]) !== !endo || (md[4] && md[4] !== INV[chg])) ko(nom + 'le signe de L ne va pas avec « ' + chg + ' » : ' + D);
    if (lab.indexOf(md[1].replace(',0', '') + ' ' + md[2]) < 0) ko(nom + 'la masse des données n\'est pas celle de la pastille');
    if (lu('titre') !== lab + ' : quelle énergie ?') ko(nom + 'titre : ' + lu('titre'));
    var eqm = /^(\S+)\(([slg])\) → (\S+)\(([slg])\)$/.exec(lu('esp-eq') || '');
    if (!eqm || eqm[1] !== eqm[3] || eqm[2] !== T[chg][0] || eqm[4] !== T[chg][1]) ko(nom + 'équation dans la boîte : ' + lu('esp-eq'));
    if (Cv !== null) {
      if (md[2] === 'g') { var mc = /^m = ([\d,]+) g = ([\d,]+) kg$/.exec(Cv); if (!mc || mc[1] !== md[1] || Math.abs(num(mc[2]) - mkg) > 1e-9) ko(nom + 'conversion : ' + Cv); }
      else { enKg = true; if (!/déjà en kilogrammes/.test(Cv)) ko(nom + 'conversion inutile non signalée : ' + Cv); }
    }
    if (Fo !== null && Fo !== 'Q = m × L_' + chg) ko(nom + 'formule : ' + Fo);
    if (Ca !== null) {
      var mq = /^Q = ([\d,]+) × \(?(−?\d+)\)? = (−?[\d,]+) kJ$/.exec(Ca);
      if (!mq || Math.abs(num(mq[1]) - mkg) > 1e-9 || num(mq[2]) !== L || Math.abs(num(mq[3]) - Q) > 1e-9) ko(nom + 'calcul : ' + Ca + ' (attendu ' + Q + ')');
      if (L < 0 && Ca.indexOf('(−') < 0) ko(nom + 'le nombre négatif doit être entre parenthèses');
      if (/Vaporiser 20 g d'eau/.test(lab)) { livre = true; if (Ca !== 'Q = 0,020 × 2258 = 45,16 kJ') ko(nom + 'l\'exemple du livre donne 0,020 × 2258 = 45,16 kJ, pas ' + Ca); }
      var pn = exp(H.panneau());
      if (pn.indexOf('Q = ' + mq[3] + ' kJ') < 0 || pn.indexOf(String(Math.round(Q * 1000)).replace('-', '−') + ' J') < 0) ko(nom + 'le panneau ne reprend pas le résultat en kJ et en J : ' + pn.slice(-60));
    } else if (/Q = −?[\d,]+ kJ/.test(exp(H.panneau()) + lu('legende'))) ko(nom + 'étape ' + n + ' : le résultat est donné trop tôt');
    if (S3 !== null) {
      signes[Q > 0] = 1;
      var abs = String(Math.abs(Q)).replace('.', ',');
      if (!new RegExp('^Q ' + (Q > 0 ? '>' : '<') + ' 0 : .+ ' + (Q > 0 ? 'reçoit ' + abs + ' kJ du' : 'cède ' + abs + ' kJ au') + ' milieu extérieur\\.$').test(S3)) ko(nom + 'interprétation : ' + S3);
      if ((fl.point2.X() > fl.point1.X()) !== (Q > 0)) ko(nom + 'la flèche d\'énergie pointe dans le mauvais sens');
      if (lu('q-signe') !== 'Q = ' + String(Q).replace('.', ',').replace('-', '−') + ' kJ') ko(nom + 'valeur sur la flèche : ' + lu('q-signe'));
      if (coul(fl, 'strokecolor') !== coulVues[Q > 0]) ko(nom + 'la flèche n\'a pas la couleur de son sens');
    }
    if (n === N && lu('ligne1') !== 'Q = ' + String(Q).replace('.', ',').replace('-', '−') + ' kJ : transformation ' + (endo ? 'endothermique' : 'exothermique') + '.') ko(nom + 'bilan : ' + lu('ligne1'));
  }
  rejeu(nom, 3); rejeu(nom, N);
});
if (!livre) ko('volet 3 : l\'exemple du livre (vaporiser 20 g d\'eau) manque');
if (!signes[true] || !signes[false]) ko('volet 3 : il faut des calculs à Q positif et à Q négatif');
if (!enKg) ko('volet 3 : il faut un calcul dont la masse est déjà en kilogrammes');

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('La transformation physique : ' + n1 + ' équations relues sur le triangle, ' + n2 + ' changements d\'état classés (sens de la flèche d\'énergie, signe de Q), ' + n3 + ' calculs Q = m × L refaits, rejeu vérifié.');
