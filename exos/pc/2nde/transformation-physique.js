/*
 * pc-transformation-physique — la transformation physique (leçon 2nde « La
 * transformation physique », fiche A9 du livre de la classe).
 *
 * Les états de la matière et la lecture d'une courbe de température sont
 * travaillés en 5ème (pc-etats-eau) : ici, seulement ce que la seconde ajoute.
 *   P1  nommer un changement d'état d'après son équation, choisir l'équation
 *       d'un changement d'état, des vrai/faux (fusion ≠ dissolution…) ;
 *   P2  endothermique ou exothermique, le signe de Q, des situations de la
 *       vie courante ;
 *   P3  Q = m × L avec la masse en kilogrammes, L du changement inverse,
 *       Q d'un changement exothermique ;
 *   P4  Q = m × L avec la masse en grammes (conversion), retrouver m ou L,
 *       des vrai/faux sur la formule et ses unités.
 *
 * Vocabulaire du livre : liquéfaction pour gaz → liquide, condensation pour
 * gaz → solide. Le caractère endothermique et le signe de L sont CALCULÉS
 * d'après l'ordre solide < liquide < gaz. Les énergies sont comptées en
 * entiers : Q (en joules) = m (en grammes) × L (en kJ/kg).
 */
(function () {
  'use strict';

  var RANG = { s: 0, l: 1, g: 2 }, NOM_ETAT = { s: 'solide', l: 'liquide', g: 'gazeux' };
  var CHANGEMENTS = [['fusion', 's', 'l'], ['vaporisation', 'l', 'g'], ['sublimation', 's', 'g'], ['solidification', 'l', 's'], ['liquéfaction', 'g', 'l'], ['condensation', 'g', 's']].map(function (x) {
    return { nom: x[0], de: x[1], vers: x[2], endo: RANG[x[2]] > RANG[x[1]] };
  });
  function chg(nom) { return CHANGEMENTS.filter(function (c) { return c.nom === nom; })[0]; }
  function inverse(c) { return CHANGEMENTS.filter(function (x) { return x.de === c.vers && x.vers === c.de; })[0]; }
  function memeDepart(c) { return CHANGEMENTS.filter(function (x) { return x.de === c.de && x !== c; })[0]; }
  var ESPECES = {
    eau: { nom: 'l\'eau', de: 'de l\'eau', d: 'd\'eau', f: 'H<sub>2</sub>O' },
    ethanol: { nom: 'l\'éthanol', de: 'de l\'éthanol', d: 'd\'éthanol', f: 'C<sub>2</sub>H<sub>6</sub>O' },
    fer: { nom: 'le fer', de: 'du fer', d: 'de fer', f: 'Fe' },
    cuivre: { nom: 'le cuivre', de: 'du cuivre', d: 'de cuivre', f: 'Cu' },
    aluminium: { nom: 'l\'aluminium', de: 'de l\'aluminium', d: 'd\'aluminium', f: 'Al' },
    plomb: { nom: 'le plomb', de: 'du plomb', d: 'de plomb', f: 'Pb' },
    diazote: { nom: 'le diazote', de: 'du diazote', d: 'de diazote', f: 'N<sub>2</sub>' },
    co2: { nom: 'le dioxyde de carbone', de: 'du dioxyde de carbone', d: 'de dioxyde de carbone', f: 'CO<sub>2</sub>' },
    diiode: { nom: 'le diiode', de: 'du diiode', d: 'de diiode', f: 'I<sub>2</sub>' }
  };
  var LISTE = Object.keys(ESPECES).map(function (k) { return ESPECES[k]; });
  // la sublimation et la condensation ne sont posées que pour des espèces où on les observe couramment
  function especePour(rnd, c) { return rnd.choix(c.de === 'l' || c.vers === 'l' ? LISTE : [ESPECES.eau, ESPECES.co2, ESPECES.diiode]); }
  // énergies massiques des changements endothermiques, en kJ/kg
  var ENERGIES = [['eau', 'fusion', 334], ['eau', 'vaporisation', 2258], ['ethanol', 'fusion', 108], ['ethanol', 'vaporisation', 855],
                  ['aluminium', 'fusion', 397], ['plomb', 'fusion', 23], ['fer', 'fusion', 247], ['diazote', 'vaporisation', 199]].map(function (x) {
    return { esp: ESPECES[x[0]], c: chg(x[1]), L: x[2] };
  });

  /* --- Les écritures ---------------------------------------------------- */
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }
  function nb(x) { var v = Math.round(Math.abs(x) * 1000) / 1000; return (x < 0 ? '−' : '') + String(v).replace('.', ','); }
  function equation(c, e) { return e.f + '(' + c.de + ') → ' + e.f + '(' + c.vers + ')'; }
  var UL = 'kJ·kg<sup>−1</sup>';
  function Lde(nom) { return 'L<sub>' + nom + '</sub>'; }
  function thermo(c) { return c.endo ? 'endothermique' : 'exothermique'; }
  function pourquoi(c) {
    return 'De l\'état ' + NOM_ETAT[c.de] + ' à l\'état ' + NOM_ETAT[c.vers] + ', l\'espèce passe à un état ' + (c.endo ? 'moins' : 'plus') + ' ordonné : elle ' + (c.endo ? 'reçoit' : 'cède') + ' de l\'énergie.';
  }

  /* ======================================================================= */
  /* P1 — l'équation d'un changement d'état                                  */
  /* ======================================================================= */
  function nommer(rnd) {
    var c = rnd.choix(CHANGEMENTS), e = especePour(rnd, c), autres = rnd.melange(CHANGEMENTS.filter(function (x) { return x !== c && x !== inverse(c); })).slice(0, 2);
    var choix = rnd.melange([c, inverse(c)].concat(autres)).map(function (x) { return x.nom; });
    return { famille: 'nommer', enonce: p('Voici l\'équation d\'un changement d\'état : ' + b(equation(c, e)) + '.') + p('Quel est son nom ?'), type: 'qcm', choix: choix, correct: choix.indexOf(c.nom),
             etapes: ['Les lettres donnent les états : (' + c.de + ') ' + NOM_ETAT[c.de] + ', (' + c.vers + ') ' + NOM_ETAT[c.vers] + '.', 'Le passage de l\'état ' + NOM_ETAT[c.de] + ' à l\'état ' + NOM_ETAT[c.vers] + ' est la ' + b(c.nom) + '.'],
             indices: ['Lis la lettre entre parenthèses de chaque côté de la flèche.', 'Dans l\'autre sens, ce serait la ' + inverse(c).nom + '.'], duree: 40 };
  }
  function choisirEquation(rnd) {
    var c = rnd.choix(CHANGEMENTS), e = especePour(rnd, c), tiers = ['s', 'l', 'g'].filter(function (k) { return k !== c.de && k !== c.vers; })[0];
    var bonne = equation(c, e), choix = rnd.melange([bonne, equation(inverse(c), e), e.f + '(' + c.de + ') → ' + e.f + '(' + tiers + ')', e.f + '(' + tiers + ') → ' + e.f + '(' + c.vers + ')']);
    return { famille: 'equation', enonce: p('Quelle est l\'équation de la ' + b(c.nom) + ' ' + e.de + ', de formule ' + e.f + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bonne),
             etapes: ['La ' + c.nom + ' est le passage de l\'état ' + NOM_ETAT[c.de] + ' (' + c.de + ') à l\'état ' + NOM_ETAT[c.vers] + ' (' + c.vers + ').', 'L\'espèce reste la même, seule la lettre de l\'état change : ' + b(bonne) + '.'],
             indices: ['De quel état part-on ? À quel état arrive-t-on ?', 'L\'état de départ s\'écrit à gauche de la flèche.'], duree: 45 };
  }
  var NOTIONS_1 = [
    { q: 'au cours d\'une transformation physique, la formule de l\'espèce ne change pas', vrai: true, d: 'Seul l\'état physique change : la même formule est écrite des deux côtés de la flèche.' },
    { q: 'NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq) est l\'équation d\'une fusion', vrai: false, d: 'C\'est une dissolution : le sel se disperse dans l\'eau. La fusion s\'écrit NaCl(s) → NaCl(l).' },
    { q: 'NaCl(s) → NaCl(l) est l\'équation d\'une fusion', vrai: true, d: 'L\'espèce passe de l\'état solide à l\'état liquide.' },
    { q: 'un sucre qui disparaît dans le café fond', vrai: false, d: 'Il se dissout : fusion ≠ dissolution. Fondre, c\'est passer de l\'état solide à l\'état liquide en étant chauffé.' },
    { q: 'dans une équation de changement d\'état, la lettre (l) désigne l\'état liquide', vrai: true, d: '(s) solide, (l) liquide, (g) gazeux.' },
    { q: 'dans le vocabulaire du cours, le passage de l\'état gazeux à l\'état liquide s\'appelle la condensation', vrai: false, d: 'C\'est la liquéfaction. La condensation est le passage de l\'état gazeux à l\'état solide.' },
    { q: 'la sublimation est le passage direct de l\'état solide à l\'état gazeux', vrai: true, d: 'Sans passer par l\'état liquide.' },
    { q: 'pendant le changement d\'état d\'un corps pur, la température reste constante', vrai: true, d: 'C\'est le palier de la courbe de température.' }
  ];
  var NOTIONS_4 = [
    { q: 'dans la relation Q = m × L, la masse m s\'exprime en kilogrammes', vrai: true, d: 'Q en J, m en kg, L en J·kg<sup>−1</sup>.' },
    { q: 'l\'énergie massique de changement d\'état L s\'exprime en J·kg<sup>−1</sup>', vrai: true, d: 'C\'est l\'énergie transférée lors du changement d\'état d\'un kilogramme de l\'espèce.' },
    { q: 'l\'énergie massique de solidification d\'une espèce est égale à son énergie massique de fusion', vrai: false, d: 'Elle est opposée : L<sub>solidification</sub> = −L<sub>fusion</sub>.' },
    { q: 'faire fondre 2 kg d\'une espèce demande deux fois plus d\'énergie que d\'en faire fondre 1 kg', vrai: true, d: 'Q = m × L : l\'énergie est proportionnelle à la masse.' },
    { q: 'l\'énergie massique de vaporisation d\'une espèce est négative', vrai: false, d: 'La vaporisation est endothermique : L<sub>vaporisation</sub> &gt; 0.' },
    { q: 'avec m en kg et L en kJ·kg<sup>−1</sup>, la relation Q = m × L donne Q en kJ', vrai: true, d: 'kg × kJ·kg<sup>−1</sup> = kJ.' },
    { q: 'l\'énergie massique de liquéfaction d\'une espèce est négative', vrai: true, d: 'La liquéfaction est exothermique : L<sub>liquéfaction</sub> = −L<sub>vaporisation</sub>.' },
    { q: 'pour appliquer Q = m × L, une masse de 250 g s\'écrit m = 2,5 kg', vrai: false, d: '250 g = 0,250 kg.' }
  ];
  function notion(rnd, liste, retenir) {
    var v = rnd.choix(liste);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d, 'À retenir : ' + retenir],
             indices: ['Relis la définition dans la leçon.'], duree: 30 };
  }

  /* ======================================================================= */
  /* P2 — endothermique ou exothermique                                      */
  /* ======================================================================= */
  function endoVf(rnd) {
    var c = rnd.choix(CHANGEMENTS), e = especePour(rnd, c), ditEndo = rnd.booleen(0.5), vrai = ditEndo === c.endo;
    return { famille: 'endo-vf', enonce: p('Vrai ou faux : la ' + c.nom + ' ' + e.de + ' est une transformation ' + (ditEndo ? 'endothermique' : 'exothermique') + '.'), type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: [pourquoi(c), (vrai ? b('Vrai') : b('Faux')) + ' : la ' + c.nom + ' est ' + b(thermo(c)) + ' (Q ' + (c.endo ? '&gt;' : '&lt;') + ' 0).'],
             indices: ['L\'espèce passe-t-elle à un état plus ordonné ou moins ordonné ?', 'Pour désordonner la matière, il faut lui fournir de l\'énergie.'], duree: 40 };
  }
  var PHRASES_Q = [[true, true, 'Q &gt; 0 : l\'espèce reçoit de l\'énergie'], [false, false, 'Q &lt; 0 : l\'espèce cède de l\'énergie'], [true, false, 'Q &gt; 0 : l\'espèce cède de l\'énergie'], [false, true, 'Q &lt; 0 : l\'espèce reçoit de l\'énergie']];
  function signeQ(rnd) {
    var c = rnd.choix(CHANGEMENTS), e = especePour(rnd, c), bonne = PHRASES_Q.filter(function (x) { return x[0] === c.endo && x[1] === c.endo; })[0][2];
    var choix = rnd.melange(PHRASES_Q.map(function (x) { return x[2]; }));
    return { famille: 'signe-q', enonce: p('Au cours de la ' + b(c.nom) + ' ' + e.de + ', que peut-on dire du transfert thermique Q ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bonne),
             etapes: [pourquoi(c), 'Q se compte du point de vue de l\'espèce : ' + b(bonne) + '.', 'La ' + c.nom + ' est ' + thermo(c) + '.'],
             indices: ['Q est positif quand l\'espèce reçoit de l\'énergie.', 'La ' + c.nom + ' : de l\'état ' + NOM_ETAT[c.de] + ' à l\'état ' + NOM_ETAT[c.vers] + '.'], duree: 45 };
  }
  var SITUATIONS = [
    ['Un glaçon fond dans un verre.', 'fusion'], ['Du beurre fond dans une poêle chaude.', 'fusion'],
    ['L\'eau d\'une flaque s\'évapore au soleil.', 'vaporisation'], ['L\'eau d\'une casserole bout.', 'vaporisation'],
    ['L\'eau d\'un lac gèle en hiver.', 'solidification'], ['De la lave refroidit et devient de la roche.', 'solidification'],
    ['De la buée se dépose sur une vitre froide : la vapeur d\'eau de l\'air devient liquide.', 'liquéfaction'],
    ['Du givre se forme sur une vitre : la vapeur d\'eau de l\'air devient directement solide.', 'condensation'],
    ['Un morceau de glace carbonique (dioxyde de carbone solide) devient directement gazeux.', 'sublimation']
  ];
  function situation(rnd) {
    var s = rnd.choix(SITUATIONS), c = chg(s[1]), inv = inverse(c), autre = memeDepart(c);
    function dit(x, th) { return x.nom + ', ' + th; }
    var bonne = dit(c, thermo(c)), choix = rnd.melange([bonne, dit(c, c.endo ? 'exothermique' : 'endothermique'), dit(inv, thermo(inv)), dit(autre, thermo(autre))]);
    return { famille: 'situation', enonce: p(s[0]) + p('Quel est ce changement d\'état, et est-il endothermique ou exothermique ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bonne),
             etapes: ['L\'espèce passe de l\'état ' + NOM_ETAT[c.de] + ' à l\'état ' + NOM_ETAT[c.vers] + ' : c\'est une ' + c.nom + '.', pourquoi(c), 'Réponse : ' + b(bonne) + '.'],
             indices: ['Quel est l\'état de départ ? L\'état d\'arrivée ?', 'Vers un état moins ordonné, l\'espèce reçoit de l\'énergie.'], duree: 55 };
  }

  /* ======================================================================= */
  /* P3 et P4 — Q = m × L                                                    */
  /* ======================================================================= */
  var MASSES_KG = [500, 1500, 2000, 2500, 3000, 4000, 5000], MASSES_G = [20, 50, 100, 200, 250, 400, 500];
  function masseDite(mg, enKg) { return enKg ? nb(mg / 1000) + ' kg' : mg + ' g'; }
  function mKg(mg) { return nb(mg / 1000); }
  function donnee(x) { return 'Donnée : ' + b(Lde(x.c.nom) + ' = ' + x.L + ' ' + UL) + '.'; }
  function etapeMasse(mg, enKg) { return enKg ? 'La masse est déjà en kilogrammes : m = ' + mKg(mg) + ' kg.' : 'On convertit la masse en kilogrammes : m = ' + mg + ' g = ' + mKg(mg) + ' kg.'; }
  function qEndo(rnd, enKg) {
    var x = rnd.choix(ENERGIES), mg = rnd.choix(enKg ? MASSES_KG : MASSES_G), Q = mg * x.L / 1000;
    return { famille: enKg ? 'q-kg' : 'q-g', enonce: p('On réalise la ' + x.c.nom + ' de ' + b(masseDite(mg, enKg)) + ' ' + x.esp.d + '. ' + donnee(x)) + p('Calculer l\'énergie Q échangée par transfert thermique, en kJ.'),
             type: 'nombre', reponse: Q, unite: 'kJ',
             etapes: [etapeMasse(mg, enKg), 'Q = m × ' + Lde(x.c.nom) + ' = ' + mKg(mg) + ' × ' + x.L + '.', 'Q = ' + b(nb(Q) + ' kJ') + ' : ' + x.esp.nom + ' reçoit cette énergie.'],
             indices: [enKg ? 'Applique Q = m × L.' : 'Commence par convertir la masse en kilogrammes.', 'Q = m × L, avec m en kg et L en kJ·kg<sup>−1</sup>.'], duree: enKg ? 60 : 75 };
  }
  function lInverse(rnd) {
    var x = rnd.choix(ENERGIES), inv = inverse(x.c), choix = rnd.melange([-x.L, x.L, 0, -2 * x.L]).map(function (v) { return nb(v) + ' ' + UL; });
    return { famille: 'l-inverse', enonce: p('Pour ' + x.esp.nom + ', ' + b(Lde(x.c.nom) + ' = ' + x.L + ' ' + UL) + '.') + p('Que vaut ' + b(Lde(inv.nom)) + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(nb(-x.L) + ' ' + UL),
             etapes: ['La ' + inv.nom + ' est le changement d\'état inverse de la ' + x.c.nom + ' : l\'espèce cède l\'énergie qu\'elle avait reçue.', Lde(inv.nom) + ' = −' + Lde(x.c.nom) + ' = ' + b(nb(-x.L) + ' ' + UL) + '.'],
             indices: ['La ' + inv.nom + ' est exothermique.', 'Les deux énergies massiques sont opposées.'], duree: 40 };
  }
  function qExo(rnd, enKg) {
    var x = rnd.choix(ENERGIES), inv = inverse(x.c), mg = rnd.choix((enKg ? MASSES_KG : MASSES_G).filter(function (m) { return m !== 1000; })), Q = -mg * x.L / 1000;
    var lures = enKg ? [-Q, -x.L, x.L] : [-Q, Q * 1000, -Q * 1000], choix = rnd.melange([Q].concat(lures)).map(function (v) { return nb(v) + ' kJ'; });
    return { famille: enKg ? 'q-exo' : 'q-g-exo', enonce: p('On réalise la ' + inv.nom + ' de ' + b(masseDite(mg, enKg)) + ' ' + x.esp.d + '. ' + donnee(x)) + p('Quelle est l\'énergie Q échangée par transfert thermique ?'),
             type: 'qcm', choix: choix, correct: choix.indexOf(nb(Q) + ' kJ'),
             etapes: [Lde(inv.nom) + ' = −' + Lde(x.c.nom) + ' = ' + nb(-x.L) + ' ' + UL + '.', etapeMasse(mg, enKg), 'Q = m × ' + Lde(inv.nom) + ' = ' + mKg(mg) + ' × (' + nb(-x.L) + ') = ' + b(nb(Q) + ' kJ') + '.', 'Q &lt; 0 : ' + x.esp.nom + ' cède de l\'énergie.'],
             indices: ['La ' + inv.nom + ' est exothermique : quel est le signe de Q ?', enKg ? 'Q = m × L, avec L négatif.' : 'N\'oublie pas de convertir la masse en kilogrammes.'], duree: enKg ? 65 : 80 };
  }
  function mDepuisQ(rnd) {
    var x = rnd.choix(ENERGIES), mg = rnd.choix(MASSES_G), Q = mg * x.L / 1000;
    return { famille: 'm-depuis-q', enonce: p('La ' + x.c.nom + ' d\'un échantillon ' + x.esp.d + ' demande ' + b('Q = ' + nb(Q) + ' kJ') + '. ' + donnee(x)) + p('Quelle est la masse de l\'échantillon, en grammes ?'),
             type: 'nombre', reponse: mg, unite: 'g',
             etapes: ['Q = m × ' + Lde(x.c.nom) + ', donc m = Q ÷ ' + Lde(x.c.nom) + '.', 'm = ' + nb(Q) + ' ÷ ' + x.L + ' = ' + mKg(mg) + ' kg.', 'En grammes : m = ' + b(mg + ' g') + '.'],
             indices: ['Isole m dans Q = m × L.', 'Le calcul donne une masse en kilogrammes : pense à la convertir.'], duree: 80 };
  }
  function lDepuisQ(rnd) {
    var x = rnd.choix(ENERGIES), mg = rnd.choix(MASSES_G), Q = mg * x.L / 1000;
    return { famille: 'l-depuis-q', enonce: p('Pour réaliser la ' + x.c.nom + ' de ' + b(mg + ' g') + ' ' + x.esp.d + ', il faut fournir ' + b('Q = ' + nb(Q) + ' kJ') + '.') + p('Calculer l\'énergie massique de ' + x.c.nom + ' ' + x.esp.de + ', en ' + UL + '.'),
             type: 'nombre', reponse: x.L, unite: 'kJ/kg',
             etapes: ['Q = m × ' + Lde(x.c.nom) + ', donc ' + Lde(x.c.nom) + ' = Q ÷ m.', 'On convertit la masse : m = ' + mg + ' g = ' + mKg(mg) + ' kg.', Lde(x.c.nom) + ' = ' + nb(Q) + ' ÷ ' + mKg(mg) + ' = ' + b(x.L + ' ' + UL) + '.'],
             indices: ['Isole L dans Q = m × L.', 'La masse doit être en kilogrammes.'], duree: 80 };
  }

  MathsExos.register({
    id: 'pc-transformation-physique',
    competence: 'pc-transformation-physique',
    level: '2nde',
    titre: 'La transformation physique',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 36 ? nommer(rnd) : r <= 72 ? choisirEquation(rnd) : notion(rnd, NOTIONS_1, 'une transformation physique change l\'état de l\'espèce, pas sa formule.');
      if (palier === 2) return r <= 34 ? endoVf(rnd) : r <= 67 ? signeQ(rnd) : situation(rnd);
      if (palier === 3) return r <= 40 ? qEndo(rnd, true) : r <= 68 ? lInverse(rnd) : qExo(rnd, true);
      return r <= 30 ? qEndo(rnd, false) : r <= 50 ? qExo(rnd, false) : r <= 68 ? mDepuisQ(rnd) : r <= 84 ? lDepuisQ(rnd) : notion(rnd, NOTIONS_4, 'Q = m × L, avec Q en J, m en kg et L en J·kg<sup>−1</sup>.');
    }
  });
})();
