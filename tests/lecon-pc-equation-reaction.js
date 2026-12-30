/*
 * La leçon « Équilibrer une équation de réaction » (2nde, physique-chimie),
 * montée avec le VRAI JSXGraph (renderer « no »).
 *
 * L'équation affichée est RELUE terme à terme (coefficient, formule, charge,
 * état) et ses atomes recomptés avec un lecteur de formules écrit ici ; les
 * coefficients attendus viennent d'une table du contrôle, alors que la leçon
 * les calcule en suivant son plan d'équilibrage.
 *   Volet 1 — l'équation affichée est équilibrée, à coefficients entiers
 *   premiers entre eux, ceux de la table ; réactifs et produits listés sont
 *   ceux de gauche et de droite ; coefficients, états et espèces
 *   spectatrices arrivent chacun à leur étape.
 *   Volet 2 — une ligne par élément (plus la charge s'il y a des ions),
 *   dévoilée une à une ; chaque calcul « coef × nombre » est réévalué et
 *   confronté au recompte ; tout est coché.
 *   Volet 3 — départ sans coefficient ; à chaque étape les formules sont
 *   intactes, les totaux affichés sont ceux du recompte, la coche dit vrai,
 *   l'élément traité est équilibré ; un coefficient fractionnaire entraîne
 *   une multiplication, annoncée avec le bon facteur ; l'arrivée est celle
 *   de la table (hexane : 2, 19, 12, 14).
 * Rejeu à l'identique.
 */
load('tests/lecon-pc-grandeurs-decor.js');
var err = [];
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
var H = monter('lessons/pc/2nde/equation-reaction.js');
if (H.erreurSetup) ko('setup() plante : ' + H.erreurSetup);
var board = H.board;
function exp(h) { return String(h).replace(/<sup>/g, '^').replace(/<sub>/g, '_').replace(/<[^>]+>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/\s+/g, ' ').trim(); }
function role(r) { return board.objectsList.filter(function (o) { return o.mvRole === r; }); }
function vu(o) { var v = o.visProp.visible; return typeof v === 'function' ? v() : !!v; }
function vus(r) { return role(r).filter(vu); }
function lu(r) { var o = role(r)[0]; return o && vu(o) ? exp(o.plaintext) : null; }
function etat() {
  return [H.panneau(), board.objectsList.filter(function (o) { return o.mvRole; }).map(function (o) { return o.mvRole + ':' + vu(o) + (o.mvRole === 'row-ok' ? String(o.visProp.color) : ''); }).join(','),
          H.textes().map(function (t) { return t.t + '@' + t.x.toFixed(3) + ',' + t.y.toFixed(3); }).join('|')].join('§');
}
function rejeu(nom, n) { H.jouer(n); var e1 = etat(); H.jouer(n); if (etat() !== e1) ko(nom + 'le rejeu ne redonne pas le même écran'); }
function val(t) { t = String(t).replace('−', '-').replace('+', ''); var p = t.split('/'); return p.length === 2 ? +p[0] / +p[1] : +t; }
function pres(a, b) { return Math.abs(a - b) < 1e-9; }

// le lecteur de formules du contrôle : « C_6H_14 », « Cu(OH)_2 »
function atomes(f) {
  var at = {}, i = 0;
  function nombre() { var m = /^_(\d+)/.exec(f.slice(i)); if (!m) return 1; i += m[0].length; return +m[1]; }
  while (i < f.length) {
    if (f.charAt(i) === '(') {
      var fin = f.indexOf(')', i), dedans = atomes(f.slice(i + 1, fin)); i = fin + 1;
      var k = nombre(); Object.keys(dedans).forEach(function (e) { at[e] = (at[e] || 0) + dedans[e] * k; });
    } else {
      var m = /^[A-Z][a-z]?/.exec(f.slice(i)); if (!m) return null;
      i += m[0].length; var n = nombre(); at[m[0]] = (at[m[0]] || 0) + n;
    }
  }
  return at;
}
// l'équation relue : { g: [termes], d: [termes] }, terme = { c, f, q, etat, at }
function equation(t) {
  var cotes = String(t).split(' → '); if (cotes.length !== 2) return null;
  var ok = true, out = cotes.map(function (c) {
    return c.split(' + ').map(function (x) {
      var m = /^(?:(\d+(?:\/\d+)?) )?(.+?)(?:\^(\d?)([+−]))?\((s|l|g|aq)\)$/.exec(x);
      if (!m || !atomes(m[2])) { ok = false; return null; }
      return { c: m[1] ? val(m[1]) : 1, ecrit: m[1] || '', f: m[2], q: m[4] ? (m[3] ? +m[3] : 1) * (m[4] === '+' ? 1 : -1) : 0, etat: m[5], at: atomes(m[2]) };
    });
  });
  return ok ? { g: out[0], d: out[1] } : null;
}
function compte(cote, el) { return cote.reduce(function (t, x) { return t + x.c * (el === 'charge' ? x.q : (x.at[el] || 0)); }, 0); }
function elements(eq) { var L = []; eq.g.concat(eq.d).forEach(function (x) { Object.keys(x.at).forEach(function (k) { if (L.indexOf(k) < 0) L.push(k); }); }); if (eq.g.concat(eq.d).some(function (x) { return x.q; })) L.push('charge'); return L; }
function pgcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a; }
var NOMS = { C: 'carbone', H: 'hydrogène', O: 'oxygène', Fe: 'fer', Cu: 'cuivre' };

