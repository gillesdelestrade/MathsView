/*
 * La leçon « Dosage par étalonnage » (2nde, physique-chimie), montée avec le
 * VRAI JSXGraph (renderer « no »).
 *
 * Tout ce que la figure montre est relu et REFAIT à côté.
 *   Volet 1 — pour chaque gamme : seule la mère au départ ; le facteur de la
 *   pastille est bien V(fiole) ÷ V(prélevé) ; à chaque étape une fiole de
 *   plus, remplie jusqu'au trait de jauge, dont la concentration affichée est
 *   celle de la précédente divisée par le facteur (calcul relu), et dont la
 *   teinte est plus pâle ; à la fin t(E5) = t(mère) ÷ F⁵.
 *   Volet 2 — pour chaque solution à doser : les six tubes vont du plus foncé
 *   au plus clair, avec des concentrations décroissantes ; la place de la
 *   solution est RECALCULÉE ici d'après sa seule teinte ; elle vient se
 *   glisser entre les deux bons tubes, sans les chevaucher ; le cadre entoure
 *   ces deux tubes et eux seuls ; l'encadrement écrit reprend leurs noms et
 *   leurs concentrations, dans le bon sens ; plus foncée que toute la gamme,
 *   elle n'est pas encadrée et il faut la diluer. La figure n'écrit jamais sa
 *   concentration.
 *   Volet 3 — pour chaque exemple : les graduations forment une échelle
 *   régulière, qui sert ici à relire la figure ; chaque point est à la place
 *   que dit le tableau des mesures ; la droite passe par tous les points et
 *   s'arrête au dernier étalon ; la mesure reportée est à la bonne hauteur ;
 *   la concentration lue est RECALCULÉE par interpolation entre les deux
 *   étalons voisins, avec l'unité des étalons ; au-delà du dernier étalon,
 *   ni projection ni lecture.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/dosage-etalonnage.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function strip(h) { return String(h).replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(/−/g, '-').replace(',', '.')); }
function proche(u, v, tol) { return Math.abs(u - v) <= (tol || 1e-9) * Math.max(1, Math.abs(v)); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function numero(r, k) { return role(r).filter(function (o) { return o.mvK === k; })[0]; }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function lit(o) { return o && vu(o) ? strip(o.plaintext) : null; }
function lu(r) { return lit(role(r)[0]); }
function maxi(a) { return Math.max.apply(null, a); }
function mini(a) { return Math.min.apply(null, a); }
function teinte(o) { return +o.visProp.fillopacity; }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o); }).join(','),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
var NOMS = ['mère', 'E1', 'E2', 'E3', 'E4', 'E5'];

var volets = H.parClasse('dos-volet'), gammes = H.parClasse('dos-gamme'), teintes = H.parClasse('dos-teinte'), courbes = H.parClasse('dos-courbe');
if (volets.length !== 3 || gammes.length !== 2 || teintes.length !== 5 || courbes.length !== 3) ko('3 volets, 2 gammes, 5 solutions à doser et 3 courbes attendus');
var n1 = 0, n2 = 0, n3 = 0;

/* --- Volet 1 : la gamme d'étalonnage ------------------------------------------ */
volets[0].onclick();
gammes.forEach(function (bt) {
  bt.onclick(); n1++;
  var m = /au 1\/(\d+) \((\d+) mL dans (\d+) mL\)/.exec(bt.textContent), nom = ' [gamme ' + bt.textContent + '] ';
  if (!m) return ko(nom + 'pastille illisible');
  var F = +m[1], v0 = +m[2], vf = +m[3];
  if (vf / v0 !== F) ko(nom + 'le facteur n\'est pas V(fiole) ÷ V(prélevé)');
  if (!H.steps || H.steps.length !== 6) return ko(nom + '6 étapes attendues');
  H.remiseAZero(); board.update();
  if (role('gamme-liquide').filter(vu).length !== 1 || role('gamme-t').filter(vu).length !== 1 || !vu(numero('gamme-t', 0)) || lu('ligne1') || role('gamme-div').some(vu)) ko(nom + 'au départ : seule la solution mère, sans calcul');
  if (lu('titre').indexOf('au 1/' + F) < 0) ko(nom + 'titre : ' + lu('titre'));
  var plein = maxi(numero('gamme-liquide', 0).dataY), prec = nb(lit(numero('gamme-t', 0))), precT = /^([\d ,]+) mg\/L$/.exec(lit(numero('gamme-t', 0)))[1], t0 = prec, k;
  for (k = 1; k <= 5; k++) {
    H.steps[k - 1].step(0.5); board.update();
    var liq = numero('gamme-liquide', k);
    if (!vu(liq) || !(maxi(liq.dataY) < plein - 1) || vu(numero('gamme-t', k))) ko(nom + 'à mi-chemin de l\'étape ' + k + ' : la fiole se remplit, sa concentration n\'est pas encore écrite');
    H.jouer(k);
    var T = lit(numero('gamme-t', k)), mt = /^([\d ,]+) mg\/L$/.exec(T || '');
    if (!mt) { ko(nom + 'concentration de E' + k + ' illisible : ' + T); return; }
    if (!proche(nb(mt[1]), prec / F)) ko(nom + 't(E' + k + ') = ' + mt[1] + ' au lieu de ' + (prec / F));
    var c = /^t\(E(\d)\) = t\((mère|E\d)\) ÷ (\d+) = ([\d ,]+) ÷ (\d+) = ([\d,]+) mg\/L$/.exec(lu('ligne1') || '');
    if (!c || +c[1] !== k || c[2] !== NOMS[k - 1] || +c[3] !== F || +c[5] !== F || c[4] !== precT || c[6] !== mt[1] || !proche(nb(c[4]) / F, nb(c[6]))) ko(nom + 'calcul de l\'étape ' + k + ' : ' + lu('ligne1'));
    var lf = /prélève (\d+) mL de (solution mère|E\d), on complète à (\d+) mL .* F = (\d+) ÷ (\d+) = (\d+)\.$/.exec(lu('legende') || '');
    if (!lf || +lf[1] !== v0 || +lf[3] !== vf || +lf[4] !== vf || +lf[5] !== v0 || +lf[6] !== F || lf[2].replace('solution ', '') !== NOMS[k - 1]) ko(nom + 'légende de l\'étape ' + k + ' : ' + lu('legende'));
    if (!proche(maxi(liq.dataY), plein)) ko(nom + 'E' + k + ' doit être remplie jusqu\'au trait de jauge');
    if (!(teinte(numero('gamme-teinte', k)) < teinte(numero('gamme-teinte', k - 1)))) ko(nom + 'E' + k + ' doit être plus pâle que la solution précédente');
    if (role('gamme-liquide').filter(vu).length !== k + 1 || role('gamme-t').filter(vu).length !== k + 1) ko(nom + 'étape ' + k + ' : ' + (k + 1) + ' solutions préparées, pas plus');
    var divs = role('gamme-div').filter(vu);
    if (divs.length !== k || divs.some(function (d) { return lit(d) !== '÷ ' + F; })) ko(nom + 'étape ' + k + ' : une flèche « ÷ ' + F + ' » par dilution');
    prec = nb(mt[1]); precT = mt[1];
  }
  if (lu('ligne2')) ko(nom + 'le bilan arrive trop tôt');
  H.jouer(6);
  if (!proche(prec, t0 / Math.pow(F, 5)) || (lu('ligne2') || '').indexOf('5 fois par ' + F) < 0) ko(nom + 'bilan : la concentration a été divisée 5 fois par ' + F);
  var P = strip(H.panneau());
  for (k = 0; k <= 5; k++) if (P.indexOf(NOMS[k] + ' : ' + /^([\d ,]+) mg\/L$/.exec(lit(numero('gamme-t', k)))[1]) < 0) ko(nom + 'le panneau doit donner la concentration de ' + NOMS[k]);
  rejeu(nom, 6);
});

