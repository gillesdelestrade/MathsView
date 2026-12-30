/*
 * La leçon « La chromatographie sur couche mince » (2nde, physique-chimie),
 * montée avec le VRAI JSXGraph (renderer « no »).
 *
 * Le contrôle MESURE la plaque dessinée (ligne de dépôt, front, centre de
 * chaque tache) et refait l'interprétation à partir de ces seules mesures.
 *   Volet 1 — la ligne de dépôt est au-dessus de l'éluant ; les dépôts
 *   partent de la ligne ; pendant l'élution le front monte, ne redescend
 *   jamais, et chaque tache reste entre la ligne et le front, au même
 *   rapport h ÷ H ; les pièces sont légendées.
 *   Volet 2 — les taches d'une espèce incolore n'apparaissent qu'à la
 *   révélation ; le nombre de taches compté par dépôt, « mélange » ou « une
 *   seule espèce », les espèces reconnues (même hauteur) et la conclusion
 *   sont ceux que donne la mesure ; un lien relie exactement les taches de
 *   même hauteur.
 *   Volet 3 — les flèches H et h partent de la ligne de dépôt et vont au
 *   front et au centre des taches ; h et H affichés en cm sont
 *   proportionnels aux longueurs dessinées ; R_f = h ÷ H, ≤ 1 ; les
 *   références de même R_f sont déclarées identiques.
 * Le chromatogramme des colorants et celui de la synthèse sont en plus
 * confrontés à leurs résultats, écrits ici. Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/chromatographie.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function exp(h) { return String(h).replace(/<sub>/g, '_').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function lus(r) { return vus(r).map(function (o) { return exp(o.plaintext); }); }
function coul(o, cle) { return String(o.visProp[cle]).toLowerCase(); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) {
    return o.mvRole + ':' + vu(o) + (o.elType === 'point' && vu(o) ? coul(o, 'fillcolor') + '@' + o.X().toFixed(2) + ',' + o.Y().toFixed(2) : '') + (o.elType === 'segment' && vu(o) ? '@' + o.point2.Y().toFixed(2) : '');
  }).join(','), H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function val(t) { return +String(t).replace(',', '.'); }
function et(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1]; }

// la plaque mesurée : pour chaque couloir, son nom et les rapports h ÷ H de ses taches visibles
function mesure(prefixe) {
  var base = role(prefixe + 'base')[0].point1.Y(), front = role(prefixe + 'front')[0].point1.Y(), couloirs = vus(prefixe + 'couloir').sort(function (a, b) { return a.mvI - b.mvI; });
  return { base: base, front: front, H: front - base, depots: couloirs.map(function (c) {
    var T = vus(prefixe + 'tache').filter(function (t) { return t.mvI === c.mvI; }).sort(function (a, b) { return a.Y() - b.Y(); });
    T.forEach(function (t) { if (Math.abs(t.X() - c.X()) > 0.5) ko('une tache n\'est pas dans son couloir'); });
    return { n: exp(c.plaintext), x: c.X(), y: T.map(function (t) { return t.Y(); }), rf: T.map(function (t) { return (t.Y() - base) / (front - base); }), c: T.map(function (t) { return coul(t, 'fillcolor'); }) };
  }) };
}
function meme(a, b) { return Math.abs(a - b) < 0.012; }
// l'interprétation refaite à partir des mesures
function interprete(M) {
  var S = M.depots[0], refs = M.depots.slice(1);
  var contenus = refs.filter(function (r) { return r.rf.length === 1 && S.rf.some(function (x) { return meme(x, r.rf[0]); }); });
  return { S: S, refs: refs, contenus: contenus, absents: refs.filter(function (r) { return contenus.indexOf(r) < 0; }), pur: S.rf.length === 1, inconnues: S.rf.length - contenus.length };
}

var LIVRE = { 'colorant vert': { depots: 'V,J,B', taches: '2,1,1', contenus: 'J,B', pur: false }, 'synthèse réussie': { depots: 'P,R,A', taches: '1,1,1', contenus: 'R', pur: true } };
var volets = H.parClasse('ccm-volet'), chroms = H.parClasse('ccm-chrom');
if (volets.length !== 3 || chroms.length < 4) ko('3 volets et au moins 4 chromatogrammes attendus');
Object.keys(LIVRE).forEach(function (k) { if (!chroms.some(function (c) { return c.textContent === k; })) ko('chromatogramme absent : ' + k); });
var RFS = {}, variete = { pur: 0, melange: 0, absent: 0, inconnue: 0, incolore: 0, colore: 0 };

/* --- Volet 2 : lire un chromatogramme ---------------------------------------------------------- */
volets[1].onclick();
chroms.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[lire ' + lab + '] ', N = H.steps.length;
  if (N !== 5) { ko(nom + '5 étapes attendues'); return; }
  H.jouer(1); var incolore = vus('tache').length === 0;
  variete[incolore ? 'incolore' : 'colore']++;
  if (incolore !== /incolores/.test(lu('legende'))) ko(nom + 'la légende ne dit pas si les espèces sont colorées');
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var plaque = vus('plaque').length === 1, T = vus('tache'), Cp = lus('compte'), Cm = lus('compare');
    if (plaque !== (n >= 1) || (T.length > 0) !== (n >= (incolore ? 2 : 1)) || (Cp.length > 0) !== (n >= 3) || (Cm.length > 0) !== (n >= 4) || (vus('lien').length > 0 && n < 4) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('cuve').length || vus('H').length || vus('calc').length || vus('a-tache').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (n < 4 && !/Lance l'animation/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau conclut trop tôt');
    if (n === 2 && incolore && !/Révélation/.test(lu('legende'))) ko(nom + 'la révélation n\'est pas expliquée');
    if (n < 3) continue;
    var M = mesure(''), I = interprete(M);
    if (!(M.H > 100) || M.depots.length < 2) { ko(nom + 'plaque illisible'); continue; }
    M.depots.forEach(function (d, i) {
      d.rf.forEach(function (r) { if (!(r > 0.05 && r < 0.95)) ko(nom + 'une tache de ' + d.n + ' est hors de la zone d\'élution'); });
      d.rf.forEach(function (r, k) { if (k && r - d.rf[k - 1] < 0.1) ko(nom + 'deux taches de ' + d.n + ' sont trop proches pour être distinguées'); });
      var m = new RegExp('^' + d.n + ' \\([^)]+\\) : (\\d) taches? → (mélange|une seule espèce)$').exec(Cp[i] || '');
      if (!m || +m[1] !== d.rf.length || (m[2] === 'mélange') !== (d.rf.length > 1)) ko(nom + 'compte du dépôt ' + d.n + ' : ' + Cp[i] + ' (' + d.rf.length + ' taches mesurées)');
      if (i && d.rf.length !== 1) ko(nom + 'une référence doit donner une seule tache');
    });
    // même hauteur ⇒ même couleur, hauteurs différentes ⇒ couleurs différentes
    var toutes = []; M.depots.forEach(function (d) { d.rf.forEach(function (r, k) { toutes.push([r, d.c[k]]); }); });
    toutes.forEach(function (a) { toutes.forEach(function (b) { if (meme(a[0], b[0]) !== (a[1] === b[1])) ko(nom + 'couleur et hauteur des taches ne s\'accordent pas'); }); });
    if (n < 4) continue;
    I.refs.forEach(function (r, k) {
      var dedans = I.contenus.indexOf(r) >= 0, t = Cm[k] || '';
      if (dedans ? t !== I.S.n + ' a une tache à la hauteur de ' + r.n + ' : il contient ' + r.n + '.' : t !== I.S.n + ' n\'a pas de tache à la hauteur de ' + r.n + '.') ko(nom + 'comparaison avec ' + r.n + ' : ' + t);
    });
    var L = vus('lien');
    if (L.length !== I.contenus.length) ko(nom + L.length + ' liens pour ' + I.contenus.length + ' espèces reconnues');
    L.forEach(function (l) {
      var r = M.depots[l.mvI];
      if (!r || I.contenus.indexOf(r) < 0 || Math.abs(l.point1.Y() - r.y[0]) > 0.5 || Math.abs(l.point2.Y() - r.y[0]) > 0.5 || Math.abs(l.point1.X() - I.S.x) > 0.5 || Math.abs(l.point2.X() - r.x) > 0.5) ko(nom + 'un lien ne relie pas deux taches de même hauteur');
    });
    if (n < N) continue;
    var noms = I.contenus.map(function (r) { return r.n; }), c1 = lu('ligne1'), c2 = lu('ligne2') || '';
    if (I.pur ? c1 !== I.S.n + ' est pur (une seule tache) et identique à ' + noms[0] + ' (même hauteur).' : c1 !== I.S.n + ' est un mélange : il contient ' + et(noms) + '.') ko(nom + 'conclusion : ' + c1);
    if (I.absents.length ? c2.indexOf('Il ne contient pas ' + et(I.absents.map(function (r) { return r.n; })) + '.') < 0 : /ne contient pas/.test(c2)) ko(nom + 'espèces absentes : ' + c2);
    if (!I.pur && I.inconnues > 0 ? c2.indexOf('Il contient aussi ' + I.inconnues + ' espèce') < 0 : /contient aussi/.test(c2)) ko(nom + 'espèces non identifiées : ' + c2);
    if (exp(H.panneau()).indexOf(c1) < 0) ko(nom + 'le panneau ne reprend pas la conclusion');
    variete[I.pur ? 'pur' : 'melange']++; if (I.absents.length) variete.absent++; if (!I.pur && I.inconnues > 0) variete.inconnue++;
    RFS[lab] = M;
    var liv = LIVRE[lab];
    if (liv && (M.depots.map(function (d) { return d.n; }).join() !== liv.depots || M.depots.map(function (d) { return d.rf.length; }).join() !== liv.taches || noms.join() !== liv.contenus || I.pur !== liv.pur)) ko(nom + 'résultat attendu : dépôts ' + liv.depots + ', taches ' + liv.taches + ', contient ' + liv.contenus);
  }
  rejeu(nom, 3); rejeu(nom, N);
});
['pur', 'melange', 'absent', 'inconnue', 'incolore', 'colore'].forEach(function (k) { if (!variete[k]) ko('volet 2 : aucun chromatogramme du cas « ' + k + ' »'); });

