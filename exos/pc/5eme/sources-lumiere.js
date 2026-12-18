/*
 * Exercices « Les sources de lumière » (5ème, physique-chimie).
 *
 * Huit familles :
 *   - classer : source primaire ou objet diffusant ? (avec les pièges : la
 *     Lune, une planète, l'écran de cinéma, la lampe éteinte) ;
 *   - trier : cocher les sources primaires (ou les objets diffusants) ;
 *   - schéma : source, objet et œil dessinés avec leurs flèches — sont-elles
 *     dans le bon sens ? (l'œil qui « envoie », l'objet qui éclaire la source) ;
 *   - rayon : trois rayons numérotés — lequel est la lumière diffusée, lequel
 *     éclaire l'objet, lequel permet de voir la source ?
 *   - trajet : le chemin de la lumière, en mots ;
 *   - vrai ou faux, questions de cours, et le mot juste à écrire.
 *
 * Sur les schémas, chaque rayon est une <line class="rayon"> et sa flèche un
 * <polygon class="pointe"> dont le premier sommet est la pointe : le contrôle
 * relit le sens de la lumière sur la flèche dessinée.
 */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------- */
  /* Sources primaires et objets diffusants                                  */
  /* ---------------------------------------------------------------------- */
  // p : source primaire ; piege : à partir du palier 2 seulement
  var OBJETS = [
    { nom: 'le Soleil', p: true, why: 'Le Soleil est une étoile : il produit sa propre lumière.' },
    { nom: 'une étoile', p: true, why: 'Une étoile produit sa propre lumière, comme le Soleil.' },
    { nom: 'la flamme d\'une bougie', p: true, why: 'Une flamme produit sa propre lumière.' },
    { nom: 'une lampe allumée', p: true, why: 'Allumée, la lampe produit la lumière qu\'elle émet.' },
    { nom: 'un feu de bois', p: true, why: 'Les flammes du feu produisent leur propre lumière.' },
    { nom: 'un éclair', p: true, why: 'L\'éclair produit sa propre lumière pendant l\'orage.' },
    { nom: 'la lave d\'un volcan', p: true, why: 'La lave est si chaude qu\'elle produit sa propre lumière.' },
    { nom: 'un ver luisant', p: true, why: 'Le ver luisant produit lui-même sa lumière.' },
    { nom: 'un écran de téléphone allumé', p: true, why: 'Allumé, l\'écran du téléphone produit la lumière qu\'il émet.' },
    { nom: 'un mur blanc', p: false, why: 'Un mur ne produit pas de lumière : il renvoie celle qu\'il reçoit.' },
    { nom: 'une feuille de papier', p: false, why: 'Une feuille ne produit pas de lumière : elle renvoie celle qu\'elle reçoit.' },
    { nom: 'une table', p: false, why: 'Une table ne produit pas de lumière : elle renvoie celle qu\'elle reçoit.' },
    { nom: 'un arbre', p: false, why: 'Un arbre ne produit pas de lumière : il renvoie celle du Soleil.' },
    { nom: 'un chat', p: false, why: 'Un chat ne produit pas de lumière : on le voit parce qu\'il renvoie celle qu\'il reçoit.' },
    { nom: 'un nuage', p: false, why: 'Un nuage ne produit pas de lumière : il renvoie celle du Soleil.' },
    { nom: 'un livre', p: false, why: 'Un livre ne produit pas de lumière : il renvoie celle qu\'il reçoit.' },
    { nom: 'la Lune', p: false, piege: true, why: 'La Lune brille dans le ciel, mais elle ne produit pas de lumière : elle renvoie celle du Soleil.' },
    { nom: 'la planète Vénus', p: false, piege: true, why: 'Une planète brille comme une étoile, mais elle ne produit pas de lumière : elle renvoie celle du Soleil.' },
    { nom: 'un écran de cinéma', p: false, piege: true, why: 'L\'écran de cinéma est une toile blanche : il renvoie la lumière du projecteur.' },
    { nom: 'une lampe éteinte', p: false, piege: true, why: 'Éteinte, la lampe ne produit aucune lumière : on ne la voit que si autre chose l\'éclaire.' }
  ];
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function nature(o) { return o.p ? 'une source primaire' : 'un objet diffusant'; }
  function dispo(palier) { return OBJETS.filter(function (o) { return palier >= 2 || !o.piege; }); }
  var IND_CLASSER = 'Produit-il sa propre lumière, ou renvoie-t-il seulement celle qu\'il reçoit ?';

  function classer(rnd, palier) {
    var liste = dispo(palier), pieges = liste.filter(function (o) { return o.piege; });
    var o = pieges.length && rnd.booleen(0.4) ? rnd.choix(pieges) : rnd.choix(liste);
    var fam = 'classer-' + (o.piege ? 'piege' : o.p ? 'primaire' : 'diffusant'), fin = 'C\'est donc <b>' + nature(o) + '</b>.';
    if (rnd.booleen(0.55)) {
      return { famille: fam, enonce: '<p>' + cap(o.nom) + ', c\'est…</p>', type: 'qcm', choix: ['une source primaire', 'un objet diffusant'], correct: o.p ? 0 : 1,
               etapes: [o.why, fin], indices: [IND_CLASSER], duree: 20 };
    }
    var dit = rnd.booleen(0.5);                              // l'affirmation : « est une source primaire » ou « est un objet diffusant »
    return { famille: fam, enonce: '<p>Vrai ou faux : ' + o.nom + ' est ' + (dit ? 'une source primaire' : 'un objet diffusant') + '.</p>', type: 'vraifaux', correct: dit === o.p ? 0 : 1,
             etapes: [o.why, fin + ' L\'affirmation est <b>' + (dit === o.p ? 'vraie' : 'fausse') + '</b>.'], indices: [IND_CLASSER], duree: 20 };
  }

  function trier(rnd, palier) {
    var n = palier >= 3 ? 5 : 4, liste, k, essais = 0;
    do { liste = rnd.melange(dispo(palier)).slice(0, n); k = liste.filter(function (o) { return o.p; }).length; } while ((k < 1 || k > n - 1) && ++essais < 50);
    var veutP = palier >= 3 ? rnd.booleen(0.6) : true;
    var corrects = []; liste.forEach(function (o, i) { if (o.p === veutP) corrects.push(i); });
    function noms(oui) { return liste.filter(function (o) { return o.p === oui; }).map(function (o) { return o.nom; }).join(', '); }
    return { famille: 'trier-' + (veutP ? 'primaires' : 'diffusants'), enonce: '<p>Coche ' + (veutP ? 'toutes les <b>sources primaires</b>' : 'tous les <b>objets diffusants</b>') + '.</p>', type: 'qcm-multi',
             choix: liste.map(function (o) { return cap(o.nom); }), corrects: corrects,
             etapes: ['Sources primaires (elles produisent leur lumière) : ' + noms(true) + '.',
                      'Objets diffusants (ils renvoient la lumière reçue) : ' + noms(false) + '. Il fallait donc cocher <b>' + corrects.length + '</b> case' + (corrects.length > 1 ? 's' : '') + '.'],
             indices: [IND_CLASSER, 'Attention à ce qui brille sans rien produire : la Lune, les planètes, un écran de cinéma.'], duree: 45 };
  }

  /* ---------------------------------------------------------------------- */
  /* Le schéma : une source, un objet, un œil, des rayons fléchés             */
  /* ---------------------------------------------------------------------- */
  var SCENES = [
    { s: { nom: 'Soleil', le: 'le Soleil', du: 'du Soleil', au: 'au Soleil' }, o: { nom: 'Lune', le: 'la Lune', du: 'de la Lune', au: 'à la Lune', rond: true } },
    { s: { nom: 'lampe', le: 'la lampe', du: 'de la lampe', au: 'à la lampe' }, o: { nom: 'livre', le: 'le livre', du: 'du livre', au: 'au livre' } },
    { s: { nom: 'bougie', le: 'la bougie', du: 'de la bougie', au: 'à la bougie' }, o: { nom: 'mur', le: 'le mur', du: 'du mur', au: 'au mur' } },
    { s: { nom: 'Soleil', le: 'le Soleil', du: 'du Soleil', au: 'au Soleil' }, o: { nom: 'arbre', le: 'l\'arbre', du: 'de l\'arbre', au: 'à l\'arbre' } },
    { s: { nom: 'projecteur', le: 'le projecteur', du: 'du projecteur', au: 'au projecteur' }, o: { nom: 'écran', le: 'l\'écran', du: 'de l\'écran', au: 'à l\'écran' } }
  ];
  var P = { S: [52, 52], O: [268, 52], E: [160, 138] }, ROUILLE = '#c2410c';
  function f1(v) { return +v.toFixed(1); }
  // rayons : [['S', 'O'], ['O', 'E']…] ; numeros : faut-il les numéroter (dans l'ordre donné) ?
  function schema(sc, rayons, numeros) {
    var s = ['<svg class="exo-figure lumiere" viewBox="0 0 320 172" width="320" height="172" xmlns="http://www.w3.org/2000/svg">'];
    rayons.forEach(function (r, i) {
      var a = P[r[0]], b = P[r[1]], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy), ux = dx / l, uy = dy / l;
      var p = [a[0] + ux * 25, a[1] + uy * 25], q = [b[0] - ux * 25, b[1] - uy * 25], m = [(a[0] + b[0]) / 2 + ux * 7, (a[1] + b[1]) / 2 + uy * 7];
      s.push('<line class="rayon" x1="' + f1(p[0]) + '" y1="' + f1(p[1]) + '" x2="' + f1(q[0]) + '" y2="' + f1(q[1]) + '" stroke="' + ROUILLE + '" stroke-width="2.2" stroke-linecap="round"/>');
      s.push('<polygon class="pointe" points="' + f1(m[0]) + ',' + f1(m[1]) + ' ' + f1(m[0] - 14 * ux - 5.5 * uy) + ',' + f1(m[1] - 14 * uy + 5.5 * ux) + ' ' + f1(m[0] - 14 * ux + 5.5 * uy) + ',' + f1(m[1] - 14 * uy - 5.5 * ux) + '" fill="' + ROUILLE + '"/>');
      if (numeros) {
        // le numéro, à côté du milieu du rayon, du côté extérieur du triangle
        var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, nx = -uy, ny = ux, sens = (mx + nx * 10 - 160) * (mx + nx * 10 - 160) + (my + ny * 10 - 86) * (my + ny * 10 - 86) > (mx - 160) * (mx - 160) + (my - 86) * (my - 86) ? 1 : -1;
        s.push('<text class="numero" x="' + f1(mx + nx * 15 * sens - ux * 14) + '" y="' + f1(my + ny * 15 * sens - uy * 14 + 4) + '" font-size="13" font-weight="700" text-anchor="middle" fill="#1e293b">' + (i + 1) + '</text>');
      }
    });
    for (var k = 0; k < 8; k++) {
      var an = k * Math.PI / 4;
      s.push('<line class="eclat" x1="' + f1(P.S[0] + 18 * Math.cos(an)) + '" y1="' + f1(P.S[1] + 18 * Math.sin(an)) + '" x2="' + f1(P.S[0] + 23 * Math.cos(an)) + '" y2="' + f1(P.S[1] + 23 * Math.sin(an)) + '" stroke="#d97706" stroke-width="1.6" stroke-linecap="round"/>');
    }
    s.push('<circle class="source" cx="' + P.S[0] + '" cy="' + P.S[1] + '" r="14" fill="#fde047" stroke="#d97706" stroke-width="1.8"/>');
    s.push('<rect class="objet" x="' + (P.O[0] - 15) + '" y="' + (P.O[1] - 15) + '" width="30" height="30" rx="' + (sc.o.rond ? 15 : 4) + '" fill="#bae6fd" stroke="#2563eb" stroke-width="1.8"/>');
    s.push('<ellipse class="oeil" cx="' + P.E[0] + '" cy="' + P.E[1] + '" rx="17" ry="9.5" fill="#fff" stroke="#1e293b" stroke-width="1.8"/><circle cx="' + P.E[0] + '" cy="' + P.E[1] + '" r="5" fill="#1e293b"/>');
    s.push('<text class="nom-source" x="' + P.S[0] + '" y="16" font-size="11.5" text-anchor="middle" fill="#334155">' + sc.s.nom + '</text>');
    s.push('<text class="nom-objet" x="' + P.O[0] + '" y="16" font-size="11.5" text-anchor="middle" fill="#334155">' + sc.o.nom + '</text>');
    s.push('<text x="' + P.E[0] + '" y="164" font-size="11.5" text-anchor="middle" fill="#334155">œil</text>');
    s.push('</svg>');
    return s.join('');
  }

  var VARIANTES = {
    juste: [['S', 'O'], ['O', 'E']],
    'oeil-emet': [['S', 'O'], ['E', 'O']],
    inverse: [['O', 'S'], ['O', 'E']],
    'tout-inverse': [['O', 'S'], ['E', 'O']]
  };
  function sens(rnd, palier) {
    var sc = rnd.choix(SCENES), v = rnd.choix(palier <= 2 ? ['juste', 'juste', 'oeil-emet', 'tout-inverse'] : ['juste', 'juste', 'oeil-emet', 'inverse', 'tout-inverse']);
    var rayons = rnd.booleen(0.5) ? VARIANTES[v] : VARIANTES[v].slice().reverse();
    var quoi = v === 'juste' ? 'Les deux flèches suivent ce trajet : c\'est <b>vrai</b>.'
             : v === 'oeil-emet' ? 'Ici, une flèche part de l\'œil : or l\'œil n\'envoie pas de lumière, il la reçoit. C\'est <b>faux</b>.'
             : v === 'inverse' ? 'Ici, une flèche va ' + sc.o.du + ' vers ' + sc.s.le + ' : or c\'est la source qui éclaire l\'objet. C\'est <b>faux</b>.'
             : 'Ici, les deux flèches sont à l\'envers : la lumière ne part pas de l\'œil. C\'est <b>faux</b>.';
    return { famille: 'sens-' + v, enonce: schema(sc, rayons, false) + '<p>' + cap(sc.s.le) + ' éclaire ' + sc.o.le + ', et l\'œil voit ' + sc.o.le + '. Vrai ou faux : les flèches de ce schéma sont dans le bon sens.</p>',
             type: 'vraifaux', correct: v === 'juste' ? 0 : 1,
             etapes: ['La lumière part de la source primaire (' + sc.s.le + '), atteint l\'objet diffusant (' + sc.o.le + '), puis va de l\'objet vers l\'œil.', quoi],
             indices: ['La flèche d\'un rayon indique le sens où va la lumière. D\'où part-elle ? Où arrive-t-elle ?'], duree: 35 };
  }

  var QUESTIONS_RAYON = {
    diffuse: { r: 'O>E', q: function (sc) { return 'Quel rayon représente la lumière <b>diffusée</b> par ' + sc.o.le + ' ?'; },
               why: function (sc) { return 'La lumière diffusée part de l\'objet diffusant (' + sc.o.le + ') : c\'est le rayon qui va ' + sc.o.du + ' à l\'œil.'; } },
    eclaire: { r: 'S>O', q: function (sc) { return 'Quel rayon <b>éclaire</b> ' + sc.o.le + ' ?'; },
               why: function (sc) { return 'La lumière qui éclaire ' + sc.o.le + ' vient de la source primaire : c\'est le rayon qui va ' + sc.s.du + ' ' + sc.o.au + '.'; } },
    direct: { r: 'S>E', q: function (sc) { return 'Quel rayon permet à l\'œil de <b>voir ' + sc.s.le + '</b> ?'; },
              why: function (sc) { return 'On voit ' + sc.s.le + ' quand sa lumière entre dans l\'œil : c\'est le rayon qui va ' + sc.s.du + ' à l\'œil, sans passer par ' + sc.o.le + '.'; } }
  };
  function rayon(rnd) {
    var sc = rnd.choix(SCENES), rayons = rnd.melange([['S', 'E'], ['S', 'O'], ['O', 'E']]), quoi = rnd.choix(['diffuse', 'diffuse', 'eclaire', 'direct']), Q = QUESTIONS_RAYON[quoi];
    var bon = rayons.map(function (r) { return r.join('>'); }).indexOf(Q.r), choix = ['le rayon 1', 'le rayon 2', 'le rayon 3'];
    return { famille: 'rayon-' + quoi, enonce: schema(sc, rayons, true) + '<p>' + Q.q(sc) + '</p>', type: 'qcm', choix: choix, correct: bon,
             etapes: [Q.why(sc), 'C\'est <b>' + choix[bon] + '</b>.'], indices: ['Regarde d\'où part chaque flèche, et où elle arrive.'], duree: 35 };
  }

  function trajet(rnd) {
    var sc = rnd.choix(SCENES), s = sc.s, o = sc.o;
    var bon = cap(s.du) + ' ' + o.au + ', puis ' + o.du + ' à l\'œil';
    var choix = rnd.melange([bon, 'De l\'œil ' + o.au + ', puis ' + o.du + ' ' + s.au, cap(o.du) + ' ' + s.au + ', puis ' + s.du + ' à l\'œil', 'De l\'œil ' + s.au + ', puis ' + s.du + ' ' + o.au]);
    return { famille: 'trajet', enonce: '<p>' + cap(s.le) + ' éclaire ' + o.le + '. Quel chemin suit la lumière qui te permet de <b>voir ' + o.le + '</b> ?</p>', type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['La lumière part toujours de la source primaire (' + s.le + ') et finit dans l\'œil : l\'œil ne fait que la recevoir.',
                      'Entre les deux, elle est diffusée par ' + o.le + ' : <b>' + bon.charAt(0).toLowerCase() + bon.slice(1) + '</b>.'],
             indices: ['La lumière ne part jamais de l\'œil.', 'Elle part de la source primaire.'], duree: 40 };
  }

  /* ---------------------------------------------------------------------- */
  /* Le cours                                                                */
  /* ---------------------------------------------------------------------- */
  var VF = [
    { q: 'Une source primaire produit la lumière qu\'elle émet.', vrai: true, why: 'C\'est la définition : le Soleil, une flamme, une lampe allumée produisent leur propre lumière.' },
    { q: 'La Lune est une source primaire de lumière.', vrai: false, why: 'La Lune ne produit pas de lumière : elle diffuse celle du Soleil. C\'est un objet diffusant.' },
    { q: 'Un objet diffusant renvoie dans toutes les directions une partie de la lumière qu\'il reçoit.', vrai: true, why: 'C\'est la définition : c\'est pourquoi on peut le voir de partout quand il est éclairé.' },
    { q: 'Dans une pièce totalement noire, on peut voir un mur blanc.', vrai: false, why: 'Sans source primaire, le mur ne reçoit aucune lumière : il n\'a rien à renvoyer vers l\'œil.' },
    { q: 'Pour voir un objet, il faut que de la lumière venue de cet objet entre dans l\'œil.', vrai: true, why: 'C\'est la condition pour voir : de la lumière doit aller de l\'objet jusqu\'à l\'œil.' },
    { q: 'L\'œil envoie de la lumière vers les objets pour les voir.', vrai: false, why: 'L\'œil ne produit pas de lumière : il reçoit celle qui vient des objets.' },
    { q: 'Une lampe éteinte est une source primaire.', vrai: false, why: 'Éteinte, la lampe ne produit aucune lumière. Elle n\'est une source primaire que lorsqu\'elle est allumée.' },
    { q: 'Les planètes brillent dans le ciel parce qu\'elles diffusent la lumière du Soleil.', vrai: true, why: 'Comme la Lune, les planètes sont des objets diffusants éclairés par le Soleil.' },
    { q: 'Un objet diffusant produit sa propre lumière.', vrai: false, why: 'Il ne produit rien : il renvoie seulement une partie de la lumière qu\'il reçoit.' },
    { q: 'Les étoiles sont des sources primaires.', vrai: true, why: 'Les étoiles, comme le Soleil, produisent leur propre lumière.' },
    { q: 'Sur un schéma, la flèche du rayon va de l\'objet vers l\'œil qui le regarde.', vrai: true, why: 'La flèche indique le sens de la lumière : elle va de l\'objet à l\'œil, jamais l\'inverse.' },
    { q: 'Si on éteint toutes les sources primaires, les objets diffusants restent visibles.', vrai: false, why: 'Sans source primaire, les objets diffusants ne reçoivent plus de lumière : on ne les voit plus.' }
  ];
  function vraiFaux(rnd) {
    var v = rnd.choix(VF);
    return { famille: 'vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [v.why, 'Donc c\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'], indices: ['Source primaire : elle produit sa lumière. Objet diffusant : il renvoie celle qu\'il reçoit.'], duree: 30 };
  }

  var SAVOIR = [
    { q: 'Pourquoi voit-on la Lune la nuit ?', rep: 'parce qu\'elle diffuse la lumière du Soleil', autres: ['parce qu\'elle produit sa propre lumière', 'parce que nos yeux l\'éclairent', 'parce qu\'elle est très chaude'],
      why: 'La Lune est un objet diffusant : éclairée par le Soleil, elle renvoie une partie de cette lumière vers la Terre.' },
    { q: 'Dans une pièce éclairée, tu vois ton cahier. D\'où vient la lumière qui entre dans ton œil ?', rep: 'du cahier, qui diffuse la lumière de la lampe',
      autres: ['de ton œil, qui éclaire le cahier', 'du cahier, qui produit sa propre lumière', 'de nulle part : on voit sans lumière'],
      why: 'La lampe éclaire le cahier ; le cahier renvoie une partie de cette lumière dans toutes les directions, dont celle de ton œil.' },
    { q: 'On éteint la seule lampe d\'une pièce sans fenêtre. Que voit-on ?', rep: 'rien : plus aucun objet ne reçoit de lumière', autres: ['seulement les objets blancs', 'seulement les objets proches', 'tout, mais en gris'],
      why: 'Les objets diffusants n\'ont plus aucune lumière à renvoyer : rien n\'entre dans l\'œil.' },
    { q: 'Que fait un objet diffusant de la lumière qu\'il reçoit ?', rep: 'il en renvoie une partie dans toutes les directions', autres: ['il la garde entièrement', 'il la transforme en électricité', 'il la renvoie uniquement vers la source'],
      why: 'Diffuser, c\'est renvoyer la lumière reçue dans toutes les directions.' },
    { q: 'Comment représente-t-on un rayon de lumière sur un schéma ?', rep: 'par un trait droit avec une flèche', autres: ['par une ligne courbe', 'par un cercle', 'par une ligne en zigzag'],
      why: 'Un rayon se dessine par un trait droit ; la flèche indique le sens où va la lumière.' },
    { q: 'Tu regardes un arbre. Dans quel sens dessine-t-on la flèche du rayon entre l\'arbre et ton œil ?', rep: 'de l\'arbre vers l\'œil', autres: ['de l\'œil vers l\'arbre', 'dans les deux sens', 'peu importe le sens'],
      why: 'La lumière va de l\'objet à l\'œil : l\'œil reçoit la lumière, il n\'en envoie pas.' }
  ];
  function savoir(rnd) {
    var s = rnd.choix(SAVOIR), choix = rnd.melange([s.rep].concat(s.autres));
    return { famille: 'savoir', enonce: '<p>' + s.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(s.rep),
             etapes: [s.why, 'Réponse : <b>' + s.rep + '</b>.'], indices: ['Pense au trajet : source primaire → objet diffusant → œil.'], duree: 35 };
  }

  var MOTS = [
    { q: 'Comment appelle-t-on un objet qui <b>produit</b> la lumière qu\'il émet ?', rep: ['source primaire', 'une source primaire', 'source primaire de lumière', 'une source primaire de lumière', 'sources primaires'],
      why: 'Un objet qui produit sa propre lumière est une source primaire : le Soleil, une flamme, une lampe allumée.' },
    { q: 'Comment appelle-t-on un objet qui ne produit pas de lumière mais <b>renvoie</b> celle qu\'il reçoit ?', rep: ['objet diffusant', 'un objet diffusant', 'objets diffusants', 'source secondaire', 'une source secondaire'],
      why: 'Un objet qui renvoie la lumière reçue dans toutes les directions est un objet diffusant : la Lune, un mur, une table.' },
    { q: 'Que doit-il entrer dans l\'œil pour qu\'on voie un objet ?', rep: ['de la lumière', 'lumière', 'la lumière', 'un rayon de lumière', 'des rayons de lumière', 'de la lumiere', 'lumiere'],
      why: 'On voit un objet quand de la lumière venue de lui entre dans l\'œil.' }
  ];
  function mot(rnd) {
    var m = rnd.choix(MOTS);
    return { famille: 'mot', enonce: '<p>' + m.q + '</p>', type: 'texte', reponse: m.rep, etapes: [m.why, 'Réponse : <b>' + m.rep[0] + '</b>.'], indices: ['Deux mots suffisent.'], duree: 30 };
  }

  MathsExos.register({
    id: 'pc-sources-lumiere',
    competence: 'pc-sources-lumiere',
    level: '5eme',
    titre: 'Les sources de lumière',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 55 ? classer(rnd, 1) : r <= 75 ? sens(rnd, 1) : r <= 90 ? trier(rnd, 1) : vraiFaux(rnd);
      if (palier === 2) return r <= 25 ? classer(rnd, 2) : r <= 45 ? trier(rnd, 2) : r <= 65 ? sens(rnd, 2) : r <= 80 ? rayon(rnd) : r <= 90 ? trajet(rnd) : vraiFaux(rnd);
      if (palier === 3) return r <= 15 ? classer(rnd, 3) : r <= 30 ? trier(rnd, 3) : r <= 45 ? sens(rnd, 3) : r <= 60 ? rayon(rnd) : r <= 72 ? trajet(rnd) : r <= 85 ? vraiFaux(rnd) : r <= 93 ? savoir(rnd) : mot(rnd);
      return r <= 15 ? trier(rnd, 4) : r <= 30 ? rayon(rnd) : r <= 42 ? sens(rnd, 4) : r <= 55 ? trajet(rnd) : r <= 70 ? vraiFaux(rnd) : r <= 85 ? savoir(rnd) : r <= 95 ? mot(rnd) : classer(rnd, 4);
    }
  });
})();
