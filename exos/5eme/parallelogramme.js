/*
 * parallelogramme — propriétés et aire du parallélogramme (leçon 5ème « Le
 * parallélogramme : propriétés et aire »).
 *
 * Les exercices suivent les deux volets de la leçon.
 *
 * Volet « propriétés » — tout vient de ce que le parallélogramme a un centre de
 * symétrie, le point où ses diagonales se coupent :
 *   longueur     côtés opposés de même longueur, diagonales coupées en leur
 *                milieu, périmètre — dans les deux sens ;
 *   sommet       sur un quadrillage, on donne A, B et C : où est D ? C'est le
 *                geste de la leçon (« D se place tout seul »). Les leurres ne
 *                sont pas au hasard : ce sont les quatrièmes sommets des DEUX
 *                AUTRES parallélogrammes qu'on peut bâtir sur A, B et C, ceux
 *                dont les sommets ne se suivent pas dans l'ordre A, B, C, D ;
 *   particulier  un parallélogramme avec une propriété en plus : rectangle,
 *                losange, carré… ou rien de plus, quand la propriété ajoutée
 *                est déjà vraie pour tous les parallélogrammes ;
 *   vf           vrai ou faux.
 *
 * Volet « aire » — le piège du chapitre est de multiplier les deux côtés :
 *   grille       l'aire lue sur un quadrillage, base et hauteur à compter ;
 *   aire         une figure cotée. Dès le palier 2 le CÔTÉ PENCHÉ est coté lui
 *                aussi : il ne sert à rien, et il faut le savoir ;
 *   inverse      on connaît l'aire et la base (ou la hauteur), on cherche
 *                l'autre ;
 *   deuxHauteurs un parallélogramme a deux bases et deux hauteurs, et l'aire
 *                est la même des deux façons ;
 *   triangle     une diagonale coupe le parallélogramme en deux triangles de
 *                même aire.
 *
 * Les figures cotées sont À L'ÉCHELLE : le côté penché est l'hypoténuse d'un
 * vrai triangle rectangle (triplets 3-4-5, 5-12-13…), sans quoi la cote
 * affichée contredirait le dessin.
 */
