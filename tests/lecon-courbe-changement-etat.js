/*
 * La leçon « La courbe de température de l'eau : chauffer, refroidir » (5ème,
 * physique-chimie), montée avec le VRAI JSXGraph (renderer « no »).
 *
 * Le graphique est relu comme le ferait un élève : l'échelle vient des
 * graduations écrites sur les axes, et chaque croix est ramenée à un couple
 * (temps ; température). Le contrôle a ses propres relevés — treize mesures
 * par graphique — et vérifie que :
 *   – les croix apparaissent dans l'ordre, une toutes les 2 min, et valent
 *     les relevés ; le tableau du panneau dit les mêmes nombres ;
 *   – la courbe tracée passe par toutes les croix ;
 *   – les paliers trouvés SUR LES CROIX (trois mesures égales de suite) sont
 *     à 0 °C et 100 °C, annotés comme tels, et nommés fusion / ébullition
 *     quand on chauffe, liquéfaction / solidification quand on refroidit ;
 *   – la courbe monte quand on chauffe, descend quand on refroidit ;
 *   – le chronomètre, le thermomètre et le point violet disent la même chose,
 *     pendant la construction comme à la lecture au curseur ;
 *   – le tube contient un état hors des paliers, deux pendant un palier.
 * Puis le rejeu à l'identique et la remise à zéro.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var H = monter('lessons/pc/5eme/courbe-changement-etat.js');
var L = H.lecon, board = H.board;
var err = [];
function ko(m) { if (err.length < 25 && err.indexOf(m) < 0) err.push(m); }

if (L.matiere !== 'pc' || L.category !== 'chimie' || L.level !== '5eme') ko('la leçon doit être en physique-chimie (pc), domaine chimie, niveau 5ème');
if (L.subcategory !== 'États de la matière') ko('la leçon se range avec « Les trois états de l\'eau »');
if (!L.exercices || L.exercices.indexOf('pc-etats-eau') < 0) ko('la leçon doit mener aux exercices pc-etats-eau');
if (avertissements.length) ko('le moteur se plaint de la déclaration : ' + avertissements[0]);
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
if (!L.fiche || L.fiche.figures.length !== 2) ko('la fiche bristol doit avoir deux figures : on chauffe, on refroidit');

/* La notice « comment lire ce graphique » : toujours là, et elle dit les trois sens de lecture. */
var notice = H.parClasse('courbe-notice')[0], texteNotice = notice ? notice.innerHTML.replace(/<[^>]+>/g, '') : '';
if (!notice) ko('la notice « Comment lire ce graphique ? » manque');
[/abscisses.*droite.*temps avance/, /ordonnées.*haut.*température augmente/, /bas.*température diminue/, /évolution de la température en fonction du temps/].forEach(function (re) {
  if (!re.test(texteNotice)) ko('la notice doit dire : ' + re.source);
});

/* Les relevés du contrôle : la température toutes les 2 minutes. */
var RELEVES = {
  'On chauffe': { T: [-20, 0, 0, 0, 20, 40, 60, 80, 100, 100, 100, 100, 120], sens: 1, paliers: { 0: 'fusion', 100: 'ébullition' },
                  etapes: [1, 2, 4, 9, 12, 13], zones: ['glace', 'fusion', 'eau liquide', 'ébullition', 'vapeur'] },
  'On refroidit': { T: [120, 100, 100, 100, 100, 80, 60, 40, 20, 0, 0, 0, -20], sens: -1, paliers: { 100: 'liquéfaction', 0: 'solidification' },
                    etapes: [1, 2, 5, 10, 12, 13], zones: ['vapeur', 'liquéfaction', 'eau liquide', 'solidification', 'glace'] }
};
function interpole(T, t) { var i = Math.min(T.length - 2, Math.floor(t / 2)); return T[i] + (T[i + 1] - T[i]) * (t - 2 * i) / 2; }

