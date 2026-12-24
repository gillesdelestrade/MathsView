/*
 * aire-figures-complexes — aire d'une figure complexe et conversions d'aires
 * (leçon 5ème « Aire d'une figure complexe »).
 *
 * Deux stratégies, comme dans la leçon : découper et ADDITIONNER, ou entourer
 * d'un rectangle et SOUSTRAIRE. Et un piège de conversion : 1 m² = 10 000 cm².
 *
 *   grille      une figure sur quadrillage : on peut compter, ou déjà découper ;
 *   manque      dans une figure en L, la longueur qui n'est pas écrite ;
 *   cotee       l'aire d'une figure cotée : en L, maison, cadre (un rectangle
 *               percé d'un rectangle), puis avec un demi-disque en plus ou en
 *               moins (arrondi au dixième, et l'énoncé le dit) ;
 *   strategie   quel calcul donne l'aire ? Les leurres sont les erreurs qu'on
 *               fait vraiment : compter deux fois la partie commune, oublier
 *               d'enlever le coin, prendre la mauvaise longueur ;
 *   conversion  m² ↔ dm² ↔ cm², dans une phrase ;
 *   carrelage   une pièce en mètres, des carreaux en centimètres ;
 *   mur         un mur en mètres, une fenêtre en centimètres : l'aire à peindre.
 *
 * Les figures cotées sont à l'échelle. Toutes les cotes écrites suffisent à
 * calculer, mais jamais plus : la longueur manquante d'un L se déduit.
 */
