/*
 * La leçon « Corps purs, mélanges et composition » (2nde, physique-chimie),
 * montée avec le VRAI JSXGraph (renderer « no »).
 *
 * Tout ce que la figure montre est relu et REFAIT à côté.
 *   Volet 1 — pour chaque échantillon : rien dans la loupe au départ ; trente
 *   entités, toutes dans le cercle, sans chevauchement, grises tant qu'on ne
 *   les a pas comptées ; puis une couleur par espèce, et les effectifs
 *   RECOMPTÉS boule par boule sont ceux de la légende ; le verdict (corps pur
 *   si une seule couleur, mélange sinon) et le nombre d'espèces annoncé
 *   découlent de ce comptage ; un mélange est dit hétérogène si et seulement
 *   si ses espèces occupent deux couches séparées, et le récipient montre
 *   alors deux couleurs ; un gaz est dans un flacon fermé.
 *   Volets 2 et 3 — pour chaque situation : la grille reste grise tant que la
 *   composition n'est pas connue ; ensuite ses cases, RECOMPTÉES par couleur,
 *   donnent les pourcentages de la légende, qui font 100 ; la définition
 *   affichée est celle du volet (volumes ou masses) ; les trois lignes du
 *   calcul sont relues : conversion % ↔ décimal, relation adaptée à ce qu'on
 *   cherche, opération refaite avec les données de l'énoncé, bonne unité (un
 *   pourcentage n'en a pas) ; le résultat est cohérent avec la grille ; le
 *   bilan chiffré est refait.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/composition-melange.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function strip(h) { return String(h).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nb(s) { return parseFloat(String(s).replace(/\s/g, '').replace(/−/g, '-').replace(',', '.')); }
function proche(u, v) { return Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(v)); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function lit(o) { return o && vu(o) ? strip(o.plaintext) : null; }
function lu(r) { return lit(role(r)[0]); }
function couleur(o) { return String(o.visProp.fillcolor).toLowerCase(); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o) + (o.mvRole === 'case' || o.mvRole === 'entite' ? couleur(o) : ''); }).join(','),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function compter(objs) { var c = {}; objs.forEach(function (o) { c[couleur(o)] = (c[couleur(o)] || 0) + 1; }); return c; }

var volets = H.parClasse('cpm-volet'), echs = H.parClasse('cpm-echantillon'), volumes = H.parClasse('cpm-volume'), masses = H.parClasse('cpm-masse');
if (volets.length !== 3 || echs.length !== 5 || volumes.length !== 4 || masses.length !== 4) ko('3 volets, 5 échantillons, 4 calculs en volume et 4 en masse attendus');
var n1 = 0, n2 = 0, vus1 = { pur: 0, homogene: 0, heterogene: 0, gaz: 0 }, cherches = {};

/* --- Volet 1 : corps pur ou mélange ---------------------------------------------- */
volets[0].onclick();
echs.forEach(function (bt) {
  bt.onclick(); n1++;
  var nom = ' [' + bt.textContent + '] ';
  if (!H.steps || H.steps.length !== 4) return ko(nom + '4 étapes attendues');
  H.remiseAZero(); board.update();
  if (role('entite').some(vu) || role('espece').some(vu) || lu('ligne1') || lu('ligne2')) ko(nom + 'au départ : ni loupe, ni verdict');
  var gaz = role('couvercle').some(vu), deuxFonds = couleur(role('fond-bas')[0]) !== couleur(role('fond-haut')[0]);
  H.jouer(1);
  var E = role('entite').filter(vu);
  if (E.length !== 30) return ko(nom + 'trente entités attendues dans la loupe');
  if (Object.keys(compter(E)).length !== 1 || role('espece').some(vu)) ko(nom + 'tant qu\'on n\'a pas compté, toutes les entités ont la même couleur');
  var cx = 0, cy = 0, i, j, dmin = 1e9, rmax = 0;
  E.forEach(function (p) { cx += p.X() / 30; cy += p.Y() / 30; });
  for (i = 0; i < 30; i++) { rmax = Math.max(rmax, Math.sqrt(Math.pow(E[i].X() - cx, 2) + Math.pow(E[i].Y() - cy, 2))); for (j = 0; j < i; j++) dmin = Math.min(dmin, Math.sqrt(Math.pow(E[i].X() - E[j].X(), 2) + Math.pow(E[i].Y() - E[j].Y(), 2))); }
  if (dmin < 17 || rmax > 96) ko(nom + 'les entités doivent tenir dans la loupe sans se chevaucher (écart ' + dmin.toFixed(1) + ', rayon ' + rmax.toFixed(1) + ')');
  H.jouer(2);
  var comptes = compter(E), lignes = role('espece').filter(vu), annonce = {};
  lignes.forEach(function (t) {
    var m = /^● (.+) (\S+) × (\d+)$/.exec(lit(t));
    if (!m) return ko(nom + 'ligne d\'espèce illisible : ' + lit(t));
    annonce[String(t.visProp.color).toLowerCase()] = +m[3];
  });
  if (JSON.stringify(Object.keys(comptes).sort().map(function (c) { return c + comptes[c]; })) !== JSON.stringify(Object.keys(annonce).sort().map(function (c) { return c + annonce[c]; }))) ko(nom + 'les effectifs recomptés ne sont pas ceux de la légende : ' + JSON.stringify(comptes) + ' / ' + JSON.stringify(annonce));
  var nEsp = Object.keys(comptes).length;
  // deux couches : une droite horizontale sépare les deux espèces
  var couches = false;
  if (nEsp === 2) {
    var cols = Object.keys(comptes), ya = E.filter(function (p) { return couleur(p) === cols[0]; }).map(function (p) { return p.Y(); }), yb = E.filter(function (p) { return couleur(p) === cols[1]; }).map(function (p) { return p.Y(); });
    couches = Math.min.apply(null, ya) > Math.max.apply(null, yb) || Math.min.apply(null, yb) > Math.max.apply(null, ya);
  }
  if (role('interface').some(vu) !== couches) ko(nom + 'la frontière entre deux phases ne se trace que s\'il y a deux couches');
  if (lu('ligne1')) ko(nom + 'le verdict arrive trop tôt');
  H.jouer(3);
  var V = lu('ligne1') || '';
  if (nEsp === 1 ? !/^Une seule espèce chimique : c'est un CORPS PUR\.$/.test(V) : V !== nEsp + ' espèces chimiques : c\'est un MÉLANGE.') ko(nom + nEsp + ' espèce(s) recomptée(s), verdict : ' + V);
  if (lu('ligne2')) ko(nom + 'la précision arrive trop tôt');
  H.jouer(4);
  var B = lu('ligne2') || '';
  if (nEsp === 1) { if (!/^Sa formule : \S+\.$/.test(B) || /MÉLANGE|HOMOGÈNE|HÉTÉROGÈNE/.test(B)) ko(nom + 'un corps pur : sa formule — ' + B); vus1.pur++; }
  else if (couches) { if (!/HÉTÉROGÈNE/.test(B) || /HOMOGÈNE/.test(B) || !deuxFonds) ko(nom + 'deux couches : mélange hétérogène, deux couleurs dans le récipient — ' + B); vus1.heterogene++; }
  else { if (!/HOMOGÈNE/.test(B) || /HÉTÉROGÈNE/.test(B) || deuxFonds) ko(nom + 'entités mêlées : mélange homogène, une seule couleur dans le récipient — ' + B); vus1.homogene++; }
  if (gaz) vus1.gaz++;
  if (gaz !== /flacon/.test(lu('titre'))) ko(nom + 'un gaz se garde dans un flacon fermé');
  var P = strip(H.panneau());
  if (P.indexOf(V) < 0 || P.indexOf(B) < 0) ko(nom + 'le panneau doit reprendre le verdict');
  rejeu(nom, 4);
});
if (vus1.pur !== 2 || vus1.homogene !== 2 || vus1.heterogene !== 1 || vus1.gaz !== 2) ko('volet 1 : deux corps purs, deux mélanges homogènes, un hétérogène, deux gaz — ' + JSON.stringify(vus1));

