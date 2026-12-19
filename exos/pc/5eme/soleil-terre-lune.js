/*
 * Exercices « Le système Soleil – Terre – Lune » (5ème, physique-chimie).
 *
 * Les familles :
 *   - nature : étoile, planète ou satellite ? ; tourne : autour de quoi ? ;
 *   - duree : une année, un tour de Lune, un jour ;
 *   - compare : le plus gros, le plus petit, le plus proche ;
 *   - echelle : les nombres de la leçon (4, 30, 109, 107, 400) ;
 *   - lettre : un schéma vu de dessus, trois astres repérés par A, B, C —
 *     lequel est le Soleil, la Terre, la Lune ? ;
 *   - jour : un point P au bord de la Terre — y fait-il jour ou nuit ? ;
 *   - maquette : les tailles et les distances ramenées à une bille ;
 *   - tours : compter les tours de la Terre et de la Lune ;
 *   - lumiere : 300 000 km par seconde ;
 *   - vrai ou faux, questions de cours, et le mot juste à écrire.
 *
 * Sur les schémas, chaque astre est un <circle class="astre">, les orbites
 * des <circle class="orbite"> : le contrôle retrouve qui est qui par la
 * géométrie (le Soleil est au centre de la grande orbite, la Terre dessus,
 * la Lune sur la petite).
 */
