/*
 * Exercices « Le circuit en dérivation » (5ème, physique-chimie).
 *
 * Sept familles :
 *   - reconnaître : ce schéma est-il en série ou en dérivation ?
 *   - branches : compter les branches, les branches dérivées, les nœuds ;
 *   - tension : chaque branche dérivée reçoit la tension du générateur ;
 *   - éclat : une lampe en dérivation, comparée à la seule tension de la pile ;
 *   - qui brille ? : un schéma avec des interrupteurs de branche, un
 *     interrupteur principal, une lampe grillée, une DEL à l'envers — on
 *     coche les lampes qui brillent ;
 *   - intensité : le courant de la branche principale est la somme des
 *     courants des branches dérivées ;
 *   - vrai ou faux : l'indépendance des branches, la maison, le court-circuit.
 *
 * Les schémas viennent de exos/pc/5eme/circuit-outils.js ; le contrôle les
 * relit et refait le raisonnement à côté.
 */
(function () {
  'use strict';
  var O = ExosOutils, C = ExosCircuit;
  var MOTS = ['', '', 'Deux', 'Trois'];

  /* --- Compter les branches et les nœuds ----------------------------------- */
  function branches(rnd, palier) {
    var n = rnd.entier(2, 3), d = { gen: rnd.choix([4.5, 6, 9]), principal: rnd.booleen(0.4) ? [{ t: 'int', ferme: true }] : [], branches: C.lampes(n).map(function (l) { return [l]; }) };
    var quoi = rnd.choix(n === 2 ? ['derivees', 'toutes', 'noeuds'] : ['derivees', 'toutes']);
    if (quoi === 'noeuds') {
      d.lettres = true;
      return { famille: 'noeuds', enonce: C.schema(d) + '<p>Combien de <b>nœuds</b> ce circuit comporte-t-il ?</p>', type: 'nombre', reponse: 2,
               etapes: ['Un nœud est un point où se rejoignent <b>au moins trois fils</b>.', 'Il y en a <b>2</b> : A et B, marqués par un gros point. Les coins du circuit ne sont pas des nœuds : deux fils seulement s\'y rejoignent.'],
               indices: ['Cherche les points où le courant peut se partager ou se regrouper.'], duree: 35 };
    }
    var rep = quoi === 'derivees' ? n : n + 1;
    return { famille: 'branches-' + quoi, enonce: C.schema(d) + '<p>Combien de <b>branches' + (quoi === 'derivees' ? ' dérivées' : '') + '</b> ce circuit comporte-t-il' + (quoi === 'toutes' ? ', en comptant la branche principale' : '') + ' ?</p>', type: 'nombre', reponse: rep,
             etapes: ['La <b>branche principale</b> est celle du générateur. Les autres, celles des récepteurs, sont les <b>branches dérivées</b>.',
                      'Il y a ' + n + ' branches dérivées (une par lampe)' + (quoi === 'toutes' ? ', plus la branche principale : <b>' + rep + '</b> branches en tout.' : ' : <b>' + rep + '</b>.')],
             indices: ['Une branche est un morceau de circuit entre deux nœuds.'], duree: 40 };
  }

  /* --- La tension dans chaque branche -------------------------------------- */
  function tension(rnd, palier) {
    var n = rnd.entier(2, 3), E = rnd.choix([3, 4.5, 6, 9, 12]), k = rnd.entier(0, n - 1), d = { gen: 0, branches: C.lampes(n).map(function (l) { return [l]; }), principal: [] };
    var inverse = palier >= 3 && rnd.booleen(0.4), autre = (k + 1) % n;
    return { famille: inverse ? 'tension-inverse' : 'tension', enonce: C.schema(d) + '<p>' + MOTS[n] + ' lampes sont branchées en dérivation sur une pile. ' +
               (inverse ? 'On mesure <b>' + O.fr(E) + ' V</b> aux bornes de la lampe L' + C.IND[autre] + '. Quelle est la tension aux bornes de la lampe L' + C.IND[k] + ' ?'
                        : 'La pile a une tension de <b>' + O.fr(E) + ' V</b>. Quelle est la tension aux bornes de la lampe L' + C.IND[k] + ' ?') + '</p>',
             type: 'nombre', reponse: E, unite: 'V',
             etapes: ['En dérivation, chaque branche est reliée directement aux deux bornes du générateur : la tension est <b>la même</b> aux bornes de toutes les branches.',
                      'La lampe L' + C.IND[k] + ' reçoit donc <b>' + O.fr(E) + ' V</b>' + (inverse ? ', comme L' + C.IND[autre] + ' et comme la pile.' : ', la tension de la pile : elle ne se partage pas.')],
             indices: ['En dérivation, la tension ne se partage pas.'], duree: 40 };
  }
  var TENSIONS = [1.5, 3, 4.5, 6, 9, 12];
  function eclat(rnd) {
    var E = rnd.choix([3, 4.5, 6, 9]), U2 = rnd.booleen(0.3) ? E : rnd.choix(TENSIONS.filter(function (x) { return x !== E; }));
    var v = U2 === E ? 'normal' : E < U2 ? 'faible' : 'grille';
    var choix = ['elle brille normalement', 'elle brille faiblement', 'elle risque de griller'];
    return { famille: 'eclat-' + v, enonce: '<p>Deux lampes sont branchées en dérivation sur une pile de <b>' + O.fr(E) + ' V</b> : L1, de tension nominale ' + O.fr(E) + ' V, et L2, de tension nominale <b>' + O.fr(U2) + ' V</b>. Que fait la lampe L2 ?</p>', type: 'qcm', choix: choix, correct: ['normal', 'faible', 'grille'].indexOf(v),
             etapes: ['En dérivation, chaque lampe reçoit la tension de la pile : ' + O.fr(E) + ' V aux bornes de L2, quelle que soit L1.',
                      'On compare à la tension nominale de L2 (' + O.fr(U2) + ' V) : ' + (v === 'normal' ? 'c\'est la même, <b>elle brille normalement</b>.' : v === 'faible' ? 'c\'est trop peu, <b>elle brille faiblement</b>.' : 'c\'est trop, <b>elle risque de griller</b>.')],
             indices: ['En dérivation, la tension ne se partage pas : L2 reçoit toute la tension de la pile.'], duree: 45 };
  }

  /* --- Qui brille ? -------------------------------------------------------- */
  function quiBrille(rnd, palier) {
    var n = rnd.entier(2, palier >= 3 ? 3 : 2), ls = C.lampes(n), brs = ls.map(function (l) { return [l]; }), principal = [];
    var cas = rnd.choix(palier >= 3 ? ['branche', 'branche', 'principal', 'grille', 'del', 'del-ok', 'tout'] : ['branche', 'branche', 'principal', 'grille', 'tout']);
    var k = rnd.entier(0, n - 1);
    if (cas === 'branche') { brs[k].unshift({ t: 'int', ferme: false }); if (n === 3 || rnd.booleen(0.5)) brs[(k + 1) % n].unshift({ t: 'int', ferme: true }); }
    if (cas === 'principal') { principal = [{ t: 'int', ferme: false }]; if (rnd.booleen(0.5)) brs[k].unshift({ t: 'int', ferme: true }); }
    if (cas === 'grille') { ls[k].grille = true; if (rnd.booleen(0.5)) principal = [{ t: 'int', ferme: true }]; }
    if (/^del/.test(cas)) brs[k].unshift({ t: 'del', nom: n === 3 ? '' : 'D', sens: cas === 'del' ? -1 : 1 });
    if (cas === 'tout') { principal = [{ t: 'int', ferme: true }]; if (rnd.booleen(0.5)) brs[k].unshift({ t: 'int', ferme: true }); }
    var d = { gen: rnd.choix([4.5, 6, 9]), principal: principal, branches: brs }, p = C.parcourus(d);
    var choix = ls.map(function (l) { return 'la lampe ' + l.nom; }).concat(['aucune lampe']), corrects = [];
    ls.forEach(function (l, i) { if (p[l.nom] && !l.grille) corrects.push(i); });
    if (!corrects.length) corrects = [n];
    var lignes = ls.map(function (l, i) {
      var c = C.coupure(brs[i]);
      return l.nom + ' : ' + (!C.passe(principal) ? 'éteinte' : c ? (l.grille ? 'grillée' : 'éteinte, car dans sa branche ' + c) : 'elle brille, sa branche forme une boucle fermée avec le générateur');
    });
    return { famille: 'qui-brille-' + cas, enonce: C.schema(d) + '<p>Quelles lampes brillent dans ce circuit ? Coche toutes les bonnes réponses.</p>', type: 'qcm-multi', choix: choix, corrects: corrects,
             etapes: [C.passe(principal) ? 'Les branches dérivées sont <b>indépendantes</b> : on regarde chaque branche l\'une après l\'autre.'
                                         : 'L\'interrupteur de la <b>branche principale</b> est ouvert : il coupe le courant de tout le circuit.',
                      lignes.join(' ; ') + '.'],
             indices: ['Pour chaque lampe, suis la boucle : borne +, branche principale, la branche de la lampe, et retour à la borne −. Est-elle coupée ?'], duree: 50 };
  }

  /* --- L'intensité : la branche principale débite la somme ------------------ */
  function intensite(rnd, palier) {
    var trois = palier >= 4 && rnd.booleen(0.4), i1 = rnd.entier(1, 5), i2 = rnd.entier(1, 5), i3 = trois ? rnd.entier(1, 4) : 0, tot = i1 + i2 + i3;
    function A(x) { return O.fr(x / 10) + ' A'; }
    var d = { gen: 0, principal: [], branches: [[{ t: 'lampe', nom: 'L1' }], [trois ? { t: 'lampe', nom: 'L2' } : { t: 'moteur', nom: 'M' }]].concat(trois ? [[{ t: 'moteur', nom: 'M' }]] : []) };
    var noms = trois ? ['la lampe L1', 'la lampe L2', 'le moteur M'] : ['la lampe L1', 'le moteur M'];
    if (rnd.booleen(0.5)) {
      return { famille: 'intensite-somme', enonce: C.schema(d) + '<p>Le courant vaut <b>' + A(i1) + '</b> dans ' + noms[0] + (trois ? ', <b>' + A(i2) + '</b> dans ' + noms[1] + ' et <b>' + A(i3) + '</b> dans ' + noms[2] : ' et <b>' + A(i2) + '</b> dans ' + noms[1]) + '. Quelle est l\'intensité du courant dans la branche principale, celle de la pile ?</p>',
               type: 'nombre', reponse: tot / 10, unite: 'A',
               etapes: ['Au nœud, le courant de la branche principale <b>se partage</b> entre les branches dérivées : il est la somme de leurs courants.',
                        O.fr(i1 / 10) + ' + ' + O.fr(i2 / 10) + (trois ? ' + ' + O.fr(i3 / 10) : '') + ' = <b>' + A(tot) + '</b>.'],
               indices: ['Courant principal = somme des courants des branches dérivées.'], duree: 50 };
    }
    var dernier = noms[noms.length - 1], manque = trois ? i3 : i2;
    return { famille: 'intensite-manque', enonce: C.schema(d) + '<p>La pile débite un courant de <b>' + A(tot) + '</b>. Il passe <b>' + A(i1) + '</b> dans ' + noms[0] + (trois ? ' et <b>' + A(i2) + '</b> dans ' + noms[1] : '') + '. Quelle est l\'intensité du courant dans ' + dernier + ' ?</p>',
             type: 'nombre', reponse: manque / 10, unite: 'A',
             etapes: ['Le courant de la branche principale est la <b>somme</b> des courants des branches dérivées.',
                      O.fr(tot / 10) + ' − ' + O.fr(i1 / 10) + (trois ? ' − ' + O.fr(i2 / 10) : '') + ' = <b>' + A(manque) + '</b> dans ' + dernier + '.'],
             indices: ['Ce qui arrive au nœud repart dans les branches : rien ne se perd.'], duree: 55 };
  }

  var VF = [
    { q: 'Dans un circuit en dérivation, si une lampe grille, les autres continuent de briller.', vrai: true, why: 'Chaque branche dérivée forme sa propre boucle avec le générateur : les branches sont indépendantes.' },
    { q: 'Dans une maison, les lampes et les appareils sont branchés en dérivation.', vrai: true, why: 'C\'est pour cela qu\'on peut éteindre une lampe sans éteindre toutes les autres.' },
    { q: 'Deux lampes identiques en dérivation brillent moins qu\'une seule lampe sur la même pile.', vrai: false, why: 'En dérivation, la tension ne se partage pas : chaque lampe reçoit la tension de la pile et brille normalement.' },
    { q: 'Un interrupteur placé dans une branche dérivée commande tout le circuit.', vrai: false, why: 'Il ne commande que sa branche. C\'est l\'interrupteur de la branche principale qui commande tout.' },
    { q: 'Un interrupteur ouvert dans la branche principale éteint toutes les lampes.', vrai: true, why: 'Toutes les boucles passent par la branche principale, celle du générateur : si elle est coupée, plus rien ne fonctionne.' },
    { q: 'Un nœud est un point du circuit où se rejoignent au moins trois fils.', vrai: true, why: 'C\'est la définition : au nœud, le courant se partage ou se regroupe.' },
    { q: 'La branche principale est celle qui contient le générateur.', vrai: true, why: 'Les autres branches, celles des récepteurs, sont les branches dérivées.' },
    { q: 'En dérivation, le courant est le même dans toutes les branches, quels que soient les récepteurs.', vrai: false, why: 'Le courant de la branche principale se partage entre les branches dérivées, et pas forcément en parts égales.' },
    { q: 'Brancher un fil en dérivation aux bornes d\'une lampe l\'éteint : elle est court-circuitée.', vrai: true, why: 'Le courant passe par le fil, beaucoup plus facile à traverser, et plus par la lampe. Attention : si c\'était le seul récepteur, c\'est le générateur qui est en court-circuit !' },
    { q: 'Plus on branche de lampes en dérivation, plus la pile débite de courant.', vrai: true, why: 'Le courant de la branche principale est la somme des courants des branches : la pile se vide plus vite.' }
  ];
  function vraiFaux(rnd) {
    var v = rnd.choix(VF);
    return { famille: 'vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [v.why, 'Donc c\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'], indices: ['Chaque branche dérivée forme sa propre boucle avec le générateur.'], duree: 30 };
  }

  MathsExos.register({
    id: 'pc-circuit-derivation',
    competence: 'pc-circuit-derivation',
    level: '5eme',
    titre: 'Le circuit en dérivation',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 35 ? C.reconnaitre(rnd, 1) : r <= 65 ? branches(rnd, 1) : r <= 85 ? vraiFaux(rnd) : quiBrille(rnd, 1);
      if (palier === 2) return r <= 15 ? C.reconnaitre(rnd, 2) : r <= 35 ? branches(rnd, 2) : r <= 65 ? quiBrille(rnd, 2) : r <= 85 ? tension(rnd, 2) : vraiFaux(rnd);
      if (palier === 3) return r <= 30 ? quiBrille(rnd, 3) : r <= 50 ? tension(rnd, 3) : r <= 70 ? eclat(rnd) : r <= 85 ? intensite(rnd, 3) : vraiFaux(rnd);
      return r <= 30 ? quiBrille(rnd, 4) : r <= 55 ? intensite(rnd, 4) : r <= 75 ? eclat(rnd) : r <= 90 ? tension(rnd, 4) : vraiFaux(rnd);
    }
  });
})();
