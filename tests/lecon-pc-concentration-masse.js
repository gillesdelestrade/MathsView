/*
 * La leçon « Concentration en masse et dissolution » (2nde, physique-chimie),
 * montée avec le VRAI JSXGraph (renderer « no »).
 *
 * Tout ce que la figure montre est relu et REFAIT à côté.
 *   Volet 1 — pour chaque soluté : rien avant la première étape ; le solide au
 *   fond du bécher ; puis, dans le zoom, les entités recomptées — des
 *   molécules toutes identiques pour une solution moléculaire, des cations et
 *   des anions dont les charges se compensent pour une solution ionique, sans
 *   chevauchement et toutes dans le cercle ; l'équation de dissolution est
 *   redécomposée atome par atome (conservation des éléments et de la charge,
 *   (s) à gauche, (aq) à droite) ; la solubilité est celle d'une table
 *   indépendante et le dépôt ne reparaît qu'à la saturation.
 *   Volet 2 — les quatre fioles : t = m ÷ V recalculé pour chacune après
 *   conversion des mL, t décroît quand V croît et la teinte pâlit (luminance
 *   du remplissage). Les six situations : la conversion mL → L est refaite, la
 *   lettre cherchée est un « ? » jusqu'à la formule, le calcul écrit reprend
 *   les données et retombe juste, l'unité est la bonne ; t et ρ sont
 *   recalculés tous les deux dans la situation qui les oppose.
 *   Volet 3 — pour chaque solution et chaque fiole : m = t × V recalculé, la
 *   balance l'affiche, les grains vont de la coupelle au fond de la fiole,
 *   l'eau s'arrête entre le tiers et les quatre cinquièmes avant l'agitation,
 *   le soluté n'a disparu qu'après, le niveau final est sur le trait de jauge
 *   et le bas du ménisque aussi (pas avant).
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/concentration-masse.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
var SUB = '₀₁₂₃₄₅₆₇₈₉';
function strip(h) { return String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(/−/g, '-').replace(',', '.')); }
function proche(u, v) { return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? strip(o.plaintext) : null; }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o); }).join(','),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
// « SO₄²⁻ » → { atomes: { S: 1, O: 4 }, charge: -2 }
function espece(f) {
  var m = /^((?:[A-Z][a-z]?[₀-₉]*)+)([²³]?)([⁺⁻]?)$/.exec(f);
  if (!m) return null;
  var atomes = {}, re = /([A-Z][a-z]?)([₀-₉]*)/g, a;
  while ((a = re.exec(m[1]))) atomes[a[1]] = (atomes[a[1]] || 0) + (a[2] === '' ? 1 : +a[2].split('').map(function (c) { return SUB.indexOf(c); }).join(''));
  var q = m[3] === '' ? 0 : (m[2] === '²' ? 2 : m[2] === '³' ? 3 : 1) * (m[3] === '⁺' ? 1 : -1);
  return { atomes: atomes, charge: q };
}
function luminance(hex) { var h = String(hex).replace('#', ''); return 0.299 * parseInt(h.slice(0, 2), 16) + 0.587 * parseInt(h.slice(2, 4), 16) + 0.114 * parseInt(h.slice(4, 6), 16); }

var volets = H.parClasse('cm-volet'), solutes = H.parClasse('cm-solute'), situations = H.parClasse('cm-situation'), preps = H.parClasse('cm-prep'), fioles = H.parClasse('cm-fiole');
if (volets.length !== 3 || solutes.length !== 3 || situations.length !== 7 || preps.length !== 3 || fioles.length !== 3) ko('3 volets, 3 solutés, 7 situations, 3 solutions et 3 fioles attendus');
var n1 = 0, n2 = 0, n3 = 0;

/* --- Volet 1 : la solution ------------------------------------------------ */
// table indépendante : formule, nature, entités attendues dans le zoom, solubilité (g/L)
var SOLUTES = [['C₆H₁₂O₆', 'moléculaire', { 'C₆H₁₂O₆': 7 }, 900], ['NaCl', 'ionique', { 'Na⁺': 6, 'Cl⁻': 6 }, 360], ['CuSO₄', 'ionique', { 'Cu²⁺': 6, 'SO₄²⁻': 6 }, 200]];
volets[0].onclick();
solutes.forEach(function (bt, i) {
  bt.onclick(); n1++;
  var S = SOLUTES[i], nom = ' [solution, ' + S[0] + '] ';
  if ((bt.textContent || '').indexOf(S[0]) < 0) ko(nom + 'pastille : ' + bt.textContent);
  if (!H.steps || H.steps.length !== 4) return ko(nom + '4 étapes attendues');
  H.remiseAZero(); board.update();
  if (role('grain').some(vu) || role('entite').some(vu) || role('zoom').some(vu) || lu('ligne1') || lu('ligne2')) ko(nom + 'rien ne doit être dessiné avant la première étape');
  H.jouer(1);
  var g = role('grain').filter(vu);
  if (g.length !== 14 || g.some(function (p) { return p.X() < 72 || p.X() > 248 || p.Y() < 150 || p.Y() > 180; })) ko(nom + 'le soluté solide doit reposer au fond du bécher');
  if (role('zoom').some(vu) || !/soluté/.test(lu('lab-becher') || '')) ko(nom + 'd\'abord le soluté solide, sans zoom');
  H.jouer(2);
  if (role('grain').some(vu)) ko(nom + 'une fois dissous, le solide a disparu');
  var z = role('zoom')[0], ent = role('entite').filter(vu), noms = role('entite-nom').filter(vu).map(function (o) { return strip(o.plaintext); }), compte = {}, charge = 0;
  noms.forEach(function (x) { compte[x] = (compte[x] || 0) + 1; var e = espece(x); if (!e) ko(nom + 'entité illisible : ' + x); else charge += e.charge; });
  if (JSON.stringify(compte) !== JSON.stringify(S[2])) ko(nom + 'entités du zoom : ' + JSON.stringify(compte));
  if (charge !== 0) ko(nom + 'la solution n\'est pas électriquement neutre : charge ' + charge);
  if (S[1] === 'moléculaire' && Object.keys(compte).length !== 1) ko(nom + 'une solution moléculaire ne contient que des molécules du soluté');
  if (S[1] === 'ionique' && noms.some(function (x) { return espece(x) && espece(x).charge === 0; })) ko(nom + 'une solution ionique ne montre que des ions');
  ent.forEach(function (p, a) {
    var r = p.visProp.size, d = Math.sqrt(Math.pow(p.X() - z.center.X(), 2) + Math.pow(p.Y() - z.center.Y(), 2));
    if (d + r > z.Radius()) ko(nom + 'une entité sort du zoom');
    ent.forEach(function (q, c) { if (c > a && Math.sqrt(Math.pow(p.X() - q.X(), 2) + Math.pow(p.Y() - q.Y(), 2)) < r + q.visProp.size) ko(nom + 'deux entités se chevauchent'); });
  });
  if ((lu('legende') || '').indexOf(S[1]) < 0 || strip(H.panneau()).indexOf('Solution ' + S[1]) < 0) ko(nom + 'la nature (' + S[1] + ') doit être dite : ' + lu('legende'));
  if (role('eau-bleue').some(vu) !== (S[0] === 'CuSO₄')) ko(nom + 'seule la solution de sulfate de cuivre est bleue');
  if (lu('ligne1')) ko(nom + 'l\'équation arrive trop tôt');
  H.jouer(3);
  var eq = lu('ligne1') || '', parts = eq.split(' → ');
  if (parts.length !== 2 || parts[0] !== S[0] + '(s)') ko(nom + 'équation : ' + eq);
  else {
    var gauche = espece(S[0]), bilan = {}, q = 0, droite = parts[1].split(' + ');
    droite.forEach(function (t) {
      var m = /^(\d*) ?(.+)\(aq\)$/.exec(t), e = m && espece(m[2]), k = m && m[1] ? +m[1] : 1;
      if (!e) return ko(nom + 'produit illisible : ' + t);
      q += k * e.charge; Object.keys(e.atomes).forEach(function (a) { bilan[a] = (bilan[a] || 0) + k * e.atomes[a]; });
    });
    if (JSON.stringify(Object.keys(bilan).sort().map(function (a) { return a + bilan[a]; })) !== JSON.stringify(Object.keys(gauche.atomes).sort().map(function (a) { return a + gauche.atomes[a]; }))) ko(nom + 'les éléments ne sont pas conservés : ' + eq);
    if (q !== 0) ko(nom + 'la charge n\'est pas conservée : ' + eq);
    if ((droite.length === 1) !== (S[1] === 'moléculaire')) ko(nom + 'une molécule reste entière, un solide ionique se sépare en ions : ' + eq);
    if (strip(H.panneau()).indexOf(eq) < 0) ko(nom + 'le panneau ne reprend pas l\'équation');
  }
  if (lu('ligne2') || /saturée/.test(lu('lab-becher') || '')) ko(nom + 'la saturation arrive trop tôt');
  H.jouer(4);
  var depot = role('grain').filter(vu), s2 = /environ (\d+) g\/L/.exec(lu('ligne2') || '');
  if (depot.length !== 9 || depot.some(function (p) { return p.Y() > 180; })) ko(nom + 'à saturation, un dépôt reste au fond');
  if (!s2 || +s2[1] !== S[3]) ko(nom + 'solubilité : ' + lu('ligne2'));
  if (!/saturée/.test(lu('lab-becher') || '') || !/saturée/.test(strip(H.panneau())) || !/solubilité/.test(strip(H.panneau())) || strip(H.panneau()).indexOf(S[3] + ' g/L') < 0) ko(nom + 'le panneau doit nommer la saturation et la solubilité');
  rejeu(nom, 4);
});