/* --- Volet 3 : le rapport frontal ------------------------------------------------------------------ */
volets[2].onclick();
var n3 = 0;
chroms.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[Rf ' + lab + '] ', N = H.steps.length;
  if (N !== 6) { ko(nom + '6 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var fH = vus('H'), fh = vus('h').sort(function (a, b) { return a.mvK - b.mvK; }), Ca = vus('calc').sort(function (a, b) { return a.mvK - b.mvK; }).map(function (o) { return exp(o.plaintext); }), Rr = lus('ref-rf');
    if ((vus('plaque').length === 1) !== (n >= 1) || (vus('tache').length > 0) !== (n >= 1) || (fH.length === 1) !== (n >= 2) || (fh.length > 0) !== (n >= 3) || (Ca.length > 0) !== (n >= 3) || (Rr.length > 0) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('cuve').length || vus('compte').length || vus('lien').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (n < 2) continue;
    var M = mesure(''), I = interprete(M), mH = /^H = ([\d,]+) cm/.exec(lu('dist-H') || '');
    if (RFS[lab] && M.depots.map(function (d) { return d.rf.map(function (r) { return r.toFixed(3); }).join('/'); }).join() !== RFS[lab].depots.map(function (d) { return d.rf.map(function (r) { return r.toFixed(3); }).join('/'); }).join()) ko(nom + 'la plaque n\'est pas celle du volet 2');
    if (!mH) { ko(nom + 'H illisible : ' + lu('dist-H')); continue; }
    var Hcm = val(mH[1]), a = fH[0], yy = [a.point1.Y(), a.point2.Y()].sort(function (x, y) { return x - y; });
    if (Math.abs(yy[0] - M.base) > 0.5 || Math.abs(yy[1] - M.front) > 0.5 || Math.abs(a.point1.X() - a.point2.X()) > 0.01) ko(nom + 'la flèche H doit aller de la ligne de dépôt au front');
    if (n < 3) continue;
    if (fh.length !== I.S.rf.length || Ca.length !== I.S.rf.length) { ko(nom + fh.length + ' flèches h et ' + Ca.length + ' calculs pour ' + I.S.rf.length + ' taches'); continue; }
    fh.forEach(function (f, k) {
      var y = [f.point1.Y(), f.point2.Y()].sort(function (x, z) { return x - z; });
      if (Math.abs(y[0] - M.base) > 0.5 || Math.abs(y[1] - I.S.y[k]) > 0.5 || Math.abs(f.point1.X() - I.S.x) > 50 || Math.abs(f.point1.X() - f.point2.X()) > 0.01) ko(nom + 'la flèche h n° ' + (k + 1) + ' doit aller de la ligne de dépôt au centre de la tache');
      if (coul(f, 'strokecolor') !== I.S.c[k]) ko(nom + 'la flèche h n° ' + (k + 1) + ' n\'a pas la couleur de sa tache');
      var m = /^● h = ([\d,]+) cm(?: ; R_f = ([\d,]+) ÷ ([\d,]+) = ([\d,]+))?$/.exec(Ca[k]);
      if (!m) { ko(nom + 'calcul illisible : ' + Ca[k]); return; }
      var h = val(m[1]);
      if (Math.abs(h / Hcm - (y[1] - y[0]) / M.H) > 0.012) ko(nom + 'h = ' + m[1] + ' cm n\'est pas à l\'échelle de la flèche dessinée');
      if ((m[2] !== undefined) !== (n >= 4)) ko(nom + 'étape ' + n + ' : le calcul de R_f arrive trop tôt ou trop tard');
      if (m[2] !== undefined && (m[2] !== m[1] || val(m[3]) !== Hcm || Math.abs(val(m[4]) - h / Hcm) > 0.006 || !(val(m[4]) > 0 && val(m[4]) <= 1) || !/^0,\d\d$/.test(m[4]))) ko(nom + 'calcul faux : ' + Ca[k]);
    });
    if (n < 4 && !/Lance l'animation/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau donne les rapports trop tôt');
    if (n < 5) continue;
    I.refs.forEach(function (r, k) {
      var m = new RegExp('^' + r.n + ' : R_f = ([\\d,]+) ÷ ([\\d,]+) = ([\\d,]+) → (identique à ●|aucune tache de ' + I.S.n + ')$').exec(Rr[k] || '');
      if (!m) { ko(nom + 'référence illisible : ' + Rr[k]); return; }
      if (Math.abs(val(m[3]) - r.rf[0]) > 0.012 || Math.abs(val(m[1]) / val(m[2]) - val(m[3])) > 0.006 || val(m[2]) !== Hcm) ko(nom + 'R_f de ' + r.n + ' : ' + Rr[k] + ' (mesuré ' + r.rf[0].toFixed(2) + ')');
      if ((m[4] === 'identique à ●') !== (I.contenus.indexOf(r) >= 0)) ko(nom + 'verdict pour ' + r.n + ' : ' + Rr[k]);
    });
    if (n === N) {
      if (!/R_f = h ÷ H/.test(lu('ligne1')) || !/sans unité/.test(lu('ligne1'))) ko(nom + 'bilan : ' + lu('ligne1'));
      var pn = exp(H.panneau()).split('Les rapports frontaux')[1] || '';
      I.S.rf.forEach(function (r) { if (pn.indexOf(r.toFixed(2).replace('.', ',')) < 0) ko(nom + 'le panneau ne donne pas R_f = ' + r.toFixed(2)); });
      n3++;
    }
  }
  rejeu(nom, 4); rejeu(nom, N);
});

