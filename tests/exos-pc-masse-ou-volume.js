/*
 * Les exercices « Masse ou volume ? » (5ème, physique-chimie).
 *
 * Tout est relu dans l'énoncé et refait à côté, avec des tables tenues ici :
 *   – la grandeur d'une phrase se déduit de l'unité qu'elle contient ;
 *   – parmi quatre unités, une seule est de la grandeur demandée ;
 *   – pour l'eau, la quantité est ramenée en mL (= en g) puis écrite dans
 *     l'unité demandée, qui doit être de l'AUTRE grandeur ;
 *   – un litre de chaque : la masse d'un litre est relue dans les données, le
 *     plus lourd est celui dont le litre pèse le plus, et tous occupent la
 *     même place ; un kilo de chaque : tous ont la même masse, et le plus de
 *     place revient à celui dont le litre pèse le moins ;
 *   – « n L pèsent n kg » n'est vrai que si la matière est l'eau ;
 *   – la contenance, c'est le plein moins le vide, en mL ou en L.
 * Les questions de notion sont confrontées à une table du programme.
 */
var window = this;
load('js/alea.js');
load('exos/outils.js');
var G = null;
var MathsExos = { register: function (g) { G = g; } };
window.MathsExos = MathsExos;
load('exos/pc/5eme/masse-ou-volume.js');
if (!G || G.id !== 'pc-masse-ou-volume') { print('ÉCHEC : le générateur ne s\'enregistre pas'); throw new Error('register'); }
if (G.level !== '5eme' || G.competence !== 'pc-masse-ou-volume') { print('ÉCHEC : niveau ou compétence inattendus'); throw new Error('decl'); }

