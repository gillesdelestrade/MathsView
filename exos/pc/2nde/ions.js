/*
 * pc-ions — ions monoatomiques et solides ioniques (leçon 2nde « Ions et
 * solides ioniques », fiche A5 du livre de la classe).
 *
 * Les formes suivent les trois volets de la leçon :
 *   P1  cation ou anion, nombre de protons et d'électrons d'un ion à partir
 *       de sa formule et de Z, des vrai/faux ;
 *   P2  écrire la formule d'un ion à partir de ses protons et de ses
 *       électrons, dire ce que l'atome a perdu ou gagné, même élément ou non ;
 *   P3  formule d'un solide ionique à partir de ses deux ions, nombre d'ions
 *       qu'il faut pour compenser une charge, échantillon neutre ou non ;
 *   P4  retrouver un ion à partir de la formule du solide et de l'autre ion,
 *       compter les ions d'un cristal, atomes / molécules / ions, vrai/faux.
 *
 * Les charges des ions sont toujours données ou déduites d'un compte : savoir
 * pourquoi tel atome donne tel ion relève d'une autre leçon. Les solides sont
 * de vrais solides ioniques. Charges et indices sont écrits en HTML
 * (<sup>, <sub>), sans LaTeX.
 */
(function () {
  'use strict';

  // les ions : symbole, numéro atomique, charge, nom de l'ion, « de + élément »
  var IONS = {
    Li: { sym: 'Li', Z: 3, q: 1, ion: 'lithium', de: 'de lithium' }, Na: { sym: 'Na', Z: 11, q: 1, ion: 'sodium', de: 'de sodium' },
    K: { sym: 'K', Z: 19, q: 1, ion: 'potassium', de: 'de potassium' }, Ag: { sym: 'Ag', Z: 47, q: 1, ion: 'argent', de: 'd\'argent' },
    Mg: { sym: 'Mg', Z: 12, q: 2, ion: 'magnésium', de: 'de magnésium' }, Ca: { sym: 'Ca', Z: 20, q: 2, ion: 'calcium', de: 'de calcium' },
    Zn: { sym: 'Zn', Z: 30, q: 2, ion: 'zinc', de: 'de zinc' }, Cu: { sym: 'Cu', Z: 29, q: 2, ion: 'cuivre(II)', de: 'de cuivre' },
    Fe2: { sym: 'Fe', Z: 26, q: 2, ion: 'fer(II)', de: 'de fer' }, Fe3: { sym: 'Fe', Z: 26, q: 3, ion: 'fer(III)', de: 'de fer' },
    Al: { sym: 'Al', Z: 13, q: 3, ion: 'aluminium', de: 'd\'aluminium' },
    F: { sym: 'F', Z: 9, q: -1, ion: 'fluorure', de: 'de fluor' }, Cl: { sym: 'Cl', Z: 17, q: -1, ion: 'chlorure', de: 'de chlore' },
    Br: { sym: 'Br', Z: 35, q: -1, ion: 'bromure', de: 'de brome' }, I: { sym: 'I', Z: 53, q: -1, ion: 'iodure', de: 'd\'iode' },
    O: { sym: 'O', Z: 8, q: -2, ion: 'oxyde', de: 'd\'oxygène' }, S: { sym: 'S', Z: 16, q: -2, ion: 'sulfure', de: 'de soufre' },
    N: { sym: 'N', Z: 7, q: -3, ion: 'nitrure', de: 'd\'azote' }
  };
  var TOUS = Object.keys(IONS).map(function (k) { return IONS[k]; });
  // de vrais solides ioniques : cation, anion
  var SOLIDES = ('Na Cl|K Cl|Li F|Na F|K Br|K I|Ag Cl|Ag Br|Ca F|Mg Cl|Ca Cl|Zn Cl|Cu Cl|Fe2 Cl|Fe3 Cl|Al Cl|Mg O|Ca O|Cu O|Zn O|Fe2 O|Na O|K O|Li O|' +
                 'Ag S|Na S|K S|Al O|Fe3 O|Al S|Mg S|Zn S|Cu S|Fe2 S|Mg N|Li N|Ca N|Al N|Mg Br|Ca Br|Al F|Mg F').split('|').map(function (t) {
    var x = t.split(' ');
    return { cat: IONS[x[0]], an: IONS[x[1]] };
  });
  var INEGAUX = SOLIDES.filter(function (s) { return s.cat.q !== -s.an.q; });       // charges différentes : les indices comptent

  /* --- Les écritures ---------------------------------------------------- */
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  // « Al³⁺ » : la charge en exposant, le chiffre (s'il n'est pas 1) puis le signe
  function ecrit(sym, q) { return sym + '<sup>' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') + '</sup>'; }
  function fi(i) { return ecrit(i.sym, i.q); }
  function signe(q) { return (q > 0 ? '+' : '−') + Math.abs(q); }
  function pgcd(u, v) { while (v) { var t = u % v; u = v; v = t; } return u; }
  function nombres(so) { var qc = so.cat.q, qa = -so.an.q, m = qc * qa / pgcd(qc, qa); return { cat: m / qc, an: m / qa }; }
  function ind(n) { return n > 1 ? '<sub>' + n + '</sub>' : ''; }
  function brute(sc, nc, sa, na) { return sc + ind(nc) + sa + ind(na); }
  function formule(so) { var n = nombres(so); return brute(so.cat.sym, n.cat, so.an.sym, n.an); }
  function nomSolide(so) { return so.an.ion + (/^a/.test(so.cat.ion) ? ' d\'' : ' de ') + so.cat.ion; }
  function leSolide(so) { var n = nomSolide(so); return (/^[aeiouy]/.test(n) ? 'L\'' : 'Le ') + n; }
  function deSolide(so) { var n = nomSolide(so); return (/^[aeiouy]/.test(n) ? 'd\'' : 'de ') + n; }
  function neutralite(so) { var n = nombres(so); return n.cat + ' × (' + signe(so.cat.q) + ') + ' + n.an + ' × (' + signe(so.an.q) + ') = 0'; }

  /* ======================================================================= */
  /* P1 — cation ou anion, protons et électrons                              */
  /* ======================================================================= */
  function nature(rnd) {
    var i = rnd.choix(TOUS), dit = rnd.booleen() ? 'cation' : 'anion', vrai = (i.q > 0) === (dit === 'cation');
    return { famille: 'nature', enonce: p('Vrai ou faux : l\'ion ' + b(fi(i)) + ' est un ' + b(dit) + '.'), type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: ['La charge de cet ion est ' + (i.q > 0 ? 'positive' : 'négative') + ' : l\'atome a ' + (i.q > 0 ? 'perdu' : 'gagné') + ' ' + s(Math.abs(i.q), 'électron') + '.',
                      (vrai ? b('Vrai') : b('Faux')) + ' : c\'est un ' + b(i.q > 0 ? 'cation' : 'anion') + '. Un cation est chargé positivement, un anion négativement.'],
             indices: ['Regarde le signe de la charge.'], duree: 35 };
  }
  function compte(rnd) {
    var i = rnd.choix(TOUS), n = Math.abs(i.q), quoi = rnd.booleen(0.35) ? 'protons' : 'electrons', N = i.Z - i.q;
    var debut = p('L\'élément dont le symbole est ' + i.sym + ' a pour numéro atomique ' + b('Z = ' + i.Z) + '.');
    if (quoi === 'protons') {
      return { famille: 'protons-ion', enonce: debut + p('Combien de ' + b('protons') + ' l\'ion ' + i.ion + ' ' + b(fi(i)) + ' possède-t-il ?'), type: 'nombre', reponse: i.Z,
               etapes: ['Quand un atome devient un ion, seul son nombre d\'électrons change : le noyau reste le même.', 'L\'ion ' + fi(i) + ' a donc Z = ' + b(s(i.Z, 'proton')) + ', comme l\'atome.'],
               indices: ['Qu\'est-ce qui change quand un atome devient un ion ?'], duree: 50 };
    }
    return { famille: 'electrons-ion', enonce: debut + p('Combien d\'' + b('électrons') + ' l\'ion ' + i.ion + ' ' + b(fi(i)) + ' possède-t-il ?'), type: 'nombre', reponse: N,
             etapes: ['L\'atome, neutre, a autant d\'électrons que de protons : ' + i.Z + '.',
                      'La charge ' + signe(i.q) + ' dit que l\'atome a ' + (i.q > 0 ? 'perdu' : 'gagné') + ' ' + s(n, 'électron') + '.',
                      i.Z + (i.q > 0 ? ' − ' : ' + ') + n + ' = ' + b(s(N, 'électron')) + '.'],
             indices: ['Combien d\'électrons possède l\'atome ?', 'Le signe + veut dire que des électrons ont été perdus, le signe − qu\'ils ont été gagnés.'], duree: 70 };
  }
  var NOTIONS_1 = [
    { q: 'un ion monoatomique est un atome qui a perdu ou gagné un ou plusieurs électrons', vrai: true, d: 'C\'est la définition.' },
    { q: 'un cation est un ion chargé négativement', vrai: false, d: 'Un cation est chargé positivement ; c\'est l\'anion qui est chargé négativement.' },
    { q: 'un atome qui gagne des électrons devient un anion', vrai: true, d: 'Il a alors plus d\'électrons (−) que de protons (+).' },
    { q: 'un atome qui perd des électrons devient un ion chargé négativement', vrai: false, d: 'Il lui reste plus de protons (+) que d\'électrons (−) : c\'est un cation, chargé positivement.' },
    { q: 'quand un atome devient un ion, son nombre de protons change', vrai: false, d: 'Seul le nombre d\'électrons change ; le noyau reste le même.' },
    { q: 'un atome et l\'ion qu\'il forme appartiennent au même élément chimique', vrai: true, d: 'Ils ont le même numéro atomique Z.' },
    { q: 'un ion est électriquement neutre', vrai: false, d: 'Un ion porte une charge ; c\'est l\'atome qui est neutre.' },
    { q: 'un élément chimique est défini par son numéro atomique Z', vrai: true, d: 'Toutes les entités de même Z appartiennent au même élément.' }
  ];
  var NOTIONS_4 = [
    { q: 'un solide ionique est électriquement neutre', vrai: true, d: 'Les charges des cations compensent celles des anions.' },
    { q: 'dans la formule d\'un solide ionique, on écrit le cation en premier', vrai: true, d: 'NaCl, CaF<sub>2</sub>, Fe<sub>2</sub>O<sub>3</sub> : le cation d\'abord.' },
    { q: 'dans la formule d\'un solide ionique, on écrit les charges des ions', vrai: false, d: 'On écrit NaCl, pas Na<sup>+</sup>Cl<sup>−</sup> : seuls les nombres d\'ions apparaissent, en indice.' },
    { q: 'un solide ionique contient toujours autant de cations que d\'anions', vrai: false, d: 'Dans CaF<sub>2</sub>, il y a deux ions F<sup>−</sup> pour un ion Ca<sup>2+</sup> : ce sont les charges qui se compensent.' },
    { q: 'le chlorure de sodium est constitué de molécules NaCl', vrai: false, d: 'C\'est un solide ionique : il est constitué d\'ions Na<sup>+</sup> et Cl<sup>−</sup>.' },
    { q: 'les isotopes d\'un élément ont le même numéro atomique', vrai: true, d: 'Ils ne diffèrent que par leur nombre de neutrons.' },
    { q: 'l\'ion Na<sup>+</sup> et l\'atome Na ont le même nombre d\'électrons', vrai: false, d: 'L\'ion Na<sup>+</sup> a un électron de moins que l\'atome : 10 au lieu de 11.' },
    { q: 'l\'ion Cl<sup>−</sup> et l\'atome Cl ont le même nombre de protons', vrai: true, d: 'Tous deux ont 17 protons : c\'est le même élément.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai.') : b('Faux.')) + ' ' + v.d, 'À retenir : un ion est un atome qui a perdu ou gagné des électrons ; son noyau ne change pas.'],
             indices: ['Reviens aux définitions.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P2 — écrire la formule d'un ion                                         */
  /* ======================================================================= */
  function formuleIon(rnd) {
    var i = rnd.choix(TOUS), n = Math.abs(i.q), sg = i.q > 0 ? 1 : -1, n2 = n === 1 ? 2 : n - 1, N = i.Z - i.q;
    var bon = fi(i), choix = rnd.melange([bon, ecrit(i.sym, -i.q), ecrit(i.sym, sg * n2), ecrit(i.sym, -sg * n2)]);
    return { famille: 'formule-ion', enonce: p('Un ion de l\'élément ' + i.sym + ' possède ' + b(s(i.Z, 'proton')) + ' et ' + b(s(N, 'électron')) + '.') + p('Quelle est sa formule ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['On compte les charges : ' + i.Z + ' charges + (protons) et ' + N + ' charges − (électrons).', 'Charge de l\'ion : +' + i.Z + ' − ' + N + ' = ' + signe(i.q) + '.',
                      'On l\'écrit en haut à droite du symbole' + (n === 1 ? ', sans le chiffre 1' : ', le chiffre puis le signe') + ' : ' + b(bon) + '.'],
             indices: ['Y a-t-il plus de protons ou plus d\'électrons ?', 'La charge vaut : nombre de protons − nombre d\'électrons.'], duree: 80 };
  }
  function echange(rnd) {
    var i = rnd.choix(TOUS), n = Math.abs(i.q), v = i.q > 0 ? 'perdu' : 'gagné', autre = i.q > 0 ? 'gagné' : 'perdu';
    var bon = v + ' ' + s(n, 'électron'), choix = rnd.melange([bon, autre + ' ' + s(n, 'électron'), v + ' ' + s(n, 'proton'), autre + ' ' + s(n, 'proton')]);
    return { famille: 'echange', enonce: p('Pour devenir l\'ion ' + i.ion + ' ' + b(fi(i)) + ', un atome ' + i.de + ' a :'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Le noyau ne change jamais : ce sont des électrons qui sont échangés, pas des protons.',
                      'La charge est ' + (i.q > 0 ? 'positive : il manque' : 'négative : il y a') + ' ' + s(n, 'électron') + (i.q > 0 ? '' : ' en trop') + '. L\'atome a donc ' + b(bon) + '.'],
             indices: ['Un électron porte une charge négative : en perdre rend l\'ion positif.'], duree: 60 };
  }
  function memeElement(rnd) {
    var i = rnd.choix(TOUS), N = i.Z - i.q, meme = rnd.booleen();
    // même élément : l'atome (Z, Z) et son ion (Z, N) ; sinon l'ion (Z, N) et un atome qui a autant d'électrons que lui (N, N)
    var e1 = meme ? [i.Z, i.Z] : [i.Z, N], e2 = meme ? [i.Z, N] : [N, N];
    return { famille: 'meme-element', enonce: p('Une entité possède ' + b(s(e1[0], 'proton') + ' et ' + s(e1[1], 'électron')) + ' ; une autre ' + b(s(e2[0], 'proton') + ' et ' + s(e2[1], 'électron')) + '.') +
               p('Vrai ou faux : elles appartiennent au même élément chimique.'), type: 'vraifaux', correct: meme ? 0 : 1,
             etapes: ['Un élément chimique est défini par son nombre de protons, Z. Le nombre d\'électrons ne compte pas.',
                      meme ? b('Vrai') + ' : toutes deux ont ' + s(i.Z, 'proton') + '. La première est un atome (neutre), la seconde un ion de charge ' + signe(i.q) + '.'
                           : b('Faux') + ' : ' + e1[0] + ' protons pour l\'une, ' + e2[0] + ' pour l\'autre. Elles ont le même nombre d\'électrons, mais ce n\'est pas ce qui définit l\'élément.'],
             indices: ['Qu\'est-ce qui définit un élément chimique ?'], duree: 55 };
  }

  /* ======================================================================= */
  /* P3 — la neutralité du solide ionique                                    */
  /* ======================================================================= */
  function formuleSolide(rnd) {
    var so = rnd.choix(rnd.booleen(0.7) ? INEGAUX : SOLIDES), n = nombres(so), c = so.cat.sym, a = so.an.sym, qc = so.cat.q, qa = -so.an.q;
    var bon = formule(so), leurres = [brute(c, n.an, a, n.cat), brute(c, 1, a, 1), brute(c, qc, a, qa), brute(c, 2, a, 1), brute(c, 1, a, 2), brute(c, 2, a, 3), brute(c, 3, a, 2)];
    var choix = [bon];
    leurres.forEach(function (l) { if (choix.length < 4 && choix.indexOf(l) < 0) choix.push(l); });
    choix = rnd.melange(choix);
    return { famille: 'formule-solide', enonce: p(leSolide(so) + ' est un solide ionique constitué d\'ions ' + b(fi(so.cat)) + ' et d\'ions ' + b(fi(so.an)) + '.') + p('Quelle est sa formule ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Le solide est neutre : les charges ' + signe(qc) + ' des cations doivent compenser les charges ' + signe(-qa) + ' des anions.',
                      'Les plus petits nombres qui conviennent : ' + s(n.cat, 'ion') + ' ' + fi(so.cat) + ' pour ' + s(n.an, 'ion') + ' ' + fi(so.an) + ', car ' + neutralite(so) + '.',
                      'On écrit le cation d\'abord, sans les charges, les nombres d\'ions en indice (le 1 ne s\'écrit pas) : ' + b(bon) + '.'],
             indices: ['La somme des charges du solide doit être nulle.', 'Cherche combien de cations et d\'anions il faut pour que les charges se compensent.'], duree: 100 };
  }
  function compenser(rnd) {
    var so = rnd.choix(INEGAUX), n = nombres(so), m = rnd.entier(1, 4), versAnion = rnd.booleen();
    var donne = versAnion ? so.cat : so.an, cherche = versAnion ? so.an : so.cat, k = (versAnion ? n.cat : n.an) * m, rep = (versAnion ? n.an : n.cat) * m, total = k * Math.abs(donne.q);
    return { famille: 'compenser', enonce: p('Combien d\'ions ' + cherche.ion + ' ' + b(fi(cherche)) + ' faut-il pour compenser la charge de ' + b(s(k, 'ion') + ' ' + fi(donne)) + ' ?'), type: 'nombre', reponse: rep,
             etapes: ['Charge à compenser : ' + k + ' × (' + signe(donne.q) + ') = ' + signe(k * donne.q) + '.',
                      'Chaque ion ' + fi(cherche) + ' apporte une charge ' + signe(cherche.q) + ' : il en faut ' + total + ' ÷ ' + Math.abs(cherche.q) + ' = ' + b(String(rep)) + '.',
                      'Vérification : ' + k + ' × (' + signe(donne.q) + ') + ' + rep + ' × (' + signe(cherche.q) + ') = 0.'],
             indices: ['Calcule d\'abord la charge totale à compenser.', 'La somme de toutes les charges doit être nulle.'], duree: 90 };
  }
  function neutreVf(rnd) {
    var so = rnd.choix(INEGAUX), n = nombres(so), m = rnd.entier(1, 3), cas = rnd.choix(['oui', 'oui', 'inverse', 'egal']);
    var nc = cas === 'inverse' ? n.an * m : cas === 'egal' ? Math.max(n.cat, n.an) * m : n.cat * m, na = cas === 'inverse' ? n.cat * m : cas === 'egal' ? Math.max(n.cat, n.an) * m : n.an * m;
    var plus = nc * so.cat.q, moins = na * -so.an.q, neutre = plus === moins;
    return { famille: 'neutre-vf', enonce: p('Un échantillon contient ' + b(s(nc, 'ion') + ' ' + fi(so.cat)) + ' et ' + b(s(na, 'ion') + ' ' + fi(so.an)) + '.') + p('Vrai ou faux : il est électriquement neutre.'), type: 'vraifaux', correct: neutre ? 0 : 1,
             etapes: ['Charges positives : ' + nc + ' × (' + signe(so.cat.q) + ') = +' + plus + '. Charges négatives : ' + na + ' × (' + signe(so.an.q) + ') = −' + moins + '.',
                      neutre ? b('Vrai') + ' : +' + plus + ' − ' + moins + ' = 0, les charges se compensent.' : b('Faux') + ' : +' + plus + ' − ' + moins + ' = ' + signe(plus - moins) + ', les charges ne se compensent pas.'],
             indices: ['Additionne les charges de tous les ions.'], duree: 70 };
  }

  /* ======================================================================= */
  /* P4 — retrouver un ion, compter, nommer les entités                      */
  /* ======================================================================= */
  function ionManquant(rnd) {
    var so = rnd.choix(SOLIDES), n = nombres(so), coteX = rnd.booleen() ? 'cat' : 'an', x = so[coteX], autre = so[coteX === 'cat' ? 'an' : 'cat'];
    var q = Math.abs(x.q), sg = x.q > 0 ? 1 : -1, nx = n[coteX], nAutre = n[coteX === 'cat' ? 'an' : 'cat'];
    var q2 = nx > 1 && nx !== q ? nx : q === 1 ? 2 : q - 1;                          // l'indice pris pour la charge, sinon une charge voisine
    var bon = fi(x), choix = rnd.melange([bon, ecrit(x.sym, -x.q), ecrit(x.sym, sg * q2), ecrit(x.sym, -sg * q2)]);
    return { famille: 'ion-manquant', enonce: p('Le solide ionique de formule ' + b(formule(so)) + ' contient des ions ' + autre.ion + ' ' + b(fi(autre)) + '.') + p('Quelle est la formule de l\'autre ion ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['La formule dit : ' + s(n.cat, 'ion') + ' de l\'élément ' + so.cat.sym + ' pour ' + s(n.an, 'ion') + ' de l\'élément ' + so.an.sym + '.',
                      'Les ions ' + fi(autre) + ' apportent ' + nAutre + ' × (' + signe(autre.q) + ') = ' + signe(nAutre * autre.q) + '. Le solide est neutre : ' + (nx > 1 ? 'les ' + nx + ' autres ions doivent' : 'l\'autre ion doit') + ' apporter ' + signe(-nAutre * autre.q) + '.',
                      (nx > 1 ? 'Chacun porte donc ' + signe(-nAutre * autre.q) + ' ÷ ' + nx + ' = ' + signe(x.q) : 'Il porte donc ' + signe(x.q)) + ' : c\'est l\'ion ' + x.ion + ' ' + b(bon) + '.'],
             indices: ['Un solide ionique est neutre : écris que la somme des charges est nulle.', 'Les indices de la formule donnent le nombre de chaque ion, pas leur charge.'], duree: 110 };
  }
  function compterIons(rnd) {
    var so = rnd.choix(INEGAUX), n = nombres(so), m = rnd.choix([100, 200, 300, 500, 1000]), versAnion = rnd.booleen();
    var donne = versAnion ? so.cat : so.an, cherche = versAnion ? so.an : so.cat, k = (versAnion ? n.cat : n.an) * m, rep = (versAnion ? n.an : n.cat) * m;
    function g(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
    return { famille: 'compter-ions', enonce: p('Un grain ' + deSolide(so) + ', de formule ' + b(formule(so)) + ', contient ' + b(g(k) + ' ions ' + fi(donne)) + '.') + p('Combien contient-il d\'ions ' + b(fi(cherche)) + ' ?'), type: 'nombre', reponse: rep,
             etapes: ['La formule ' + formule(so) + ' donne les proportions : ' + s(n.cat, 'ion') + ' ' + fi(so.cat) + ' pour ' + s(n.an, 'ion') + ' ' + fi(so.an) + '.',
                      g(k) + ' ions ' + fi(donne) + ', c\'est ' + g(m) + ' fois ' + (versAnion ? n.cat : n.an) + ' : il y a donc ' + g(m) + ' × ' + (versAnion ? n.an : n.cat) + ' = ' + b(g(rep)) + ' ions ' + fi(cherche) + '.',
                      'Vérification : ' + g(k) + ' × (' + signe(donne.q) + ') + ' + g(rep) + ' × (' + signe(cherche.q) + ') = 0.'],
             indices: ['Les indices de la formule donnent les proportions des deux ions.', 'Le grain est neutre.'], duree: 100 };
  }
  var MATIERES = [
    { quoi: 'Un clou en fer (Fe)', est: 'd\'atomes', d: 'Le fer métallique est un empilement d\'atomes de fer.' },
    { quoi: 'Un fil de cuivre (Cu)', est: 'd\'atomes', d: 'Le cuivre métallique est un empilement d\'atomes de cuivre.' },
    { quoi: 'L\'eau (H<sub>2</sub>O)', e: 'e', est: 'de molécules', d: 'L\'eau est constituée de molécules H<sub>2</sub>O, faites des éléments hydrogène et oxygène.' },
    { quoi: 'Le dioxygène (O<sub>2</sub>)', est: 'de molécules', d: 'Le dioxygène est constitué de molécules O<sub>2</sub>.' },
    { quoi: 'Le chlorure de sodium (NaCl), un solide ionique,', est: 'd\'ions', d: 'Il est constitué d\'ions Na<sup>+</sup> et Cl<sup>−</sup>, en nombres égaux.' },
    { quoi: 'Le fluorure de calcium (CaF<sub>2</sub>), un solide ionique,', est: 'd\'ions', d: 'Il est constitué d\'ions Ca<sup>2+</sup> et F<sup>−</sup> : deux ions fluorure pour un ion calcium.' }
  ];
  function entites(rnd) {
    var m = rnd.choix(MATIERES), choix = rnd.melange(['d\'atomes', 'de molécules', 'd\'ions', 'de noyaux sans électrons']);
    return { famille: 'entites', enonce: p(m.quoi + ' est constitué' + (m.e || '') + ' :'), type: 'qcm', choix: choix, correct: choix.indexOf(m.est),
             etapes: [m.d, 'Les entités de cette espèce chimique sont donc ' + b(m.est.replace(/^d['e] ?/, 'des ')) + '.'],
             indices: ['Une entité chimique est un atome, une molécule ou un ion.'], duree: 45 };
  }

  MathsExos.register({
    id: 'pc-ions',
    competence: 'pc-ions',
    level: '2nde',
    titre: 'Ions et solides ioniques',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 22 ? nature(rnd) : r <= 76 ? compte(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return r <= 44 ? formuleIon(rnd) : r <= 74 ? echange(rnd) : memeElement(rnd);
      if (palier === 3) return r <= 44 ? formuleSolide(rnd) : r <= 74 ? compenser(rnd) : neutreVf(rnd);
      return r <= 36 ? ionManquant(rnd) : r <= 66 ? compterIons(rnd) : r <= 80 ? entites(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
