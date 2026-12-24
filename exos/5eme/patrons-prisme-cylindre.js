/*
 * patrons-prisme-cylindre — patrons du prisme droit et du cylindre
 * (leçon 5ème « Patrons du prisme droit et du cylindre »).
 *
 *   solide     quel solide ce patron donne-t-il ?
 *   compter    combien de rectangles, de faces, dans le patron d'un prisme ?
 *   vraiFaux   cette figure est-elle un patron ? Les faux se trahissent comme
 *              dans la leçon : un rectangle de la mauvaise largeur, un
 *              rectangle en trop ou en moins, les deux bases du même côté ;
 *   manque     la largeur du rectangle marqué « ? » : c'est le côté de la base
 *              qui vient s'y coller ;
 *   perimetre  la longueur totale des rectangles mis bout à bout ;
 *   cylindre   la longueur du rectangle (2 × π × r), puis le rayon retrouvé à
 *              partir de cette longueur ;
 *   cylVF      ce rectangle fait-il le tour du disque ? Les faux viennent des
 *              erreurs classiques : π × r (le 2 oublié) ou le diamètre.
 *
 * Les patrons sont dessinés à l'échelle, À PLAT : les faces latérales en bande
 * (des <rect>), les bases accrochées au-dessus ou au-dessous (des <polygon>).
 * Une base accrochée en bas est le MIROIR de celle du haut — c'est ce qu'il
 * faut pour qu'elles se superposent une fois le patron plié.
 */