/* --- Volet 2 : les quatre fioles ------------------------------------------- */
volets[1].onclick();
situations[0].onclick();
(function () {
  var nom = ' [quatre fioles] ';
  if (!H.steps || H.steps.length !== 5) return ko(nom + '5 étapes attendues');
  H.remiseAZero(); board.update();
  if (role('fiole-liquide').some(vu) || lu('ligne1')) ko(nom + 'rien avant la première étape');
  var masse = nb(/^([\d,]+) g/.exec(lu('titre'))[1]);
  for (var k = 1; k <= 4; k++) {
    H.jouer(k);
    if (role('fiole-liquide').filter(vu).length !== k) ko(nom + k + ' fiole(s) attendue(s) à l\'étape ' + k);
    var L = lu('ligne1') || '', m = /^([\d,]+) g dans (\d+) mL = ([\d,]+) L : t = ([\d,]+) ÷ ([\d,]+) = (\d+) g\/L$/.exec(L);
    if (!m) { ko(nom + 'ligne illisible : ' + L); continue; }
    if (nb(m[1]) !== masse || nb(m[4]) !== masse || !proche(nb(m[3]), +m[2] / 1000) || m[5] !== m[3] || !proche(masse / nb(m[3]), +m[6])) ko(nom + 'calcul faux : ' + L);
  }
  var V = role('fiole-v').filter(vu).map(function (o) { return nb(strip(o.plaintext)); }), T = role('fiole-t').filter(vu).map(function (o) { return nb(/= (\d+) g\/L/.exec(strip(o.plaintext))[1]); });
  var lum = role('fiole-liquide').map(function (o) { return luminance(o.visProp.fillcolor); });
  for (var i = 0; i < 4; i++) {
    if (!proche(masse / (V[i] / 1000), T[i])) ko(nom + 'fiole de ' + V[i] + ' mL : t = ' + T[i]);
    if (i && !(V[i] > V[i - 1] && T[i] < T[i - 1] && lum[i] > lum[i - 1])) ko(nom + 'volume croissant, concentration décroissante, teinte plus pâle : fiole ' + (i + 1));
  }
  H.jouer(5);
  if (!/plus pâle/.test(lu('legende') || '') || (strip(H.panneau()).match(/g\/L/g) || []).length < 5) ko(nom + 'le bilan doit relier volume, concentration et teinte');
  if (role('lettre-m').some(vu)) ko(nom + 'le triangle n\'a rien à faire avec les quatre fioles');
  rejeu(nom, 5); n2++;
})();