// pastille → coefficients attendus (réactifs puis produits) et formules
var T = { 'hexane': [[2, 19, 12, 14], 'C_6H_14 O_2 CO_2 H_2O'], 'méthane': [[1, 2, 1, 2], 'CH_4 O_2 CO_2 H_2O'], 'éthane': [[2, 7, 4, 6], 'C_2H_6 O_2 CO_2 H_2O'], 'propane': [[1, 5, 3, 4], 'C_3H_8 O_2 CO_2 H_2O'],
          'éthanol': [[1, 3, 2, 3], 'C_2H_6O O_2 CO_2 H_2O'], 'fer + acide': [[1, 2, 1, 1], 'Fe H Fe H_2'], 'Cu²⁺ + HO⁻': [[1, 2, 1], 'Cu HO Cu(OH)_2'] };

var volets = H.parClasse('eqr-volet'), eqs = H.parClasse('eqr-equation');
if (volets.length !== 3 || eqs.length < 6) ko('3 volets et au moins 6 équations attendus');
eqs.forEach(function (c) { if (!T[c.textContent]) ko('équation sans entrée dans la table du contrôle : ' + c.textContent); });
function finale(nom, lab, eq) {
  var tous = eq.g.concat(eq.d), cs = tous.map(function (x) { return x.c; });
  if (cs.join() !== T[lab][0].join()) ko(nom + 'coefficients ' + cs.join(', ') + ' au lieu de ' + T[lab][0].join(', '));
  if (tous.map(function (x) { return x.f; }).join(' ') !== T[lab][1]) ko(nom + 'formules : ' + tous.map(function (x) { return x.f; }).join(' '));
  if (cs.some(function (c) { return c !== Math.round(c); }) || cs.reduce(pgcd) !== 1) ko(nom + 'les coefficients doivent être entiers et premiers entre eux');
  if (tous.some(function (x) { return x.ecrit === '1'; })) ko(nom + 'le coefficient 1 ne s\'écrit pas');
  elements(eq).forEach(function (el) { if (!pres(compte(eq.g, el), compte(eq.d, el))) ko(nom + 'l\'équation affichée n\'est pas équilibrée en ' + el); });
}

