/*
 * pc-classification — la classification périodique (leçon 2nde « La
 * classification périodique », fiche A6 du livre de la classe).
 *
 * Seuls les 18 premiers éléments sont au programme. Les formes suivent les
 * trois volets de la leçon :
 *   P1  se repérer dans le tableau (il est dessiné dans l'énoncé) : période,
 *       colonne, élément de la même colonne, des vrai/faux sur le rangement ;
 *   P2  de la formule électronique à la place : période, colonne, nombre
 *       d'électrons de valence d'une colonne, place d'un élément dont on
 *       donne Z ;
 *   P3  de la place à l'élément : numéro atomique, formule électronique,
 *       bloc s ou p ;
 *   P4  les familles : reconnaître la famille, trouver un élément de la même
 *       famille d'après les formules électroniques, ion d'un alcalin ou d'un
 *       halogène, des vrai/faux.
 *
 * La place d'un élément est toujours DÉDUITE de sa formule électronique
 * (période = plus grand n, colonne d'après les électrons de valence) : aucune
 * table de places n'est écrite ici. Exposants et tableau sont en HTML, sans
 * LaTeX.
 */
(function () {
  'use strict';

  var NOMS = ('H|hydrogène|l\'hydrogène,He|hélium|l\'hélium,Li|lithium|le lithium,Be|béryllium|le béryllium,B|bore|le bore,C|carbone|le carbone,N|azote|l\'azote,' +
              'O|oxygène|l\'oxygène,F|fluor|le fluor,Ne|néon|le néon,Na|sodium|le sodium,Mg|magnésium|le magnésium,Al|aluminium|l\'aluminium,Si|silicium|le silicium,' +
              'P|phosphore|le phosphore,S|soufre|le soufre,Cl|chlore|le chlore,Ar|argon|l\'argon').split(',');
  var SOUS = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]];
  function remplir(Z) { var r = Z, o = []; SOUS.forEach(function (c) { var n = Math.min(r, c[1]); r -= n; if (n) o.push({ nom: c[0], nb: n, n: +c[0].charAt(0) }); }); return o; }
  function formule(Z) { return remplir(Z).map(function (x) { return x.nom + '<sup>' + x.nb + '</sup>'; }).join(' '); }
  var E = NOMS.map(function (t, i) {
    var x = t.split('|'), Z = i + 1, r = remplir(Z), per = r[r.length - 1].n, bloc = r[r.length - 1].nom.charAt(1);
    var val = r.filter(function (c) { return c.n === per; }).reduce(function (u, c) { return u + c.nb; }, 0);
    return { Z: Z, sym: x[0], nom: x[1], le: x[2], periode: per, valence: val, bloc: bloc, colonne: Z === 2 ? 18 : bloc === 's' ? val : 10 + val };
  });
  var COLONNES = [1, 2, 13, 14, 15, 16, 17, 18];
  function enCol(c) { return E.filter(function (e) { return e.colonne === c; }); }
  // au-delà des 18 premiers : seulement pour les ions des familles
  var ALCALINS = [{ sym: 'Li', nom: 'lithium', le: 'Le lithium' }, { sym: 'Na', nom: 'sodium', le: 'Le sodium' }, { sym: 'K', nom: 'potassium', le: 'Le potassium' }];
  var HALOGENES = [{ sym: 'F', nom: 'fluor', le: 'Le fluor' }, { sym: 'Cl', nom: 'chlore', le: 'Le chlore' }, { sym: 'Br', nom: 'brome', le: 'Le brome' }, { sym: 'I', nom: 'iode', le: 'L\'iode' }];

  /* --- Les écritures ---------------------------------------------------- */
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  function ord(n) { return n === 1 ? '1<sup>re</sup>' : n + '<sup>e</sup>'; }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function somme(Z) { return remplir(Z).map(function (x) { return x.nb; }).join(' + '); }
  // le début du tableau, dessiné : une case par élément, la case « marque » surlignée
  function tableau(marque) {
    var td = 'border:1px solid #94a3b8;width:2.1em;height:1.9em;text-align:center;font-weight:700;color:#1e293b;background:', th = 'font-weight:400;font-size:.8em;color:#64748b;text-align:center;padding:0 .3em';
    var h = '<table style="border-collapse:collapse;margin:.4rem 0"><tr><th></th>' + COLONNES.map(function (c) { return '<th style="' + th + '">' + c + '</th>'; }).join('') + '</tr>';
    [1, 2, 3].forEach(function (per) {
      h += '<tr><th style="' + th + '">' + per + '</th>' + COLONNES.map(function (c) {
        var e = E.filter(function (x) { return x.periode === per && x.colonne === c; })[0];
        return e ? '<td style="' + td + (marque && e === marque ? '#fde047' : '#ffffff') + '">' + e.sym + '</td>' : '<td></td>';
      }).join('') + '</tr>';
    });
    return h + '</table>';
  }
  var LEGENDE = p('Voici le début de la classification périodique : les périodes sont numérotées à gauche, les colonnes en haut.');

  /* ======================================================================= */
  /* P1 — se repérer dans le tableau                                         */
  /* ======================================================================= */
  function lire(rnd) {
    var e = rnd.choix(E), quoi = rnd.booleen() ? 'periode' : 'colonne';
    return { famille: 'lire-' + quoi, enonce: LEGENDE + tableau(e) + p('Dans quelle ' + b(quoi === 'periode' ? 'période' : 'colonne') + ' se trouve ' + e.le + ' ' + e.sym + ' (case jaune) ? Donne son numéro.'),
             type: 'nombre', reponse: quoi === 'periode' ? e.periode : e.colonne,
             etapes: quoi === 'periode' ? ['Une période est une ' + b('ligne') + ' du tableau.', maj(e.le) + ' est sur la ' + ord(e.periode) + ' ligne : période ' + b(String(e.periode)) + '.']
                                        : ['Une colonne se lit de haut en bas ; son numéro est écrit en haut.', 'Après les colonnes 1 et 2, on passe directement à la colonne 13.', maj(e.le) + ' est dans la colonne ' + b(String(e.colonne)) + '.'],
             indices: [quoi === 'periode' ? 'Les périodes sont les lignes.' : 'Lis le numéro écrit en haut de la colonne.'], duree: 30 };
  }
  function memeColonne(rnd) {
    var c = rnd.choix(COLONNES), duo = rnd.melange(enCol(c)), e = duo[0], bon = duo[1];
    var autres = rnd.melange(E.filter(function (x) { return x.colonne !== c; }));
    // un leurre de la même période, deux autres d'ailleurs
    var voisin = autres.filter(function (x) { return x.periode === e.periode; })[0] || autres[0];
    var leurres = [voisin].concat(autres.filter(function (x) { return x !== voisin; }).slice(0, 2));
    var choix = rnd.melange([bon].concat(leurres).map(function (x) { return x.sym; }));
    return { famille: 'meme-colonne', enonce: LEGENDE + tableau(null) + p('Quel élément est dans la ' + b('même colonne') + ' que ' + e.le + ' ' + e.sym + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon.sym),
             etapes: [maj(e.le) + ' ' + e.sym + ' est dans la colonne ' + c + '.', 'Dans cette colonne, on trouve aussi ' + b(bon.sym) + ' (' + bon.nom + ').',
                      'Attention : ' + voisin.sym + ' est ' + (voisin.periode === e.periode ? 'sur la même ligne, donc dans la même période, pas dans la même colonne.' : 'dans la colonne ' + voisin.colonne + '.')],
             indices: ['Une colonne se lit de haut en bas.'], duree: 40 };
  }
  var NOTIONS_1 = [
    { q: 'dans la classification périodique, les éléments sont rangés par numéro atomique croissant', vrai: true, d: 'C\'est le principe du rangement : Z augmente de 1 à chaque case.' },
    { q: 'une ligne de la classification périodique s\'appelle une période', vrai: true, d: 'Les lignes sont les périodes ; les colonnes regroupent les familles.' },
    { q: 'une ligne de la classification périodique s\'appelle une famille', vrai: false, d: 'Une ligne est une période. Une famille chimique est une colonne.' },
    { q: 'la classification périodique actuelle compte 18 colonnes', vrai: true, d: 'Elle compte 18 colonnes et 7 périodes.' },
    { q: 'la classification périodique actuelle compte 18 périodes', vrai: false, d: 'Elle compte 7 périodes (les lignes) et 18 colonnes.' },
    { q: 'la première période ne contient que deux éléments', vrai: true, d: 'L\'hydrogène et l\'hélium : la couche n = 1 est saturée avec 2 électrons.' },
    { q: 'la deuxième période contient huit éléments', vrai: true, d: 'Du lithium au néon : la couche n = 2 contient au plus 2 + 6 = 8 électrons.' },
    { q: 'deux éléments d\'une même colonne ont le même numéro atomique', vrai: false, d: 'Chaque élément a son propre numéro atomique. Dans une colonne, c\'est le nombre d\'électrons de valence qui est le même.' }
  ];
  var NOTIONS_4 = [
    { q: 'les éléments d\'une même famille chimique ont des propriétés chimiques très semblables', vrai: true, d: 'Leurs atomes ont le même nombre d\'électrons de valence.' },
    { q: 'l\'hydrogène fait partie de la famille des alcalins', vrai: false, d: 'Il est dans la colonne 1, mais les alcalins sont les éléments de cette colonne autres que l\'hydrogène.' },
    { q: 'les gaz nobles ont une couche de valence saturée', vrai: true, d: 'Hélium : 1s<sup>2</sup> ; néon : 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>.' },
    { q: 'les halogènes se trouvent dans la dernière colonne de la classification', vrai: false, d: 'Ils sont dans l\'avant-dernière, la colonne 17. La dernière est celle des gaz nobles.' },
    { q: 'les alcalins donnent facilement des anions', vrai: false, d: 'Ils donnent des cations portant une charge : Li<sup>+</sup>, Na<sup>+</sup>, K<sup>+</sup>.' },
    { q: 'les atomes des halogènes ont 7 électrons de valence', vrai: true, d: 'Colonne 17 : le chiffre des unités, 7, est le nombre d\'électrons de valence.' },
    { q: 'les atomes des alcalins ont un seul électron de valence', vrai: true, d: 'Ils sont dans la colonne 1.' },
    { q: 'l\'atome d\'hélium a 8 électrons de valence', vrai: false, d: 'Il n\'en a que 2 (1s<sup>2</sup>), mais sa couche est saturée : il est rangé avec les gaz nobles.' },
    { q: 'le bloc p regroupe les colonnes 13 à 18', vrai: true, d: 'Le bloc s regroupe les colonnes 1 et 2, et l\'hélium.' },
    { q: 'les éléments d\'une même période ont la même couche de valence', vrai: true, d: 'Le numéro de la période est le numéro de la couche de valence.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d, 'À retenir : une période est une ligne, une famille chimique est une colonne.'],
             indices: ['Pense à la façon dont le tableau est construit.'], duree: 30 };
  }

  /* ======================================================================= */
  /* P2 — de la formule électronique à la place                              */
  /* ======================================================================= */
  function etapeColonne(e) {
    if (e.Z === 2) return 'Cas particulier : avec 2 électrons, sa couche de valence est saturée. L\'hélium est rangé dans la colonne ' + b('18') + '.';
    return e.bloc === 's' ? s(e.valence, 'électron') + ' de valence : colonne ' + b(String(e.colonne)) + '.'
                          : s(e.valence, 'électron') + ' de valence : c\'est le chiffre des unités de la colonne, qui est donc la colonne ' + b(String(e.colonne)) + '.';
  }
  function etapeValence(e) {
    var v = remplir(e.Z).filter(function (c) { return c.n === e.periode; });
    return 'Électrons de valence (couche n = ' + e.periode + ') : ' + (v.length > 1 ? v.map(function (c) { return c.nb; }).join(' + ') + ' = ' : '') + e.valence + '.';
  }
  function depuisFormule(rnd) {
    var e = rnd.choix(E), quoi = rnd.booleen(0.4) ? 'periode' : 'colonne';
    var debut = p('La formule électronique d\'un atome est ' + b(formule(e.Z)) + '.');
    if (quoi === 'periode')
      return { famille: 'periode-formule', enonce: debut + p('Dans quelle ' + b('période') + ' de la classification se trouve cet élément ? Donne son numéro.'), type: 'nombre', reponse: e.periode,
               etapes: ['Le numéro de la période est le numéro de la couche de valence, la dernière occupée.', 'Ici, la couche de valence est n = ' + e.periode + ' : ' + ord(e.periode) + ' période, donc ' + b(String(e.periode)) + '.'],
               indices: ['Repère le plus grand n de la formule.'], duree: 40 };
    return { famille: 'colonne-formule', enonce: debut + p('Dans quelle ' + b('colonne') + ' de la classification se trouve cet élément ? Donne son numéro.'), type: 'nombre', reponse: e.colonne,
             etapes: ['Le nombre d\'électrons de valence est le chiffre des unités du numéro de la colonne.', etapeValence(e), etapeColonne(e)],
             indices: ['Compte les électrons de la dernière couche.', 'Les colonnes sont numérotées 1, 2, puis 13 à 18.'], duree: 55 };
  }
  function valenceColonne(rnd) {
    var c = rnd.choix(COLONNES), per = rnd.choix([2, 3]);
    return { famille: 'valence-colonne', enonce: p('Un élément se trouve dans la ' + b(ord(per) + ' période') + ' et dans la ' + b('colonne ' + c) + ' de la classification.') + p('Combien son atome a-t-il d\'' + b('électrons de valence') + ' ?'),
             type: 'nombre', reponse: c % 10,
             etapes: ['Le nombre d\'électrons de valence est le chiffre des unités du numéro de la colonne.', 'Colonne ' + c + ' : ' + b(s(c % 10, 'électron')) + ' de valence.'],
             indices: ['Regarde le chiffre des unités du numéro de la colonne.'], duree: 35 };
  }
  function ecritPlace(per, c) { return ord(per) + ' période, colonne ' + c; }
  function placeZ(rnd) {
    var e = rnd.choix(E.filter(function (x) { return x.Z > 2; })), bon = ecritPlace(e.periode, e.colonne);
    // leurres : période et colonne échangées avec les voisines, ou colonne = nombre d'électrons de valence
    var cand = [ecritPlace(e.periode, e.bloc === 'p' ? e.valence : e.colonne + 10), ecritPlace(e.periode === 2 ? 3 : 2, e.colonne), ecritPlace(e.periode === 2 ? 3 : 2, e.bloc === 'p' ? e.valence : e.colonne + 10),
                ecritPlace(e.periode, COLONNES[(COLONNES.indexOf(e.colonne) + 1) % 8])];
    var choix = rnd.melange([bon].concat(rnd.melange(cand.slice(0, 3))));
    return { famille: 'place-Z', enonce: p('Le numéro atomique ' + (/^l'/.test(e.le) ? 'de ' + e.le : 'du ' + e.nom) + ' est ' + b('Z = ' + e.Z) + '.') + p('Où se trouve cet élément dans la classification ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Formule électronique : ' + formule(e.Z) + '.', 'Couche de valence n = ' + e.periode + ' : ' + ord(e.periode) + ' période.', etapeValence(e) + ' ' + etapeColonne(e), 'Réponse : ' + b(bon) + '.'],
             indices: ['Écris d\'abord la formule électronique.', 'Période = numéro de la couche de valence ; colonne : son chiffre des unités est le nombre d\'électrons de valence.'], duree: 75 };
  }

  /* ======================================================================= */
  /* P3 — de la place à l'élément                                            */
  /* ======================================================================= */
  function depuisPlace(rnd) {
    var e = rnd.choix(E.filter(function (x) { return x.Z > 2; })), quoi = rnd.booleen(0.55) ? 'Z' : 'formule';
    var debut = p('Un élément se trouve dans la ' + b(ord(e.periode) + ' période') + ' et la ' + b('colonne ' + e.colonne) + ' de la classification.');
    var commun = [ord(e.periode) + ' période : la couche de valence est n = ' + e.periode + '.', 'Colonne ' + e.colonne + ' : ' + s(e.valence, 'électron') + ' de valence.',
                  'Les couches internes sont saturées : la formule électronique est ' + formule(e.Z) + '.'];
    if (quoi === 'Z')
      return { famille: 'Z-place', enonce: debut + p('Quel est son ' + b('numéro atomique Z') + ' ?'), type: 'nombre', reponse: e.Z,
               etapes: commun.concat(['Z = ' + somme(e.Z) + ' = ' + b(String(e.Z)) + ' : c\'est ' + e.le + '.']),
               indices: ['Trouve la couche de valence et le nombre d\'électrons qu\'elle porte.', 'Remplis les couches internes, puis additionne tous les électrons.'], duree: 80 };
    // leurres : la période voisine, un électron de valence de plus ou de moins, autant d'électrons de valence que le numéro de la colonne
    var autrePer = E.filter(function (x) { return x.colonne === e.colonne && x.periode !== e.periode && x.Z > 2; })[0];
    var cand = [autrePer, E[e.Z], E[e.Z - 2], E[e.Z + 1], E[e.Z - 3]].filter(function (x, i, t) { return x && x !== e && x.Z > 2 && t.indexOf(x) === i; }).slice(0, 3);
    var choix = rnd.melange([e].concat(cand).map(function (x) { return formule(x.Z); }));
    return { famille: 'formule-place', enonce: debut + p('Quelle est la ' + b('formule électronique') + ' de son atome ?'), type: 'qcm', choix: choix, correct: choix.indexOf(formule(e.Z)),
             etapes: commun.slice(0, 2).concat(['Les couches internes sont saturées : ' + b(formule(e.Z)) + '.']),
             indices: ['La période donne la couche de valence, la colonne le nombre d\'électrons qu\'elle porte.'], duree: 75 };
  }
  function blocVf(rnd) {
    var e = rnd.choix(E), dit = rnd.booleen() ? 's' : 'p', vrai = e.bloc === dit, parCol = rnd.booleen(0.5) && e.Z !== 2;
    var r = remplir(e.Z), der = r[r.length - 1].nom;
    return { famille: 'bloc-vf', enonce: p(parCol ? 'Un élément se trouve dans la ' + b('colonne ' + e.colonne) + ' de la classification.' : 'La formule électronique d\'un atome est ' + b(formule(e.Z)) + '.') + p('Vrai ou faux : cet élément appartient au ' + b('bloc ' + dit) + '.'),
             type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: [parCol ? 'Bloc s : colonnes 1 et 2 (et l\'hélium). Bloc p : colonnes 13 à 18.' : 'Le bloc est donné par la dernière sous-couche occupée : ici ' + der + '.',
                      (vrai ? b('Vrai') : b('Faux')) + ' : ' + (parCol ? 'la colonne ' + e.colonne + ' fait partie du' : 'cet élément appartient au') + ' ' + b('bloc ' + e.bloc) + '.'],
             indices: [parCol ? 'Colonnes 1 et 2 d\'un côté, 13 à 18 de l\'autre.' : 'Regarde la dernière sous-couche de la formule.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P4 — les familles                                                       */
  /* ======================================================================= */
  var FAMILLES = ['les alcalins', 'les halogènes', 'les gaz nobles', 'aucune de ces trois familles'];
  function familleDe(e) { return e.colonne === 1 && e.Z > 1 ? FAMILLES[0] : e.colonne === 17 ? FAMILLES[1] : e.colonne === 18 ? FAMILLES[2] : FAMILLES[3]; }
  function famille(rnd) {
    // une fois sur trois hors des trois familles (dont l'hydrogène, colonne 1 mais pas alcalin)
    var pool = rnd.booleen(0.3) ? E.filter(function (x) { return familleDe(x) === FAMILLES[3]; }) : E.filter(function (x) { return familleDe(x) !== FAMILLES[3]; });
    if (rnd.booleen(0.12)) pool = [E[0]];
    var e = rnd.choix(pool), bon = familleDe(e), choix = FAMILLES.slice(0, 3);
    choix = rnd.melange(choix).concat([FAMILLES[3]]);
    var pourquoi = e.Z === 1 ? 'L\'hydrogène est dans la colonne 1, mais ce n\'est pas un alcalin : les alcalins sont les autres éléments de cette colonne.'
                 : bon === FAMILLES[0] ? 'Colonne 1 (et ce n\'est pas l\'hydrogène) : c\'est un alcalin.' : bon === FAMILLES[1] ? 'Colonne 17, l\'avant-dernière : c\'est un halogène.'
                 : bon === FAMILLES[2] ? 'Colonne 18, la dernière : c\'est un gaz noble, sa couche de valence est saturée.' : 'La colonne ' + e.colonne + ' n\'est ni la colonne 1, ni la 17, ni la 18.';
    return { famille: 'famille', enonce: p(maj(e.le) + ' ' + e.sym + ' a pour formule électronique ' + b(formule(e.Z)) + '.') + p('À quelle famille chimique appartient-il ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: [e.Z === 2 ? 'Sa couche de valence (n = 1) est saturée : l\'hélium est dans la colonne 18.' : etapeValence(e) + ' L\'élément est donc dans la colonne ' + e.colonne + '.', pourquoi, 'Réponse : ' + b(bon) + '.'],
             indices: ['Trouve d\'abord la colonne.', 'Alcalins : colonne 1 sauf H. Halogènes : colonne 17. Gaz nobles : colonne 18.'], duree: 60 };
  }
  function memeFamille(rnd) {
    var c = rnd.choix(COLONNES), groupe = rnd.melange(enCol(c).filter(function (x) { return x.Z !== 1; })), e = groupe[0], bon = groupe[1];
    // ni l'hydrogène (colonne 1 sans être alcalin), ni l'hélium face à la colonne 2, ni la colonne 2 face aux gaz nobles (2 électrons de valence comme l'hélium)
    var autres = rnd.melange(E.filter(function (x) { return x.colonne !== c && x.Z !== 1 && !(c === 2 && x.Z === 2) && !(c === 18 && x.colonne === 2); }));
    var voisin = autres.filter(function (x) { return x.periode === bon.periode; })[0] || autres[0];
    var leurres = [voisin].concat(autres.filter(function (x) { return x !== voisin; }).slice(0, 2));
    function ecrit(x) { return x.sym + ' : ' + formule(x.Z); }
    var choix = rnd.melange([bon].concat(leurres).map(ecrit));
    return { famille: 'meme-famille', enonce: p(maj(e.le) + ' ' + e.sym + ' a pour formule électronique ' + b(formule(e.Z)) + '.') + p('Quel élément appartient à la ' + b('même famille chimique') + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(ecrit(bon)),
             etapes: ['Même famille = même colonne = même nombre d\'électrons de valence' + (c === 18 ? ' (ou, pour les gaz nobles, une couche de valence saturée).' : '.'),
                      c === 18 ? maj(e.le) + ' a sa couche de valence saturée.' : maj(e.le) + ' : ' + etapeValence(e).replace(/^É/, 'é'),
                      c === 18 ? 'Parmi les propositions, un seul autre atome est dans ce cas : ' + b(ecrit(bon)) + '.' : 'Le seul autre élément avec ' + s(e.valence, 'électron') + ' de valence : ' + b(ecrit(bon)) + '.'],
             indices: ['Compte les électrons de la dernière couche de chaque atome.'], duree: 75 };
  }
  function ionFamille(rnd) {
    var alc = rnd.booleen(), x = rnd.choix(alc ? ALCALINS : HALOGENES);
    function ion(q) { return x.sym + '<sup>' + q + '</sup>'; }
    var bon = ion(alc ? '+' : '−'), choix = rnd.melange([ion('+'), ion('−'), ion('2+'), ion('2−')]);
    return { famille: 'ion-famille', enonce: p(x.le + ' ' + x.sym + ' est un ' + b(alc ? 'alcalin' : 'halogène') + '.') + p('Quel ion forme-t-il facilement ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: [alc ? 'Les alcalins donnent des cations qui portent une seule charge élémentaire.' : 'Les halogènes donnent des anions qui portent une seule charge élémentaire.',
                      'Comme ' + (alc ? ALCALINS : HALOGENES).filter(function (y) { return y !== x; }).map(function (y) { return y.sym + '<sup>' + (alc ? '+' : '−') + '</sup>'; }).join(' ou ') + ', ' + x.le.toLowerCase() + ' forme l\'ion ' + b(bon) + '.'],
             indices: [alc ? 'Tous les alcalins forment le même type d\'ion : pense à Na<sup>+</sup>.' : 'Tous les halogènes forment le même type d\'ion : pense à Cl<sup>−</sup>.'], duree: 40 };
  }

  MathsExos.register({
    id: 'pc-classification',
    competence: 'pc-classification',
    level: '2nde',
    titre: 'La classification périodique',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 46 ? lire(rnd) : r <= 72 ? memeColonne(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return r <= 46 ? depuisFormule(rnd) : r <= 68 ? valenceColonne(rnd) : placeZ(rnd);
      if (palier === 3) return r <= 74 ? depuisPlace(rnd) : blocVf(rnd);
      return r <= 26 ? famille(rnd) : r <= 54 ? memeFamille(rnd) : r <= 76 ? ionFamille(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