if (H.chips().length !== 2) ko('deux graphiques attendus, ' + H.chips().length + ' pastilles');
Object.keys(RELEVES).forEach(function (n) { if (!H.chip(n) && !H.chips().some(function (c) { return c.textContent.indexOf(n) >= 0; })) ko('pas de pastille « ' + n + ' »'); });
function pastille(n) { return H.chips().filter(function (c) { return c.textContent.indexOf(n) >= 0; })[0]; }
['construire', 'temps', 'reset'].forEach(function (id) { if (!H.controle(id)) ko('il manque le contrôle « ' + id + ' »'); });

/* ------------------------------------------------------------------ */
/* Lecture de la figure                                                */
/* ------------------------------------------------------------------ */
function visible(o) { var v = o.visProp.visible; if (typeof v === 'function') v = v(); return !!v; }
function parRole(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }).sort(function (a, c) { return a.mvIndex - c.mvIndex; }); }
function un(r) { return parRole(r)[0]; }
// l'échelle, d'après les graduations écrites : deux graduations suffisent à fixer une droite
function echelle(r, horizontal) {
  var g = parRole(r).map(function (o) { return { v: lireNombre(o.plaintext), p: horizontal ? o.X() : o.Y() }; });
  var a = g[0], c = g[g.length - 1], pente = (c.v - a.v) / (c.p - a.p);
  g.forEach(function (x) { if (Math.abs(a.v + (x.p - a.p) * pente - x.v) > 1e-6) ko('les graduations « ' + r + ' » ne sont pas régulières'); });
  return function (p) { return a.v + (p - a.p) * pente; };
}
var enT = echelle('grad-t', true), enC = echelle('grad-T', false);
function croix() { return parRole('mesure').filter(visible).map(function (o) { return { t: enT(o.X()), T: enC(o.Y()), i: o.mvIndex }; }); }
function lu(r, re) { var o = un(r), m = re.exec(String(o.plaintext)); return m ? lireNombre(m[1]) : NaN; }
function chrono() { return lu('chrono', /t = ([\d,−-]+) min/); }
function thermo() { return lu('thermo', /T = ([\d,−-]+) °C/); }
function point() { var o = un('maintenant'); return visible(o) ? { t: enT(o.X()), T: enC(o.Y()) } : null; }
function trace() {
  var c = un('courbe');
  if (!visible(c) || isNaN(c.dataX[0])) return null;
  return c.dataX.map(function (x, i) { return { t: enT(x), T: enC(c.dataY[i]) }; });
}
function surLaCourbe(pts, m) {
  for (var i = 1; i < pts.length; i++) {
    var a = pts[i - 1], c = pts[i];
    if (m.t < a.t - 1e-6 || m.t > c.t + 1e-6) continue;
    var T = c.t === a.t ? a.T : a.T + (c.T - a.T) * (m.t - a.t) / (c.t - a.t);
    if (Math.abs(T - m.T) < 1e-6) return true;
  }
  return false;
}
function hauteur(r) { var o = un(r); if (!visible(o) || isNaN(o.dataX[0])) return 0; return Math.max.apply(null, o.dataY) - Math.min.apply(null, o.dataY); }
function etatsDansLeTube() {
  var e = [];
  if (hauteur('couche-solide') > 1e-6) e.push('solide');
  if (hauteur('couche-liquide') > 1e-6) e.push('liquide');
  return e;
}
function casesRemplies() { return H.panneau().split('class="mesure"').length - 1; }
function instantane() {
  return [JSON.stringify(croix()), JSON.stringify(trace()), JSON.stringify(point()), chrono(), thermo(), hauteur('couche-solide'), hauteur('couche-liquide'),
          parRole('nom-zone').filter(visible).map(function (o) { return o.plaintext; }).join('|'), H.panneau()].join(' § ');
}
var joues = 0;
function jouer(n) { H.jouer(n); joues += n; H.sain('étape ' + n, ko); }
function proche(a, c) { return Math.abs(a - c) < 1e-6; }

