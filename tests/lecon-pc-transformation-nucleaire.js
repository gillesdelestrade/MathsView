/*
 * La leçon « La transformation nucléaire » (2nde, physique-chimie), montée
 * avec le VRAI JSXGraph (renderer « no »).
 *
 * Chaque équation nucléaire affichée est RELUE terme à terme (coefficient,
 * A, Z, symbole) ; le Z de chaque symbole est confronté à une table écrite
 * ici, et les deux lois de Soddy sont recomptées.
 *   Volet 2 — l'équation de départ contient un terme inconnu ; les lignes
 *   « nombre de masse » et « nombre de charge » sont des égalités vraies,
 *   dont on retire A et Z ; l'équation complétée vérifie les deux lois et
 *   son nouveau terme a bien ce A et ce Z ; particule ou élément nommé
 *   d'après Z ; les éléments changent ; désintégration, fusion ou fission
 *   d'après les réactifs ; résultats attendus écrits ici (carbone 14 →
 *   azote 14, etc.) ; rien n'est donné avant son étape.
 *   Volet 1 — trois isotopes de l'hydrogène : un proton chacun, 0, 1 et 2
 *   neutrons ; deux stables, le tritium radioactif ; à la désintégration un
 *   électron s'éloigne du noyau et un neutron devient un proton ; l'équation
 *   écrite vérifie les lois de Soddy.
 *   Volet 3 — trois transformations ; « espèces conservées » et « éléments
 *   conservés » sont refaits à partir des équations affichées, et le
 *   classement en découle.
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/transformation-nucleaire.js');
if (H.erreurSetup) { print('ÉCHEC'); print('   setup() plante : ' + H.erreurSetup); quit(); }
var board = H.board;
function exp(h) { return String(h).replace(/<span class="mv-nuc"[^>]*><span[^>]*>([^<]*)<\/span><span[^>]*>([^<]*)<\/span><\/span>/g, '[$1/$2]').replace(/<sub>/g, '_').replace(/<br>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function coul(o, cle) { return String(o.visProp[cle]).toLowerCase(); }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) {
    return o.mvRole + ':' + vu(o) + (o.elType === 'point' && vu(o) ? coul(o, 'fillcolor') + '@' + o.X().toFixed(2) + ',' + o.Y().toFixed(2) : '');
  }).join(','), H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function num(t) { return +String(t).replace('−', '-'); }

var Z_TABLE = { H: 1, He: 2, C: 6, N: 7, Si: 14, P: 15, Sr: 38, Xe: 54, Th: 90, U: 92 };
// une équation nucléaire relue : termes { c, A, Z, s, inconnu }
function equation(t, nom) {
  var cotes = String(t).split(' → '); if (cotes.length !== 2) { ko(nom + 'équation illisible : ' + t); return null; }
  var ok = true, out = cotes.map(function (c) { return c.split(' + ').map(function (x) {
    var m = /^(?:(\d+) )?\[(A|\d+)\/(Z|−?\d+)\]([A-Za-z]+)$/.exec(x);
    if (!m) { ok = false; return null; }
    if (m[2] === 'A' || m[3] === 'Z') return { c: 1, inconnu: true };
    var T = { c: m[1] ? +m[1] : 1, A: +m[2], Z: num(m[3]), s: m[4] };
    if (T.s === 'n' ? !(T.A === 1 && T.Z === 0) : T.s === 'e' ? !(T.A === 0 && Math.abs(T.Z) === 1) : Z_TABLE[T.s] !== T.Z) ko(nom + 'le symbole ' + T.s + ' ne va pas avec A = ' + T.A + ', Z = ' + T.Z);
    if (T.s !== 'n' && T.s !== 'e' && !(T.A >= T.Z)) ko(nom + 'A < Z pour ' + T.s);
    return T;
  }); });
  if (!ok) { ko(nom + 'terme illisible dans : ' + t); return null; }
  return { g: out[0], d: out[1] };
}
function somme(c, k) { return c.reduce(function (t, x) { return t + (x.inconnu ? 0 : x.c * x[k]); }, 0); }
function soddy(E) { return somme(E.g, 'A') === somme(E.d, 'A') && somme(E.g, 'Z') === somme(E.d, 'Z'); }
function noyaux(c) { return c.filter(function (x) { return !x.inconnu && x.s !== 'n' && x.s !== 'e'; }).map(function (x) { return x.s; }).sort().join(); }
// une égalité « 1 + 235 = 94 + A + 2 × 1 » évaluée pour une valeur de la lettre
function evalue(expr, lettre, v) {
  return expr.split(' + ').reduce(function (t, x) { var m = /^(?:(\d+) × )?\(?(−?\d+|[AZ])\)?$/.exec(x); if (!m) return NaN; return t + (m[1] ? +m[1] : 1) * (m[2] === lettre ? v : num(m[2])); }, 0);
}

var ATTENDUS = { 'carbone 14': ['[14/7]N', 'desintegration'], 'uranium 238': ['[234/90]Th', 'desintegration'], 'phosphore 30': ['[0/1]e', 'desintegration'], 'fusion': ['[1/0]n', 'fusion'], 'fission': ['[140/54]Xe', 'fission'] };
var volets = H.parClasse('tnu-volet'), eqs = H.parClasse('tnu-equation');
if (volets.length !== 3 || eqs.length < 5) ko('3 volets et au moins 5 équations attendus');
Object.keys(ATTENDUS).forEach(function (k) { if (!eqs.some(function (c) { return c.textContent === k; })) ko('équation absente : ' + k); });

/* --- Volet 2 : écrire une équation nucléaire --------------------------------------------------- */
volets[1].onclick();
var types = {}, particules = 0, elements = 0;
eqs.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[équation ' + lab + '] ', N = H.steps.length;
  if (N !== 6) { ko(nom + '6 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    if ((lu('eq') !== null) !== (n >= 1) || (lu('l-masse') !== null) !== (n >= 2) || (lu('l-charge') !== null) !== (n >= 3) || (lu('l-identite') !== null) !== (n >= 4) || (lu('eq-complete') !== null) !== (n >= 4) || (lu('type') !== null) !== (n >= 5) || (lu('energie') !== null) !== (n >= 5) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('nucleon').length || vus('tr-eq').length || vus('statut').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (n < 4 && !/Lance l'animation/.test(exp(H.panneau()))) ko(nom + 'étape ' + n + ' : le panneau donne la réponse trop tôt');
  }
  H.jouer(N);
  var E0 = equation(lu('eq'), nom), E1 = equation(lu('eq-complete'), nom);
  if (!E0 || !E1) return;
  var inc = E0.g.concat(E0.d).filter(function (x) { return x.inconnu; }), pos = E0.d.map(function (x) { return !!x.inconnu; }).indexOf(true);
  if (inc.length !== 1 || pos < 0 || E0.g.some(function (x) { return x.inconnu; })) { ko(nom + 'un seul terme inconnu, parmi les produits, est attendu'); return; }
  if (!soddy(E1)) ko(nom + 'l\'équation complétée ne respecte pas les lois de Soddy : ' + lu('eq-complete'));
  if (E1.g.length !== E0.g.length || E1.d.length !== E0.d.length || E1.d.some(function (x, i) { return i !== pos && (x.A !== E0.d[i].A || x.Z !== E0.d[i].Z || x.s !== E0.d[i].s || x.c !== E0.d[i].c); })) ko(nom + 'l\'équation complétée a changé d\'autres termes');
  var X = E1.d[pos], A = somme(E0.g, 'A') - somme(E0.d, 'A'), Z = somme(E0.g, 'Z') - somme(E0.d, 'Z');
  if (X.A !== A || X.Z !== Z || X.c !== 1) ko(nom + 'terme trouvé : A = ' + X.A + ', Z = ' + X.Z + ' (attendu ' + A + ', ' + Z + ')');
  var mm = /^Nombre de masse : (.+) = (.+), donc A = (\d+)$/.exec(lu('l-masse')), mc = /^Nombre de charge : (.+) = (.+), donc Z = (−?\d+)$/.exec(lu('l-charge'));
  if (!mm || +mm[3] !== A || evalue(mm[1], 'A', A) !== evalue(mm[2], 'A', A) || evalue(mm[1], 'A', A) !== somme(E1.g, 'A') || !/A/.test(mm[2])) ko(nom + 'ligne du nombre de masse : ' + lu('l-masse'));
  if (!mc || num(mc[3]) !== Z || evalue(mc[1], 'Z', Z) !== evalue(mc[2], 'Z', Z) || evalue(mc[1], 'Z', Z) !== somme(E1.g, 'Z') || !/Z/.test(mc[2])) ko(nom + 'ligne du nombre de charge : ' + lu('l-charge'));
  var id = lu('l-identite');
  if (X.s === 'n' || X.s === 'e') { particules++; if (!new RegExp('^A = ' + A + ' et Z = ' + String(Z).replace('-', '−') + ' : c\'est un ' + (X.s === 'n' ? 'neutron' : Z < 0 ? 'électron' : 'positron') + '\\.$').test(id)) ko(nom + 'identité : ' + id); }
  else { elements++; if (id.indexOf('Z = ' + Z + ' : c\'est ') !== 0 || id.indexOf(', ' + X.s + '.') < 0) ko(nom + 'identité : ' + id); }
  if (noyaux(E1.g) === noyaux(E1.d)) ko(nom + 'les éléments devraient changer');
  var type = E1.g.length === 1 ? 'desintegration' : E1.g.some(function (x) { return x.s === 'n'; }) ? 'fission' : 'fusion', T = lu('type');
  types[type] = 1;
  if (type === 'desintegration' ? !/^Désintégration spontanée : .* est radioactif\.$/.test(T) : type === 'fusion' ? !/^Fusion \(provoquée\).*étoiles/.test(T) : !/^Fission \(provoquée\).*centrales/.test(T)) ko(nom + 'type : ' + T);
  if (type === 'fission' && !(somme(E1.d.filter(function (x) { return x.s === 'n'; }), 'A') > 1 && E1.g.some(function (x) { return x.A > 200; }))) ko(nom + 'une fission casse un noyau lourd et libère plusieurs neutrons');
  if (type === 'fusion' && E1.g.some(function (x) { return x.A > 4; })) ko(nom + 'une fusion assemble des noyaux légers');
  var att = ATTENDUS[lab];
  if (att && (lu('eq-complete').split(' → ')[1].split(' + ')[pos] !== att[0] || type !== att[1])) ko(nom + 'attendu ' + att[0] + ' (' + att[1] + '), trouvé ' + lu('eq-complete'));
  if (!/énergie thermique et en rayonnement/.test(lu('energie'))) ko(nom + 'conversion d\'énergie : ' + lu('energie'));
  rejeu(nom, 3); rejeu(nom, N);
});
if (!types.desintegration || !types.fusion || !types.fission || !particules || !elements) ko('volet 2 : il faut une désintégration, une fusion, une fission, une particule et un noyau à trouver');