(function () {
  'use strict';
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function espace(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function f1(v) { return +v.toFixed(1); }

  var ASTRES = {
    soleil: { le: 'le Soleil', nature: 'une étoile', why: 'Le Soleil est une étoile : une énorme boule de gaz très chaude, qui produit sa propre lumière.' },
    terre: { le: 'la Terre', nature: 'une planète', autour: 'autour du Soleil', why: 'La Terre est une planète : elle tourne autour d\'une étoile, le Soleil.' },
    lune: { le: 'la Lune', nature: 'un satellite', autour: 'autour de la Terre', why: 'La Lune est le satellite naturel de la Terre : elle tourne autour d\'une planète.' }
  };
  var CLES = ['soleil', 'terre', 'lune'];

  function nature(rnd) {
    var k = rnd.choix(CLES), a = ASTRES[k], choix = rnd.melange(['une étoile', 'une planète', 'un satellite']);
    return { famille: 'nature-' + k, enonce: '<p>' + cap(a.le) + ', c\'est…</p>', type: 'qcm', choix: choix, correct: choix.indexOf(a.nature),
             etapes: [a.why, 'Réponse : <b>' + a.nature + '</b>.'], indices: ['Une étoile produit sa lumière. Une planète tourne autour d\'une étoile. Un satellite tourne autour d\'une planète.'], duree: 20 };
  }
  function tourne(rnd) {
    var k = rnd.choix(['terre', 'lune']), a = ASTRES[k], choix = rnd.melange(['autour du Soleil', 'autour de la Terre', 'autour de la Lune']);
    return { famille: 'tourne-' + k, enonce: '<p>' + cap(a.le) + ' tourne…</p>', type: 'qcm', choix: choix, correct: choix.indexOf(a.autour),
             etapes: [a.why, 'Réponse : <b>' + a.autour + '</b>.'], indices: ['La planète tourne autour de l\'étoile ; le satellite, autour de la planète.'], duree: 20 };
  }

  var DUREES = [
    { cle: 'annee', q: 'Combien de temps la Terre met-elle pour faire un tour du Soleil ?', rep: '365 jours ¼', why: 'La Terre fait le tour du Soleil en 365 jours ¼ : c\'est une année.' },
    { cle: 'lune', q: 'Combien de temps la Lune met-elle pour faire un tour de la Terre ?', rep: '27 jours ⅓', why: 'La Lune fait le tour de la Terre en 27 jours ⅓, un peu moins d\'un mois.' },
    { cle: 'jour', q: 'Combien de temps la Terre met-elle pour faire un tour sur elle-même ?', rep: '24 heures', why: 'La Terre tourne sur elle-même en 24 heures : c\'est un jour.' }
  ];
  function duree(rnd) {
    var d = rnd.choix(DUREES), choix = rnd.melange(['365 jours ¼', '27 jours ⅓', '24 heures', '7 jours']);
    return { famille: 'duree-' + d.cle, enonce: '<p>' + d.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(d.rep),
             etapes: [d.why, 'Réponse : <b>' + d.rep + '</b>.'], indices: ['Un jour, un « mois » de Lune, une année : trois durées à ne pas mélanger.'], duree: 25 };
  }

  var COMPARE = [
    { cle: 'gros', q: 'Lequel de ces trois astres est le plus <b>gros</b> ?', rep: 'le Soleil', why: 'Le Soleil est 109 fois plus large que la Terre, elle-même presque 4 fois plus large que la Lune.' },
    { cle: 'petit', q: 'Lequel de ces trois astres est le plus <b>petit</b> ?', rep: 'la Lune', why: 'La Lune (3 500 km de diamètre) est presque 4 fois moins large que la Terre, et 400 fois moins que le Soleil.' },
    { cle: 'proche', q: 'Vu de la Terre, lequel est le plus <b>proche</b> : le Soleil ou la Lune ?', rep: 'la Lune', deux: true, why: 'La Lune est à 384 000 km de la Terre ; le Soleil, à 150 millions de km, près de 400 fois plus loin.' },
    { cle: 'loin', q: 'Vu de la Terre, lequel est le plus <b>éloigné</b> : le Soleil ou la Lune ?', rep: 'le Soleil', deux: true, why: 'Le Soleil est à 150 millions de km de la Terre ; la Lune, à 384 000 km seulement.' },
    { cle: 'ordre', q: 'Range ces astres du plus petit au plus gros.', rep: 'Lune, Terre, Soleil', ordre: true, why: 'Diamètres : Lune 3 500 km, Terre 12 700 km, Soleil 1 400 000 km.' }
  ];
  function compare(rnd, palier) {
    var c = rnd.choix(palier >= 2 ? COMPARE : COMPARE.slice(0, 4));
    var choix = rnd.melange(c.ordre ? ['Lune, Terre, Soleil', 'Terre, Lune, Soleil', 'Soleil, Terre, Lune', 'Lune, Soleil, Terre'] : c.deux ? ['le Soleil', 'la Lune'] : ['le Soleil', 'la Terre', 'la Lune']);
    return { famille: 'compare-' + c.cle, enonce: '<p>' + c.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(c.rep),
             etapes: [c.why, 'Réponse : <b>' + c.rep + '</b>.'], indices: ['Le Soleil nous paraît petit dans le ciel parce qu\'il est très loin.'], duree: 25 };
  }

  var ECHELLE = [
    { n: 4, q: 'La Terre est plus large que la Lune. Combien de fois, à peu près ?', why: 'Terre : 12 700 km de diamètre ; Lune : 3 500 km. La Terre est presque 4 fois plus large.' },
    { n: 30, q: 'Combien de Terres pourrait-on aligner entre la Terre et la Lune ?', why: 'La distance Terre–Lune (384 000 km) vaut 30 fois le diamètre de la Terre (12 700 km).' },
    { n: 109, q: 'Combien de fois le Soleil est-il plus large que la Terre ?', why: 'Soleil : 1 400 000 km de diamètre ; Terre : 12 700 km. Le Soleil est 109 fois plus large.' },
    { n: 107, q: 'Combien de Soleils pourrait-on aligner entre le Soleil et la Terre ?', why: 'La distance Terre–Soleil (150 millions de km) vaut 107 fois le diamètre du Soleil (1 400 000 km).' },
    { n: 400, q: 'Le Soleil est plus loin de la Terre que la Lune. Combien de fois, à peu près ?', why: 'Terre–Soleil : 150 millions de km ; Terre–Lune : 384 000 km. C\'est près de 400 fois plus.' }
  ];
  function echelle(rnd) {
    var e = rnd.choix(ECHELLE), autres = rnd.melange([4, 13, 30, 400, 1000].concat(e.n === 107 || e.n === 109 ? [] : [109]).filter(function (v) { return v !== e.n; })).slice(0, 3);
    var choix = [e.n].concat(autres).sort(function (a, b) { return a - b; }).map(String);
    return { famille: 'echelle-' + e.n, enonce: '<p>' + e.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(String(e.n)),
             etapes: [e.why, 'Réponse : <b>' + e.n + '</b>.'], indices: ['Rappelle-toi les reculs de la leçon : les tailles d\'abord, puis les distances.'], duree: 30 };
  }

  /* ---------------------------------------------------------------------- */
  /* Le schéma vu de dessus                                                  */
  /* ---------------------------------------------------------------------- */
  var S = [170, 122], RT = 72, RL = 26;
  // o : { aT, aL : angles de la Terre et de la Lune ; lettres : { soleil, terre, lune } ou rien ; p : angle du point P sur la Terre, ou rien }
  function schema(o) {
    var T = [S[0] + RT * Math.cos(o.aT), S[1] - RT * Math.sin(o.aT)], L = [T[0] + RL * Math.cos(o.aL), T[1] - RL * Math.sin(o.aL)], rT = o.lettres ? 10 : 13;
    var s = ['<svg class="exo-figure astres" viewBox="0 0 340 244" width="340" height="244" xmlns="http://www.w3.org/2000/svg">'];
    s.push('<circle class="orbite" cx="' + S[0] + '" cy="' + S[1] + '" r="' + RT + '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>');
    s.push('<circle class="orbite" cx="' + f1(T[0]) + '" cy="' + f1(T[1]) + '" r="' + RL + '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>');
    s.push('<circle class="astre" cx="' + S[0] + '" cy="' + S[1] + '" r="16" fill="#fde047" stroke="#d97706" stroke-width="1.8"/>');
    s.push('<circle class="astre" cx="' + f1(T[0]) + '" cy="' + f1(T[1]) + '" r="' + rT + '" fill="#bae6fd" stroke="#2563eb" stroke-width="1.8"/>');
    s.push('<circle class="astre" cx="' + f1(L[0]) + '" cy="' + f1(L[1]) + '" r="5" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>');
    function lettre(p, c) { s.push('<text class="lettre" x="' + f1(p[0]) + '" y="' + f1(p[1] + 4.2) + '" font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b">' + c + '</text>'); }
    if (o.lettres) {
      lettre(S, o.lettres.soleil); lettre(T, o.lettres.terre);
      lettre([L[0] + 13 * Math.cos(o.aL), L[1] - 13 * Math.sin(o.aL)], o.lettres.lune);       // à l'extérieur de la petite orbite
    }
    if (o.p !== undefined) {
      var P = [T[0] + rT * Math.cos(o.p), T[1] - rT * Math.sin(o.p)];
      s.push('<circle class="point" cx="' + f1(P[0]) + '" cy="' + f1(P[1]) + '" r="3" fill="#dc2626"/>');
      s.push('<text class="nom-point" x="' + f1(P[0] + 10 * Math.cos(o.p)) + '" y="' + f1(P[1] - 10 * Math.sin(o.p) + 4) + '" font-size="12" font-weight="700" text-anchor="middle" fill="#dc2626">P</text>');
      s.push('<text x="' + S[0] + '" y="' + (S[1] + 4) + '" font-size="9.5" text-anchor="middle" fill="#92400e">Soleil</text>');
      s.push('<text x="' + f1(T[0]) + '" y="' + f1(T[1] + 3.5) + '" font-size="9" text-anchor="middle" fill="#1e3a8a">Terre</text>');
    }
    s.push('</svg>');
    return s.join('');
  }
  function angles(rnd) {
    return { aT: rnd.entier(0, 23) * Math.PI / 12, aL: rnd.entier(0, 11) * Math.PI / 6 + Math.PI / 12 };
  }
  var QUI = { soleil: 'Le Soleil est au centre : la Terre tourne autour de lui, sur la grande orbite.',
              terre: 'La Terre est sur la grande orbite, autour du Soleil ; la Lune tourne autour d\'elle.',
              lune: 'La Lune est le plus petit des trois : elle est sur la petite orbite, autour de la Terre.' };
  function lettre(rnd) {
    var a = angles(rnd), l = rnd.melange(['A', 'B', 'C']), k = rnd.choix(CLES);
    a.lettres = { soleil: l[0], terre: l[1], lune: l[2] };
    return { famille: 'lettre-' + k, enonce: schema(a) + '<p>Ce schéma (sans échelle) montre le Soleil, la Terre et la Lune, vus de dessus. Quelle lettre désigne <b>' + ASTRES[k].le + '</b> ?</p>',
             type: 'qcm', choix: ['A', 'B', 'C'], correct: ['A', 'B', 'C'].indexOf(a.lettres[k]),
             etapes: [QUI[k], 'C\'est la lettre <b>' + a.lettres[k] + '</b>.'], indices: ['Qui tourne autour de qui ? Repère les deux orbites en pointillés.'], duree: 30 };
  }
  function jour(rnd) {
    var a = angles(rnd), eclaire = rnd.booleen(0.5);
    // la direction du Soleil vu de la Terre est aT + π ; P est à moins de 60° de cette direction (jour) ou de la direction opposée (nuit)
    a.p = a.aT + (eclaire ? Math.PI : 0) + rnd.entier(-4, 4) * Math.PI / 12;
    // la Lune ne doit pas cacher le point P
    while (Math.cos(a.aL - a.p) > 0.6) a.aL += Math.PI / 2;
    return { famille: 'jour-' + (eclaire ? 'jour' : 'nuit'), enonce: schema(a) + '<p>Schéma sans échelle, vu de dessus. Au point <b>P</b> de la Terre, fait-il jour ou nuit ?</p>',
             type: 'qcm', choix: ['il fait jour', 'il fait nuit'], correct: eclaire ? 0 : 1,
             etapes: ['Le Soleil éclaire la moitié de la Terre qui est tournée vers lui : là, il fait jour. Sur l\'autre moitié, il fait nuit.',
                      'Le point P est du côté ' + (eclaire ? 'tourné vers le Soleil : <b>il fait jour</b>.' : 'opposé au Soleil : <b>il fait nuit</b>.')],
             indices: ['La lumière du Soleil va en ligne droite : peut-elle atteindre le point P sans traverser la Terre ?'], duree: 35 };
  }

  /* ---------------------------------------------------------------------- */
  /* Compter                                                                 */
  /* ---------------------------------------------------------------------- */
  function maquette(rnd) {
    var v = rnd.choix(['soleil', 'lune', 'distance']), d, rep, q, why;
    if (v === 'soleil') {
      d = rnd.entier(2, 6); rep = 109 * d;
      q = 'Sur une maquette, la Terre est une bille de ' + d + ' cm de diamètre. Le Soleil est 109 fois plus large que la Terre. Quel doit être le diamètre du Soleil de la maquette, en cm ?';
      why = 'Le Soleil est 109 fois plus large : 109 × ' + d + ' = ' + rep + '.';
    } else if (v === 'lune') {
      d = rnd.entier(2, 9); rep = 30 * d;
      q = 'Sur une maquette, la Terre est une bille de ' + d + ' cm de diamètre. La distance Terre–Lune vaut 30 fois le diamètre de la Terre. À quelle distance de la Terre faut-il placer la Lune, en cm ?';
      why = 'La distance vaut 30 diamètres de la Terre : 30 × ' + d + ' = ' + rep + '.';
    } else {
      d = rnd.choix([10, 20, 30, 40, 50]); rep = 107 * d;
      q = 'Sur une maquette, le Soleil est un ballon de ' + d + ' cm de diamètre. La distance Terre–Soleil vaut 107 fois le diamètre du Soleil. À quelle distance du Soleil faut-il placer la Terre, en cm ?';
      why = 'La distance vaut 107 diamètres du Soleil : 107 × ' + d + ' = ' + espace(rep) + '.';
    }
    return { famille: 'maquette-' + v, enonce: '<p>' + q + '</p>', type: 'nombre', reponse: rep, unite: 'cm',
             etapes: [why, 'Réponse : <b>' + espace(rep) + ' cm</b>' + (rep >= 100 ? ', soit ' + String(rep / 100).replace('.', ',') + ' m.' : '.')],
             indices: ['Sur une maquette, tout est réduit de la même façon : « 109 fois plus large » reste vrai.', 'Une multiplication suffit.'], duree: 60 };
  }
  var PRENOMS = ['Léa', 'Inès', 'Jade', 'Lina', 'Zoé', 'Nour'];
  function tours(rnd) {
    var v = rnd.choix(['terre', 'lune', 'jours']), n, rep, q, why;
    if (v === 'terre') {
      n = rnd.entier(10, 15); rep = n;
      q = rnd.choix(PRENOMS) + ' a ' + n + ' ans aujourd\'hui. Combien de tours du Soleil la Terre a-t-elle faits depuis sa naissance ?';
      why = 'La Terre fait un tour du Soleil par an : en ' + n + ' ans, elle en fait ' + n + '.';
    } else if (v === 'lune') {
      n = rnd.entier(2, 6); rep = 13 * n;
      q = 'La Lune fait environ 13 tours de la Terre par an. Combien de tours fait-elle, environ, en ' + n + ' ans ?';
      why = '13 tours par an pendant ' + n + ' ans : 13 × ' + n + ' = ' + rep + '.';
    } else {
      var k = rnd.entier(2, 6), r = rnd.entier(0, 20); n = 27 * k + r; rep = k;
      q = 'La Lune fait un tour de la Terre en 27 jours environ. Combien de tours <b>complets</b> fait-elle en ' + n + ' jours ?';
      why = '27 × ' + k + ' = ' + (27 * k) + ' et 27 × ' + (k + 1) + ' = ' + (27 * (k + 1)) + ' : en ' + n + ' jours, la Lune a fini ' + k + ' tours' + (r ? ', pas encore le suivant.' : ' exactement.');
    }
    return { famille: 'tours-' + v, enonce: '<p>' + q + '</p>', type: 'nombre', reponse: rep,
             etapes: [why, 'Réponse : <b>' + rep + ' tours</b>.'], indices: ['Un tour de la Terre autour du Soleil, c\'est une année. Un tour de la Lune autour de la Terre, c\'est environ 27 jours.'], duree: 50 };
  }
  function lumiere(rnd) {
    var t = rnd.entier(2, 9), d = 300000 * t;
    if (rnd.booleen(0.5)) {
      return { famille: 'lumiere-distance', enonce: '<p>La lumière parcourt 300 000 km chaque seconde. Quelle distance parcourt-elle en ' + t + ' secondes, en km ?</p>', type: 'nombre', reponse: d, unite: 'km',
               etapes: ['Chaque seconde : 300 000 km. En ' + t + ' secondes : ' + t + ' × 300 000 = ' + espace(d) + '.', 'Réponse : <b>' + espace(d) + ' km</b>.'],
               indices: ['Multiplie la distance parcourue en une seconde par le nombre de secondes.'], duree: 50 };
    }
    return { famille: 'lumiere-duree', enonce: '<p>La lumière parcourt 300 000 km chaque seconde. Combien de secondes met-elle pour parcourir ' + espace(d) + ' km ?</p>', type: 'nombre', reponse: t, unite: 's',
             etapes: ['Il faut savoir combien de fois 300 000 km tient dans ' + espace(d) + ' km : ' + espace(d) + ' ÷ 300 000 = ' + t + '.', 'Réponse : <b>' + t + ' s</b>.'],
             indices: ['Combien de fois 300 000 dans ' + espace(d) + ' ?'], duree: 50 };
  }

  /* ---------------------------------------------------------------------- */
  /* Le cours                                                                */
  /* ---------------------------------------------------------------------- */
  var VF = [
    { q: 'Le Soleil est une étoile.', vrai: true, why: 'Le Soleil est l\'étoile la plus proche de nous : il produit sa propre lumière.' },
    { q: 'La Lune produit sa propre lumière.', vrai: false, why: 'La Lune est un objet diffusant : elle renvoie une partie de la lumière du Soleil.' },
    { q: 'Le Soleil tourne autour de la Terre.', vrai: false, why: 'C\'est la Terre qui tourne autour du Soleil, en une année.' },
    { q: 'La Lune est le satellite naturel de la Terre.', vrai: true, why: 'La Lune tourne autour de la Terre : c\'est son satellite naturel.' },
    { q: 'La Terre est plus grosse que le Soleil.', vrai: false, why: 'Le Soleil est 109 fois plus large que la Terre. Il paraît petit parce qu\'il est très loin.' },
    { q: 'Le Soleil et la Lune sont à la même distance de la Terre.', vrai: false, why: 'Le Soleil est près de 400 fois plus loin que la Lune.' },
    { q: 'À chaque instant, le Soleil éclaire la moitié de la Terre.', vrai: true, why: 'La moitié de la Terre tournée vers le Soleil est éclairée : il y fait jour. Sur l\'autre, il fait nuit.' },
    { q: 'La Lune fait un peu plus de 13 tours de la Terre en une année.', vrai: true, why: 'Un tour dure 27 jours ⅓ : en 365 jours, cela fait un peu plus de 13 tours.' },
    { q: 'La Terre et la Lune sont des objets diffusants.', vrai: true, why: 'Elles ne produisent pas de lumière : on les voit parce que le Soleil les éclaire.' },
    { q: 'La lumière du Soleil arrive instantanément sur la Terre.', vrai: false, why: 'Elle met 8 minutes 20 secondes pour parcourir les 150 millions de km.' },
    { q: 'La Terre met 24 heures pour faire le tour du Soleil.', vrai: false, why: '24 heures, c\'est un tour de la Terre sur elle-même. Le tour du Soleil dure 365 jours ¼.' },
    { q: 'La Lune tourne autour de la Terre dans le même sens que la Terre autour du Soleil.', vrai: true, why: 'Vues du nord, les deux tournent dans le sens inverse des aiguilles d\'une montre.' }
  ];
  function vraiFaux(rnd) {
    var v = rnd.choix(VF);
    return { famille: 'vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [v.why, 'Donc c\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'], indices: ['Le Soleil : une étoile. La Terre : une planète, autour du Soleil. La Lune : un satellite, autour de la Terre.'], duree: 30 };
  }
  var SAVOIR = [
    { q: 'Pourquoi le Soleil nous paraît-il aussi petit que la Lune dans le ciel ?', rep: 'parce qu\'il est beaucoup plus loin que la Lune', autres: ['parce qu\'il a la même taille que la Lune', 'parce qu\'il est plus petit que la Terre', 'parce qu\'il brille trop fort'],
      why: 'Le Soleil est 400 fois plus large que la Lune, mais aussi près de 400 fois plus loin : vus de la Terre, ils paraissent de la même taille.' },
    { q: 'Pourquoi voit-on la Lune briller ?', rep: 'parce que le Soleil l\'éclaire', autres: ['parce qu\'elle produit sa lumière', 'parce que la Terre l\'éclaire avec ses villes', 'parce qu\'elle est très chaude'],
      why: 'La Lune est un objet diffusant : elle renvoie vers nous une partie de la lumière qu\'elle reçoit du Soleil.' },
    { q: 'Combien de temps la lumière du Soleil met-elle pour arriver sur Terre ?', rep: 'environ 8 minutes', autres: ['environ 1 seconde', 'environ 8 heures', 'elle arrive instantanément'],
      why: 'La lumière parcourt les 150 millions de km en 8 minutes 20 secondes.' },
    { q: 'Combien de temps la lumière met-elle pour aller de la Lune à la Terre ?', rep: 'un peu plus d\'une seconde', autres: ['environ 8 minutes', 'environ une heure', 'environ un jour'],
      why: 'La Lune est à 384 000 km et la lumière parcourt 300 000 km par seconde : il lui faut un peu plus d\'une seconde.' },
    { q: 'Que se passe-t-il pendant une année ?', rep: 'la Terre fait un tour du Soleil', autres: ['la Lune fait un tour de la Terre', 'la Terre fait un tour sur elle-même', 'le Soleil fait un tour de la Terre'],
      why: 'Une année, c\'est le temps que met la Terre pour faire un tour du Soleil : 365 jours ¼.' },
    { q: 'Pourquoi fait-il nuit sur une partie de la Terre ?', rep: 'parce que cette partie n\'est pas tournée vers le Soleil', autres: ['parce que la Lune cache le Soleil', 'parce que le Soleil s\'éteint', 'parce que le Soleil s\'éloigne de la Terre'],
      why: 'Le Soleil n\'éclaire que la moitié de la Terre tournée vers lui. L\'autre moitié est dans l\'ombre : il y fait nuit.' }
  ];
  function savoir(rnd) {
    var s = rnd.choix(SAVOIR), choix = rnd.melange([s.rep].concat(s.autres));
    return { famille: 'savoir', enonce: '<p>' + s.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(s.rep),
             etapes: [s.why, 'Réponse : <b>' + s.rep + '</b>.'], indices: ['Pense aux tailles, aux distances, et à ce qui éclaire quoi.'], duree: 35 };
  }
  var MOTS = [
    { q: 'Le Soleil produit sa propre lumière. Quel genre d\'astre est-ce ?', rep: ['étoile', 'une étoile', 'etoile', 'une etoile', 'c\'est une étoile'], why: 'Un astre qui produit sa propre lumière est une étoile.' },
    { q: 'La Terre tourne autour du Soleil. Quel genre d\'astre est-ce ?', rep: ['planète', 'une planète', 'planete', 'une planete', 'c\'est une planète'], why: 'Un astre qui tourne autour d\'une étoile est une planète.' },
    { q: 'La Lune tourne autour de la Terre. Comment appelle-t-on un astre qui tourne autour d\'une planète ?', rep: ['satellite', 'un satellite', 'satellite naturel', 'un satellite naturel', 'c\'est un satellite'], why: 'Un astre qui tourne autour d\'une planète est un satellite.' },
    { q: 'Comment appelle-t-on la durée d\'un tour de la Terre autour du Soleil ?', rep: ['année', 'une année', 'un an', 'an', 'annee', 'une annee'], why: 'La Terre fait un tour du Soleil en une année (365 jours ¼).' }
  ];
  function mot(rnd) {
    var m = rnd.choix(MOTS);
    return { famille: 'mot', enonce: '<p>' + m.q + '</p>', type: 'texte', reponse: m.rep, etapes: [m.why, 'Réponse : <b>' + m.rep[0] + '</b>.'], indices: ['Un seul mot suffit.'], duree: 30 };
  }

  MathsExos.register({
    id: 'pc-soleil-terre-lune',
    competence: 'pc-soleil-terre-lune',
    level: '5eme',
    titre: 'Le système Soleil – Terre – Lune',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 25 ? nature(rnd) : r <= 45 ? tourne(rnd) : r <= 65 ? compare(rnd, 1) : r <= 85 ? lettre(rnd) : vraiFaux(rnd);
      if (palier === 2) return r <= 12 ? nature(rnd) : r <= 22 ? tourne(rnd) : r <= 37 ? duree(rnd) : r <= 50 ? compare(rnd, 2) : r <= 65 ? lettre(rnd) : r <= 80 ? jour(rnd) : r <= 90 ? tours(rnd) : vraiFaux(rnd);
      if (palier === 3) return r <= 10 ? duree(rnd) : r <= 25 ? echelle(rnd) : r <= 38 ? jour(rnd) : r <= 53 ? maquette(rnd) : r <= 66 ? tours(rnd) : r <= 78 ? vraiFaux(rnd) : r <= 88 ? savoir(rnd) : r <= 94 ? mot(rnd) : lettre(rnd);
      return r <= 15 ? echelle(rnd) : r <= 32 ? maquette(rnd) : r <= 46 ? tours(rnd) : r <= 60 ? lumiere(rnd) : r <= 70 ? jour(rnd) : r <= 80 ? vraiFaux(rnd) : r <= 92 ? savoir(rnd) : mot(rnd);
    }
  });
})();