/* ------------------------------------------------------------------ */
/* Les deux graphiques                                                 */
/* ------------------------------------------------------------------ */
Object.keys(RELEVES).forEach(function (nom) {
  var R = RELEVES[nom], N = R.T.length;
  pastille(nom).onclick();
  if (!H.steps || H.steps.length !== 8) { ko(nom + ' : 8 étapes attendues (première croix, cinq morceaux, relier, nommer), ' + (H.steps ? H.steps.length : 'aucune')); return; }
  board.update();
  if (croix().length || trace() || casesRemplies()) ko(nom + ' : au départ, ni croix, ni courbe, ni mesure dans le tableau');
  if (chrono() !== 0 || !proche(thermo(), R.T[0])) ko(nom + ' : au départ, t = 0 min et T = ' + R.T[0] + ' °C attendus, lu t = ' + chrono() + ', T = ' + thermo());

  // --- la construction : les croix arrivent dans l'ordre, et valent les relevés ---
  R.etapes.forEach(function (attendu, e) {
    jouer(e + 1);
    var c = croix();
    if (c.length !== attendu) ko(nom + ', étape ' + (e + 1) + ' : ' + attendu + ' croix attendues, ' + c.length + ' posées');
    c.forEach(function (m, i) {
      if (!proche(m.t, 2 * i)) ko(nom + ' : la croix n° ' + (i + 1) + ' est à t = ' + m.t.toFixed(2) + ' min, pas à ' + 2 * i);
      if (!proche(m.T, R.T[i])) ko(nom + ' : à t = ' + 2 * i + ' min, la croix est à ' + m.T.toFixed(1) + ' °C, le relevé dit ' + R.T[i]);
    });
    if (casesRemplies() !== attendu) ko(nom + ', étape ' + (e + 1) + ' : le tableau a ' + casesRemplies() + ' mesures pour ' + attendu + ' croix');
    if (trace()) ko(nom + ', étape ' + (e + 1) + ' : la courbe ne se trace qu\'une fois toutes les croix posées');
    // les instruments, le point violet et la dernière croix disent la même chose
    var p = point(), d = c[c.length - 1];
    if (!p) ko(nom + ', étape ' + (e + 1) + ' : le point « maintenant » manque');
    else {
      if (!proche(p.t, chrono()) || !proche(p.T, thermo())) ko(nom + ', étape ' + (e + 1) + ' : le point est en (' + p.t + ' ; ' + p.T + '), les instruments disent (' + chrono() + ' ; ' + thermo() + ')');
      if (d && (!proche(p.t, d.t) || !proche(p.T, d.T))) ko(nom + ', étape ' + (e + 1) + ' : en fin d\'étape, le point doit être sur la dernière croix');
    }
  });
  // au milieu d'un morceau qui monte ou descend : entre deux relevés
  H.jouer(3); H.steps[3].step(0.5); board.update(); H.sain(nom + ' mi-morceau', ko);
  var pm = point();
  if (!proche(pm.T, interpole(R.T, pm.t)) || !proche(thermo(), pm.T)) ko(nom + ' : au milieu de l\'étape 4, à t = ' + pm.t + ' min, T devrait valoir ' + interpole(R.T, pm.t));
  // les textes des étapes : palier ou pas, d'après les relevés
  for (var e = 1; e <= 5; e++) {
    H.jouer(e + 1);
    var a = R.etapes[e - 1] - 1, c2 = R.etapes[e] - 1, plat = R.T[a] === R.T[c2], pan = H.panneau();
    if (plat !== /C'est un <b>palier<\/b>/.test(pan)) ko(nom + ', étape ' + (e + 1) + ' : de ' + 2 * a + ' à ' + 2 * c2 + ' min la température ' + (plat ? 'ne change pas : le panneau doit dire « palier »' : 'change : pas de palier'));
    if (plat && pan.indexOf(R.paliers[R.T[a]]) < 0) ko(nom + ' : le palier à ' + R.T[a] + ' °C doit être nommé « ' + R.paliers[R.T[a]] + ' »');
    if (!plat && pan.indexOf('la courbe <b>' + (R.sens > 0 ? 'monte' : 'descend') + '</b>') < 0) ko(nom + ', étape ' + (e + 1) + ' : le panneau doit dire que la courbe ' + (R.sens > 0 ? 'monte' : 'descend'));
    var tube = etatsDansLeTube();
    if (plat && e === 3 && tube.length < 1) ko(nom + ' : en fin de palier, le tube ne peut pas être vide de liquide et de solide à la fois');
  }
  // au milieu de chaque palier, deux états dans le tube (dont le liquide) ; hors palier, un seul
  [[2, 2], [4, 2]].forEach(function (x) {
    H.jouer(x[0]); H.steps[x[0]].step(0.5); board.update();
    var tube = etatsDansLeTube(), pt = point(), autre = Math.abs(pt.T) < 1 ? 'solide' : 'gaz';
    if (tube.indexOf('liquide') < 0) ko(nom + ' : au milieu du palier à ' + pt.T + ' °C, il doit y avoir du liquide dans le tube');
    if ((autre === 'solide') !== (tube.indexOf('solide') >= 0)) ko(nom + ' : au milieu du palier à ' + pt.T + ' °C, ' + (autre === 'solide' ? 'il doit rester de la glace' : 'il ne doit pas y avoir de glace'));
  });

  // --- on relie ---
  jouer(7);
  var tr = trace(), cr = croix();
  if (!tr) { ko(nom + ' : la courbe doit être tracée à l\'étape 7'); return; }
  if (cr.length !== N) ko(nom + ' : ' + N + ' croix attendues une fois le relevé fini, ' + cr.length);
  cr.forEach(function (m) { if (!surLaCourbe(tr, m)) ko(nom + ' : la courbe ne passe pas par la croix (' + m.t + ' min ; ' + m.T + ' °C)'); });
  for (var i = 1; i < tr.length; i++) {
    if (tr[i].t <= tr[i - 1].t) ko(nom + ' : la courbe doit avancer dans le temps');
    if ((tr[i].T - tr[i - 1].T) * R.sens < -1e-6) ko(nom + ' : la courbe doit ' + (R.sens > 0 ? 'monter' : 'descendre') + ' (ou rester plate), jamais l\'inverse');
  }
  // à mi-tracé, la courbe s'arrête à mi-chemin
  H.jouer(6); H.steps[6].step(0.5); board.update();
  var demi = trace();
  if (!demi || !proche(demi[demi.length - 1].t, 12)) ko(nom + ' : à mi-tracé, la courbe doit s\'arrêter à 12 min');

  // --- on nomme : les paliers trouvés sur les croix ---
  jouer(8);
  var paliers = [], debutPalier = 0;
  for (i = 1; i <= N; i++) {
    if (i < N && R.T[i] === R.T[debutPalier]) continue;
    if (i - debutPalier >= 3) paliers.push({ T: R.T[debutPalier], de: 2 * debutPalier, a: 2 * (i - 1) });
    debutPalier = i;
  }
  if (paliers.length !== 2) ko(nom + ' : le relevé du contrôle doit avoir deux paliers');
  var notes = parRole('annotation').filter(visible).map(function (o) { return { t: enT(o.X()), s: String(o.plaintext) }; });
  if (notes.length !== 2) ko(nom + ' : deux annotations de palier attendues, ' + notes.length);
  paliers.forEach(function (p) {
    var n = notes.filter(function (x) { return x.t > p.de && x.t < p.a; })[0];
    if (!n) ko(nom + ' : pas d\'annotation au-dessus du palier de ' + p.de + ' à ' + p.a + ' min');
    else if (lireNombre(/palier à ([\d−-]+) °C/.exec(n.s)[1]) !== p.T) ko(nom + ' : le palier de ' + p.de + ' à ' + p.a + ' min est à ' + p.T + ' °C, annoté « ' + n.s + ' »');
    var bilan = H.panneau();
    if (bilan.indexOf('De ' + p.de + ' à ' + p.a + ' min : <b>palier à ' + String(p.T) + ' °C</b>') < 0) ko(nom + ' : le bilan doit situer le palier à ' + p.T + ' °C de ' + p.de + ' à ' + p.a + ' min');
    if (bilan.indexOf(p.a + ' − ' + p.de + ' = <b>' + (p.a - p.de) + ' min</b>') < 0) ko(nom + ' : le bilan doit calculer la durée du palier à ' + p.T + ' °C : ' + (p.a - p.de) + ' min');
    if (bilan.indexOf(R.paliers[p.T]) < 0) ko(nom + ' : le bilan doit nommer « ' + R.paliers[p.T] + ' »');
  });
  var zs = parRole('nom-zone').filter(visible).map(function (o) { return String(o.plaintext); });
  if (zs.join('|') !== R.zones.join('|')) ko(nom + ' : zones attendues « ' + R.zones.join(', ') + ' », lues « ' + zs.join(', ') + ' »');

  // --- la lecture au curseur ---
  var curseur = H.controle('temps');
  for (var t = 0; t <= 24; t += 0.5) {
    curseur.onInput(t); board.update(); H.sain(nom + ' lecture ' + t, ko);
    var p = point(), att = interpole(R.T, t);
    if (!p || !proche(p.t, t) || !proche(p.T, att)) { ko(nom + ' : au curseur t = ' + t + ', le point devrait être à ' + att + ' °C'); continue; }
    if (chrono() !== t || !proche(thermo(), Math.round(att * 10) / 10)) ko(nom + ' : au curseur t = ' + t + ', les instruments disent (' + chrono() + ' ; ' + thermo() + ')');
    if (!surLaCourbe(trace(), p)) ko(nom + ' : au curseur t = ' + t + ', le point n\'est pas sur la courbe');
    var surPalier = paliers.filter(function (x) { return t > x.de && t < x.a; })[0], lecture = H.panneau();
    if (!!surPalier !== /On est sur un <b>palier<\/b>/.test(lecture)) { if (!paliers.some(function (x) { return t === x.de || t === x.a; })) ko(nom + ' : à t = ' + t + ' min, le panneau se trompe sur le palier'); }
    if (surPalier && lecture.indexOf(R.paliers[surPalier.T]) < 0) ko(nom + ' : à t = ' + t + ' min, le panneau doit nommer « ' + R.paliers[surPalier.T] + ' »');
    if (surPalier && lecture.indexOf('<b>' + (surPalier.a - surPalier.de) + ' min</b>') < 0) ko(nom + ' : à t = ' + t + ' min, le panneau doit donner la durée du palier');
    if (casesRemplies() !== N) ko(nom + ' : à la lecture, le tableau est complet');
  }
  curseur.onInput(99); board.update();
  if (chrono() !== 24) ko(nom + ' : le curseur ne doit pas sortir du graphique');
  if (H.steps) ko(nom + ' : bouger le curseur arrête la construction');
  H.controle('construire').onClick();
  if (!H.steps || H.steps.length !== 8) ko(nom + ' : « Construire » doit recharger les 8 étapes');
});

/* ------------------------------------------------------------------ */
/* Rejeu, remise à zéro                                                */
/* ------------------------------------------------------------------ */
pastille('On refroidit').onclick(); H.jouer(5);
var a = instantane();
pastille('On chauffe').onclick(); H.jouer(8);
pastille('On refroidit').onclick(); H.jouer(5);
if (a !== instantane()) ko('rejouer « on refroidit » ne redonne pas la même figure');
H.jouer(2); H.jouer(5);
if (a !== instantane()) ko('revenir en arrière puis rejouer ne redonne pas la même figure');
H.controle('reset').onClick(); board.update();
if (H.steps) ko('réinitialiser doit annuler l\'animation');
if (croix().length || trace()) ko('réinitialisé, le graphique est vide');

if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('TREIZE CROIX PAR GRAPHIQUE RELUES À L\'ÉCHELLE DES AXES, LA COURBE PASSE PAR TOUTES, PALIERS À 0 ET 100 °C DANS LES DEUX SENS (' + joues + ' ÉTAPES JOUÉES)');
