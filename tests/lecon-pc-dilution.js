/*
 * La leçon « La dilution » (2nde, physique-chimie), montée avec le VRAI
 * JSXGraph (renderer « no »).
 *
 * Tout ce que la figure montre est relu et REFAIT à côté.
 *   Volet 1 — pour chaque facteur : rien avant la première étape ; le
 *   prélèvement contient douze points de soluté et m = t × V est recalculé ;
 *   après l'ajout d'eau, les MÊMES douze points, tous dans le liquide, une
 *   hauteur multipliée par le facteur, un volume affiché multiplié d'autant,
 *   une teinte divisée d'autant ; t(fille) = m ÷ V est refait après conversion
 *   des mL ; le facteur F est retrouvé par les concentrations ET par les
 *   volumes.
 *   Volet 2 — les six situations : une seule inconnue, celle de la pastille ;
 *   la loi écrite est celle qui convient aux données (conservation de la
 *   masse, ou définition de F) ; le calcul reprend exactement les données et
 *   son résultat est recalculé ici à partir d'elles, avec la bonne unité (F
 *   n'en a pas) ; à la fin t(mère) × V(mère) = t(fille) × V(fille) quand les
 *   quatre sont connues ; le bilan (F, volume d'eau) est refait.
 *   Volet 3 — pour chaque facteur et chaque fiole : V(mère) = V(fille) ÷ F
 *   recalculé, et c'est le volume d'une vraie pipette jaugée ; le bécher
 *   avant la pipette ; la pipette remplie jusqu'à son trait (zoom : bas du
 *   ménisque sur le trait, pas avant) ; vidée dans la fiole, qui garde la
 *   teinte de la mère ; l'eau aux deux tiers, on bouche ; le niveau final et
 *   le ménisque sur le trait de jauge ; la teinte pâlit à chaque ajout, et
 *   davantage pour le plus grand facteur ; t(fille) = t(mère) ÷ F refait.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/dilution.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function strip(h) { return String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(/−/g, '-').replace(',', '.')); }
function proche(u, v) { return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? strip(o.plaintext) : null; }
function haut(r) { return Math.max.apply(null, role(r)[0].dataY); }
function bas(r) { return Math.min.apply(null, role(r)[0].dataY); }
function teinte(r) { return +role(r)[0].visProp.fillopacity; }
function creux() { return Math.min.apply(null, role('menisque')[0].dataY.slice(0, 21)); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o); }).join(','),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }

var volets = H.parClasse('dil-volet'), facteurs = H.parClasse('dil-facteur'), situations = H.parClasse('dil-situation'), preps = H.parClasse('dil-prep'), fioles = H.parClasse('dil-fiole');
if (volets.length !== 3 || facteurs.length !== 3 || situations.length !== 6 || preps.length !== 2 || fioles.length !== 3) ko('3 volets, 3 facteurs, 6 situations, 2 facteurs de préparation et 3 fioles attendus');
var n1 = 0, n2 = 0, n3 = 0;

/* --- Volet 1 : diluer ------------------------------------------------------ */
volets[0].onclick();
facteurs.forEach(function (bt) {
  bt.onclick(); n1++;
  var F = +/(\d+) fois/.exec(bt.textContent)[1], nom = ' [diluer ' + F + ' fois] ';
  if (!H.steps || H.steps.length !== 4) return ko(nom + '4 étapes attendues');
  H.remiseAZero(); board.update();
  if (role('solute').some(vu) || role('fille-liquide').some(vu) || lu('ligne1') || lu('fille-t')) ko(nom + 'rien dans le second récipient avant la première étape');
  if (lu('titre').indexOf('Diluer ' + F + ' fois') < 0) ko(nom + 'titre : ' + lu('titre'));
  H.jouer(1);
  var pts = role('solute').filter(vu), y0 = bas('fille-liquide'), h1 = haut('fille-liquide') - y0, o1 = teinte('fille-teinte');
  var xs = role('fille-liquide')[0].dataX, xg = Math.min.apply(null, xs), xd = Math.max.apply(null, xs);
  function dedans() { var h = haut('fille-liquide'); return role('solute').every(function (p) { return p.X() > xg && p.X() < xd && p.Y() > y0 && p.Y() < h; }); }
  if (pts.length !== 12 || !dedans()) ko(nom + 'douze points de soluté, tous dans le prélèvement');
  var c = /^m = t × V = ([\d,]+) × ([\d,]+) = ([\d,]+) g/.exec(lu('ligne1') || '');
  if (!c || !proche(nb(c[1]) * nb(c[2]), nb(c[3]))) return ko(nom + 'm = t × V faux : ' + lu('ligne1'));
  var tm = nb(c[1]), V0 = nb(c[2]) * 1000, mT = c[3];
  var vol = /(\d+) mL/.exec(lu('niveau-volume') || '');
  if (!vol || !proche(+vol[1], V0)) ko(nom + 'le volume prélevé affiché n\'est pas celui du calcul');
  if (lu('fille-t') !== 't = ' + c[1] + ' g/L' || lu('fille-nom') !== 'le prélèvement') ko(nom + 'le prélèvement a la concentration de la mère');
  if ((lu('fille-solute') || '').indexOf(mT + ' g') < 0) ko(nom + 'la masse de soluté doit être écrite à côté des points');
  var places = pts.map(function (p) { return p.X().toFixed(3); }).join();
  H.steps[1].step(0.5); board.update();
  if (!(haut('fille-liquide') - y0 > h1 + 1) || !(teinte('fille-teinte') < o1) || !dedans()) ko(nom + 'pendant l\'ajout d\'eau : le niveau monte, la teinte pâlit, le soluté reste dans le liquide');
  H.jouer(2);
  pts = role('solute').filter(vu);
  if (pts.length !== 12 || pts.map(function (p) { return p.X().toFixed(3); }).join() !== places || !dedans()) ko(nom + 'après dilution : les mêmes douze points, dans le liquide');
  if (!proche(haut('fille-liquide') - y0, F * h1)) ko(nom + 'la hauteur de liquide doit être multipliée par ' + F);
  if (!proche(teinte('fille-teinte'), o1 / F)) ko(nom + 'la teinte doit être divisée par ' + F);
  vol = /(\d+) mL/.exec(lu('niveau-volume') || '');
  if (!vol || !proche(+vol[1], V0 * F)) ko(nom + 'volume affiché ' + lu('niveau-volume') + ' au lieu de ' + (V0 * F) + ' mL');
  if (lu('fille-t') !== 't = ?' || lu('fille-nom') !== 'solution fille') ko(nom + 'la concentration de la fille n\'est pas encore calculée');
  if (strip(H.panneau()).indexOf('la solution fille aussi') < 0) ko(nom + 'le panneau doit dire que la masse de soluté est la même');
  H.jouer(3);
  var d = /^Toujours ([\d,]+) g, dans (\d+) mL = ([\d,]+) L : +t = ([\d,]+) ÷ ([\d,]+) = ([\d,]+) g\/L$/.exec(lu('ligne1') || '');
  if (!d) return ko(nom + 'calcul de t(fille) illisible : ' + lu('ligne1'));
  if (d[1] !== mT || d[4] !== mT || +d[2] !== V0 * F || !proche(nb(d[3]), V0 * F / 1000) || d[5] !== d[3] || !proche(nb(d[4]) / nb(d[5]), nb(d[6]))) ko(nom + 't(fille) faux : ' + lu('ligne1'));
  if (!proche(nb(d[6]), tm / F) || lu('fille-t') !== 't = ' + d[6] + ' g/L') ko(nom + 't(fille) doit valoir t(mère) ÷ ' + F);
  if (lu('ligne2')) ko(nom + 'le facteur arrive trop tôt');
  H.jouer(4);
  var f = /^F = ([\d,]+) ÷ ([\d,]+) = (\d+) ÷ (\d+) = (\d+)/.exec(lu('ligne2') || '');
  if (!f || !proche(nb(f[1]) / nb(f[2]), F) || !proche(+f[3] / +f[4], F) || +f[5] !== F) ko(nom + 'F retrouvé par les concentrations et par les volumes : ' + lu('ligne2'));
  else if (nb(f[1]) !== tm || f[2] !== d[6] || +f[3] !== V0 * F || +f[4] !== V0) ko(nom + 'F doit reprendre les valeurs de la figure : ' + lu('ligne2'));
  if (strip(H.panneau()).indexOf('F = ' + F) < 0 || (lu('legende') || '').indexOf('divisée par ' + F) < 0) ko(nom + 'panneau et légende doivent nommer le facteur');
  rejeu(nom, 4);
});

