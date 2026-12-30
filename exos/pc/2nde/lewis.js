/*
 * pc-lewis — molécules et schéma de Lewis (leçon 2nde « Molécules et schéma
 * de Lewis », fiche A7 du livre de la classe, partie III).
 *
 * Les formes suivent les quatre volets de la leçon :
 *   P1  liaisons et doublets non liants d'un atome d'après sa formule
 *       électronique, des vrai/faux sur la liaison covalente ;
 *   P2  compter sur un schéma de Lewis (dessiné dans l'énoncé) : doublets
 *       liants, doublets non liants, électrons de valence ;
 *   P3  vérifier un schéma : électrons autour d'un atome, schéma correct ou
 *       non (un schéma faux est fabriqué en retirant ou en ajoutant un trait),
 *       doublets non liants oubliés ;
 *   P4  l'énergie de liaison : énergie pour rompre toutes les liaisons d'une
 *       molécule, nombre de liaisons d'après l'énergie, des vrai/faux.
 *
 * Une molécule est décrite par ses atomes (sur une grille, avec la direction
 * de leurs doublets non liants) et ses liaisons (simple, double, triple) ;
 * les comptes sont CALCULÉS sur cette description, schéma faux compris. Le
 * schéma est un dessin SVG : un trait entre deux atomes est un doublet liant,
 * un trait à côté d'un atome un doublet non liant.
 */
