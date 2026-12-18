/*
 * Exercices « Le circuit en série » (5ème, physique-chimie).
 *
 * Sept familles :
 *   - reconnaître : ce schéma est-il en série ou en dérivation ?
 *   - partage : n lampes identiques en série se partagent la tension de la
 *     pile — quelle tension pour chacune ?
 *   - additivité : les tensions des récepteurs s'ajoutent pour redonner
 *     celle du générateur — trouver celle qui manque ;
 *   - éclat : n lampes identiques sur une pile — normal, faible, ou grillées ?
 *     et combien de lampes mettre en série pour une pile donnée ;
 *   - panne : un schéma avec un interrupteur ouvert, une lampe grillée ou
 *     une DEL à l'envers — telle lampe brille-t-elle ? et la lampe qu'on
 *     dévisse ;
 *   - DEL et résistance : la résistance qu'on change, la DEL qu'on protège ;
 *   - vrai ou faux : l'ordre des dipôles, la place de l'interrupteur.
 *
 * Les schémas viennent de exos/pc/5eme/circuit-outils.js ; le contrôle les
 * relit et refait le raisonnement à côté.
 */
(function () {
  'use strict';
  var O = ExosOutils, C = ExosCircuit;
  var MOTS = ['', '', 'deux', 'trois', 'quatre'];

  /* --- Le partage de la tension ------------------------------------------ */
  var PARTAGES = [[3, 2], [4.5, 2], [4.5, 3], [6, 2], [6, 3], [6, 4], [9, 2], [9, 3], [12, 2], [12, 3], [12, 4]];
  function partage(rnd, palier) {
    var p = rnd.choix(palier <= 2 ? PARTAGES.filter(function (x) { return x[1] === 2 || x[0] / x[1] === Math.round(x[0] / x[1]); }) : PARTAGES), E = p[0], n = p[1], u = E / n;
    return { famille: 'partage', enonce: C.schema({ gen: E, boucle: C.lampes(n) }) + '<p>' + MOTS[n].charAt(0).toUpperCase() + MOTS[n].slice(1) + ' lampes <b>identiques</b> sont branchées en série sur une pile de <b>' + O.fr(E) + ' V</b>. Quelle est la tension aux bornes de chaque lampe ?</p>',
             type: 'nombre', reponse: u, unite: 'V',
             etapes: ['En série, les récepteurs <b>se partagent</b> la tension du générateur. Les lampes sont identiques : le partage est égal.',
                      O.fr(E) + ' V ÷ ' + n + ' = <b>' + O.fr(u) + ' V</b> pour chaque lampe.'],
             indices: ['Les ' + n + ' lampes sont identiques : chacune reçoit la même part de la tension de la pile.'], duree: 45 };
  }
  function additivite(rnd, palier) {
    var E = rnd.choix([4.5, 6, 9, 12]), trois = palier >= 4 && rnd.booleen(0.5);
    var u1 = rnd.entier(2, 2 * E - (trois ? 5 : 2)) / 2, u2 = trois ? rnd.entier(1, Math.round(2 * (E - u1)) - 1) / 2 : 0, reste = E - u1 - u2;
    var noms = trois ? ['la lampe L1', 'la lampe L2', 'le moteur M'] : rnd.booleen(0.5) ? ['la lampe L1', 'la lampe L2'] : ['la lampe L', 'le moteur M'];
    var boucle = noms.map(function (n) { return /moteur/.test(n) ? { t: 'moteur', nom: 'M' } : { t: 'lampe', nom: n.replace('la lampe ', '') }; });
    var connus = trois ? O.fr(u1) + ' V aux bornes ' + de(noms[0]) + ' et ' + O.fr(u2) + ' V aux bornes ' + de(noms[1]) : O.fr(u1) + ' V aux bornes ' + de(noms[0]);
    function de(n) { return n.replace(/^la /, 'de la ').replace(/^le /, 'du '); }
    var dernier = de(noms[noms.length - 1]);
    return { famille: trois ? 'additivite-3' : 'additivite-2', enonce: C.schema({ gen: E, boucle: boucle }) + '<p>La pile a une tension de <b>' + O.fr(E) + ' V</b>. On mesure <b>' + connus + '</b>. Quelle est la tension aux bornes ' + dernier + ' ?</p>',
             type: 'nombre', reponse: reste, unite: 'V',
             etapes: ['En série, les tensions aux bornes des récepteurs <b>s\'ajoutent</b> pour redonner la tension du générateur.',
                      O.fr(E) + ' − ' + O.fr(u1) + (trois ? ' − ' + O.fr(u2) : '') + ' = <b>' + O.fr(reste) + ' V</b> aux bornes ' + dernier + '.'],
             indices: ['Tension de la pile = somme des tensions des récepteurs.'], duree: 50 };
  }

  /* --- L'éclat des lampes en série ---------------------------------------- */
  function eclat(rnd, palier) {
    var cas = [];
    [4.5, 6, 9, 12].forEach(function (E) { [2, 3].forEach(function (n) { [1.5, 3, 4.5, 6].forEach(function (U) {
      var q = E / n / U;
      if (q === 1 || q <= 0.75 || q >= 1.33) cas.push({ E: E, n: n, U: U, v: q === 1 ? 'normal' : q < 1 ? 'faible' : 'grille' });
    }); }); });
    var v = rnd.choix(['normal', 'faible', 'faible', 'grille']);
    var c = rnd.choix(cas.filter(function (x) { return x.v === v; })), part = c.E / c.n;
    var choix = ['elles brillent normalement', 'elles brillent faiblement', 'elles risquent de griller'];
    return { famille: 'eclat-' + v, enonce: '<p>On branche en série ' + MOTS[c.n] + ' lampes identiques, de tension nominale <b>' + O.fr(c.U) + ' V</b>, sur une pile de <b>' + O.fr(c.E) + ' V</b>. Que se passe-t-il ?</p>', type: 'qcm', choix: choix, correct: ['normal', 'faible', 'grille'].indexOf(v),
             etapes: ['Les lampes se partagent la tension de la pile : ' + O.fr(c.E) + ' V ÷ ' + c.n + ' = ' + O.fr(part) + ' V chacune.',
                      'On compare à la tension nominale (' + O.fr(c.U) + ' V) : ' + (v === 'normal' ? 'c\'est la même, <b>elles brillent normalement</b>.' : v === 'faible' ? 'c\'est trop peu, <b>elles brillent faiblement</b>.' : 'c\'est trop, <b>elles risquent de griller</b>.')],
             indices: ['Calcule d\'abord la tension que reçoit chaque lampe.'], duree: 50 };
  }
  var COMBIEN = [[3, 1.5], [4.5, 1.5], [6, 1.5], [6, 3], [9, 3], [9, 4.5], [12, 3], [12, 6]];
  function combien(rnd) {
    var c = rnd.choix(COMBIEN), n = c[0] / c[1];
    return { famille: 'combien', enonce: '<p>On dispose d\'une pile de <b>' + O.fr(c[0]) + ' V</b> et de lampes identiques de tension nominale <b>' + O.fr(c[1]) + ' V</b>. Combien de lampes faut-il brancher en série pour qu\'elles brillent normalement ?</p>',
             type: 'nombre', reponse: n,
             etapes: ['En série, les lampes se partagent la tension de la pile : chacune doit recevoir ' + O.fr(c[1]) + ' V.',
                      O.fr(c[0]) + ' V ÷ ' + O.fr(c[1]) + ' V = <b>' + n + '</b> lampes.'],
             indices: ['Combien de fois ' + O.fr(c[1]) + ' V dans ' + O.fr(c[0]) + ' V ?'], duree: 45 };
  }

  /* --- Les pannes, sur un schéma ------------------------------------------ */
  function panne(rnd, palier) {
    var n = rnd.entier(2, 3), cas = rnd.choix(palier >= 3 ? ['rien', 'ouvert', 'grille', 'del-envers', 'del-ok', 'grille'] : ['rien', 'ouvert', 'grille', 'ouvert']);
    var grillee = cas === 'grille' ? rnd.entier(0, n - 1) : -1, boucle = C.lampes(n, grillee);
    if (/^del/.test(cas)) { boucle = C.lampes(2); boucle.splice(rnd.entier(0, 2), 0, { t: 'del', nom: 'D', sens: cas === 'del-ok' ? 1 : -1 }, { t: 'res', nom: 'R' }); }
    else if (cas !== 'grille' || rnd.booleen(0.5)) boucle.splice(rnd.entier(0, boucle.length), 0, { t: 'int', ferme: cas !== 'ouvert' });
    var saines = boucle.filter(function (c) { return c.t === 'lampe' && !c.grille; }), cible = rnd.choix(saines).nom;
    var d = { gen: rnd.choix([4.5, 6, 9]), boucle: boucle }, oui = C.parcourus(d)[cible];
    return { famille: 'panne-' + cas, enonce: C.schema(d) + '<p>Vrai ou faux : dans ce circuit, la lampe ' + cible + ' brille.</p>', type: 'vraifaux', correct: oui ? 0 : 1,
             etapes: [oui ? 'Rien ne coupe la boucle' + (cas === 'del-ok' ? ' : la DEL est dans le sens passant (sa pointe suit le courant, du + vers le −)' : '') + ' : le courant circule dans tout le circuit.'
                          : 'Ici, ' + C.coupure(boucle) + '. En série, il n\'y a qu\'une seule boucle : si elle est coupée quelque part, <b>plus rien ne fonctionne</b>.',
                      'Donc c\'est <b>' + (oui ? 'vrai' : 'faux') + '</b> : ' + cible + (oui ? ' brille.' : ' ne brille pas.')],
             indices: ['En série, tous les dipôles sont sur la même boucle. Est-elle coupée quelque part ?'], duree: 40 };
  }
  var DEVISSE = [
    { q: 'Deux lampes L1 et L2 sont branchées en série et brillent. On <b>dévisse L1</b>. Que fait L2 ?', rep: 'elle s\'éteint', autres: ['elle brille comme avant', 'elle brille plus fort'], why: 'En dévissant L1, on ouvre la seule boucle du circuit : le courant ne passe plus.' },
    { q: 'Trois lampes sont branchées en série. L\'une d\'elles <b>grille</b>. Que font les deux autres ?', rep: 'elles s\'éteignent', autres: ['elles brillent comme avant', 'elles brillent plus fort'], why: 'Une lampe grillée ne laisse plus passer le courant : la boucle est ouverte.' },
    { q: 'Une lampe brille, seule sur une pile. On ajoute <b>une deuxième lampe identique en série</b>. Que fait la première ?', rep: 'elle brille moins', autres: ['elle brille comme avant', 'elle brille plus fort', 'elle s\'éteint'], why: 'Les deux lampes se partagent maintenant la tension de la pile : chacune n\'en reçoit que la moitié.' },
    { q: 'Deux lampes brillent faiblement, en série sur une pile. On <b>retire une lampe</b> et on referme la boucle avec un fil. Que fait la lampe restante ?', rep: 'elle brille plus fort', autres: ['elle brille comme avant', 'elle brille moins', 'elle s\'éteint'], why: 'Seule dans la boucle, elle reçoit maintenant toute la tension de la pile.' }
  ];
  function devisse(rnd) {
    var v = rnd.choix(DEVISSE), choix = rnd.melange([v.rep].concat(v.autres));
    return { famille: 'devisse', enonce: '<p>' + v.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(v.rep),
             etapes: [v.why, 'Réponse : <b>' + v.rep + '</b>.'], indices: ['En série : une seule boucle, et une tension partagée.'], duree: 35 };
  }

  /* --- La DEL et la résistance -------------------------------------------- */
  var RES = [100, 220, 330, 470];
  var DEL_VF = [
    { q: 'Une DEL laisse passer le courant dans les deux sens.', vrai: false, why: 'Une DEL n\'a qu\'un sens passant, celui de la pointe du triangle de son symbole. Dans l\'autre sens, elle bloque le courant.' },
    { q: 'Une DEL branchée à l\'envers empêche le courant de circuler dans toute la boucle.', vrai: true, why: 'Dans le sens bloquant, la DEL se comporte comme un interrupteur ouvert : en série, tout s\'arrête.' },
    { q: 'On protège une DEL en plaçant une résistance en série avec elle.', vrai: true, why: 'La résistance limite le courant qui traverse la DEL : sans elle, la DEL reçoit trop de courant et grille.' },
    { q: 'Plus la valeur d\'une résistance est grande, plus le courant qui la traverse est intense.', vrai: false, why: 'C\'est le contraire : une résistance limite le courant, et plus sa valeur (en ohms) est grande, plus le courant est faible.' },
    { q: 'La valeur d\'une résistance se mesure en ohms (Ω).', vrai: true, why: 'L\'unité de résistance est l\'ohm, de symbole Ω.' },
    { q: 'Une résistance placée en série avec une lampe la fait briller plus fort.', vrai: false, why: 'La résistance prend une part de la tension et limite le courant : la lampe brille moins.' }
  ];
  function delRes(rnd) {
    if (rnd.booleen(0.45)) {
      var i = rnd.entier(0, 3), j; do { j = rnd.entier(0, 3); } while (j === i);
      var plus = RES[j] < RES[i], choix = ['elle brille plus', 'elle brille moins', 'elle brille autant'];
      return { famille: plus ? 'resistance-plus' : 'resistance-moins', enonce: C.schema({ gen: 9, boucle: [{ t: 'res', nom: 'R' }, { t: 'del', nom: 'D', sens: 1 }] }) +
               '<p>La DEL brille, protégée par une résistance R de <b>' + RES[i] + ' Ω</b>. On remplace R par une résistance de <b>' + RES[j] + ' Ω</b>. Que fait la DEL ?</p>', type: 'qcm', choix: choix, correct: plus ? 0 : 1,
               etapes: ['Une résistance limite le courant : plus sa valeur est grande, plus le courant est faible.',
                        RES[j] + ' Ω est ' + (plus ? 'plus petit' : 'plus grand') + ' que ' + RES[i] + ' Ω : le courant est ' + (plus ? 'plus intense' : 'plus faible') + ', la DEL <b>brille ' + (plus ? 'plus' : 'moins') + '</b>.'],
               indices: ['Grande résistance, petit courant.'], duree: 40 };
    }
    var v = rnd.choix(DEL_VF);
    return { famille: 'del-vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [v.why, 'Donc c\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'], indices: ['La DEL : un seul sens. La résistance : elle limite le courant.'], duree: 30 };
  }

  var VF = [
    { q: 'Dans un circuit en série, tous les dipôles sont sur une seule boucle.', vrai: true, why: 'C\'est la définition : les dipôles sont branchés les uns à la suite des autres, sans aucun nœud.' },
    { q: 'Dans un circuit en série, si une lampe grille, les autres continuent de briller.', vrai: false, why: 'La lampe grillée ouvre la seule boucle du circuit : tout s\'arrête.' },
    { q: 'Dans un circuit en série, l\'ordre des dipôles change l\'éclat des lampes.', vrai: false, why: 'L\'ordre des dipôles ne change rien : chacun reçoit la même tension, où qu\'il soit dans la boucle.' },
    { q: 'Dans un circuit en série, l\'interrupteur commande toutes les lampes, où qu\'il soit placé.', vrai: true, why: 'Il n\'y a qu\'une boucle : ouvert n\'importe où, l\'interrupteur coupe le courant partout.' },
    { q: 'Plus on ajoute de lampes en série sur une même pile, plus chacune brille.', vrai: false, why: 'Elles se partagent la tension de la pile : plus elles sont nombreuses, moins chacune en reçoit.' },
    { q: 'En série, la somme des tensions aux bornes des récepteurs est égale à la tension du générateur.', vrai: true, why: 'C\'est l\'additivité des tensions dans un circuit en série.' },
    { q: 'La lampe la plus proche de la borne + de la pile brille plus que les autres.', vrai: false, why: 'Le courant ne « s\'use » pas en chemin : des lampes identiques en série brillent toutes pareil.' },
    { q: 'Un circuit en série ne comporte aucun nœud.', vrai: true, why: 'Un nœud est un point où se rejoignent au moins trois fils : dans une boucle simple, il n\'y en a pas.' }
  ];
  function vraiFaux(rnd) {
    var v = rnd.choix(VF);
    return { famille: 'vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [v.why, 'Donc c\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'], indices: ['Une seule boucle : une seule coupure suffit à tout arrêter, et la tension se partage.'], duree: 30 };
  }

  MathsExos.register({
    id: 'pc-circuit-serie',
    competence: 'pc-circuit-serie',
    level: '5eme',
    titre: 'Le circuit en série',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 35 ? C.reconnaitre(rnd, 1) : r <= 65 ? panne(rnd, 1) : r <= 85 ? vraiFaux(rnd) : devisse(rnd);
      if (palier === 2) return r <= 15 ? C.reconnaitre(rnd, 2) : r <= 40 ? partage(rnd, 2) : r <= 60 ? panne(rnd, 2) : r <= 75 ? devisse(rnd) : r <= 90 ? additivite(rnd, 2) : vraiFaux(rnd);
      if (palier === 3) return r <= 20 ? partage(rnd, 3) : r <= 40 ? additivite(rnd, 3) : r <= 60 ? eclat(rnd, 3) : r <= 80 ? panne(rnd, 3) : r <= 92 ? delRes(rnd) : C.reconnaitre(rnd, 3);
      return r <= 20 ? eclat(rnd, 4) : r <= 40 ? additivite(rnd, 4) : r <= 55 ? combien(rnd) : r <= 75 ? delRes(rnd) : r <= 90 ? panne(rnd, 4) : partage(rnd, 4);
    }
  });
})();