/* --- Volet 2 : l'échelle de teinte ---------------------------------------------- */
volets[1].onclick();
var places = {}, rapports = {};
teintes.forEach(function (bt) {
  bt.onclick(); n2++;
  var nom = ' [teinte, ' + bt.textContent + '] ';
  if (!H.steps || H.steps.length !== 4) return ko(nom + '4 étapes attendues');
  H.remiseAZero(); board.update();
  var tubes = [0, 1, 2, 3, 4, 5].map(function (k) { return numero('tube', k); }), X = role('inconnue')[0];
  var ts = [0, 1, 2, 3, 4, 5].map(function (k) { return lit(numero('tube-t', k)); }), k;
  if (tubes.some(function (t) { return !vu(t); }) || ts.some(function (t) { return !t; }) || !vu(X)) return ko(nom + 'six tubes étiquetés et la solution à doser attendus');
  for (k = 1; k < 6; k++) {
    if (!(teinte(tubes[k]) < teinte(tubes[k - 1])) || !(nb(ts[k]) < nb(ts[k - 1]))) ko(nom + 'les tubes vont du plus concentré et plus foncé au moins concentré et plus clair');
    if (!proche(nb(ts[k - 1]) / nb(ts[k]), nb(ts[0]) / nb(ts[1]))) ko(nom + 'la gamme doit garder le même facteur d\'un tube au suivant');
    if (!(mini(tubes[k].dataX) > maxi(tubes[k - 1].dataX))) ko(nom + 'les tubes se suivent de gauche à droite');
  }
  rapports[nb(ts[0]) / nb(ts[1])] = 1;
  function centre(o) { return (mini(o.dataX) + maxi(o.dataX)) / 2; }
  var oX = teinte(X), j = tubes.filter(function (t) { return teinte(t) > oX; }).length, largeur = maxi(X.dataX) - mini(X.dataX);
  if (tubes.some(function (t) { return proche(teinte(t), oX, 1e-3); }) || j === 6) return ko(nom + 'la teinte de la solution doit se distinguer de celles des étalons');
  places[j] = 1;
  if (!(mini(X.dataX) > maxi(tubes[5].dataX) + 20) || role('cadre').some(vu) || lu('ligne1')) ko(nom + 'au départ : la solution à doser à l\'écart, ni cadre ni encadrement');
  function secret(quand) { if (H.textes().some(function (t) { return /t\(X\) = \d/.test(t.t); })) ko(nom + 'la figure ne doit jamais écrire la concentration de la solution à doser (' + quand + ')'); }
  secret('au départ');
  if (!H.textes().some(function (t) { return t.t === 't(X) = ?'; })) ko(nom + 'au départ, la concentration cherchée est un « ? »');
  var depart = centre(X);
  H.steps[0].step(0.5); board.update();
  if (!(centre(X) < depart - 5)) ko(nom + 'la solution à doser doit se déplacer vers la gamme');
  H.jouer(1);
  var x = centre(X);
  if (j === 0 ? !(maxi(X.dataX) <= mini(tubes[0].dataX)) : !(mini(X.dataX) >= maxi(tubes[j - 1].dataX) && maxi(X.dataX) <= mini(tubes[j].dataX))) ko(nom + 'la solution doit se placer ' + (j === 0 ? 'avant la mère' : 'entre ' + NOMS[j - 1] + ' et ' + NOMS[j]) + ', sans chevaucher');
  if (!proche(largeur, maxi(tubes[0].dataX) - mini(tubes[0].dataX)) || !proche(maxi(X.dataY), maxi(tubes[0].dataY)) || !proche(mini(X.dataY), mini(tubes[0].dataY))) ko(nom + 'mêmes tubes, même volume : la solution à doser doit avoir la même largeur et la même hauteur que les étalons');
  if (role('cadre').some(vu) || !/mêmes tubes|Mêmes tubes/.test(lu('legende'))) ko(nom + 'étape 1 : pas encore de cadre ; la légende rappelle les conditions');
  H.jouer(2);
  var cadre = role('cadre')[0], g = mini(cadre.dataX), d = maxi(cadre.dataX);
  var dedans = tubes.map(function (t, i) { return mini(t.dataX) > g && maxi(t.dataX) < d ? i : -1; }).filter(function (i) { return i >= 0; }).join();
  if (!vu(cadre) || dedans !== (j === 0 ? '0' : (j - 1) + ',' + j)) ko(nom + 'le cadre doit entourer les deux étalons voisins, et eux seuls (' + dedans + ')');
  if (lu('ligne1')) ko(nom + 'l\'encadrement arrive trop tôt');
  H.jouer(3);
  var L = lu('ligne1') || '';
  if (j === 0) {
    var h = /^t\(X\) > t\(mère\) : t\(X\) > ([\d ,]+) mg\/L — hors de la gamme$/.exec(L);
    if (!h || h[1] !== ts[0]) ko(nom + 'hors gamme : ' + L);
  } else {
    var e = /^t\((\S+)\) < t\(X\) < t\((\S+)\) : ([\d ,]+) mg\/L < t\(X\) < ([\d ,]+) mg\/L$/.exec(L);
    if (!e || e[1] !== NOMS[j] || e[2] !== NOMS[j - 1] || e[3] !== ts[j] || e[4] !== ts[j - 1] || !(nb(e[3]) < nb(e[4]))) ko(nom + 'encadrement attendu entre ' + NOMS[j] + ' et ' + NOMS[j - 1] + ' : ' + L);
  }
  if (strip(H.panneau()).indexOf(L) < 0) ko(nom + 'le panneau doit reprendre le résultat');
  H.jouer(4);
  var B = lu('legende') || '';
  if (!B || strip(H.panneau()).indexOf(B) < 0 || (j === 0) !== /dilue/.test(B)) ko(nom + 'bilan : ' + B);
  secret('à la fin');
  rejeu(nom, 4);
});
if (!places[0] || Object.keys(places).length < 4 || Object.keys(rapports).length !== 2) ko('variété du volet 2 : une solution hors gamme, quatre places différentes, deux gammes — ' + JSON.stringify(places));

