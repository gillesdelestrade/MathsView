/*
 * Les exercices « La transformation nucléaire » (2nde, physique-chimie).
 *
 * Chaque équation nucléaire affichée est RELUE terme à terme (coefficient,
 * A, Z, symbole) ; le Z de chaque symbole est confronté à la table du
 * contrôle, et les lois de Soddy sont recomptées.
 *   - Lois de Soddy respectées ? Verdict du recompte ; la correction donne
 *     les quatre sommes et nomme le nombre non conservé.
 *   - Désintégration, fusion ou fission : déduit des réactifs relus ; toute
 *     équation proposée là est équilibrée.
 *   - A ou Z manquant : calculé par conservation sur l'équation affichée.
 *   - Identifier X : Z calculé, symbole pris dans l'extrait de classification
 *     donné par l'énoncé (lui-même confronté à la table), un seul bon choix.
 *   - Physique, chimique ou nucléaire : même espèce de part et d'autre,
 *     mêmes éléments, ou éléments différents — refait sur l'équation.
 *   - Particules et vrai/faux : tables du contrôle.
 * La correction donne la réponse ; la bonne réponse numérique est acceptée,
 * des réponses fausses sont refusées.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/pc/2nde/transformation-nucleaire.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function txt(h) { return String(h).replace(/<span class="mv-nuc"[^>]*><span[^>]*>([^<]*)<\/span><span[^>]*>([^<]*)<\/span><\/span>/g, '[$1/$2]').replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<\/p>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function num(t) { return +String(t).replace('−', '-'); }
function sg(z) { return z < 0 ? '−' + (-z) : String(z); }
var Z_TABLE = { H: 1, He: 2, B: 5, C: 6, N: 7, O: 8, F: 9, Ne: 10, Na: 11, Si: 14, P: 15, Co: 27, Ni: 28, Kr: 36, Rb: 37, Sr: 38, Y: 39, Zr: 40, Te: 52, I: 53, Xe: 54, Cs: 55, Ba: 56,
                Pb: 82, Bi: 83, Po: 84, Rn: 86, Ra: 88, Th: 90, Pa: 91, U: 92, Np: 93, Pu: 94, Am: 95 };
function bloc(q) { var m = /<p style="font-size:1\.25em[^>]*>([\s\S]*?)<\/p>/.exec(q.enonce); return m ? txt(m[1]) : null; }
function equation(t, nom) {
  var cotes = String(t).split(' → '); if (cotes.length !== 2) { ko(nom + ' : équation illisible — ' + t); return null; }
  var ok = true, out = cotes.map(function (c) { return c.split(' + ').map(function (x) {
    var m = /^(?:(\d+) )?\[(A|\d+)\/(Z|−?\d+)\]([A-Za-z]+)$/.exec(x);
    if (!m) { ok = false; return null; }
    if (m[2] === 'A' || m[3] === 'Z') { if (m[2] !== 'A' || m[3] !== 'Z' || m[4] !== 'X' || m[1]) ok = false; return { c: 1, inconnu: true }; }
    var T = { c: m[1] ? +m[1] : 1, A: +m[2], Z: num(m[3]), s: m[4], particule: /^[npe]$/.test(m[4]) };
    if (m[1] === '1') ok = false;
    if (T.s === 'n' ? !(T.A === 1 && T.Z === 0) : T.s === 'e' ? !(T.A === 0 && Math.abs(T.Z) === 1) : T.s === 'p' ? !(T.A === 1 && T.Z === 1) : Z_TABLE[T.s] !== T.Z) ko(nom + ' : le symbole ' + T.s + ' ne va pas avec A = ' + T.A + ', Z = ' + T.Z);
    if (!T.particule && !(T.A >= T.Z)) ko(nom + ' : A < Z pour ' + T.s);
    return T;
  }); });
  if (!ok) { ko(nom + ' : terme illisible — ' + t); return null; }
  return { g: out[0], d: out[1], tous: out[0].concat(out[1]) };
}
function somme(c, k) { return c.reduce(function (t, x) { return t + (x.inconnu ? 0 : x.c * x[k]); }, 0); }
function noyaux(c) { return c.filter(function (x) { return !x.inconnu && !x.particule; }).map(function (x) { return x.s; }).sort().join(); }
function typeDe(E) { return E.g.length === 1 ? 0 : E.g.some(function (x) { return x.s === 'n'; }) ? 2 : 1; }

var VF = {
  'un noyau radioactif est un noyau instable': true, 'tous les isotopes d\'un élément sont stables': false,
  'une désintégration radioactive est une transformation spontanée': true, 'la fusion et la fission sont des réactions nucléaires provoquées': true,
  'lors d\'une fission, deux noyaux légers s\'assemblent': false, 'dans le Soleil ont lieu des réactions de fusion': true,
  'dans une centrale nucléaire ont lieu des réactions de fission': true, 'au cours d\'une réaction nucléaire, les éléments chimiques sont conservés': false,
  'au cours d\'une réaction nucléaire, le nombre de masse est conservé': true, 'au cours d\'une réaction nucléaire, le nombre de charge est conservé': true,
  'une réaction nucléaire transforme de l\'énergie nucléaire en énergie thermique et en rayonnement': true, 'l\'uranium 238 est un noyau stable': false
};
var PART = { '[1/1]p': 'un proton', '[1/0]n': 'un neutron', '[0/−1]e': 'un électron', '[0/1]e': 'un positron' };
var CONSERVE = { 'physique': /nature de l'espèce/, 'chimique': /éléments chimiques et la charge/, 'nucléaire': /nombre de masse et le nombre de charge/ };
var PALIERS = { 'notion-vf': 1, 'particule': 1, 'soddy-vf': 2, 'type': 2, 'trouver-a': 3, 'trouver-z': 3, 'identifier': 3, 'classer': 4, 'conserve': 4 };
var TYPES = { 'notion-vf': 'vraifaux', 'particule': 'qcm', 'soddy-vf': 'vraifaux', 'type': 'qcm', 'trouver-a': 'nombre', 'trouver-z': 'nombre', 'identifier': 'qcm', 'classer': 'qcm', 'conserve': 'qcm' };
var vus = { vf: {}, verdict: {}, part: {}, eq: {}, type: {}, faute: {}, classe: {}, conserve: {}, zNeg: 0, zNul: 0, physiques: {}, chimiques: {} };
if (!G || G.id !== 'pc-transformation-nucleaire' || G.paliers !== 4) ko('générateur mal déclaré');

for (var p = 1; p <= 4 && G; p++) for (var g = 0; g < 1000; g++) {
  var q = G.genere(MathsAlea(p * 491 + g), p), nom = 'P' + p + ' n° ' + g + ' [' + q.famille + ']';
  cpt[q.famille] = (cpt[q.famille] || 0) + 1;
  if (PALIERS[q.famille] !== p) { ko(nom + ' : famille inattendue à ce palier'); continue; }
  if (q.type !== TYPES[q.famille]) { ko(nom + ' : type ' + q.type); continue; }
  var E = txt(q.enonce), C = (q.etapes || []).map(txt), Cj = C.join(' § '), CH = (q.choix || []).map(txt), fin = C[C.length - 1] || '';
  if (!C.length || !q.indices || !q.indices.length || !(q.duree > 0)) ko(nom + ' : étapes, indices ou durée absents');
  if (/undefined|NaN|null|\[object|…/.test(E + Cj + q.indices.join(' ') + CH.join(' '))) ko(nom + ' : texte cassé');
  if (/[²³⁺⁻₀-₉]/.test(q.enonce + (q.etapes || []).join(' ') + (q.choix || []).join(' '))) ko(nom + ' : exposant ou indice Unicode');
  if (q.type === 'qcm') {
    if (CH.length < 3 || !(q.correct >= 0 && q.correct < CH.length)) { ko(nom + ' : QCM mal formé'); continue; }
    if (CH.some(function (c, i) { return CH.indexOf(c) !== i; })) ko(nom + ' : deux choix identiques');
  }
  if (q.type === 'vraifaux' && q.correct !== 0 && q.correct !== 1) { ko(nom + ' : vrai/faux mal formé'); continue; }
  function verdict(vrai) {
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux — ' + E);
    if (!C.some(function (c) { return c.indexOf(vrai ? 'Vrai' : 'Faux') === 0; })) ko(nom + ' : la correction ne donne pas le verdict');
    vus.verdict[q.famille + vrai] = 1;
  }

  if (q.famille === 'notion-vf') {
    var mv = /^Vrai ou faux : (.+)\.$/.exec(E);
    if (!mv || VF[mv[1]] === undefined) { ko(nom + ' : affirmation inconnue — ' + E); continue; }
    vus.vf[mv[1]] = 1; verdict(VF[mv[1]]);
  } else if (q.famille === 'particule') {
    var bp = bloc(q);
    if (!PART[bp]) { ko(nom + ' : particule inconnue — ' + bp); continue; }
    if (CH[q.correct] !== PART[bp] || CH.slice().sort().join() !== Object.keys(PART).map(function (k) { return PART[k]; }).sort().join()) ko(nom + ' : ' + bp + ' est ' + PART[bp] + ', pas ' + CH[q.correct]);
    if (fin.indexOf(PART[bp]) < 0) ko(nom + ' : correction — ' + fin);
    vus.part[bp] = 1;
  } else if (q.famille === 'conserve') {
    var mk = /au cours d'une transformation (physique|chimique|nucléaire) \?$/.exec(E);
    if (!mk) { ko(nom + ' : question — ' + E); continue; }
    if (!CONSERVE[mk[1]].test(CH[q.correct]) || CH.length !== 3) ko(nom + ' : transformation ' + mk[1] + ' — ' + CH[q.correct]);
    Object.keys(CONSERVE).forEach(function (k) { if (CH.filter(function (c) { return CONSERVE[k].test(c); }).length !== 1) ko(nom + ' : choix — ' + CH.join(' | ')); });
    if (fin.indexOf(CH[q.correct]) < 0) ko(nom + ' : correction — ' + fin);
    vus.conserve[mk[1]] = 1;
  } else if (q.famille === 'classer') {
    var t = bloc(q), att;
    if (!t) { ko(nom + ' : équation absente'); continue; }
    if (/\[/.test(t)) {
      var En = equation(t, nom); if (!En) continue;
      if (somme(En.g, 'A') !== somme(En.d, 'A') || somme(En.g, 'Z') !== somme(En.d, 'Z')) ko(nom + ' : équation nucléaire non équilibrée — ' + t);
      if (noyaux(En.g) === noyaux(En.d)) ko(nom + ' : transformation nucléaire sans changement d\'élément — ' + t);
      att = 2;
    } else {
      var illisible = false, cc = t.split(' → ').map(function (x) { return x.split(' + ').map(function (y) { var m = /^(?:\d+ )?([A-Za-z_\d()]+?)(?:\^\d?[+−])?\((s|l|g|aq)\)$/.exec(y); if (!m) illisible = true; return m ? [m[1], m[2]] : ['', '']; }); });
      if (illisible || cc.length !== 2) { ko(nom + ' : équation illisible — ' + t); continue; }
      function els(a) { var o = {}; a.forEach(function (f) { (f[0].match(/[A-Z][a-z]?/g) || []).forEach(function (x) { o[x] = 1; }); }); return Object.keys(o).sort().join(); }
      function esp(a) { return a.map(function (f) { return f[0]; }).sort().join(); }
      if (els(cc[0]) !== els(cc[1])) ko(nom + ' : les éléments ne sont pas conservés dans une équation non nucléaire — ' + t);
      att = esp(cc[0]) === esp(cc[1]) ? 0 : 1;
      if (att === 0 && (cc[0].length !== 1 || cc[0][0][1] === cc[1][0][1])) ko(nom + ' : une transformation physique doit changer l\'état d\'une seule espèce — ' + t);
      vus[att === 0 ? 'physiques' : 'chimiques'][t] = 1;
    }
    if (CH.length !== 3 || !/physique/.test(CH[0]) || !/chimique/.test(CH[1]) || !/nucléaire/.test(CH[2])) ko(nom + ' : choix — ' + CH.join(' | '));
    if (q.correct !== att) ko(nom + ' : ' + t + ' → ' + CH[att] + ', pas ' + CH[q.correct]);
    if (fin.indexOf(CH[att]) < 0) ko(nom + ' : correction — ' + fin);
    vus.classe[att] = 1;
  } else {
    var Eq = equation(bloc(q), nom); if (!Eq) continue;
    var sA = [somme(Eq.g, 'A'), somme(Eq.d, 'A')], sZ = [somme(Eq.g, 'Z'), somme(Eq.d, 'Z')], inc = Eq.tous.filter(function (x) { return x.inconnu; });
    if (q.famille === 'soddy-vf') {
      if (inc.length) { ko(nom + ' : terme inconnu inattendu'); continue; }
      var okA = sA[0] === sA[1], okZ = sZ[0] === sZ[1];
      verdict(okA && okZ);
      if (!okA && !okZ) ko(nom + ' : deux fautes à la fois');
      if (C[0].indexOf('= ' + sA[0] + ' à gauche') < 0 || C[0].indexOf('= ' + sA[1] + ' à droite') < 0 || C[1].indexOf('= ' + sg(sZ[0]) + ' à gauche') < 0 || C[1].indexOf('= ' + sg(sZ[1]) + ' à droite') < 0) ko(nom + ' : la correction ne donne pas les quatre sommes — ' + Cj);
      if (/non conservé/.test(C[0]) === okA || /non conservé/.test(C[1]) === okZ) ko(nom + ' : la correction se trompe de nombre conservé — ' + Cj);
      if (!okA) vus.faute.A = 1; if (!okZ) vus.faute.Z = 1;
      continue;
    }
    if (q.famille === 'type') {
      if (inc.length || sA[0] !== sA[1] || sZ[0] !== sZ[1]) { ko(nom + ' : équation non équilibrée — ' + bloc(q)); continue; }
      var ty = typeDe(Eq);
      if (CH.length !== 3 || !/désintégration/.test(CH[0]) || !/fusion/.test(CH[1]) || !/fission/.test(CH[2]) || q.correct !== ty) ko(nom + ' : type attendu « ' + CH[ty] + ' » — ' + bloc(q));
      if (ty === 1 && Eq.g.some(function (x) { return x.A > 4; })) ko(nom + ' : une fusion assemble des noyaux légers');
      if (ty === 2 && !(Eq.g.some(function (x) { return x.A > 200; }) && Eq.d.filter(function (x) { return !x.particule; }).length === 2)) ko(nom + ' : une fission casse un noyau lourd en deux');
      if (fin.indexOf(CH[ty]) < 0) ko(nom + ' : correction — ' + fin);
      vus.type[ty] = 1; vus.eq[bloc(q)] = 1;
      continue;
    }
    if (inc.length !== 1 || Eq.g.some(function (x) { return x.inconnu; })) { ko(nom + ' : un seul terme inconnu, parmi les produits, est attendu — ' + bloc(q)); continue; }
    var A = sA[0] - sA[1], Z = sZ[0] - sZ[1];
    if (!(A >= 0) || Z < -1) ko(nom + ' : terme inconnu impossible (A = ' + A + ', Z = ' + Z + ')');
    if (q.famille === 'identifier') {
      var ex = [], re = /([A-Z][a-z]?) \(Z = (\d+)\)/g, r;
      while ((r = re.exec(E))) { ex.push(r[1]); if (Z_TABLE[r[1]] !== +r[2]) ko(nom + ' : l\'extrait donne Z = ' + r[2] + ' pour ' + r[1]); }
      var bons = ex.filter(function (s) { return Z_TABLE[s] === Z; });
      if (ex.length !== 4 || bons.length !== 1 || CH.slice().sort().join() !== ex.slice().sort().join()) { ko(nom + ' : extrait ou choix — ' + E); continue; }
      if (CH[q.correct] !== bons[0]) ko(nom + ' : Z = ' + Z + ' → ' + bons[0] + ', pas ' + CH[q.correct]);
      if (!(A >= Z && A > 0)) ko(nom + ' : noyau impossible');
      if (C[0].indexOf('donc Z = ' + Z + '.') < 0 || C[1].indexOf(bons[0]) < 0 || fin.indexOf('[' + A + '/' + Z + ']' + bons[0]) < 0) ko(nom + ' : correction — ' + Cj);
    } else {
      var v = q.famille === 'trouver-a' ? A : Z, lettre = q.famille === 'trouver-a' ? 'A' : 'Z';
      if (E.indexOf(lettre === 'A' ? 'nombre de masse A de X' : 'nombre de charge Z de X') < 0) ko(nom + ' : question — ' + E);
      if (q.reponse !== v) ko(nom + ' : ' + lettre + ' = ' + v + ', pas ' + q.reponse + ' — ' + bloc(q));
      if (fin !== 'Donc ' + lettre + ' = ' + sg(v) + '.') ko(nom + ' : correction — ' + fin);
      if (C[1].indexOf(lettre) < 0 || C[1].indexOf(' = ') < 0) ko(nom + ' : la correction n\'écrit pas la conservation — ' + C[1]);
      if (!MathsReponse.valide(q, String(v)).ok || MathsReponse.valide(q, String(v + 1)).ok || MathsReponse.valide(q, String(v + 4)).ok) ko(nom + ' : validation de la réponse ' + v);
      if (v < 0) { vus.zNeg++; if (!MathsReponse.valide(q, '−1').ok && !MathsReponse.valide(q, '-1').ok) ko(nom + ' : −1 refusé'); }
      if (v === 0) vus.zNul++;
    }
    vus.eq[bloc(q).replace('[A/Z]X', '?')] = 1;
  }
}
Object.keys(PALIERS).forEach(function (k) { if (!cpt[k]) ko('famille jamais tirée : ' + k); });
if (Object.keys(vus.vf).length !== Object.keys(VF).length) ko('vrai/faux : ' + Object.keys(vus.vf).length + ' affirmations vues sur ' + Object.keys(VF).length);
['notion-vf', 'soddy-vf'].forEach(function (f) { [true, false].forEach(function (v) { if (!vus.verdict[f + v]) ko('verdict jamais vu : ' + f + ' ' + v); }); });
if (Object.keys(vus.part).length !== 4 || Object.keys(vus.type).length !== 3 || Object.keys(vus.classe).length !== 3 || Object.keys(vus.conserve).length !== 3) ko('cas non tous vus (particules, types, classes ou conservations)');
if (!vus.faute.A || !vus.faute.Z) ko('fautes de Soddy : il faut des fautes sur A et sur Z');
if (!vus.zNeg || !vus.zNul) ko('réponses Z = −1 et Z = 0 attendues au moins une fois');
if (Object.keys(vus.eq).length < 40 || Object.keys(vus.physiques).length < 6 || Object.keys(vus.chimiques).length < 6) ko('variété insuffisante : ' + Object.keys(vus.eq).length + ' équations nucléaires, ' + Object.keys(vus.physiques).length + ' physiques, ' + Object.keys(vus.chimiques).length + ' chimiques');

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('La transformation nucléaire : 4000 énoncés relus, équations recomptées — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') + '.');