/* --- Volet 2 : les six situations ------------------------------------------ */
var FORMULE = { t: 't = m ÷ V', m: 'm = t × V', V: 'V = m ÷ t' }, UNITE = { t: 'g/L', m: 'g', V: 'L' };
situations.slice(1).forEach(function (bt, i) {
  bt.onclick(); n2++;
  var ch = (bt.textContent || '').charAt(0), nom = ' [situation ' + (i + 1) + ', ' + bt.textContent + '] ';
  if (!FORMULE[ch] || (bt.textContent || '').indexOf(ch + ' = ?') !== 0) return ko(nom + 'pastille illisible');
  if (!H.steps || H.steps.length !== 5) return ko(nom + '5 étapes attendues');
  if (role('fiole-liquide').some(vu)) ko(nom + 'les quatre fioles doivent disparaître');
  H.jouer(1);
  if (lu('lettre-' + ch) !== '?') ko(nom + 'la lettre cherchée doit être cachée dans le triangle');
  ['m', 't', 'V'].forEach(function (l) { if (l !== ch && lu('lettre-' + l) !== l) ko(nom + 'la lettre ' + l + ' manque dans le triangle'); });
  var D = lu('rel-donnees') || '', d = {}, re = /(\w) = ([\d,]+) (g\/L|mL|g|L)/g, x;
  while ((x = re.exec(D))) d[x[1]] = { v: nb(x[2]), u: x[3], t: x[2] };
  if (Object.keys(d).length !== 2 || d[ch]) return ko(nom + 'deux données, pas celle qu\'on cherche : ' + D);
  if (lu('rel-conversion') || lu('rel-formule')) ko(nom + 'la conversion et la formule arrivent trop tôt');
  H.jouer(2);
  var K = lu('rel-conversion') || '', VL = d.V ? d.V.v : null, VLt = d.V ? d.V.t : null;
  if (d.V && d.V.u === 'mL') {
    var c = /^V = ([\d,]+) mL = ([\d,]+) L$/.exec(K);
    if (!c || nb(c[1]) !== d.V.v || !proche(nb(c[2]), d.V.v / 1000)) ko(nom + 'conversion fausse : ' + K);
    else { VL = nb(c[2]); VLt = c[2]; }
    if (!/1 000/.test(lu('legende') || '')) ko(nom + 'la légende doit dire de diviser par 1 000');
  } else if (/mL/.test(K) || !K) ko(nom + 'rien à convertir ici : ' + K);
  H.jouer(3);
  if (lu('rel-formule') !== FORMULE[ch]) ko(nom + 'formule ' + lu('rel-formule') + ' au lieu de ' + FORMULE[ch]);
  if (lu('lettre-' + ch) !== ch) ko(nom + 'une fois la formule écrite, la lettre réapparaît');
  if (lu('rel-calcul')) ko(nom + 'le calcul arrive trop tôt');
  H.jouer(4);
  var C = lu('rel-calcul') || '', mc = /^(\w) = ([\d,]+) (÷|×) ([\d,]+) = ([\d,]+) (g\/L|g|L)$/.exec(C);
  if (!mc) return ko(nom + 'calcul illisible : ' + C);
  var a = nb(mc[2]), b2 = nb(mc[4]), r = nb(mc[5]);
  if (mc[1] !== ch || mc[6] !== UNITE[ch] || !proche(mc[3] === '÷' ? a / b2 : a * b2, r)) ko(nom + 'calcul faux : ' + C);
  var attendu = ch === 't' ? [d.m.t, '÷', VLt] : ch === 'm' ? [d.t.t, '×', VLt] : [d.m.t, '÷', d.t.t];
  if (mc[2] !== attendu[0] || mc[3] !== attendu[1] || mc[4] !== attendu[2]) ko(nom + 'le calcul ne reprend pas les données (volume en litres) : ' + C);
  if (lu('rel-suite')) ko(nom + 'le bilan arrive trop tôt');
  H.jouer(5);
  var B = lu('rel-suite') || '';
  if (!B || strip(H.panneau()).indexOf(C) < 0) ko(nom + 'le panneau ne reprend pas le calcul, ou le bilan manque');
  var rho = /ρ = .* = ([\d,]+) ÷ ([\d,]+) = ([\d ]+) g\/L/.exec(B);
  if (/ρ/.test(bt.textContent)) {
    if (!rho) return ko(nom + 'la masse volumique doit être calculée à côté : ' + B);
    if (nb(rho[2]) !== VL || !proche(nb(rho[1]) / nb(rho[2]), nb(rho[3])) || lu('titre').indexOf(rho[1] + ' g') < 0) ko(nom + 'ρ faux, ou la masse de la solution n\'est pas celle de l\'énoncé : ' + B);
    if (nb(rho[3]) <= r || nb(rho[1]) <= a) ko(nom + 'ρ doit porter sur toute la solution, plus lourde que le soluté seul');
    if (!/seul/.test(D)) ko(nom + 'les données doivent préciser que m est la masse du soluté seul');
  } else if (rho) ko(nom + 'ρ n\'a rien à faire ici');
  var mL = /= ([\d,]+) L = (\d+) mL/.exec(B), mg = /= ([\d,]+) g = (\d+) mg/.exec(B);
  if (mL && !proche(nb(mL[1]) * 1000, +mL[2])) ko(nom + 'conversion du bilan fausse : ' + B);
  if (mg && !proche(nb(mg[1]) * 1000, +mg[2])) ko(nom + 'conversion du bilan fausse : ' + B);
  if (mL && nb(mL[1]) !== r) ko(nom + 'le bilan ne reprend pas le volume trouvé');
  if (mg && nb(mg[1]) !== r) ko(nom + 'le bilan ne reprend pas la masse trouvée');
  rejeu(nom, 5);
});