(function () {
  'use strict';

  var ATOMES = { H: { Z: 1, nom: 'd\'hydrogène' }, C: { Z: 6, nom: 'de carbone' }, N: { Z: 7, nom: 'd\'azote' }, O: { Z: 8, nom: 'd\'oxygène' }, F: { Z: 9, nom: 'de fluor' }, Cl: { Z: 17, nom: 'de chlore' } };
  var SOUS = [['1s', 2], ['2s', 2], ['2p', 6], ['3s', 2], ['3p', 6]];
  function remplir(n) { var r = n, o = []; SOUS.forEach(function (c) { var k = Math.min(r, c[1]); r -= k; if (k) o.push({ nom: c[0], nb: k, n: +c[0].charAt(0) }); }); return o; }
  function formule(Z) { return remplir(Z).map(function (x) { return x.nom + '<sup>' + x.nb + '</sup>'; }).join(' '); }
  function besoin(sym) {
    var r = remplir(ATOMES[sym].Z), n = r[r.length - 1].n, v = r.filter(function (x) { return x.n === n; }).reduce(function (t, x) { return t + x.nb; }, 0);
    var plein = n === 1 ? 2 : 8, liaisons = plein - v;
    return { valence: v, plein: plein, liaisons: liaisons, dnl: (v - liaisons) / 2 };
  }
  // atomes : [symbole, x, y, directions des doublets non liants (h, b, g, d)] ; liaisons : [i, j, ordre]
  var MOLECULES = [
    { nom: 'le dihydrogène', brute: 'H<sub>2</sub>', a: [['H', 0, 0, ''], ['H', 1, 0, '']], l: [[0, 1, 1]] },
    { nom: 'le chlorure d\'hydrogène', brute: 'HCl', a: [['H', 0, 0, ''], ['Cl', 1, 0, 'hbd']], l: [[0, 1, 1]] },
    { nom: 'le fluorure d\'hydrogène', brute: 'HF', a: [['H', 0, 0, ''], ['F', 1, 0, 'hbd']], l: [[0, 1, 1]] },
    { nom: 'le dichlore', brute: 'Cl<sub>2</sub>', a: [['Cl', 0, 0, 'hbg'], ['Cl', 1, 0, 'hbd']], l: [[0, 1, 1]] },
    { nom: 'l\'eau', brute: 'H<sub>2</sub>O', a: [['H', 0, 0, ''], ['O', 1, 0, 'hb'], ['H', 2, 0, '']], l: [[0, 1, 1], [1, 2, 1]] },
    { nom: 'l\'ammoniac', brute: 'NH<sub>3</sub>', a: [['H', 0, 0, ''], ['N', 1, 0, 'h'], ['H', 2, 0, ''], ['H', 1, -1, '']], l: [[0, 1, 1], [1, 2, 1], [1, 3, 1]] },
    { nom: 'le méthane', brute: 'CH<sub>4</sub>', a: [['H', 0, 0, ''], ['C', 1, 0, ''], ['H', 2, 0, ''], ['H', 1, 1, ''], ['H', 1, -1, '']], l: [[0, 1, 1], [1, 2, 1], [1, 3, 1], [1, 4, 1]] },
    { nom: 'le dioxyde de carbone', brute: 'CO<sub>2</sub>', a: [['O', 0, 0, 'hb'], ['C', 1, 0, ''], ['O', 2, 0, 'hb']], l: [[0, 1, 2], [1, 2, 2]] },
    { nom: 'le diazote', brute: 'N<sub>2</sub>', a: [['N', 0, 0, 'g'], ['N', 1, 0, 'd']], l: [[0, 1, 3]] },
    { nom: 'le dioxygène', brute: 'O<sub>2</sub>', a: [['O', 0, 0, 'hb'], ['O', 1, 0, 'hb']], l: [[0, 1, 2]] },
    { nom: 'le méthanol', brute: 'CH<sub>4</sub>O', a: [['H', 0, 0, ''], ['C', 1, 0, ''], ['O', 2, 0, 'hb'], ['H', 3, 0, ''], ['H', 1, 1, ''], ['H', 1, -1, '']], l: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [1, 4, 1], [1, 5, 1]] },
    { nom: 'l\'éthane', brute: 'C<sub>2</sub>H<sub>6</sub>', a: [['H', 0, 0, ''], ['C', 1, 0, ''], ['C', 2, 0, ''], ['H', 3, 0, ''], ['H', 1, 1, ''], ['H', 1, -1, ''], ['H', 2, 1, ''], ['H', 2, -1, '']],
      l: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [1, 4, 1], [1, 5, 1], [2, 6, 1], [2, 7, 1]] },
    { nom: 'l\'éthanol', brute: 'C<sub>2</sub>H<sub>6</sub>O', a: [['H', 0, 0, ''], ['C', 1, 0, ''], ['C', 2, 0, ''], ['O', 3, 0, 'hb'], ['H', 4, 0, ''], ['H', 1, 1, ''], ['H', 1, -1, ''], ['H', 2, 1, ''], ['H', 2, -1, '']],
      l: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 4, 1], [1, 5, 1], [1, 6, 1], [2, 7, 1], [2, 8, 1]] }
  ];
  // énergies de liaison, en 10^-19 J, pour les molécules qui n'ont qu'une sorte de liaison
  var ENERGIES = [['le dihydrogène', 'H–H', 7.24], ['le chlorure d\'hydrogène', 'H–Cl', 7.16], ['le fluorure d\'hydrogène', 'H–F', 9.43], ['le dichlore', 'Cl–Cl', 4.03],
                  ['l\'eau', 'O–H', 7.69], ['l\'ammoniac', 'N–H', 6.49], ['le méthane', 'C–H', 6.84]].map(function (x) {
    return { mol: MOLECULES.filter(function (m) { return m.nom === x[0]; })[0], liaison: x[1], E: x[2] };
  });
  function copie(m) { return { nom: m.nom, brute: m.brute, a: m.a.map(function (x) { return x.slice(); }), l: m.l.map(function (x) { return x.slice(); }) }; }
  function comptes(m) {
    var liants = m.l.reduce(function (t, x) { return t + x[2]; }, 0), nl = m.a.reduce(function (t, x) { return t + x[3].length; }, 0);
    var autour = m.a.map(function (x, i) { return 2 * x[3].length + 2 * m.l.filter(function (l) { return l[0] === i || l[1] === i; }).reduce(function (t, l) { return t + l[2]; }, 0); });
    return { liants: liants, nl: nl, autour: autour, juste: m.a.every(function (x, i) { return autour[i] === besoin(x[0]).plein; }) };
  }

  /* --- Les écritures ---------------------------------------------------- */
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function s(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function deLa(nom) { return /^le /.test(nom) ? 'du ' + nom.slice(3) : 'de ' + nom; }
  function dl(n) { return n + ' doublet' + (n > 1 ? 's' : '') + ' liant' + (n > 1 ? 's' : ''); }
  function dnl(n) { return n + ' doublet' + (n > 1 ? 's' : '') + ' non liant' + (n > 1 ? 's' : ''); }
  function virg(x) { return String(x).replace('.', ','); }
  function sci(x19) { var e = 19, m = x19; while (m >= 9.995) { m /= 10; e--; } while (m < 0.9995) { m *= 10; e++; } return virg(m.toFixed(2)) + ' × 10<sup>−' + e + '</sup>'; }
  // le schéma de Lewis, dessiné
  var DIR = { d: [1, 0], g: [-1, 0], b: [0, 1], h: [0, -1] }, U = 46, M = 24;
  function svg(m) {
    var xs = m.a.map(function (a) { return a[1]; }), ys = m.a.map(function (a) { return a[2]; }), x0 = Math.min.apply(null, xs), y1 = Math.max.apply(null, ys);
    var W = (Math.max.apply(null, xs) - x0) * U + 2 * M, Hh = (y1 - Math.min.apply(null, ys)) * U + 2 * M;
    function P(i) { return [M + (m.a[i][1] - x0) * U, M + (y1 - m.a[i][2]) * U]; }
    function ligne(x1, yy1, x2, y2) { return '<line x1="' + x1.toFixed(1) + '" y1="' + yy1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#1e293b" stroke-width="2.2" stroke-linecap="round"/>'; }
    var h = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + Hh + '" viewBox="0 0 ' + W + ' ' + Hh + '" style="display:block;margin:.4rem 0;background:#ffffff;border-radius:8px">';
    m.l.forEach(function (l) {
      var A = P(l[0]), B = P(l[1]), dx = B[0] - A[0], dy = B[1] - A[1], n = Math.sqrt(dx * dx + dy * dy), ux = dx / n, uy = dy / n, r = 12;
      for (var k = 0; k < l[2]; k++) { var dec = (k - (l[2] - 1) / 2) * 5; h += ligne(A[0] + r * ux - dec * uy, A[1] + r * uy + dec * ux, B[0] - r * ux - dec * uy, B[1] - r * uy + dec * ux); }
    });
    m.a.forEach(function (a, i) {
      var Q = P(i);
      a[3].split('').forEach(function (d) { var u = DIR[d]; h += ligne(Q[0] + 17 * u[0] - 8 * u[1], Q[1] + 17 * u[1] - 8 * u[0], Q[0] + 17 * u[0] + 8 * u[1], Q[1] + 17 * u[1] + 8 * u[0]); });
      h += '<text x="' + Q[0] + '" y="' + (Q[1] + 6) + '" text-anchor="middle" font-size="17" font-weight="700" fill="#1e293b" font-family="sans-serif">' + a[0] + '</text>';
    });
    return h + '</svg>';
  }
  function presente(m) { return p('Voici le schéma de Lewis ' + deLa(m.nom) + ', ' + m.brute + ' :') + svg(m); }
  var RAPPEL = 'Un trait entre deux atomes est un doublet liant ; un trait à côté d\'un atome est un doublet non liant.';

  /* ======================================================================= */
  /* P1 — liaisons et doublets d'un atome                                    */
  /* ======================================================================= */
  var SYMS = ['H', 'C', 'N', 'O', 'F', 'Cl'];
  function atomeDit(sym) { return 'L\'atome ' + ATOMES[sym].nom + ' ' + sym + ' a pour formule électronique ' + b(formule(ATOMES[sym].Z)) + '.'; }
  function etapesAtome(sym) {
    var k = besoin(sym);
    return ['Il a ' + s(k.valence, 'électron') + ' de valence ; il lui en faut ' + k.plein + ' (' + (k.plein === 2 ? 'duet' : 'octet') + ') : il en manque ' + k.plein + ' − ' + k.valence + ' = ' + k.liaisons + '.',
            'Chaque liaison covalente lui apporte un électron : il forme ' + k.liaisons + ' liaison' + (k.liaisons > 1 ? 's' : '') + '.'];
  }
  function liaisonsAtome(rnd) {
    var sym = rnd.choix(SYMS), k = besoin(sym), e = etapesAtome(sym);
    return { famille: 'liaisons-atome', enonce: p(atomeDit(sym)) + p('Combien de ' + b('liaisons covalentes') + ' forme-t-il pour être stable ?'), type: 'nombre', reponse: k.liaisons,
             etapes: [e[0], 'Chaque liaison covalente lui apporte un électron : il forme ' + b(k.liaisons + ' liaison' + (k.liaisons > 1 ? 's' : '') + ' covalente' + (k.liaisons > 1 ? 's' : '')) + '.'],
             indices: ['Combien d\'électrons de valence a-t-il ? Combien lui en manque-t-il pour le duet ou l\'octet ?'], duree: 45 };
  }
  function dnlAtome(rnd) {
    var sym = rnd.choix(SYMS), k = besoin(sym), choix = ['0', '1', '2', '3'];
    return { famille: 'dnl-atome', enonce: p(atomeDit(sym)) + p('Dans une molécule, combien de ' + b('doublets non liants') + ' porte-t-il ?'), type: 'qcm', choix: choix, correct: k.dnl,
             etapes: etapesAtome(sym).concat(['Électrons de valence non engagés : ' + k.valence + ' − ' + k.liaisons + ' = ' + (k.valence - k.liaisons) + '. Groupés par deux : ' + b(String(k.dnl)) + ' doublet' + (k.dnl > 1 ? 's' : '') + ' non liant' + (k.dnl > 1 ? 's' : '') + '.']),
             indices: ['Trouve d\'abord le nombre de liaisons.', 'Les électrons de valence qui restent se groupent par deux.'], duree: 60 };
  }
  var NOTIONS_1 = [
    { q: 'une liaison covalente résulte de la mise en commun de deux électrons, un par atome', vrai: true, d: 'C\'est un doublet liant.' },
    { q: 'un doublet non liant est partagé entre deux atomes', vrai: false, d: 'Il appartient à un seul atome ; c\'est le doublet liant qui est partagé.' },
    { q: 'dans une molécule, l\'atome d\'hydrogène est entouré de 2 électrons', vrai: true, d: 'Il respecte la règle du duet : une seule liaison.' },
    { q: 'dans une molécule, l\'atome de carbone forme 4 liaisons covalentes', vrai: true, d: 'Il a 4 électrons de valence, il lui en manque 4 pour l\'octet.' },
    { q: 'dans une molécule, l\'atome d\'oxygène forme 3 liaisons covalentes', vrai: false, d: 'Il a 6 électrons de valence, il lui en manque 2 : il forme 2 liaisons.' },
    { q: 'une liaison covalente peut être simple, double ou triple', vrai: true, d: 'Deux atomes peuvent partager un, deux ou trois doublets.' },
    { q: 'dans une molécule, l\'atome d\'hydrogène porte un doublet non liant', vrai: false, d: 'Son unique électron de valence est engagé dans sa liaison.' },
    { q: 'un doublet, liant ou non liant, compte 2 électrons', vrai: true, d: 'Un doublet est une paire d\'électrons.' }
  ];
  var NOTIONS_4 = [
    { q: 'l\'énergie de liaison est l\'énergie qu\'il faut fournir pour rompre la liaison', vrai: true, d: 'C\'est sa définition.' },
    { q: 'une molécule a plus d\'énergie que ses atomes séparés', vrai: false, d: 'Elle en a moins : c\'est pour cela qu\'elle est plus stable.' },
    { q: 'un système évolue spontanément vers un état de moindre énergie', vrai: true, d: 'Un état de moindre énergie est plus stable.' },
    { q: 'rompre une liaison covalente libère de l\'énergie', vrai: false, d: 'Il faut au contraire en fournir : l\'énergie de liaison.' },
    { q: 'le schéma de Lewis représente tous les électrons de valence de la molécule', vrai: true, d: 'Les doublets liants et les doublets non liants.' },
    { q: 'le schéma de Lewis représente aussi les électrons des couches internes', vrai: false, d: 'Seulement les électrons de valence.' },
    { q: 'pour rompre les 4 liaisons C–H du méthane, il faut 4 fois l\'énergie de la liaison C–H', vrai: true, d: 'On additionne les énergies des liaisons rompues.' },
    { q: 'une liaison double apporte 4 électrons à chacun des deux atomes qu\'elle relie', vrai: true, d: 'Deux doublets partagés, soit 4 électrons, comptés pour chaque atome.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d, 'À retenir : une liaison covalente est un doublet d\'électrons partagé entre deux atomes.'],
             indices: ['Pense à ce que représente un trait dans un schéma de Lewis.'], duree: 30 };
  }

  /* ======================================================================= */
  /* P2 — compter sur un schéma                                              */
  /* ======================================================================= */
  function compter(rnd) {
    var m = rnd.choix(MOLECULES), c = comptes(m), r = rnd.entier(1, 3);
    if (r === 1) return { famille: 'compter-liants', enonce: presente(m) + p('Combien de ' + b('doublets liants') + ' compte-t-il ?'), type: 'nombre', reponse: c.liants,
                          etapes: [RAPPEL, 'On compte les traits entre deux atomes' + (m.l.some(function (l) { return l[2] > 1; }) ? ' (une liaison double en compte 2, une triple 3)' : '') + ' : ' + b(dl(c.liants)) + '.'],
                          indices: ['Compte les traits qui relient deux atomes.'], duree: 40 };
    if (r === 2) {
      var choix = [c.nl, c.liants, c.nl + 1, c.nl + 2, c.nl - 1, c.liants + c.nl, 0, c.nl + 3].filter(function (x, i, t) { return x >= 0 && t.indexOf(x) === i; }).slice(0, 4).sort(function (u, v) { return u - v; }).map(String);
      return { famille: 'compter-nl', enonce: presente(m) + p('Combien de ' + b('doublets non liants') + ' compte-t-il ?'), type: 'qcm', choix: choix, correct: choix.indexOf(String(c.nl)),
               etapes: [RAPPEL, c.nl ? 'On compte les traits posés à côté d\'un seul atome : il y en a ' + b(String(c.nl)) + '.' : 'Aucun trait n\'est posé à côté d\'un atome : il y en a ' + b('0') + '.'],
               indices: ['Ne compte pas les traits qui relient deux atomes.'], duree: 40 };
    }
    return { famille: 'valence-totale', enonce: presente(m) + p('Combien d\'' + b('électrons de valence') + ' ce schéma représente-t-il en tout ?'), type: 'nombre', reponse: 2 * (c.liants + c.nl),
             etapes: ['Chaque trait est un doublet, soit 2 électrons.', dl(c.liants) + ' et ' + (c.nl ? dnl(c.nl) : 'aucun doublet non liant') + ' : ' + s(c.liants + c.nl, 'doublet') + '.', '2 × ' + (c.liants + c.nl) + ' = ' + b(s(2 * (c.liants + c.nl), 'électron')) + ' de valence.'],
             indices: ['Compte tous les traits, puis multiplie par 2.'], duree: 50 };
  }

  /* ======================================================================= */
  /* P3 — vérifier un schéma                                                 */
  /* ======================================================================= */
  // un schéma faux : un doublet non liant retiré, ou ajouté, ou une liaison de trop ou de moins
  function fausser(rnd, m) {
    var f = copie(m), avecNl = f.a.map(function (x, i) { return x[3].length ? i : -1; }).filter(function (i) { return i >= 0; }), r = rnd.entier(1, 3), quoi;
    if (r === 1 && avecNl.length) { var i = rnd.choix(avecNl); f.a[i][3] = f.a[i][3].slice(1); quoi = { i: i }; }
    else if (r === 2) {
      // un doublet de trop, là où il y a de la place (une direction libre de toute liaison et de tout doublet)
      var libres = [];
      f.a.forEach(function (x, i) {
        if (x[0] === 'H') return;
        'hbgd'.split('').forEach(function (d) {
          var occupe = x[3].indexOf(d) >= 0 || f.l.some(function (l) { var j = l[0] === i ? l[1] : l[1] === i ? l[0] : -1; return j >= 0 && Math.round(f.a[j][1] - x[1]) === DIR[d][0] && Math.round(f.a[j][2] - x[2]) === -DIR[d][1]; });
          if (!occupe) libres.push([i, d]);
        });
      });
      if (libres.length) { var c = rnd.choix(libres); f.a[c[0]][3] += c[1]; quoi = { i: c[0] }; }
    }
    if (!quoi) { var l = rnd.choix(f.l); l[2] = l[2] === 1 ? 2 : l[2] - 1; quoi = { i: l[0] }; }
    return { m: f, i: quoi.i };
  }
  function detail(m, i) {
    var x = m.a[i], nb = m.l.filter(function (l) { return l[0] === i || l[1] === i; }).reduce(function (t, l) { return t + l[2]; }, 0), c = comptes(m);
    return 'Autour de l\'atome ' + x[0] + ' : ' + dl(nb) + ' et ' + (x[3].length ? dnl(x[3].length) : 'aucun doublet non liant') + ', soit 2 × ' + (nb + x[3].length) + ' = ' + c.autour[i] + ' électrons.';
  }
  function autour(rnd) {
    var m = rnd.choix(MOLECULES.filter(function (x) { return x.a.some(function (a) { return a[0] !== 'H'; }); }));
    var lourds = m.a.map(function (x, i) { return x[0] !== 'H' ? i : -1; }).filter(function (i) { return i >= 0; }), i = rnd.choix(lourds), c = comptes(m);
    var seul = m.a.filter(function (x) { return x[0] === m.a[i][0]; }).length === 1;
    return { famille: 'autour', enonce: presente(m) + p('Combien d\'' + b('électrons') + ' entourent ' + (seul ? 'l\'atome ' + ATOMES[m.a[i][0]].nom : 'un atome ' + ATOMES[m.a[i][0]].nom) + ' ' + m.a[i][0] + ' ?'), type: 'nombre', reponse: c.autour[i],
             etapes: ['Chaque trait qui touche l\'atome compte 2 électrons, qu\'il soit liant ou non liant.', detail(m, i), 'Il est entouré de ' + b(s(c.autour[i], 'électron')) + ' : c\'est un octet.'],
             indices: ['Compte les traits autour de l\'atome : liaisons et doublets non liants.', 'Une liaison double compte pour 2 traits.'], duree: 50 };
  }
  function respecteVf(rnd) {
    var base = rnd.choix(MOLECULES.filter(function (x) { return x.a.length > 2 || x.a[1][0] !== 'H'; })), faux = rnd.booleen(0.55), F = faux ? fausser(rnd, base) : null, m = faux ? F.m : base, c = comptes(m);
    var mauvais = c.autour.map(function (e, i) { return e !== besoin(m.a[i][0]).plein ? i : -1; }).filter(function (i) { return i >= 0; });
    return { famille: 'respecte-vf', enonce: p('Un élève propose ce schéma de Lewis pour ' + base.nom + ', ' + base.brute + ' :') + svg(m) + p('Vrai ou faux : tous les atomes y respectent la règle du duet ou de l\'octet.'), type: 'vraifaux', correct: c.juste ? 0 : 1,
             etapes: ['On compte 2 électrons par trait autour de chaque atome : il en faut 2 pour H, 8 pour les autres.',
                      c.juste ? b('Vrai') + ' : ' + (m.a.some(function (x) { return x[0] === 'H'; }) ? 'chaque H est entouré de 2 électrons, chaque autre atome de 8.' : 'chaque atome est entouré de 8 électrons.') : b('Faux') + '. ' + detail(m, mauvais[0]) + ' Il en faudrait ' + besoin(m.a[mauvais[0]][0]).plein + '.'],
             indices: ['Vérifie les atomes un par un.'], duree: 70 };
  }
  function manqueDnl(rnd) {
    var base = rnd.choix(MOLECULES.filter(function (x) { return x.a.some(function (a) { return a[3].length; }); })), m = copie(base);
    var avec = m.a.map(function (x, i) { return x[3].length ? i : -1; }).filter(function (i) { return i >= 0; }), sym = m.a[rnd.choix(avec)][0], k = besoin(sym);
    // tous les atomes de ce symbole perdent leurs doublets non liants
    m.a.forEach(function (x) { if (x[0] === sym) x[3] = ''; });
    var nb = base.a.filter(function (x) { return x[0] === sym; }).length, liens = besoin(sym).liaisons, choix = ['1', '2', '3', '4'];
    return { famille: 'manque-dnl', enonce: p('Dans ce schéma ' + deLa(base.nom) + ', ' + base.brute + ', on a oublié les doublets non liants ' + (nb > 1 ? 'des atomes ' : 'de l\'atome ') + ATOMES[sym].nom + ' :') + svg(m) +
                     p('Combien de doublets non liants faut-il ajouter sur ' + (nb > 1 ? b('chaque') + ' atome ' : 'l\'atome ') + sym + ' ?'), type: 'qcm', choix: choix, correct: k.dnl - 1,
             etapes: ['L\'atome ' + sym + ' doit être entouré de 8 électrons. Ses ' + liens + ' doublet' + (liens > 1 ? 's' : '') + ' liant' + (liens > 1 ? 's' : '') + ' en ' + (liens > 1 ? 'apportent' : 'apporte') + ' 2 × ' + liens + ' = ' + 2 * liens + '.',
                      'Il en manque 8 − ' + 2 * liens + ' = ' + (8 - 2 * liens) + ', soit ' + b(String(k.dnl)) + ' doublet' + (k.dnl > 1 ? 's' : '') + ' non liant' + (k.dnl > 1 ? 's' : '') + '.'],
             indices: ['Compte les électrons déjà présents autour de l\'atome.', 'Un doublet apporte 2 électrons.'], duree: 65 };
  }

  /* ======================================================================= */
  /* P4 — l'énergie de liaison                                               */
  /* ======================================================================= */
  function donnee(x) { return 'Énergie de la liaison ' + x.liaison + ' : ' + b('E<sub>' + x.liaison + '</sub> = ' + sci(x.E) + ' J') + '.'; }
  function energie(rnd) {
    var x = rnd.choix(ENERGIES), n = comptes(x.mol).liants, bon = sci(n * x.E);
    var cand = n > 1 ? [x.E, (n + 1) * x.E, x.E / n, n * x.E * 10, (n - 1) * x.E] : [2 * x.E, x.E / 2, x.E * 10, x.E / 10];
    var autres = cand.map(sci).filter(function (c, i, t) { return c !== bon && t.indexOf(c) === i; }).slice(0, 3), choix = rnd.melange([bon].concat(autres)).map(function (c) { return c + ' J'; });
    return { famille: 'energie', enonce: presente(x.mol) + p(donnee(x)) + p('Quelle énergie faut-il fournir pour rompre ' + b('toutes les liaisons') + ' de cette molécule ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon + ' J'),
             etapes: ['La molécule compte ' + n + ' liaison' + (n > 1 ? 's' : '') + ' ' + x.liaison + '.', n > 1 ? 'E = ' + n + ' × E<sub>' + x.liaison + '</sub> = ' + n + ' × ' + sci(x.E) + ' J.' : 'Il n\'y a qu\'une liaison à rompre : E = E<sub>' + x.liaison + '</sub>.', 'E = ' + b(bon + ' J') + '.'],
             indices: ['Compte les liaisons sur le schéma.', 'Multiplie l\'énergie d\'une liaison par leur nombre.'], duree: 70 };
  }
  function nbDepuisEnergie(rnd) {
    var x = rnd.choix(ENERGIES.filter(function (e) { return comptes(e.mol).liants > 1; })), n = comptes(x.mol).liants;
    return { famille: 'nb-liaisons', enonce: p('Une molécule ne contient que des liaisons ' + x.liaison + '. ' + donnee(x)) + p('Rompre toutes ses liaisons demande ' + b(sci(n * x.E) + ' J') + '. Combien de liaisons ' + x.liaison + ' contient-elle ?'), type: 'nombre', reponse: n,
             etapes: ['E = n × E<sub>' + x.liaison + '</sub>, donc n = E ÷ E<sub>' + x.liaison + '</sub>.', 'n = ' + sci(n * x.E) + ' ÷ ' + sci(x.E) + ' ≈ ' + n + '.', 'La molécule contient ' + b(n + ' liaisons') + ' ' + x.liaison + ' : c\'est ' + x.mol.nom + ', ' + x.mol.brute + '.'],
             indices: ['Divise l\'énergie totale par l\'énergie d\'une liaison.', 'Attention aux puissances de 10.'], duree: 75 };
  }

  MathsExos.register({
    id: 'pc-lewis',
    competence: 'pc-lewis',
    level: '2nde',
    titre: 'Molécules et schéma de Lewis',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 36 ? liaisonsAtome(rnd) : r <= 68 ? dnlAtome(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return compter(rnd);
      if (palier === 3) return r <= 34 ? autour(rnd) : r <= 72 ? respecteVf(rnd) : manqueDnl(rnd);
      return r <= 44 ? energie(rnd) : r <= 70 ? nbDepuisEnergie(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
