/*
 * La leçon « Réactif limitant et bilan de matière » (2nde, physique-chimie),
 * montée avec le VRAI JSXGraph (renderer « no »).
 *
 * Le contrôle relit sur l'écran l'équation (ses coefficients) et les
 * quantités initiales, puis REFAIT tout le raisonnement : rapports, réactif
 * limitant, quantités consommées, formées et finales. Les trois exemples du
 * livre sont en plus confrontés à leurs résultats, écrits ici.
 *   Volet 2 — chaque rapport affiché est quantité ÷ coefficient ; les deux
 *   barres sont proportionnelles aux rapports ; le réactif désigné est celui
 *   du plus petit rapport, ou le mélange est dit stœchiométrique s'ils sont
 *   égaux ; rien n'est annoncé avant son étape.
 *   Volet 3 — le tableau : état initial, consommé ou formé = coefficient ×
 *   plus petit rapport, état final = initial ∓ ; le limitant finit à 0,
 *   aucune quantité n'est négative, l'espèce spectatrice ne varie pas ; les
 *   colonnes arrivent une à une.
 *   Volet 1 — les barres : hauteur proportionnelle à la quantité, à l'état
 *   initial puis à l'état final, et à mi-chemin pendant l'évolution ;
 *   réactifs, produits et spectateur ont trois couleurs.
 *   Volet 4 — deux thermomètres partis de la même température : celui de la
 *   transformation exothermique monte, l'autre descend.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/reactif-limitant.js');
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
    return o.mvRole + ':' + vu(o) + (o.elType === 'segment' && vu(o) ? coul(o, 'strokecolor') + '@' + o.point2.X().toFixed(2) + ',' + o.point2.Y().toFixed(2) : '');
  }).join(','), H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function val(t) { return +String(t).replace('−', '-').replace(/\s/g, '').replace(',', '.'); }
function pres(a, b) { return Math.abs(a - b) < 1e-6; }

// les résultats du livre : pastille → quantités finales, dans l'ordre réactifs, produits, spectateur
var LIVRE = { 'méthane + dioxygène': ['0', '0', '2,0', '4,0'], 'Cu²⁺ + HO⁻': ['0', '1,0', '2,0'], 'fer + acide': ['1,0', '0', '1,0', '1,0', '2,0'] };
var volets = H.parClasse('rli-volet'), sits = H.parClasse('rli-situation');
if (volets.length !== 4 || sits.length < 5) ko('4 volets et au moins 5 situations attendus');
Object.keys(LIVRE).forEach(function (k) { if (!sits.some(function (c) { return c.textContent === k; })) ko('exemple du livre absent : ' + k); });
var DONNEES = {};            // pastille → ce que le contrôle a relu et recalculé
// l'équation relue : coefficients et noms, de chaque côté
function equation(t) {
  var c = String(t).split(' → '); if (c.length !== 2) return null;
  return c.map(function (x) { return x.split(' + ').map(function (y) { var m = /^(?:(\d+) )?(.+)$/.exec(y); return { c: m[1] ? +m[1] : 1, nom: m[2] }; }); });
}

/* --- Volet 2 : trouver le réactif limitant ------------------------------------------------ */
volets[1].onclick();
var stoechio = 0, limites = 0, premier = 0, second = 0;
sits.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[limitant ' + lab + '] ', N = H.steps.length;
  if (N !== 6) { ko(nom + '6 étapes attendues, ' + N + ' trouvées'); return; }
  var D = null;
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var E = lu('eq'), I = lu('init'), R = vus('rapport'), B = vus('barre-rapport'), Cp = lu('compare');
    if ((E !== null) !== (n >= 1) || (I !== null) !== (n >= 2) || (R.length === 2) !== (n >= 3) || (B.length === 2) !== (n >= 3) || (Cp !== null) !== (n >= 4) || (lu('arret') !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('barre-i').length || vus('t-esp').length || vus('thermo-niveau').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (n < 4 && /limitant : |stœchiométrique :/.test(exp(H.panneau()).split('Le verdict')[1] || '')) ko(nom + 'étape ' + n + ' : le panneau donne le verdict trop tôt');
    if (I === null) continue;
    var eq = equation(E), mi = /^État initial : ([\d,]+)(?: mol de)? (\S+) et ([\d,]+)(?: mol de)? (\S+)\.$/.exec(I);
    if (!eq || eq[0].length !== 2 || !mi) { ko(nom + 'équation ou état initial illisible : ' + E + ' / ' + I); continue; }
    var ni = [val(mi[1]), val(mi[3])], noms = [mi[2], mi[4]], rap = [ni[0] / eq[0][0].c, ni[1] / eq[0][1].c], x = Math.min(rap[0], rap[1]);
    D = { eq: eq, ni: ni, noms: noms, rap: rap, x: x, lim: rap[0] === rap[1] ? -1 : rap[0] < rap[1] ? 0 : 1, texte: [mi[1], mi[3]] };
    if (n < 3) continue;
    R.forEach(function (r) {
      var i = r.mvI, t = exp(r.plaintext), m = /^(\S+) : quantité ÷ coefficient = ([\d,]+) ÷ (\d+) = ([\d,]+)$/.exec(t);
      if (!m || m[1] !== noms[i] || m[2] !== D.texte[i] || +m[3] !== eq[0][i].c || !pres(val(m[4]), rap[i])) ko(nom + 'rapport ' + (i + 1) + ' : ' + t + ' (attendu ' + rap[i] + ')');
    });
    var L = [0, 1].map(function (i) { var s = B.filter(function (o) { return o.mvI === i; })[0]; return s.point2.X() - s.point1.X(); });
    if (L.some(function (l) { return !(l > 5); }) || Math.abs(L[0] / L[1] - rap[0] / rap[1]) > 0.01) ko(nom + 'étape ' + n + ' : les barres ne sont pas proportionnelles aux rapports');
    var c0 = coul(B.filter(function (o) { return o.mvI === 0; })[0], 'strokecolor'), c1 = coul(B.filter(function (o) { return o.mvI === 1; })[0], 'strokecolor');
    if (n < 4 && c0 !== c1) ko(nom + 'étape ' + n + ' : une barre est mise en avant trop tôt');
    if (Cp !== null) {
      if (D.lim < 0) { if (!/égaux : le mélange est stœchiométrique/.test(Cp) || c0 !== c1) ko(nom + 'mélange stœchiométrique mal annoncé : ' + Cp); }
      else {
        if (!new RegExp('^Le plus petit rapport est celui des? ' + noms[D.lim].replace(/[\^+()]/g, '\\$&') + ' : c\'est (le réactif|l\'ingrédient) limitant\\.$').test(Cp)) ko(nom + 'verdict : ' + Cp + ' (attendu ' + noms[D.lim] + ')');
        if (c0 === c1) ko(nom + 'la barre du réactif limitant n\'est pas mise en avant');
        if (exp(H.panneau()).indexOf('imitant : ' + (/^[a-z]/.test(noms[D.lim]) ? 'les ' : '') + noms[D.lim] + '.') < 0) ko(nom + 'le panneau ne nomme pas le réactif limitant');
      }
    }
    if (n >= 5 && D.lim >= 0 && lu('arret').indexOf(noms[1 - D.lim]) < 0) ko(nom + 'le réactif en excès n\'est pas nommé : ' + lu('arret'));
  }
  if (!D) return;
  DONNEES[lab] = D;
  if (D.lim < 0) stoechio++; else { limites++; if (D.lim === 0) premier++; else second++; if (D.ni[D.lim] > D.ni[1 - D.lim]) DONNEES.piege = true; }
  rejeu(nom, 3); rejeu(nom, N);
});
if (!stoechio || limites < 3 || !premier || !second) ko('volet 2 : il faut un mélange stœchiométrique et des réactifs limitants en première et en seconde position');