/* --- Volet 2 : la loi et le facteur F ---------------------------------------- */
volets[1].onclick();
var CLES = { 't(mère)': 'tm', 'V(mère)': 'Vm', 't(fille)': 'tf', 'V(fille)': 'Vf', F: 'F' }, UNITE = { tm: 'g/L', tf: 'g/L', Vm: 'mL', Vf: 'mL', F: null };
var LOI_M = 't(mère) × V(mère) = t(fille) × V(fille)', cherchees = {};
function donnees() {
  var d = {}, inconnues = [];
  ['tm', 'Vm', 'tf', 'Vf'].forEach(function (k) {
    var m = /^(\S+) = (\?|—|([\d,]+) (g\/L|mL))$/.exec(lu('case-' + k) || '');
    if (!m || CLES[m[1]] !== k) return ko('case ' + k + ' illisible : ' + lu('case-' + k));
    if (m[2] === '?') inconnues.push(k); else if (m[2] !== '—') { if (m[4] !== UNITE[k]) ko('unité de ' + k); d[k] = { v: nb(m[3]), t: m[3] }; }
  });
  var f = /F = (\?|\d+)$/.exec(lu('case-F') || '');
  if (f) { if (f[1] === '?') inconnues.push('F'); else d.F = { v: +f[1], t: f[1] }; }
  return { d: d, inconnues: inconnues };
}
function attendu(ch, d) {
  function a(k) { return d[k] ? d[k].v : NaN; }
  if (ch === 'F') return d.tm ? a('tm') / a('tf') : a('Vf') / a('Vm');
  if (d.F) return ch === 'Vm' ? a('Vf') / a('F') : ch === 'Vf' ? a('F') * a('Vm') : ch === 'tf' ? a('tm') / a('F') : a('tf') * a('F');
  return ch === 'tm' ? a('tf') * a('Vf') / a('Vm') : ch === 'tf' ? a('tm') * a('Vm') / a('Vf') : ch === 'Vm' ? a('tf') * a('Vf') / a('tm') : a('tm') * a('Vm') / a('tf');
}
situations.forEach(function (bt) {
  bt.onclick(); n2++;
  var ch = CLES[/^(\S+) = \?/.exec(bt.textContent)[1]], nom = ' [' + bt.textContent + '] ';
  cherchees[ch] = 1;
  if (!H.steps || H.steps.length !== 5) return ko(nom + '5 étapes attendues');
  H.remiseAZero(); board.update();
  if (lu('case-tm') || lu('case-F') || lu('rel-loi') || lu('rel-calcul')) ko(nom + 'ni données ni calcul avant la première étape');
  H.jouer(1);
  var D = donnees(), d = D.d;
  if (D.inconnues.length !== 1 || D.inconnues[0] !== ch) return ko(nom + 'une seule inconnue, celle de la pastille : ' + D.inconnues.join());
  if (lu('rel-loi') || lu('rel-isole')) ko(nom + 'la loi arrive trop tôt');
  if (isNaN(attendu(ch, d))) return ko(nom + 'les données ne suffisent pas à trouver ' + ch);
  H.jouer(2);
  var parF = ch === 'F' || !!d.F, L = lu('rel-loi');
  if (parF ? !/^F = (t\(mère\) ÷ t\(fille\)|V\(fille\) ÷ V\(mère\))$/.test(L) : L !== LOI_M) ko(nom + 'loi écrite : ' + L);
  if (parF && (/t\(/.test(L)) !== !!(d.tm || d.tf)) ko(nom + 'la définition de F choisie ne correspond pas aux données : ' + L);
  if (lu('rel-calcul')) ko(nom + 'le calcul arrive trop tôt');
  H.jouer(3);
  var I = lu('rel-isole');
  if (ch === 'F' ? I !== null : !I || I.indexOf(Object.keys(CLES).filter(function (k) { return CLES[k] === ch; })[0] + ' = ') !== 0) ko(nom + 'on isole ce qu\'on cherche : ' + I);
  if (donnees().inconnues[0] !== ch) ko(nom + 'le « ? » reste jusqu\'au calcul');
  H.jouer(4);
  var C = lu('rel-calcul') || '', mc = /^(\S+) = ([\d,]+(?: [×÷] [\d,]+)+) = ([\d,]+)(?: (g\/L|mL))?$/.exec(C);
  if (!mc) return ko(nom + 'calcul illisible : ' + C);
  var jetons = mc[2].split(' '), val = nb(jetons[0]), k;
  for (k = 1; k < jetons.length; k += 2) val = jetons[k] === '×' ? val * nb(jetons[k + 1]) : val / nb(jetons[k + 1]);
  if (CLES[mc[1]] !== ch || (mc[4] || null) !== UNITE[ch] || !proche(val, nb(mc[3]))) ko(nom + 'calcul faux, ou mauvaise unité : ' + C);
  if (!proche(nb(mc[3]), attendu(ch, d))) ko(nom + 'résultat ' + mc[3] + ' au lieu de ' + attendu(ch, d));
  var utilises = jetons.filter(function (x, i) { return i % 2 === 0; }).sort().join('|'), dispo = Object.keys(d).map(function (x) { return d[x].t; }).sort().join('|');
  if (utilises !== dispo) ko(nom + 'le calcul doit reprendre toutes les données, et elles seules : ' + C);
  var apres = donnees();
  if (apres.inconnues.length || !apres.d[ch] || !proche(apres.d[ch].v, nb(mc[3]))) ko(nom + 'la case de l\'inconnue doit afficher le résultat');
  var a = apres.d;
  if (a.tm && a.Vm && a.tf && a.Vf && !proche(a.tm.v * a.Vm.v, a.tf.v * a.Vf.v)) ko(nom + 'la masse de soluté n\'est pas conservée');
  if (a.F && !(a.F.v > 1)) ko(nom + 'F doit être plus grand que 1');
  if (lu('rel-suite')) ko(nom + 'le bilan arrive trop tôt');
  H.jouer(5);
  var B = lu('rel-suite') || '';
  if (!B || strip(H.panneau()).indexOf(C) < 0 || strip(H.panneau()).indexOf(B) < 0) ko(nom + 'le panneau doit reprendre le calcul et le bilan');
  var bf = /F = ([\d,]+) ÷ ([\d,]+) = (\d+)/.exec(B);
  if (bf) {
    var Fv = a.Vf && a.Vm ? a.Vf.v / a.Vm.v : a.tm.v / a.tf.v;
    if (!proche(nb(bf[1]) / nb(bf[2]), +bf[3]) || !proche(+bf[3], Fv)) ko(nom + 'F du bilan faux : ' + B);
  } else if (!a.F) ko(nom + 'le bilan doit donner le facteur de dilution : ' + B);
  var eau = /(\d+) − (\d+) = (\d+) mL d'eau/.exec(B);
  if (/eau \?/.test(lu('titre'))) {
    if (!eau || +eau[1] !== a.Vf.v || +eau[2] !== a.Vm.v || +eau[1] - +eau[2] !== +eau[3] || !/TOTAL/.test(B)) ko(nom + 'le bilan doit distinguer le volume total du volume d\'eau : ' + B);
  }
  rejeu(nom, 5);
});
if (Object.keys(cherchees).length !== 5) ko('les cinq grandeurs (t et V de la mère et de la fille, F) doivent chacune être cherchées au moins une fois');

/* --- Volet 3 : réaliser la dilution ------------------------------------------ */
volets[2].onclick();
var PIPETTES_JAUGEES = [1, 2, 5, 10, 20, 25, 50], yJ = role('jauge')[0].dataY[0], finales = {};
preps.forEach(function (bp, i) {
  fioles.forEach(function (bf, j) {
    bp.onclick(); bf.onclick(); n3++;
    var F = +/(\d+) fois/.exec(bp.textContent)[1], Vf = +/(\d+) mL/.exec(bf.textContent)[1], Vm = Vf / F, nom = ' [réaliser, ' + F + ' fois, ' + Vf + ' mL] ';
    if (!H.steps || H.steps.length !== 6) return ko(nom + '6 étapes attendues');
    if (PIPETTES_JAUGEES.indexOf(Vm) < 0) ko(nom + 'aucune pipette jaugée de ' + Vm + ' mL');
    H.remiseAZero(); board.update();
    if (lu('ligne1') || role('becher-liquide').some(vu) || role('pipette').some(vu) || role('niveau').some(vu) || role('menisque').some(vu)) ko(nom + 'au départ : bécher et fiole vides, pas de pipette, pas de calcul');
    if (lu('titre').indexOf('Diluer ' + F + ' fois') < 0 || lu('titre').indexOf(Vf + ' mL') < 0) ko(nom + 'titre : ' + lu('titre'));
    H.jouer(1);
    var L = lu('ligne1') || '', c = /^V\(mère\) = V\(fille\) ÷ F = (\d+) ÷ (\d+) = ([\d,]+) mL$/.exec(L);
    if (!c || +c[1] !== Vf || +c[2] !== F || !proche(nb(c[3]), Vm)) ko(nom + 'V(mère) = V(fille) ÷ F faux : ' + L);
    if (role('becher-liquide').some(vu)) ko(nom + 'on calcule avant de manipuler');
    H.jouer(2);
    if (!role('becher-liquide').some(vu) || role('pipette').some(vu) || !/① .*bécher/.test(lu('legende')) || !/bécher/.test(lu('ligne2') || '')) ko(nom + 'geste 1 : la solution mère dans un bécher, pas encore de pipette');
    var nb2 = haut('becher-liquide');
    H.steps[2].step(0.5); board.update();
    if (!(creux() < role('menisque-trait')[0].dataY[0] - 1) || lu('lab-menisque') || !(haut('pipette-liquide') < role('pipette-trait')[0].dataY[0] - 1)) ko(nom + 'à mi-chemin du prélèvement : le liquide n\'a pas atteint le trait de la pipette');
    H.jouer(3);
    var px = role('pipette')[0].dataX, bx = role('becher-liquide')[0].dataX;
    if (!role('pipette').some(vu) || Math.min.apply(null, px) < Math.min.apply(null, bx) || Math.max.apply(null, px) > Math.max.apply(null, bx)) ko(nom + 'geste 2 : la pipette plonge dans le bécher');
    if (!proche(haut('pipette-liquide'), role('pipette-trait')[0].dataY[0])) ko(nom + 'la pipette doit être remplie jusqu\'à son trait');
    if (!proche(creux(), role('menisque-trait')[0].dataY[0]) || !/pipette/.test(lu('lab-zoom') || '') || !lu('lab-menisque')) ko(nom + 'zoom : le bas du ménisque sur le trait de la pipette');
    if (!(haut('becher-liquide') < nb2) || role('niveau').some(vu)) ko(nom + 'le bécher se vide un peu, la fiole est encore vide');
    if ((lu('lab-pipette') || '').indexOf('pipette jaugée de ' + Vm + ' mL') < 0 || !/propipette/.test(lu('ligne2') || '') || !/② /.test(lu('legende'))) ko(nom + 'geste 2 : pipette jaugée de ' + Vm + ' mL et propipette');
    H.steps[3].step(0.7); board.update();
    var col = role('jauge')[0].dataX;
    px = role('pipette')[0].dataX;
    if (Math.abs((Math.min.apply(null, px) + Math.max.apply(null, px)) / 2 - (col[0] + col[1]) / 2) > 1e-6 || !(haut('pipette-liquide') < role('pipette-trait')[0].dataY[0] - 1) || !role('niveau').some(vu)) ko(nom + 'pendant le geste 3 : la pipette se vide au-dessus de la fiole');
    H.jouer(4);
    var y0 = bas('niveau'), part = (haut('niveau') - y0) / (yJ - y0), o4 = teinte('niveau-teinte');
    if (role('pipette').some(vu) || role('pipette-liquide').some(vu) || !role('niveau').some(vu) || !(part > 0.03 && part < 0.25)) ko(nom + 'geste 3 : le prélèvement au fond de la fiole, pipette rangée (' + part.toFixed(2) + ')');
    if (role('menisque').some(vu) || role('pissette').some(vu) || role('bouchon').some(vu)) ko(nom + 'geste 3 : ni zoom, ni pissette, ni bouchon');
    if (!/fiole jaugée de/.test(lu('ligne2') || '') || !/③ /.test(lu('legende'))) ko(nom + 'verrerie du geste 3');
    H.steps[4].step(0.5); board.update();
    if (!role('pissette').some(vu) || role('bouchon').some(vu)) ko(nom + 'pendant le geste 4 : pissette en place, fiole ouverte');
    H.jouer(5);
    var part5 = (haut('niveau') - y0) / (yJ - y0), o5 = teinte('niveau-teinte');
    if (!(part5 > 0.33 && part5 < 0.8) || !role('bouchon').some(vu) || role('pissette').some(vu)) ko(nom + 'geste 4 : de l\'eau aux deux tiers environ, puis on bouche pour agiter (' + part5.toFixed(2) + ')');
    if (!(o5 < o4)) ko(nom + 'la solution pâlit quand on ajoute l\'eau');
    if (role('menisque').some(vu) || !/pissette/.test(lu('ligne2') || '') || !/④ /.test(lu('legende'))) ko(nom + 'geste 4 : pas encore de zoom ; pissette nommée');
    H.steps[5].step(0.5); board.update();
    if (!(haut('niveau') < yJ - 1) || !(creux() < role('menisque-trait')[0].dataY[0] - 1) || role('bouchon').some(vu) || !role('pissette').some(vu) || lu('lab-menisque')) ko(nom + 'à mi-chemin du geste 5 : niveau et ménisque sous le trait, pissette en place, fiole ouverte');
    H.jouer(6);
    var o6 = teinte('niveau-teinte');
    if (Math.abs(haut('niveau') - yJ) > 1e-6) ko(nom + 'le niveau final doit être sur le trait de jauge');
    if (!proche(creux(), role('menisque-trait')[0].dataY[0]) || !/jauge/.test(lu('lab-zoom') || '') || !lu('lab-menisque')) ko(nom + 'le bas du ménisque doit se poser sur le trait de jauge');
    if (Math.max.apply(null, role('menisque')[0].dataY.slice(0, 21)) <= role('menisque-trait')[0].dataY[0]) ko(nom + 'le ménisque est creux : ses bords montent au-dessus du trait');
    if (!role('bouchon').some(vu) || role('pissette').some(vu) || !(o6 < o5) || !proche(teinte('menisque-teinte'), o6)) ko(nom + 'fin : fiole bouchée, pissette rangée, solution plus pâle, même teinte dans le zoom');
    var t = /^Solution fille : t = ([\d,]+) ÷ (\d+) = ([\d,]+) g\/L \(mère à ([\d,]+) g\/L\)/.exec(lu('ligne2') || '');
    if (!t || +t[2] !== F || t[1] !== t[4] || !proche(nb(t[1]) / F, nb(t[3]))) ko(nom + 't(fille) = t(mère) ÷ F faux : ' + lu('ligne2'));
    var P = H.panneau();
    if ((P.match(/<li/g) || []).length !== 5 || strip(P).indexOf(L) < 0 || strip(P).indexOf('pipette jaugée de ' + Vm + ' mL') < 0) ko(nom + 'le panneau doit lister les cinq gestes, reprendre le calcul et nommer la pipette');
    if (!/⑤/.test(lu('legende')) || !/trait de jauge/.test(lu('legende'))) ko(nom + 'légende du geste 5 : ' + lu('legende'));
    finales[F] = o6;
    if ((i + j) % 2 === 0) rejeu(nom, 6);
  });
});
if (!(finales[10] < finales[5])) ko('la solution diluée 10 fois doit être plus pâle que celle diluée 5 fois');
H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Dilution : ' + n1 + ' dilutions (soluté recompté, hauteur, teinte, t et F refaits), ' + n2 + ' situations du volet 2 (une inconnue, loi adaptée, calcul refait, masse conservée), ' + n3 + ' réalisations (V(mère) = V(fille) ÷ F, pipette puis fiole, ménisques sur les traits), rejeu vérifié.');