/* --- Volet 3 : préparer une solution --------------------------------------- */
volets[2].onclick();
function haut(r) { var o = role(r)[0]; return Math.max.apply(null, o.dataY); }
var yJ = role('jauge')[0].dataY[0];
preps.forEach(function (bp, i) {
  fioles.forEach(function (bf, j) {
    bp.onclick(); bf.onclick(); n3++;
    var t = nb(/à ([\d,]+) g\/L/.exec(bp.textContent)[1]), mLf = +/(\d+) mL/.exec(bf.textContent)[1], m = t * mLf / 1000;
    var nom = ' [préparer, ' + bp.textContent + ', ' + mLf + ' mL] ', mT = m.toFixed(2).replace('.', ',');
    var bleu = /cuivre/.test(bp.textContent);
    if (!H.steps || H.steps.length !== 6) return ko(nom + '6 étapes attendues');
    H.remiseAZero(); board.update();
    if (lu('balance') !== '0,00 g' || role('grain-prep').some(vu) || role('niveau').some(vu) || lu('ligne1')) ko(nom + 'au départ : balance à zéro, fiole vide, pas de calcul');
    if (lu('titre').indexOf(mLf + ' mL') < 0 || lu('titre').indexOf(String(t).replace('.', ',')) < 0) ko(nom + 'le titre doit rappeler le volume et la concentration : ' + lu('titre'));
    H.jouer(1);
    var L = lu('ligne1') || '', c = /^m = t × V = ([\d,]+) × ([\d,]+) = ([\d,]+) g$/.exec(L);
    if (!c || nb(c[1]) !== t || !proche(nb(c[2]), mLf / 1000) || !proche(nb(c[1]) * nb(c[2]), nb(c[3])) || c[3] !== mT) ko(nom + 'm = t × V faux : ' + L);
    if (lu('balance') !== '0,00 g') ko(nom + 'on calcule avant de peser');
    H.jouer(2);
    var gr = role('grain-prep').filter(vu);
    if (lu('balance') !== mT + ' g') ko(nom + 'la balance affiche ' + lu('balance') + ' au lieu de ' + mT + ' g');
    if (gr.length !== 8 || gr.some(function (p) { return p.X() > 170 || p.Y() < 194 || p.Y() > 215; })) ko(nom + 'le soluté pesé doit être sur la balance');
    if (!/① Peser/.test(lu('legende')) || !/balance, spatule, coupelle/.test(lu('ligne2') || '')) ko(nom + 'geste 1 et sa verrerie');
    H.jouer(3);
    gr = role('grain-prep').filter(vu);
    if (gr.length !== 8 || gr.some(function (p) { return Math.abs(p.X() - 300) > 40 || p.Y() > 170 || p.Y() < 150; })) ko(nom + 'le soluté doit être au fond de la fiole');
    if (!role('entonnoir').some(vu) || role('niveau').some(vu) || lu('balance') !== '0,00 g') ko(nom + 'geste 2 : entonnoir en place, pas encore d\'eau, balance vide');
    if (!/entonnoir/.test(lu('ligne2') || '') || !/fiole jaugée de/.test(lu('ligne2') || '')) ko(nom + 'verrerie du geste 2');
    H.jouer(4);
    var y0 = Math.min.apply(null, role('niveau')[0].dataY), part = (haut('niveau') - y0) / (yJ - y0);
    if (!role('niveau').some(vu) || !(part > 0.33 && part < 0.8)) ko(nom + 'geste 3 : de l\'eau aux deux tiers environ, pas jusqu\'au trait (' + part.toFixed(2) + ')');
    if (role('entonnoir').some(vu) || !role('pissette').some(vu) || role('grain-prep').filter(vu).length !== 8) ko(nom + 'geste 3 : pissette, plus d\'entonnoir, soluté pas encore dissous');
    if (role('niveau-bleu').some(vu)) ko(nom + 'la solution ne se colore qu\'une fois agitée');
    H.jouer(5);
    if (!role('bouchon').some(vu) || role('grain-prep').some(vu) || role('pissette').some(vu)) ko(nom + 'geste 4 : fiole bouchée, soluté entièrement dissous');
    if (!proche(haut('niveau'), y0 + part * (yJ - y0))) ko(nom + 'agiter ne change pas le niveau');
    if (role('niveau-bleu').some(vu) !== bleu) ko(nom + 'seule la solution de sulfate de cuivre est bleue');
    if (role('menisque').some(vu)) ko(nom + 'le zoom sur le trait arrive trop tôt');
    H.steps[5].step(0.5); board.update();
    var mi = Math.min.apply(null, role('menisque')[0].dataY.slice(0, 21)), yT = role('menisque-trait')[0].dataY[0];
    if (!(haut('niveau') < yJ - 1) || !(mi < yT - 1) || role('bouchon').some(vu) || !role('pissette').some(vu)) ko(nom + 'à mi-chemin du geste 5 : niveau et ménisque sous le trait, pissette en place, fiole ouverte');
    H.jouer(6);
    mi = Math.min.apply(null, role('menisque')[0].dataY.slice(0, 21));
    if (Math.abs(haut('niveau') - yJ) > 1e-6) ko(nom + 'le niveau final doit être sur le trait de jauge');
    if (Math.abs(mi - yT) > 1e-6 || !lu('lab-menisque')) ko(nom + 'le bas du ménisque doit se poser sur le trait');
    if (Math.max.apply(null, role('menisque')[0].dataY.slice(0, 21)) <= yT) ko(nom + 'le ménisque est creux : ses bords montent au-dessus du trait');
    if (!role('bouchon').some(vu) || role('pissette').some(vu) || role('menisque-bleu').some(vu) !== bleu) ko(nom + 'fin : fiole bouchée, pissette rangée');
    var P = H.panneau();
    if ((P.match(/<li/g) || []).length !== 5 || strip(P).indexOf(L) < 0) ko(nom + 'le panneau doit lister les cinq gestes et reprendre le calcul');
    if (!/⑤/.test(lu('legende')) || !/trait de jauge/.test(lu('legende'))) ko(nom + 'légende du geste 5 : ' + lu('legende'));
    if ((i + j) % 2 === 0) rejeu(nom, 6);
  });
});
H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Concentration en masse : ' + n1 + ' dissolutions (entités recomptées, équations équilibrées, solubilités), ' + n2 + ' écrans du volet 2 (quatre fioles, six calculs refaits, t et ρ), ' + n3 + ' préparations (m = t × V, cinq gestes, ménisque sur le trait), rejeu vérifié.');