/* --- Volets 2 et 3 : les pourcentages ---------------------------------------------- */
function calculs(iVolet, boutons, g, P, mot) {
  volets[iVolet].onclick();
  boutons.forEach(function (bt) {
    bt.onclick(); n2++;
    var nom = ' [' + mot + ', ' + bt.textContent + '] ';
    if (!H.steps || H.steps.length !== 6) return ko(nom + '6 étapes attendues');
    H.remiseAZero(); board.update();
    var cases = role('case');
    if (cases.length !== 100 || cases.some(function (c) { return !vu(c); }) || Object.keys(compter(cases)).length !== 1 || role('compo').some(vu) || lu('donnees') || lu('ligne-a')) ko(nom + 'au départ : cent cases grises, pas de données');
    var gris = couleur(cases[0]);
    if (lu('definition') !== P + '(X) = ' + g + '(X) ÷ ' + g + '(mélange)') ko(nom + 'définition affichée : ' + lu('definition'));
    if ((lu('legende') || '').indexOf(mot) < 0) ko(nom + 'la légende doit dire qu\'on raisonne en ' + mot);
    H.jouer(2);
    var D = lu('donnees') || '', dA = lu('ligne-a'), connueTot = Object.keys(compter(cases)).length > 1;
    if (dA) ko(nom + 'les lignes du calcul arrivent trop tôt');
    H.jouer(3); var A = lu('ligne-a') || ''; if (lu('ligne-b')) ko(nom + 'ligne B trop tôt');
    H.jouer(4); var Bl = lu('ligne-b') || ''; if (lu('resultat')) ko(nom + 'résultat trop tôt');
    var avant = Object.keys(compter(cases)).length > 1;
    H.jouer(5); var R = lu('resultat') || '';
    // la grille, recomptée
    var cc = compter(cases), compo = role('compo').filter(vu).map(lit), pcts = [], somme = 0;
    compo.forEach(function (l) { var m = /^■ (.+) : (\d+) %$/.exec(l); if (!m) return ko(nom + 'légende de la grille illisible : ' + l); pcts.push(+m[2]); somme += +m[2]; });
    if (somme !== 100 || cc[gris]) ko(nom + 'les pourcentages de la légende doivent faire 100 et colorer toute la grille');
    if (Object.keys(cc).map(function (k) { return cc[k]; }).sort(function (u, v) { return u - v; }).join() !== pcts.slice().sort(function (u, v) { return u - v; }).join()) ko(nom + 'les cases recomptées ne donnent pas les pourcentages de la légende : ' + JSON.stringify(cc));
    // les trois lignes, selon ce qu'on cherche
    var re = { conv: /^(\d+) % = (\d+) ÷ 100 = ([\d,]+)$/, pct: /^([\d,]+) = (\d+) ÷ 100 = (\d+) %$/ };
    var rel = new RegExp('^(' + P + '|' + g + ')\\(([^)]+)\\) = (' + P + '|' + g + ')\\(([^)]+)\\) (×|÷) (' + P + '|' + g + ')\\(([^)]+)\\)$');
    var op = new RegExp('^(' + P + '|' + g + ')\\(([^)]+)\\) = ([\\d,]+) (×|÷) ([\\d,]+) = ([\\d,]+)(?: (L|mL|g))?$');
    var dP = new RegExp(P + '\\(([^)]+)\\) = (\\d+) %', 'g'), dG = new RegExp(g + '\\(([^)]+)\\) = ([\\d,]+) (L|mL|g)', 'g'), x, dPs = [], dGs = [];
    while ((x = dP.exec(D))) dPs.push({ n: x[1], v: +x[2] });
    while ((x = dG.exec(D))) dGs.push({ n: x[1], v: nb(x[2]), t: x[2], u: x[3] });
    // rel : 1 type, 2 nom = 3 type, 4 nom, 5 opération, 6 type, 7 nom ; op : 1 type, 2 nom = 3 a, 4 opération, 5 b = 6 résultat, 7 unité
    var cherche, o, f;
    if (dGs.length === 2 && !dPs.length) {                                  // on cherche le pourcentage
      cherche = 'P'; f = rel.exec(A); o = op.exec(Bl); var c2 = re.pct.exec(R);
      if (avant) ko(nom + 'la grille ne doit se colorer qu\'une fois le pourcentage trouvé');
      if (!f || f[1] !== P || f[5] !== '÷' || f[3] !== g || f[6] !== g) ko(nom + 'la relation doit être la définition du pourcentage : ' + A);
      if (!o || o[1] !== P || o[4] !== '÷' || o[7] || !proche(nb(o[3]) / nb(o[5]), nb(o[6]))) ko(nom + 'quotient faux, ou avec une unité : ' + Bl);
      if (o && (o[3] !== dGs[0].t || o[5] !== dGs[1].t || dGs[0].u !== dGs[1].u || !(dGs[0].v < dGs[1].v))) ko(nom + 'on divise la partie par le tout, dans la même unité : ' + Bl);
      if (!c2 || !o || c2[1] !== o[6] || +c2[2] !== +c2[3] || !proche(+c2[2] / 100, nb(c2[1]))) ko(nom + 'conversion en pourcentage fausse : ' + R);
      if (c2 && pcts.indexOf(+c2[3]) < 0) ko(nom + 'le pourcentage trouvé doit être celui de la grille');
    } else {
      if (!connueTot) ko(nom + 'la composition connue doit colorer la grille dès le début');
      var pc, conv;
      if (dPs.length === 2) {                                               // le dernier constituant
        cherche = 'reste';
        var s = /^(\S+) = 100 % − (\d+) % − (\d+) % = (\d+) % = ([\d,]+)$/.exec(A);
        if (!s || +s[2] !== dPs[0].v || +s[3] !== dPs[1].v || 100 - s[2] - s[3] !== +s[4] || !proche(+s[4] / 100, nb(s[5]))) ko(nom + 'le pourcentage manquant : ' + A);
        pc = s ? +s[4] : NaN; conv = s ? s[5] : '';
      } else {
        var c1 = re.conv.exec(A);
        if (!c1 || dPs.length !== 1 || +c1[1] !== dPs[0].v || c1[1] !== c1[2] || !proche(+c1[1] / 100, nb(c1[3]))) ko(nom + 'conversion du pourcentage en décimal : ' + A);
        pc = c1 ? +c1[1] : NaN; conv = c1 ? c1[3] : '';
      }
      if (pcts.indexOf(pc) < 0) ko(nom + 'le pourcentage utilisé (' + pc + ' %) doit figurer dans la grille');
      f = rel.exec(Bl); o = op.exec(R);
      if (!f || !o || dGs.length !== 1) return ko(nom + 'relation ou calcul illisible : ' + Bl + ' / ' + R);
      var partConnue = dPs.length === 1 && dGs[0].n === dPs[0].n;            // la donnée porte sur le constituant : on cherche le mélange
      if (partConnue) {
        cherche = 'tout';
        if (f[1] !== g || f[5] !== '÷' || f[3] !== g || f[6] !== P || o[4] !== '÷' || o[3] !== dGs[0].t || o[5] !== conv) ko(nom + 'mélange = constituant ÷ pourcentage : ' + Bl + ' / ' + R);
        if (!proche(nb(o[3]) / nb(o[5]), nb(o[6])) || !(nb(o[6]) > dGs[0].v)) ko(nom + 'calcul faux, ou mélange plus petit que son constituant : ' + R);
      } else {
        cherche = cherche || 'part';
        if (f[1] !== g || f[5] !== '×' || f[3] !== P || f[6] !== g || o[4] !== '×' || o[3] !== conv || o[5] !== dGs[0].t) ko(nom + 'constituant = pourcentage × mélange : ' + Bl + ' / ' + R);
        if (!proche(nb(o[3]) * nb(o[5]), nb(o[6])) || !(nb(o[6]) < dGs[0].v)) ko(nom + 'calcul faux, ou constituant plus grand que le mélange : ' + R);
      }
      if (o[7] !== dGs[0].u || o[1] !== g || o[2] !== f[2]) ko(nom + 'le résultat doit porter l\'unité de la donnée et le nom de ce qu\'on cherche : ' + R);
    }
    cherches[mot + '-' + cherche] = 1;
    if (lu('ligne1')) ko(nom + 'le bilan arrive trop tôt');
    H.jouer(6);
    var bilan = lu('ligne1') || '', pan = strip(H.panneau());
    if (!bilan || pan.indexOf(bilan) < 0 || pan.indexOf(cherche === 'P' ? Bl : R) < 0) ko(nom + 'le panneau doit reprendre le résultat et le bilan');
    var eg = /([\d,]+) (×|−|\+) ([\d,]+)(?: %)? = ([\d,]+)/g, y;
    while ((y = eg.exec(bilan))) { var a = nb(y[1]), c = nb(y[3]), r = y[2] === '×' ? a * c : y[2] === '−' ? a - c : a + c; if (!proche(r, nb(y[4]))) ko(nom + 'le bilan contient un calcul faux : ' + y[0]); }
    rejeu(nom, 6);
  });
}
calculs(1, volumes, 'V', 'Pv', 'volume');
calculs(2, masses, 'm', 'Pm', 'masse');
['volume-part', 'volume-P', 'volume-tout', 'volume-reste', 'masse-part', 'masse-P', 'masse-tout'].forEach(function (k) { if (!cherches[k]) ko('situation manquante : ' + k); });
H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Corps purs et mélanges : ' + n1 + ' échantillons (entités recomptées, verdict, phases), ' + n2 + ' calculs de composition (grille recomptée, conversions, relation et opération refaites), rejeu vérifié.');