/* --- Volet 1 : stables ou radioactifs ------------------------------------------------------------- */
volets[0].onclick();
(function () {
  var nom = '[stabilité] ', N = H.steps.length;
  if (N !== 5) { ko(nom + '5 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var S = vus('statut').map(function (s) { return s.mvI; }).sort().join();
    if ((vus('nucleon').length > 0) !== (n >= 1) || S !== ['', '', '0,1', '0,1,2', '0,1,2', '0,1,2'][n] || (vus('emis').length > 0) !== (n >= 4) || (lu('desint') !== null) !== (n >= 4) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : un élément arrive trop tôt ou trop tard');
    if (vus('eq').length || vus('tr-eq').length) ko(nom + 'un élément d\'un autre volet est visible');
  }
  H.jouer(3);
  var rougeP = null;
  [0, 1, 2].forEach(function (i) {
    var Nn = vus('nucleon').filter(function (p) { return p.mvI === i; }), P = Nn.filter(function (p) { return p.mvType === 'p'; }), Ne = Nn.filter(function (p) { return p.mvType === 'n'; });
    var notation = exp(role('iso-notation').filter(function (t) { return t.mvI === i; })[0].plaintext), statut = exp(role('statut').filter(function (t) { return t.mvI === i; })[0].plaintext);
    if (P.length !== 1 || Ne.length !== i) ko(nom + 'isotope n° ' + (i + 1) + ' : ' + P.length + ' proton(s), ' + Ne.length + ' neutron(s)');
    if (notation !== '[' + (i + 1) + '/1]H') ko(nom + 'isotope n° ' + (i + 1) + ' : notation ' + notation);
    if (i < 2 ? statut !== 'stable' : !/instable : radioactif/.test(statut)) ko(nom + 'isotope n° ' + (i + 1) + ' : ' + statut);
    if (P.length && Ne.length && coul(P[0], 'fillcolor') === coul(Ne[0], 'fillcolor')) ko(nom + 'protons et neutrons doivent avoir deux couleurs');
    if (P.length) rougeP = coul(P[0], 'fillcolor');
    Nn.forEach(function (a) { Nn.forEach(function (c) { if (a !== c && Math.abs(a.X() - c.X()) < 1 && Math.abs(a.Y() - c.Y()) < 1) ko(nom + 'deux nucléons superposés'); }); });
  });
  // la désintégration : l'électron s'éloigne du noyau de tritium, un neutron devient un proton
  var T3 = role('nucleon').filter(function (p) { return p.mvI === 2; }), cx = T3.reduce(function (t, p) { return t + p.X(); }, 0) / 3, cy = T3.reduce(function (t, p) { return t + p.Y(); }, 0) / 3, e = role('emis')[0], dAvant = -1;
  [0, 0.3, 0.7, 1].forEach(function (p) {
    H.steps[3].step(p);
    var d = Math.sqrt(Math.pow(e.X() - cx, 2) + Math.pow(e.Y() - cy, 2));
    if (d < dAvant + 5 && p > 0) ko(nom + 'l\'électron émis ne s\'éloigne pas du noyau');
    if (p === 0 && d > 30) ko(nom + 'l\'électron émis doit partir du noyau');
    if (!(e.X() > 20 && e.X() < 620 && e.Y() > 150 && e.Y() < 420)) ko(nom + 'l\'électron émis sort de la figure');
    if (p < 1 && T3.filter(function (q) { return coul(q, 'fillcolor') === rougeP; }).length !== 1) ko(nom + 'le noyau change avant la fin de la désintégration');
    dAvant = d;
  });
  H.jouer(4);
  if (T3.filter(function (q) { return coul(q, 'fillcolor') === rougeP; }).length !== 2) ko(nom + 'après la désintégration, le noyau doit compter 2 protons et 1 neutron');
  var Ed = equation(lu('desint').split(' : ')[0], nom);
  if (!Ed || !soddy(Ed) || lu('desint').indexOf('[3/1]H → [3/2]He + [0/−1]e') !== 0) ko(nom + 'équation de désintégration du tritium : ' + lu('desint'));
  if (!/émis un électron/.test(exp(H.panneau())) || !/hélium 3/.test(exp(H.panneau()))) ko(nom + 'panneau : ' + exp(H.panneau()));
  rejeu(nom, 3); rejeu(nom, N);
})();

/* --- Volet 3 : physique, chimique ou nucléaire ? ---------------------------------------------------- */
volets[2].onclick();
(function () {
  var nom = '[identifier] ', N = H.steps.length;
  if (N !== 4) { ko(nom + '4 étapes attendues'); return; }
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    if (vus('tr-eq').length !== Math.min(n, 3) || vus('tr-nom').length !== Math.min(n, 3) || vus('tr-esp').length !== Math.min(n, 3) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    if (vus('eq').length || vus('nucleon').length) ko(nom + 'un élément d\'un autre volet est visible');
  }
  var vusTypes = {};
  [0, 1, 2].forEach(function (k) {
    function de(r) { return exp(role(r).filter(function (o) { return o.mvK === k; })[0].plaintext); }
    var t = de('tr-eq'), type = de('tr-nom'), esp = de('tr-esp'), el = de('tr-el'), memesEsp, memesEl;
    if (/\[/.test(t)) {
      var E = equation(t, nom); if (!E) return;
      if (!soddy(E)) ko(nom + 'l\'équation nucléaire ne respecte pas les lois de Soddy');
      memesEsp = false; memesEl = noyaux(E.g) === noyaux(E.d);
    } else {
      var c = t.split(' → ').map(function (x) { return x.split(' + ').map(function (y) { var m = /^(?:\d+ )?([A-Za-z_\d]+)\((s|l|g|aq)\)$/.exec(y); if (!m) ko(nom + 'espèce illisible : ' + y); return m ? m[1] : ''; }); });
      function els(a) { var o = {}; a.forEach(function (f) { (f.match(/[A-Z][a-z]?/g) || []).forEach(function (x) { o[x] = 1; }); }); return Object.keys(o).sort().join(); }
      memesEsp = c[0].slice().sort().join() === c[1].slice().sort().join(); memesEl = els(c[0]) === els(c[1]);
      if (memesEsp && t.split(' → ')[0] === t.split(' → ')[1]) ko(nom + 'une transformation physique doit changer l\'état');
    }
    var att = memesEsp ? 'Physique' : memesEl ? 'Chimique' : 'Nucléaire';
    if (esp !== (memesEsp ? 'OUI' : 'NON') || el !== (memesEl ? 'OUI' : 'NON')) ko(nom + t + ' : espèces ' + esp + ', éléments ' + el);
    if (type !== att) ko(nom + t + ' : classée ' + type + ' au lieu de ' + att);
    vusTypes[att] = 1;
  });
  if (Object.keys(vusTypes).length !== 3) ko(nom + 'les trois types de transformation doivent être présents');
  var pn = exp(H.panneau());
  if (!/physique/.test(pn) || !/chimique/.test(pn) || !/nucléaire/.test(pn)) ko(nom + 'panneau : ' + pn);
  rejeu(nom, 2); rejeu(nom, N);
})();

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('La transformation nucléaire : ' + eqs.length + ' équations complétées par les lois de Soddy et recomptées, isotopes de l\'hydrogène et désintégration du tritium vérifiés, 3 transformations classées, rejeu vérifié.');