(function () {
  'use strict';
  var O = ExosOutils;

  var BLEU = '#2563eb', ENCRE = '#334155', ROUGE = '#dc2626';
  function pt(s) { return '\\(' + s + '\\)'; }
  function fr(v) { return O.fr(v); }
  function n1(v) { return Math.round(v * 10) / 10; }
  // 180000 → « 180 000 »
  function grand(n) { return fr(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }

  /* ===================================================================== */
  /* Les figures : un contour, un trou éventuel, des cotes                 */
  /* ===================================================================== */
  function arc(c, r, a0, a1) {
    var pts = [], N = 24;
    for (var i = 0; i <= N; i++) {
      var a = (a0 + (a1 - a0) * i / N) * Math.PI / 180;
      pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
    }
    return pts;
  }

  /* Chaque figure rend :
       contour, trou (facultatif), tirets (facultatif),
       cotes  : [{ p, t }] — la PREMIÈRE est toujours la hauteur du bord gauche,
                c'est elle qui donne l'échelle du dessin ;
       aire, exact,
       add / sub : le calcul rédigé de chaque stratégie (ou null). */
  var FIGURES = {
    L: function (d) {
      var W = d.W, H = d.H, x = d.x, y = d.y;
      return {
        contour: [[0, 0], [W, 0], [W, y], [x, y], [x, H], [0, H]],
        cotes: [{ p: [0, H / 2], t: H, o: 'g' }, { p: [W / 2, 0], t: W, o: 'b' },
                { p: [x / 2, H], t: x, o: 'h' }, { p: [W, y / 2], t: y, o: 'd' }],
        aire: W * y + x * (H - y), exact: true,
        add: ['On découpe en deux rectangles. Celui du bas mesure ' + fr(W) + ' sur ' + fr(y) + '.',
              'Celui du haut a pour largeur ' + fr(x) + ' et pour hauteur ' +
                pt(O.tex(H) + ' - ' + O.tex(y) + ' = ' + O.tex(H - y)) + '.',
              pt(O.tex(W) + ' \\times ' + O.tex(y) + ' + ' + O.tex(x) + ' \\times ' + O.tex(H - y) +
                 ' = ' + O.tex(W * y) + ' + ' + O.tex(x * (H - y)) + ' = \\mathbf{' +
                 O.tex(W * y + x * (H - y)) + '}')],
        sub: ['Autre chemin : le grand rectangle de ' + fr(W) + ' sur ' + fr(H) + ', moins le ' +
              'coin vide de ' + fr(W - x) + ' sur ' + fr(H - y) + ' : ' +
              pt(O.tex(W * H) + ' - ' + O.tex((W - x) * (H - y)) + ' = ' +
                 O.tex(W * H - (W - x) * (H - y))) + '.']
      };
    },
    maison: function (d) {
      var W = d.W, H = d.H, h = d.h, xa = d.xa;
      return {
        contour: [[0, 0], [W, 0], [W, H], [xa, H + h], [0, H]],
        tirets: [[[xa, H], [xa, H + h]], [[0, H], [W, H]]],
        cotes: [{ p: [0, H / 2], t: H, o: 'g' }, { p: [W / 2, 0], t: W, o: 'b' },
                { p: [xa, H + h * 0.18], t: h, o: 'd' }],
        aire: W * H + W * h / 2, exact: true,
        add: ['On découpe en un rectangle et un triangle.',
              'Rectangle : ' + pt(O.tex(W) + ' \\times ' + O.tex(H) + ' = ' + O.tex(W * H)) + '.',
              'Triangle, de base ' + fr(W) + ' et de hauteur ' + fr(h) + ' : ' +
                pt('(' + O.tex(W) + ' \\times ' + O.tex(h) + ') \\div 2 = ' + O.tex(W * h / 2)) + '.',
              pt(O.tex(W * H) + ' + ' + O.tex(W * h / 2) + ' = \\mathbf{' + O.tex(W * H + W * h / 2) + '}')]
      };
    },
    cadre: function (d) {
      var W = d.W, H = d.H, a = d.a, b = d.b, x0 = (W - a) / 2, y0 = (H - b) / 2;
      return {
        contour: [[0, 0], [W, 0], [W, H], [0, H]],
        trou: [[x0, y0], [x0 + a, y0], [x0 + a, y0 + b], [x0, y0 + b]],
        cotes: [{ p: [0, H / 2], t: H, o: 'g' }, { p: [W / 2, 0], t: W, o: 'b' },
                { p: [W / 2, y0 + b], t: a, c: ROUGE, o: 'h' }, { p: [x0 + a, H / 2], t: b, c: ROUGE, o: 'g' }],
        aire: W * H - a * b, exact: true,
        add: ['La partie colorée est un rectangle dont on a retiré un rectangle : on <b>soustrait</b>.',
              'Grand rectangle : ' + pt(O.tex(W) + ' \\times ' + O.tex(H) + ' = ' + O.tex(W * H)) +
                '. Partie retirée : ' + pt(O.tex(a) + ' \\times ' + O.tex(b) + ' = ' + O.tex(a * b)) + '.',
              pt(O.tex(W * H) + ' - ' + O.tex(a * b) + ' = \\mathbf{' + O.tex(W * H - a * b) + '}')]
      };
    },
    plus: function (d) {
      var W = d.W, H = d.H, r = H / 2, demi = Math.PI * r * r / 2;
      return {
        contour: [[0, 0], [W, 0]].concat(arc([W, r], r, -90, 90)).concat([[W, H], [0, H]]),
        tirets: [[[W, 0], [W, H]]],
        cotes: [{ p: [0, H / 2], t: H, o: 'g' }, { p: [W / 2, 0], t: W, o: 'b' }],
        aire: W * H + demi, exact: false,
        add: ['On découpe en un rectangle et un demi-disque, de diamètre ' + fr(H) +
                ' donc de rayon ' + pt(O.tex(H) + ' \\div 2 = ' + O.tex(r)) + '.',
              'Rectangle : ' + pt(O.tex(W) + ' \\times ' + O.tex(H) + ' = ' + O.tex(W * H)) + '.',
              'Demi-disque : ' + pt('(\\pi \\times ' + O.tex(r) + ' \\times ' + O.tex(r) +
                ') \\div 2 \\approx ' + O.tex(demi, 2)) + '.',
              pt(O.tex(W * H) + ' + ' + O.tex(demi, 2) + ' \\approx ' + O.tex(W * H + demi, 2)) +
                ', soit <b>' + fr(n1(W * H + demi)) + '</b> au dixième.']
      };
    },
    moins: function (d) {
      var W = d.W, H = d.H, r = d.r, demi = Math.PI * r * r / 2;
      return {
        contour: [[0, 0]].concat(arc([W / 2, 0], r, 180, 0)).concat([[W, 0], [W, H], [0, H]]),
        cotes: [{ p: [0, H / 2], t: H, o: 'g' }, { p: [W / 2, H], t: W, o: 'h' },
                { p: [W / 2, 0], t: 2 * r, c: ROUGE, o: 'b' }],
        aire: W * H - demi, exact: false,
        add: ['C\'est un rectangle dont on a retiré un demi-disque : on <b>soustrait</b>. Le ' +
                'demi-disque a pour diamètre ' + fr(2 * r) + ', donc pour rayon ' + fr(r) + '.',
              'Rectangle : ' + pt(O.tex(W) + ' \\times ' + O.tex(H) + ' = ' + O.tex(W * H)) + '.',
              'Demi-disque : ' + pt('(\\pi \\times ' + O.tex(r) + ' \\times ' + O.tex(r) +
                ') \\div 2 \\approx ' + O.tex(demi, 2)) + '.',
              pt(O.tex(W * H) + ' - ' + O.tex(demi, 2) + ' \\approx ' + O.tex(W * H - demi, 2)) +
                ', soit <b>' + fr(n1(W * H - demi)) + '</b> au dixième.']
      };
    }
  };

  function tire(rnd, sorte) {
    var W, H;
    if (sorte === 'L') {
      W = rnd.entier(5, 10); H = rnd.entier(4, 7);
      return { W: W, H: H, x: rnd.entier(2, W - 2), y: rnd.entier(1, H - 2) };
    }
    if (sorte === 'maison') {
      W = 2 * rnd.entier(2, 5); H = rnd.entier(2, 5);
      return { W: W, H: H, h: rnd.entier(2, 4), xa: rnd.choix([W / 2, W / 2, 1, W - 1]) };
    }
    if (sorte === 'cadre') {
      W = rnd.entier(6, 10); H = rnd.entier(4, 7);
      return { W: W, H: H, a: rnd.entier(2, W - 3), b: rnd.entier(1, H - 2) };
    }
    if (sorte === 'plus') return { W: rnd.entier(3, 8), H: 2 * rnd.entier(1, 3) };
    W = 2 * rnd.entier(3, 5); H = rnd.entier(3, 6);
    return { W: W, H: H, r: rnd.entier(1, Math.min(W / 2 - 1, H - 1)) };
  }

  /* Le dessin est à l'échelle. Les cotes sont posées à distance FIXE (en pixels)
     du bord qu'elles mesurent, quel que soit le grossissement : `o` dit de quel
     côté de leur point d'ancrage — g(auche), d(roite), h(aut), b(as).
     Avec `grille`, la figure est posée sur un quadrillage d'unité 1, sans cote. */
  var DECAL = { g: [-9, 5, 'end'], d: [9, 5, 'start'], h: [0, -9, 'middle'], b: [0, 21, 'middle'] };

  function dessin(f, unite, grille) {
    var xs = f.contour.map(function (p) { return p[0]; }), ys = f.contour.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs);
    var y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
    if (grille) { x0 -= 1; x1 += 1; y0 -= 1; y1 += 1; }
    var mx = grille ? 6 : 62, my = grille ? 6 : 34;            // marges, en pixels
    var Wp = 420, k = Math.min((Wp - 2 * mx) / (x1 - x0), 250 / (y1 - y0), grille ? 34 : 42);
    var Hp = Math.round((y1 - y0) * k) + 2 * my;
    function X(p) { return n1(Wp / 2 + (p[0] - (x0 + x1) / 2) * k); }
    function Y(p) { return n1(Hp / 2 - (p[1] - (y0 + y1) / 2) * k); }
    function XY(p) { return X(p) + ',' + Y(p); }

    var s = ['<svg viewBox="0 0 ' + Wp + ' ' + Hp + '" xmlns="http://www.w3.org/2000/svg" ' +
      'style="max-width:' + Wp + 'px;width:100%;height:auto;display:block;margin:0.7rem auto" ' +
      'role="img" aria-label="' + (grille ? 'Une figure sur un quadrillage.'
                                          : 'Une figure complexe et ses dimensions.') + '">'];
    var v;
    if (grille) {
      for (v = x0; v <= x1 + 1e-9; v++) {
        s.push('<line x1="' + X([v, 0]) + '" y1="' + Y([0, y0]) + '" x2="' + X([v, 0]) + '" y2="' +
               Y([0, y1]) + '" stroke="#cbd5e1" stroke-width="1"/>');
      }
      for (v = y0; v <= y1 + 1e-9; v++) {
        s.push('<line x1="' + X([x0, 0]) + '" y1="' + Y([0, v]) + '" x2="' + X([x1, 0]) + '" y2="' +
               Y([0, v]) + '" stroke="#cbd5e1" stroke-width="1"/>');
      }
    }
    s.push('<polygon points="' + f.contour.map(XY).join(' ') + '" fill="#bfdbfe" fill-opacity="0.55" ' +
           'stroke="' + (grille ? BLEU : ENCRE) + '" stroke-width="2.6" stroke-linejoin="round"/>');
    if (f.trou) {
      s.push('<polygon points="' + f.trou.map(XY).join(' ') + '" fill="#ffffff" stroke="' + ROUGE +
             '" stroke-width="2.2" stroke-linejoin="round"/>');
    }
    if (grille) { s.push('</svg>'); return s.join(''); }
    (f.tirets || []).forEach(function (t) {
      s.push('<line x1="' + X(t[0]) + '" y1="' + Y(t[0]) + '" x2="' + X(t[1]) + '" y2="' + Y(t[1]) +
             '" stroke="' + ENCRE + '" stroke-width="1.6" stroke-dasharray="5 5"/>');
    });
    f.cotes.forEach(function (c) {
      var d = DECAL[c.o];
      s.push('<text x="' + n1(X(c.p) + d[0]) + '" y="' + n1(Y(c.p) + d[1]) + '" font-size="15" ' +
             'font-weight="700" font-family="system-ui, sans-serif" fill="' + (c.c || ENCRE) +
             '" stroke="#fff" stroke-width="3.5" paint-order="stroke" text-anchor="' + d[2] + '">' +
             fr(c.t) + ' ' + unite + '</text>');
    });
    s.push('</svg>');
    return s.join('');
  }

  /* ===================================================================== */
  /* 1. Sur quadrillage                                                    */
  /* ===================================================================== */
  function qGrille(rnd, palier) {
    var sorte = palier === 1 ? 'L' : rnd.choix(['L', 'maison']);
    var d = tire(rnd, sorte), f;
    if (sorte === 'L') { d.W = Math.min(d.W, 8); d.H = Math.min(d.H, 6); d.x = Math.min(d.x, d.W - 2); d.y = Math.min(d.y, d.H - 2); }
    else { d.W = Math.min(d.W, 8); d.H = Math.min(d.H, 3); d.h = Math.min(d.h, 3); d.xa = Math.min(d.xa, d.W - 1); }
    f = FIGURES[sorte](d);
    return {
      enonce: 'Sur ce quadrillage, chaque carreau mesure <b>1 cm</b> de côté.' +
        dessin(f, '', true) +
        'Quelle est l\'<b>aire</b> de cette figure ?',
      type: 'nombre', reponse: f.aire, unite: 'cm²',
      etapes: ['Cette figure n\'a pas de formule : on la ramène à des figures simples, dont on ' +
               'lit les dimensions en comptant les carreaux.'].concat(f.add)
               .concat(f.sub || []).concat(['L\'aire vaut <b>' + fr(f.aire) + ' cm²</b>.']),
      indices: ['Découpe la figure en deux morceaux simples' +
                  (sorte === 'L' ? ' : deux rectangles.' : ' : un rectangle et un triangle.'),
                'Calcule l\'aire de chaque morceau, puis additionne.'],
      duree: 90
    };
  }

  /* ===================================================================== */
  /* 2. La longueur qui manque                                             */
  /* ===================================================================== */
  function qManque(rnd) {
    var d = tire(rnd, 'L'), f = FIGURES.L(d), vertical = rnd.booleen(0.5);
    var rep = vertical ? d.H - d.y : d.W - d.x;
    // le côté cherché : le petit côté vertical (ou horizontal) du coin rentrant
    f.cotes.push({ p: vertical ? [d.x, (d.y + d.H) / 2] : [(d.x + d.W) / 2, d.y],
                   t: 0, c: ROUGE, o: vertical ? 'd' : 'h' });
    var svg = dessin(f, 'cm').replace('>0 cm</text>', '>?</text>');
    return {
      enonce: 'Tous les angles de cette figure sont droits.' + svg +
        'Combien mesure le côté marqué d\'un <b style="color:' + ROUGE + '">?</b>',
      type: 'nombre', reponse: rep, unite: 'cm',
      etapes: [
        vertical
          ? 'Le côté gauche mesure ' + fr(d.H) + ' cm. À droite, il est fait de deux morceaux : ' +
            'celui de ' + fr(d.y) + ' cm et celui qu\'on cherche.'
          : 'Le côté du bas mesure ' + fr(d.W) + ' cm. En haut, il est fait de deux morceaux : ' +
            'celui de ' + fr(d.x) + ' cm et celui qu\'on cherche.',
        pt(vertical ? O.tex(d.H) + ' - ' + O.tex(d.y) + ' = \\mathbf{' + O.tex(rep) + '}'
                    : O.tex(d.W) + ' - ' + O.tex(d.x) + ' = \\mathbf{' + O.tex(rep) + '}') + ' cm',
        'C\'est cette longueur qu\'il faut trouver avant de calculer l\'aire d\'une figure en L.'
      ],
      indices: ['Les côtés ' + (vertical ? 'verticaux' : 'horizontaux') + ' de droite et de gauche ' +
                '(ou du haut et du bas) font la même longueur totale.',
                'Une soustraction suffit.'],
      duree: 50
    };
  }

  /* ===================================================================== */
  /* 3. L'aire d'une figure cotée                                          */
  /* ===================================================================== */
  function qCotee(rnd, palier) {
    var sorte = rnd.choix(palier <= 2 ? ['L', 'maison', 'cadre']
                        : palier === 3 ? ['L', 'maison', 'cadre', 'plus', 'moins']
                                       : ['cadre', 'plus', 'moins', 'maison']);
    var f = FIGURES[sorte](tire(rnd, sorte));
    var rond = !f.exact;
    return {
      enonce: (sorte === 'L' ? 'Tous les angles de cette figure sont droits.'
             : sorte === 'cadre' ? 'On a découpé un rectangle dans un rectangle : il reste la partie colorée.'
             : sorte === 'plus' ? 'Cette figure est formée d\'un rectangle et d\'un demi-disque.'
             : sorte === 'moins' ? 'On a retiré un demi-disque d\'un rectangle.'
             : 'Cette figure est formée d\'un rectangle et d\'un triangle.') +
        dessin(f, 'cm') + 'Calcule l\'<b>aire</b> de la partie colorée.' +
        (rond ? ' Donne l\'arrondi au <b>dixième</b> (π ≈ 3,14).' : ''),
      type: 'nombre', reponse: rond ? n1(f.aire) : f.aire, unite: 'cm²',
      tolerance: rond ? 0.1 : undefined,
      etapes: f.add.concat(f.sub || []).concat(['L\'aire vaut ' + (rond ? 'environ ' : '') + '<b>' +
        fr(rond ? n1(f.aire) : f.aire) + ' cm²</b>.']),
      indices: [sorte === 'cadre' || sorte === 'moins'
                  ? 'Quelque chose a été retiré : quelle opération faut-il faire ?'
                  : 'Découpe la figure en morceaux dont tu connais la formule.',
                rond ? 'Le demi-disque vaut la moitié d\'un disque : (π × rayon × rayon) ÷ 2. ' +
                       'Attention, la figure donne le diamètre.'
                     : 'Vérifie que tu as toutes les longueurs : l\'une d\'elles se déduit peut-être ' +
                       'par une soustraction.'],
      duree: rond ? 150 : 110
    };
  }

  /* ===================================================================== */
  /* 4. Quel calcul donne l'aire ?                                         */
  /* ===================================================================== */
  function qStrategie(rnd) {
    var d, f, choix = [], ok = false;
    for (var i = 0; i < 60 && !ok; i++) {
      d = tire(rnd, 'L'); f = FIGURES.L(d);
      var W = d.W, H = d.H, x = d.x, y = d.y;
      var bons = [W + ' × ' + y + ' + ' + x + ' × ' + (H - y),
                  W + ' × ' + H + ' − ' + (W - x) + ' × ' + (H - y)];
      var faux = [
        { t: W + ' × ' + H, v: W * H, d: 'C\'est l\'aire du grand rectangle : le coin vide est compté.' },
        { t: W + ' × ' + y + ' + ' + x + ' × ' + H, v: W * y + x * H,
          d: 'La partie commune aux deux rectangles est comptée <b>deux fois</b>.' },
        { t: W + ' × ' + H + ' − ' + x + ' × ' + y, v: W * H - x * y,
          d: 'On retire un rectangle de ' + x + ' sur ' + y + ' : ce ne sont pas les dimensions du ' +
             'coin vide, qui mesure ' + (W - x) + ' sur ' + (H - y) + '.' },
        { t: '(' + W + ' + ' + x + ') × (' + H + ' + ' + y + ')', v: (W + x) * (H + y),
          d: 'Additionner des longueurs qui ne sont pas bout à bout ne donne rien.' }
      ].filter(function (c) { return c.v !== f.aire; });
      var vus = {}, uniques = [];
      faux.forEach(function (c) { if (!vus[c.v]) { vus[c.v] = 1; uniques.push(c); } });
      if (uniques.length >= 3) {
        ok = true;
        choix = rnd.melange([{ t: rnd.choix(bons), ok: true }]
          .concat(rnd.melange(uniques).slice(0, 3)));
      }
    }
    if (!ok) return qCotee(rnd, 2);
    return {
      enonce: 'Tous les angles de cette figure sont droits.' + dessin(f, 'cm') +
        'Quel calcul donne son <b>aire</b>, en cm² ?',
      type: 'qcm',
      choix: choix.map(function (c) { return c.t; }),
      correct: choix.map(function (c) { return !!c.ok; }).indexOf(true),
      etapes: f.add.concat(f.sub).concat(
        choix.filter(function (c) { return !c.ok; }).map(function (c) { return '✘ ' + c.t + ' — ' + c.d; })),
      indices: ['Deux chemins sont possibles : deux rectangles qu\'on additionne, ou le grand ' +
                'rectangle moins le coin vide.',
                'Vérifie chaque longueur utilisée : est-elle écrite sur la figure, ou faut-il la ' +
                'calculer ?'],
      duree: 90
    };
  }

  /* ===================================================================== */
  /* 5. Convertir des aires                                                */
  /* ===================================================================== */
  var UNITES = ['m²', 'dm²', 'cm²'];
  var OBJETS = ['Une terrasse', 'Un tapis', 'Une affiche', 'Un jardin', 'Une table', 'Une fenêtre'];

  function qConversion(rnd, palier) {
    var i = rnd.entier(0, 1), j = palier >= 3 ? rnd.entier(i + 1, 2) : i + 1;
    var facteur = Math.pow(100, j - i);
    var petit = rnd.booleen(0.5);                 // vers la plus petite unité ?
    var v = palier >= 3 && rnd.booleen(0.5) ? rnd.entier(11, 95) / 10 : rnd.entier(2, 40);
    var depart = petit ? v : Math.round(v * facteur), arrivee = petit ? Math.round(v * facteur) : v;
    var u0 = UNITES[petit ? i : j], u1 = UNITES[petit ? j : i];
    return {
      enonce: rnd.choix(OBJETS) + ' a une aire de <b>' + grand(depart) + ' ' + u0 + '</b>. ' +
        'Exprime cette aire en <b>' + u1 + '</b>.',
      type: 'nombre', reponse: arrivee, unite: u1,
      etapes: [
        'Pour les <b>aires</b>, on passe d\'une unité à la suivante en multipliant ou en divisant ' +
          'par <b>100</b> (et non par 10) : un carré de 1 m de côté contient 10 × 10 = 100 carrés ' +
          'de 1 dm de côté.',
        (j - i === 2 ? 'De m² à cm² il y a deux rangs : 100 × 100 = ' + grand(10000) + '.'
                     : 'De ' + UNITES[i] + ' à ' + UNITES[j] + ' il y a un rang : 100.'),
        petit ? 'On va vers une unité plus petite : il en faut davantage, on <b>multiplie</b>.'
              : 'On va vers une unité plus grande : il en faut moins, on <b>divise</b>.',
        pt(O.tex(depart) + (petit ? ' \\times ' : ' \\div ') + O.tex(facteur) + ' = \\mathbf{' +
           O.tex(arrivee) + '}') + ' ' + u1
      ],
      indices: ['Combien de ' + UNITES[i + 1] + ' dans 1 ' + UNITES[i] + ' ? Ce n\'est pas 10.',
                'Vers une unité plus petite, le nombre grandit.'],
      duree: 60
    };
  }

  /* ===================================================================== */
  /* 6. Le carrelage                                                       */
  /* ===================================================================== */
  function qCarrelage(rnd, palier) {
    var c = rnd.choix([20, 25, 50]);              // côté du carreau, en cm
    var enL = palier >= 4 || rnd.booleen(0.4);
    var d = enL ? tire(rnd, 'L') : { W: rnd.entier(3, 8), H: rnd.entier(2, 5) };
    var f = enL ? FIGURES.L(d) : null;
    var m2 = enL ? f.aire : d.W * d.H;
    var cm2 = m2 * 10000, nb = cm2 / (c * c);
    return {
      enonce: (enL ? 'Voici le plan d\'une pièce ; tous ses angles sont droits.' + dessin(f, 'm')
                   : 'Une pièce rectangulaire mesure ' + pt(d.W) + ' m sur ' + pt(d.H) + ' m. ') +
        'On la recouvre de carreaux carrés de <b>' + c + ' cm</b> de côté, sans les couper. ' +
        'Combien de carreaux faut-il ?',
      type: 'nombre', reponse: nb, unite: 'carreaux',
      etapes: (enL ? f.add : ['Aire de la pièce : ' + pt(d.W + ' \\times ' + d.H + ' = ' + m2) + '.'])
        .concat([
          'La pièce mesure <b>' + fr(m2) + ' m²</b>. Un carreau mesure ' +
            pt(c + ' \\times ' + c + ' = ' + O.tex(c * c)) + ' cm².',
          'Les deux aires doivent être dans la <b>même unité</b>. ' +
            pt('1\\ \\text{m}^2 = 100 \\times 100 = 10\\,000\\ \\text{cm}^2') + ', donc ' +
            fr(m2) + ' m² = <b>' + grand(cm2) + ' cm²</b>.',
          '✘ ' + fr(m2) + ' m² = ' + grand(m2 * 100) + ' cm² est l\'erreur classique : par 100, on ' +
            'obtient des dm².',
          pt(O.tex(cm2) + ' \\div ' + O.tex(c * c) + ' = \\mathbf{' + nb + '}') + ' carreaux.'
        ]),
      indices: ['Calcule l\'aire de la pièce et celle d\'un carreau, puis mets-les dans la même unité.',
                '1 m² = ' + grand(10000) + ' cm².'],
      duree: 180
    };
  }

  /* ===================================================================== */
  /* 7. Le mur à peindre                                                   */
  /* ===================================================================== */
  function qMur(rnd) {
    var L = rnd.entier(3, 6), h = rnd.choix([2, 2.5, 3]);
    var a = rnd.choix([80, 100, 120, 150]), b = rnd.choix(h > 2 ? [100, 120, 200] : [100, 120]);   // en cm
    var quoi = b === 200 ? 'une porte' : 'une fenêtre';
    var trou = a * b / 10000, aire = L * h - trou;
    return {
      enonce: 'Un mur rectangulaire mesure ' + pt(O.tex(L)) + ' m de long et ' + pt(O.tex(h)) +
        ' m de haut. Il est percé d\'' + quoi + ' de ' + pt(a) + ' cm sur ' + pt(b) + ' cm.<br>' +
        'Quelle est l\'aire à peindre, en <b>m²</b> ?',
      type: 'nombre', reponse: Math.round(aire * 100) / 100, unite: 'm²',
      etapes: [
        'On retire l\'aire de l\'ouverture à celle du mur : c\'est une <b>soustraction</b>. Mais ' +
          'le mur est en mètres et l\'ouverture en centimètres.',
        'On convertit d\'abord les longueurs : ' + pt(a + '\\ \\text{cm} = ' + O.tex(a / 100) +
          '\\ \\text{m}') + ' et ' + pt(b + '\\ \\text{cm} = ' + O.tex(b / 100) + '\\ \\text{m}') + '.',
        'Mur : ' + pt(O.tex(L) + ' \\times ' + O.tex(h) + ' = ' + O.tex(L * h)) + ' m². Ouverture : ' +
          pt(O.tex(a / 100) + ' \\times ' + O.tex(b / 100) + ' = ' + O.tex(trou)) + ' m².',
        pt(O.tex(L * h) + ' - ' + O.tex(trou) + ' = \\mathbf{' + O.tex(Math.round(aire * 100) / 100) +
           '}') + ' m²',
        'Autre chemin : ' + pt(a + ' \\times ' + b + ' = ' + O.tex(a * b)) + ' cm², puis on divise ' +
          'par ' + grand(10000) + ' pour passer en m² : ' + fr(trou) + ' m².'
      ],
      indices: ['Mets toutes les longueurs en mètres avant de calculer.',
                'Aire du mur moins aire de l\'ouverture.'],
      duree: 150
    };
  }

  /* ===================================================================== */
  MathsExos.register({
    id: 'aire-figures-complexes', competence: 'aire-figures-complexes', level: '5eme',
    titre: 'Aire d\'une figure complexe', paliers: 4,

    genere: function (rnd, palier) {
      var quoi = rnd.choix(
        palier === 1 ? ['grille', 'grille', 'manque', 'strategie', 'cotee'] :
        palier === 2 ? ['grille', 'cotee', 'cotee', 'strategie', 'manque', 'conversion'] :
        palier === 3 ? ['cotee', 'cotee', 'strategie', 'conversion', 'carrelage', 'mur'] :
                       ['cotee', 'cotee', 'conversion', 'carrelage', 'mur']);

      if (quoi === 'grille') return qGrille(rnd, palier);
      if (quoi === 'manque') return qManque(rnd);
      if (quoi === 'strategie') return qStrategie(rnd);
      if (quoi === 'conversion') return qConversion(rnd, palier);
      if (quoi === 'carrelage') return qCarrelage(rnd, palier);
      if (quoi === 'mur') return qMur(rnd);
      return qCotee(rnd, palier);
    }
  });

})();
