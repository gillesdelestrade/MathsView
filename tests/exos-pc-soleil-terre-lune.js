/*
 * Les exercices « Le système Soleil – Terre – Lune » (5ème, physique-chimie).
 *
 * Le contrôle tient ses propres valeurs (diamètres, distances, durées) : les
 * nombres de la leçon (4, 30, 109, 107, 400), les comparaisons et les durées
 * en sont déduits. Les schémas sont relus dans leur SVG : le Soleil est
 * l'astre au centre de la grande orbite, la Terre celui qui est posé dessus,
 * la Lune celui de la petite orbite ; le jour ou la nuit au point P se lit
 * sur sa position par rapport au Soleil. Les calculs (maquette, tours,
 * lumière) sont refaits à partir des nombres de l'énoncé.
 */
load('tests/exos-pc-circuit-decor.js');
load('exos/pc/5eme/soleil-terre-lune.js');
if (!G || G.id !== 'pc-soleil-terre-lune' || G.level !== '5eme' || G.competence !== 'pc-soleil-terre-lune') { print('ÉCHEC : le générateur ne s\'enregistre pas comme prévu'); throw new Error('register'); }

var V = { soleil: { d: 1392000, nature: 'une étoile' }, terre: { d: 12742, nature: 'une planète', autour: 'autour du Soleil' }, lune: { d: 3474, nature: 'un satellite', autour: 'autour de la Terre' }, TL: 384400, TS: 149600000, an: 365.25, mois: 27.32 };
function astreDe(s) { var k = [['soleil', /Soleil/], ['terre', /Terre/], ['lune', /Lune/]].filter(function (x) { return x[1].test(s); }); return k.length === 1 ? k[0][0] : null; }
function nomDe(c) { return astreDe(c); }
function d2(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
function entiers(s) { return (s.replace(/(\d) (?=\d{3})/g, '$1').match(/\d+/g) || []).map(Number); }
// Le schéma : qui est qui, d'après les orbites.
function lire(enonce, nom) {
  var m = /<svg class="exo-figure astres" viewBox="0 0 (\d+) (\d+)"[\s\S]*?<\/svg>/.exec(enonce);
  if (!m) { ko(nom + ' : pas de schéma'); return null; }
  var svg = m[0], W = +m[1], Hh = +m[2], g, orb = [], ast = [];
  var ro = /<circle class="orbite" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g, ra = /<circle class="astre" cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g;
  while ((g = ro.exec(svg))) orb.push({ c: [+g[1], +g[2]], r: +g[3] });
  while ((g = ra.exec(svg))) ast.push({ c: [+g[1], +g[2]], r: +g[3] });
  if (orb.length !== 2 || ast.length !== 3) { ko(nom + ' : deux orbites et trois astres attendus'); return null; }
  orb.sort(function (a, b) { return b.r - a.r; });
  function au(p) { var r = ast.filter(function (a) { return d2(a.c, p) < 0.5; }); return r.length === 1 ? r[0] : null; }
  var soleil = au(orb[0].c), terre = au(orb[1].c);
  var lune = ast.filter(function (a) { return a !== soleil && a !== terre; })[0];
  if (!soleil || !terre || !lune || soleil === terre) { ko(nom + ' : chaque orbite doit avoir un astre en son centre'); return null; }
  if (Math.abs(d2(terre.c, soleil.c) - orb[0].r) > 0.5) ko(nom + ' : la Terre doit être sur la grande orbite');
  if (Math.abs(d2(lune.c, terre.c) - orb[1].r) > 0.5) ko(nom + ' : la Lune doit être sur la petite orbite');
  if (!(soleil.r > terre.r && terre.r > lune.r)) ko(nom + ' : le Soleil dessiné plus gros que la Terre, la Terre plus grosse que la Lune');
  ast.forEach(function (a) { if (a.c[0] - a.r < 2 || a.c[0] + a.r > W - 2 || a.c[1] - a.r < 2 || a.c[1] + a.r > Hh - 2) ko(nom + ' : un astre sort du cadre'); });
  if (d2(lune.c, soleil.c) < lune.r + soleil.r + 4) ko(nom + ' : la Lune touche le Soleil');
  var f = { soleil: soleil, terre: terre, lune: lune, lettres: {} }, rl = /<text class="lettre" x="([\d.]+)" y="([\d.]+)"[^>]*>([ABC])<\/text>/g;
  while ((g = rl.exec(svg))) {
    var p = [+g[1], +g[2] - 4.2], tri = ['soleil', 'terre', 'lune'].sort(function (a, b) { return d2(f[a].c, p) - d2(f[b].c, p); });
    if (d2(f[tri[0]].c, p) > 15 || d2(f[tri[1]].c, p) - d2(f[tri[0]].c, p) < 8) ko(nom + ' : une lettre n\'est pas clairement sur son astre');
    if (p[0] < 6 || p[0] > W - 6 || p[1] < 7 || p[1] > Hh - 7) ko(nom + ' : une lettre sort du cadre');
    if (f.lettres[tri[0]]) ko(nom + ' : deux lettres pour le même astre');
    f.lettres[tri[0]] = g[3];
  }
  var pt = /<circle class="point" cx="([\d.]+)" cy="([\d.]+)"/.exec(svg);
  if (pt) f.P = [+pt[1], +pt[2]];
  return f;
}

var VF = [[/Le Soleil est une étoile/, true], [/La Lune produit sa propre lumière/, false], [/Le Soleil tourne autour de la Terre/, false], [/satellite naturel de la Terre/, true],
          [/La Terre est plus grosse que le Soleil/, V.terre.d > V.soleil.d], [/à la même distance/, V.TL === V.TS], [/éclaire la moitié de la Terre/, true],
          [/un peu plus de 13 tours/, V.an / V.mois > 13 && V.an / V.mois < 13.5], [/sont des objets diffusants/, true], [/arrive instantanément/, false],
          [/24 heures pour faire le tour du Soleil/, false], [/dans le même sens/, true]];
var SAVOIR = [[/paraît-il aussi petit/, /beaucoup plus loin/], [/Pourquoi voit-on la Lune briller/, /le Soleil l'éclaire/], [/lumière du Soleil met-elle/, /^environ 8 minutes$/], [/de la Lune à la Terre/, /un peu plus d'une seconde/],
              [/pendant une année/, /^la Terre fait un tour du Soleil$/], [/Pourquoi fait-il nuit/, /pas tournée vers le Soleil/]];
var MOTS = [[/Le Soleil produit sa propre lumière/, 'étoile'], [/La Terre tourne autour du Soleil\. Quel genre/, 'planète'], [/autour d'une planète/, 'satellite'], [/durée d'un tour de la Terre autour du Soleil/, 'année']];
function parmi(table, s, nom) {
  var r = table.filter(function (x) { return x[0].test(s); });
  if (r.length !== 1) { ko(nom + ' : question inconnue ou ambiguë : « ' + s + ' »'); return null; }
  vu(nom.replace(/^.*, /, '') + '#' + table.indexOf(r[0]));
  return r[0][1];
}
// les temps de trajet de la lumière, recalculés : 300 000 km/s
if (Math.abs(V.TS / 300000 - 500) > 5 || !(V.TL / 300000 > 1 && V.TL / 300000 < 1.5)) ko('8 min 20 s et « un peu plus d\'une seconde » ne correspondent plus aux distances');

tirer(500, function (q, nom, s, palier) {
  var bonne = q.type === 'qcm' ? q.choix[q.correct] : null, k, f, n;
  if (/^nature/.test(q.famille)) {
    k = astreDe(s); if (!k) { ko(nom + ' : astre inconnu'); return; }
    if (bonne !== V[k].nature) ko(nom + ' : ' + k + ' → ' + V[k].nature + ', annoncé « ' + bonne + ' »');
    if (q.famille !== 'nature-' + k) ko(nom + ' : famille mal nommée');
  }
  else if (/^tourne/.test(q.famille)) {
    k = astreDe(s); if (!k || !V[k].autour) { ko(nom + ' : astre inconnu'); return; }
    if (bonne !== V[k].autour) ko(nom + ' : ' + k + ' → ' + V[k].autour + ', annoncé « ' + bonne + ' »');
  }
  else if (/^duree/.test(q.famille)) {
    var att = /tour du Soleil/.test(s) ? '365 jours ¼' : /tour de la Terre/.test(s) ? '27 jours ⅓' : /sur elle-même/.test(s) ? '24 heures' : null;
    if (!att || bonne !== att) ko(nom + ' : « ' + s + ' » → ' + att + ', annoncé « ' + bonne + ' »');
    if (Math.abs(V.an - 365.25) > 0.01 || Math.abs(V.mois - 27.33) > 0.02) ko('les durées annoncées ne correspondent plus aux vraies valeurs');
  }
  else if (/^compare/.test(q.famille)) {
    var tri = ['soleil', 'terre', 'lune'].sort(function (a, b) { return V[a].d - V[b].d; });
    if (/Range/.test(s)) {
      var ordre = bonne.split(', ').map(nomDe).join();
      if (ordre !== tri.join()) ko(nom + ' : ordre attendu ' + tri.join() + ', annoncé ' + ordre);
      if (palier === 1) ko(nom + ' : pas de rangement au palier 1');
    } else {
      att = /plus gros/.test(s) ? tri[2] : /plus petit/.test(s) ? tri[0] : /plus proche/.test(s) ? (V.TL < V.TS ? 'lune' : 'soleil') : /plus éloigné/.test(s) ? (V.TL < V.TS ? 'soleil' : 'lune') : null;
      if (!att || nomDe(bonne) !== att) ko(nom + ' : « ' + s + ' » → ' + att + ', annoncé « ' + bonne + ' »');
    }
  }
  else if (/^echelle/.test(q.famille)) {
    var r = /plus large que la Lune/.test(s) ? V.terre.d / V.lune.d : /Terres .* entre la Terre et la Lune/.test(s) ? V.TL / V.terre.d : /Soleil est-il plus large que la Terre/.test(s) ? V.soleil.d / V.terre.d
          : /Soleils .* entre le Soleil et la Terre/.test(s) ? V.TS / V.soleil.d : /plus loin de la Terre que la Lune/.test(s) ? V.TS / V.TL : NaN;
    if (isNaN(r)) { ko(nom + ' : question inconnue : « ' + s + ' »'); return; }
    // la bonne réponse est la proposition la plus proche du vrai rapport, et de loin
    var ecarts = q.choix.map(function (c) { return Math.abs(Math.log(+c / r)); }), best = ecarts.indexOf(Math.min.apply(null, ecarts));
    if (best !== q.correct) ko(nom + ' : vrai rapport ' + r.toFixed(1) + ', annoncé ' + bonne);
    if (ecarts[q.correct] > 0.1) ko(nom + ' : ' + bonne + ' est trop loin du vrai rapport ' + r.toFixed(1));
    if (ecarts.filter(function (e) { return e < 0.5; }).length !== 1) ko(nom + ' : deux propositions trop voisines (' + q.choix.join(', ') + ')');
    if (q.choix.length !== 4) ko(nom + ' : quatre propositions attendues');
  }
  else if (/^lettre/.test(q.famille)) {
    f = lire(q.enonce, nom); if (!f) return;
    k = astreDe(s.replace(/^.*Quelle lettre/, ''));
    if (['soleil', 'terre', 'lune'].map(function (a) { return f.lettres[a]; }).sort().join('') !== 'ABC') { ko(nom + ' : les trois astres doivent porter A, B et C'); return; }
    if (!k || bonne !== f.lettres[k]) ko(nom + ' : sur le dessin, ' + k + ' porte ' + f.lettres[k] + ', annoncé ' + bonne);
    if (f.P) ko(nom + ' : pas de point P ici');
    vu('lettre-bonne-' + bonne);
  }
  else if (/^jour/.test(q.famille)) {
    f = lire(q.enonce, nom); if (!f) return;
    if (!f.P) { ko(nom + ' : point P absent'); return; }
    if (Math.abs(d2(f.P, f.terre.c) - f.terre.r) > 0.6) ko(nom + ' : P doit être au bord de la Terre');
    var cos = ((f.P[0] - f.terre.c[0]) * (f.soleil.c[0] - f.terre.c[0]) + (f.P[1] - f.terre.c[1]) * (f.soleil.c[1] - f.terre.c[1])) / (d2(f.P, f.terre.c) * d2(f.soleil.c, f.terre.c));
    if (Math.abs(cos) < 0.45) ko(nom + ' : P trop près de la limite jour/nuit (cos ' + cos.toFixed(2) + ')');
    if (bonne !== (cos > 0 ? 'il fait jour' : 'il fait nuit')) ko(nom + ' : P est du côté ' + (cos > 0 ? 'du Soleil' : 'opposé au Soleil') + ', annoncé « ' + bonne + ' »');
    if (d2(f.lune.c, f.P) < 14) ko(nom + ' : la Lune est sur le point P');
    if (Object.keys(f.lettres).length) ko(nom + ' : pas de lettres ici');
  }
  else if (/^maquette/.test(q.famille)) {
    n = entiers(s);
    var fois = /109 fois plus large/.test(s) ? Math.round(V.soleil.d / V.terre.d) : /30 fois le diamètre de la Terre/.test(s) ? Math.round(V.TL / V.terre.d) : /107 fois le diamètre du Soleil/.test(s) ? Math.round(V.TS / V.soleil.d) : NaN;
    if (isNaN(fois) || n.length !== 2 || n[1] !== fois) { ko(nom + ' : énoncé illisible ou rapport faux : « ' + s + ' »'); return; }
    if (q.reponse !== n[0] * fois || q.unite !== 'cm') ko(nom + ' : ' + n[0] + ' × ' + fois + ' = ' + n[0] * fois + ' cm, annoncé ' + q.reponse);
  }
  else if (/^tours/.test(q.famille)) {
    n = entiers(s);
    att = q.famille === 'tours-terre' ? n[0] : q.famille === 'tours-lune' ? n[0] * n[1] : Math.floor(n[1] / n[0]);
    if (q.famille === 'tours-lune' && (n[0] !== Math.floor(V.an / V.mois))) ko(nom + ' : la Lune fait ' + Math.floor(V.an / V.mois) + ' tours par an');
    if (q.famille === 'tours-jours' && n[0] !== Math.round(V.mois)) ko(nom + ' : un tour de Lune dure ' + Math.round(V.mois) + ' jours environ');
    if (q.reponse !== att) ko(nom + ' : « ' + s + ' » → ' + att + ', annoncé ' + q.reponse);
  }
  else if (/^lumiere/.test(q.famille)) {
    n = entiers(s);
    if (n[0] !== 300000 || n.length !== 2) { ko(nom + ' : énoncé illisible'); return; }
    att = q.famille === 'lumiere-distance' ? 300000 * n[1] : n[1] / 300000;
    if (q.reponse !== att || q.unite !== (q.famille === 'lumiere-distance' ? 'km' : 's')) ko(nom + ' : « ' + s + ' » → ' + att + ', annoncé ' + q.reponse + ' ' + q.unite);
  }
  else if (q.famille === 'vf') vraiFaux(q, nom, VF);
  else if (q.famille === 'savoir') { var a = parmi(SAVOIR, s, nom); if (a && !a.test(bonne)) ko(nom + ' : « ' + s.slice(0, 50) + ' » — annoncé « ' + bonne + ' »'); }
  else if (q.famille === 'mot') {
    var mo = parmi(MOTS, s, nom), reps = [].concat(q.reponse);
    if (mo && reps[0] !== mo) ko(nom + ' : « ' + s.slice(0, 50) + ' » → ' + mo + ', annoncé « ' + reps[0] + ' »');
    if (reps.length < 3) ko(nom + ' : accepter plusieurs écritures');
  }
  else ko(nom + ' : famille inconnue du contrôle');
  // la correction d'un calcul doit redonner la réponse
  if (q.type === 'nombre' && entiers(texte(q.etapes[q.etapes.length - 1])).indexOf(q.reponse) < 0) ko(nom + ' : la correction ne redonne pas la réponse ' + q.reponse);
});

var attendues = ['nature-soleil', 'nature-terre', 'nature-lune', 'tourne-terre', 'tourne-lune', 'duree-annee', 'duree-lune', 'duree-jour',
                 'compare-gros', 'compare-petit', 'compare-proche', 'compare-loin', 'compare-ordre', 'echelle-4', 'echelle-30', 'echelle-109', 'echelle-107', 'echelle-400',
                 'lettre-soleil', 'lettre-terre', 'lettre-lune', 'lettre-bonne-A', 'lettre-bonne-B', 'lettre-bonne-C', 'jour-jour', 'jour-nuit',
                 'maquette-soleil', 'maquette-lune', 'maquette-distance', 'tours-terre', 'tours-lune', 'tours-jours', 'lumiere-distance', 'lumiere-duree', 'vf', 'savoir', 'mot'];
for (var i = 0; i < 12; i++) attendues.push('vf-' + i);
for (i = 0; i < 6; i++) attendues.push('savoir#' + i);
for (i = 0; i < 4; i++) attendues.push('mot#' + i);
conclure(attendues, 'NATURES, RAPPORTS ET DURÉES DÉDUITS DES VRAIES VALEURS, ASTRES RECONNUS À LEURS ORBITES, JOUR ET NUIT LUS SUR LE SCHÉMA : %n QUESTIONS CONFORMES AU PROGRAMME');
