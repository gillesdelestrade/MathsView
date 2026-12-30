/*
 * pc-equation-reaction — équilibrer une équation de réaction (leçon 2nde
 * « Équilibrer une équation de réaction », fiche A10 (1) du livre de la classe).
 *
 *   P1  réactif ou produit, compter les atomes d'un élément dans « 3 CO2 »,
 *       des vrai/faux de vocabulaire ;
 *   P2  l'équation est-elle équilibrée ? (une équation juste, ou la même avec
 *       un coefficient faussé), compter un élément d'un côté de l'équation ;
 *   P3  trouver le coefficient manquant, des vrai/faux sur la méthode ;
 *   P4  choisir l'équation équilibrée d'une combustion complète, coefficient
 *       manquant dans une équation avec des ions, conservation de la charge.
 *
 * Une équation est écrite en clair (« CH4 + 2 O2 -> CO2 + 2 H2O », charge
 * après « ^ ») ; la composition de chaque espèce est LUE dans sa formule, et
 * tous les comptes (atomes, charge, équilibre d'une équation faussée) sont
 * CALCULÉS. Le livre appelle « propane » la formule C2H6 : ici C2H6 est
 * l'éthane et C3H8 le propane.
 */
(function () {
  'use strict';

  function compo(f) {
    var at = {};
    function ajoute(str, k) { var re = /([A-Z][a-z]?)(\d*)/g, m; while ((m = re.exec(str))) at[m[1]] = (at[m[1]] || 0) + (m[2] ? +m[2] : 1) * k; }
    ajoute(f.replace(/\(([^)]+)\)(\d+)/g, function (_, g, n) { ajoute(g, +n); return ''; }), 1);
    return at;
  }
  function terme(t) {
    var m = /^(?:(\d+) )?([A-Za-z0-9()]+)(?:\^(\d?)([+-]))?$/.exec(t), q = m[4] ? (m[3] ? +m[3] : 1) * (m[4] === '+' ? 1 : -1) : 0;
    return { c: m[1] ? +m[1] : 1, f: m[2], q: q, at: compo(m[2]),
             html: m[2].replace(/(\d+)/g, '<sub>$1</sub>') + (q ? '<sup>' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') + '</sup>' : '') };
  }
  function lire(s) { var c = s.split(' -> '); return { g: c[0].split(' + ').map(terme), d: c[1].split(' + ').map(terme) }; }
  function copie(e) { function cp(a) { return a.map(function (x) { return { c: x.c, f: x.f, q: x.q, at: x.at, html: x.html }; }); } return { g: cp(e.g), d: cp(e.d) }; }
  function tous(e) { return e.g.concat(e.d); }
  function poids(x, el) { return el === 'charge' ? x.q : (x.at[el] || 0); }
  function compte(cote, el) { return cote.reduce(function (t, x) { return t + x.c * poids(x, el); }, 0); }
  function elements(e) { var L = []; tous(e).forEach(function (x) { Object.keys(x.at).forEach(function (k) { if (L.indexOf(k) < 0) L.push(k); }); }); return L; }
  function ionique(e) { return tous(e).some(function (x) { return x.q; }); }
  function lignes(e) { return elements(e).concat(ionique(e) ? ['charge'] : []); }
  function equilibree(e) { return lignes(e).every(function (el) { return compte(e.g, el) === compte(e.d, el); }); }

  var COMBUSTIONS = [['CH4 + 2 O2 -> CO2 + 2 H2O', 'du méthane'], ['2 C2H6 + 7 O2 -> 4 CO2 + 6 H2O', 'de l\'éthane'], ['C3H8 + 5 O2 -> 3 CO2 + 4 H2O', 'du propane'],
                     ['2 C4H10 + 13 O2 -> 8 CO2 + 10 H2O', 'du butane'], ['C5H12 + 8 O2 -> 5 CO2 + 6 H2O', 'du pentane'], ['2 C6H14 + 19 O2 -> 12 CO2 + 14 H2O', 'de l\'hexane'],
                     ['C2H6O + 3 O2 -> 2 CO2 + 3 H2O', 'de l\'éthanol'], ['2 CH4O + 3 O2 -> 2 CO2 + 4 H2O', 'du méthanol'], ['C2H4 + 3 O2 -> 2 CO2 + 2 H2O', 'de l\'éthène'],
                     ['C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O', 'du glucose']].map(function (x) { var e = lire(x[0]); e.de = x[1]; return e; });
  var MOLECULAIRES = ['2 H2 + O2 -> 2 H2O', 'N2 + 3 H2 -> 2 NH3', '4 Al + 3 O2 -> 2 Al2O3', '2 Mg + O2 -> 2 MgO', '3 Fe + 2 O2 -> Fe3O4', '2 Na + Cl2 -> 2 NaCl', 'H2 + Cl2 -> 2 HCl',
                      '2 CO + O2 -> 2 CO2', 'CaCO3 -> CaO + CO2', '2 H2O2 -> 2 H2O + O2', 'C + O2 -> CO2', '2 C + O2 -> 2 CO'].map(lire).concat(COMBUSTIONS);
  var IONIQUES = ['Fe + 2 H^+ -> Fe^2+ + H2', 'Zn + 2 H^+ -> Zn^2+ + H2', '2 Al + 6 H^+ -> 2 Al^3+ + 3 H2', 'Cu^2+ + 2 HO^- -> Cu(OH)2', 'Fe^3+ + 3 HO^- -> Fe(OH)3', 'Ag^+ + Cl^- -> AgCl',
                  'Cu^2+ + Zn -> Cu + Zn^2+', '2 Ag^+ + Cu -> 2 Ag + Cu^2+', 'Ba^2+ + SO4^2- -> BaSO4', '3 Cu^2+ + 2 Al -> 3 Cu + 2 Al^3+'].map(lire);
  // les atomes y sont conservés, pas la charge
  var PIEGES_CHARGE = ['Al + 2 H^+ -> Al^3+ + H2', 'Ag^+ + Cu -> Ag + Cu^2+', 'Cu^2+ + Al -> Cu + Al^3+', 'Fe^3+ + Zn -> Fe^2+ + Zn^2+', 'Zn + 2 H^+ -> Zn^+ + H2'].map(lire);
  var NOM_EL = { C: 'de carbone', H: 'd\'hydrogène', O: 'd\'oxygène', N: 'd\'azote', Cl: 'de chlore' };

  /* --- Les écritures ---------------------------------------------------- */
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  function signe(n) { return n > 0 ? '+' + n : n < 0 ? '−' + (-n) : '0'; }
  // l'équation, écrite ; trou : l'espèce dont le coefficient est remplacé par des pointillés
  function ecrit(e, trou) {
    function cote(a) { return a.map(function (x) { return (x === trou ? b('…') + ' ' : x.c === 1 ? '' : x.c + ' ') + x.html; }).join(' + '); }
    return cote(e.g) + ' → ' + cote(e.d);
  }
  function bloc(e, trou) { return '<p style="font-size:1.1em;margin:.5rem 0 .5rem 1rem">' + ecrit(e, trou) + '</p>'; }
  function bilan(e, el) { var g = compte(e.g, el), d = compte(e.d, el); return (el === 'charge' ? 'Charge : ' + signe(g) + ' à gauche, ' + signe(d) + ' à droite' : 'Élément ' + el + ' : ' + g + ' à gauche, ' + d + ' à droite') + (g === d ? '.' : ' : ce n\'est pas égal.'); }

  /* ======================================================================= */
  /* P1 — le vocabulaire, compter dans une formule                           */
  /* ======================================================================= */
  function roleVf(rnd) {
    var e = rnd.choix(MOLECULAIRES.concat(IONIQUES)), aGauche = rnd.booleen(0.5), x = rnd.choix(aGauche ? e.g : e.d), ditReactif = rnd.booleen(0.5), vrai = ditReactif === aGauche;
    return { famille: 'role-vf', enonce: p('On considère la transformation chimique d\'équation :') + bloc(e) + p('Vrai ou faux : ' + b(x.html) + ' est un ' + (ditReactif ? 'réactif' : 'produit') + '.'), type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: [x.html + ' est écrit à ' + (aGauche ? 'gauche' : 'droite') + ' de la flèche.', (vrai ? b('Vrai') : b('Faux')) + ' : c\'est un ' + b(aGauche ? 'réactif' : 'produit') + ', ' + (aGauche ? 'consommé' : 'formé') + ' au cours de la transformation.'],
             indices: ['Les réactifs sont à gauche de la flèche, les produits à droite.'], duree: 30 };
  }
  function compterAtomes(rnd) {
    var especes = [];
    MOLECULAIRES.forEach(function (e) { tous(e).forEach(function (x) { if (Object.keys(x.at).length > 1 && !especes.some(function (y) { return y.f === x.f; })) especes.push(x); }); });
    var x = rnd.choix(especes), k = rnd.entier(2, 6), el = rnd.choix(Object.keys(x.at).filter(function (z) { return NOM_EL[z]; })), n = k * x.at[el];
    return { famille: 'compter-atomes', enonce: p('On écrit ' + b(k + ' ' + x.html) + '.') + p('Combien d\'atomes ' + NOM_EL[el] + ' cela représente-t-il ?'), type: 'nombre', reponse: n,
             etapes: ['Une entité ' + x.html + ' contient ' + s(x.at[el], 'atome') + ' ' + NOM_EL[el] + (x.at[el] === 1 ? ' (pas d\'indice : un seul atome).' : ' (l\'indice ' + x.at[el] + ').'),
                      'Le coefficient ' + k + ' multiplie tout : ' + k + ' × ' + x.at[el] + ' = ' + b(String(n)) + '.'],
             indices: ['L\'indice, en bas à droite du symbole, compte les atomes dans une entité.', 'Le coefficient, devant la formule, compte les entités.'], duree: 40 };
  }
  var NOTIONS_1 = [
    { q: 'un réactif est une espèce chimique consommée au cours de la transformation', vrai: true, d: 'Sa quantité diminue.' },
    { q: 'un produit est une espèce chimique consommée au cours de la transformation', vrai: false, d: 'Un produit est formé ; c\'est le réactif qui est consommé.' },
    { q: 'dans une équation de réaction, les produits s\'écrivent à droite de la flèche', vrai: true, d: 'Les réactifs à gauche, les produits à droite.' },
    { q: 'les ions spectateurs apparaissent dans l\'équation de la réaction', vrai: false, d: 'Ils ne réagissent pas : on ne les écrit pas.' },
    { q: 'le coefficient stœchiométrique 1 ne s\'écrit pas', vrai: true, d: 'On écrit CO<sub>2</sub>, pas 1 CO<sub>2</sub>.' },
    { q: 'dans 2 H<sub>2</sub>O, le 2 placé devant la formule est un coefficient stœchiométrique', vrai: true, d: 'Le 2 en indice, lui, fait partie de la formule.' },
    { q: 'dans 2 H<sub>2</sub>O, il y a 2 atomes d\'hydrogène en tout', vrai: false, d: '2 × 2 = 4 atomes d\'hydrogène.' }
  ];
  var NOTIONS_3 = [
    { q: 'pour équilibrer une équation, on peut modifier les indices des formules', vrai: false, d: 'Une formule ne peut en aucun cas être modifiée : on ne change que les coefficients.' },
    { q: 'les coefficients stœchiométriques sont des nombres entiers, les plus petits possible', vrai: true, d: 'Si un coefficient est une fraction, on multiplie tous les coefficients.' },
    { q: 'une équation de réaction traduit la conservation des éléments et de la charge', vrai: true, d: 'Autant d\'atomes de chaque élément, et la même charge, des deux côtés.' },
    { q: 'pour équilibrer H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O, on peut écrire H<sub>2</sub> + O<sub>2</sub> → H<sub>2</sub>O<sub>2</sub>', vrai: false, d: 'H<sub>2</sub>O<sub>2</sub> est une autre espèce. On écrit 2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O.' },
    { q: 'multiplier par 2 tous les coefficients d\'une équation équilibrée conserve l\'égalité du nombre d\'atomes des deux côtés', vrai: true, d: 'C\'est ce qu\'on fait pour supprimer une fraction.' },
    { q: 'au cours d\'une transformation chimique, le nombre d\'atomes de chaque élément change', vrai: false, d: 'Les atomes se réarrangent, leur nombre est conservé.' },
    { q: 'la combustion complète d\'un composé C<sub>x</sub>H<sub>y</sub> forme du dioxyde de carbone et de l\'eau', vrai: true, d: 'Le composé réagit avec le dioxygène.' },
    { q: 'dans une équation équilibrée, il y a toujours autant de molécules à gauche qu\'à droite', vrai: false, d: 'Ce sont les atomes qui sont conservés : 2 H<sub>2</sub> + O<sub>2</sub> → 2 H<sub>2</sub>O compte 3 molécules à gauche et 2 à droite.' }
  ];
  function notion(rnd, liste, retenir) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d, 'À retenir : ' + retenir], indices: ['Relis la définition dans la leçon.'], duree: 30 };
  }

  /* ======================================================================= */
  /* P2 — l'équation est-elle équilibrée ?                                   */
  /* ======================================================================= */
  function equilibreeVf(rnd) {
    var e = copie(rnd.choix(MOLECULAIRES)), fausse = rnd.booleen(0.55);
    if (fausse) { var x = rnd.choix(tous(e)); x.c = x.c > 1 && rnd.booleen(0.5) ? x.c - 1 : x.c + 1; }
    var ok = equilibree(e), ko = lignes(e).filter(function (el) { return compte(e.g, el) !== compte(e.d, el); });
    return { famille: 'equilibree-vf', enonce: p('Un élève propose l\'équation de réaction :') + bloc(e) + p('Vrai ou faux : cette équation est équilibrée.'), type: 'vraifaux', correct: ok ? 0 : 1,
             etapes: ['On compte les atomes de chaque élément à gauche, puis à droite de la flèche.',
                      ok ? b('Vrai') + '. ' + elements(e).map(function (el) { return bilan(e, el); }).join(' ') : b('Faux') + '. ' + bilan(e, ko[0])],
             indices: ['Nombre d\'atomes = coefficient × indice.', 'Vérifie les éléments un par un.'], duree: 60 };
  }
  function compterCote(rnd) {
    var e = rnd.choix(MOLECULAIRES), gauche = rnd.booleen(0.5), cote = gauche ? e.g : e.d, el = rnd.choix(elements(e).filter(function (z) { return NOM_EL[z]; })), n = compte(cote, el);
    var parts = cote.filter(function (x) { return x.at[el]; }).map(function (x) { return x.c + ' × ' + x.at[el]; });
    return { famille: 'compter-cote', enonce: p('On considère l\'équation de réaction :') + bloc(e) + p('Combien d\'atomes ' + NOM_EL[el] + ' compte-t-on du côté des ' + b(gauche ? 'réactifs' : 'produits') + ' ?'), type: 'nombre', reponse: n,
             etapes: ['Les ' + (gauche ? 'réactifs sont à gauche' : 'produits sont à droite') + ' de la flèche. Pour chaque espèce : coefficient × indice.', parts.join(' + ') + ' = ' + b(String(n)) + '.'],
             indices: ['Repère de quel côté de la flèche il faut compter.', 'Un coefficient absent vaut 1, un indice absent vaut 1.'], duree: 50 };
  }

  /* ======================================================================= */
  /* P3 et P4 — le coefficient manquant                                      */
  /* ======================================================================= */
  function coefManquant(rnd, ions) {
    var e = rnd.choix(ions ? IONIQUES : MOLECULAIRES), x = rnd.choix(tous(e)), gauche = e.g.indexOf(x) >= 0, meme = gauche ? e.g : e.d, autre = gauche ? e.d : e.g;
    var el = Object.keys(x.at)[0], T = compte(autre, el), S = compte(meme, el) - x.c * x.at[el];
    var et = ['Élément ' + el + ' : il y en a ' + T + ' du côté des ' + (gauche ? 'produits' : 'réactifs') + '.',
              'Il en faut autant du côté des ' + (gauche ? 'réactifs' : 'produits') + ' : ' + (S ? S + ' + ' : '') + '… × ' + x.at[el] + ' = ' + T + '.', 'Le coefficient manquant est ' + b(String(x.c)) + '.'];
    if (ions) et.push('Vérification de la charge : ' + signe(compte(e.g, 'charge')) + ' à gauche, ' + signe(compte(e.d, 'charge')) + ' à droite.');
    return { famille: ions ? 'coef-ions' : 'coef-manquant',
             enonce: p('Quel nombre faut-il écrire à la place des pointillés pour que l\'équation ' + (ions ? 'respecte la conservation des éléments et de la charge' : 'soit équilibrée') + ' ?') + bloc(e, x) + p('(Si rien ne doit être écrit, réponds 1.)'),
             type: 'nombre', reponse: x.c, etapes: et,
             indices: ['Choisis un élément présent dans l\'espèce sans coefficient, et compte-le de l\'autre côté.', ions ? 'Pense à vérifier la charge.' : 'Les autres coefficients sont justes.'], duree: ions ? 80 : 70 };
  }

  /* ======================================================================= */
  /* P4 — combustion complète, conservation de la charge                     */
  /* ======================================================================= */
  function combustion(rnd) {
    var e = rnd.choix(COMBUSTIONS), bonne = ecrit(e), leurres = [];
    function variante(f) { var v = copie(e); f(v); var t = ecrit(v); if (!equilibree(v) && t !== bonne && leurres.indexOf(t) < 0) leurres.push(t); }
    variante(function (v) { tous(v).forEach(function (x) { x.c = 1; }); });
    variante(function (v) { v.g[1].c += 1; });
    variante(function (v) { var t = v.d[0].c; v.d[0].c = v.d[1].c; v.d[1].c = t; });
    variante(function (v) { v.g[1].c = Math.max(1, v.g[1].c - 1); });
    variante(function (v) { v.d[1].c += 1; });
    variante(function (v) { v.g[0].c += 1; });
    var choix = rnd.melange([bonne].concat(leurres.slice(0, 3)));
    return { famille: 'combustion', enonce: p('Quelle est l\'équation équilibrée de la combustion complète ' + e.de + ', de formule ' + e.g[0].html + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bonne),
             etapes: ['Une combustion complète forme du dioxyde de carbone et de l\'eau.', elements(e).map(function (el) { return bilan(e, el); }).join(' '), 'L\'équation équilibrée est ' + b(bonne) + '.'],
             indices: ['Compte le carbone, puis l\'hydrogène, puis l\'oxygène dans chaque proposition.', 'Une seule proposition a autant d\'atomes de chaque élément des deux côtés.'], duree: 90 };
  }
  function chargeVf(rnd) {
    var piege = rnd.booleen(0.55), e = rnd.choix(piege ? PIEGES_CHARGE : IONIQUES), ok = equilibree(e);
    return { famille: 'charge-vf', enonce: p('Un élève propose l\'équation de réaction :') + bloc(e) + p('Vrai ou faux : cette équation respecte la conservation des éléments et de la charge.'), type: 'vraifaux', correct: ok ? 0 : 1,
             etapes: [elements(e).map(function (el) { return bilan(e, el); }).join(' '), (ok ? b('Vrai') : b('Faux')) + '. ' + bilan(e, 'charge')],
             indices: ['Vérifie d\'abord les atomes, puis additionne les charges de chaque côté.', 'La charge d\'un ion se multiplie par son coefficient.'], duree: 70 };
  }

  MathsExos.register({
    id: 'pc-equation-reaction',
    competence: 'pc-equation-reaction',
    level: '2nde',
    titre: 'Équilibrer une équation de réaction',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 34 ? roleVf(rnd) : r <= 70 ? compterAtomes(rnd) : notion(rnd, NOTIONS_1, 'réactifs à gauche de la flèche, produits à droite.');
      if (palier === 2) return r <= 55 ? equilibreeVf(rnd) : compterCote(rnd);
      if (palier === 3) return r <= 70 ? coefManquant(rnd, false) : notion(rnd, NOTIONS_3, 'on ne change jamais une formule, seulement les coefficients.');
      return r <= 36 ? combustion(rnd) : r <= 70 ? coefManquant(rnd, true) : chargeVf(rnd);
    }
  });
})();