/* --- Volet 3 : faire le bilan ---------------------------------------------------------------- */
volets[2].onclick();
var n3 = 0, avecSpectateur = 0;
sits.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[bilan ' + lab + '] ', N = H.steps.length, D = DONNEES[lab];
  if (!D) return;
  if (N !== 5) { ko(nom + '5 étapes attendues'); return; }
  n3++;
  var attendues = D.eq[0].map(function (t, i) { return { ni: D.ni[i], v: -t.c * D.x, nf: D.ni[i] - t.c * D.x }; }).concat(D.eq[1].map(function (t) { return { ni: 0, v: t.c * D.x, nf: t.c * D.x }; }));
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    function colonne(r) { return vus(r).sort(function (a, b) { return a.mvK - b.mvK; }); }
    var Es = colonne('t-esp'), Ni = colonne('t-ni'), Va = colonne('t-var'), Nf = colonne('t-nf');
    if ((Es.length > 0) !== (n >= 1) || Ni.length !== Es.length || (Va.length > 0) !== (n >= 3) || (Nf.length > 0) !== (n >= 4) || (lu('lim3') !== null) !== (n >= 2) || (lu('prop') !== null) !== (n >= 3) ||
        (lu('ligne1') !== null) !== (n === N) || (lu('eq') !== null) !== (n >= 1) || vus('tete').length !== [0, 2, 2, 3, 4, 4][n]) ko(nom + 'étape ' + n + ' : une colonne ou une ligne arrive trop tôt ou trop tard');
    if (vus('barre-i').length || vus('rapport').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (!Es.length) continue;
    var spect = Es.length - attendues.length;
    if (spect < 0 || spect > 1) { ko(nom + Es.length + ' lignes pour ' + attendues.length + ' espèces de l\'équation'); continue; }
    if (n === N && spect) avecSpectateur++;
    Es.forEach(function (e, k) {
      var a = attendues[k], nomE = exp(e.plaintext);
      if (!a) {
        if (Va[k] && exp(Va[k].plaintext) !== '—') ko(nom + 'l\'espèce spectatrice ' + nomE + ' varie');
        if (Nf[k] && exp(Nf[k].plaintext) !== exp(Ni[k].plaintext)) ko(nom + 'l\'espèce spectatrice ' + nomE + ' ne garde pas sa quantité');
        return;
      }
      if (k < 2 && nomE !== D.noms[k]) ko(nom + 'ligne ' + (k + 1) + ' : ' + nomE + ' au lieu de ' + D.noms[k]);
      if (!pres(val(exp(Ni[k].plaintext)), a.ni)) ko(nom + nomE + ' : état initial ' + exp(Ni[k].plaintext) + ' au lieu de ' + a.ni);
      if (Va[k]) { var t = exp(Va[k].plaintext); if (!/^[+−] [\d,]+$/.test(t) || !pres(val(t), a.v)) ko(nom + nomE + ' : variation ' + t + ' au lieu de ' + a.v); }
      if (Nf[k]) {
        var f = exp(Nf[k].plaintext);
        if (!pres(val(f), a.nf) || a.nf < -1e-9) ko(nom + nomE + ' : état final ' + f + ' au lieu de ' + a.nf);
        if (pres(a.nf, 0) && f !== '0') ko(nom + nomE + ' : une quantité nulle s\'écrit 0');
        if (k < 2 && pres(a.nf, 0) && coul(Nf[k], 'color') === coul(Nf[2], 'color')) ko(nom + nomE + ' : le 0 du réactif limitant n\'est pas mis en avant');
        if (LIVRE[lab] && f !== LIVRE[lab][k]) ko(nom + nomE + ' : le livre donne ' + LIVRE[lab][k] + ', pas ' + f);
      }
    });
    if (LIVRE[lab] && Nf.length && Nf.map(function (o) { return exp(o.plaintext); }).join() !== LIVRE[lab].join()) ko(nom + 'état final ' + Nf.map(function (o) { return exp(o.plaintext); }).join(' ; ') + ' au lieu de ' + LIVRE[lab].join(' ; '));
    var l3 = lu('lim3');
    if (l3 !== null && (D.lim < 0 ? !/^Mélange stœchiométrique/.test(l3) : l3.indexOf('imitant : ' + (/^[a-z]/.test(D.noms[D.lim]) ? 'les ' : '') + D.noms[D.lim] + ', car ') < 0)) ko(nom + 'réactif limitant : ' + l3);
    if (l3 !== null && D.lim >= 0) { var mc = /car ([\d,]+) ÷ (\d+) < ([\d,]+) ÷ (\d+)\.$/.exec(l3); if (!mc || !(val(mc[1]) / +mc[2] < val(mc[3]) / +mc[4]) || !pres(val(mc[1]) / +mc[2], D.x)) ko(nom + 'justification fausse : ' + l3); }
    if (n >= 3 && !pres(val((/coefficient × ([\d,]+)/.exec(lu('prop')) || [])[1]), D.x)) ko(nom + 'proportionnalité : ' + lu('prop'));
    if (n < 4 && /État final :/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau donne l\'état final trop tôt');
  }
  rejeu(nom, 3); rejeu(nom, N);
});
if (!avecSpectateur) ko('volet 3 : une situation avec une espèce spectatrice est attendue');
if (!DONNEES.piege) ko('il faut une situation où le réactif limitant est celui dont la quantité est la plus grande');