(function () {
  'use strict';
  var O = ExosOutils;
  var R = RepereOutils;

  var BLEU = '#2563eb', VIOLET = '#7c3aed', ORANGE = '#ea580c', VERT = '#059669';
  var ENCRE = '#334155', GRIS = '#64748b';

  function pt(s) { return '\\(' + s + '\\)'; }
  function n1(v) { return Math.round(v * 10) / 10; }
  function cm(v) { return O.fr(v) + ' cm'; }

  function texte(x, y, t, col, taille) {
    return '<text x="' + n1(x) + '" y="' + n1(y) + '" font-size="' + (taille || 15) +
           '" font-weight="700" font-family="system-ui, sans-serif" fill="' + col +
           '" stroke="#fff" stroke-width="3.5" paint-order="stroke" text-anchor="middle">' +
           t + '</text>';
  }
  function trait(p, q, col, ep, dash) {
    return '<line x1="' + n1(p[0]) + '" y1="' + n1(p[1]) + '" x2="' + n1(q[0]) + '" y2="' +
           n1(q[1]) + '" stroke="' + col + '" stroke-width="' + ep + '"' +
           (dash ? ' stroke-dasharray="6 5"' : '') + ' stroke-linecap="round"/>';
  }

  /* ===================================================================== */
  /* La figure : un parallélogramme ABCD posé sur sa base [AB]             */
  /* ===================================================================== */
  /*
   * o = {
   *   b, h, d : la base, la hauteur, et le décalage du côté d'en haut (0 < d < b) ;
   *   miroir  : true pour pencher la figure de l'autre côté ;
   *   base, haut, cote : les textes des trois cotes (absent = pas de cote).
   *             Sans `haut`, la hauteur n'est pas tracée du tout ;
   *   diagonales : true pour tracer [AC], [BD] et leur point d'intersection O ;
   *   moitie  : true pour colorer le triangle bâti sur la base et la hauteur.
   * }
   * La hauteur part toujours du sommet d'en haut dont le pied tombe SUR la base.
   */
  function figure(o) {
    var W = 420, H = 250, b = o.b, h = o.h, d = o.d, larg = b + d;
    var k = Math.min((W - 130) / larg, (H - 100) / h, 44);
    var x0 = (W - larg * k) / 2, y0 = (H + h * k) / 2 + 2;
    var s = o.miroir ? -1 : 1;
    function P(x, y) { return [x0 + (o.miroir ? larg - x : x) * k, y0 - y * k]; }

    // Sans miroir : A(0;0) B(b;0) C(b+d;h) D(d;h). Avec : la même figure vue
    // dans une glace, renommée pour que [AB] reste la base, A à gauche.
    var A = o.miroir ? P(b, 0) : P(0, 0), B = o.miroir ? P(0, 0) : P(b, 0);
    var C = o.miroir ? P(d, h) : P(b + d, h), D = o.miroir ? P(b + d, h) : P(d, h);
    var S = P(d, h), pied = P(d, 0), coin = P(0, 0);       // sommet et pied de la hauteur
    function XY(p) { return n1(p[0]) + ',' + n1(p[1]); }

    var svg = ['<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg" ' +
      'style="max-width:' + W + 'px;width:100%;height:auto;display:block;margin:0.7rem auto" ' +
      'role="img" aria-label="Un parallélogramme ABCD posé sur sa base [AB].">'];

    svg.push('<polygon points="' + [A, B, C, D].map(XY).join(' ') + '" fill="' + BLEU +
             '" fill-opacity="0.12" stroke="' + BLEU + '" stroke-width="2.6" ' +
             'stroke-linejoin="round"/>');

    if (o.moitie) {
      var autre = o.miroir ? A : B;                        // l'autre bout de la base
      svg.push('<path d="M ' + XY(coin) + ' L ' + XY(autre) + ' L ' + XY(S) + ' Z" fill="' +
               ORANGE + '" fill-opacity="0.25" stroke="' + ORANGE + '" stroke-width="2.4" ' +
               'stroke-linejoin="round"/>');
    }

    if (o.diagonales) {
      svg.push(trait(A, C, VIOLET, 2.2), trait(B, D, VIOLET, 2.2));
      var c = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
      svg.push('<circle cx="' + n1(c[0]) + '" cy="' + n1(c[1]) + '" r="4.5" fill="' + VERT + '"/>');
      svg.push(texte(c[0], c[1] + 22, 'O', VERT, 16));
    }

    if (o.haut) {
      svg.push(trait(S, pied, ORANGE, 2.4, true));
      // le codage de l'angle droit, du côté où la base laisse de la place
      var e = 10;
      svg.push('<polyline points="' + n1(pied[0] + s * e) + ',' + n1(pied[1]) + ' ' +
               n1(pied[0] + s * e) + ',' + n1(pied[1] - e) + ' ' + n1(pied[0]) + ',' +
               n1(pied[1] - e) + '" fill="none" stroke="' + ORANGE + '" stroke-width="2"/>');
    }

    // Les cotes, toujours écrites dans le même ordre : base, hauteur, côté.
    if (o.base) svg.push(texte((A[0] + B[0]) / 2, y0 + 22, o.base, BLEU, 15));
    if (o.haut) {
      // Dans le triangle coloré, la cote se range du côté le plus large, et
      // près de la base : plus haut, les côtés du triangle se resserrent sur
      // la hauteur et lui passeraient dessus.
      var cote = o.moitie && d > b - d ? -s : s;
      var ou = o.moitie ? pied[1] - 0.22 * h * k : (S[1] + pied[1]) / 2;
      svg.push(texte(pied[0] + cote * 32, ou + 5, o.haut, ORANGE, 15));
    }
    if (o.cote) {
      svg.push(texte((coin[0] + S[0]) / 2 - s * 34, (coin[1] + S[1]) / 2 + 5, o.cote, GRIS, 15));
    }

    svg.push(texte(A[0] - 11, A[1] + 19, 'A', ENCRE, 16), texte(B[0] + 11, B[1] + 19, 'B', ENCRE, 16),
             texte(C[0] + 11, C[1] - 8, 'C', ENCRE, 16), texte(D[0] - 11, D[1] - 8, 'D', ENCRE, 16));
    svg.push('</svg>');
    return svg.join('');
  }

  /* Décalage, hauteur, côté penché : de vrais triangles rectangles. */
  var TRIPLETS = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13]];
  var TRIPLETS_DEC = [[1.5, 2, 2.5], [2, 1.5, 2.5], [4.5, 6, 7.5], [2.5, 6, 6.5]];

  function dimensions(rnd, palier) {
    var t = rnd.choix(palier >= 3 ? TRIPLETS.concat(TRIPLETS_DEC) : TRIPLETS);
    var b = t[0] + rnd.entier(2, 6) + (palier >= 3 && rnd.booleen(0.4) ? 0.5 : 0);
    return { d: t[0], h: t[1], c: t[2], b: b, miroir: rnd.booleen(0.5) };
  }

  /* ===================================================================== */
  /* 1. L'aire, lue sur un quadrillage                                     */
  /* ===================================================================== */
  function qGrille(rnd, palier) {
    var x = rnd.entier(-4, -1), y = rnd.entier(-3, 0);
    var b = rnd.entier(3, 6), h = rnd.entier(2, 4);
    var d = rnd.choix([-2, -1, 1, 2, 3]);
    var A = [x, y], B = [x + b, y], C = [x + b + d, y + h], D = [x + d, y + h];
    // la hauteur part du sommet dont le pied tombe sur la base
    var S = d > 0 && d <= b ? D : C, pied = [S[0], y];
    var guide = palier === 1;

    return {
      enonce: 'Sur ce quadrillage, chaque carreau mesure <b>1 cm</b> de côté.' +
        R.repere({
          polygones: [{ pts: [A, B, C, D], couleur: BLEU }],
          segments: guide ? [{ de: S, a: pied, couleur: ORANGE, dash: true, ep: 2.4 }] : []
        }) +
        'Quelle est l\'<b>aire</b> de ce parallélogramme ?',
      type: 'nombre', reponse: b * h, unite: 'cm²',
      etapes: [
        'L\'aire d\'un parallélogramme vaut <b>base × hauteur</b>.',
        'La <b>base</b> est le côté horizontal : on compte <b>' + b + '</b> carreaux, donc ' +
          b + ' cm.',
        'La <b>hauteur</b> est l\'écart entre les deux côtés horizontaux, mesuré ' +
          '<b>perpendiculairement</b> : <b>' + h + '</b> carreaux, donc ' + h + ' cm. ' +
          'On ne mesure pas le côté penché.',
        pt('\\mathcal{A} = ' + b + ' \\times ' + h + ' = \\mathbf{' + (b * h) + '}') + ' cm²',
        'On peut le vérifier : en découpant le triangle qui dépasse d\'un côté et en le ' +
          'faisant glisser de l\'autre, on obtient un rectangle de ' + b + ' cm sur ' + h + ' cm.'
      ],
      indices: [
        'Compte les carreaux de la base, puis ceux de la hauteur — tout droit, d\'un côté ' +
          'horizontal à l\'autre.',
        'Aire = base × hauteur. Le côté penché ne sert pas.'
      ],
      duree: 60
    };
  }

  /* ===================================================================== */
  /* 2. L'aire sur une figure cotée                                        */
  /* ===================================================================== */
  function qAire(rnd, palier) {
    var m = dimensions(rnd, palier);
    var piege = palier >= 2;
    var aire = m.b * m.h;

    var etapes = [
      'L\'aire d\'un parallélogramme vaut <b>base × hauteur</b>, et la hauteur est ' +
        '<b>perpendiculaire</b> à la base.',
      'Ici la base ' + pt('[AB]') + ' mesure <b>' + cm(m.b) + '</b>. La hauteur est le ' +
        'segment en pointillés, celui qui porte le codage de l\'angle droit : <b>' +
        cm(m.h) + '</b>.'
    ];
    if (piege) {
      etapes.push('✘ Le côté penché de ' + cm(m.c) + ' ne sert pas ici : ' +
        pt(O.tex(m.b) + ' \\times ' + O.tex(m.c) + ' = ' + O.tex(m.b * m.c)) +
        ' cm² serait l\'aire d\'un <b>rectangle</b> ayant ces deux côtés, plus grand que ' +
        'le parallélogramme.');
    }
    etapes.push(pt('\\mathcal{A} = ' + O.tex(m.b) + ' \\times ' + O.tex(m.h) + ' = \\mathbf{' +
      O.tex(aire) + '}') + ' cm²');

    return {
      enonce: pt('ABCD') + ' est un parallélogramme.' +
        figure({ b: m.b, h: m.h, d: m.d, miroir: m.miroir, base: cm(m.b), haut: cm(m.h),
                 cote: piege ? cm(m.c) : null }) +
        'Calcule son <b>aire</b>.',
      type: 'nombre', reponse: aire, unite: 'cm²',
      etapes: etapes,
      indices: [
        'Repère la base et la <b>hauteur</b> : la hauteur est le segment perpendiculaire à ' +
          'la base, codé par un angle droit.',
        piege ? 'Trois longueurs sont écrites, mais la formule n\'en utilise que deux : ' +
                'base × hauteur.'
              : 'Aire = base × hauteur.'
      ],
      duree: 60
    };
  }

  /* ===================================================================== */
  /* 3. À l'envers : retrouver la hauteur ou la base                       */
  /* ===================================================================== */
  function qInverse(rnd, palier) {
    var b = rnd.entier(4, 12), h = rnd.entier(3, 9);
    if (palier >= 4 && rnd.booleen(0.5)) h += 0.5;
    var aire = b * h, chercheH = rnd.booleen(0.5);
    var connu = chercheH ? b : h, rep = chercheH ? h : b;

    return {
      enonce: 'Un parallélogramme a une aire de ' + pt(O.tex(aire)) + ' cm².<br>' +
        (chercheH ? 'Sa base mesure ' + pt(O.tex(b)) + ' cm. Combien mesure la ' +
                    '<b>hauteur</b> relative à cette base ?'
                  : 'La hauteur relative à l\'une de ses bases mesure ' + pt(O.tex(h)) +
                    ' cm. Combien mesure cette <b>base</b> ?'),
      type: 'nombre', reponse: rep, unite: 'cm',
      etapes: [
        'On part de la formule : ' + pt('\\mathcal{A} = \\text{base} \\times \\text{hauteur}') + '.',
        'Ici : ' + (chercheH
          ? pt(O.tex(aire) + ' = ' + O.tex(b) + ' \\times \\text{hauteur}')
          : pt(O.tex(aire) + ' = \\text{base} \\times ' + O.tex(h))) +
          '. On cherche le nombre qui, multiplié par ' + O.fr(connu) + ', donne ' +
          O.fr(aire) + ' : c\'est une <b>division</b>.',
        pt((chercheH ? '\\text{hauteur}' : '\\text{base}') + ' = ' + O.tex(aire) + ' \\div ' +
           O.tex(connu) + ' = \\mathbf{' + O.tex(rep) + '}') + ' cm',
        'Vérification : ' + pt(O.tex(b) + ' \\times ' + O.tex(h) + ' = ' + O.tex(aire)) + ' ✔'
      ],
      indices: [
        'Écris la formule de l\'aire et remplace ce que tu connais.',
        'Il manque un facteur d\'une multiplication : on le retrouve par une division.'
      ],
      duree: 70
    };
  }

  /* ===================================================================== */
  /* 4. Deux bases, deux hauteurs, une seule aire                          */
  /* ===================================================================== */
  function qDeuxHauteurs(rnd) {
    // AB × h1 = BC × h2. Une hauteur est toujours plus courte que l'autre côté
    // (c'est le plus court chemin entre deux droites parallèles) : on écarte
    // les tirages qui dessineraient un parallélogramme impossible.
    var a, h1, c, h2, ok = false;
    for (var essai = 0; essai < 300 && !ok; essai++) {
      a = rnd.entier(6, 15); h1 = rnd.entier(3, 9); c = rnd.entier(5, 14);
      h2 = a * h1 / c;
      ok = c !== a && h1 < c && h2 < a && h2 !== h1 && h2 === Math.round(h2 * 2) / 2;
    }
    if (!ok) { a = 12; h1 = 5; c = 10; h2 = 6; }
    var aire = a * h1;

    return {
      enonce: pt('ABCD') + ' est un parallélogramme : ' + pt('AB = ' + O.tex(a)) + ' cm et ' +
        pt('BC = ' + O.tex(c)) + ' cm.<br>La hauteur relative à la base ' + pt('[AB]') +
        ' mesure ' + pt(O.tex(h1)) + ' cm.<br>Combien mesure la hauteur relative à la base ' +
        pt('[BC]') + ' ?',
      type: 'nombre', reponse: h2, unite: 'cm',
      etapes: [
        'N\'importe quel côté peut servir de base, à condition de prendre la hauteur ' +
          '<b>qui va avec</b>. L\'aire, elle, ne change pas.',
        'Avec la base ' + pt('[AB]') + ' : ' + pt('\\mathcal{A} = ' + O.tex(a) + ' \\times ' +
          O.tex(h1) + ' = ' + O.tex(aire)) + ' cm².',
        'Avec la base ' + pt('[BC]') + ' : ' + pt(O.tex(aire) + ' = ' + O.tex(c) +
          ' \\times \\text{hauteur}') + '.',
        pt('\\text{hauteur} = ' + O.tex(aire) + ' \\div ' + O.tex(c) + ' = \\mathbf{' +
           O.tex(h2) + '}') + ' cm'
      ],
      indices: [
        'Commence par calculer l\'aire, avec la base et la hauteur que tu connais.',
        'La même aire s\'écrit aussi ' + pt('BC \\times \\text{l\'autre hauteur}') + '.'
      ],
      duree: 90
    };
  }

  /* ===================================================================== */
  /* 5. Le triangle, moitié du parallélogramme                             */
  /* ===================================================================== */
  function qTriangle(rnd, palier) {
    if (rnd.booleen(0.4)) {
      var t = rnd.entier(6, 40) + (palier >= 4 && rnd.booleen(0.5) ? 0.5 : 0);
      return {
        enonce: pt('ABCD') + ' est un parallélogramme. Le triangle ' + pt('ABD') +
          ' a une aire de ' + pt(O.tex(t)) + ' cm².<br>Quelle est l\'aire du ' +
          'parallélogramme ' + pt('ABCD') + ' ?',
        type: 'nombre', reponse: 2 * t, unite: 'cm²',
        etapes: [
          'La diagonale ' + pt('[BD]') + ' partage le parallélogramme en deux triangles, ' +
            pt('ABD') + ' et ' + pt('CDB') + '.',
          'Le demi-tour autour du centre du parallélogramme envoie l\'un sur l\'autre : ' +
            'ils sont <b>superposables</b>, donc ils ont la même aire.',
          'Le parallélogramme vaut donc <b>deux fois</b> le triangle : ' +
            pt('2 \\times ' + O.tex(t) + ' = \\mathbf{' + O.tex(2 * t) + '}') + ' cm²'
        ],
        indices: [
          'Trace la diagonale ' + pt('[BD]') + ' : combien de triangles obtiens-tu, et ' +
            'que peux-tu dire d\'eux ?',
          'Les deux triangles ont la même aire.'
        ],
        duree: 50
      };
    }

    // La moitié de l'aire doit rester un nombre qu'on écrit sans peine : on
    // retire tant qu'elle demande plus de deux décimales (6,5 × 1,5 ÷ 2 = 4,875).
    // On écarte aussi les figures hautes et étroites (hauteur 12) : le triangle
    // y est si serré que la cote de la hauteur n'a plus la place de s'écrire.
    function refuse(z) { return (z.b * z.h * 50) % 1 !== 0 || z.h > 8; }
    var m = dimensions(rnd, palier);
    for (var essai = 0; essai < 60 && refuse(m); essai++) m = dimensions(rnd, palier);
    if (refuse(m)) m = { d: 3, h: 4, c: 5, b: 8, miroir: false };
    var nom = m.miroir ? 'ABC' : 'ABD', diag = m.miroir ? '[AC]' : '[BD]';
    var aire = m.b * m.h;
    return {
      enonce: pt('ABCD') + ' est un parallélogramme.' +
        figure({ b: m.b, h: m.h, d: m.d, miroir: m.miroir, base: cm(m.b), haut: cm(m.h),
                 moitie: true }) +
        'Calcule l\'aire du <b>triangle</b> ' + pt(nom) + ', coloré en orange.',
      type: 'nombre', reponse: aire / 2, unite: 'cm²',
      etapes: [
        'La diagonale ' + pt(diag) + ' partage le parallélogramme en deux triangles ' +
          '<b>superposables</b> : le triangle ' + pt(nom) + ' en est la <b>moitié</b>.',
        'Aire du parallélogramme : ' + pt(O.tex(m.b) + ' \\times ' + O.tex(m.h) + ' = ' +
          O.tex(aire)) + ' cm².',
        'Aire du triangle : ' + pt(O.tex(aire) + ' \\div 2 = \\mathbf{' + O.tex(aire / 2) + '}') +
          ' cm²',
        'C\'est la formule du triangle : ' +
          pt('\\dfrac{\\text{base} \\times \\text{hauteur}}{2}') + '.'
      ],
      indices: [
        'Le triangle orange est la moitié du parallélogramme.',
        'Calcule d\'abord base × hauteur, puis divise par 2.'
      ],
      duree: 70
    };
  }

  /* ===================================================================== */
  /* 6. Côtés, diagonales, périmètre                                       */
  /* ===================================================================== */
  function qLongueur(rnd, palier) {
    var demi = palier >= 3 && rnd.booleen(0.4) ? 0.5 : 0;
    var a = rnd.entier(5, 12) + demi, c = rnd.entier(3, 9);
    if (c === a) c -= 1;
    var quoi = rnd.choix(
      palier === 1 ? ['cote', 'cote', 'diag'] :
      palier === 2 ? ['cote', 'perimetre', 'diag', 'diag'] :
      palier === 3 ? ['perimetre', 'diag', 'perimInv'] :
                     ['perimInv', 'perimInv', 'diag']);
    var intro = pt('ABCD') + ' est un parallélogramme' +
      (quoi === 'diag' ? ' de centre ' + pt('O') : '') + '. Le schéma n\'est pas à l\'échelle.' +
      figure({ b: 6, h: 3, d: 2, diagonales: quoi === 'diag' });

    if (quoi === 'cote') {
      var versCD = rnd.booleen(0.5);
      return {
        enonce: intro + 'On sait que ' + pt('AB = ' + O.tex(a)) + ' cm et ' +
          pt('BC = ' + O.tex(c)) + ' cm. Combien mesure ' + pt(versCD ? 'CD' : 'AD') + ' ?',
        type: 'nombre', reponse: versCD ? a : c, unite: 'cm',
        etapes: [
          'Dans un parallélogramme, les <b>côtés opposés</b> ont la même longueur.',
          'Le côté opposé à ' + pt(versCD ? '[CD]' : '[AD]') + ' est ' +
            pt(versCD ? '[AB]' : '[BC]') + ' : ils sont l\'un en face de l\'autre, sans ' +
            'sommet commun.',
          pt((versCD ? 'CD = AB' : 'AD = BC') + ' = \\mathbf{' + O.tex(versCD ? a : c) + '}') + ' cm'
        ],
        indices: [
          'Cherche le côté qui est <b>en face</b> de ' + pt(versCD ? '[CD]' : '[AD]') + '.',
          'Les côtés opposés d\'un parallélogramme ont la même longueur.'
        ],
        duree: 40
      };
    }

    if (quoi === 'perimetre') {
      return {
        enonce: intro + 'On sait que ' + pt('AB = ' + O.tex(a)) + ' cm et ' +
          pt('BC = ' + O.tex(c)) + ' cm. Calcule le <b>périmètre</b> de ' + pt('ABCD') + '.',
        type: 'nombre', reponse: 2 * (a + c), unite: 'cm',
        etapes: [
          'Les côtés opposés ont la même longueur : ' + pt('CD = AB = ' + O.tex(a)) +
            ' cm et ' + pt('AD = BC = ' + O.tex(c)) + ' cm.',
          'Le périmètre fait le tour : deux côtés de ' + cm(a) + ' et deux côtés de ' + cm(c) + '.',
          pt('2 \\times (' + O.tex(a) + ' + ' + O.tex(c) + ') = 2 \\times ' + O.tex(a + c) +
             ' = \\mathbf{' + O.tex(2 * (a + c)) + '}') + ' cm'
        ],
        indices: [
          'Tu connais deux côtés ; les deux autres leur sont égaux.',
          'Additionne les quatre côtés.'
        ],
        duree: 55
      };
    }

    if (quoi === 'perimInv') {
      var per = 2 * (a + c);
      return {
        enonce: pt('ABCD') + ' est un parallélogramme de périmètre ' + pt(O.tex(per)) +
          ' cm, et ' + pt('AB = ' + O.tex(a)) + ' cm. Combien mesure ' + pt('BC') + ' ?',
        type: 'nombre', reponse: c, unite: 'cm',
        etapes: [
          'Les côtés opposés ont la même longueur : le périmètre vaut ' +
            pt('2 \\times (AB + BC)') + '.',
          'Donc ' + pt('AB + BC') + ' est la <b>moitié</b> du périmètre : ' +
            pt(O.tex(per) + ' \\div 2 = ' + O.tex(a + c)) + ' cm.',
          pt('BC = ' + O.tex(a + c) + ' - ' + O.tex(a) + ' = \\mathbf{' + O.tex(c) + '}') + ' cm',
          'Vérification : ' + pt('2 \\times (' + O.tex(a) + ' + ' + O.tex(c) + ') = ' +
            O.tex(per)) + ' ✔'
        ],
        indices: [
          'Le tour complet, c\'est deux fois ' + pt('AB + BC') + '.',
          'Coupe le périmètre en deux, puis enlève ' + pt('AB') + '.'
        ],
        duree: 80
      };
    }

    // les diagonales : O est leur milieu à toutes les deux
    var mAC = rnd.entier(3, 8) + demi, mBD = rnd.entier(2, 7);
    if (mBD === mAC) mBD += 1;
    var surAC = rnd.booleen(0.5), versDemi = rnd.booleen(0.5);
    var m = surAC ? mAC : mBD;
    var bouts = surAC ? ['A', 'C'] : ['B', 'D'];
    var moitieNom = 'O' + rnd.choix(bouts), entier = bouts.join('');
    var leurre = palier >= 2;
    var donnees = versDemi
      ? (leurre ? pt('AC = ' + O.tex(2 * mAC)) + ' cm et ' + pt('BD = ' + O.tex(2 * mBD)) + ' cm'
                : pt(entier + ' = ' + O.tex(2 * m)) + ' cm')
      : (leurre ? pt('OA = ' + O.tex(mAC)) + ' cm et ' + pt('OB = ' + O.tex(mBD)) + ' cm'
                : pt('O' + bouts[0] + ' = ' + O.tex(m)) + ' cm');
    return {
      enonce: intro + 'On sait que ' + donnees + '. Combien mesure ' +
        pt(versDemi ? moitieNom : entier) + ' ?',
      type: 'nombre', reponse: versDemi ? m : 2 * m, unite: 'cm',
      etapes: [
        'Les diagonales d\'un parallélogramme <b>se coupent en leur milieu</b> : ' + pt('O') +
          ' est le milieu de ' + pt('[AC]') + ' et aussi celui de ' + pt('[BD]') + '.',
        (leurre ? 'Attention : les deux diagonales n\'ont pas la même longueur. ' : '') +
          'Le point ' + pt('O') + ' coupe ' + pt('[' + entier + ']') + ' en deux morceaux ' +
          'égaux : ' + pt('O' + bouts[0] + ' = O' + bouts[1]) + '.',
        versDemi
          ? pt(moitieNom + ' = ' + entier + ' \\div 2 = ' + O.tex(2 * m) + ' \\div 2 = \\mathbf{' +
               O.tex(m) + '}') + ' cm'
          : pt(entier + ' = 2 \\times O' + bouts[0] + ' = 2 \\times ' + O.tex(m) + ' = \\mathbf{' +
               O.tex(2 * m) + '}') + ' cm'
      ],
      indices: [
        pt('O') + ' est le <b>milieu</b> de chacune des deux diagonales.',
        leurre ? 'Regarde bien sur quelle diagonale se trouve la longueur demandée.'
               : (versDemi ? 'Un milieu coupe en deux : on divise par 2.'
                           : 'Deux morceaux égaux : on multiplie par 2.')
      ],
      duree: 50
    };
  }

  /* ===================================================================== */
  /* 7. Le quatrième sommet                                                */
  /* ===================================================================== */
  function deplacement(dx, dy) {
    var m = [];
    if (dx) m.push('<b>' + Math.abs(dx) + '</b> vers la ' + (dx > 0 ? 'droite' : 'gauche'));
    if (dy) m.push('<b>' + Math.abs(dy) + '</b> vers le ' + (dy > 0 ? 'haut' : 'bas'));
    return m.join(' et de ');
  }

  function qSommet(rnd) {
    var A, B, C, D, ok = false;
    for (var essai = 0; essai < 300 && !ok; essai++) {
      B = [rnd.entier(-3, 3), rnd.entier(-3, 3)];
      var u = [rnd.entier(-4, 4), rnd.entier(-4, 4)], v = [rnd.entier(-4, 4), rnd.entier(-4, 4)];
      A = [B[0] + u[0], B[1] + u[1]]; C = [B[0] + v[0], B[1] + v[1]];
      D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
      // ni figure aplatie, ni deux points collés (leurs noms se chevaucheraient)
      var det = Math.abs(u[0] * v[1] - u[1] * v[0]);
      var lu = Math.hypot(u[0], u[1]), lv = Math.hypot(v[0], v[1]);
      ok = det >= 6 && det >= 0.5 * lu * lv && lu >= 2 && lv >= 2 &&
           Math.hypot(u[0] - v[0], u[1] - v[1]) >= 2.5 &&
           [A, B, C, D, [A[0] + B[0] - C[0], A[1] + B[1] - C[1]],
            [B[0] + C[0] - A[0], B[1] + C[1] - A[1]]].every(function (q) {
              return Math.abs(q[0]) <= 7 && Math.abs(q[1]) <= 6;
            });
    }
    if (!ok) { A = [-2, 1]; B = [-3, -2]; C = [2, -1]; D = [3, 2]; }

    var choix = [
      { p: D, cle: 'bon' },
      { p: [A[0] + B[0] - C[0], A[1] + B[1] - C[1]], cle: 'ACBD' },
      { p: [B[0] + C[0] - A[0], B[1] + C[1] - A[1]], cle: 'ABDC' }
    ];
    var vus = {};
    choix.forEach(function (c) { vus[c.p.join()] = 1; });
    [A, B, C].forEach(function (q) { vus[q.join()] = 1; });
    while (choix.length < 4) {
      var f = [D[0] + rnd.entierNonNul(-2, 2), D[1] + rnd.entier(-1, 1)];
      if (!vus[f.join()]) { vus[f.join()] = 1; choix.push({ p: f, cle: 'autre' }); }
    }
    choix = rnd.melange(choix);

    // chaque nom s'écrit à l'extérieur du triangle ABC, loin des deux côtés tracés
    // A et C s'éloignent de B ; B s'éloigne du milieu de [AC].
    function cote(q) {
      var r = q === B ? [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2] : B;
      var vx = q[0] - r[0], vy = q[1] - r[1];
      if (Math.abs(vy) >= Math.abs(vx)) return vy > 0 ? 'haut' : 'bas';
      return vx > 0 ? 'droite' : 'gauche';
    }

    var dx = A[0] - B[0], dy = A[1] - B[1];
    var milieu = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    var explique = {
      ACBD: 'Avec ce point, c\'est ' + pt('ACBD') + ' qui est un parallélogramme : les ' +
            'sommets ne se suivent pas dans l\'ordre ' + pt('A, B, C, D') + '.',
      ABDC: 'Avec ce point, c\'est ' + pt('ABDC') + ' qui est un parallélogramme : ' +
            pt('[BC]') + ' deviendrait une diagonale au lieu d\'un côté.',
      autre: 'Avec ce point, les côtés opposés ne sont pas parallèles.'
    };

    return {
      enonce: 'Les points ' + pt('A') + ', ' + pt('B') + ' et ' + pt('C') + ' sont placés ' +
        'dans ce repère.' +
        R.repere({
          points: [{ p: A, nom: 'A', couleur: BLEU, place: cote(A) },
                   { p: B, nom: 'B', couleur: VIOLET, place: cote(B) },
                   { p: C, nom: 'C', couleur: ORANGE, place: cote(C) }],
          segments: [{ de: A, a: B, couleur: GRIS, ep: 2.4 }, { de: B, a: C, couleur: GRIS, ep: 2.4 }],
          cadre: choix.map(function (c) { return c.p; })
        }) +
        'Où faut-il placer le point ' + pt('D') + ' pour que ' + pt('ABCD') +
        ' soit un <b>parallélogramme</b> ?',
      type: 'qcm',
      choix: choix.map(function (c) { return R.coord(c.p); }),
      correct: choix.map(function (c) { return c.cle; }).indexOf('bon'),
      etapes: [
        'Dans le parallélogramme ' + pt('ABCD') + ', les côtés ' + pt('[BA]') + ' et ' +
          pt('[CD]') + ' sont parallèles et de même longueur : on fait le <b>même ' +
          'déplacement</b> pour aller de ' + pt('B') + ' à ' + pt('A') + ' que pour aller de ' +
          pt('C') + ' à ' + pt('D') + '.',
        'De ' + pt('B') + R.coord(B) + ' à ' + pt('A') + R.coord(A) + ' : on se déplace de ' +
          deplacement(dx, dy) + '.',
        'On refait ce déplacement en partant de ' + pt('C') + R.coord(C) + ' : on arrive en ' +
          pt('D') + '<b>' + R.coord(D) + '</b>.',
        'Vérification par les diagonales : le milieu de ' + pt('[AC]') + ' et celui de ' +
          pt('[BD]') + ' sont le même point ' + R.coord(milieu) + ' — elles se coupent bien ' +
          'en leur milieu.'
      ].concat(choix.filter(function (c) { return c.cle !== 'bon'; }).map(function (c) {
        return '✘ ' + R.coord(c.p) + ' — ' + explique[c.cle];
      })),
      indices: [
        'Dans ' + pt('ABCD') + ', on tourne dans l\'ordre : ' + pt('[AB]') + ' et ' +
          pt('[BC]') + ' sont deux côtés, ' + pt('D') + ' est en face de ' + pt('B') + '.',
        'Compte le déplacement de ' + pt('B') + ' à ' + pt('A') + ', puis refais-le en ' +
          'partant de ' + pt('C') + '.'
      ],
      duree: 90
    };
  }

  /* ===================================================================== */
  /* 8. Un parallélogramme avec une propriété en plus                      */
  /* ===================================================================== */
  var NATURES = ['Un rectangle', 'Un losange', 'Un carré', 'On ne peut rien dire de plus'];
  var EN_PLUS = [
    { t: 'ses diagonales ont la <b>même longueur</b>', n: 0,
      d: 'Un parallélogramme dont les diagonales ont la même longueur est un <b>rectangle</b>.' },
    { t: 'il a un <b>angle droit</b>', n: 0,
      d: 'Un parallélogramme qui a un angle droit en a quatre : c\'est un <b>rectangle</b>.' },
    { t: 'ses diagonales sont <b>perpendiculaires</b>', n: 1,
      d: 'Un parallélogramme dont les diagonales sont perpendiculaires est un <b>losange</b>.' },
    { t: 'deux côtés <b>consécutifs</b> ont la même longueur', n: 1,
      d: 'Les côtés opposés étant déjà égaux, les quatre côtés ont alors la même longueur : ' +
         'c\'est un <b>losange</b>.' },
    { t: 'ses diagonales ont la <b>même longueur</b> et sont <b>perpendiculaires</b>', n: 2,
      d: 'Même longueur : c\'est un rectangle. Perpendiculaires : c\'est un losange. Les ' +
         'deux à la fois : c\'est un <b>carré</b>.' },
    { t: 'il a un <b>angle droit</b> et deux côtés <b>consécutifs</b> de même longueur', n: 2,
      d: 'L\'angle droit en fait un rectangle, les deux côtés consécutifs égaux en font un ' +
         'losange : c\'est un <b>carré</b>.' },
    { t: 'ses diagonales <b>se coupent en leur milieu</b>', n: 3,
      d: 'C\'est vrai pour <b>tous</b> les parallélogrammes : cette information n\'apprend ' +
         'rien de nouveau.' },
    { t: 'ses côtés <b>opposés</b> ont la même longueur', n: 3,
      d: 'C\'est vrai pour <b>tous</b> les parallélogrammes : cette information n\'apprend ' +
         'rien de nouveau.' },
    { t: 'il a un <b>centre de symétrie</b>', n: 3,
      d: 'Tous les parallélogrammes ont un centre de symétrie, le point où leurs diagonales ' +
         'se coupent : cette information n\'apprend rien de nouveau.' }
  ];

  function qParticulier(rnd) {
    var e = rnd.choix(EN_PLUS);
    return {
      enonce: pt('ABCD') + ' est un parallélogramme. On sait <b>de plus</b> que ' + e.t +
        '.<br>Que peut-on dire de ' + pt('ABCD') + ' ? Choisis la réponse la plus précise.',
      type: 'qcm',
      choix: NATURES.slice(),
      correct: e.n,
      etapes: [
        e.d,
        'À retenir, pour un parallélogramme : diagonales de même longueur → <b>rectangle</b> ; ' +
          'diagonales perpendiculaires → <b>losange</b> ; les deux → <b>carré</b>.'
      ],
      indices: [
        'Demande-toi d\'abord si cette propriété est vraie pour <b>n\'importe quel</b> ' +
          'parallélogramme.',
        'Dans la leçon, essaie les boutons Rectangle, Losange et Carré, et regarde les ' +
          'diagonales.'
      ],
      duree: 50
    };
  }

  /* ===================================================================== */
  /* 9. Vrai ou faux                                                       */
  /* ===================================================================== */
  var AFFIRMATIONS = [
    { t: 'Les côtés opposés d\'un parallélogramme sont <b>parallèles</b>.', ok: true,
      d: 'C\'est sa définition : un quadrilatère dont les côtés opposés sont parallèles ' +
         'deux à deux.' },
    { t: 'Les côtés opposés d\'un parallélogramme ont la <b>même longueur</b>.', ok: true,
      d: 'Le demi-tour autour du centre envoie chaque côté sur le côté d\'en face.' },
    { t: 'Les diagonales d\'un parallélogramme se coupent <b>en leur milieu</b>.', ok: true,
      d: 'Et ce milieu commun est le centre de symétrie du parallélogramme.' },
    { t: 'Les diagonales d\'un parallélogramme ont <b>toujours</b> la même longueur.', ok: false,
      d: 'Elles se coupent en leur milieu, mais n\'ont la même longueur que si le ' +
         'parallélogramme est un <b>rectangle</b>.' },
    { t: 'Les diagonales d\'un parallélogramme sont <b>toujours</b> perpendiculaires.', ok: false,
      d: 'Ce n\'est vrai que pour le <b>losange</b> (et donc le carré).' },
    { t: 'Le point d\'intersection des diagonales d\'un parallélogramme est son <b>centre ' +
         'de symétrie</b>.', ok: true,
      d: 'En faisant un demi-tour autour de ce point, le parallélogramme revient ' +
         'exactement sur lui-même.' },
    { t: 'Un parallélogramme a <b>toujours</b> un axe de symétrie.', ok: false,
      d: 'Un parallélogramme quelconque a un <b>centre</b> de symétrie, mais aucun axe. ' +
         'Seuls le rectangle, le losange et le carré en ont.' },
    { t: 'Un rectangle est un parallélogramme.', ok: true,
      d: 'Ses côtés opposés sont parallèles : c\'est un parallélogramme particulier, avec ' +
         'des angles droits en plus.' },
    { t: 'Tout parallélogramme est un rectangle.', ok: false,
      d: 'C\'est l\'inverse : tout rectangle est un parallélogramme, mais un parallélogramme ' +
         'penché n\'a pas d\'angle droit.' },
    { t: 'L\'aire d\'un parallélogramme s\'obtient en multipliant les longueurs de deux ' +
         'côtés <b>consécutifs</b>.', ok: false,
      d: 'On multiplie une base par la <b>hauteur</b> qui lui est perpendiculaire. Le ' +
         'produit de deux côtés consécutifs ne donne l\'aire que pour un rectangle.' },
    { t: 'Deux parallélogrammes qui ont la même base et la même hauteur ont la même aire, ' +
         'même si l\'un est plus penché que l\'autre.', ok: true,
      d: 'L\'aire vaut base × hauteur : elle ne dépend pas de l\'inclinaison des côtés.' },
    { t: 'Les angles opposés d\'un parallélogramme ont la <b>même mesure</b>.', ok: true,
      d: 'Le demi-tour autour du centre envoie chaque angle sur l\'angle d\'en face, et ' +
         'une symétrie centrale conserve les angles.' },
    { t: 'Une diagonale partage un parallélogramme en deux triangles de <b>même aire</b>.',
      ok: true,
      d: 'Les deux triangles sont symétriques l\'un de l\'autre par rapport au centre : ils ' +
         'sont superposables.' },
    { t: 'La hauteur d\'un parallélogramme est toujours <b>plus longue</b> que son côté ' +
         'penché.', ok: false,
      d: 'C\'est le contraire : la hauteur est le plus court chemin entre les deux côtés ' +
         'parallèles. Elle est plus courte que le côté penché, ou égale si c\'est un rectangle.' }
  ];

  function qVraiFaux(rnd) {
    var a = rnd.choix(AFFIRMATIONS);
    return {
      enonce: 'Vrai ou faux ?<br>' + a.t,
      type: 'vraifaux',
      correct: a.ok ? 0 : 1,
      etapes: [(a.ok ? '<b>Vrai.</b> ' : '<b>Faux.</b> ') + a.d],
      indices: ['Imagine un parallélogramme bien penché, qui n\'est ni un rectangle ni un ' +
                'losange : l\'affirmation tient-elle encore ?'],
      duree: 40
    };
  }

  /* ===================================================================== */
  MathsExos.register({
    id: 'parallelogramme', competence: 'parallelogramme', level: '5eme',
    titre: 'Le parallélogramme : propriétés et aire', paliers: 4,

    genere: function (rnd, palier) {
      // D'abord ce qui se lit et se compte ; ensuite les pièges (le côté penché,
      // l'ordre des sommets) ; enfin ce qui se raisonne à l'envers.
      var quoi = rnd.choix(
        palier === 1 ? ['grille', 'grille', 'aire', 'longueur', 'longueur', 'vf'] :
        palier === 2 ? ['grille', 'aire', 'aire', 'longueur', 'sommet', 'particulier', 'vf'] :
        palier === 3 ? ['aire', 'inverse', 'triangle', 'longueur', 'sommet', 'particulier', 'vf'] :
                       ['inverse', 'deuxHauteurs', 'triangle', 'longueur', 'sommet',
                        'particulier']);

      if (quoi === 'grille') return qGrille(rnd, palier);
      if (quoi === 'aire') return qAire(rnd, palier);
      if (quoi === 'inverse') return qInverse(rnd, palier);
      if (quoi === 'deuxHauteurs') return qDeuxHauteurs(rnd);
      if (quoi === 'triangle') return qTriangle(rnd, palier);
      if (quoi === 'longueur') return qLongueur(rnd, palier);
      if (quoi === 'sommet') return qSommet(rnd);
      if (quoi === 'particulier') return qParticulier(rnd);
      return qVraiFaux(rnd);
    }
  });

})();
