/*
 * Les exercices « Les sources de lumière » (5ème, physique-chimie).
 *
 * Le contrôle tient sa propre table (ce qui produit sa lumière, ce qui la
 * renvoie) pour les questions de classement et de tri. Les schémas sont relus
 * dans leur SVG : chaque rayon est rattaché, par ses extrémités, à la source,
 * à l'objet ou à l'œil, et son SENS est lu sur la pointe de flèche dessinée —
 * c'est le contrôle qui dit si le trajet source → objet → œil est respecté et
 * quel rayon numéroté répond à la question.
 */
load('tests/exos-pc-circuit-decor.js');
load('exos/pc/5eme/sources-lumiere.js');
if (!G || G.id !== 'pc-sources-lumiere' || G.level !== '5eme' || G.competence !== 'pc-sources-lumiere') { print('ÉCHEC : le générateur ne s\'enregistre pas comme prévu'); throw new Error('register'); }

var PRIMAIRES = /Soleil|étoile|flamme|lampe allumée|feu de bois|un éclair|lave|ver luisant|téléphone allumé/i, DIFFUSANTS = /mur|feuille|table|arbre|chat|nuage|livre|Lune|Vénus|cinéma|lampe éteinte/i;
var PIEGES = /Lune|Vénus|cinéma|lampe éteinte/i;
function primaire(nom) {
  var p = PRIMAIRES.test(nom), d = DIFFUSANTS.test(nom);
  if (p === d) { ko('objet inconnu ou ambigu : « ' + nom + ' »'); return null; }
  return p;
}
function d2(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
function num(re, s) { var m = re.exec(s); return m ? +m[1] : NaN; }
// Le schéma : où sont la source, l'objet et l'œil ; d'où part et où arrive chaque rayon (sens lu sur la pointe).
function lire(enonce, nom) {
  var m = /<svg class="exo-figure lumiere"[\s\S]*?<\/svg>/.exec(enonce);
  if (!m) { ko(nom + ' : pas de schéma'); return null; }
  var svg = m[0], src = /<circle class="source"[^>]*>/.exec(svg), obj = /<rect class="objet"[^>]*>/.exec(svg), oe = /<ellipse class="oeil"[^>]*>/.exec(svg);
  if (!src || !obj || !oe) { ko(nom + ' : source, objet ou œil absent du schéma'); return null; }
  var P = { S: [num(/cx="([\d.]+)"/, src[0]), num(/cy="([\d.]+)"/, src[0])],
            O: [num(/ x="([\d.]+)"/, obj[0]) + num(/width="([\d.]+)"/, obj[0]) / 2, num(/ y="([\d.]+)"/, obj[0]) + num(/height="([\d.]+)"/, obj[0]) / 2],
            E: [num(/cx="([\d.]+)"/, oe[0]), num(/cy="([\d.]+)"/, oe[0])] };
  function proche(q) { var k = ['S', 'O', 'E'].sort(function (a, b) { return d2(P[a], q) - d2(P[b], q); }); if (d2(P[k[0]], q) > 30) ko(nom + ' : un rayon ne touche ni la source, ni l\'objet, ni l\'œil'); return k[0]; }
  var rayons = [], re = /<line class="rayon" x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)"/g, g;
  while ((g = re.exec(svg))) rayons.push({ a: [+g[1], +g[2]], b: [+g[3], +g[4]] });
  var pointes = [], rp = /<polygon class="pointe" points="([^"]+)"/g;
  while ((g = rp.exec(svg))) pointes.push(g[1].split(' ').map(function (c) { return c.split(',').map(Number); }));
  if (pointes.length !== rayons.length) { ko(nom + ' : chaque rayon doit avoir sa flèche, et une seule'); return null; }
  rayons.forEach(function (r) {
    var mil = [(r.a[0] + r.b[0]) / 2, (r.a[1] + r.b[1]) / 2];
    var p = pointes.slice().sort(function (u, v) { return d2(u[0], mil) - d2(v[0], mil); })[0];
    if (d2(p[0], mil) > 12) ko(nom + ' : une flèche n\'est pas sur son rayon');
    var base = [(p[1][0] + p[2][0]) / 2, (p[1][1] + p[2][1]) / 2];
    // la pointe est plus près de l'arrivée que la base
    var versB = d2(p[0], r.b) < d2(base, r.b);
    r.de = proche(versB ? r.a : r.b); r.vers = proche(versB ? r.b : r.a); r.trajet = r.de + '>' + r.vers; r.mil = mil;
    if (r.de === r.vers) ko(nom + ' : un rayon part et arrive au même endroit');
  });
  var numeros = [], rn = /<text class="numero" x="([\d.]+)" y="([\d.]+)"[^>]*>(\d)<\/text>/g;
  while ((g = rn.exec(svg))) numeros.push({ p: [+g[1], +g[2]], n: +g[3] });
  numeros.forEach(function (n) {
    var r = rayons.slice().sort(function (u, v) { return d2(u.mil, n.p) - d2(v.mil, n.p); });
    if (d2(r[0].mil, n.p) > 26 || d2(r[1].mil, n.p) - d2(r[0].mil, n.p) < 15) ko(nom + ' : un numéro n\'est pas clairement à côté de son rayon');
    r[0].n = n.n;
  });
  return { rayons: rayons, numeros: numeros, source: (/class="nom-source"[^>]*>([^<]+)</.exec(svg) || [])[1], objet: (/class="nom-objet"[^>]*>([^<]+)</.exec(svg) || [])[1] };
}
function nu(s) { return s.replace(/^(le |la |l')/i, ''); }

var VF = [[/Une source primaire produit la lumière/, true], [/La Lune est une source primaire/, false], [/renvoie dans toutes les directions une partie/, true], [/totalement noire/, false],
          [/il faut que de la lumière venue de cet objet/, true], [/L'œil envoie de la lumière/, false], [/Une lampe éteinte est une source primaire/, false], [/planètes brillent/, true],
          [/Un objet diffusant produit sa propre lumière/, false], [/Les étoiles sont des sources primaires/, true], [/flèche du rayon va de l'objet vers l'œil/, true], [/éteint toutes les sources primaires/, false]];
var SAVOIR = [[/Pourquoi voit-on la Lune/, /diffuse la lumière du Soleil/], [/tu vois ton cahier/, /diffuse la lumière de la lampe/], [/éteint la seule lampe/, /^rien/], [/Que fait un objet diffusant/, /renvoie une partie dans toutes les directions/],
              [/Comment représente-t-on un rayon/, /trait droit avec une flèche/], [/Tu regardes un arbre/, /^de l'arbre vers l'œil$/]];
var MOTS = [[/qui produit la lumière/, 'source primaire'], [/renvoie celle qu'il reçoit/, 'objet diffusant'], [/Que doit-il entrer dans l'œil/, 'de la lumière']];
function parmi(table, s, nom) {
  var r = table.filter(function (x) { return x[0].test(s); });
  if (r.length !== 1) { ko(nom + ' : question inconnue ou ambiguë : « ' + s + ' »'); return null; }
  vu(nom.replace(/^.*, /, '') + '#' + table.indexOf(r[0]));
  return r[0][1];
}

tirer(500, function (q, nom, s, palier) {
  var f, p, bonne = q.type === 'qcm' ? q.choix[q.correct] : null;
  if (/^classer/.test(q.famille)) {
    p = primaire(s.replace(/est une source primaire|est un objet diffusant/, '')); if (p === null) return;
    if (q.type === 'qcm') { if (bonne !== (p ? 'une source primaire' : 'un objet diffusant')) ko(nom + ' : « ' + s + ' » — annoncé « ' + bonne + ' »'); }
    else {
      var dit = /est une source primaire/.test(s);
      if (dit === /est un objet diffusant/.test(s)) { ko(nom + ' : affirmation illisible'); return; }
      if (q.correct !== (dit === p ? 0 : 1)) ko(nom + ' : « ' + s + ' » devrait être ' + (dit === p ? 'vrai' : 'faux'));
      vu('classer-vf-' + (dit === p ? 'vrai' : 'faux'));
    }
    if (PIEGES.test(s) && palier === 1) ko(nom + ' : pas de piège au palier 1');
    if (PIEGES.test(s) !== (q.famille === 'classer-piege')) ko(nom + ' : famille mal nommée');
    vu('classer-' + q.type);
  }
  else if (/^trier/.test(q.famille)) {
    var veutP = /toutes les sources primaires/.test(s);
    if (veutP === /tous les objets diffusants/.test(s)) { ko(nom + ' : que faut-il cocher ?'); return; }
    var attendus = []; q.choix.forEach(function (x, i) { if (primaire(x) === veutP) attendus.push(i); });
    if (attendus.join() !== q.corrects.slice().sort().join()) ko(nom + ' : cases attendues ' + attendus.join() + ', annoncées ' + q.corrects.join() + ' (' + q.choix.join(' ; ') + ')');
    if (!attendus.length || attendus.length === q.choix.length) ko(nom + ' : la question ne trie rien');
    var e = q.etapes.map(function (x) { return x.replace(/<[^>]+>/g, ''); });
    if (DIFFUSANTS.test(e[0].replace(/^[^:]*:/, '')) || PRIMAIRES.test(e[1].replace(/^[^:]*:/, '').replace(/Il fallait.*$/, ''))) ko(nom + ' : la correction range un objet du mauvais côté');
    if (palier === 1 && q.choix.some(function (x) { return PIEGES.test(x); })) ko(nom + ' : pas de piège au palier 1');
  }
  else if (/^sens/.test(q.famille)) {
    f = lire(q.enonce, nom); if (!f) return;
    var t = f.rayons.map(function (r) { return r.trajet; }).sort().join(' ');
    var juste = t === 'O>E S>O';
    if (f.rayons.length !== 2) ko(nom + ' : deux rayons attendus');
    if (q.correct !== (juste ? 0 : 1)) ko(nom + ' : flèches dessinées « ' + t + ' », la réponse annoncée dit le contraire');
    var noms = /^(.+?) éclaire (.+?), et l'œil voit (.+?)\./.exec(s);
    if (!noms || noms[2] !== noms[3] || nu(noms[1]) !== f.source || nu(noms[2]) !== f.objet) ko(nom + ' : l\'énoncé et le schéma ne nomment pas la même source et le même objet');
    vu('sens-dessin-' + t.replace(/ /g, '+'));
  }
  else if (/^rayon/.test(q.famille)) {
    f = lire(q.enonce, nom); if (!f) return;
    if (f.rayons.length !== 3 || f.rayons.map(function (r) { return r.trajet; }).sort().join(' ') !== 'O>E S>E S>O') { ko(nom + ' : les trois rayons attendus sont source→œil, source→objet, objet→œil'); return; }
    if (f.rayons.map(function (r) { return r.n; }).sort().join() !== '1,2,3') { ko(nom + ' : les rayons doivent être numérotés 1, 2, 3'); return; }
    var veut = /diffusée/.test(s) ? 'O>E' : /éclaire/.test(s) ? 'S>O' : /de voir/.test(s) ? 'S>E' : null;
    if (!veut) { ko(nom + ' : question inconnue'); return; }
    var r = f.rayons.filter(function (x) { return x.trajet === veut; })[0];
    if (bonne !== 'le rayon ' + r.n) ko(nom + ' : sur le dessin c\'est le rayon ' + r.n + ', annoncé « ' + bonne + ' »');
    if (s.indexOf(veut === 'S>E' ? f.source : f.objet) < 0) ko(nom + ' : l\'énoncé ne nomme pas ce qui est dessiné');
    vu('rayon-bon-' + r.n);
  }
  else if (q.famille === 'trajet') {
    var n2 = /^(.+?) éclaire (.+?)\. Quel/.exec(s);
    if (!n2) { ko(nom + ' : énoncé illisible'); return; }
    var S = nu(n2[1]), O = nu(n2[2]);
    function bonTrajet(c) { var mm = /^D(?:u |e la |e l')(.+?) (?:au |à la |à l')(.+?), puis d(?:u |e la |e l')(.+?) à l'œil$/.exec(c); return !!mm && mm[1] === S && mm[2] === O && mm[3] === O; }
    if (!bonTrajet(bonne)) ko(nom + ' : ' + S + ' → ' + O + ' → œil attendu, annoncé « ' + bonne + ' »');
    if (q.choix.filter(bonTrajet).length !== 1) ko(nom + ' : un seul trajet doit convenir');
    if (q.choix.filter(function (c) { return /^De l'œil/.test(c); }).length < 2) ko(nom + ' : proposer l\'erreur « la lumière part de l\'œil »');
  }
  else if (q.famille === 'vf') vraiFaux(q, nom, VF);
  else if (q.famille === 'savoir') { var a = parmi(SAVOIR, s, nom); if (a && !a.test(bonne)) ko(nom + ' : « ' + s.slice(0, 50) + ' » — annoncé « ' + bonne + ' »'); }
  else if (q.famille === 'mot') {
    var mo = parmi(MOTS, s, nom), reps = [].concat(q.reponse);
    if (mo && reps[0] !== mo) ko(nom + ' : « ' + s.slice(0, 50) + ' » → ' + mo + ', annoncé « ' + reps[0] + ' »');
    if (reps.length < 3) ko(nom + ' : accepter plusieurs écritures');
  }
  else ko(nom + ' : famille inconnue du contrôle');
});

var attendues = ['classer-primaire', 'classer-diffusant', 'classer-piege', 'classer-qcm', 'classer-vraifaux', 'classer-vf-vrai', 'classer-vf-faux', 'trier-primaires', 'trier-diffusants',
                 'sens-juste', 'sens-oeil-emet', 'sens-inverse', 'sens-tout-inverse', 'sens-dessin-O>E+S>O', 'sens-dessin-E>O+S>O', 'sens-dessin-O>E+O>S', 'sens-dessin-E>O+O>S',
                 'rayon-diffuse', 'rayon-eclaire', 'rayon-direct', 'rayon-bon-1', 'rayon-bon-2', 'rayon-bon-3', 'trajet', 'vf', 'savoir', 'mot'];
for (var i = 0; i < 12; i++) attendues.push('vf-' + i);
for (i = 0; i < 6; i++) attendues.push('savoir#' + i);
for (i = 0; i < 3; i++) attendues.push('mot#' + i);
conclure(attendues, 'SOURCES ET OBJETS RANGÉS D\'APRÈS LA TABLE DU CONTRÔLE, LE SENS DE CHAQUE RAYON LU SUR SA FLÈCHE : %n QUESTIONS CONFORMES AU PROGRAMME');
