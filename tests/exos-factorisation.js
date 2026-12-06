/*
 * Les exercices « Factorisation » (2nde).
 *
 * Chaque expression est relue depuis son LaTeX par un petit analyseur
 * (parenthèses, crochets, carrés, produits implicites) et transformée en
 * fonction de x. QCM : une proposition, et une seule, est égale à l'énoncé
 * pour tout x, c'est celle qui est déclarée juste, et elle est bien un
 * PRODUIT (un seul terme au premier niveau) ; les leurres sont tous
 * différents. À compléter : le nombre annoncé, mis à la place des
 * pointillés, rend l'égalité vraie, et un autre la rend fausse. Vrai/faux :
 * l'égalité montrée est testée numériquement, le verdict et la correction
 * doivent suivre. Toutes les égalités écrites dans la correction sont
 * vérifiées, la dernière ligne porte le résultat en gras. Paliers : pas de
 * parenthèse à factoriser au 1 (facteur commun simple), une parenthèse en
 * commun visible deux fois au 2, les identités au 3, le facteur commun caché
 * au 4.
 */
var window = this;
load('js/alea.js'); load('js/reponse.js');
var G = null; var MathsExos = { register: function (g) { G = g; } }; window.MathsExos = MathsExos;
load('exos/2nde/factorisation.js');

var err = [], cpt = {}; function ko(m) { if (err.length < 15 && err.indexOf(m) < 0) err.push(m); }
function compte(k) { cpt[k] = (cpt[k] || 0) + 1; }
function proche(u, v) { return Math.abs(u - v) < 1e-7; }