/* --- Volet 1 : état initial, état final ------------------------------------------------------ */
volets[0].onclick();
var n1 = 0;
sits.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[états ' + lab + '] ', N = H.steps.length, D = DONNEES[lab];
  if (!D) return;
  if (N !== 6) { ko(nom + '6 étapes attendues'); return; }
  n1++;
  var att = D.eq[0].map(function (t, i) { return { ni: D.ni[i], nf: D.ni[i] - t.c * D.x, type: 'r' }; }).concat(D.eq[1].map(function (t) { return { ni: 0, nf: t.c * D.x, type: 'p' }; }));
  function barres(r) { return vus(r).sort(function (a, b) { return a.mvK - b.mvK; }); }
  function haut(s) { return s.point2.Y() - s.point1.Y(); }
  function controle(nomE, Bs, valeurs) {
    var ref = -1; valeurs.forEach(function (v, k) { if (v > 0 && ref < 0) ref = k; });
    Bs.forEach(function (s, k) {
      if (valeurs[k] === undefined) return;
      if (Math.abs(haut(s) * valeurs[ref] - haut(Bs[ref]) * valeurs[k]) > 0.02 * Math.abs(haut(Bs[ref]) * valeurs[ref]) + 0.01) ko(nomE + 'la barre n° ' + (k + 1) + ' n\'est pas proportionnelle à ' + valeurs[k]);
      if (Math.abs(s.point1.Y() - Bs[0].point1.Y()) > 0.01) ko(nomE + 'les barres ne partent pas de la même base');
    });
  }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var Bi = barres('barre-i'), Bf = barres('barre-f'), Vi = barres('val-i'), Vf = barres('val-f');
    if ((Bi.length > 0) !== (n >= 1) || (Bf.length > 0) !== (n >= 2) || (Vf.length > 0) !== (n >= 3) || (lu('roles') !== null) !== (n >= 4) || (lu('spect') !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N) ||
        (lu('etat-i') !== null) !== (n >= 1) || (lu('etat-f') !== null) !== (n >= 2)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('rapport').length || vus('t-esp').length || vus('eq').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (!Bi.length) continue;
    var spect = Bi.length - att.length, tous = att.concat(spect === 1 ? [{ ni: val(exp(Vi[Vi.length - 1].plaintext)), type: 's' }] : []);
    if (spect === 1) tous[tous.length - 1].nf = tous[tous.length - 1].ni;
    if (spect < 0 || spect > 1 || Vi.length !== Bi.length) { ko(nom + Bi.length + ' barres pour ' + att.length + ' espèces'); continue; }
    controle(nom + 'état initial : ', Bi, tous.map(function (a) { return a.ni; }));
    Vi.forEach(function (v, k) { if (!pres(val(exp(v.plaintext)), tous[k].ni)) ko(nom + 'valeur initiale n° ' + (k + 1) + ' : ' + exp(v.plaintext)); });
    var cs = {}; Bi.forEach(function (s, k) { (cs[tous[k].type] = cs[tous[k].type] || {})[coul(s, 'strokecolor')] = 1; });
    if (Object.keys(cs).some(function (t) { return Object.keys(cs[t]).length !== 1; }) || Object.keys(cs.r)[0] === Object.keys(cs.p)[0] || (cs.s && (Object.keys(cs.s)[0] === Object.keys(cs.r)[0] || Object.keys(cs.s)[0] === Object.keys(cs.p)[0]))) ko(nom + 'réactifs, produits et spectateur doivent avoir chacun leur couleur');
    if (!Bf.length) continue;
    if (Bf.length !== Bi.length) { ko(nom + 'les deux états n\'ont pas le même nombre de barres'); continue; }
    controle(nom + 'état final, étape ' + n + ' : ', Bf, tous.map(function (a) { return a.nf; }));
    // même échelle des deux côtés, état final à droite
    var kr = 0; if (Math.abs(haut(Bf[Bf.length - 1]) * tous[kr].ni - haut(Bi[kr]) * tous[tous.length - 1].nf) > 0.02 * haut(Bi[kr]) * Math.max(1, tous[tous.length - 1].nf)) ko(nom + 'les deux états n\'ont pas la même échelle');
    if (!(Bf[0].point1.X() > Bi[Bi.length - 1].point1.X() + 20)) ko(nom + 'l\'état final doit être à droite de l\'état initial');
    Bf.forEach(function (s, k) { if (coul(s, 'strokecolor') !== coul(Bi[k], 'strokecolor')) ko(nom + 'une espèce change de couleur entre les deux états'); });
    Vf.forEach(function (v, k) { if (!pres(val(exp(v.plaintext)), tous[k].nf)) ko(nom + 'valeur finale n° ' + (k + 1) + ' : ' + exp(v.plaintext) + ' au lieu de ' + tous[k].nf); });
    if (n === N && spect === 1 && !/ne varie pas/.test(lu('spect'))) ko(nom + 'l\'espèce spectatrice n\'est pas commentée');
  }
  // à mi-chemin de l'évolution, les barres finales sont à mi-hauteur
  H.jouer(1); H.steps[1].step(0.5);
  var Bm = barres('barre-f'), Bi0 = barres('barre-i');
  att.forEach(function (a, k) { var h0 = haut(Bi0[0]) / att[0].ni; if (Bm[k] && Math.abs(haut(Bm[k]) - h0 * (a.ni + a.nf) / 2) > 0.5) ko(nom + 'à mi-évolution, la barre n° ' + (k + 1) + ' n\'est pas à mi-chemin'); });
  if (Bm.length !== Bi0.length) ko(nom + 'à mi-évolution, les barres de l\'état final manquent');
  rejeu(nom, 2); rejeu(nom, N);
});