/* --- Volet 1 : lire une équation -------------------------------------------------------- */
volets[0].onclick();
var n1 = 0, avecIons = 0;
eqs.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[lire ' + lab + '] ', N = H.steps.length;
  if (N !== 7) { ko(nom + '7 étapes attendues, ' + N + ' trouvées'); return; }
  n1++;
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var E = lu('equation');
    if ((E !== null) !== (n >= 1) || (lu('v1-reactifs') !== null) !== (n >= 2) || (lu('v1-produits') !== null) !== (n >= 3) || (lu('v1-coefs') !== null) !== (n >= 4) ||
        (lu('v1-etats') !== null) !== (n >= 5) || (lu('v1-spect') !== null) !== (n >= 6) || (lu('ligne1') !== null) !== (n === N)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    if (vus('row-el').length || vus('step').length || vus('mult').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (E === null) continue;
    var eq = equation(E); if (!eq) { ko(nom + 'équation illisible : ' + E); continue; }
    finale(nom, lab, eq);
    if (n >= 2 && lu('v1-reactifs') !== 'À gauche, les réactifs (consommés) : ' + eq.g.map(function (x) { return x.f + (x.q ? '^' + (Math.abs(x.q) > 1 ? Math.abs(x.q) : '') + (x.q > 0 ? '+' : '−') : ''); }).join(', ')) ko(nom + 'réactifs : ' + lu('v1-reactifs'));
    if (n >= 3 && lu('v1-produits') !== 'À droite, les produits (formés) : ' + eq.d.map(function (x) { return x.f + (x.q ? '^' + (Math.abs(x.q) > 1 ? Math.abs(x.q) : '') + (x.q > 0 ? '+' : '−') : ''); }).join(', ')) ko(nom + 'produits : ' + lu('v1-produits'));
    if (n >= 4 && lu('v1-coefs').indexOf('Coefficients stœchiométriques : ' + T[lab][0].join(', ')) !== 0) ko(nom + 'coefficients : ' + lu('v1-coefs'));
    if (n >= 4 && (T[lab][0].indexOf(1) >= 0) !== /le 1 ne s'écrit pas/.test(lu('v1-coefs'))) ko(nom + 'la remarque sur le coefficient 1 est mal placée');
    if (n >= 5) eq.g.concat(eq.d).forEach(function (x) { if (lu('v1-etats').indexOf('(' + x.etat + ') ') < 0) ko(nom + 'l\'état (' + x.etat + ') n\'est pas expliqué'); });
    if (n >= 5 && /\(aq\)|\(s\)|\(l\)|\(g\)/g.exec(lu('v1-etats')) && lu('v1-etats').split('(').length - 1 !== eq.g.concat(eq.d).map(function (x) { return x.etat; }).filter(function (x, i, t) { return t.indexOf(x) === i; }).length) ko(nom + 'des états absents de l\'équation sont cités');
    var pn = exp(H.panneau());
    if ((pn.indexOf(' donnent ') >= 0) !== (n >= 4)) ko(nom + 'étape ' + n + ' : la lecture du panneau arrive trop tôt ou trop tard');
    if (n >= 4 && pn.indexOf(eq.g.map(function (x) { return x.c + ' ' + x.f + (x.q ? '^' + (Math.abs(x.q) > 1 ? Math.abs(x.q) : '') + (x.q > 0 ? '+' : '−') : ''); }).join(' et ') + ' donnent ') < 0) ko(nom + 'le panneau ne lit pas l\'équation : ' + pn.slice(-90));
  }
  if (equation(lu('equation')).g.concat(equation(lu('equation')).d).some(function (x) { return x.q; })) { avecIons++; if (!/spectateurs/.test(lu('v1-spect'))) ko(nom + 'les ions spectateurs ne sont pas mentionnés'); }
  rejeu(nom, 3); rejeu(nom, N);
});
if (avecIons < 2) ko('il faut au moins deux équations avec des ions');

