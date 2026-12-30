/*
 * pc-transformation-nucleaire — la transformation nucléaire (leçon 2nde
 * « La transformation nucléaire », fiche A12 du livre de la classe).
 *
 *   P1  le vocabulaire (stable, radioactif, fusion, fission, lois de Soddy)
 *       en vrai/faux, reconnaître une particule à son A et à son Z ;
 *   P2  une équation respecte-t-elle les lois de Soddy ? désintégration,
 *       fusion ou fission ?
 *   P3  trouver le A ou le Z manquant, identifier le noyau ou la particule ;
 *   P4  classer une transformation (physique, chimique, nucléaire) d'après
 *       son équation, dire ce qui s'y conserve.
 *
 * Les équations nucléaires sont écrites avec le symbole et le nombre de
 * masse seulement (« U238 -> Th234 + He4 ») : le nombre de charge vient
 * toujours de la table Z_DE. Le terme à trouver est CALCULÉ par les lois de
 * Soddy.
 */
(function () {
  'use strict';

  var Z_DE = { H: 1, He: 2, B: 5, C: 6, N: 7, O: 8, F: 9, Ne: 10, Na: 11, Si: 14, P: 15, Co: 27, Ni: 28, Kr: 36, Rb: 37, Sr: 38, Y: 39, Zr: 40, Te: 52, I: 53, Xe: 54, Cs: 55, Ba: 56,
               Pb: 82, Bi: 83, Po: 84, Rn: 86, Ra: 88, Th: 90, Pa: 91, U: 92, Np: 93, Pu: 94, Am: 95 };
  var SYMBOLES = Object.keys(Z_DE).sort(function (a, b) { return Z_DE[a] - Z_DE[b]; });
  var PARTICULES = { 'n': { s: 'n', A: 1, Z: 0, nom: 'un neutron' }, 'p': { s: 'p', A: 1, Z: 1, nom: 'un proton' }, 'e-': { s: 'e', A: 0, Z: -1, nom: 'un électron' }, 'e+': { s: 'e', A: 0, Z: 1, nom: 'un positron' } };
  var DESINTEGRATIONS = ['U238 -> Th234 + He4', 'Ra226 -> Rn222 + He4', 'Po210 -> Pb206 + He4', 'Th230 -> Ra226 + He4', 'Pu239 -> U235 + He4', 'Am241 -> Np237 + He4',
                         'C14 -> N14 + e-', 'Co60 -> Ni60 + e-', 'I131 -> Xe131 + e-', 'Cs137 -> Ba137 + e-', 'H3 -> He3 + e-', 'Sr90 -> Y90 + e-', 'Th234 -> Pa234 + e-', 'Bi210 -> Po210 + e-',
                         'P30 -> Si30 + e+', 'F18 -> O18 + e+', 'Na22 -> Ne22 + e+', 'C11 -> B11 + e+', 'O15 -> N15 + e+'];
  var FUSIONS = ['H2 + H3 -> He4 + n', 'H2 + H2 -> He3 + n', 'H1 + H2 -> He3', 'H3 + H3 -> He4 + 2 n'];
  var FISSIONS = ['n + U235 -> Sr94 + Xe140 + 2 n', 'n + U235 -> Kr92 + Ba141 + 3 n', 'n + U235 -> Zr95 + Te138 + 3 n', 'n + U235 -> Rb93 + Cs140 + 3 n', 'n + Pu239 -> Zr103 + Xe134 + 3 n'];

  /* --- Lire et écrire une équation nucléaire ------------------------------ */
  function terme(t) {
    var m = /^(?:(\d+) )?(?:(n|e-|e\+)|([A-Z][a-z]?)(\d+))$/.exec(t), c = m[1] ? +m[1] : 1;
    if (m[2]) { var p = PARTICULES[m[2]]; return { c: c, s: p.s, A: p.A, Z: p.Z, particule: p }; }
    return { c: c, s: m[3], A: +m[4], Z: Z_DE[m[3]] };
  }
  function lire(e, type) { var c = e.split(' -> '); return { g: c[0].split(' + ').map(terme), d: c[1].split(' + ').map(terme), type: type }; }
  function tirer(rnd, sorte) {
    var r = rnd.entier(1, 100), type = sorte || (r <= 55 ? 'desintegration' : r <= 75 ? 'fusion' : 'fission');
    return lire(rnd.choix(type === 'desintegration' ? DESINTEGRATIONS : type === 'fusion' ? FUSIONS : FISSIONS), type);
  }
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function signe(z) { return z < 0 ? '−' + (-z) : String(z); }
  function par(z) { return z < 0 ? '(' + signe(z) + ')' : String(z); }
  function nuc(A, Z, X) {
    return '<span class="mv-nuc" style="display:inline-block;text-align:right;line-height:1.05;vertical-align:middle;font-size:.68em;margin-right:1px"><span style="display:block">' + A + '</span><span style="display:block">' + Z + '</span></span>' + X;
  }
  // inconnu : le terme remplacé par X, avec « A » et/ou « Z » à la place des nombres cachés
  function ecrit(E, inconnu, cacheA, cacheZ) {
    function cote(c) { return c.map(function (t) { return (t.c > 1 ? t.c + ' ' : '') + (t === inconnu ? nuc(cacheA ? 'A' : t.A, cacheZ ? 'Z' : signe(t.Z), cacheA && cacheZ ? 'X' : t.s) : nuc(t.A, signe(t.Z), t.s)); }).join(' + '); }
    return cote(E.g) + ' → ' + cote(E.d);
  }
  function bloc(h) { return '<p style="font-size:1.25em;margin:.6rem 0 .6rem 1rem">' + h + '</p>'; }
  function somme(c, k, sauf) { return c.reduce(function (t, x) { return t + (x === sauf ? 0 : x.c * x[k]); }, 0); }
  function sommeEcrite(c, k, inconnu, lettre) { return c.map(function (t) { return t === inconnu ? lettre : (t.c > 1 ? t.c + ' × ' : '') + (c.length > 1 || t.c > 1 ? par(t[k]) : signe(t[k])); }).join(' + '); }
  function egalite(E, k, inconnu, lettre) { return sommeEcrite(E.g, k, inconnu, lettre) + ' = ' + sommeEcrite(E.d, k, inconnu, lettre); }

  /* ======================================================================= */
  /* P1 — le vocabulaire, les particules                                     */
  /* ======================================================================= */
  var NOTIONS = [
    { q: 'un noyau radioactif est un noyau instable', vrai: true, d: 'Il se décompose spontanément.' },
    { q: 'tous les isotopes d\'un élément sont stables', vrai: false, d: 'Le tritium, isotope de l\'hydrogène, est radioactif.' },
    { q: 'une désintégration radioactive est une transformation spontanée', vrai: true, d: 'Elle se produit sans intervention extérieure.' },
    { q: 'la fusion et la fission sont des réactions nucléaires provoquées', vrai: true, d: 'Un noyau cible est frappé par un projectile.' },
    { q: 'lors d\'une fission, deux noyaux légers s\'assemblent', vrai: false, d: 'C\'est la fusion. Lors d\'une fission, un noyau lourd se casse.' },
    { q: 'dans le Soleil ont lieu des réactions de fusion', vrai: true, d: 'Les étoiles tirent leur énergie de la fusion.' },
    { q: 'dans une centrale nucléaire ont lieu des réactions de fission', vrai: true, d: 'Des noyaux lourds d\'uranium, frappés par des neutrons, se cassent.' },
    { q: 'au cours d\'une réaction nucléaire, les éléments chimiques sont conservés', vrai: false, d: 'Les noyaux changent : les éléments ne sont pas conservés.' },
    { q: 'au cours d\'une réaction nucléaire, le nombre de masse est conservé', vrai: true, d: 'C\'est l\'une des deux lois de Soddy.' },
    { q: 'au cours d\'une réaction nucléaire, le nombre de charge est conservé', vrai: true, d: 'C\'est l\'une des deux lois de Soddy.' },
    { q: 'une réaction nucléaire transforme de l\'énergie nucléaire en énergie thermique et en rayonnement', vrai: true, d: 'C\'est la conversion d\'énergie des étoiles et des centrales.' },
    { q: 'l\'uranium 238 est un noyau stable', vrai: false, d: 'Il est instable : après 14 désintégrations, il aboutit au plomb 206, stable.' }
  ];
  function notion(rnd) {
    var v = rnd.choix(NOTIONS);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d], indices: ['Relis la leçon.'], duree: 30 };
  }
  var NOMS_PART = ['un proton', 'un neutron', 'un électron', 'un positron'];
  function particule(rnd) {
    var P = PARTICULES[rnd.choix(['n', 'p', 'e-', 'e+'])];
    return { famille: 'particule', enonce: p('Dans une équation nucléaire, quelle particule s\'écrit ainsi ?') + bloc(nuc(P.A, signe(P.Z), P.s)), type: 'qcm', choix: NOMS_PART.slice(), correct: NOMS_PART.indexOf(P.nom),
             etapes: ['En haut, le nombre de masse A = ' + P.A + ' : ' + (P.A ? 'c\'est un nucléon.' : 'ce n\'est pas un nucléon.'), 'En bas, le nombre de charge Z = ' + signe(P.Z) + ' : ' + (P.Z > 0 ? 'charge positive.' : P.Z < 0 ? 'charge négative.' : 'pas de charge.'), 'C\'est ' + b(P.nom) + '.'],
             indices: ['Le nombre du haut compte les nucléons, celui du bas la charge.'], duree: 35 };
  }

  /* ======================================================================= */
  /* P2 — les lois de Soddy, le type de réaction                             */
  /* ======================================================================= */
  function soddyVf(rnd) {
    var E = tirer(rnd), juste = rnd.booleen(0.45), quoi = '';
    if (!juste) {
      var noyaux = E.d.filter(function (t) { return !t.particule; }), e = E.d.filter(function (t) { return t.particule && t.A === 0; })[0], n = E.d.filter(function (t) { return t.particule && t.s === 'n' && t.c > 1; })[0];
      var mode = rnd.melange(['A'].concat(e ? ['e'] : []).concat(n ? ['n'] : []))[0];
      if (mode === 'e') { var autre = PARTICULES[e.Z < 0 ? 'e+' : 'e-']; e.Z = autre.Z; e.particule = autre; quoi = 'Z'; }
      else if (mode === 'n') { n.c += rnd.choix([-1, 1]); quoi = 'A'; }
      else { var t = rnd.choix(noyaux); var dA = rnd.choix([-2, -1, 1, 2, 4]); t.A += t.A + dA < 2 * t.Z ? Math.abs(dA) : dA; quoi = 'A'; }
    }
    var okA = somme(E.g, 'A') === somme(E.d, 'A'), okZ = somme(E.g, 'Z') === somme(E.d, 'Z');
    return { famille: 'soddy-vf', enonce: p('On propose l\'équation nucléaire suivante :') + bloc(ecrit(E)) + p('Vrai ou faux : cette équation respecte les lois de conservation (lois de Soddy).'), type: 'vraifaux', correct: okA && okZ ? 0 : 1,
             etapes: ['Nombre de masse : ' + sommeEcrite(E.g, 'A') + ' = ' + somme(E.g, 'A') + ' à gauche, ' + sommeEcrite(E.d, 'A') + ' = ' + somme(E.d, 'A') + ' à droite : ' + (okA ? 'conservé.' : 'non conservé.'),
                      'Nombre de charge : ' + sommeEcrite(E.g, 'Z') + ' = ' + signe(somme(E.g, 'Z')) + ' à gauche, ' + sommeEcrite(E.d, 'Z') + ' = ' + signe(somme(E.d, 'Z')) + ' à droite : ' + (okZ ? 'conservé.' : 'non conservé.'),
                      (okA && okZ ? b('Vrai') : b('Faux')) + ' : ' + (okA && okZ ? 'les deux lois sont respectées.' : 'le nombre de ' + (okA ? 'charge' : 'masse') + ' n\'est pas conservé.')],
             indices: ['Additionne les nombres du haut de chaque côté, puis ceux du bas.', 'N\'oublie pas les coefficients.'], duree: 70 };
  }
  var TYPES = ['une désintégration radioactive (spontanée)', 'une fusion', 'une fission'], CLE_TYPE = ['desintegration', 'fusion', 'fission'];
  function typeReaction(rnd) {
    var E = tirer(rnd, rnd.choix(CLE_TYPE)), k = CLE_TYPE.indexOf(E.type);
    return { famille: 'type', enonce: p('Voici l\'équation d\'une transformation nucléaire :') + bloc(ecrit(E)) + p('Cette transformation est :'), type: 'qcm', choix: TYPES.slice(), correct: k,
             etapes: [['Un seul noyau au départ : il se transforme spontanément en émettant une particule.', 'Deux noyaux légers s\'assemblent en un noyau plus lourd.', 'Un noyau lourd, frappé par un neutron, se casse en deux noyaux plus légers et libère des neutrons.'][k], 'C\'est ' + b(TYPES[k]) + '.'],
             indices: ['Combien y a-t-il de noyaux au départ ?', 'Fusion : des noyaux légers s\'assemblent. Fission : un noyau lourd se casse.'], duree: 45 };
  }

  /* ======================================================================= */
  /* P3 — trouver A, Z, identifier                                           */
  /* ======================================================================= */
  function trouver(rnd, lettre) {
    var E = tirer(rnd), X = rnd.choix(E.d.filter(function (t) { return t.c === 1; })), k = lettre, v = X[k];
    return { famille: lettre === 'A' ? 'trouver-a' : 'trouver-z', enonce: p('On considère l\'équation nucléaire :') + bloc(ecrit(E, X, true, true)) + p('Quel est le ' + b(lettre === 'A' ? 'nombre de masse A' : 'nombre de charge Z') + ' de X ?'),
             type: 'nombre', reponse: v,
             etapes: ['Loi de Soddy : le nombre de ' + (lettre === 'A' ? 'masse' : 'charge') + ' se conserve.', egalite(E, k, X, lettre) + '.', 'Donc ' + b(lettre + ' = ' + signe(v)) + '.'],
             indices: ['Écris la conservation des nombres du ' + (lettre === 'A' ? 'haut' : 'bas') + '.', 'La somme à gauche de la flèche est égale à la somme à droite.'], duree: 70 };
  }
  function identifier(rnd) {
    var E = tirer(rnd), X = rnd.choix(E.d.filter(function (t) { return t.c === 1 && !t.particule; })), i = SYMBOLES.indexOf(X.s);
    // trois voisins dans la classification, comme le ferait un extrait de tableau
    var debut = Math.max(0, Math.min(SYMBOLES.length - 4, i - rnd.entier(0, 3))), extrait = SYMBOLES.slice(debut, debut + 4);
    var choix = rnd.melange(extrait.slice());
    return { famille: 'identifier', enonce: p('On considère l\'équation nucléaire :') + bloc(ecrit(E, X, true, true)) +
               p('Extrait de la classification : ' + extrait.map(function (s) { return s + ' (Z = ' + Z_DE[s] + ')'; }).join(' ; ') + '.') + p('Quel est le symbole du noyau X ?'),
             type: 'qcm', choix: choix, correct: choix.indexOf(X.s),
             etapes: ['Conservation du nombre de charge : ' + egalite(E, 'Z', X, 'Z') + ', donc Z = ' + X.Z + '.', 'L\'élément de numéro atomique ' + X.Z + ' est ' + b(X.s) + '.', 'Conservation du nombre de masse : A = ' + X.A + '. Le noyau est ' + nuc(X.A, X.Z, X.s) + '.'],
             indices: ['C\'est le nombre de charge Z qui donne l\'élément.', 'Écris la conservation des nombres du bas.'], duree: 80 };
  }

  /* ======================================================================= */
  /* P4 — physique, chimique ou nucléaire ?                                  */
  /* ======================================================================= */
  function h(f) { return f.replace(/\^(\d?)([+-])/, function (m, n, s) { return '<sup>' + n + (s === '+' ? '+' : '−') + '</sup>'; }).replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>'); }
  function chimie(e) { return e.split(' -> ').map(function (c) { return c.split(' + ').map(function (t) { var m = /^(?:(\d+) )?(\S+)\((\w+)\)$/.exec(t); return (m[1] ? m[1] + ' ' : '') + h(m[2]) + '(' + m[3] + ')'; }).join(' + '); }).join(' → '); }
  var PHYSIQUES = [['H2O(s) -> H2O(l)', 'la fusion de la glace'], ['H2O(l) -> H2O(g)', 'la vaporisation de l\'eau'], ['CO2(s) -> CO2(g)', 'la sublimation du dioxyde de carbone'], ['I2(s) -> I2(g)', 'la sublimation du diiode'],
                   ['C2H6O(l) -> C2H6O(g)', 'la vaporisation de l\'éthanol'], ['Fe(s) -> Fe(l)', 'la fusion du fer'], ['H2O(g) -> H2O(l)', 'la liquéfaction de la vapeur d\'eau']];
  var CHIMIQUES = ['CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(g)', '2 H2(g) + O2(g) -> 2 H2O(l)', 'C(s) + O2(g) -> CO2(g)', 'Fe(s) + 2 H^+(aq) -> Fe^2+(aq) + H2(g)', 'Cu^2+(aq) + 2 HO^-(aq) -> Cu(OH)2(s)',
                   'N2(g) + 3 H2(g) -> 2 NH3(g)', '2 Mg(s) + O2(g) -> 2 MgO(s)'];
  var CLASSES = ['une transformation physique', 'une transformation chimique', 'une transformation nucléaire'];
  function classer(rnd) {
    var k = rnd.entier(0, 2), eq, et;
    if (k === 0) { eq = chimie(rnd.choix(PHYSIQUES)[0]); et = ['De part et d\'autre de la flèche, on trouve la même espèce chimique : seul son état physique change.']; }
    else if (k === 1) { eq = chimie(rnd.choix(CHIMIQUES)); et = ['Les espèces chimiques ne sont pas les mêmes avant et après.', 'Mais on retrouve les mêmes éléments chimiques des deux côtés.']; }
    else { eq = ecrit(tirer(rnd)); et = ['Les éléments chimiques ne sont pas les mêmes avant et après : les noyaux ont changé.']; }
    return { famille: 'classer', enonce: p('On considère la transformation d\'équation :') + bloc(eq) + p('Cette transformation est :'), type: 'qcm', choix: CLASSES.slice(), correct: k,
             etapes: et.concat(['C\'est ' + b(CLASSES[k]) + '.']),
             indices: ['Compare les réactifs et les produits.', 'Même espèce : physique. Mêmes éléments : chimique. Éléments différents : nucléaire.'], duree: 50 };
  }
  var CONSERVE = [
    ['physique', 'la nature de l\'espèce chimique : seul son état change'],
    ['chimique', 'les éléments chimiques et la charge, mais pas les espèces'],
    ['nucléaire', 'le nombre de masse et le nombre de charge, mais pas les éléments']
  ];
  function conserve(rnd) {
    var k = rnd.entier(0, 2), choix = rnd.melange(CONSERVE.map(function (x) { return x[1]; }));
    return { famille: 'conserve', enonce: p('Qu\'est-ce qui se conserve au cours d\'une transformation ' + b(CONSERVE[k][0]) + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(CONSERVE[k][1]),
             etapes: ['Au cours d\'une transformation ' + CONSERVE[k][0] + ', on conserve ' + b(CONSERVE[k][1]) + '.'],
             indices: ['Physique : même espèce. Chimique : mêmes éléments. Nucléaire : lois de Soddy.'], duree: 40 };
  }

  MathsExos.register({
    id: 'pc-transformation-nucleaire',
    competence: 'pc-transformation-nucleaire',
    level: '2nde',
    titre: 'La transformation nucléaire',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 62 ? notion(rnd) : particule(rnd);
      if (palier === 2) return r <= 60 ? soddyVf(rnd) : typeReaction(rnd);
      if (palier === 3) return r <= 36 ? trouver(rnd, 'A') : r <= 68 ? trouver(rnd, 'Z') : identifier(rnd);
      return r <= 72 ? classer(rnd) : conserve(rnd);
    }
  });
})();