/* Du LaTeX à { f, termes, facteurs }. */
function analyse(tex) {
  var s = String(tex).replace(/\\times/g, '×').replace(/\^2/g, '²').replace(/\s/g, ''), i = 0, sommet = { termes: 0, facteurs: 0 };
  if (/[\\{}^]/.test(s)) return null;
  function expr(niveau) {
    var fs = [], signes = [], neg = false;
    if (s[i] === '-') { neg = true; i++; }
    fs.push(terme(niveau)); signes.push(neg ? -1 : 1);
    while (s[i] === '+' || s[i] === '-') { var sgn = s[i] === '-' ? -1 : 1; i++; fs.push(terme(niveau)); signes.push(sgn); }
    if (niveau === 0) sommet.termes = fs.length;
    return function (x) { var t = 0; for (var k = 0; k < fs.length; k++) t += signes[k] * fs[k](x); return t; };
  }
  function debutFacteur() { return i < s.length && /[\dx(\[]/.test(s[i]); }
  function terme(niveau) {
    var fs = [facteur(niveau)], n = 1;
    while (s[i] === '×' || debutFacteur()) { if (s[i] === '×') i++; fs.push(facteur(niveau)); n++; }
    if (niveau === 0 && sommet.facteurs === 0) sommet.facteurs = n + (sommet.carre ? 1 : 0);
    return function (x) { var p = 1; for (var k = 0; k < fs.length; k++) p *= fs[k](x); return p; };
  }
  function facteur(niveau) {
    var f;
    if (s[i] === '(' || s[i] === '[') {
      var ferme = s[i] === '(' ? ')' : ']'; i++;
      f = expr(1);
      if (s[i] !== ferme) throw new Error('parenthèse non fermée');
      i++;
      if (s[i] === '²' && niveau === 0) sommet.carre = true;
    } else if (s[i] === 'x') { i++; f = function (x) { return x; }; }
    else {
      var mm = /^\d+/.exec(s.slice(i));
      if (!mm) throw new Error('caractère inattendu');
      i += mm[0].length; var v = +mm[0]; f = function () { return v; };
    }
    if (s[i] === '²') { i++; var g = f; f = function (x) { return g(x) * g(x); }; }
    return f;
  }
  try { var F = expr(0); return i === s.length ? { f: F, termes: sommet.termes, facteurs: sommet.facteurs } : null; } catch (e) { return null; }
}
var XS = [-2.5, -1, 0, 0.5, 1, 3, 7];
function egaux(f, g) { return XS.every(function (x) { return proche(f(x), g(x)); }); }
/* Toutes les égalités des blocs \( … \) d'une correction doivent être vraies pour tout x. */
function egalites(nom, etapes) {
  var n = 0;
  etapes.forEach(function (e) {
    var re = /\\\((.*?)\\\)/g, mm;
    while ((mm = re.exec(e))) {
      if (mm[1].indexOf('=') < 0) continue;
      var parts = mm[1].split('=').map(analyse);
      if (parts.some(function (a) { return !a; })) { ko(nom + ' : égalité illisible dans la correction : ' + mm[1]); continue; }
      for (var i = 1; i < parts.length; i++) if (!egaux(parts[i].f, parts[0].f)) ko(nom + ' : égalité fausse dans la correction : ' + mm[1]);
      n++;
    }
  });
  return n;
}
var vf = { vrai: 0, faux: 0 }, nbEgalites = 0, reste1 = 0, crochets = 0;

for (var p = 1; p <= 4; p++) for (var g = 0; g < 800; g++) {
  var q = G.genere(MathsAlea(p * 733 + g), p);
  var tout = q.enonce + '|' + (q.tex || '') + '|' + (q.etapes || []).join('|') + '|' + (q.choix || []).join('|') + '|' + (q.indices || []).join('|');
  if (/undefined|NaN|null|\[object|\+ -|- -|\+-|--|\b1x|[^\d]0x|\(\)|\b1\(/.test(tout)) ko('P' + p + ' texte douteux : ' + tout.slice(0, 260));
  if (!q.etapes || q.etapes.length < 3) ko('P' + p + ' correction trop courte');
  if (!q.indices || !q.indices.length) ko('P' + p + ' pas d\'indice');
  if (!q.tex) { ko('P' + p + ' pas d\'expression'); continue; }
  var nom = 'P' + p + ' ' + q.tex;
  var fin = /<b>\\\((.*?)\\\)<\/b>/.exec(q.etapes[q.etapes.length - 1] || '');
  if (!fin) { ko(nom + ' : la dernière ligne ne porte pas le résultat en gras'); continue; }
  nbEgalites += egalites(nom, q.etapes);
  if (/\\times 1\\\)/.test(q.etapes.join('|'))) reste1++;
  if (/\[/.test(q.etapes.join('|'))) crochets++;

  var membres = q.tex.split(' = '), E = analyse(membres[0]);
  if (!E) { ko(nom + ' : expression illisible'); continue; }
  var parentheses = /\(/.test(membres[0]);
  if (p === 1 && parentheses) ko(nom + ' : au palier 1, rien que deux termes simples');
  if (p === 1 && E.termes !== 2) ko(nom + ' : au palier 1, deux termes');
  if (p === 2 && (!parentheses || E.termes !== 2)) ko(nom + ' : au palier 2, deux termes avec une parenthèse en commun');
  if (p === 2) {
    // la parenthèse commune se lit deux fois dans l'énoncé
    var pars = membres[0].match(/\([^()]*\)/g) || [];
    if (!pars.some(function (a, i) { return pars.indexOf(a) !== i; })) ko(nom + ' : au palier 2, le facteur commun est visible deux fois');
  }
  if (p === 3 && (parentheses || (E.termes !== 2 && E.termes !== 3))) ko(nom + ' : au palier 3, une identité développée');
  if (p === 4) {
    var pars4 = membres[0].match(/\([^()]*\)/g) || [];
    if (!/\^2 - \d+$/.test(membres[0]) && pars4.some(function (a, i) { return pars4.indexOf(a) !== i; })) ko(nom + ' : au palier 4, le facteur commun ne doit pas être visible deux fois');
  }

  if (q.type === 'qcm') {
    compte('P' + p + ' qcm');
    if (membres.length !== 1) ko(nom + ' : un QCM ne montre que l\'expression');
    if (q.choix.length !== 4) ko(nom + ' : 4 propositions attendues');
    var justes = [];
    q.choix.forEach(function (c, i) {
      var a = analyse(c.replace(/^\\\(|\\\)$/g, ''));
      if (!a) return ko(nom + ' : proposition illisible ' + c);
      if (egaux(a.f, E.f)) justes.push(i);
      if (i === q.correct && (a.termes !== 1 || a.facteurs < 2)) ko(nom + ' : la bonne réponse n\'est pas un produit : ' + c);
    });
    if (justes.length !== 1 || justes[0] !== q.correct) ko(nom + ' : ' + justes.length + ' proposition(s) juste(s), déclarée ' + q.correct);
    if (q.choix.some(function (c, i) { return q.choix.indexOf(c) !== i; })) ko(nom + ' : deux propositions identiques');
    if ('\\(' + fin[1] + '\\)' !== q.choix[q.correct]) ko(nom + ' : le résultat en gras n\'est pas la bonne proposition');
  } else if (q.type === 'nombre') {
    compte('P' + p + ' nombre');
    if (p !== 1 && p !== 3) ko(nom + ' : « à compléter » réservé aux paliers 1 et 3');
    if (membres.length !== 2 || !/\\ldots/.test(membres[1])) { ko(nom + ' : pointillés attendus à droite'); continue; }
    var bon = analyse(membres[1].replace(/\\ldots/g, String(q.reponse))), autre = analyse(membres[1].replace(/\\ldots/g, String(q.reponse + 1)));
    if (!bon || !autre) { ko(nom + ' : membre de droite illisible'); continue; }
    if (!egaux(bon.f, E.f)) ko(nom + ' : avec ' + q.reponse + ', l\'égalité est fausse');
    if (egaux(autre.f, E.f)) ko(nom + ' : la réponse n\'est pas unique');
    if (bon.termes !== 1) ko(nom + ' : le membre de droite doit être un produit');
    if (+fin[1] !== q.reponse || q.reponse <= 0) ko(nom + ' : le résultat en gras n\'est pas la réponse (positive)');
    if (!MathsReponse.valide(q, String(q.reponse)).ok || MathsReponse.valide(q, String(q.reponse + 1)).ok) ko(nom + ' : validation');
  } else if (q.type === 'vraifaux') {
    compte('P' + p + ' vraifaux');
    if (p !== 2 && p !== 3) ko(nom + ' : les vrai/faux sont aux paliers 2 et 3');
    var Dr = membres.length === 2 && analyse(membres[1]);
    if (!Dr) { ko(nom + ' : second membre illisible'); continue; }
    var vrai = egaux(E.f, Dr.f);
    if ((q.correct === 0) !== vrai) ko(nom + ' : verdict faux');
    if ((/^<b>Vrai/.test(q.etapes[0])) !== vrai || (/^<b>Faux/.test(q.etapes[0])) === vrai) ko(nom + ' : la correction annonce le mauvais verdict');
    vf[vrai ? 'vrai' : 'faux']++;
    // le résultat en gras : la bonne factorisation (P2) ou le développement du membre de droite (P3)
    var F = analyse(fin[1].split('=')[0]);
    if (!F) ko(nom + ' : résultat en gras illisible');
    else if (p === 2 && !egaux(F.f, E.f)) ko(nom + ' : la factorisation donnée en correction est fausse');
    else if (p === 3 && !egaux(F.f, Dr.f)) ko(nom + ' : le développement donné en correction n\'est pas celui du membre de droite');
  } else ko(nom + ' : type inattendu ' + q.type);
}

['P1 qcm', 'P1 nombre', 'P2 qcm', 'P2 vraifaux', 'P3 qcm', 'P3 nombre', 'P3 vraifaux', 'P4 qcm'].forEach(function (k) { if (!cpt[k]) ko('forme jamais tirée : ' + k); });
if (vf.vrai < 60 || vf.faux < 60) ko('vrai/faux déséquilibrés : ' + JSON.stringify(vf));
if (!reste1) ko('le cas « il reste 1 » n\'est jamais expliqué');
if (!crochets) ko('les crochets ne sont jamais écrits');

if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
else print('Factorisation : 3200 énoncés relus et recalculés — ' + Object.keys(cpt).map(function (k) { return cpt[k] + ' ' + k; }).join(', ') +
           ' ; vrai/faux ' + vf.vrai + '/' + vf.faux + ' ; ' + nbEgalites + ' égalités de correction vérifiées.');
