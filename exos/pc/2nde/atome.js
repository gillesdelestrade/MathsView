/*
 * pc-atome — composition d'un atome, isotopes, masse et charge du noyau,
 * formule électronique et électrons de valence, échelle de l'atome (leçon
 * 2nde « L'atome », fiche A4 du livre de la classe).
 *
 * Les formes suivent la fiche :
 *   P1  lire l'écriture conventionnelle (protons, neutrons, nucléons,
 *       électrons), retrouver A et Z à partir de la composition, des
 *       vrai/faux sur la structure de l'atome ;
 *   P2  reconnaître un isotope, masse de l'atome m = A × m(nucléon), charge
 *       du noyau Q = Z × e ;
 *   P3  écrire la formule électronique (Z ≤ 18), retrouver Z à partir d'elle,
 *       compter les électrons de valence, sous-couche saturée ou non ;
 *   P4  l'échelle de l'atome (noyau 100 000 fois plus petit), A à partir de
 *       la masse, Z à partir de la charge, A à partir de la formule
 *       électronique et du nombre de neutrons, des vrai/faux.
 *
 * Seuls les dix-huit premiers éléments servent (ceux du programme). L'écriture
 * scientifique a trois chiffres significatifs, avec m(nucléon) = 1,67 × 10⁻²⁷ kg
 * et e = 1,60 × 10⁻¹⁹ C. Tout est écrit en texte (pas de LaTeX).
 */
