/*
 * pc-identifier-espece — masse volumique, densité, identification d'une
 * espèce par ses grandeurs physiques ou par un test chimique (leçon 2nde
 * « Identifier une espèce chimique »).
 *
 * Les formes suivent les trois volets de la leçon :
 *   P1  les tests chimiques (quel réactif pour quelle espèce, quelle espèce
 *       d'après l'observation), identifier un liquide par sa température
 *       d'ébullition dans un tableau, des vrai/faux ;
 *   P2  ρ = m ÷ V, m = ρ × V, la densité d'un liquide (d = ρ ÷ ρ(eau)) ;
 *   P3  V = m ÷ ρ, une masse quand le volume est donné en litres (conversion
 *       d'abord), identifier un liquide en calculant sa masse volumique,
 *       au-dessus ou en dessous de l'eau ;
 *   P4  la densité d'un gaz (par rapport à l'air, pas à l'eau), g/mL ↔ g/L,
 *       une identification qui demande deux grandeurs, des vrai/faux.
 *
 * Les valeurs sont choisies pour que tout tombe juste. Tout est écrit en
 * texte (pas de LaTeX).
 */
(function () {
  'use strict';

  // des liquides : masse volumique en g/mL et température d'ébullition en °C (valeurs arrondies)
  var LIQUIDES = [
    { nom: 'eau', de: 'd\'eau', le: 'l\'eau', du: 'de l\'eau', rho: 1, teb: 100 }, { nom: 'éthanol', de: 'd\'éthanol', le: 'l\'éthanol', du: 'de l\'éthanol', rho: 0.79, teb: 78 },
    { nom: 'acétone', de: 'd\'acétone', le: 'l\'acétone', du: 'de l\'acétone', rho: 0.79, teb: 56 }, { nom: 'cyclohexane', de: 'de cyclohexane', le: 'le cyclohexane', du: 'du cyclohexane', rho: 0.78, teb: 81 },
    { nom: 'glycérol', de: 'de glycérol', le: 'le glycérol', du: 'du glycérol', rho: 1.26, teb: 290 }, { nom: 'huile d\'olive', de: 'd\'huile d\'olive', le: 'l\'huile d\'olive', du: 'de l\'huile d\'olive', rho: 0.92, teb: 300 },
    { nom: 'dichlorométhane', de: 'de dichlorométhane', le: 'le dichlorométhane', du: 'du dichlorométhane', rho: 1.33, teb: 40 }, { nom: 'acide éthanoïque', de: 'd\'acide éthanoïque', le: 'l\'acide éthanoïque', du: 'de l\'acide éthanoïque', rho: 1.05, teb: 118 }
  ];
  var SANS_EAU = LIQUIDES.slice(1);
  var VOLUMES = [10, 20, 50, 100, 200];

  /* --- Les écritures ---------------------------------------------------- */
  function arr(v) { return Math.round(v * 1e4) / 1e4; }
  function fmt(v) { return String(arr(v)).replace('.', ','); }
  function f2(v) { return arr(v).toFixed(2).replace('.', ','); }
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function tableau(lignes, avecTeb) {
    return p('Données : ' + lignes.map(function (l) { return l.nom + ' (ρ = ' + f2(l.rho) + ' g/mL' + (avecTeb ? ', T éb = ' + l.teb + ' °C' : '') + ')'; }).join(' ; ') + '.');
  }

  /* ======================================================================= */
  /* P1 — les tests chimiques, lire un tableau                               */
  /* ======================================================================= */
  var TESTS = [
    { espece: 'l\'eau', reactif: 'du sulfate de cuivre anhydre', obs: 'du sulfate de cuivre anhydre, blanc, devient bleu', d: 'Le sulfate de cuivre anhydre, blanc, bleuit en présence d\'eau.' },
    { espece: 'le dioxyde de carbone', reactif: 'de l\'eau de chaux', obs: 'de l\'eau de chaux, limpide, se trouble', d: 'L\'eau de chaux se trouble en présence de dioxyde de carbone.' },
    { espece: 'le dihydrogène', reactif: 'une allumette enflammée', obs: 'une détonation (« pop ») se produit à l\'approche d\'une allumette enflammée', d: 'Le dihydrogène détone (« pop ») à l\'approche d\'une flamme.' },
    { espece: 'le dioxygène', reactif: 'une bûchette incandescente', obs: 'une bûchette incandescente se rallume', d: 'Le dioxygène rallume une bûchette incandescente.' }
  ];
  function testReactif(rnd) {
    var t = rnd.choix(TESTS), choix = rnd.melange(TESTS.map(function (x) { return x.reactif; }));
    return { famille: 'test-reactif', enonce: p('Pour mettre en évidence ' + b(t.espece) + ', on utilise :'), type: 'qcm', choix: choix, correct: choix.indexOf(t.reactif),
             etapes: [t.d, 'On utilise donc ' + b(t.reactif) + '.'], indices: ['Revois les quatre tests : eau, dioxyde de carbone, dihydrogène, dioxygène.'], duree: 45 };
  }
  function testEspece(rnd) {
    var t = rnd.choix(TESTS), choix = rnd.melange(TESTS.map(function (x) { return x.espece; }));
    return { famille: 'test-espece', enonce: p('Lors d\'un test, ' + t.obs + '.') + p('Quelle espèce chimique ce test met-il en évidence ?'), type: 'qcm', choix: choix, correct: choix.indexOf(t.espece),
             etapes: [t.d, 'L\'espèce mise en évidence est ' + b(t.espece) + '.'], indices: ['À chaque espèce son test caractéristique.'], duree: 45 };
  }
  function parTeb(rnd) {
    var lot = rnd.melange(LIQUIDES).slice(0, 4), bon = lot[0], choix = rnd.melange(lot.map(function (l) { return l.nom; }));
    return { famille: 'par-teb', enonce: p('On chauffe un liquide inconnu : il bout à ' + b(bon.teb + ' °C') + '.') + tableau(rnd.melange(lot), true) + p('Quel est ce liquide ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon.nom),
             etapes: ['On cherche dans les données l\'espèce dont la température d\'ébullition vaut ' + bon.teb + ' °C.', 'C\'est ' + b(bon.le) + '.'],
             indices: ['Compare la température mesurée à celles du tableau.'], duree: 50 };
  }
  var NOTIONS_1 = [
    { q: 'la température d\'ébullition d\'une espèce chimique permet de l\'identifier', vrai: true, d: 'C\'est une caractéristique de l\'espèce, comme sa masse volumique.' },
    { q: 'l\'eau de chaux sert à mettre en évidence le dioxygène', vrai: false, d: 'Elle met en évidence le dioxyde de carbone : elle se trouble.' },
    { q: 'le sulfate de cuivre anhydre est blanc', vrai: true, d: 'Il devient bleu en présence d\'eau.' },
    { q: 'une bûchette incandescente se rallume dans le dihydrogène', vrai: false, d: 'Elle se rallume dans le dioxygène ; le dihydrogène, lui, détone à la flamme.' },
    { q: 'si le sulfate de cuivre anhydre reste blanc, le liquide testé ne contient pas d\'eau', vrai: true, d: 'Le test est négatif.' },
    { q: 'tous les liquides incolores sont de l\'eau', vrai: false, d: 'L\'éthanol, l\'acétone, le cyclohexane sont incolores aussi : il faut des mesures ou un test.' }
  ];
  var NOTIONS_4 = [
    { q: 'la densité s\'exprime en g/mL', vrai: false, d: 'C\'est le quotient de deux masses volumiques de même unité : elle n\'a pas d\'unité.' },
    { q: 'la densité d\'un gaz se calcule par rapport à l\'air', vrai: true, d: 'd = ρ(gaz) ÷ ρ(air), avec ρ(air) = 1,3 g/L.' },
    { q: 'la densité de l\'eau vaut 1', vrai: true, d: 'd = ρ(eau) ÷ ρ(eau) = 1.' },
    { q: 'une masse volumique de 1,0 g/mL est égale à 1,0 g/L', vrai: false, d: '1 L = 1 000 mL : 1,0 g/mL = 1 000 g/L.' },
    { q: 'deux espèces différentes peuvent avoir la même masse volumique', vrai: true, d: 'L\'éthanol et l\'acétone, par exemple (0,79 g/mL) : il faut alors une autre grandeur.' },
    { q: 'pour calculer une densité, les deux masses volumiques doivent être dans la même unité', vrai: true, d: 'Sinon le quotient n\'a pas de sens.' }
  ];
  function notion(rnd, liste) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai.') : b('Faux.')) + ' ' + v.d, 'À retenir : on identifie une espèce par ses grandeurs physiques ou par un test chimique.'],
             indices: ['Reviens aux définitions.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P2 — masse volumique, masse, densité                                    */
  /* ======================================================================= */
  function rho(rnd) {
    var l = rnd.choix(SANS_EAU), V = rnd.choix(VOLUMES), m = arr(l.rho * V);
    return { famille: 'rho', enonce: p(b(V + ' mL') + ' ' + l.de + ' ont une masse de ' + b(fmt(m) + ' g') + '.') + p('Quelle est la masse volumique de cette espèce, en g/mL ?'), type: 'nombre', reponse: l.rho, unite: 'g/mL',
             etapes: ['ρ = m ÷ V, avec m en g et V en mL.', 'ρ = ' + fmt(m) + ' ÷ ' + V + ' = ' + b(fmt(l.rho) + ' g/mL') + '.'],
             indices: ['La masse volumique est la masse divisée par le volume.'], duree: 70 };
  }
  function masse(rnd) {
    var l = rnd.choix(SANS_EAU), V = rnd.choix(VOLUMES), m = arr(l.rho * V);
    return { famille: 'masse', enonce: p('La masse volumique ' + l.du + ' est ' + b(f2(l.rho) + ' g/mL') + '.') + p('Quelle est la masse de ' + b(V + ' mL') + ' de ce liquide ?'), type: 'nombre', reponse: m, unite: 'g',
             etapes: ['De ρ = m ÷ V, on tire m = ρ × V.', 'm = ' + f2(l.rho) + ' × ' + V + ' = ' + b(fmt(m) + ' g') + '.'],
             indices: ['Isole la masse dans ρ = m ÷ V.'], duree: 70 };
  }
  function densite(rnd) {
    var l = rnd.choix(SANS_EAU);
    return { famille: 'densite', enonce: p('La masse volumique ' + l.du + ' est ' + b(f2(l.rho) + ' g/mL') + ' ; celle de l\'eau est ' + b('1,00 g/mL') + '.') + p('Quelle est la densité de ce liquide ?'), type: 'nombre', reponse: l.rho,
             etapes: ['d = ρ(X) ÷ ρ(eau), les deux dans la même unité.', 'd = ' + f2(l.rho) + ' ÷ 1,00 = ' + b(fmt(l.rho)) + ', sans unité.'],
             indices: ['Divise par la masse volumique de l\'eau.'], duree: 60 };
  }

  /* ======================================================================= */
  /* P3 — retourner la relation, convertir, identifier                       */
  /* ======================================================================= */
  function volume(rnd) {
    var l = rnd.choix(SANS_EAU), V = rnd.choix(VOLUMES), m = arr(l.rho * V);
    return { famille: 'volume', enonce: p('La masse volumique ' + l.du + ' est ' + b(f2(l.rho) + ' g/mL') + '.') + p('Quel volume de ce liquide a une masse de ' + b(fmt(m) + ' g') + ' ?'), type: 'nombre', reponse: V, unite: 'mL',
             etapes: ['De ρ = m ÷ V, on tire V = m ÷ ρ.', 'V = ' + fmt(m) + ' ÷ ' + f2(l.rho) + ' = ' + b(V + ' mL') + '.', 'Vérification : ' + f2(l.rho) + ' × ' + V + ' = ' + fmt(m) + ' g.'],
             indices: ['Isole le volume dans ρ = m ÷ V.', 'ρ est en g/mL : le volume sera en mL.'], duree: 90 };
  }
  function litres(rnd) {
    var l = rnd.choix(SANS_EAU), VL = rnd.choix([0.2, 0.25, 0.4, 0.5, 1.5, 2]), mL = arr(VL * 1000), m = arr(l.rho * mL);
    return { famille: 'litres', enonce: p('La masse volumique ' + l.du + ' est ' + b(f2(l.rho) + ' g/mL') + '.') + p('Quelle est la masse de ' + b(fmt(VL) + ' L') + ' de ce liquide ?'), type: 'nombre', reponse: m, unite: 'g',
             etapes: ['ρ est en g/mL : on convertit le volume, ' + fmt(VL) + ' L = ' + mL + ' mL.', 'm = ρ × V = ' + f2(l.rho) + ' × ' + mL + ' = ' + b(fmt(m) + ' g') + '.'],
             indices: ['Le volume est-il dans l\'unité de ρ ?', '1 L = 1 000 mL.'], duree: 100 };
  }
  function parRho(rnd) {
    var lot = rnd.melange(SANS_EAU.filter(function (l) { return l.nom !== 'acétone'; })).slice(0, 4), bon = lot[0], V = rnd.choix(VOLUMES), m = arr(bon.rho * V), choix = rnd.melange(lot.map(function (l) { return l.nom; }));
    return { famille: 'par-rho', enonce: p(b(V + ' mL') + ' d\'un liquide inconnu ont une masse de ' + b(fmt(m) + ' g') + '.') + tableau(rnd.melange(lot), false) + p('Quel est ce liquide ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon.nom),
             etapes: ['ρ = m ÷ V = ' + fmt(m) + ' ÷ ' + V + ' = ' + f2(bon.rho) + ' g/mL.', 'Dans les données, c\'est la masse volumique de : ' + b(bon.nom) + '.'],
             indices: ['Calcule d\'abord la masse volumique du liquide.'], duree: 100 };
  }
  var NON_MISCIBLES = [{ le: 'Le cyclohexane', d: 0.78 }, { le: 'L\'huile d\'olive', d: 0.92 }, { le: 'Le dichlorométhane', d: 1.33 }, { le: 'L\'heptane', d: 0.68 }, { le: 'Le chloroforme', d: 1.48 }, { le: 'L\'éther', d: 0.71 }];
  function dessus(rnd) {
    var l = rnd.choix(NON_MISCIBLES), dit = rnd.booleen(), vrai = (l.d < 1) === dit;
    return { famille: 'dessus', enonce: p(l.le + ', non miscible à l\'eau, a une densité ' + b('d = ' + f2(l.d)) + '. On en verse dans un bécher d\'eau.') + p('Vrai ou faux : il se place ' + b(dit ? 'au-dessus' : 'en dessous') + ' de l\'eau.'), type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: ['La densité de l\'eau vaut 1. Ici d = ' + f2(l.d) + ' : c\'est ' + (l.d < 1 ? 'plus petit' : 'plus grand') + ' que 1.', (vrai ? b('Vrai') : b('Faux')) + ' : ce liquide est ' + (l.d < 1 ? 'moins' : 'plus') + ' dense que l\'eau, il se place ' + b(l.d < 1 ? 'au-dessus' : 'en dessous') + '.'],
             indices: ['Compare sa densité à celle de l\'eau, qui vaut 1.'], duree: 50 };
  }

  /* ======================================================================= */
  /* P4 — les gaz, les unités, deux grandeurs                                */
  /* ======================================================================= */
  var GAZ = [{ de: 'du dioxyde de carbone', rho: 1.95 }, { de: 'du butane', rho: 2.6 }, { de: 'du dioxygène', rho: 1.43 }, { de: 'du méthane', rho: 0.715 }, { de: 'de l\'hélium', rho: 0.182 }, { de: 'du dichlore', rho: 3.25 }];
  function densiteGaz(rnd) {
    var g = rnd.choix(GAZ), d = arr(g.rho / 1.3);
    return { famille: 'densite-gaz', enonce: p('La masse volumique ' + g.de + ' est ' + b(fmt(g.rho) + ' g/L') + '. Données : ρ(air) = 1,3 g/L ; ρ(eau) = 1 000 g/L.') + p('Quelle est la densité de ce gaz ?'), type: 'nombre', reponse: d,
             etapes: ['Pour un gaz, on compare à l\'air, pas à l\'eau : d = ρ(gaz) ÷ ρ(air).', 'd = ' + fmt(g.rho) + ' ÷ 1,3 = ' + b(fmt(d)) + ', sans unité : ce gaz est ' + (d > 1 ? 'plus' : 'moins') + ' dense que l\'air.'],
             indices: ['À quoi compare-t-on un gaz ?'], duree: 80 };
  }
  function conversion(rnd) {
    var l = rnd.choix(SANS_EAU), versL = rnd.booleen(), gL = arr(l.rho * 1000);
    return { famille: 'conversion', enonce: p('La masse volumique ' + l.du + ' est ' + b(versL ? f2(l.rho) + ' g/mL' : gL + ' g/L') + '.') + p('Exprime-la en ' + (versL ? 'g/L' : 'g/mL') + '.'), type: 'nombre', reponse: versL ? gL : l.rho, unite: versL ? 'g/L' : 'g/mL',
             etapes: ['1 L = 1 000 mL : un litre pèse 1 000 fois plus qu\'un millilitre.', versL ? f2(l.rho) + ' × 1 000 = ' + b(gL + ' g/L') + '.' : gL + ' ÷ 1 000 = ' + b(fmt(l.rho) + ' g/mL') + '.'],
             indices: ['Combien de millilitres dans un litre ?'], duree: 70 };
  }
  function deuxGrandeurs(rnd) {
    var bon = rnd.choix([LIQUIDES[1], LIQUIDES[2]]), V = rnd.choix(VOLUMES), m = arr(bon.rho * V), lot = [LIQUIDES[1], LIQUIDES[2], LIQUIDES[3], LIQUIDES[0]], choix = rnd.melange(lot.map(function (l) { return l.nom; }));
    return { famille: 'deux-grandeurs', enonce: p(b(V + ' mL') + ' d\'un liquide inconnu ont une masse de ' + b(fmt(m) + ' g') + '. Il bout à ' + b(bon.teb + ' °C') + '.') + tableau(rnd.melange(lot), true) + p('Quel est ce liquide ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon.nom),
             etapes: ['ρ = ' + fmt(m) + ' ÷ ' + V + ' = 0,79 g/mL : deux espèces conviennent, l\'éthanol et l\'acétone.', 'La température d\'ébullition, ' + bon.teb + ' °C, les départage : c\'est ' + b(bon.le) + '.'],
             indices: ['Calcule la masse volumique : suffit-elle ?', 'Utilise la deuxième mesure.'], duree: 110 };
  }

  MathsExos.register({
    id: 'pc-identifier-espece',
    competence: 'pc-identifier-espece',
    level: '2nde',
    titre: 'Identifier une espèce chimique',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 28 ? testReactif(rnd) : r <= 56 ? testEspece(rnd) : r <= 78 ? parTeb(rnd) : notion(rnd, NOTIONS_1);
      if (palier === 2) return r <= 38 ? rho(rnd) : r <= 72 ? masse(rnd) : densite(rnd);
      if (palier === 3) return r <= 26 ? volume(rnd) : r <= 52 ? litres(rnd) : r <= 78 ? parRho(rnd) : dessus(rnd);
      return r <= 30 ? densiteGaz(rnd) : r <= 56 ? conversion(rnd) : r <= 80 ? deuxGrandeurs(rnd) : notion(rnd, NOTIONS_4);
    }
  });
})();
