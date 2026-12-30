/*
 * La leçon « La relativité du mouvement » (2nde, physique-chimie), montée
 * avec le VRAI JSXGraph (renderer « no »). Tout est MESURÉ sur la figure.
 *
 *   Volet 1 — la chronophotographie : 7 photos ; chaque photo est à la
 *   position qu'avait le skieur à la date k × 0,2 s (comparée au mobile) ;
 *   les dates écrites sont régulières et alignées sous les positions ; le
 *   centre de gravité suit une parabole, la tête non, à distance fixe de
 *   lui ; les photos arrivent une à une ; durée du saut = (n − 1) × 0,2 s.
 *   Volet 2 — le bus : pour chaque vue (route, bus), on mesure le
 *   déplacement à l'écran de chacun. Le référentiel choisi ne bouge pas ;
 *   la ligne du tableau dit « immobile » exactement pour ce qui n'a pas
 *   bougé ; les autres lignes se déduisent des déplacements relatifs, qui
 *   sont les mêmes dans les deux vues ; le tableau est celui du corrigé du
 *   livre, recopié ici ; Brigitte reste à la hauteur de Claude et dans le
 *   bus ; une flèche, dans le bon sens, sur ce qui bouge et rien d'autre.
 *   Volet 3 — les trois référentiels : vu du sol, le satellite
 *   géostationnaire et le sol sont immobiles et les étoiles font un tour ;
 *   en géocentrique les étoiles sont fixes, le sol et le satellite font un
 *   tour, toujours alignés ; l'écart satellite–étoile est le même dans les
 *   deux vues ; en héliocentrique la Terre fait un tour, Mars un peu plus
 *   d'un demi, sur un cercle plus grand.
 * Rien n'est montré avant son étape ; rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/relativite-mouvement.js');
if (H.erreurSetup) { print('ÉCHEC'); print('   setup() plante : ' + H.erreurSetup); quit(); }
var board = H.board;
function exp(h) { return String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) {
    return o.mvRole + ':' + vu(o) + (typeof o.X === 'function' && vu(o) ? '@' + o.X().toFixed(2) + ',' + o.Y().toFixed(2) : '');
  }).join(','), H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function pres(a, b2, tol) { return Math.abs(a - b2) <= (tol || 0.5); }
function xy(o) { return [o.X(), o.Y()]; }
function dist(a, b2) { return Math.sqrt(Math.pow(a[0] - b2[0], 2) + Math.pow(a[1] - b2[1], 2)); }

var L = H.lecon || null;
var volets = H.parClasse('rmv-volet'), refs = H.parClasse('rmv-ref'), vues = H.parClasse('rmv-vue');
if (volets.length !== 3 || refs.length !== 2 || vues.length !== 3) { print('ÉCHEC'); print('   3 volets, 2 référentiels et 3 vues attendus'); quit(); }

/* --- Volet 1 : la chronophotographie -------------------------------------------------------- */
volets[0].onclick();
(function () {
  var nom = '[chronophotographie] ', N = H.steps.length, NP = 7, TAU = 0.2;
  if (N !== 4) { ko(nom + '4 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    if (vus('photo-corps').length !== (n === 2 ? NP : 0) || vus('photo-g').length !== (n >= 3 ? NP : 0) || vus('date').length !== (n >= 2 ? NP : 0) || (lu('tau') !== null) !== (n >= 2) || (lu('lab-g') !== null) !== (n >= 3) || (lu('ligne1') !== null) !== (n === N) || (vus('mobile-tete').length > 0) !== (n < 3)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('objet').length || vus('case').length || vus('astre').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (n < 2 && !/Lance l'animation/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau donne la durée trop tôt');
  }
  function parK(r) { return role(r).slice().sort(function (a, c) { return a.mvK - c.mvK; }); }
  var G = parK('photo-g'), T = parK('photo-tete'), D = parK('date'), mg = role('mobile-g')[0], mt = role('mobile-tete')[0];
  if (G.length !== NP || T.length !== NP || D.length !== NP) { ko(nom + NP + ' photos attendues'); return; }
  // les photos arrivent une à une pendant la prise de vue
  for (var k = 0; k < NP; k++) { H.jouer(1); H.steps[1].step((k + 0.5) / (NP - 1) > 1 ? 1 : (k + 0.5) / (NP - 1)); if (vus('photo-corps').length !== Math.min(k + 1, NP)) ko(nom + 'à mi-chemin après la photo ' + k + ', ' + vus('photo-corps').length + ' photos visibles'); }
  // chaque photo est à la place du skieur à la date k × 0,2 s, pendant le mouvement comme pendant la prise de vue
  [0, 1].forEach(function (s) {
    for (var k = 0; k < NP; k++) {
      H.jouer(s); H.steps[s].step(k / (NP - 1));
      if (dist(xy(mg), xy(G[k])) > 0.5 || dist(xy(mt), xy(T[k])) > 0.5) ko(nom + 'la photo ' + k + ' n\'est pas à la position du skieur à cette date');
    }
  });
  H.jouer(N);
  var dx = G[1].X() - G[0].X(), d2 = G[2].Y() - 2 * G[1].Y() + G[0].Y(), teteParabole = true;
  if (!(dx > 20)) ko(nom + 'le skieur doit avancer');
  for (var k2 = 0; k2 < NP; k2++) {
    if (k2 && !pres(G[k2].X() - G[k2 - 1].X(), dx)) ko(nom + 'les positions du centre de gravité ne sont pas régulièrement espacées horizontalement');
    if (k2 >= 2 && !pres(G[k2].Y() - 2 * G[k2 - 1].Y() + G[k2 - 2].Y(), d2)) ko(nom + 'le centre de gravité ne suit pas une parabole');
    if (k2 >= 2 && !pres(T[k2].Y() - 2 * T[k2 - 1].Y() + T[k2 - 2].Y(), T[2].Y() - 2 * T[1].Y() + T[0].Y(), 2)) teteParabole = false;
    if (!pres(dist(xy(G[k2]), xy(T[k2])), dist(xy(G[0]), xy(T[0])), 0.01) || dist(xy(G[k2]), xy(T[k2])) < 8) ko(nom + 'la tête doit rester à distance fixe du centre de gravité');
    if (exp(D[k2].plaintext) !== String(Math.round(k2 * TAU * 10) / 10).replace('.', ',') + ' s') ko(nom + 'date de la photo ' + k2 + ' : ' + exp(D[k2].plaintext));
    if (!pres(D[k2].X(), G[k2].X())) ko(nom + 'la date ' + k2 + ' n\'est pas sous sa photo');
    if (!(G[k2].Y() > 130 && T[k2].Y() < 420 && G[k2].X() > 20 && G[k2].X() < 620)) ko(nom + 'la photo ' + k2 + ' sort de la figure');
  }
  if (!(d2 < 0)) ko(nom + 'la parabole doit être tournée vers le bas');
  if (teteParabole) ko(nom + 'la tête devrait avoir une autre trajectoire que le centre de gravité');
  if (lu('tau') !== '0,2 s entre deux photos') ko(nom + 'intervalle : ' + lu('tau'));
  var pn = exp(H.panneau());
  if (pn.indexOf(NP + ' photos') < 0 || pn.indexOf((NP - 1) + ' × 0,2 = 1,2 s') < 0 || !/point matériel/.test(pn)) ko(nom + 'panneau : ' + pn);
  if (!/point matériel/.test(lu('legende'))) ko(nom + 'légende finale : ' + lu('legende'));
  rejeu(nom, 2); rejeu(nom, N);
})();

/* --- Volet 2 : le bus, vu de la route puis du bus -------------------------------------------- */
volets[1].onclick();
var ORDRE = ['A', 'B', 'C', 'bus', 'route'];
// le corrigé de l'exercice résolu du livre : ligne = référentiel, colonne = système (I immobile, M en mouvement)
var CORRIGE = { A: '-MMIM', B: 'M-IMI', C: 'MI-MI', bus: 'IMM-M', route: 'MIIM-' };
var relatifs = {};
refs.forEach(function (chip, ir) {
  chip.onclick();
  var r = ['route', 'bus'][ir], nom = '[vu depuis ' + r + '] ', N = H.steps.length;
  if (chip.textContent.indexOf(r) < 0) ko(nom + 'pastille : ' + chip.textContent);
  if (N !== 4) { ko(nom + '4 étapes attendues'); return; }
  function obj(c) { return role('objet').filter(function (o) { return o.mvCle === c; })[0]; }
  function cas(rr, s) { return role('case').filter(function (o) { return o.mvR === rr && o.mvS === s; })[0]; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var nc = vus('case'), np = vus('objet').length;
    if ((np > 0) !== (n >= 1) || nc.length !== (n === 3 ? 5 : n === 4 ? 25 : 0) || (n === 3 && nc.some(function (c) { return c.mvR !== r; })) || (n < 2 && vus('fleche').length) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('photo-g').length || vus('mobile-tete').length || vus('astre').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (n < 2 && !/Lance l'animation/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau répond trop tôt');
  }
  H.jouer(1);
  var x0 = {}, x1 = {}, d = {};
  [0, 0.3, 0.7, 1].forEach(function (p) {
    H.steps[1].step(p);
    ORDRE.forEach(function (c) { if (p === 0) x0[c] = obj(c).X(); if (p === 1) x1[c] = obj(c).X(); });
    if (!pres(obj('B').X(), obj('C').X())) ko(nom + 'Brigitte doit rester à la hauteur de Claude');
    if (Math.abs(obj('B').X() - obj('bus').X()) > 92 || Math.abs(obj('A').X() - obj('bus').X()) > 92) ko(nom + 'Alain et Brigitte doivent rester dans le bus');
    ['A', 'B', 'C', 'bus'].forEach(function (c) { if (!(obj(c).X() > 30 && obj(c).X() < 610)) ko(nom + c + ' sort de la figure'); });
  });
  ORDRE.forEach(function (c) { d[c] = x1[c] - x0[c]; });
  relatifs[r] = d;
  if (!pres(d[r], 0)) ko(nom + 'le référentiel choisi ne doit pas bouger à l\'écran');
  if (!(d.bus - d.route > 50)) ko(nom + 'le bus doit avancer nettement par rapport à la route');
  if (!(d.B - d.bus < -50)) ko(nom + 'Brigitte doit marcher vers l\'arrière du bus');
  if (obj('A').X() - obj('bus').X() <= obj('B').X() - obj('bus').X() + 12) ko(nom + 'Brigitte ne doit pas finir sur Alain');
  H.jouer(2);
  role('fleche').forEach(function (F) {
    var bouge = !pres(d[F.mvCle], 0);
    if (vu(F) !== bouge) ko(nom + 'flèche de ' + F.mvCle + ' : ' + (vu(F) ? 'visible sur un objet immobile' : 'absente sur un objet qui bouge'));
    if (bouge && (F.point2.X() - F.point1.X()) * d[F.mvCle] <= 0) ko(nom + 'flèche de ' + F.mvCle + ' dans le mauvais sens');
  });
  H.jouer(N);
  ORDRE.forEach(function (rr) {
    var ligne = ORDRE.map(function (s) {
      var t = exp(cas(rr, s).plaintext), att = s === rr ? '—' : pres(d[s] - d[rr], 0) ? 'immobile' : 'en mouvement';
      if (t !== att) ko(nom + 'case (référentiel ' + rr + ', système ' + s + ') : « ' + t + ' » au lieu de « ' + att + ' »');
      return t === '—' ? '-' : t === 'immobile' ? 'I' : 'M';
    }).join('');
    if (ligne !== CORRIGE[rr]) ko(nom + 'ligne ' + rr + ' : ' + ligne + ', le corrigé du livre donne ' + CORRIGE[rr]);
  });
  var pn = exp(H.panneau()), im = /Immobiles : ([^.]*)\./.exec(pn), mo = /En mouvement : ([^.]*)\./.exec(pn), PH = { A: 'Alain', B: 'Brigitte', C: 'Claude', bus: 'le bus', route: 'la route' };
  if (!im || !mo) ko(nom + 'panneau : ' + pn);
  else ORDRE.forEach(function (s) { if (s !== r && ((im[1].indexOf(PH[s]) >= 0) !== pres(d[s], 0) || (mo[1].indexOf(PH[s]) >= 0) === pres(d[s], 0))) ko(nom + 'panneau, ' + PH[s] + ' mal rangé : ' + pn); });
  if (pn.indexOf(r === 'bus' ? 'Par rapport au bus' : 'Par rapport à la route') < 0 || /à le /.test(pn + lu('legende'))) ko(nom + 'panneau : ' + pn);
  if (lu('vu') !== 'vu depuis ' + PH[r]) ko(nom + 'étiquette : ' + lu('vu'));
  if (!/relatif/.test(lu('ligne1'))) ko(nom + 'conclusion : ' + lu('ligne1'));
  rejeu(nom, 2); rejeu(nom, N);
});
if (relatifs.route && relatifs.bus) ORDRE.forEach(function (a) { ORDRE.forEach(function (c) {
  if (!pres((relatifs.route[a] - relatifs.route[c]), (relatifs.bus[a] - relatifs.bus[c]))) ko('[bus] le déplacement de ' + a + ' par rapport à ' + c + ' change d\'une vue à l\'autre');
}); });

/* --- Volet 3 : terrestre, géocentrique, héliocentrique ------------------------------------------ */
volets[2].onclick();
var ecarts = {};
vues.forEach(function (chip, iv) {
  chip.onclick();
  var cle = ['terrestre', 'géocentrique', 'héliocentrique'][iv], nom = '[' + cle + '] ', N = H.steps.length;
  if (chip.textContent !== cle) ko(nom + 'pastille : ' + chip.textContent);
  if (N !== 4) { ko(nom + '4 étapes attendues'); return; }
  function astre(c) { return role('astre').filter(function (o) { return o.mvCle === c; })[0]; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    if ((lu('lie') !== null) !== (n >= 1) || (lu('duree') !== null) !== (n >= 2) || (lu('adapte') !== null) !== (n >= 3) || (lu('ligne1') !== null) !== (n === N) || (vu(astre('etoile1'))) !== (n >= 1)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (n >= 1 && (vu(astre('satellite')) !== (iv < 2) || vu(astre('sol')) !== (iv < 2) || vu(astre('mars')) !== (iv === 2) || vu(astre('terre')) !== (iv === 2))) ko(nom + 'étape ' + n + ' : astres affichés');
    if (vus('objet').length || vus('case').length || vus('photo-g').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (n < 2 && !/Lance l'animation/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau répond trop tôt');
  }
  H.jouer(1);
  var O = xy(astre('centre')), noms = iv < 2 ? ['sol', 'satellite', 'etoile1', 'etoile2'] : ['terre', 'mars', 'etoile1', 'etoile2'], tour = {}, prec = {}, r0 = {};
  function ang(c) { var q = xy(astre(c)); return Math.atan2(q[1] - O[1], q[0] - O[0]); }
  var PAS = 16;
  for (var i = 0; i <= PAS; i++) {
    H.steps[1].step(i / PAS);
    noms.forEach(function (c) {
      var a = ang(c), r = dist(xy(astre(c)), O);
      if (i === 0) { tour[c] = 0; r0[c] = r; }
      else { var da = a - prec[c]; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; tour[c] += da; }
      prec[c] = a;
      if (!pres(r, r0[c], 0.01)) ko(nom + c + ' ne reste pas à distance fixe du centre');
      if (!(astre(c).X() > 10 && astre(c).X() < 630 && astre(c).Y() > 64 && astre(c).Y() < 400)) ko(nom + c + ' sort de la figure');
    });
    if (iv < 2 && !pres(ang('sol'), ang('satellite'), 1e-6)) ko(nom + 'le satellite géostationnaire doit rester au-dessus du même point du sol');
    if (iv < 2) { var e = ang('satellite') - ang('etoile1'); e = Math.atan2(Math.sin(e), Math.cos(e)); (ecarts[i] = ecarts[i] || []).push(e); }
  }
  function tours(c) { return tour[c] / (2 * Math.PI); }
  if (iv === 0) {
    if (!pres(tours('sol'), 0, 1e-6) || !pres(tours('satellite'), 0, 1e-6)) ko(nom + 'vu du sol, le sol et le satellite géostationnaire sont immobiles');
    if (!pres(tours('etoile1'), -1, 1e-6) || !pres(tours('etoile2'), -1, 1e-6)) ko(nom + 'vu du sol, les étoiles font un tour en un jour (dans le sens des aiguilles d\'une montre, vu du pôle Nord)');
  } else if (iv === 1) {
    if (!pres(tours('etoile1'), 0, 1e-6) || !pres(tours('etoile2'), 0, 1e-6)) ko(nom + 'les étoiles sont fixes');
    if (!pres(tours('sol'), 1, 1e-6) || !pres(tours('satellite'), 1, 1e-6)) ko(nom + 'en un jour, le sol et le satellite font un tour');
    if (!(r0.satellite > r0.sol + 30)) ko(nom + 'le satellite doit être nettement au-dessus du sol');
  } else {
    if (!pres(tours('etoile1'), 0, 1e-6) || !pres(tours('etoile2'), 0, 1e-6)) ko(nom + 'les étoiles sont fixes');
    if (!pres(tours('terre'), 1, 1e-6)) ko(nom + 'en un an, la Terre fait un tour');
    if (!pres(tours('mars'), 1 / 1.88, 0.005)) ko(nom + 'en un an, Mars fait 1/1,88 tour (trouvé ' + tours('mars').toFixed(3) + ')');
    if (!(r0.mars > r0.terre + 30)) ko(nom + 'Mars est plus loin du Soleil que la Terre');
  }
  H.jouer(N);
  var lie = lu('lie'), ad = lu('adapte'), du = lu('duree');
  if ([/terrestre : lié au sol/, /géocentrique : lié au centre de la Terre/, /héliocentrique : lié au centre du Soleil/][iv].test(lie) === false) ko(nom + 'solide de référence : ' + lie);
  if ([/mouvements sur Terre/, /autour de la Terre/, /autour du Soleil/][iv].test(ad) === false) ko(nom + 'adapté à : ' + ad);
  if (du.indexOf(iv === 2 ? '1 an' : '1 jour') < 0) ko(nom + 'durée : ' + du);
  if ((lu('axes').indexOf('étoiles') >= 0) !== (iv > 0)) ko(nom + 'axes : ' + lu('axes'));
  if ([/immobile/, /cercle/, /autour du Soleil/][iv].test(lu('legende')) === false || exp(H.panneau()).indexOf(ad) < 0) ko(nom + 'constat : ' + lu('legende'));
  if (lu('titre') !== 'Le référentiel ' + cle) ko(nom + 'titre : ' + lu('titre'));
  rejeu(nom, 2); rejeu(nom, N);
});
Object.keys(ecarts).forEach(function (i) { if (ecarts[i].length === 2 && Math.abs(Math.sin(ecarts[i][0] - ecarts[i][1])) > 1e-6) ko('[trois référentiels] l\'angle entre le satellite et l\'étoile n\'est pas le même dans les vues terrestre et géocentrique'); });

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('La relativité du mouvement : chronophotographie de 7 photos mesurée, bus vu de la route et du bus (tableau du livre retrouvé par les déplacements), 3 référentiels vérifiés par les angles, rejeu vérifié.');
