/*
 * pc-stabilite-ions — règle de stabilité et ions monoatomiques (leçon 2nde
 * « Stabilité et ions monoatomiques », fiche A7 du livre de la classe,
 * parties I et II).
 *
 * Les formes suivent les trois volets de la leçon :
 *   P1  les gaz nobles : couche de valence saturée ou non, nombre d'électrons
 *       de valence, des vrai/faux sur le duet, l'octet et la règle ;
 *   P2  le gaz noble le plus proche d'un atome, ce que l'atome doit perdre ou
 *       gagner ;
 *   P3  la formule de l'ion, sa formule électronique, son nombre d'électrons ;
 *   P4  la charge selon la colonne (y compris pour K, Ca, Br, I), les ions
 *       qui ont la formule électronique d'un gaz noble donné, des vrai/faux.
 *
 * Le gaz noble le plus proche et la charge sont CALCULÉS à partir de Z (le
 * chemin le plus court vers 2, 10 ou 18 électrons) : aucune table de charges
 * n'est écrite ici. Exposants en HTML, sans LaTeX.
 */
(function () {
  'use strict';

  var NOMS = ('H|hydrogène|l\'hydrogène,He|hélium|l\'hélium,Li|lithium|le lithium,Be|béryllium|le béryllium,B|bore|le bore,C|carbone|le carbone,N|azote|l\'azote,' +
              'O|oxygène|l\'oxygène,F|fluor|le fluor,Ne|néon|le néon,Na|sodium|le sodium,Mg|magnésium|le magnésium,Al|aluminium|l\'aluminium,Si|silicium|le silicium,' +
              'P|phosphore|le phosphore,S|soufre|le soufre,Cl|chlore|le chlore,Ar|argon|l\'argon').split(',');
  var SOUS = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]], NOBLES = [2, 10, 18];
  function remplir(n) { var r = n, o = []; SOUS.forEach(function (c) { var k = Math.min(r, c[1]); r -= k; if (k) o.push({ nom: c[0], nb: k, n: +c[0].charAt(0) }); }); return o; }
  function formule(n) { return remplir(n).map(function (x) { return x.nom + '<sup>' + x.nb + '</sup>'; }).join(' '); }
  function valence(n) { var r = remplir(n), d = r[r.length - 1].n; return r.filter(function (x) { return x.n === d; }).reduce(function (u, x) { return u + x.nb; }, 0); }
  var E = NOMS.map(function (t, i) {
    var x = t.split('|'), Z = i + 1, r = remplir(Z), der = r[r.length - 1], v = valence(Z);
    return { Z: Z, sym: x[0], nom: x[1], le: x[2], periode: der.n, valence: v, colonne: Z === 2 ? 18 : der.nom.charAt(1) === 's' ? v : 10 + v, noble: NOBLES.indexOf(Z) >= 0 };
  });
  // le chemin vers les deux gaz nobles voisins
  function chemin(Z) {
    var avant = NOBLES.filter(function (z) { return z < Z; }).pop(), apres = NOBLES.filter(function (z) { return z > Z; })[0];
    var perdre = Z - avant, gagner = apres - Z, perd = perdre < gagner;
    return { avant: avant, apres: apres, perdre: perdre, gagner: gagner, perd: perd, q: perd ? perdre : -gagner, vers: perd ? avant : apres };
  }
  // les atomes dont on prévoit l'ion : ni l'hydrogène, ni les gaz nobles, ni la colonne 14, ni le bore
  var IONISABLES = E.filter(function (e) { return e.Z > 2 && !e.noble && e.colonne !== 14 && e.sym !== 'B'; });
  // au-delà de l'argon : seulement par leur colonne
  var LOIN = [{ sym: 'K', le: 'Le potassium', colonne: 1 }, { sym: 'Ca', le: 'Le calcium', colonne: 2 }, { sym: 'Br', le: 'Le brome', colonne: 17 }, { sym: 'I', le: 'L\'iode', colonne: 17 },
              { sym: 'Se', le: 'Le sélénium', colonne: 16 }, { sym: 'Rb', le: 'Le rubidium', colonne: 1 }];
  function chargeColonne(c) { return chemin(E.filter(function (e) { return e.colonne === c && e.periode === 3; })[0].Z).q; }

  /* --- Les écritures ---------------------------------------------------- */
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function ecrit(sym, q) { return sym + '<sup>' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') + '</sup>'; }
  function charge(q) { return Math.abs(q) + (q > 0 ? '+' : '−'); }
  function noble(Z) { return E[Z - 1].le + ' ' + E[Z - 1].sym; }
  function atome(e) { return maj(e.le) + ' ' + e.sym + ' (Z = ' + e.Z + ') a pour formule électronique ' + b(formule(e.Z)) + '.'; }
  function etapeChemin(e) {
    var k = chemin(e.Z);
    return 'Gaz nobles voisins : ' + noble(k.avant) + ' (' + s(k.avant, 'électron') + ') et ' + noble(k.apres) + ' (' + s(k.apres, 'électron') + '). ' +
           'Perdre ' + s(k.perdre, 'électron') + ' ou en gagner ' + k.gagner + ' : le plus court est d\'en ' + (k.perd ? 'perdre ' + k.perdre : 'gagner ' + k.gagner) + '.';
  }

  /* ======================================================================= */
  /* P1 — les gaz nobles, le duet et l'octet                                 */
  /* ======================================================================= */
  function satureVf(rnd) {
    var e = rnd.booleen(0.4) ? E[rnd.choix(NOBLES) - 1] : rnd.choix(E.filter(function (x) { return !x.noble; })), vrai = e.noble;
    var max = e.periode === 1 ? 2 : 8;
    return { famille: 'sature-vf', enonce: p('La formule électronique d\'un atome est ' + b(formule(e.Z)) + '.') + p('Vrai ou faux : sa couche de valence est ' + b('saturée') + ' (duet ou octet).'), type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: ['Couche de valence : n = ' + e.periode + ', avec ' + s(e.valence, 'électron') + '. Elle est saturée avec ' + max + ' électrons (' + (max === 2 ? 'duet' : 'octet') + ').',
                      (vrai ? b('Vrai') : b('Faux')) + ' : ' + (vrai ? 'c\'est ' + noble(e.Z) + ', un gaz noble.' : e.valence + ' n\'est pas ' + max + ' : cet atome (' + e.le + ') n\'est pas un gaz noble.')],
             indices: ['Compte les électrons de la dernière couche : il en faut 2 pour n = 1, 8 pour n = 2 ou 3.'], duree: 40 };
  }
  function valenceNoble(rnd) {
    var e = rnd.choix(E.filter(function (x) { return x.Z > 2; }));
    return { famille: 'valence', enonce: p(atome(e)) + p('Combien d\'électrons porte sa ' + b('couche de valence') + ' ?'), type: 'nombre', reponse: e.valence,
             etapes: ['La couche de valence est la dernière occupée : n = ' + e.periode + '.', 'Elle porte ' + b(s(e.valence, 'électron')) + (e.noble ? ' : c\'est un octet.' : '.')],
             indices: ['Additionne les électrons des sous-couches ' + e.periode + 's et ' + e.periode + 'p.'], duree: 35 };
  }
  var NOTIONS_1 = [
    { q: 'les gaz nobles sont des éléments très réactifs', vrai: false, d: 'Au contraire : ils ne réagissent presque pas, ils sont très stables.' },
    { q: 'la couche de valence d\'un gaz noble est saturée', vrai: true, d: 'C\'est ce qui explique leur stabilité.' },
    { q: 'l\'atome d\'hélium a une configuration en duet', vrai: true, d: '1s<sup>2</sup> : 2 électrons sur la couche n = 1.' },
    { q: 'l\'atome de néon a une configuration en octet', vrai: true, d: '1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> : 8 électrons sur la couche n = 2.' },
    { q: 'un octet, ce sont 8 électrons sur la couche de valence', vrai: true, d: 'C\'est le cas du néon et de l\'argon.' },
    { q: 'un duet, ce sont 2 électrons sur la couche de valence n = 1', vrai: true, d: 'C\'est le cas de l\'hélium.' },
    { q: 'l\'atome d\'argon a 18 électrons sur sa couche de valence', vrai: false, d: 'Il a 18 électrons en tout, mais 8 sur sa couche de valence (n = 3).' },
    { q: 'les atomes tendent à acquérir la configuration électronique du gaz noble le plus proche', vrai: true, d: 'C\'est la règle de stabilité.' }
  ];
  var NOTIONS_4 = [
    { q: 'en devenant un ion, un atome change son nombre de protons', vrai: false, d: 'Seul le nombre d\'électrons change ; le noyau reste le même.' },
    { q: 'l\'ion Na<sup>+</sup> et l\'atome de néon ont la même formule électronique', vrai: true, d: 'Tous deux ont 10 électrons : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>.' },
    { q: 'l\'ion Na<sup>+</sup> et l\'atome de néon appartiennent au même élément chimique', vrai: false, d: 'Na<sup>+</sup> a 11 protons, le néon 10 : même formule électronique, mais deux éléments différents.' },
    { q: 'les atomes d\'une même colonne forment des ions monoatomiques de même charge', vrai: true, d: 'Ils ont le même nombre d\'électrons de valence.' },
    { q: 'les gaz nobles forment facilement des ions', vrai: false, d: 'Ils sont déjà stables : leur couche de valence est saturée.' },
    { q: 'pour devenir stable, un atome peut aussi se lier à d\'autres atomes et former une molécule', vrai: true, d: 'C\'est l\'autre moyen : mettre des électrons en commun.' },
    { q: 'les halogènes forment des ions qui portent une charge négative', vrai: true, d: 'Colonne 17 : ils gagnent 1 électron (F<sup>−</sup>, Cl<sup>−</sup>).' },
    { q: 'un atome de la colonne 2 forme un ion de charge 2−', vrai: false, d: 'Il perd ses 2 électrons de valence : la charge est 2+.' },
    { q: 'l\'ion Cl<sup>−</sup> a 8 électrons sur sa couche de valence', vrai: true, d: '1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>6</sup>, comme l\'argon : un octet.' },
    { q: 'l\'ion Li<sup>+</sup> a une configuration en duet', vrai: true, d: 'Il lui reste 2 électrons : 1s<sup>2</sup>, comme l\'hélium.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d, 'À retenir : un atome tend à acquérir la configuration du gaz noble le plus proche.'],
             indices: ['Pense à la couche de valence des gaz nobles.'], duree: 30 };
  }

  /* ======================================================================= */
  /* P2 — le gaz noble le plus proche, ce qu'il faut perdre ou gagner        */
  /* ======================================================================= */
  function nobleProche(rnd) {
    var e = rnd.choix(IONISABLES), k = chemin(e.Z), choix = rnd.melange(['l\'hélium He', 'le néon Ne', 'l\'argon Ar', 'le krypton Kr']);
    return { famille: 'noble-proche', enonce: p(atome(e)) + p('Quel est le ' + b('gaz noble le plus proche') + ' ?') + p('<i>Hélium : 2 électrons · néon : 10 · argon : 18 · krypton : 36.</i>'), type: 'qcm', choix: choix, correct: choix.indexOf(noble(k.vers)),
             etapes: [etapeChemin(e), 'Le gaz noble le plus proche est donc ' + b(noble(k.vers)) + '.'],
             indices: ['Compare le nombre d\'électrons de l\'atome à ceux des deux gaz nobles qui l\'encadrent.'], duree: 50 };
  }
  function echange(rnd) {
    var e = rnd.choix(IONISABLES), k = chemin(e.Z);
    var bon = (k.perd ? 'perdre ' : 'gagner ') + s(Math.abs(k.q), 'électron');
    var choix = rnd.melange(['perdre ' + s(k.perdre, 'électron'), 'gagner ' + s(k.gagner, 'électron'), 'gagner ' + s(k.perdre, 'électron'), 'perdre ' + s(k.gagner, 'électron')]);
    return { famille: 'echange', enonce: p(atome(e)) + p('Pour acquérir la configuration du gaz noble le plus proche, cet atome doit :'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: [etapeChemin(e), 'L\'atome doit donc ' + b(bon) + '.'],
             indices: ['Hélium : 2 électrons, néon : 10, argon : 18.', 'Choisis le chemin le plus court.'], duree: 55 };
  }

  /* ======================================================================= */
  /* P3 — l'ion : sa formule, sa formule électronique, ses électrons         */
  /* ======================================================================= */
  function ionFormule(rnd) {
    var e = rnd.choix(IONISABLES), k = chemin(e.Z), autre = k.perd ? k.gagner : k.perdre;
    var bon = ecrit(e.sym, k.q), choix = rnd.melange([bon, ecrit(e.sym, -k.q), ecrit(e.sym, k.q > 0 ? -autre : autre), ecrit(e.sym, k.q > 0 ? autre : -autre)]);
    return { famille: 'ion-formule', enonce: p(atome(e)) + p('Quel ' + b('ion monoatomique') + ' cet atome forme-t-il ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: [etapeChemin(e), 'Un électron porte une charge négative : en ' + (k.perd ? 'perdre' : 'gagner') + ' ' + Math.abs(k.q) + ' donne une charge ' + charge(k.q) + '.', 'L\'ion formé est ' + b(bon) + '.'],
             indices: ['Cherche le gaz noble le plus proche.', 'Perdre des électrons donne un cation (+), en gagner donne un anion (−).'], duree: 65 };
  }
  function configIon(rnd) {
    var e = rnd.choix(IONISABLES), k = chemin(e.Z), n = e.Z - k.q;
    // leurres : la formule de l'atome, celle de l'ion de signe opposé, un électron de plus ou de moins
    var cand = [e.Z, e.Z + k.q, n + 1, n - 1, n - 2, n - 8].filter(function (x, i, t) { return x >= 1 && x <= 18 && x !== n && t.indexOf(x) === i; }).slice(0, 3);
    var choix = rnd.melange([n].concat(cand).map(formule));
    return { famille: 'config-ion', enonce: p('L\'atome ' + (/^l'/.test(e.le) ? 'd\'' + e.nom : 'de ' + e.nom) + ' (Z = ' + e.Z + ') forme l\'ion ' + b(ecrit(e.sym, k.q)) + '.') + p('Quelle est la ' + b('formule électronique') + ' de cet ion ?'), type: 'qcm', choix: choix, correct: choix.indexOf(formule(n)),
             etapes: ['L\'atome a ' + e.Z + ' électrons. La charge ' + charge(k.q) + ' dit qu\'il en a ' + (k.perd ? 'perdu ' : 'gagné ') + Math.abs(k.q) + ' : l\'ion a ' + e.Z + (k.perd ? ' − ' : ' + ') + Math.abs(k.q) + ' = ' + n + ' électrons.',
                      'Formule électronique : ' + b(formule(n)) + ', celle ' + (/^l'/.test(E[n - 1].le) ? 'de ' + E[n - 1].le : 'du ' + E[n - 1].nom) + '.'],
             indices: ['Calcule d\'abord le nombre d\'électrons de l\'ion.', 'Un ion stable a la formule électronique d\'un gaz noble.'], duree: 65 };
  }
  function electronsIon(rnd) {
    var e = rnd.choix(IONISABLES), k = chemin(e.Z);
    return { famille: 'electrons-ion', enonce: p(atome(e)) + p('Combien d\'' + b('électrons') + ' possède l\'ion monoatomique stable que forme cet atome ?'), type: 'nombre', reponse: k.vers,
             etapes: [etapeChemin(e), 'L\'ion ' + ecrit(e.sym, k.q) + ' a donc ' + e.Z + (k.perd ? ' − ' : ' + ') + Math.abs(k.q) + ' = ' + b(s(k.vers, 'électron')) + ', comme ' + noble(k.vers) + '.'],
             indices: ['L\'ion a autant d\'électrons que le gaz noble le plus proche.'], duree: 55 };
  }

  /* ======================================================================= */
  /* P4 — la charge selon la colonne, les ions d'un même gaz noble           */
  /* ======================================================================= */
  var COLS_ION = [1, 2, 13, 15, 16, 17];
  function etapeColonne(c, q) {
    var v = c % 10;
    return 'Colonne ' + c + ' : ' + s(v, 'électron') + ' de valence. Le plus court est d\'en ' + (q > 0 ? 'perdre ' + v : 'gagner ' + (8 - v)) + ' : charge ' + charge(q) + '.';
  }
  function chargeCol(rnd) {
    var c = rnd.choix(COLS_ION), q = chargeColonne(c), v = c % 10;
    var choix = rnd.melange([q, -q, q > 0 ? -(8 - v) : v, q > 0 ? 8 - v : -v].map(charge));
    return { famille: 'charge-colonne', enonce: p('Un élément se trouve dans la ' + b('colonne ' + c) + ' de la classification périodique.') + p('Quelle est la charge de l\'ion monoatomique que forme son atome ?'), type: 'qcm', choix: choix, correct: choix.indexOf(charge(q)),
             etapes: [etapeColonne(c, q), 'Réponse : ' + b(charge(q)) + '.'],
             indices: ['Le chiffre des unités de la colonne est le nombre d\'électrons de valence.', 'Colonnes 1, 2, 13 : l\'atome perd. Colonnes 15, 16, 17 : il gagne.'], duree: 50 };
  }
  function ionLoin(rnd) {
    var x = rnd.choix(LOIN), q = chargeColonne(x.colonne), v = x.colonne % 10, autre = q > 0 ? 8 - v : v;
    var bon = ecrit(x.sym, q), choix = rnd.melange([bon, ecrit(x.sym, -q), ecrit(x.sym, q > 0 ? -autre : autre), ecrit(x.sym, q > 0 ? autre : -autre)]);
    return { famille: 'ion-colonne', enonce: p(x.le + ' ' + x.sym + ' se trouve dans la ' + b('colonne ' + x.colonne) + ' de la classification périodique.') + p('Quel ion monoatomique forme-t-il ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Les atomes d\'une même colonne forment des ions de même charge.', etapeColonne(x.colonne, q), 'L\'ion formé est ' + b(bon) + '.'],
             indices: ['Pense à un élément de la même colonne dont tu connais l\'ion.'], duree: 50 };
  }
  // les ions stables, classés par le gaz noble dont ils ont la formule électronique
  var IONS_STABLES = IONISABLES.map(function (e) { var k = chemin(e.Z); return { e: e, q: k.q, vers: k.vers }; });
  function memeConfig(rnd) {
    var vers = rnd.choix(NOBLES), bons = IONS_STABLES.filter(function (i) { return i.vers === vers; }), bon = rnd.choix(bons);
    var autres = rnd.melange(IONS_STABLES.filter(function (i) { return i.vers !== vers; })).slice(0, 3);
    function ec(i) { return ecrit(i.e.sym, i.q) + ' (Z = ' + i.e.Z + ')'; }
    var choix = rnd.melange([bon].concat(autres).map(ec));
    return { famille: 'meme-config', enonce: p('Quel ion a la ' + b('même formule électronique') + ' que ' + noble(vers) + ' (' + formule(vers) + ') ?'), type: 'qcm', choix: choix, correct: choix.indexOf(ec(bon)),
             etapes: [maj(E[vers - 1].le) + ' a ' + s(vers, 'électron') + ' : on cherche l\'ion qui en a autant.',
                      'L\'ion ' + ecrit(bon.e.sym, bon.q) + ' a ' + bon.e.Z + (bon.q > 0 ? ' − ' : ' + ') + Math.abs(bon.q) + ' = ' + vers + ' électrons : c\'est ' + b(ec(bon)) + '.',
                      'Les autres : ' + autres.map(function (i) { return ecrit(i.e.sym, i.q) + ', ' + s(i.e.Z - i.q, 'électron'); }).join(' ; ') + '.'],
             indices: ['Nombre d\'électrons d\'un ion : Z moins sa charge.'], duree: 70 };
  }

  MathsExos.register({
    id: 'pc-stabilite-ions',
    competence: 'pc-stabilite-ions',
    level: '2nde',
    titre: 'Stabilité et ions monoatomiques',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 38 ? satureVf(rnd) : r <= 68 ? valenceNoble(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return r <= 50 ? nobleProche(rnd) : echange(rnd);
      if (palier === 3) return r <= 40 ? ionFormule(rnd) : r <= 72 ? configIon(rnd) : electronsIon(rnd);
      return r <= 26 ? chargeCol(rnd) : r <= 50 ? ionLoin(rnd) : r <= 76 ? memeConfig(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