(function () {
  'use strict';

  // symbole, nom, « de + nom », nombre de masse de l'isotope le plus abondant, un autre isotope
  var ATOMES = [
    ['H', 'hydrogène', 'd\'hydrogène', 1, 2], ['He', 'hélium', 'd\'hélium', 4, 3], ['Li', 'lithium', 'de lithium', 7, 6], ['Be', 'béryllium', 'de béryllium', 9, 10],
    ['B', 'bore', 'de bore', 11, 10], ['C', 'carbone', 'de carbone', 12, 14], ['N', 'azote', 'd\'azote', 14, 15], ['O', 'oxygène', 'd\'oxygène', 16, 18],
    ['F', 'fluor', 'de fluor', 19, 18], ['Ne', 'néon', 'de néon', 20, 22], ['Na', 'sodium', 'de sodium', 23, 22], ['Mg', 'magnésium', 'de magnésium', 24, 26],
    ['Al', 'aluminium', 'd\'aluminium', 27, 26], ['Si', 'silicium', 'de silicium', 28, 30], ['P', 'phosphore', 'de phosphore', 31, 32], ['S', 'soufre', 'de soufre', 32, 34],
    ['Cl', 'chlore', 'de chlore', 35, 37], ['Ar', 'argon', 'd\'argon', 40, 36]
  ].map(function (t, i) { return { Z: i + 1, sym: t[0], nom: t[1], de: t[2], A: t[3], autre: t[4] }; });
  var SAUF_H = ATOMES.slice(1);
  var N_DIFFERENT = ATOMES.filter(function (a) { return a.Z > 1 && a.A - a.Z !== a.Z; });      // autant de neutrons que de protons : leurres confondus
  var M_NUCLEON = 1.67e-27, E = 1.6e-19;
  var SOUS_COUCHES = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]];

  /* --- Les écritures ---------------------------------------------------- */
  var EXP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
  function exposant(n) { return String(n).split('').map(function (c) { return EXP[c]; }).join(''); }
  // l'écriture scientifique à trois chiffres significatifs : « 3,84 × 10⁻²⁶ »
  function sci(v) {
    var e = Math.floor(Math.log10(v)), m = v / Math.pow(10, e);
    if (Number(m.toFixed(2)) >= 10) { m /= 10; e++; }
    return m.toFixed(2).replace('.', ',') + ' × 10' + exposant(e);
  }
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  // l'écriture conventionnelle du noyau : A en haut, Z en bas, à gauche du symbole
  function ecriture(a, A) {
    return '<span class="exo-noyau" style="display:inline-flex;align-items:center;vertical-align:middle;font-weight:700;font-size:1.25em;line-height:1">' +
           '<span style="display:inline-flex;flex-direction:column;align-items:flex-end;font-size:.6em;line-height:1.15;margin-right:.08em">' +
           '<span class="exo-A">' + A + '</span><span class="exo-Z">' + a.Z + '</span></span><span class="exo-sym">' + a.sym + '</span></span>';
  }
  // le remplissage 1s 2s 2p 3s 3p : [{ nom, nb, max, n }]
  function remplir(Z) {
    var reste = Z, out = [];
    SOUS_COUCHES.forEach(function (sc) { var n = Math.min(reste, sc[1]); reste -= n; if (n) out.push({ nom: sc[0], nb: n, max: sc[1], n: +sc[0].charAt(0) }); });
    return out;
  }
  function formule(Z) { return remplir(Z).map(function (x) { return x.nom + exposant(x.nb); }).join(' '); }
  function valence(Z) {
    var r = remplir(Z), n = r[r.length - 1].n, dern = r.filter(function (x) { return x.n === n; });
    return { n: n, nb: dern.reduce(function (t, x) { return t + x.nb; }, 0), ecrit: dern.map(function (x) { return x.nom + exposant(x.nb); }).join(' '), somme: dern.map(function (x) { return x.nb; }).join(' + ') };
  }
  // l'erreur classique : une couche prise pour une sous-couche (2 puis 8 puis 8 électrons)
  function formuleParCouches(Z) {
    var reste = Z, out = [];
    [['1s', 2], ['2s', 8], ['3s', 8]].forEach(function (sc) { var n = Math.min(reste, sc[1]); reste -= n; if (n) out.push(sc[0] + exposant(n)); });
    return out.join(' ');
  }

  /* ======================================================================= */
  /* P1 — lire l'écriture conventionnelle                                    */
  /* ======================================================================= */
  var QUOI = {
    protons: { q: 'de protons', v: function (a, A) { return a.Z; }, d: function (a, A) { return 'Le nombre de protons est le numéro atomique Z, écrit en bas : ' + b(s(a.Z, 'proton')) + '.'; } },
    neutrons: { q: 'de neutrons', v: function (a, A) { return A - a.Z; }, d: function (a, A) { return 'Le nombre de neutrons est A − Z = ' + A + ' − ' + a.Z + ' = ' + b(s(A - a.Z, 'neutron')) + '.'; } },
    nucleons: { q: 'de nucléons', v: function (a, A) { return A; }, d: function (a, A) { return 'Le nombre de nucléons (protons + neutrons) est le nombre de masse A, écrit en haut : ' + b(s(A, 'nucléon')) + '.'; } },
    electrons: { q: 'd\'électrons', v: function (a, A) { return a.Z; }, d: function (a, A) { return 'L\'atome est neutre : il a autant d\'électrons que de protons, soit Z = ' + b(s(a.Z, 'électron')) + '.'; } }
  };
  function compo(rnd) {
    var a = rnd.choix(SAUF_H), A = rnd.booleen(0.75) ? a.A : a.autre, cle = rnd.choix(['protons', 'neutrons', 'neutrons', 'nucleons', 'electrons']), k = QUOI[cle];
    return { famille: 'compo-' + cle, enonce: p('Le noyau d\'un atome ' + a.de + ' s\'écrit ' + ecriture(a, A) + '.') + p('Combien cet atome a-t-il ' + b(k.q) + ' ?'), type: 'nombre', reponse: k.v(a, A),
             etapes: ['Dans l\'écriture conventionnelle, le nombre du haut est A = ' + A + ' (nombre de masse), celui du bas est Z = ' + a.Z + ' (numéro atomique).', k.d(a, A)],
             indices: ['En haut : A, le nombre de nucléons. En bas : Z, le nombre de protons.'], duree: 50 };
  }
  function ecritureAZ(rnd) {
    var a = rnd.choix(N_DIFFERENT), Z = a.Z, N = a.A - Z, A = a.A;
    var bon = 'A = ' + A + ' et Z = ' + Z, choix = rnd.melange([bon, 'A = ' + Z + ' et Z = ' + A, 'A = ' + N + ' et Z = ' + Z, 'A = ' + A + ' et Z = ' + N]);
    return { famille: 'ecriture', enonce: p('Le noyau d\'un atome ' + a.de + ' contient ' + b(s(Z, 'proton')) + ' et ' + b(s(N, 'neutron')) + '.') + p('Dans son écriture conventionnelle, que valent A et Z ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Z est le nombre de protons : Z = ' + Z + '.', 'A est le nombre de nucléons, protons et neutrons ensemble : A = ' + Z + ' + ' + N + ' = ' + A + '.', 'Donc ' + b(bon) + '.'],
             indices: ['Z compte les protons ; A compte tous les nucléons.'], duree: 60 };
  }
  var NOTIONS_1 = [
    { q: 'le noyau d\'un atome contient des protons et des neutrons', vrai: true, d: 'Ce sont les nucléons.' },
    { q: 'les électrons se trouvent dans le noyau', vrai: false, d: 'Ils se déplacent autour du noyau : c\'est le cortège électronique.' },
    { q: 'un atome est électriquement neutre', vrai: true, d: 'Il a autant d\'électrons (−) que de protons (+).' },
    { q: 'le neutron porte une charge électrique négative', vrai: false, d: 'Le neutron ne porte aucune charge ; c\'est l\'électron qui est chargé négativement.' },
    { q: 'le numéro atomique Z est le nombre de neutrons du noyau', vrai: false, d: 'Z est le nombre de protons.' },
    { q: 'le nombre de masse A est le nombre de nucléons du noyau', vrai: true, d: 'A compte les protons et les neutrons.' },
    { q: 'le proton porte une charge électrique positive', vrai: true, d: 'Sa charge est la charge élémentaire e.' },
    { q: 'dans un atome, il y a toujours autant de neutrons que de protons', vrai: false, d: 'Le sodium 23 a 11 protons et 12 neutrons. Ce sont les électrons qui sont aussi nombreux que les protons.' }
  ];
  var NOTIONS_4 = [
    { q: 'un atome est essentiellement constitué de vide', vrai: true, d: 'Sa structure est lacunaire : le noyau est 100 000 fois plus petit que l\'atome.' },
    { q: 'la masse d\'un atome est presque entièrement celle de son noyau', vrai: true, d: 'Un électron est environ 2 000 fois plus léger qu\'un nucléon.' },
    { q: 'le noyau d\'un atome est électriquement neutre', vrai: false, d: 'Il porte la charge positive Q = Z × e ; c\'est l\'atome entier qui est neutre.' },
    { q: 'le diamètre d\'un atome est de l\'ordre de 10⁻¹⁰ m', vrai: true, d: 'Et celui de son noyau de l\'ordre de 10⁻¹⁵ m.' },
    { q: 'le noyau occupe presque tout le volume de l\'atome', vrai: false, d: 'Il est 100 000 fois plus petit que l\'atome.' },
    { q: 'un proton et un neutron ont des masses très voisines', vrai: true, d: 'On prend pour les deux m(nucléon) = 1,67 × 10⁻²⁷ kg.' },
    { q: 'la masse des électrons compte pour environ la moitié de la masse de l\'atome', vrai: false, d: 'Elle est négligeable : m(atome) ≈ A × m(nucléon).' },
    { q: 'les électrons de valence sont ceux de la première couche', vrai: false, d: 'Ce sont ceux de la dernière couche occupée, la couche externe.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai.') : b('Faux.')) + ' ' + v.d, 'À retenir : un noyau (protons et neutrons) minuscule, des électrons autour, et un atome neutre.'],
             indices: ['Reviens à la structure de l\'atome.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P2 — isotopes, masse, charge                                            */
  /* ======================================================================= */
  function isotopeQcm(rnd) {
    var a = rnd.choix(SAUF_H), Z = a.Z, A = a.A, A2 = a.autre;
    function noyau(z, m) { return 'Z = ' + z + ' et A = ' + m; }
    var bon = noyau(Z, A2), choix = rnd.melange([bon, noyau(Z + 1, A), noyau(Z - 1, A2), noyau(Z + 1, A2 + 2)]);
    return { famille: 'isotope', enonce: p('Un noyau ' + a.de + ' a pour numéro atomique ' + b('Z = ' + Z) + ' et pour nombre de masse ' + b('A = ' + A) + '.') + p('Lequel de ces noyaux est un isotope de ce noyau ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Deux isotopes ont le même numéro atomique Z (le même nombre de protons) mais des nombres de masse A différents.', 'Il faut donc Z = ' + Z + ' : c\'est le noyau ' + b(bon) + ', qui a ' + s(A2 - Z, 'neutron') + ' au lieu de ' + (A - Z) + '.'],
             indices: ['Des isotopes sont des noyaux du même élément : que doivent-ils avoir en commun ?'], duree: 60 };
  }
  function isotopeVf(rnd) {
    var a = rnd.choix(SAUF_H), Z = a.Z, A = a.A, cas = rnd.choix(['oui', 'memeA', 'rien']);
    var Z2 = cas === 'oui' ? Z : Z + 1, A2 = cas === 'memeA' ? A : a.autre;
    return { famille: 'isotope-vf', enonce: p('Un premier noyau a ' + b('Z = ' + Z + ' et A = ' + A) + ', un second ' + b('Z = ' + Z2 + ' et A = ' + A2) + '.') + p('Vrai ou faux : ces deux noyaux sont isotopes.'), type: 'vraifaux', correct: cas === 'oui' ? 0 : 1,
             etapes: ['Des isotopes ont le même Z et des A différents.',
                      cas === 'oui' ? b('Vrai') + ' : même Z = ' + Z + ', et des nombres de masse différents (' + A + ' et ' + A2 + '). C\'est le même élément, avec ' + (A - Z) + ' ou ' + s(A2 - Z, 'neutron') + '.'
                                    : b('Faux') + ' : les numéros atomiques diffèrent (' + Z + ' et ' + Z2 + '), ce ne sont pas des noyaux du même élément' + (cas === 'memeA' ? ', même si leurs nombres de masse sont égaux.' : '.')],
             indices: ['Compare d\'abord les deux numéros atomiques.'], duree: 50 };
  }
  function masse(rnd) {
    var a = rnd.choix(SAUF_H), A = a.A, Z = a.Z, m = A * M_NUCLEON;
    var bon = sci(m) + ' kg', choix = rnd.melange([bon, sci(Z * M_NUCLEON) + ' kg', sci(m * 10) + ' kg', sci((A + Z) * M_NUCLEON) + ' kg']);   // juste ; les protons seuls ; puissance de dix ; les électrons comptés comme des nucléons
    return { famille: 'masse', enonce: p('Le noyau d\'un atome ' + a.de + ' s\'écrit ' + ecriture(a, A) + '.') + p('Quelle est la masse de cet atome ? On donne m(nucléon) = 1,67 × 10⁻²⁷ kg.'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['La masse des électrons est négligeable : m(atome) ≈ A × m(nucléon), avec A = ' + A + ' nucléons.', 'm = ' + A + ' × 1,67 × 10⁻²⁷ = ' + b(bon) + '.'],
             indices: ['Combien de nucléons dans ce noyau ?', 'On néglige la masse des électrons.'], duree: 90 };
  }
  function charge(rnd) {
    var a = rnd.choix(SAUF_H), A = a.A, Z = a.Z, Q = Z * E;
    var bon = sci(Q) + ' C', choix = rnd.melange([bon, sci(A * E) + ' C', sci(Q * 10) + ' C', '0 C']);   // juste ; tous les nucléons comptés ; puissance de dix ; le noyau confondu avec l'atome
    return { famille: 'charge', enonce: p('Le noyau d\'un atome ' + a.de + ' s\'écrit ' + ecriture(a, A) + '.') + p('Quelle est la charge électrique de ce ' + b('noyau') + ' ? On donne e = 1,60 × 10⁻¹⁹ C.'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Seuls les protons sont chargés : le noyau porte la charge Q = Z × e, avec Z = ' + Z + ' protons.', 'Q = ' + Z + ' × 1,60 × 10⁻¹⁹ = ' + b(bon) + '.', 'L\'atome entier, lui, est neutre : ses ' + Z + ' électrons compensent cette charge.'],
             indices: ['Quelles particules du noyau portent une charge ?'], duree: 90 };
  }

  /* ======================================================================= */
  /* P3 — formule électronique, électrons de valence                         */
  /* ======================================================================= */
  function ecrireFormule(rnd) {
    var a = ATOMES[rnd.entier(5, 18) - 1], Z = a.Z;
    var bon = formule(Z), choix = rnd.melange([bon, formule(Z - 1), formule(Z < 18 ? Z + 1 : Z - 2), formuleParCouches(Z)]);
    return { famille: 'formule', enonce: p('L\'atome ' + a.de + ' a pour numéro atomique ' + b('Z = ' + Z) + '.') + p('Quelle est sa formule électronique ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['L\'atome est neutre : il a ' + Z + ' électrons à répartir.', 'On remplit dans l\'ordre 1s, 2s, 2p, 3s, 3p : 2 électrons au plus dans une sous-couche s, 6 dans une sous-couche p.',
                      'On obtient ' + b(bon) + ' (la somme des exposants vaut bien ' + Z + ').'],
             indices: ['Combien d\'électrons cet atome possède-t-il ?', 'Ordre de remplissage : 1s, 2s, 2p, 3s, 3p.'], duree: 90 };
  }
  function zDepuisFormule(rnd) {
    var a = ATOMES[rnd.entier(3, 18) - 1], Z = a.Z, r = remplir(Z);
    return { famille: 'Z-depuis-formule', enonce: p('Un atome a pour formule électronique ' + b(formule(Z)) + '.') + p('Quel est son numéro atomique Z ?'), type: 'nombre', reponse: Z,
             etapes: ['Les exposants donnent le nombre d\'électrons de chaque sous-couche : ' + r.map(function (x) { return x.nb; }).join(' + ') + ' = ' + s(Z, 'électron') + '.',
                      'L\'atome est neutre : il a autant de protons que d\'électrons, donc ' + b('Z = ' + Z) + ' (c\'est l\'atome ' + a.de + ').'],
             indices: ['Additionne les exposants.', 'Un atome a autant de protons que d\'électrons.'], duree: 70 };
  }
  function valenceDepuisZ(rnd) {
    var a = ATOMES[rnd.entier(3, 18) - 1], Z = a.Z, v = valence(Z);
    return { famille: 'valence-Z', enonce: p('L\'atome ' + a.de + ' a pour numéro atomique ' + b('Z = ' + Z) + '.') + p('Combien a-t-il d\'électrons de valence ?'), type: 'nombre', reponse: v.nb,
             etapes: ['Sa formule électronique : ' + formule(Z) + '.', 'La dernière couche occupée est la couche n = ' + v.n + ' : ' + v.ecrit + '.',
                      'Il a donc ' + (v.somme.indexOf('+') > 0 ? v.somme + ' = ' : '') + b(s(v.nb, 'électron') + ' de valence') + '.'],
             indices: ['Écris d\'abord la formule électronique.', 'Les électrons de valence sont ceux de la couche qui a le plus grand n.'], duree: 100 };
  }
  function valenceDepuisFormule(rnd) {
    var a = ATOMES[rnd.entier(3, 18) - 1], Z = a.Z, v = valence(Z);
    return { famille: 'valence-formule', enonce: p('Un atome a pour formule électronique ' + b(formule(Z)) + '.') + p('Combien a-t-il d\'électrons de valence ?'), type: 'nombre', reponse: v.nb,
             etapes: ['Les électrons de valence sont ceux de la dernière couche occupée : ici la couche n = ' + v.n + ', soit ' + v.ecrit + '.',
                      'Il a donc ' + (v.somme.indexOf('+') > 0 ? v.somme + ' = ' : '') + b(s(v.nb, 'électron') + ' de valence') + ' — et non ' + Z + ', qui est le nombre total d\'électrons.'],
             indices: ['Repère la couche qui a le plus grand numéro n.', 'Une couche peut avoir deux sous-couches : s et p.'], duree: 70 };
  }
  function saturee(rnd) {
    var a = ATOMES[rnd.entier(3, 18) - 1], Z = a.Z, r = remplir(Z), sc = rnd.booleen(0.6) ? r[r.length - 1] : rnd.choix(r), pleine = sc.nb === sc.max;
    return { famille: 'saturee', enonce: p('L\'atome ' + a.de + ' a pour formule électronique ' + b(formule(Z)) + '.') + p('Vrai ou faux : sa sous-couche ' + b(sc.nom) + ' est saturée.'), type: 'vraifaux', correct: pleine ? 0 : 1,
             etapes: ['Une sous-couche ' + sc.nom.charAt(1) + ' contient ' + sc.max + ' électrons au maximum.',
                      (pleine ? b('Vrai') + ' : la sous-couche ' + sc.nom + ' contient ' + sc.nb + ' électrons, son maximum.' : b('Faux') + ' : la sous-couche ' + sc.nom + ' ne contient que ' + s(sc.nb, 'électron') + ' sur ' + sc.max + '.')],
             indices: ['Maximum : 2 électrons en s, 6 en p.'], duree: 50 };
  }

  /* ======================================================================= */
  /* P4 — l'échelle, remonter de la masse ou de la charge, deux étapes       */
  /* ======================================================================= */
  var BILLES = [['une bille', 1], ['une bille', 2], ['une balle de ping-pong', 4], ['une balle de tennis', 6.5], ['une orange', 8], ['un ballon de handball', 19], ['un ballon de football', 22]];
  var STADES = [['un stade', 100], ['un terrain', 200], ['un parc', 500], ['un quartier', 1000], ['une ville', 5000]];
  function fmt(v) { return String(Math.round(v * 1e4) / 1e4).replace('.', ','); }
  function echelle(rnd) {
    if (rnd.booleen()) {
      var o = rnd.choix(BILLES), d = o[1];
      return { famille: 'echelle-atome', enonce: p('On représente le noyau d\'un atome par ' + o[0] + ' de ' + b(fmt(d) + ' cm') + ' de diamètre. Un atome est 100 000 fois (10⁵) plus grand que son noyau.') + p('À cette échelle, quel serait le diamètre de l\'atome, en ' + b('kilomètres') + ' ?'), type: 'nombre', reponse: d, unite: 'km',
               etapes: ['L\'atome est 10⁵ fois plus grand : ' + fmt(d) + ' cm × 100 000 = ' + fmt(d * 100000).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' cm.', 'On convertit : 100 000 cm = 1 000 m = 1 km, donc le diamètre serait de ' + b(fmt(d) + ' km') + '.', 'Entre le noyau et les électrons : du vide. L\'atome a une structure lacunaire.'],
               indices: ['Multiplie le diamètre du noyau par 100 000.', '100 000 cm = 1 km.'], duree: 100 };
    }
    var st = rnd.choix(STADES), D = st[1], mm = D / 100;
    return { famille: 'echelle-noyau', enonce: p('On représente un atome par ' + st[0] + ' de ' + b(String(D).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' m') + ' de diamètre. Un atome est 100 000 fois (10⁵) plus grand que son noyau.') + p('À cette échelle, quel serait le diamètre du noyau, en ' + b('millimètres') + ' ?'), type: 'nombre', reponse: mm, unite: 'mm',
             etapes: ['Le noyau est 10⁵ fois plus petit : ' + String(D).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' m ÷ 100 000 = ' + fmt(D / 100000) + ' m.', 'On convertit : ' + fmt(D / 100000) + ' m = ' + b(fmt(mm) + ' mm') + '.', 'Un noyau minuscule au centre, et du vide tout autour : l\'atome a une structure lacunaire.'],
             indices: ['Divise le diamètre de l\'atome par 100 000.', '1 m = 1 000 mm.'], duree: 100 };
  }
  function aDepuisMasse(rnd) {
    var a = rnd.choix(SAUF_H), A = a.A;
    return { famille: 'A-depuis-masse', enonce: p('Un atome a une masse de ' + b(sci(A * M_NUCLEON) + ' kg') + '.') + p('Combien son noyau contient-il de nucléons ? On donne m(nucléon) = 1,67 × 10⁻²⁷ kg.'), type: 'nombre', reponse: A,
             etapes: ['m(atome) ≈ A × m(nucléon), donc A = m(atome) ÷ m(nucléon).', 'A = ' + sci(A * M_NUCLEON) + ' ÷ 1,67 × 10⁻²⁷ ≈ ' + b(s(A, 'nucléon')) + ' (un nombre de nucléons est un entier).'],
             indices: ['Isole A dans m = A × m(nucléon).', 'Attention aux puissances de dix dans la division.'], duree: 110 };
  }
  function zDepuisCharge(rnd) {
    var a = rnd.choix(SAUF_H), Z = a.Z;
    return { famille: 'Z-depuis-charge', enonce: p('Le noyau d\'un atome porte la charge ' + b('Q = ' + sci(Z * E) + ' C') + '.') + p('Quel est le numéro atomique Z de cet atome ? On donne e = 1,60 × 10⁻¹⁹ C.'), type: 'nombre', reponse: Z,
             etapes: ['Q = Z × e, donc Z = Q ÷ e.', 'Z = ' + sci(Z * E) + ' ÷ 1,60 × 10⁻¹⁹ = ' + b(String(Z)) + ' : le noyau contient ' + s(Z, 'proton') + ', c\'est un atome ' + a.de + '.'],
             indices: ['Chaque proton porte la charge e.', 'Attention aux puissances de dix dans la division.'], duree: 110 };
  }
  function aDepuisFormule(rnd) {
    var a = ATOMES[rnd.entier(3, 18) - 1], Z = a.Z, A = rnd.booleen(0.7) ? a.A : a.autre, N = A - Z, r = remplir(Z);
    return { famille: 'A-depuis-formule', enonce: p('Un atome a pour formule électronique ' + b(formule(Z)) + '. Son noyau contient ' + b(s(N, 'neutron')) + '.') + p('Quel est son nombre de masse A ?'), type: 'nombre', reponse: A,
             etapes: ['La formule donne le nombre d\'électrons : ' + r.map(function (x) { return x.nb; }).join(' + ') + ' = ' + Z + '.', 'L\'atome est neutre : il a autant de protons, Z = ' + Z + '.', 'A = Z + nombre de neutrons = ' + Z + ' + ' + N + ' = ' + b(String(A)) + '.'],
             indices: ['Combien d\'électrons, donc combien de protons ?', 'A compte les protons et les neutrons.'], duree: 110 };
  }

  MathsExos.register({
    id: 'pc-atome',
    competence: 'pc-atome',
    level: '2nde',
    titre: 'L\'atome',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 55 ? compo(rnd) : r <= 78 ? ecritureAZ(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return r <= 22 ? isotopeQcm(rnd) : r <= 40 ? isotopeVf(rnd) : r <= 70 ? masse(rnd) : charge(rnd);
      if (palier === 3) return r <= 26 ? ecrireFormule(rnd) : r <= 44 ? zDepuisFormule(rnd) : r <= 64 ? valenceDepuisZ(rnd) : r <= 84 ? valenceDepuisFormule(rnd) : saturee(rnd);
      return r <= 26 ? echelle(rnd) : r <= 46 ? aDepuisMasse(rnd) : r <= 64 ? zDepuisCharge(rnd) : r <= 84 ? aDepuisFormule(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