/* --- Volet 3 : la courbe d'étalonnage -------------------------------------------- */
volets[2].onclick();
var horsVus = 0, lectures = 0;
function pos(o) { return [o.coords.usrCoords[1], o.coords.usrCoords[2]]; }
courbes.forEach(function (bt) {
  bt.onclick(); n3++;
  var nom = ' [courbe, ' + bt.textContent + '] ';
  if (!H.steps || H.steps.length !== 5) return ko(nom + '5 étapes attendues');
  H.remiseAZero(); board.update();
  var tx = role('tick-x'), ty = role('tick-y');
  if (tx.length !== 7 || ty.length !== 7 || tx.concat(ty).some(function (t) { return !vu(t); })) return ko(nom + 'sept graduations par axe attendues');
  // l'échelle de chaque axe, relue sur ses graduations extrêmes ; les autres doivent s'y conformer
  var x0 = pos(tx[0])[0], x1 = pos(tx[6])[0], vx0 = nb(lit(tx[0])), vx1 = nb(lit(tx[6])), y0 = pos(ty[0])[1], y1 = pos(ty[6])[1], vy0 = nb(lit(ty[0])), vy1 = nb(lit(ty[6]));
  function enT(px) { return vx0 + (px - x0) * (vx1 - vx0) / (x1 - x0); }
  function enG(py) { return vy0 + (py - y0) * (vy1 - vy0) / (y1 - y0); }
  var tolG = (vy1 - vy0) * 1e-3, tolT = (vx1 - vx0) * 1e-3;
  tx.forEach(function (t) { if (Math.abs(enT(pos(t)[0]) - nb(lit(t))) > tolT) ko(nom + 'graduation horizontale mal placée : ' + lit(t)); });
  ty.forEach(function (t) { if (Math.abs(enG(pos(t)[1]) - nb(lit(t))) > tolG) ko(nom + 'graduation verticale mal placée : ' + lit(t)); });
  if (role('pt-etalon').some(vu) || role('droite').some(vu) || role('proj-h').some(vu) || lu('ligne1') || role('ligne-etalon').some(vu)) ko(nom + 'au départ : un repère vide');
  H.steps[0].step(0.4); board.update();
  if (role('pt-etalon').filter(vu).length !== 2 || role('ligne-etalon').filter(vu).length !== 2) ko(nom + 'les points arrivent un par un, avec leur mesure');
  H.jouer(1);
  var pts = role('pt-etalon'), lignes = role('ligne-etalon').map(lit), E = [], unite = null;
  if (pts.filter(vu).length !== 5 || lignes.some(function (l) { return !l; })) return ko(nom + 'cinq étalons mesurés attendus');
  lignes.forEach(function (l, i) {
    var m = /^E(\d) : ([\d,]+) (g\/L|mg\/L) → ([\d,]+)( kg\/L)?$/.exec(l);
    if (!m || +m[1] !== i + 1) return ko(nom + 'mesure illisible : ' + l);
    if (unite && unite !== m[3]) ko(nom + 'les étalons doivent avoir la même unité');
    unite = m[3]; E.push({ t: nb(m[2]), G: nb(m[4]) });
    if (Math.abs(enT(pts[i].X()) - nb(m[2])) > tolT || Math.abs(enG(pts[i].Y()) - nb(m[4])) > tolG) ko(nom + 'le point de E' + (i + 1) + ' n\'est pas à la place que dit le tableau');
    if (i && !(E[i].t > E[i - 1].t && E[i].G > E[i - 1].G)) ko(nom + 'concentrations et mesures doivent croître d\'un étalon au suivant');
  });
  if (E.length !== 5) return;
  var D = /^X : \? → ([\d,]+)/.exec(lu('ligne-doser') || '');
  if (!D) return ko(nom + 'la mesure de la solution à doser doit être donnée, sa concentration inconnue : ' + lu('ligne-doser'));
  var GX = nb(D[1]), hors = GX > E[4].G;
  if (role('droite').some(vu) || role('proj-h').some(vu)) ko(nom + 'on mesure avant de tracer');
  H.jouer(2);
  var dr = role('droite')[0], ax = dr.dataX[0], ay = dr.dataY[0], bx = dr.dataX[1], by = dr.dataY[1];
  if (!vu(dr)) ko(nom + 'la droite d\'étalonnage doit être tracée');
  pts.forEach(function (p, i) { if (Math.abs((p.X() - ax) * (by - ay) - (p.Y() - ay) * (bx - ax)) > 1e-6 * Math.abs((bx - ax) * (by - ay))) ko(nom + 'la droite ne passe pas par le point de E' + (i + 1)); });
  if (!proche(bx, pts[4].X()) || !(ax < pts[0].X())) ko(nom + 'la droite s\'arrête au dernier étalon');
  if (role('proj-h').some(vu)) ko(nom + 'on trace avant de reporter');
  H.jouer(3);
  var ph = role('proj-h')[0];
  if (!vu(ph) || Math.abs(enG(ph.dataY[0]) - GX) > tolG || ph.dataY[0] !== ph.dataY[1] || !proche(ph.dataX[0], x0)) ko(nom + 'le report horizontal doit partir de l\'axe, à la hauteur de la mesure');
  // la concentration attendue : interpolation entre les deux étalons qui encadrent la mesure
  var attendu = null, i;
  for (i = 0; i < 4; i++) if (GX >= E[i].G && GX <= E[i + 1].G) attendu = E[i].t + (E[i + 1].t - E[i].t) * (GX - E[i].G) / (E[i + 1].G - E[i].G);
  if (!hors && attendu === null) return ko(nom + 'la mesure doit tomber entre deux étalons');
  if (hors ? !(maxi(ph.dataX) > bx + 1) : Math.abs(enT(maxi(ph.dataX)) - attendu) > tolT) ko(nom + 'le report doit ' + (hors ? 'passer au-delà de la droite sans la rencontrer' : 's\'arrêter sur la droite'));
  if (role('proj-v').some(vu) || role('lecture').some(vu) || lu('ligne1')) ko(nom + 'la lecture arrive trop tôt');
  H.jouer(4);
  var L = lu('ligne1') || '', pv = role('proj-v')[0];
  if (hors) {
    horsVus++;
    if (vu(pv) || role('lecture').some(vu) || !/pas de lecture$/.test(L) || L.indexOf(String(E[4].G.toFixed(2)).replace('.', ',')) < 0) ko(nom + 'hors de la gamme : ni projection ni lecture — ' + L);
    if (!/^X : \? →/.test(lu('ligne-doser') || '')) ko(nom + 'la concentration reste inconnue');
  } else {
    lectures++;
    var r = /→ t\(X\) = ([\d,]+) (g\/L|mg\/L)$/.exec(L);
    if (!r || !proche(nb(r[1]), attendu, 1e-6) || r[2] !== unite) ko(nom + 't(X) = ' + (r && r[1]) + ' au lieu de ' + attendu + ' ' + unite + ' : ' + L);
    if (!vu(pv) || Math.abs(enT(pv.dataX[0]) - attendu) > tolT || pv.dataX[0] !== pv.dataX[1] || !proche(mini(pv.dataY), y0 + (pos(tx[0])[1] - pos(tx[0])[1])) && Math.abs(enG(mini(pv.dataY)) - vy0) > tolG) ko(nom + 'la projection verticale doit descendre de la droite jusqu\'à l\'axe, à la concentration lue');
    if (r && (lu('lecture') !== r[1] || (lu('ligne-doser') || '').indexOf('X : ' + r[1] + ' ' + unite + ' →') !== 0)) ko(nom + 'la valeur lue doit s\'écrire sur l\'axe et dans le tableau');
  }
  if (L.indexOf(D[1]) < 0) ko(nom + 'le résultat doit rappeler la mesure');
  if (lu('ligne2')) ko(nom + 'le bilan arrive trop tôt');
  H.jouer(5);
  var P = H.panneau();
  if (!lu('ligne2') || hors !== /dilue/.test(lu('ligne2')) || (P.match(/<li/g) || []).length !== 3 || strip(P).indexOf(strip(L)) < 0) ko(nom + 'bilan, trois gestes au panneau, résultat repris');
  rejeu(nom, 5);
});
if (horsVus !== 1 || lectures !== 2) ko('volet 3 : deux lectures et un cas hors de la gamme attendus');
H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Dosage par étalonnage : ' + n1 + ' gammes (dilutions refaites, teintes décroissantes), ' + n2 + ' solutions placées dans l\'échelle de teinte (place recalculée, encadrement relu), ' + n3 + ' courbes d\'étalonnage (points, droite, lecture par interpolation, hors gamme), rejeu vérifié.');