/* --- Volet 1 : le principe ---------------------------------------------------------------------------- */
volets[0].onclick();
var n1 = 0;
chroms.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[principe ' + lab + '] ', N = H.steps.length;
  if (N !== 5) { ko(nom + '5 étapes attendues'); return; }
  var eb = role('eluant')[0].mvBox, cu = role('cuve')[0].mvBox, pl = role('a-plaque')[0].mvBox, niveau = Math.max(eb[1], eb[3]), base = role('a-base')[0].point1.Y();
  if (!(base > niveau + 10)) ko(nom + 'la ligne de dépôt doit être au-dessus du niveau de l\'éluant');
  if (!(Math.min(pl[1], pl[3]) < niveau && Math.min(pl[1], pl[3]) >= Math.min(cu[1], cu[3])) || !(Math.max(pl[1], pl[3]) < Math.max(cu[1], cu[3])) || !(Math.min(pl[0], pl[2]) > Math.min(cu[0], cu[2]) && Math.max(pl[0], pl[2]) < Math.max(cu[0], cu[2]))) ko(nom + 'la plaque doit tremper dans l\'éluant et tenir dans la cuve');
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    if (vus('cuve').length !== 1 || vus('eluant').length !== 1 || vus('a-plaque').length !== 1) ko(nom + 'étape ' + n + ' : la cuve doit rester dessinée');
    if ((vus('piece').length > 0) !== (n >= 1) || (vus('a-tache').length > 0) !== (n >= 2) || (vus('a-front').length > 0) !== (n >= 3) || (lu('a-front-nom') !== null) !== (n >= 3) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('plaque').length || vus('H').length || vus('compte').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (n === 1 && vus('piece').map(function (p) { return p.mvCle; }).sort().join() !== 'couvercle,cuve,eluant,ligne,plaque') ko(nom + 'pièces légendées : ' + vus('piece').map(function (p) { return p.mvCle; }).join(', '));
    if (n === 2) vus('a-tache').forEach(function (t) { if (Math.abs(t.Y() - base) > 0.5) ko(nom + 'un dépôt n\'est pas sur la ligne de dépôt'); });
  }
  var pieces = {}; H.jouer(1); vus('piece').forEach(function (p) { pieces[p.mvCle] = exp(p.plaintext); });
  if (!/phase fixe/.test(pieces.plaque) || !/phase mobile/.test(pieces.eluant)) ko(nom + 'phase fixe et phase mobile mal attribuées');
  // l'élution : le front monte sans jamais redescendre, les taches suivent au même rapport
  H.jouer(2);
  var avant = -1, ref = RFS[lab], hautPlaque = Math.max(pl[1], pl[3]);
  [0, 0.1, 0.3, 0.6, 1].forEach(function (p) {
    H.steps[2].step(p);
    var M = mesure('a-');
    if (M.front < avant - 1e-9) ko(nom + 'le front de l\'éluant redescend');
    if (p === 0 && Math.abs(M.front - niveau) > 2) ko(nom + 'le front doit partir du niveau de l\'éluant');
    if (!(M.front < hautPlaque - 5)) ko(nom + 'le front ne doit pas atteindre le haut de la plaque');
    avant = M.front;
    M.depots.forEach(function (d, i) { d.y.forEach(function (y, k) {
      if (y < M.base - 0.5 || (M.front > M.base && y > M.front + 0.5)) ko(nom + 'une tache sort de la zone entre la ligne de dépôt et le front');
      if (M.front <= M.base && Math.abs(y - M.base) > 0.5) ko(nom + 'une tache bouge avant que l\'éluant ne l\'atteigne');
      if (p === 1 && ref && Math.abs(d.rf[k] - ref.depots[i].rf[k]) > 0.012) ko(nom + 'la plaque de la cuve et celle des volets 2 et 3 ne donnent pas le même rapport frontal');
    }); });
    if (p === 1 && !(M.H > 150)) ko(nom + 'le front ne monte pas assez');
    if (p === 1 && ref && M.depots.length !== ref.depots.length) ko(nom + 'la cuve n\'a pas les mêmes dépôts que la plaque');
  });
  n1++;
  rejeu(nom, 3); rejeu(nom, N);
});

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('La chromatographie sur couche mince : ' + Object.keys(RFS).length + ' chromatogrammes mesurés et interprétés, ' + n3 + ' séries de rapports frontaux recalculées, ' + n1 + ' élutions suivies, rejeu vérifié.');