/* --- Volet 2 : compter les atomes -------------------------------------------------------- */
volets[1].onclick();
var n2 = 0;
eqs.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[compter ' + lab + '] ';
  H.jouer(1);
  var eq = equation(lu('equation') || ''); if (!eq) { ko(nom + 'équation illisible'); return; }
  var els = elements(eq), N = H.steps.length;
  if (N !== els.length + 2) { ko(nom + (els.length + 2) + ' étapes attendues, ' + N + ' trouvées'); return; }
  n2++;
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var R = vus('row-el').sort(function (a, b) { return a.mvRow - b.mvRow; }), attendu = Math.max(0, Math.min(n - 1, els.length));
    if (R.length !== attendu || vus('row-g').length !== attendu || vus('row-d').length !== attendu || vus('row-ok').length !== attendu) { ko(nom + 'étape ' + n + ' : ' + R.length + ' lignes au lieu de ' + attendu); continue; }
    if ((lu('ligne1') !== null) !== (n === N) || (vus('tete-g').length === 1) !== (attendu > 0)) ko(nom + 'étape ' + n + ' : en-têtes ou bilan mal venus');
    if (vus('v1-reactifs').length || vus('step').length) ko(nom + 'un élément d\'un autre volet est visible');
    R.forEach(function (r, i) {
      var el = els[i], g = exp(role('row-g').filter(function (o) { return o.mvRow === i; })[0].plaintext), d = exp(role('row-d').filter(function (o) { return o.mvRow === i; })[0].plaintext);
      var okk = role('row-ok').filter(function (o) { return o.mvRow === i; })[0];
      if (exp(r.plaintext) !== (el === 'charge' ? 'charge' : el + ' · ' + NOMS[el])) ko(nom + 'ligne ' + (i + 1) + ' : ' + exp(r.plaintext));
      [[g, eq.g], [d, eq.d]].forEach(function (x) {
        var parts = x[0].split(' = '), tot = val(parts[parts.length - 1]), att = compte(x[1], el);
        if (!pres(tot, att)) ko(nom + el + ' : total ' + x[0] + ' au lieu de ' + att);
        if (parts.length === 2) {
          var somme = parts[0].split(' + ').reduce(function (t, pr) { var mm = /^(\d+) × \(?([+−]?\d+)\)?$/.exec(pr); if (!mm) { ko(nom + el + ' : produit illisible — ' + pr); return NaN; } return t + (+mm[1]) * val(mm[2]); }, 0);
          if (!pres(somme, tot)) ko(nom + el + ' : le calcul ' + x[0] + ' est faux');
          var nbTermes = x[1].filter(function (t2) { return el === 'charge' ? t2.q : t2.at[el]; }).length;
          if (parts[0].split(' + ').length !== nbTermes) ko(nom + el + ' : ' + parts[0] + ' ne compte pas ' + nbTermes + ' espèces');
        } else if (att !== 0) ko(nom + el + ' : le calcul n\'est pas détaillé — ' + x[0]);
      });
      if (exp(okk.plaintext) !== '✓') ko(nom + el + ' : la ligne n\'est pas cochée');
    });
  }
  if (!/équilibrée/.test(lu('ligne1')) || (els.indexOf('charge') >= 0) !== /charge/.test(lu('ligne1'))) ko(nom + 'bilan : ' + lu('ligne1'));
  rejeu(nom, 3); rejeu(nom, N);
});