var err = [], vus = {}, nb = 0;
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
function vu(k) { vus[k] = (vus[k] || 0) + 1; }
function texte(s) { return s.replace(/<\/?p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function num(s) { return parseFloat(String(s).replace(/\s/g, '').replace(',', '.')); }
function proche(a, c) { return Math.abs(a - c) <= 1e-9 * Math.max(1, Math.abs(c)); }

/* Les unités : la grandeur, et la valeur en mL d'eau (= en g). */
var GRANDEUR = { mL: 'volume', cL: 'volume', L: 'volume', 'cm³': 'volume', 'dm³': 'volume', 'm³': 'volume', mg: 'masse', g: 'masse', kg: 'masse', t: 'masse' };
var EN_ML = { mL: 1, cL: 10, L: 1000, 'cm³': 1, 'dm³': 1000, 'm³': 1e6, g: 1, kg: 1000, t: 1e6 };
var U = '(mL|cL|L|cm³|dm³|m³|mg|kg|g|t)', N = '(\\d[\\d ]*(?:,\\d+)?)';

/* Le programme. */
var NOTION_QCM = [[/cherche la masse/, 'Combien c\'est lourd'], [/cherche le volume/, 'Quelle place ça occupe'], [/savoir combien c'est lourd, quel instrument/, 'balance'],
                  [/quelle place occupe un liquide, quel instrument/, 'récipient gradué'], [/Pour quelle matière 1 L pèse/, 'l\'eau'], [/Combien pèse 1 mL d'eau/, '1 g'],
                  [/lequel prend le plus de place/, 'les plumes'], [/deux bouteilles identiques/, 'leur volume'], [/Pourquoi 1 L d'eau pèse/, 'défini le kilogramme'],
                  [/Combien pèse 1 m³ d'eau/, '1 t'], [/convertir des litres en kilogrammes/, 'non']];
var NOTION_VF = [[/^Vrai ou faux : Un litre d'eau pèse un kilogramme/, 0], [/Un litre d'huile pèse un kilogramme/, 1], [/plomb est plus lourd qu'un kilo de plumes/, 1],
                 [/plumes prend plus de place/, 0], [/litre est une unité de masse/, 1], [/kilogramme est une unité de masse/, 0], [/même place ont forcément la même masse/, 1],
                 [/même masse occupent forcément la même place/, 1], [/millilitre d'eau pèse un gramme/, 0], [/balance indique la place/, 1], [/mètre cube d'eau pèse une tonne/, 0],
                 [/remplie de sable pèse un kilogramme/, 1], [/défini, à l'origine, comme la masse d'un litre d'eau/, 0], [/on peut écrire 1 L = 1 kg/, 1]];

for (var palier = 1; palier <= 4; palier++) {
  for (var g = 0; g < 600; g++) {
    var q = G.genere(MathsAlea(palier * 7919 + g), palier);
    nb++;
    var nom = 'palier ' + palier + ', ' + q.famille;
    if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
    if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
    if (/undefined|NaN/.test(q.enonce + q.etapes.join(' ') + (q.choix || []).join(' '))) ko(nom + ' : « undefined » ou « NaN » dans le texte');
    if (q.type === 'qcm') {
      if (q.correct < 0 || q.correct >= q.choix.length) { ko(nom + ' : la bonne réponse est hors des choix'); continue; }
      var uniques = {}; q.choix.forEach(function (c) { uniques[c] = 1; });
      if (Object.keys(uniques).length !== q.choix.length) ko(nom + ' : deux propositions identiques');
    }
    if (q.type === 'vraifaux' && q.correct !== 0 && q.correct !== 1) ko(nom + ' : vrai/faux sans réponse');
    if (q.type === 'nombre' && !(typeof q.reponse === 'number' && isFinite(q.reponse))) ko(nom + ' : réponse numérique absente');
    var s = texte(q.enonce), corr = texte(q.etapes.join(' '));
    vu(q.famille);
    var bonne = q.type === 'qcm' ? q.choix[q.correct] : null;
    var m;

    /* --- Quelle grandeur ? -------------------------------------------- */
    if (q.famille === 'grandeur') {
      m = new RegExp(N + ' ' + U + '(?![a-zà-ü])').exec(s);
      if (!m) { ko(nom + ' : pas de quantité dans « ' + s + ' »'); continue; }
      var attendue = GRANDEUR[m[2]] === 'masse' ? 'une masse' : 'un volume';
      if (bonne !== attendue) ko(nom + ' : « ' + s.slice(0, 50) + ' » → « ' + bonne + ' », attendu « ' + attendue + ' »');
      if (corr.indexOf('unité de ' + GRANDEUR[m[2]]) < 0) ko(nom + ' : la correction doit dire que ' + m[2] + ' est une unité de ' + GRANDEUR[m[2]]);
      vu('grandeur-' + GRANDEUR[m[2]]);
    }
    /* --- Quelle unité ? ----------------------------------------------- */
    if (/^unite-/.test(q.famille)) {
      m = /unité de (masse|volume) \?/.exec(s);
      if (!m) { ko(nom + ' : grandeur demandée illisible'); continue; }
      var bons = q.choix.filter(function (c) { var u = /\(([^)]+)\)/.exec(c); return u && GRANDEUR[u[1]] === m[1]; });
      if (bons.length !== 1) ko(nom + ' : une seule unité de ' + m[1] + ' attendue parmi « ' + q.choix.join(' | ') + ' »');
      else if (bons[0] !== bonne) ko(nom + ' : la bonne unité de ' + m[1] + ' est « ' + bons[0] + ' », pas « ' + bonne + ' »');
      if (q.famille !== 'unite-' + m[1]) ko(nom + ' : famille mal nommée');
    }
    /* --- La notion ---------------------------------------------------- */
    if (q.famille === 'notion-qcm') {
      var nq = NOTION_QCM.filter(function (v) { return v[0].test(s); });
      if (nq.length !== 1) { ko(nom + ' : question inconnue : « ' + s + ' »'); continue; }
      if (bonne.indexOf(nq[0][1]) < 0) ko(nom + ' : « ' + s.slice(0, 50) + ' » → « ' + bonne + ' », attendu « ' + nq[0][1] + ' »');
    }
    if (q.famille === 'notion-vf') {
      var nv = NOTION_VF.filter(function (v) { return v[0].test(s); });
      if (nv.length !== 1) { ko(nom + ' : affirmation inconnue : « ' + s + ' »'); continue; }
      if (q.correct !== nv[0][1]) ko(nom + ' : « ' + s.slice(0, 60) + ' » devrait être ' + (nv[0][1] === 0 ? 'vrai' : 'faux'));
    }
    /* --- L'eau -------------------------------------------------------- */
    if (q.famille === 'eau') {
      m = new RegExp('(masse|volume) de ' + N + ' ' + U + ' d\'eau').exec(s);
      if (!m) { ko(nom + ' : énoncé illisible : « ' + s + ' »'); continue; }
      var u0 = m[3], u1 = q.unite, Q = num(m[2]) * EN_ML[u0];
      if (GRANDEUR[u1] !== m[1]) ko(nom + ' : on demande une ' + m[1] + ', l\'unité de réponse est ' + u1);
      if (GRANDEUR[u0] === GRANDEUR[u1]) ko(nom + ' : ' + u0 + ' → ' + u1 + ' n\'est qu\'une conversion, pas un passage masse ↔ volume');
      if (!proche(q.reponse, Q / EN_ML[u1])) ko(nom + ' : ' + m[2] + ' ' + u0 + ' d\'eau → ' + (Q / EN_ML[u1]) + ' ' + u1 + ' attendu, annoncé ' + q.reponse);
      if (!/Pour l'eau, 1 (mL|cm³|L|dm³|m³) ↔ 1 (g|kg|t)/.test(corr)) ko(nom + ' : la correction doit rappeler la correspondance de l\'eau');
      else { var c = /Pour l'eau, 1 (mL|cm³|L|dm³|m³) ↔ 1 (g|kg|t)/.exec(corr); if (EN_ML[c[1]] !== EN_ML[c[2]]) ko(nom + ' : « 1 ' + c[1] + ' ↔ 1 ' + c[2] + ' » est faux'); }
      if (corr.indexOf('que pour l\'eau') < 0) ko(nom + ' : la correction doit dire que ça ne marche que pour l\'eau');
      // toutes les quantités de la correction désignent la même eau
      var re = new RegExp(N + ' ' + U + '(?![a-zà-ü³])', 'g'), x;
      while ((x = re.exec(corr))) { if (num(x[1]) !== 1 && num(x[1]) !== 10 && !proche(num(x[1]) * EN_ML[x[2]], Q)) ko(nom + ' : la correction écrit ' + x[0] + ' pour ' + m[2] + ' ' + u0 + ' d\'eau'); }
      vu(EN_ML[u0] === EN_ML[u1] ? 'eau-directe' : 'eau-convertie');
      vu('eau-vers-' + m[1]);
    }
    /* --- Un litre de chaque, un kilo de chaque ------------------------- */
    if (/^comparer-/.test(q.famille)) {
      var donnees = {}, re2 = new RegExp('1 L (d\'[a-zéè ]+?|de [a-zéè ]+?) pèse ' + N + ' (kg|g)', 'g'), d;
      var partieDonnees = s.split('On a ')[0], partieQuestion = s.split('On a ')[1];
      while ((d = re2.exec(partieDonnees))) donnees[d[1]] = num(d[2]) * (d[3] === 'kg' ? 1000 : 1);
      var noms = Object.keys(donnees);
      if (noms.length !== (palier >= 4 ? 3 : 2)) { ko(nom + ' : ' + noms.length + ' matières lues dans « ' + partieDonnees + ' »'); continue; }
      var litre = /1 L /.test(partieQuestion), kilo = /1 kg /.test(partieQuestion);
      if (litre === kilo) { ko(nom + ' : ni « 1 L » ni « 1 kg » (ou les deux) dans la question'); continue; }
      noms.forEach(function (n) { if (partieQuestion.indexOf((litre ? '1 L ' : '1 kg ') + n) < 0) ko(nom + ' : ' + n + ' est dans les données mais pas dans la question'); });
      var lourd = /le (plus|moins) lourd/.test(partieQuestion), place = /le (plus|moins) de place/.test(partieQuestion);
      if (lourd === place) { ko(nom + ' : question illisible : « ' + partieQuestion + ' »'); continue; }
      var moins = /le moins/.test(partieQuestion), tri = noms.slice().sort(function (a, c2) { return donnees[a] - donnees[c2]; });
      if (donnees[tri[0]] === donnees[tri[1]]) ko(nom + ' : deux matières de même masse au litre');
      var attendu;
      if (litre && place) attendu = 'même place';
      else if (kilo && lourd) attendu = 'même masse';
      else if (litre) attendu = 'le litre ' + (moins ? tri[0] : tri[tri.length - 1]);
      else attendu = 'le kilo ' + (moins ? tri[tri.length - 1] : tri[0]);
      if (/^même/.test(attendu) ? bonne.indexOf(attendu) < 0 : bonne !== attendu) ko(nom + ' : « ' + partieQuestion + ' » (' + partieDonnees + ') → « ' + bonne + ' », attendu « ' + attendu + ' »');
      if (!q.choix.some(function (c3) { return /^aucun/.test(c3); })) ko(nom + ' : il faut toujours proposer « aucun »');
      var genre = (lourd ? 'lourd' : 'place') + '-' + (litre ? 'litre' : 'kilo');
      if (q.famille !== 'comparer-' + genre) ko(nom + ' : famille mal nommée pour « ' + partieQuestion + ' »');
      if (moins) vu('comparer-le-moins');
      if (noms.length === 3) vu('comparer-3');
    }
    /* --- Seulement pour l'eau ----------------------------------------- */
    if (q.famille === 'seulement-eau') {
      m = new RegExp(N + ' ' + U + ' (d\'[a-zéè ]+?|de [a-zéè ]+?) (pèsent|occupent) exactement ' + N + ' ' + U).exec(s);
      if (!m) { ko(nom + ' : affirmation illisible : « ' + s + ' »'); continue; }
      if (GRANDEUR[m[2]] === GRANDEUR[m[6]]) ko(nom + ' : l\'affirmation doit relier un volume et une masse');
      if (!proche(num(m[1]) * EN_ML[m[2]], num(m[5]) * EN_ML[m[6]])) ko(nom + ' : l\'affirmation doit être celle qui serait vraie pour l\'eau : « ' + s + ' »');
      var estEau = m[3] === 'd\'eau';
      if (q.correct !== (estEau ? 0 : 1)) ko(nom + ' : « ' + s + ' » devrait être ' + (estEau ? 'vrai' : 'faux'));
      if (!estEau && corr.indexOf('que pour l\'eau') < 0) ko(nom + ' : la correction doit dire que ce n\'est vrai que pour l\'eau');
      vu('seulement-eau-' + (estEau ? 'vrai' : 'faux'));
    }
    /* --- La contenance par la tare ------------------------------------ */
    if (/^tare/.test(q.famille)) {
      m = new RegExp('pèse ' + N + ' g\\. .* pèse ' + N + ' g\\. Quelle est sa contenance, en (litres|millilitres)').exec(s);
      if (!m) { ko(nom + ' : énoncé illisible : « ' + s + ' »'); continue; }
      var eauG = num(m[2]) - num(m[1]), enL = m[3] === 'litres';
      if (eauG <= 0) ko(nom + ' : le plein doit peser plus que le vide');
      if (!proche(q.reponse, enL ? eauG / 1000 : eauG)) ko(nom + ' : contenance attendue ' + (enL ? eauG / 1000 + ' L' : eauG + ' mL') + ', annoncée ' + q.reponse);
      if (q.unite !== (enL ? 'L' : 'mL')) ko(nom + ' : unité de réponse ' + q.unite);
      if ((q.famille === 'tare-litres') !== enL) ko(nom + ' : famille mal nommée');
      if (corr.indexOf('1 g ↔ 1 mL') < 0) ko(nom + ' : la correction doit rappeler 1 g ↔ 1 mL');
    }
  }
}

['grandeur', 'grandeur-masse', 'grandeur-volume', 'unite-masse', 'unite-volume', 'notion-qcm', 'notion-vf', 'eau', 'eau-directe', 'eau-convertie', 'eau-vers-masse', 'eau-vers-volume',
 'comparer-lourd-litre', 'comparer-place-litre', 'comparer-lourd-kilo', 'comparer-place-kilo', 'comparer-le-moins', 'comparer-3',
 'seulement-eau', 'seulement-eau-vrai', 'seulement-eau-faux', 'tare', 'tare-litres']
  .forEach(function (k) { if (!vus[k]) ko('jamais vu : ' + k); });

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('LA GRANDEUR PAR L\'UNITÉ, L\'EAU RAMENÉE EN mL = g, UN LITRE OU UN KILO DE CHAQUE REFAIT D\'APRÈS LES DONNÉES : ' + nb + ' QUESTIONS CONFORMES');