(function () {
  'use strict';
  var O = ExosOutils;

  var ENCRE = '#334155', ROUGE = '#dc2626', LATERAL = '#dbeafe', BASE = '#fde68a';
  function pt(s) { return '\\(' + s + '\\)'; }
  function fr(v) { return O.fr(v); }
  function n1(v) { return Math.round(v * 10) / 10; }

  /* ===================================================================== */
  /* Les bases : des polygones dont tous les côtés ont une longueur simple  */
  /* ===================================================================== */
  // Sommets (x ; z), dans le sens direct, le premier côté posé sur l'axe.
  var TRIANGLES = [
    [[0, 0], [4, 0], [0, 3]],          // 4 ; 5 ; 3
    [[0, 0], [3, 0], [0, 4]],          // 3 ; 5 ; 4
    [[0, 0], [6, 0], [3, 4]],          // 6 ; 5 ; 5
    [[0, 0], [8, 0], [4, 3]]           // 8 ; 5 ; 5
  ];
  var TRAPEZES = [
    [[0, 0], [5, 0], [3.5, 2], [1.5, 2]],   // 5 ; 2,5 ; 2 ; 2,5
    [[0, 0], [6, 0], [3, 4], [0, 4]],       // 6 ; 5 ; 3 ; 4
    [[0, 0], [7, 0], [4, 4], [0, 4]]        // 7 ; 5 ; 4 ; 4
  ];
  function rectangle(rnd) {
    var a = rnd.entier(3, 6), b = rnd.entier(2, 4);
    if (a === b) a += 1;
    return [[0, 0], [a, 0], [a, b], [0, b]];
  }
  function cotes(V) {
    return V.map(function (p, i) { var q = V[(i + 1) % V.length]; return Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) * 1e4) / 1e4; });
  }
  // La même base, lue en partant d'un autre côté : on la tourne pour poser le
  // côté k sur l'axe. Cela varie le patron sans changer le solide.
  function tourne(V, k) {
    var n = V.length, A = V[k], B = V[(k + 1) % n], d = Math.hypot(B[0] - A[0], B[1] - A[1]);
    var c = (B[0] - A[0]) / d, s = (B[1] - A[1]) / d, R = [];
    for (var i = 0; i < n; i++) {
      var p = V[(k + i) % n], x = p[0] - A[0], z = p[1] - A[1];
      R.push([Math.round((x * c + z * s) * 1e6) / 1e6, Math.round((-x * s + z * c) * 1e6) / 1e6]);
    }
    return R;
  }
  function tireBase(rnd, sortes) {
    var sorte = rnd.choix(sortes);
    var V = sorte === 'triangle' ? rnd.choix(TRIANGLES) : sorte === 'trapeze' ? rnd.choix(TRAPEZES) : rectangle(rnd);
    return { sorte: sorte, V: tourne(V, rnd.entier(0, V.length - 1)) };
  }
  var NOM = { triangle: 'un triangle', trapeze: 'un trapèze', rectangle: 'un rectangle' };

  /* ===================================================================== */
  /* Le dessin d'un patron de prisme, à plat                               */
  /* ===================================================================== */
  /* net : { V, h, larg[], bases[{ face, haut }], inconnu (n° du rectangle « ? »),
             coteBase (faut-il coter les côtés de la base ?) }                */
  function patronPrisme(net) {
    var V = net.V, n = V.length, c = cotes(V), h = net.h, j, i;
    var x = [0];
    for (j = 0; j < net.larg.length; j++) x.push(x[j] + net.larg[j]);
    // les bases, à plat : le côté d'accroche est posé sur le bord du rectangle
    var polys = net.bases.map(function (b) {
      var k = b.face % n, dx = (V[(k + 1) % n][0] - V[k][0]) / c[k], dz = (V[(k + 1) % n][1] - V[k][1]) / c[k];
      return V.map(function (v) {
        var ux = v[0] - V[k][0], uz = v[1] - V[k][1];
        var s = ux * dx + uz * dz, w = -ux * dz + uz * dx;
        return [x[b.face] + s, b.haut ? h + w : -w];
      });
    });
    var tous = [[0, 0], [x[x.length - 1], h]];
    polys.forEach(function (P) { tous = tous.concat(P); });
    var x0 = Math.min.apply(null, tous.map(function (p) { return p[0]; }));
    var x1 = Math.max.apply(null, tous.map(function (p) { return p[0]; }));
    var y0 = Math.min.apply(null, tous.map(function (p) { return p[1]; }));
    var y1 = Math.max.apply(null, tous.map(function (p) { return p[1]; }));
    var Wp = 460, mx = 44, my = 22;
    var k = Math.min((Wp - 2 * mx) / (x1 - x0), 270 / (y1 - y0), 34);
    var Hp = Math.round((y1 - y0) * k) + 2 * my;
    function X(v) { return n1(Wp / 2 + (v - (x0 + x1) / 2) * k); }
    function Y(v) { return n1(Hp / 2 - (v - (y0 + y1) / 2) * k); }
    function texte(px, py, t, col, ancre) {
      return '<text x="' + n1(px) + '" y="' + n1(py) + '" font-size="14" font-weight="700" ' +
        'font-family="system-ui, sans-serif" fill="' + (col || ENCRE) + '" stroke="#fff" ' +
        'stroke-width="3.5" paint-order="stroke" text-anchor="' + (ancre || 'middle') + '">' + t + '</text>';
    }
    var s = ['<svg viewBox="0 0 ' + Wp + ' ' + Hp + '" xmlns="http://www.w3.org/2000/svg" ' +
      'style="max-width:' + Wp + 'px;width:100%;height:auto;display:block;margin:0.7rem auto" ' +
      'role="img" aria-label="Un patron dessiné à plat : des rectangles côte à côte et des bases.">'];
    polys.forEach(function (P) {
      s.push('<polygon points="' + P.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' ') +
             '" fill="' + BASE + '" stroke="' + ENCRE + '" stroke-width="2.2" stroke-linejoin="round"/>');
    });
    for (j = 0; j < net.larg.length; j++) {
      s.push('<rect x="' + X(x[j]) + '" y="' + Y(h) + '" width="' + n1(X(x[j + 1]) - X(x[j])) +
             '" height="' + n1(Y(0) - Y(h)) + '" fill="' + LATERAL + '" stroke="' + ENCRE + '" stroke-width="2.2"/>');
    }
    if (net.cotes !== false) {
      for (j = 0; j < net.larg.length; j++) {
        var inconnu = net.inconnu === j;
        s.push(texte((X(x[j]) + X(x[j + 1])) / 2, Y(0) - 8, inconnu ? '?' : fr(net.larg[j]), inconnu ? ROUGE : ENCRE));
      }
      s.push(texte(X(0) - 7, (Y(0) + Y(h)) / 2 + 5, fr(h), ENCRE, 'end'));
      if (net.coteBase) {
        var P = polys[0], b = net.bases[0], gx = 0, gy = 0;
        P.forEach(function (p) { gx += X(p[0]) / n; gy += Y(p[1]) / n; });
        for (i = 0; i < n; i++) {
          if (i === b.face % n) continue;
          var q1 = P[i], q2 = P[(i + 1) % n];
          var mxp = (X(q1[0]) + X(q2[0])) / 2, myp = (Y(q1[1]) + Y(q2[1])) / 2;
          var d = Math.hypot(mxp - gx, myp - gy);
          s.push(texte(mxp + 15 * (mxp - gx) / d, myp + 13 * (myp - gy) / d + 5, fr(c[i])));
        }
      }
    }
    s.push('</svg>');
    return s.join('');
  }

  // Un patron JUSTE du prisme de base V : n rectangles dans l'ordre des côtés,
  // une base en haut, une en bas, chacune sur le rectangle de son choix.
  function patronJuste(rnd, V, h) {
    var n = V.length;
    return { V: V, h: h, larg: cotes(V), bases: [{ face: rnd.entier(0, n - 1), haut: true },
                                                 { face: rnd.entier(0, n - 1), haut: false }] };
  }
  // Deux bases posées du même côté se chevauchent-elles sur le dessin ?
  function seChevauchent(net) {
    var c = cotes(net.V), x = [0], j;
    for (j = 0; j < net.larg.length; j++) x.push(x[j] + net.larg[j]);
    function etendue(b) {
      var V = net.V, n = V.length, k = b.face % n;
      var dx = (V[(k + 1) % n][0] - V[k][0]) / c[k], dz = (V[(k + 1) % n][1] - V[k][1]) / c[k];
      var xs = V.map(function (v) { return x[b.face] + (v[0] - V[k][0]) * dx + (v[1] - V[k][1]) * dz; });
      return [Math.min.apply(null, xs), Math.max.apply(null, xs)];
    }
    var a = etendue(net.bases[0]), b = etendue(net.bases[1]);
    return net.bases[0].haut === net.bases[1].haut && a[0] < b[1] + 0.4 && b[0] < a[1] + 0.4;
  }

  /* ===================================================================== */
  /* Le dessin d'un patron de cylindre                                     */
  /* ===================================================================== */
  function patronCylindre(r, L, h, cotes) {
    var Wp = 460, mx = 30, my = 22;
    var k = Math.min((Wp - 2 * mx) / Math.max(L, 2 * r), 250 / (h + 4 * r), 34);
    var Hp = Math.round((h + 4 * r) * k) + 2 * my, cx = Wp / 2;
    var yh = n1(my + 2 * r * k), yb = n1(yh + h * k);
    var s = ['<svg viewBox="0 0 ' + Wp + ' ' + Hp + '" xmlns="http://www.w3.org/2000/svg" ' +
      'style="max-width:' + Wp + 'px;width:100%;height:auto;display:block;margin:0.7rem auto" ' +
      'role="img" aria-label="Un rectangle et deux disques, dessinés à plat.">'];
    function texte(px, py, t, ancre) {
      return '<text x="' + n1(px) + '" y="' + n1(py) + '" font-size="14" font-weight="700" ' +
        'font-family="system-ui, sans-serif" fill="' + ENCRE + '" stroke="#fff" stroke-width="3.5" ' +
        'paint-order="stroke" text-anchor="' + (ancre || 'middle') + '">' + t + '</text>';
    }
    [yh - r * k, yb + r * k].forEach(function (cy) {
      s.push('<circle cx="' + cx + '" cy="' + n1(cy) + '" r="' + n1(r * k) + '" fill="' + BASE +
             '" stroke="' + ENCRE + '" stroke-width="2.2"/>');
    });
    s.push('<rect x="' + n1(cx - L * k / 2) + '" y="' + yh + '" width="' + n1(L * k) + '" height="' +
           n1(h * k) + '" fill="' + LATERAL + '" stroke="' + ENCRE + '" stroke-width="2.2"/>');
    if (cotes) {
      s.push('<line x1="' + cx + '" y1="' + n1(yh - r * k) + '" x2="' + n1(cx + r * k) + '" y2="' +
             n1(yh - r * k) + '" stroke="' + ENCRE + '" stroke-width="1.6"/>');
      s.push(texte(cx + r * k / 2, yh - r * k - 6, cotes.r));
      s.push(texte(cx, yb - 8, cotes.L));
      s.push(texte(cx - L * k / 2 + 8, (yh + yb) / 2 + 5, cotes.h, 'start'));
    }
    s.push('</svg>');
    return s.join('');
  }

  /* ===================================================================== */
  /* 1. Quel solide ?                                                      */
  /* ===================================================================== */
  function qSolide(rnd) {
    var quoi = rnd.choix(['triangle', 'trapeze', 'rectangle', 'cylindre']);
    var h = rnd.entier(2, 4), svg, juste, pourquoi;
    if (quoi === 'cylindre') {
      var r = rnd.choix([1, 1.5]);
      svg = patronCylindre(r, 2 * Math.PI * r, h, null);
      juste = 'Un cylindre';
      pourquoi = 'Deux disques et un rectangle : le rectangle s\'enroule autour des disques. C\'est un <b>cylindre</b>.';
    } else {
      var b = tireBase(rnd, [quoi]), net = patronJuste(rnd, b.V, h);
      net.cotes = false;
      svg = patronPrisme(net);
      juste = quoi === 'rectangle' ? 'Un pavé droit' : 'Un prisme droit à base ' + (quoi === 'triangle' ? 'triangulaire' : 'trapèze');
      pourquoi = quoi === 'rectangle'
        ? 'Six rectangles, superposables deux à deux : c\'est un <b>pavé droit</b>.'
        : 'Deux ' + (quoi === 'triangle' ? 'triangles' : 'trapèzes') + ' superposables — les bases — et ' +
          b.V.length + ' rectangles, un par côté de la base : c\'est un <b>prisme droit</b>.';
    }
    var choix = rnd.melange(['Un cylindre', 'Un pavé droit', 'Un prisme droit à base triangulaire',
                             'Un prisme droit à base trapèze']);
    return {
      enonce: 'On plie cette figure le long de ses traits.' + svg + 'Quel solide obtient-on ?',
      type: 'qcm', choix: choix, correct: choix.indexOf(juste),
      etapes: [pourquoi, 'Les figures jaunes sont les <b>bases</b> : c\'est leur forme qui donne son nom au solide.'],
      indices: ['Regarde les deux figures jaunes : ce sont les bases.',
                'Compte les rectangles : il y en a un par côté de la base.'],
      duree: 40
    };
  }

  /* ===================================================================== */
  /* 2. Compter les faces                                                  */
  /* ===================================================================== */
  var POLYGONES = [[3, 'un triangle'], [4, 'un quadrilatère'], [5, 'un pentagone'], [6, 'un hexagone'], [8, 'un octogone']];

  function qCompter(rnd, palier) {
    var p = rnd.choix(palier === 1 ? POLYGONES.slice(0, 3) : POLYGONES), n = p[0];
    var quoi = rnd.choix(palier === 1 ? ['rectangles', 'faces'] : ['rectangles', 'faces', 'inverse']);
    if (quoi === 'inverse') {
      return {
        enonce: 'Le patron d\'un prisme droit est formé de <b>' + (n + 2) + '</b> polygones en tout. ' +
          'Combien de côtés a la base de ce prisme ?',
        type: 'nombre', reponse: n, unite: 'côtés',
        etapes: ['Le patron contient 2 bases ; le reste, ce sont les rectangles : ' +
                 pt((n + 2) + ' - 2 = ' + n) + '.',
                 'Il y a un rectangle par côté de la base : la base a <b>' + n + '</b> côtés.'],
        indices: ['Combien de bases un prisme a-t-il ?', 'Un rectangle par côté de la base.'],
        duree: 50
      };
    }
    var rep = quoi === 'rectangles' ? n : n + 2;
    return {
      enonce: 'La base d\'un prisme droit est ' + p[1] + '. ' +
        (quoi === 'rectangles' ? 'Combien de <b>rectangles</b> son patron contient-il ?'
                               : 'De combien de <b>polygones</b> son patron est-il formé en tout ?'),
      type: 'nombre', reponse: rep, unite: quoi === 'rectangles' ? 'rectangles' : 'polygones',
      etapes: ['Il y a un rectangle par côté de la base, et ' + p[1] + ' a ' + n + ' côtés : ' + n + ' rectangles.']
        .concat(quoi === 'faces' ? ['On ajoute les 2 bases : ' + pt(n + ' + 2 = \\mathbf{' + rep + '}') + '.']
                                 : ['Le patron contient <b>' + rep + '</b> rectangles (et 2 bases).']),
      indices: ['Chaque côté de la base porte une face latérale.',
                quoi === 'faces' ? 'N\'oublie pas les deux bases.' : 'Les bases ne sont pas des faces latérales.'],
      duree: 40
    };
  }

  /* ===================================================================== */
  /* 3. Vrai ou faux patron (prisme)                                       */
  /* ===================================================================== */
  function qVraiFaux(rnd, palier) {
    var net, defaut, b, h, n, essai = 0, raison;
    do {
      b = tireBase(rnd, palier === 1 ? ['triangle', 'rectangle'] : ['triangle', 'trapeze', 'rectangle']);
      h = rnd.entier(2, 4); n = b.V.length;
      net = patronJuste(rnd, b.V, h);
      defaut = rnd.booleen(0.4) ? 'aucun'
             : rnd.choix(palier === 1 ? ['nombre', 'bases'] : ['nombre', 'bases', 'largeur', 'largeur']);
      if (defaut === 'nombre') {
        if (rnd.booleen(0.5)) {                       // un rectangle en moins
          net.larg.pop();
          net.bases.forEach(function (x) { x.face = Math.min(x.face, n - 2); });
          raison = 'La base a ' + n + ' côtés : il faut ' + n + ' rectangles, et il n\'y en a que ' + (n - 1) + '.';
        } else {                                      // un rectangle en trop
          net.larg.push(net.larg[0]);
          raison = 'La base a ' + n + ' côtés : il faut ' + n + ' rectangles, et il y en a ' + (n + 1) + '.';
        }
      } else if (defaut === 'bases') {
        net.bases[1].haut = true;
        if (net.bases[1].face === net.bases[0].face) net.bases[1].face = (net.bases[0].face + 2) % n;
        raison = 'Les deux bases sont du <b>même côté</b> des rectangles : une fois pliées, elles se ' +
                 'superposent, et l\'autre côté du prisme reste ouvert.';
      } else if (defaut === 'largeur') {
        // sur un rectangle qui ne porte pas de base : sinon la base déborderait
        var libres = [];
        for (var f = 0; f < n; f++) if (f !== net.bases[0].face && f !== net.bases[1].face) libres.push(f);
        var j = rnd.choix(libres), juste = net.larg[j];
        net.larg[j] = juste + rnd.choix(juste > 2.5 ? [-1, 1, -1.5] : [1, 1.5]);
        raison = 'Un rectangle mesure ' + fr(net.larg[j]) + ' cm de large, mais le côté de la base ' +
                 'qui doit venir s\'y coller mesure ' + fr(juste) + ' cm.';
      } else {
        raison = 'Il y a 2 bases superposables, une de chaque côté, et ' + n + ' rectangles dont les ' +
                 'largeurs sont, dans l\'ordre, les côtés de la base.';
      }
      net.coteBase = true;
    } while (seChevauchent(net) && ++essai < 40);
    if (seChevauchent(net)) return qCompter(rnd, palier);
    var vrai = defaut === 'aucun';
    return {
      enonce: 'Les longueurs sont en centimètres.' + patronPrisme(net) +
        'Cette figure est le patron d\'un prisme droit.',
      type: 'vraifaux', correct: vrai ? 0 : 1,
      etapes: [(vrai ? '<b>Vrai.</b> ' : '<b>Faux.</b> ') + raison,
               'Pour vérifier un patron : on compte les rectangles, on regarde si les bases sont de ' +
               'part et d\'autre, et on compare les largeurs aux côtés de la base.'],
      indices: ['Compte les rectangles et les côtés de la base.',
                'Où sont les deux bases ? Et chaque rectangle a-t-il la largeur du côté qu\'il doit longer ?'],
      duree: 70
    };
  }

  /* ===================================================================== */
  /* 4. La largeur qui manque                                              */
  /* ===================================================================== */
  function qManque(rnd, palier) {
    var b = tireBase(rnd, palier <= 2 ? ['triangle'] : ['triangle', 'trapeze']);
    var n = b.V.length, h = rnd.entier(2, 4), net = patronJuste(rnd, b.V, h);
    // les deux bases sur le même rectangle : c'est de lui qu'on part
    net.bases[1].face = net.bases[0].face;
    var k = net.bases[0].face, autres = [];
    for (var j = 0; j < n; j++) if (j !== k) autres.push(j);
    var inconnu = rnd.choix(autres);
    net.inconnu = inconnu; net.coteBase = true;
    var rep = net.larg[inconnu];
    var voisin = inconnu === k + 1 ? 'juste à droite' : inconnu === k - 1 ? 'juste à gauche' : null;
    return {
      enonce: 'Voici le patron d\'un prisme droit ; les longueurs sont en centimètres.' + patronPrisme(net) +
        'Quelle est la largeur du rectangle marqué <b style="color:' + ROUGE + '">?</b>',
      type: 'nombre', reponse: rep, unite: 'cm',
      etapes: ['Quand on plie, les rectangles font le tour de la base : chacun vient se coller sur ' +
               '<b>un côté de la base</b>, et sa largeur est la longueur de ce côté.',
               voisin
                 ? 'Le rectangle marqué est ' + voisin + ' de celui qui porte les bases : il se colle ' +
                   'sur le côté de la base qui part du même coin.'
                 : 'On suit le tour : chaque rectangle prend le côté suivant de la base, dans l\'ordre.',
               'Ce côté mesure ' + pt('\\mathbf{' + O.tex(rep) + '}') + ' cm.'],
      indices: ['La largeur d\'un rectangle est toujours un côté de la base.',
                'Imagine le pliage : sur quel côté de la base ce rectangle vient-il se poser ?'],
      duree: 80
    };
  }

  /* ===================================================================== */
  /* 5. Le périmètre de la base                                            */
  /* ===================================================================== */
  function qPerimetre(rnd, palier) {
    var b = tireBase(rnd, palier <= 2 ? ['triangle', 'rectangle'] : ['triangle', 'trapeze', 'rectangle']);
    var c = cotes(b.V), h = rnd.entier(3, 8), P = c.reduce(function (a, v) { return a + v; }, 0);
    var inverse = palier >= 3 && rnd.booleen(0.4);
    var liste = c.map(function (v) { return pt(O.tex(v)) + ' cm'; });
    var dit = liste.slice(0, -1).join(', ') + ' et ' + liste[liste.length - 1];
    if (inverse && b.sorte === 'rectangle') {
      // on donne la bande et un côté : retrouver l'autre
      return {
        enonce: 'Les quatre faces latérales d\'un pavé droit, mises bout à bout, forment un rectangle ' +
          'de ' + pt(O.tex(P)) + ' cm de long. Un côté de la base mesure ' + pt(O.tex(c[0])) +
          ' cm. Combien mesure l\'autre côté de la base ?',
        type: 'nombre', reponse: c[1], unite: 'cm',
        etapes: ['La longueur de la bande est le périmètre de la base : ' + pt(O.tex(P)) + ' cm.',
                 'Le demi-périmètre vaut ' + pt(O.tex(P) + ' \\div 2 = ' + O.tex(P / 2)) + ' cm : c\'est ' +
                 'la somme des deux côtés.',
                 pt(O.tex(P / 2) + ' - ' + O.tex(c[0]) + ' = \\mathbf{' + O.tex(c[1]) + '}') + ' cm'],
        indices: ['La bande fait le tour de la base : sa longueur est le périmètre de la base.',
                  'Le périmètre d\'un rectangle : deux fois la somme de ses côtés.'],
        duree: 90
      };
    }
    return {
      enonce: 'Un prisme droit de hauteur ' + pt(h) + ' cm a pour base ' + NOM[b.sorte] +
        ' dont les côtés mesurent ' + dit + '.<br>Sur son patron, les faces latérales mises bout à ' +
        'bout forment un grand rectangle. Quelle est sa <b>longueur</b> ?',
      type: 'nombre', reponse: P, unite: 'cm',
      etapes: ['Chaque face latérale a pour largeur un côté de la base. Bout à bout, elles mesurent ' +
               'le <b>périmètre de la base</b>.',
               pt(c.map(function (v) { return O.tex(v); }).join(' + ') + ' = \\mathbf{' + O.tex(P) + '}') + ' cm',
               'La hauteur du prisme (' + h + ' cm) est l\'autre dimension de ce rectangle : elle ne ' +
               'sert pas ici.'],
      indices: ['Quelle est la largeur de chaque rectangle du patron ?',
                'Additionne les côtés de la base.'],
      duree: 60
    };
  }

  /* ===================================================================== */
  /* 6. Le rectangle du cylindre                                           */
  /* ===================================================================== */
  function qCylindre(rnd, palier) {
    var h = rnd.entier(3, 9), r = rnd.entier(1, 6), diametre = palier >= 2 && rnd.booleen(0.5);
    if (palier === 4 && rnd.booleen(0.5)) {
      // à l'envers : la longueur du rectangle donne le rayon
      var L = n1(2 * Math.PI * r);
      return {
        enonce: 'Le patron d\'un cylindre contient un rectangle de ' + pt(h) + ' cm sur ' + pt(O.tex(L)) +
          ' cm ; la hauteur du cylindre est ' + pt(h) + ' cm. Quel est le <b>rayon</b> de ses disques ? ' +
          'Arrondis à l\'unité.',
        type: 'nombre', reponse: r, unite: 'cm',
        etapes: ['Le côté de ' + fr(L) + ' cm fait le tour du disque : ' + pt('2 \\times \\pi \\times r \\approx ' + O.tex(L)) + '.',
                 pt('r \\approx ' + O.tex(L) + ' \\div (2 \\times \\pi) \\approx ' + O.tex(L / (2 * Math.PI), 2)) + '.',
                 'À l\'unité près, le rayon vaut ' + pt('\\mathbf{' + r + '}') + ' cm.'],
        indices: ['L\'un des côtés du rectangle est le périmètre du disque.',
                  'Périmètre = 2 × π × rayon : divise par 2 × π.'],
        duree: 110
      };
    }
    var rep = n1(2 * Math.PI * r);
    return {
      enonce: 'Un cylindre a pour hauteur ' + pt(h) + ' cm, et ses disques ont pour ' +
        (diametre ? 'diamètre ' + pt(2 * r) : 'rayon ' + pt(r)) + ' cm.<br>Sur son patron, le rectangle ' +
        'a un côté de ' + pt(h) + ' cm. Combien mesure l\'<b>autre côté</b> ? Arrondis au dixième.',
      type: 'nombre', reponse: rep, unite: 'cm', tolerance: 0.1,
      etapes: ['Le rectangle s\'enroule autour du disque : son autre côté est le <b>périmètre du disque</b>.']
        .concat(diametre ? ['Le rayon vaut ' + pt((2 * r) + ' \\div 2 = ' + r) + ' cm.'] : [])
        .concat([pt('2 \\times \\pi \\times ' + r + ' \\approx ' + O.tex(2 * Math.PI * r, 2)) + '.',
                 'Au dixième : ' + pt('\\mathbf{' + O.tex(rep) + '}') + ' cm.']),
      indices: ['Ce côté doit faire exactement le tour du disque.',
                'Périmètre d\'un disque : 2 × π × rayon' + (diametre ? ' (attention, on te donne le diamètre).' : '.')],
      duree: 90
    };
  }

  /* ===================================================================== */
  /* 7. Ce rectangle fait-il le tour du disque ?                           */
  /* ===================================================================== */
  function qCylVF(rnd) {
    var r = rnd.choix([1, 1.5, 2]), h = rnd.entier(2, 4);
    var bon = n1(2 * Math.PI * r);
    var cas = rnd.choix(['bon', 'bon', 'moitie', 'diametre']);
    var L = cas === 'bon' ? bon : cas === 'moitie' ? n1(Math.PI * r) : 2 * r;
    return {
      enonce: 'Les longueurs sont en centimètres.' +
        patronCylindre(r, L, h, { r: fr(r), L: fr(L), h: fr(h) }) +
        'Cette figure est le patron d\'un cylindre.',
      type: 'vraifaux', correct: cas === 'bon' ? 0 : 1,
      etapes: ['Le rectangle doit faire le tour du disque : son grand côté doit mesurer ' +
               pt('2 \\times \\pi \\times ' + O.tex(r) + ' \\approx ' + O.tex(bon)) + ' cm.',
               cas === 'bon' ? '<b>Vrai.</b> Il mesure bien ' + fr(L) + ' cm (au dixième près).'
               : cas === 'moitie'
               ? '<b>Faux.</b> Il mesure ' + fr(L) + ' cm : c\'est π × r, la moitié seulement du tour.'
               : '<b>Faux.</b> Il mesure ' + fr(L) + ' cm : c\'est le diamètre du disque, pas son périmètre.'],
      indices: ['Calcule le périmètre du disque.', 'Périmètre = 2 × π × rayon.'],
      duree: 80
    };
  }

  /* ===================================================================== */
  MathsExos.register({
    id: 'patrons-prisme-cylindre', competence: 'patrons-prisme-cylindre', level: '5eme',
    titre: 'Patrons du prisme droit et du cylindre', paliers: 4,

    genere: function (rnd, palier) {
      var quoi = rnd.choix(
        palier === 1 ? ['solide', 'solide', 'compter', 'compter', 'vraiFaux', 'cylindre'] :
        palier === 2 ? ['solide', 'compter', 'vraiFaux', 'vraiFaux', 'manque', 'perimetre', 'cylindre'] :
        palier === 3 ? ['compter', 'vraiFaux', 'vraiFaux', 'manque', 'perimetre', 'cylindre', 'cylVF'] :
                       ['vraiFaux', 'manque', 'manque', 'perimetre', 'cylindre', 'cylindre', 'cylVF']);

      if (quoi === 'solide') return qSolide(rnd);
      if (quoi === 'compter') return qCompter(rnd, palier);
      if (quoi === 'vraiFaux') return qVraiFaux(rnd, palier);
      if (quoi === 'manque') return qManque(rnd, palier);
      if (quoi === 'perimetre') return qPerimetre(rnd, palier);
      if (quoi === 'cylVF') return qCylVF(rnd);
      return qCylindre(rnd, palier);
    }
  });

})();
