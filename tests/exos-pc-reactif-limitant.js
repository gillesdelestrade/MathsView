/*
 * Les exercices « Réactif limitant et bilan de matière » (2nde, physique-chimie).
 *
 * Le contrôle RELIT chaque énoncé (équation, coefficients, quantités
 * initiales) et refait le raisonnement avec son propre calcul.
 *   - L'équation affichée est équilibrée (atomes et charge recomptés par un
 *     lecteur de formules écrit ici).
 *   - Réactif limitant : rapports quantité ÷ coefficient recalculés, le bon
 *     choix est celui du plus petit rapport, ou « mélange stœchiométrique »
 *     si les deux sont égaux ; au palier 2 tous les coefficients valent 1.
 *   - Mélange stœchiométrique ? Verdict des rapports recalculés.
 *   - Bilan : quantité formée, consommée, restante recalculées ; aucune
 *     quantité négative ; le réactif limitant est bien unique.
 *   - Diagramme : les barres du SVG sont mesurées ; l'espèce demandée
 *     diminue, augmente ou ne varie pas, et la bonne réponse le dit.
 *   - Température : exothermique si elle monte, endothermique si elle descend.
 *   - Vrai/faux : chaque affirmation est dans la table du contrôle.
 * La correction donne la réponse et les rapports ; dix fois la réponse est
 * refusée.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/reactif-limitant.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/\s+/g, ' ').trim(); }
function atomes(f) {
  var at = {}, i = 0;
  function nombre() { var m = /^_(\d+)/.exec(f.slice(i)); if (!m) return 1; i += m[0].length; return +m[1]; }
  while (i < f.length) {
    if (f.charAt(i) === '(') {
      var fin = f.indexOf(')', i); if (fin < 0) return null;
      var dedans = atomes(f.slice(i + 1, fin)); i = fin + 1; if (!dedans) return null;
      var k = nombre(); Object.keys(dedans).forEach(function (e) { at[e] = (at[e] || 0) + dedans[e] * k; });
    } else {
      var m = /^[A-Z][a-z]?/.exec(f.slice(i)); if (!m) return null;
      i += m[0].length; var n = nombre(); at[m[0]] = (at[m[0]] || 0) + n;
    }
  }
  return at;
}
function terme(x) {
  var m = /^(?:(\d+) )?([A-Za-z_\d()]+?)(?:\^(\d?)([+−]))?$/.exec(x);
  if (!m || !atomes(m[2]) || m[1] === '1') return null;
  return { c: m[1] ? +m[1] : 1, nom: x.replace(/^\d+ /, ''), q: m[4] ? (m[3] ? +m[3] : 1) * (m[4] === '+' ? 1 : -1) : 0, at: atomes(m[2]) };
}
function equation(t) {
  var cotes = String(t).split(' → '); if (cotes.length !== 2) return null;
  var out = cotes.map(function (c) { return c.split(' + ').map(terme); });
  if (out[0].concat(out[1]).some(function (x) { return !x; })) return null;
  return { g: out[0], d: out[1] };
}
function equilibree(eq) {
  var els = ['charge']; eq.g.concat(eq.d).forEach(function (x) { Object.keys(x.at).forEach(function (k) { if (els.indexOf(k) < 0) els.push(k); }); });
  function compte(c, el) { return c.reduce(function (t, x) { return t + x.c * (el === 'charge' ? x.q : (x.at[el] || 0)); }, 0); }
  return els.every(function (el) { return compte(eq.g, el) === compte(eq.d, el); });
}
function val(t) { return Math.round(+String(t).replace(',', '.') * 10); }       // en dixièmes de mole
function dit(v) { return (v / 10).toFixed(1).replace('.', ','); }
function ech(s) { return s.replace(/[\^+()]/g, '\\$&'); }
// la situation relue dans l'énoncé, et le bilan refait
function relire(q, nom) {
  var m = /<p style="font-size:1\.1em[^>]*>([\s\S]*?)<\/p>/.exec(q.enonce), eq = m ? equation(txt(m[1])) : null, E = txt(q.enonce);
  if (!eq || eq.g.length !== 2) { ko(nom + ' : équation illisible — ' + E); return null; }
  if (!equilibree(eq)) ko(nom + ' : équation non équilibrée — ' + txt(m[1]));
  var mi = /État initial : ([\d,]+) mol de (\S+) et ([\d,]+) mol de (\S+)\./.exec(E);
  if (!mi || mi[2] !== eq.g[0].nom || mi[4] !== eq.g[1].nom) { ko(nom + ' : état initial illisible — ' + E); return null; }
  if (!/transformation chimique totale/.test(E)) ko(nom + ' : l\'énoncé ne dit pas que la transformation est totale');
  var ni = [val(mi[1]), val(mi[3])], rap = [ni[0] / eq.g[0].c, ni[1] / eq.g[1].c], x = Math.min(rap[0], rap[1]);
  if (!(ni[0] > 0 && ni[1] > 0)) ko(nom + ' : quantité initiale nulle');
  return { eq: eq, ni: ni, rap: rap, x: x, st: rap[0] === rap[1], lim: rap[0] === rap[1] ? -1 : rap[0] < rap[1] ? 0 : 1,
           conso: eq.g.map(function (t) { return t.c * x; }), reste: eq.g.map(function (t, i) { return ni[i] - t.c * x; }), forme: eq.d.map(function (t) { return t.c * x; }) };
}

var VF = {
  'le réactif limitant est entièrement consommé à l\'état final': true,
  'le réactif limitant est toujours celui dont la quantité de matière initiale est la plus petite': false,
  'dans un mélange stœchiométrique, les deux réactifs sont entièrement consommés': true,
  'la quantité de matière d\'un produit diminue au cours de la transformation': false,
  'la quantité de matière d\'une espèce spectatrice ne varie pas': true,
  'lors d\'une transformation exothermique, la température du système augmente': true,
  'lors d\'une transformation endothermique, le système libère de l\'énergie': false,
  'l\'état final est l\'état du système une fois la transformation terminée': true,
  'à l\'état final d\'une transformation totale, il reste toujours un peu de chaque réactif': false
};
var PALIERS = { 'evolution': 1, 'thermo-vf': 1, 'notion-vf': 1, 'limitant-simple': 2, 'reste-simple': 2, 'limitant': 3, 'stoechio-vf': 3, 'forme': 4, 'conso': 4, 'reste': 4 };
var TYPES = { 'evolution': 'qcm', 'thermo-vf': 'vraifaux', 'notion-vf': 'vraifaux', 'limitant-simple': 'qcm', 'reste-simple': 'nombre', 'limitant': 'qcm', 'stoechio-vf': 'vraifaux', 'forme': 'nombre', 'conso': 'nombre', 'reste': 'nombre' };
var vus = { vf: {}, verdict: {}, eq: {}, lim: {}, role: {}, piege: 0, nbEsp: {} };
if (!G || G.id !== 'pc-reactif-limitant' || G.paliers !== 4) ko('générateur mal déclaré');

for (var p = 1; p <= 4 && G; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 467 + g), p), nom = 'P' + p + ' n° ' + g + ' [' + q.famille + ']';
  cpt[q.famille] = (cpt[q.famille] || 0) + 1;
  if (PALIERS[q.famille] !== p) { ko(nom + ' : famille inattendue à ce palier'); continue; }
  if (q.type !== TYPES[q.famille]) { ko(nom + ' : type ' + q.type); continue; }
  var E = txt(q.enonce), C = (q.etapes || []).map(txt), Cj = C.join(' § ');
  if (!C.length || !q.indices || !q.indices.length || !(q.duree > 0)) ko(nom + ' : étapes, indices ou durée absents');
  if (/undefined|NaN|null|\[object/.test(q.enonce + Cj + q.indices.join(' ') + (q.choix || []).join(' '))) ko(nom + ' : texte cassé');
  if (/[²³⁺⁻₀-₉]/.test(q.enonce + Cj + (q.choix || []).join(' '))) ko(nom + ' : exposant ou indice Unicode');
  if (/avancement|x_?max/i.test(q.enonce + Cj)) ko(nom + ' : le livre n\'utilise pas de tableau d\'avancement');
  if (q.type === 'qcm') {
    if (!q.choix || q.choix.length < 3 || !(q.correct >= 0 && q.correct < q.choix.length)) { ko(nom + ' : QCM mal formé'); continue; }
    if (q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; })) ko(nom + ' : deux choix identiques');
  }
  if (q.type === 'vraifaux' && q.correct !== 0 && q.correct !== 1) { ko(nom + ' : vrai/faux mal formé'); continue; }
  function verdict(vrai) {
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux — ' + E);
    if (C[C.length - 1].indexOf(vrai ? 'Vrai' : 'Faux') !== 0 && C[0].indexOf(vrai ? 'Vrai' : 'Faux') !== 0) ko(nom + ' : la correction ne donne pas le verdict');
    vus.verdict[q.famille + vrai] = 1;
  }
  function nombre(attendu) {
    if (q.unite !== 'mol') ko(nom + ' : unité ' + q.unite);
    if (Math.abs(q.reponse * 10 - attendu) > 1e-9) ko(nom + ' : réponse ' + q.reponse + ' au lieu de ' + attendu / 10 + ' — ' + E);
    if (!(attendu > 0)) ko(nom + ' : réponse nulle ou négative');
    if (C[C.length - 1].indexOf(dit(attendu) + ' mol') < 0) ko(nom + ' : la correction ne donne pas ' + dit(attendu) + ' mol — ' + C[C.length - 1]);
    if (!MathsReponse.valide(q, dit(attendu)).ok || MathsReponse.valide(q, dit(attendu + 5)).ok || MathsReponse.valide(q, dit(attendu * 2)).ok) ko(nom + ' : validation de la réponse');
  }
  function rapportsCorriges(S) {
    S.eq.g.forEach(function (t, i) { if (Cj.indexOf(t.nom + ' : ' + dit(S.ni[i]) + ' ÷ ' + t.c + ' = ' + dit(S.rap[i])) < 0) ko(nom + ' : la correction ne calcule pas le rapport de ' + t.nom + ' — ' + C[0]); });
  }

  if (q.famille === 'notion-vf') {
    var mv = /^Vrai ou faux : (.+)\.$/.exec(E);
    if (!mv || VF[mv[1]] === undefined) { ko(nom + ' : affirmation inconnue — ' + E); continue; }
    vus.vf[mv[1]] = 1; verdict(VF[mv[1]]);
  } else if (q.famille === 'thermo-vf') {
    var mt = /passe de (\d+) °C à (-?\d+) °C\. Vrai ou faux : cette transformation est (exothermique|endothermique)\.$/.exec(E);
    if (!mt || +mt[1] === +mt[2]) { ko(nom + ' : énoncé illisible — ' + E); continue; }
    var exo = +mt[2] > +mt[1];
    verdict((mt[3] === 'exothermique') === exo);
    if (Cj.indexOf(exo ? 'augmente' : 'diminue') < 0 || C[C.length - 1].indexOf(exo ? 'exothermique' : 'endothermique') < 0) ko(nom + ' : correction — ' + Cj);
    if (+mt[2] < 0 || +mt[2] > 60) ko(nom + ' : température finale peu vraisemblable');
  } else if (q.famille === 'evolution') {
    var B = {}, re = /<rect data-e="(\w)" data-s="([if])"[^>]*? y="([\d.]+)"[^>]*? height="([\d.]+)"/g, r;
    while ((r = re.exec(q.enonce))) { (B[r[1]] = B[r[1]] || {})[r[2]] = +r[4]; if (Math.abs(+r[3] + +r[4] - 150) > 1e-6) ko(nom + ' : une barre ne repose pas sur la base'); }
    var me = /L'espèce (\w) est :$/.exec(E), noms = Object.keys(B);
    if (!me || !B[me[1]] || noms.length < 3 || noms.some(function (k) { return B[k].i === undefined || B[k].f === undefined; })) { ko(nom + ' : diagramme illisible'); continue; }
    vus.nbEsp[noms.length] = 1;
    var d = B[me[1]].f - B[me[1]].i, att = d < 0 ? 'un réactif' : d > 0 ? 'un produit' : 'une espèce spectatrice';
    if (d !== 0 && Math.abs(d) < 18) ko(nom + ' : variation trop faible pour être lue (' + d + ' px)');
    noms.forEach(function (k) { if (B[k].i > 130 || B[k].f > 130) ko(nom + ' : une barre sort du cadre'); });
    if (q.choix[q.correct] !== att) ko(nom + ' : ' + me[1] + ' est ' + att + ', pas ' + q.choix[q.correct]);
    if (C[C.length - 1].indexOf(att) < 0) ko(nom + ' : correction — ' + Cj);
    var types = noms.map(function (k) { return B[k].f < B[k].i ? 'r' : B[k].f > B[k].i ? 'p' : 's'; });
    if (types.indexOf('r') < 0 || types.indexOf('p') < 0) ko(nom + ' : le diagramme doit montrer au moins un réactif et un produit');
    vus.role[att] = 1;
  } else {
    var S = relire(q, nom); if (!S) continue;
    vus.eq[S.eq.g.map(function (t) { return t.nom; }).join('+')] = 1;
    var simple = /simple/.test(q.famille);
    if (simple && S.eq.g.concat(S.eq.d).some(function (t) { return t.c !== 1; })) ko(nom + ' : au palier 2 tous les coefficients valent 1');
    if (!simple && S.eq.g.every(function (t) { return t.c === 1; })) ko(nom + ' : aux paliers 3 et 4, un coefficient au moins doit différer de 1');
    S.reste.forEach(function (v) { if (v < 0) ko(nom + ' : quantité restante négative'); });
    rapportsCorriges(S);
    if (q.famille === 'limitant-simple' || q.famille === 'limitant') {
      if (q.choix.length !== 3 || txt(q.choix[0]) !== S.eq.g[0].nom || txt(q.choix[1]) !== S.eq.g[1].nom || !/stœchiométrique/.test(q.choix[2])) ko(nom + ' : choix — ' + q.choix.map(txt).join(' | '));
      var bon = S.st ? 2 : S.lim;
      if (q.correct !== bon) ko(nom + ' : réactif limitant faux — ' + E);
      if (S.st ? !/stœchiométrique/.test(C[C.length - 1]) : !new RegExp(ech(S.eq.g[S.lim].nom) + ' est le réactif limitant').test(C[C.length - 1])) ko(nom + ' : correction — ' + C[C.length - 1]);
      vus.lim[q.famille + bon] = 1;
      if (!S.st && S.ni[S.lim] > S.ni[1 - S.lim]) vus.piege++;
    } else if (q.famille === 'stoechio-vf') {
      verdict(S.st);
      if (!S.st && Cj.indexOf(S.eq.g[S.lim].nom + ' est limitant, il reste ' + dit(S.reste[1 - S.lim]) + ' mol de ' + S.eq.g[1 - S.lim].nom) < 0) ko(nom + ' : correction — ' + Cj);
    } else {
      if (S.st) { ko(nom + ' : mélange stœchiométrique, la question n\'a pas de réactif en excès'); continue; }
      var exc = 1 - S.lim, mq = /Calculer la quantité de matière de (\S+) (formée|consommée|restant à l'état final), en mol\.$/.exec(E);
      if (!mq) { ko(nom + ' : question illisible — ' + E); continue; }
      if (Cj.indexOf(S.eq.g[S.lim].nom + ' est le réactif limitant') < 0) ko(nom + ' : la correction ne nomme pas le réactif limitant');
      if (mq[2] === 'formée') {
        var k = S.eq.d.map(function (t) { return t.nom; }).indexOf(mq[1]);
        if (k < 0 || q.famille !== 'forme') { ko(nom + ' : ' + mq[1] + ' n\'est pas un produit'); continue; }
        nombre(S.forme[k]);
        if (Cj.indexOf(S.eq.d[k].c + ' × ' + dit(S.x)) < 0) ko(nom + ' : la correction ne montre pas la proportionnalité');
      } else {
        if (mq[1] !== S.eq.g[exc].nom) { ko(nom + ' : la question doit porter sur le réactif en excès'); continue; }
        if ((mq[2] === 'consommée') !== (q.famille === 'conso')) ko(nom + ' : famille et question ne vont pas ensemble');
        nombre(mq[2] === 'consommée' ? S.conso[exc] : S.reste[exc]);
        if (!simple && Cj.indexOf(S.eq.g[exc].c + ' × ' + dit(S.x) + ' = ' + dit(S.conso[exc])) < 0) ko(nom + ' : la correction ne calcule pas la quantité consommée');
        if (mq[2] !== 'consommée' && Cj.indexOf(dit(S.ni[exc]) + ' − ' + dit(S.conso[exc]) + ' = ') < 0) ko(nom + ' : la correction ne fait pas la soustraction');
      }
    }
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vus.vf).length !== Object.keys(VF).length) ko('vrai/faux : ' + Object.keys(vus.vf).length + ' affirmations vues sur ' + Object.keys(VF).length);
['notion-vf', 'thermo-vf', 'stoechio-vf'].forEach(function (f) { [true, false].forEach(function (v) { if (!vus.verdict[f + v]) ko('verdict jamais vu : ' + f + ' ' + v); }); });
['limitant-simple', 'limitant'].forEach(function (f) { [0, 1, 2].forEach(function (b) { if (!vus.lim[f + b]) ko('cas jamais vu : ' + f + ' ' + b); }); });
if (Object.keys(vus.role).length !== 3) ko('rôles vus dans les diagrammes : ' + Object.keys(vus.role).join(', '));
if (Object.keys(vus.eq).length < 14) ko('réactions vues : ' + Object.keys(vus.eq).length);
if (vus.piege < 50) ko('trop peu de cas où le réactif limitant a la plus grande quantité : ' + vus.piege);

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Réactif limitant et bilan de matière : 4000 énoncés relus et refaits — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
