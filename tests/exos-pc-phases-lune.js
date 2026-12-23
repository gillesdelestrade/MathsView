/*
 * Les exercices « Les phases de la Lune » (5ème, physique-chimie).
 *
 * Le contrôle relit les figures dans leur SVG et refait le raisonnement :
 *   – une vue du ciel : l'aire du polygone éclairé rapportée à celle du
 *     disque, et le côté éclairé, donnent la phase (croissant, quartier,
 *     gibbeuse ; à droite elle croît, à gauche elle décroît) ;
 *   – un schéma vu de dessus : la direction du Soleil se lit sur les rayons,
 *     l'écart Soleil–Terre–Lune (sens inverse des aiguilles d'une montre)
 *     donne la phase, un huitième de tour par phase.
 * Les deux lectures doivent s'accorder entre elles et avec la réponse
 * annoncée. Éclipses, durées et lunaisons sont refaites à partir de l'énoncé,
 * avec les valeurs du contrôle (27,32 et 365,25 jours, d'où 29,5).
 */
load('tests/exos-pc-circuit-decor.js');
load('exos/pc/5eme/phases-lune.js');
if (!G || G.id !== 'pc-phases-lune' || G.level !== '5eme' || G.competence !== 'pc-phases-lune') { print('ÉCHEC : le générateur ne s\'enregistre pas comme prévu'); throw new Error('register'); }

var NOMS = ['nouvelle lune', 'premier croissant', 'premier quartier', 'gibbeuse croissante', 'pleine lune', 'gibbeuse décroissante', 'dernier quartier', 'dernier croissant'];
var LUN = Math.round(2 / (1 / 27.32 - 1 / 365.25)) / 2;      // 29,5 jours, au demi-jour près
if (LUN !== 29.5) ko('la lunaison recalculée ne vaut plus 29,5 jours');

