/*
 * Les exercices « La synthèse d'une espèce chimique » (2nde, physique-chimie).
 *
 *   - Classer : l'énoncé dit si l'espèce existe dans la nature et si
 *     l'échantillon a été fabriqué ; le contrôle relit ces deux faits, en
 *     déduit le classement, et confronte l'espèce à sa propre table
 *     (existe-t-elle vraiment dans la nature ?).
 *   - Nommer une pièce : le numéro demandé est retrouvé dans le SVG et sa
 *     position confrontée aux zones du montage écrites ici.
 *   - Rôle d'une pièce : table du contrôle.
 *   - Sens de l'eau : les deux flèches du SVG sont relues ; le verdict est
 *     « vrai » si et seulement si l'entrée est la plus basse.
 *   - Étapes : l'ordre, l'étape de chaque opération et la technique selon
 *     l'état du produit viennent des tables du contrôle.
 *   - Vrai/faux : chaque affirmation est dans la table du contrôle.
 * La correction donne la réponse.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/synthese.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }

var DANS_LA_NATURE = { 'la vanilline': true, 'le menthol': true, 'la caféine': true, 'le limonène': true, 'la vitamine C': true, 'l\'acide salicylique': true,
                       'le paracétamol': false, 'l\'aspirine': false, 'le nylon': false, 'l\'éthylvanilline': false, 'le polystyrène': false, 'l\'aspartame': false };
var VF = {
  'une espèce chimique naturelle existe dans la nature': true,
  'une espèce chimique synthétique est fabriquée par l\'homme à l\'aide de transformations chimiques': true,
  'une espèce chimique artificielle existe dans la nature': false,
  'toute espèce chimique synthétique est artificielle': false,
  'toute espèce chimique artificielle est synthétique': true,
  'la vanilline de synthèse et la vanilline de la gousse sont la même espèce chimique': true,
  'la chimie de synthèse permet de produire des espèces naturelles sans épuiser les ressources': true,
  'une espèce chimique fabriquée en usine est forcément différente de celles de la nature': false,
  'réaliser une synthèse, c\'est extraire une espèce chimique de la nature': false,
  'le chauffage à reflux permet d\'accélérer la transformation chimique': true,
  'le chauffage à reflux évite les pertes de matière': true,
  'dans le réfrigérant, les vapeurs se condensent et retombent dans le ballon': true,
  'l\'eau du réfrigérant entre par le haut et sort par le bas': false,
  'l\'eau du réfrigérant se mélange au milieu réactionnel': false,
  'on bouche le haut du réfrigérant pour que rien ne s\'échappe': false,
  'chauffer le milieu réactionnel ralentit la transformation chimique': false,
  'le support élévateur permet d\'arrêter rapidement le chauffage': true,
  'au cours du chauffage, des espèces du milieu réactionnel se vaporisent': true
};
// les zones du montage dessiné (SVG, y vers le bas) où doit pointer le trait de chaque pièce
var ZONES = {
  'le réfrigérant à boules': function (x, y) { return x >= 133 && x <= 167 && y >= 28 && y <= 108; },
  'le ballon': function (x, y) { return Math.pow(x - 150, 2) + Math.pow(y - 158, 2) <= 35 * 35 && y < 172; },
  'le chauffe-ballon': function (x, y) { return x >= 103 && x <= 197 && y >= 172 && y <= 216; },
  'le support élévateur': function (x, y) { return x >= 108 && x <= 192 && y > 216 && y <= 242; },
  'la potence': function (x, y) { return Math.abs(x - 45) <= 3 && y >= 18 && y <= 248 && Math.abs(y - 118) > 10; }
};
var ROLES = { 'le réfrigérant à boules': /condenser les vapeurs/, 'le ballon': /contenir le milieu réactionnel/, 'le chauffe-ballon': /chauffer le milieu réactionnel/, 'le support élévateur': /retirer rapidement le chauffage/, 'la potence': /maintenir le montage/ };
var OPERATIONS = { 'chauffer à reflux le mélange des réactifs': 1, 'introduire les réactifs dans le ballon': 1, 'filtrer le mélange pour récupérer les cristaux formés': 2, 'recristalliser le solide obtenu': 2, 'distiller le liquide obtenu': 2,
                   'réaliser une extraction liquide-liquide': 2, 'mesurer la température de fusion du produit': 3, 'réaliser une chromatographie du produit': 3, 'mesurer la densité du produit': 3 };
var TECH = { 'séparation solide': 'la filtration', 'séparation liquide': 'l\'extraction liquide-liquide', 'purification solide': 'la recristallisation', 'purification liquide': 'la distillation fractionnée' };
var PALIERS = { 'classer': 1, 'notion-vf': 1, 'piece': 2, 'role': 2, 'sens-eau': 3, 'reflux-vf': 3, 'ordre': 4, 'etape-de': 4, 'technique': 4 };
var vus = { vf: {}, verdict: {}, classe: {}, espece: {}, piece: {}, role: {}, op: {}, tech: {}, num: {} };
if (!G || G.id !== 'pc-synthese' || G.paliers !== 4) ko('générateur mal déclaré');

for (var p = 1; p <= 4 && G; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 479 + g), p), nom = 'P' + p + ' n° ' + g + ' [' + q.famille + ']';
  cpt[q.famille] = (cpt[q.famille] || 0) + 1;
  if (PALIERS[q.famille] !== p) { ko(nom + ' : famille inattendue à ce palier'); continue; }
  var E = txt(q.enonce), C = (q.etapes || []).map(txt), Cj = C.join(' § '), CH = (q.choix || []).map(txt);
  if (!C.length || !q.indices || !q.indices.length || !(q.duree > 0)) ko(nom + ' : étapes, indices ou durée absents');
  if (/undefined|NaN|null|\[object/.test(q.enonce + Cj + q.indices.join(' ') + CH.join(' '))) ko(nom + ' : texte cassé');
  if (q.type === 'qcm') {
    if (CH.length < 3 || !(q.correct >= 0 && q.correct < CH.length)) { ko(nom + ' : QCM mal formé'); continue; }
    if (CH.some(function (c, i) { return CH.indexOf(c) !== i; })) ko(nom + ' : deux choix identiques');
  } else if (q.type !== 'vraifaux' || (q.correct !== 0 && q.correct !== 1)) { ko(nom + ' : type ou réponse mal formés'); continue; }
  function verdict(vrai) {
    if (q.type !== 'vraifaux') { ko(nom + ' : vrai/faux attendu'); return; }
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux — ' + E);
    if (!C.some(function (c) { return c.indexOf(vrai ? 'Vrai' : 'Faux') === 0; })) ko(nom + ' : la correction ne donne pas le verdict');
    vus.verdict[q.famille + vrai] = 1;
  }
  function corrige(t) { if (C[C.length - 1].indexOf(t) < 0) ko(nom + ' : la correction ne donne pas « ' + t + ' » — ' + C[C.length - 1]); }

  if (q.famille === 'notion-vf' || q.famille === 'reflux-vf') {
    var mv = /^Vrai ou faux : (.+)\.$/.exec(E);
    if (!mv || VF[mv[1]] === undefined) { ko(nom + ' : affirmation inconnue — ' + E); continue; }
    if (/reflux|réfrigérant|chauff|vaporis/.test(mv[1]) !== (q.famille === 'reflux-vf')) ko(nom + ' : affirmation rangée dans la mauvaise famille');
    vus.vf[mv[1]] = 1; verdict(VF[mv[1]]);
  } else if (q.famille === 'classer') {
    var me = /^(.+?) est (?:un|une) [^.]+\. Cette espèce (existe dans la nature : on la trouve dans [^.]+|n'existe pas dans la nature)\. L'échantillon étudié a été (fabriqué en usine, par transformation chimique|extrait de la plante)\. L'espèce chimique de cet échantillon est :$/.exec(E);
    if (!me) { ko(nom + ' : énoncé illisible — ' + E); continue; }
    var espece = me[1].charAt(0).toLowerCase() + me[1].slice(1), existe = /^existe/.test(me[2]), fab = /^fabriqué/.test(me[3]);
    if (DANS_LA_NATURE[espece] === undefined) { ko(nom + ' : espèce absente de la table — ' + espece); continue; }
    if (DANS_LA_NATURE[espece] !== existe) ko(nom + ' : ' + espece + (existe ? ' n\'existe pas' : ' existe') + ' dans la nature');
    if (!existe && !fab) ko(nom + ' : une espèce absente de la nature ne peut pas en être extraite');
    var att = !fab ? 'naturelle' : existe ? 'synthétique, mais pas artificielle' : 'synthétique et artificielle';
    if (CH.join('|') !== 'naturelle|synthétique, mais pas artificielle|synthétique et artificielle') ko(nom + ' : choix — ' + CH.join(' | '));
    if (CH[q.correct] !== att) ko(nom + ' : ' + espece + ' → ' + att + ', pas ' + CH[q.correct]);
    if (!fab ? !/naturelle/.test(C[0]) : !/synthétique/.test(C[0]) || (existe ? !/pas artificielle/.test(C[1]) : !/aussi artificielle/.test(C[1]))) ko(nom + ' : correction — ' + Cj);
    vus.classe[att] = 1; vus.espece[espece + fab] = 1;
  } else if (q.famille === 'piece') {
    var mn = /Quel est le nom de l'élément n° (\d) \?$/.exec(E), nums = {}, re = /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#7c3aed"[^>]*\/><circle cx="([\d.]+)" cy="([\d.]+)"[^>]*\/><text data-num="(\d)"[^>]*>(\d)<\/text>/g, r;
    while ((r = re.exec(q.enonce))) { nums[r[7]] = { vers: [+r[3], +r[4]], num: [+r[5], +r[6]] }; if (r[7] !== r[8] || +r[1] !== +r[5] || +r[2] !== +r[6]) ko(nom + ' : numéro mal dessiné'); }
    if (!mn || Object.keys(nums).length !== 5 || !nums[mn[1]]) { ko(nom + ' : montage ou question illisible'); continue; }
    var bonne = CH[q.correct], Z = ZONES[bonne], N = nums[mn[1]];
    if (!Z) { ko(nom + ' : pièce inconnue — ' + bonne); continue; }
    if (!Z(N.vers[0], N.vers[1])) ko(nom + ' : le trait du n° ' + mn[1] + ' ne touche pas ' + bonne + ' (' + N.vers.join(', ') + ')');
    Object.keys(ZONES).forEach(function (k) { if (k !== bonne && ZONES[k](N.vers[0], N.vers[1])) ko(nom + ' : le trait du n° ' + mn[1] + ' touche aussi ' + k); });
    Object.keys(nums).forEach(function (k) { Object.keys(nums).forEach(function (j) { if (j > k && Math.abs(nums[k].num[0] - nums[j].num[0]) < 18 && Math.abs(nums[k].num[1] - nums[j].num[1]) < 18) ko(nom + ' : deux numéros se chevauchent'); }); });
    if (CH.length !== 4 || CH.some(function (c) { return !ZONES[c]; })) ko(nom + ' : choix — ' + CH.join(' | '));
    corrige('L\'élément n° ' + mn[1] + ' est ' + bonne);
    vus.piece[bonne] = 1; vus.num[mn[1]] = 1;
  } else if (q.famille === 'role') {
    var mr = /à quoi sert (.+) \?$/.exec(E);
    if (!mr || !ROLES[mr[1]]) { ko(nom + ' : pièce inconnue — ' + E); continue; }
    if (!ROLES[mr[1]].test(CH[q.correct])) ko(nom + ' : rôle de ' + mr[1] + ' — ' + CH[q.correct]);
    if (CH.filter(function (c) { return ROLES[mr[1]].test(c); }).length !== 1 || CH.length !== 4) ko(nom + ' : choix — ' + CH.join(' | '));
    if (C[0].indexOf(CH[q.correct]) < 0) ko(nom + ' : correction — ' + C[0]);
    vus.role[mr[1]] = 1;
  } else if (q.famille === 'sens-eau') {
    var fl = {}, rf = /<g data-eau="(entree|sortie)" data-y="(\d+)"><line x1="(\d+)" y1="(\d+)" x2="(\d+)" y2="(\d+)"[^>]*\/><path d="M(\d+) (\d+) l(-?\d+)/g, f;
    while ((f = rf.exec(q.enonce))) {
      fl[f[1]] = +f[4];
      var versRefrigerant = +f[5] < +f[3];                 // la flèche va de x1 à x2 ; le réfrigérant est à gauche
      if ((f[1] === 'entree') !== versRefrigerant || +f[7] !== +f[5] || (+f[9] > 0) !== versRefrigerant || +f[2] !== +f[4] || +f[4] !== +f[6]) ko(nom + ' : flèche « ' + f[1] + ' » mal dessinée');
      if (!(+f[4] > 28 && +f[4] < 108)) ko(nom + ' : flèche hors du réfrigérant');
    }
    if (fl.entree === undefined || fl.sortie === undefined || fl.entree === fl.sortie) { ko(nom + ' : flèches illisibles'); continue; }
    var bon = fl.entree > fl.sortie;                       // y vers le bas : l'entrée est plus bas que la sortie
    if (q.enonce.indexOf('entrée d\'eau') < 0 || q.enonce.indexOf('sortie d\'eau') < 0) ko(nom + ' : les flèches ne sont pas légendées');
    verdict(bon);
    if (C[0].indexOf('entre par le ' + (bon ? 'bas' : 'haut')) < 0) ko(nom + ' : correction — ' + C[0]);
  } else if (q.famille === 'ordre') {
    var juste = 'transformation → séparation → analyse';
    if (CH[q.correct] !== juste || CH.length !== 4) ko(nom + ' : ordre — ' + CH[q.correct]);
    CH.forEach(function (c) { if (c.split(' → ').slice().sort().join() !== juste.split(' → ').slice().sort().join()) ko(nom + ' : un choix n\'est pas une permutation des trois étapes'); });
    corrige(juste);
  } else if (q.famille === 'etape-de') {
    var mo = /on doit (.+)\. À quelle étape/.exec(E);
    if (!mo || !OPERATIONS[mo[1]]) { ko(nom + ' : opération inconnue — ' + E); continue; }
    if (CH.length !== 3 || !/^1 · la transformation/.test(CH[0]) || !/^2 · la séparation et la purification/.test(CH[1]) || !/^3 · l'analyse/.test(CH[2])) ko(nom + ' : choix — ' + CH.join(' | '));
    if (q.correct !== OPERATIONS[mo[1]] - 1) ko(nom + ' : « ' + mo[1] + ' » est à l\'étape ' + OPERATIONS[mo[1]]);
    corrige(CH[q.correct]);
    vus.op[mo[1]] = 1;
  } else if (q.famille === 'technique') {
    var mt = /l'espèce synthétisée est (solide|liquide)\. Quelle technique utilise-t-on pour sa (séparation|purification) \?$/.exec(E);
    if (!mt) { ko(nom + ' : énoncé illisible — ' + E); continue; }
    var t = TECH[mt[2] + ' ' + mt[1]];
    if (CH[q.correct] !== t) ko(nom + ' : ' + mt[2] + ' d\'un ' + mt[1] + ' → ' + t + ', pas ' + CH[q.correct]);
    if (CH.slice().sort().join() !== Object.keys(TECH).map(function (k) { return TECH[k]; }).sort().join()) ko(nom + ' : choix — ' + CH.join(' | '));
    corrige(t);
    vus.tech[mt[2] + ' ' + mt[1]] = 1;
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vus.vf).length !== Object.keys(VF).length) ko('vrai/faux : ' + Object.keys(vus.vf).length + ' affirmations vues sur ' + Object.keys(VF).length);
['notion-vf', 'reflux-vf', 'sens-eau'].forEach(function (f) { [true, false].forEach(function (v) { if (!vus.verdict[f + v]) ko('verdict jamais vu : ' + f + ' ' + v); }); });
if (Object.keys(vus.classe).length !== 3) ko('classes vues : ' + Object.keys(vus.classe).join(', '));
if (Object.keys(vus.espece).length !== 18) ko('cas d\'espèces vus : ' + Object.keys(vus.espece).length + ' sur 18');
if (Object.keys(vus.piece).length !== 5 || Object.keys(vus.role).length !== 5 || Object.keys(vus.num).length !== 5) ko('pièces, rôles ou numéros non tous vus');
if (Object.keys(vus.op).length !== Object.keys(OPERATIONS).length || Object.keys(vus.tech).length !== 4) ko('opérations ou techniques non toutes vues');

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('La synthèse d\'une espèce chimique : 4000 énoncés relus — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