/* --- Volet 3 : équilibrer pas à pas ------------------------------------------------------ */
volets[2].onclick();
var n3 = 0, avecFraction = 0, sansFraction = 0;
eqs.forEach(function (chip) {
  chip.onclick();
  var lab = chip.textContent, nom = '[équilibrer ' + lab + '] ', N = H.steps.length, formules = null, fractionVue = false, multVu = -1, prec = null;
  if (N < 4) { ko(nom + 'trop peu d\'étapes'); return; }
  n3++;
  for (var n = 0; n <= N; n++) {
    H.jouer(n);
    var E = lu('equation');
    if ((E !== null) !== (n >= 1) || (lu('ligne1') !== null) !== (n === N) || (lu('verif') !== null) !== (n >= N - 1)) ko(nom + 'étape ' + n + ' : une ligne arrive trop tôt ou trop tard');
    if (n < N - 1 && exp(H.panneau()).indexOf('→') >= 0) ko(nom + 'étape ' + n + ' : le panneau donne l\'équation équilibrée trop tôt');
    if (vus('v1-reactifs').length) ko(nom + 'un élément d\'un autre volet est visible');
    if (E === null) continue;
    var eq = equation(E); if (!eq) { ko(nom + 'équation illisible : ' + E); continue; }
    var tous = eq.g.concat(eq.d), f = tous.map(function (x) { return x.f + '^' + x.q + x.etat; }).join(' '), els = elements(eq);
    if (formules && f !== formules) ko(nom + 'étape ' + n + ' : une formule a été modifiée');
    formules = f;
    if (n === 1 && (tous.some(function (x) { return x.ecrit; }) || !/sans coefficient/.test(lu('step')))) ko(nom + 'le départ doit être sans coefficient');
    // le compteur dit vrai
    var R = vus('row-el');
    if (R.length !== els.length) { ko(nom + 'étape ' + n + ' : ' + R.length + ' lignes au compteur'); continue; }
    var toutOk = true;
    els.forEach(function (el, i) {
      var g = exp(role('row-g').filter(function (o) { return o.mvRow === i; })[0].plaintext), d = exp(role('row-d').filter(function (o) { return o.mvRow === i; })[0].plaintext), okk = role('row-ok').filter(function (o) { return o.mvRow === i; })[0];
      var ag = compte(eq.g, el), ad = compte(eq.d, el), eg = pres(ag, ad);
      if (!pres(val(g), ag) || !pres(val(d), ad)) ko(nom + 'étape ' + n + ', ' + el + ' : compteur ' + g + ' | ' + d + ' au lieu de ' + ag + ' | ' + ad);
      if ((exp(okk.plaintext) === '✓') !== eg || !/^[✓✗]$/.test(exp(okk.plaintext))) ko(nom + 'étape ' + n + ', ' + el + ' : la coche ne dit pas vrai');
      if (!eg) toutOk = false;
    });
    var aFraction = tous.some(function (x) { return x.c !== Math.round(x.c); }), M = lu('mult'), S = lu('step');
    if (aFraction) fractionVue = true;
    if (M !== null && multVu < 0) {
      multVu = n;
      var mm = /on multiplie tous les coefficients par (\d+)\.$/.exec(M);
      if (!prec || !mm || !tous.every(function (x, i) { return pres(x.c, prec[i] * +mm[1]); })) ko(nom + 'la multiplication annoncée (' + M + ') n\'est pas celle faite');
      if (aFraction || !prec.some(function (c) { return c !== Math.round(c); })) ko(nom + 'la multiplication doit suivre une fraction et la faire disparaître');
      prec.forEach(function (c, i) { if (c !== Math.round(c) && M.indexOf(tous[i].ecrit ? String(Math.round(c * 2)) + '/2' : '') < 0 && M.indexOf('/') < 0) ko(nom + 'la fraction n\'est pas citée : ' + M); });
    }
    // une étape d'élément : l'élément cité est équilibré, un seul coefficient a changé
    var ms = /^([A-Zé][a-zéè]+) : il en faut (\S+) de chaque côté → coefficient (\S+) devant (\S+)\.$/.exec(S || '');
    if (n >= 2 && n < N - 1 && M === null) {
      if (!ms) { ko(nom + 'étape ' + n + ' : explication illisible — ' + S); }
      else {
        var el = Object.keys(NOMS).filter(function (k) { return NOMS[k] === ms[1].toLowerCase(); })[0];
        if (!el || !pres(compte(eq.g, el), compte(eq.d, el)) || !pres(compte(eq.g, el), val(ms[2]))) ko(nom + 'étape ' + n + ' : ' + ms[1] + ' n\'est pas équilibré à ' + ms[2]);
        var change = tous.filter(function (x, i) { return !pres(x.c, prec[i]); });
        if (change.length > 1) ko(nom + 'étape ' + n + ' : plusieurs coefficients changent à la fois');
        var cible = tous.filter(function (x) { return x.f + (x.q ? '^' + (Math.abs(x.q) > 1 ? Math.abs(x.q) : '') + (x.q > 0 ? '+' : '−') : '') === ms[4]; })[0];
        if (!cible || !pres(cible.c, val(ms[3])) || (change.length && change[0] !== cible)) ko(nom + 'étape ' + n + ' : le coefficient annoncé (' + ms[3] + ' devant ' + ms[4] + ') n\'est pas celui de l\'équation');
      }
    }
    if (n >= N - 1) { finale(nom, lab, eq); if (!toutOk) ko(nom + 'à l\'arrivée, tout doit être coché'); }
    if (n === 1 && toutOk) ko(nom + 'le départ est déjà équilibré : rien à montrer');
    prec = tous.map(function (x) { return x.c; });
  }
  if (fractionVue !== (multVu >= 0)) ko(nom + 'fraction et multiplication ne vont pas ensemble');
  if (fractionVue) avecFraction++; else sansFraction++;
  if (lu('ligne1') !== 'Équation équilibrée : ' + T[lab][0].join(', ') + '.') ko(nom + 'bilan : ' + lu('ligne1'));
  if (exp(H.panneau()).indexOf(lu('equation')) < 0) ko(nom + 'le panneau ne reprend pas l\'équation équilibrée');
  rejeu(nom, 3); rejeu(nom, N);
});
if (avecFraction < 2 || sansFraction < 2) ko('volet 3 : il faut des équilibrages avec et sans fraction (' + avecFraction + ' / ' + sansFraction + ')');

H.sain('leçon', ko);
if (erreursConsole.length) ko('console.error : ' + erreursConsole[0]);
if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('   ' + e); }); }
else print('Équilibrer une équation de réaction : ' + n1 + ' équations lues, ' + n2 + ' recomptées atome par atome, ' + n3 + ' équilibrées pas à pas (' + avecFraction + ' avec fraction), rejeu vérifié.');