/* La vue du ciel : fraction éclairée, côté, d'où la phase. */
function lireDisque(fragment, nom) {
  var c = /<circle class="disque" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/.exec(fragment);
  if (!c) { ko(nom + ' : disque de Lune introuvable'); return null; }
  var cx = +c[1], r = +c[3], p = /<path class="eclaire" d="M ([^"]+) Z"/.exec(fragment), f = 0, cote = 'rien';
  if (p) {
    var pts = p[1].split(' L ').map(function (t) { var v = t.split(' '); return [+v[0], +v[1]]; }), s = 0, gx = 0;
    pts.forEach(function (a, i) { var b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; gx += a[0]; });
    f = Math.abs(s) / 2 / (Math.PI * r * r); gx /= pts.length;
    cote = Math.abs(gx - cx) < 0.5 ? 'tout' : gx > cx ? 'droite' : 'gauche';
    pts.forEach(function (a) { if (Math.hypot(a[0] - cx, a[1] - +c[2]) > r + 0.3) ko(nom + ' : la partie éclairée déborde du disque'); });
  }
  var i = f < 0.02 ? 0 : f > 0.98 ? 4 : Math.abs(f - 0.5) < 0.03 ? (cote === 'droite' ? 2 : 6) : f < 0.5 ? (cote === 'droite' ? 1 : 7) : (cote === 'droite' ? 3 : 5);
  var attendu = (1 - Math.cos(i * Math.PI / 4)) / 2;
  if (Math.abs(f - attendu) > 0.02) ko(nom + ' : fraction éclairée ' + f.toFixed(3) + ', ' + attendu.toFixed(3) + ' attendus pour « ' + NOMS[i] + ' »');
  return i;
}
/* Le schéma vu de dessus : la phase de chaque Lune dessinée. */
function lireSchema2(enonce, nom) {
  var m = /<svg class="exo-figure phases" viewBox="0 0 (\d+) (\d+)"[\s\S]*?<\/svg>/.exec(enonce);
  if (!m) { ko(nom + ' : schéma illisible'); return null; }
  var svg = m[0], W = +m[1], Hh = +m[2], g, rayons = [], re = /<line class="rayon" x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g;
  while ((g = re.exec(svg))) rayons.push([+g[1], +g[2], +g[3], +g[4]]);
  if (rayons.length < 3) { ko(nom + ' : la lumière du Soleil doit être dessinée (au moins trois rayons)'); return null; }
  // la lumière va de (x1, y1) vers (x2, y2) ; le Soleil est du côté d'où elle vient (y vers le bas dans le SVG)
  var dirS = Math.atan2(rayons[0][3] - rayons[0][1], -(rayons[0][2] - rayons[0][0]));
  rayons.forEach(function (r) {
    if (Math.abs(Math.atan2(r[3] - r[1], -(r[2] - r[0])) - dirS) > 1e-6) ko(nom + ' : les rayons du Soleil doivent être parallèles');
    [r[0], r[2]].forEach(function (x) { if (x < 1 || x > W - 1) ko(nom + ' : un rayon sort du cadre'); });
    [r[1], r[3]].forEach(function (y) { if (y < 1 || y > Hh - 1) ko(nom + ' : un rayon sort du cadre'); });
  });
  var t = /<circle class="astre-terre" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/.exec(svg);
  if (!t) { ko(nom + ' : Terre introuvable'); return null; }
  var T = [+t[1], +t[2]], lunes = [], rl = /<circle class="astre-lune"(?: data-l="([A-D])")? cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g, d0 = null;
  // la Terre est entre les rayons et… non : les rayons s'arrêtent avant l'orbite, du côté du Soleil
  rayons.forEach(function (r) { if ((r[2] - T[0]) * Math.cos(dirS) - (r[3] - T[1]) * Math.sin(dirS) < 0) ko(nom + ' : les rayons doivent arriver du côté du Soleil'); });
  while ((g = rl.exec(svg))) {
    var M = [+g[2], +g[3]], ecart = (Math.atan2(-(M[1] - T[1]), M[0] - T[0]) - dirS) * 180 / Math.PI;
    ecart = ((ecart % 360) + 360) % 360;
    var i = Math.round(ecart / 45) % 8, d = Math.hypot(M[0] - T[0], M[1] - T[1]);
    if (Math.abs(ecart - Math.round(ecart / 45) * 45) > 1) ko(nom + ' : la Lune n\'est pas sur un huitième de tour (écart ' + ecart.toFixed(1) + '°)');
    if (d0 === null) d0 = d; else if (Math.abs(d - d0) > 0.5) ko(nom + ' : toutes les positions doivent être sur la même orbite');
    if (M[0] - +g[4] < 2 || M[0] + +g[4] > W - 2 || M[1] - +g[4] < 2 || M[1] + +g[4] > Hh - 2) ko(nom + ' : la Lune sort du cadre');
    if (+g[4] >= +t[3]) ko(nom + ' : la Lune doit être dessinée plus petite que la Terre');
    lunes.push({ i: i, l: g[1] });
  }
  if (!lunes.length) { ko(nom + ' : aucune Lune sur le schéma'); return null; }
  if (!/sens inverse des aiguilles d'une montre/.test(texte(enonce))) ko(nom + ' : le schéma doit dire dans quel sens tourne la Lune');
  return { lunes: lunes, dirS: dirS };
}
function phaseNommee(s, nom) {
  var k = NOMS.filter(function (n) { return s.indexOf(n) >= 0; });
  if (k.length !== 1) { ko(nom + ' : phase illisible dans « ' + s + ' »'); return -1; }
  return NOMS.indexOf(k[0]);
}

var ECLIPSES = { soleil: { nom: 'une éclipse de Soleil', ordre: 'Soleil – Lune – Terre', phase: 'nouvelle lune', milieu: 'la Lune', cache: 'la Lune' },
                 lune: { nom: 'une éclipse de Lune', ordre: 'Soleil – Terre – Lune', phase: 'pleine lune', milieu: 'la Terre', cache: 'l\'ombre de la Terre' } };
var VF = [[/La Lune produit sa propre lumière/, false], [/éclaire toujours la moitié de la Lune/, true], [/dues à l'ombre de la Terre/, false], [/nouvelle lune, la Lune est entre la Terre et le Soleil/, true],
          [/pleine lune, la Terre est entre le Soleil et la Lune/, true], [/éclipse de Lune à chaque pleine lune/, false], [/il s'écoule 29 jours ½/, LUN === 29.5], [/un quart du disque/, false],
          [/ne peut se produire qu'à la nouvelle lune/, true], [/c'est la nuit sur la Lune/, true], [/le Soleil n'éclaire plus la Lune/, false], [/tour de la Terre en 27 jours ⅓/, true]];
var SAVOIR = [[/Quelle part de la Lune le Soleil éclaire-t-il/, /^la moitié/], [/Pourquoi ne voit-on pas la Lune à la nouvelle lune/, /moitié éclairée est tournée de l'autre côté/], [/partie sombre d'un quartier/, /tourne le dos au Soleil/],
              [/change-t-elle d'aspect/, /tourne autour de la Terre/], [/29 jours ½, et non 27 jours ⅓/, /la Terre a avancé autour du Soleil/], [/éclairée à droite/, /^elle croît$/]];
var MOTS = [[/sépare deux nouvelles lunes/, 'lunaison'], [/tout le disque de la Lune/, 'pleine lune'], [/entre la Terre et le Soleil, et où on ne la voit pas/, 'nouvelle lune'], [/cache le Soleil\. Comment/, 'éclipse de Soleil']];

function parmi(table, s, nom) {
  var r = table.filter(function (x) { return x[0].test(s); });
  if (r.length !== 1) { ko(nom + ' : question inconnue ou ambiguë : « ' + s + ' »'); return null; }
  vu(nom.replace(/^.*, /, '') + '#' + table.indexOf(r[0]));
  return r[0][1];
}
tirer(600, function (q, nom, s, palier) {
  var bonne = q.type === 'qcm' ? q.choix[q.correct] : null, i, f, k;
  if (q.famille === 'nom-ciel') {
    i = lireDisque(q.enonce, nom); if (i === null) return;
    if (bonne !== NOMS[i]) ko(nom + ' : la vue montre « ' + NOMS[i] + ' », annoncé « ' + bonne + ' »');
    if (palier === 1 && i % 2) ko(nom + ' : au palier 1, seulement les quatre phases principales');
    q.choix.forEach(function (c) { if (NOMS.indexOf(c) < 0) ko(nom + ' : proposition inconnue « ' + c + ' »'); });
    vu('ciel-' + i);
  }
  else if (/^croit-/.test(q.famille)) {
    i = lireDisque(q.enonce, nom); if (i === null) return;
    if (i === 0 || i === 4) { ko(nom + ' : ni croissante ni décroissante à la ' + NOMS[i]); return; }
    if (bonne !== (i < 4 ? 'elle croît' : 'elle décroît')) ko(nom + ' : « ' + NOMS[i] + ' » → ' + (i < 4 ? 'elle croît' : 'elle décroît') + ', annoncé « ' + bonne + ' »');
    if (q.famille !== 'croit-' + (i < 4 ? 'oui' : 'non')) ko(nom + ' : famille mal nommée');
  }
  else if (q.famille === 'schema-nom') {
    f = lireSchema2(q.enonce, nom); if (!f) return;
    if (f.lunes.length !== 1) { ko(nom + ' : une seule Lune attendue'); return; }
    if (bonne !== NOMS[f.lunes[0].i]) ko(nom + ' : le schéma montre « ' + NOMS[f.lunes[0].i] + ' », annoncé « ' + bonne + ' »');
    if (palier < 3 && Math.abs(Math.abs(f.dirS) - Math.PI) > 1e-6) ko(nom + ' : avant le palier 3, le Soleil reste à gauche');
    vu('schema-' + f.lunes[0].i); vu('soleil-' + Math.round(f.dirS * 2 / Math.PI));
  }
  else if (q.famille === 'schema-ciel') {
    f = lireSchema2(q.enonce, nom); if (!f) return;
    if (f.lunes.length !== 1) { ko(nom + ' : une seule Lune attendue'); return; }
    var rv = /<g class="vue" data-l="([A-D])">([\s\S]*?)<\/g>/g, g, bonnes = [], lettres = [];
    while ((g = rv.exec(q.enonce))) { lettres.push(g[1]); if (lireDisque(g[2], nom) === f.lunes[0].i) bonnes.push(g[1]); }
    if (lettres.join('') !== 'ABCD') ko(nom + ' : quatre vues A, B, C, D attendues');
    if (bonnes.length !== 1) ko(nom + ' : ' + bonnes.length + ' vue(s) montrent « ' + NOMS[f.lunes[0].i] + ' », une seule attendue');
    else if (bonne !== bonnes[0]) ko(nom + ' : le schéma montre « ' + NOMS[f.lunes[0].i] + ' », c\'est la vue ' + bonnes[0] + ', annoncé ' + bonne);
  }
  else if (q.famille === 'position') {
    f = lireSchema2(q.enonce, nom); if (!f) return;
    k = phaseNommee(s.replace(/^.*Dans laquelle/, ''), nom); if (k < 0) return;
    var l = f.lunes.map(function (x) { return x.l; }).sort().join('');
    if (l !== 'ABCD') ko(nom + ' : quatre positions A, B, C, D attendues (' + l + ')');
    var ok = f.lunes.filter(function (x) { return x.i === k; });
    if (ok.length !== 1) ko(nom + ' : ' + ok.length + ' position(s) pour « ' + NOMS[k] + ' », une seule attendue');
    else if (bonne !== ok[0].l) ko(nom + ' : « ' + NOMS[k] + ' » est en ' + ok[0].l + ', annoncé ' + bonne);
    if (palier <= 2 && k % 2) ko(nom + ' : au palier 2, seulement les quatre phases principales');
  }
  else if (/^ordre-/.test(q.famille)) {
    k = phaseNommee(s.replace(/^.*:/, ''), nom); if (k < 0) return;
    var att = /juste avant/.test(s) ? NOMS[(k + 7) % 8] : /juste après/.test(s) ? NOMS[(k + 1) % 8] : null;
    if (!att || bonne !== att) ko(nom + ' : « ' + s + ' » → ' + att + ', annoncé « ' + bonne + ' »');
    if (q.choix.indexOf(NOMS[k]) >= 0) ko(nom + ' : la phase de l\'énoncé ne doit pas être proposée');
  }
  else if (/^eclipse-/.test(q.famille)) {
    var e = /Soleil – Lune – Terre|éclipse de Soleil/.test(s) ? ECLIPSES.soleil : /Soleil – Terre – Lune|éclipse de Lune/.test(s) ? ECLIPSES.lune : null;
    if (!e) { ko(nom + ' : éclipse illisible : « ' + s + ' »'); return; }
    var a = /dans cet ordre/.test(s) ? e.nom : /quelle est la phase/.test(s) ? e.phase : /entre les deux autres/.test(s) ? e.milieu : /qu'est-ce qui (cache|assombrit)/.test(s) ? e.cache : /Pourquoi n'y a-t-il pas/.test(s) ? /orbite de la Lune est penchée/ : null;
    if (!a) { ko(nom + ' : question inconnue : « ' + s + ' »'); return; }
    if (a instanceof RegExp ? !a.test(bonne) : bonne !== a) ko(nom + ' : « ' + s + ' » → ' + a + ', annoncé « ' + bonne + ' »');
    if (/Pourquoi n'y a-t-il pas/.test(s) && s.indexOf('à chaque ' + e.phase) < 0) ko(nom + ' : l\'éclipse et la phase de l\'énoncé ne vont pas ensemble');
  }
  else if (/^duree-/.test(q.famille)) {
    var da = /tour complet de la Terre/.test(s) ? '27 jours ⅓' : /d'une pleine lune à la suivante/.test(s) ? '29 jours ½' : /entre la nouvelle lune et la pleine lune/.test(s) ? 'environ ' + Math.round(LUN / 2) + ' jours'
           : /entre la nouvelle lune et le premier quartier/.test(s) ? 'environ ' + Math.round(LUN / 4) + ' jours' : null;
    if (!da || bonne !== da) ko(nom + ' : « ' + s + ' » → ' + da + ', annoncé « ' + bonne + ' »');
  }
  else if (/^lunaisons-/.test(q.famille)) {
    if (!/29,5 jours/.test(s)) { ko(nom + ' : la durée de la lunaison doit être donnée'); return; }
    var n = +(/(\d+) lunaisons \?/.exec(s) || [])[1], D = +(/dans (\d+) jours/.exec(s) || [])[1], r = q.famille === 'lunaisons-jours' ? n * LUN : Math.floor(D / LUN);
    if (isNaN(r) || q.reponse !== r) ko(nom + ' : « ' + s + ' » → ' + r + ', annoncé ' + q.reponse);
    if (q.unite !== (q.famille === 'lunaisons-jours' ? 'jours' : 'lunaisons')) ko(nom + ' : unité inattendue « ' + q.unite + ' »');
    if (texte(q.etapes[q.etapes.length - 1]).indexOf(String(q.reponse).replace('.', ',')) < 0) ko(nom + ' : la correction ne redonne pas la réponse ' + q.reponse);
  }
  else if (q.famille === 'vf') vraiFaux(q, nom, VF);
  else if (q.famille === 'savoir') { var sa = parmi(SAVOIR, s, nom); if (sa && !sa.test(bonne)) ko(nom + ' : « ' + s.slice(0, 50) + ' » — annoncé « ' + bonne + ' »'); }
  else if (q.famille === 'mot') {
    var mo = parmi(MOTS, s, nom), reps = [].concat(q.reponse);
    if (mo && reps[0] !== mo) ko(nom + ' : « ' + s.slice(0, 50) + ' » → ' + mo + ', annoncé « ' + reps[0] + ' »');
    if (reps.length < 3) ko(nom + ' : accepter plusieurs écritures');
  }
  else ko(nom + ' : famille inconnue du contrôle');
  // la dernière étape d'un QCM doit redonner la bonne réponse
  if (q.type === 'qcm' && texte(q.etapes[q.etapes.length - 1]).indexOf(bonne) < 0) ko(nom + ' : la correction ne se termine pas sur la réponse « ' + bonne + ' »');
});

var attendues = ['nom-ciel', 'croit-oui', 'croit-non', 'schema-nom', 'schema-ciel', 'position', 'ordre-apres', 'ordre-avant',
                 'duree-tour', 'duree-lunaison', 'duree-demi', 'duree-quart', 'lunaisons-jours', 'lunaisons-combien', 'vf', 'savoir', 'mot'];
['ordre', 'phase', 'milieu', 'cache', 'rare'].forEach(function (v) { attendues.push('eclipse-' + v + '-soleil', 'eclipse-' + v + '-lune'); });
for (var i = 0; i < 8; i++) attendues.push('ciel-' + i, 'schema-' + i);
[-1, 0, 1, 2].forEach(function (c) { attendues.push('soleil-' + c); });
for (i = 0; i < 12; i++) attendues.push('vf-' + i);
for (i = 0; i < 6; i++) attendues.push('savoir#' + i);
for (i = 0; i < 4; i++) attendues.push('mot#' + i);
conclure(attendues, 'PHASES RELUES SUR LES VUES DU CIEL (AIRE ÉCLAIRÉE, CÔTÉ) ET SUR LES SCHÉMAS (ÉCART SOLEIL–TERRE–LUNE), ÉCLIPSES, DURÉES ET LUNAISONS REFAITES : %n QUESTIONS CONFORMES');