/* --- Volet 4 : endothermique ou exothermique ------------------------------------------------- */
volets[3].onclick();
(function () {
  var nom = '[thermique] ', N = H.steps.length;
  if (N !== 4) { ko(nom + '4 étapes attendues'); return; }
  function niveau(c) { var s = vus('thermo-niveau').filter(function (o) { return o.mvCote === c; })[0]; return s ? s.point2.Y() : null; }
  function T(c) { var t = vus('thermo-T').filter(function (o) { return o.mvCote === c; })[0]; return t ? +/^(-?\d+) °C$/.exec(exp(t.plaintext))[1] : null; }
  var depart = null;
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var ne = niveau('exo'), nd = niveau('endo'), noms = vus('thermo-nom').map(function (o) { return o.mvCote; }).sort().join();
    if ((ne !== null) !== (n >= 1) || noms !== ['', '', 'exo', 'endo,exo', 'endo,exo'][n] || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('barre-i').length || vus('eq').length || vus('t-esp').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (ne === null) continue;
    if (n === 1) { depart = ne; if (Math.abs(ne - nd) > 0.01 || T('exo') !== T('endo')) ko(nom + 'les deux thermomètres doivent partir de la même température'); }
    if (n >= 2 && !(ne > depart + 20 && T('exo') > 30)) ko(nom + 'étape ' + n + ' : le thermomètre exothermique ne monte pas');
    if (n === 2 && Math.abs(nd - depart) > 0.01) ko(nom + 'le thermomètre endothermique bouge trop tôt');
    if (n >= 3 && !(nd < depart - 10 && T('endo') < 15)) ko(nom + 'étape ' + n + ' : le thermomètre endothermique ne descend pas');
    vus('thermo-tube').forEach(function (t) { var lv = niveau(t.mvCote); if (!(lv <= t.point2.Y() + 0.01 && lv >= t.point1.Y() - 0.01)) ko(nom + 'le niveau sort du thermomètre'); });
  }
  var effets = {}; vus('thermo-effet').forEach(function (o) { effets[o.mvCote] = exp(o.plaintext); });
  if (!/augmente/.test(effets.exo) || !/diminue/.test(effets.endo)) ko(nom + 'effets : ' + effets.exo + ' / ' + effets.endo);
  var pn = exp(H.panneau());
  if (!/Exothermique : le système libère de l'énergie, sa température augmente/.test(pn) || !/Endothermique : le système reçoit de l'énergie, sa température diminue/.test(pn)) ko(nom + 'le panneau ne donne pas les deux définitions');
  rejeu(nom, 2); rejeu(nom, N);
})();

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('Réactif limitant et bilan de matière : ' + (limites + stoechio) + ' situations (dont ' + stoechio + ' stœchiométrique), ' + n3 + ' bilans refaits, ' + n1 + ' diagrammes mesurés, thermomètres vérifiés, rejeu vérifié.');
