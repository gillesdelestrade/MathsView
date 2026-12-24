/*
 * construire-parallelogramme — construire un parallélogramme (leçon 5ème du
 * même nom).
 *
 * Une construction ne se récite pas, elle se fait. Deux familles d'exercices
 * mettent donc les instruments dans les mains de l'élève, sur l'ardoise de
 * exos/instruments.js, et posent ensuite une question à laquelle on ne peut
 * répondre qu'en ayant construit :
 *
 *   mesure     A, B et C sont placés, [AB] et [BC] tracés. On construit D — au
 *              compas, ou par les diagonales — puis on mesure la diagonale
 *              [BD], qui n'existe pas tant que D n'est pas là ;
 *   diag       la construction « à partir des diagonales » : [AC] et son milieu
 *              O sont donnés, avec la longueur BD et l'angle entre les deux
 *              diagonales. Rapporteur, compas, règle ; on mesure un côté.
 *
 * Les autres vérifient qu'on sait POURQUOI la construction marche :
 *
 *   rayon      quel écartement prendre pour l'arc de centre A ? de centre C ?
 *              Les leurres sont les autres longueurs de la figure ;
 *   etape      un programme de construction auquel il manque une étape ;
 *   propriete  un programme complet : quelle propriété du parallélogramme le
 *              justifie ?
 *   centre     dans un repère, le centre du parallélogramme est le milieu de
 *              [AC] — pas celui d'un côté ;
 *   piege      les deux arcs se coupent en deux points : lequel est D ?
 *   vf         vrai ou faux.
 *
 * Sur l'ardoise, toutes les longueurs données sont des multiples de 5 mm et les
 * angles des multiples de 5° : le compas s'arrondit au millimètre, le
 * rapporteur au degré, et la construction tombe juste. Les mesures demandées
 * sont acceptées à 2 mm près.
 */
(function () {
  'use strict';
  var O = ExosOutils;
  var R = RepereOutils;

  var BLEU = '#2563eb', VIOLET = '#7c3aed', ORANGE = '#ea580c', VERT = '#059669';
  var ENCRE = '#334155', GRIS = '#94a3b8';
  var RAD = Math.PI / 180;

  function pt(s) { return '\\(' + s + '\\)'; }
  function fr(v) { return O.fr(v); }
  function n1(v) { return Math.round(v * 10) / 10; }
  function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }

  /* ===================================================================== */
  /* Un schéma : A, B, C, les deux côtés tracés, et D à trouver            */
  /* ===================================================================== */
  function schema() {
    function texte(x, y, t, col) {
      return '<text x="' + x + '" y="' + y + '" font-size="16" font-weight="700" ' +
             'font-family="system-ui, sans-serif" fill="' + col + '" stroke="#fff" ' +
             'stroke-width="3.5" paint-order="stroke" text-anchor="middle">' + t + '</text>';
    }
    var A = [70, 150], B = [250, 150], C = [320, 50], D = [140, 50];
    function l(p, q, col, dash) {
      return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] +
             '" stroke="' + col + '" stroke-width="2.6" stroke-linecap="round"' +
             (dash ? ' stroke-dasharray="6 6"' : '') + '/>';
    }
    return '<svg viewBox="0 0 390 190" xmlns="http://www.w3.org/2000/svg" ' +
      'style="max-width:390px;width:100%;height:auto;display:block;margin:0.7rem auto" ' +
      'role="img" aria-label="Les points A, B et C, les côtés [AB] et [BC], et le point D à construire.">' +
      l(A, D, GRIS, true) + l(C, D, GRIS, true) + l(A, B, ENCRE) + l(B, C, ENCRE) +
      [A, B, C].map(function (p) {
        return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + BLEU + '"/>';
      }).join('') +
      texte(A[0] - 14, A[1] + 18, 'A', BLEU) + texte(B[0] + 14, B[1] + 18, 'B', BLEU) +
      texte(C[0] + 14, C[1] - 6, 'C', BLEU) + texte(D[0] - 12, D[1] - 6, 'D ?', ORANGE) +
      '</svg>';
  }

  /* ===================================================================== */
  /* 1. Construire D, puis mesurer la diagonale [BD]                       */
  /* ===================================================================== */
  var CADRE = [-5.5, 7.5, 13.5, -2.5];

  // A à l'origine, B sur l'horizontale, C au bout d'un côté de longueur `bc`
  // qui fait l'angle `phi` avec l'horizontale.
  function sommets(d) {
    var A = [0, 0], B = [d.ab, 0];
    var C = [B[0] + d.bc * Math.cos(d.phi * RAD), d.bc * Math.sin(d.phi * RAD)];
    return { A: A, B: B, C: C, D: [A[0] + C[0] - B[0], A[1] + C[1] - B[1]] };
  }
  function tireFigure(rnd) {
    for (var i = 0; i < 200; i++) {
      var d = { ab: rnd.entier(8, 16) / 2, bc: rnd.entier(6, 12) / 2, phi: rnd.entier(9, 27) * 5 };
      var s = sommets(d);
      // Tout doit tenir dans le cadre, loin du bord : un point hors champ ne
      // peut pas être accroché, et la construction deviendrait infaisable.
      var dedans = [s.C, s.D].every(function (p) {
        return p[0] > CADRE[0] + 0.9 && p[0] < CADRE[2] - 0.9 && p[1] < CADRE[1] - 0.9;
      });
      if (dedans && d.ab !== d.bc) return d;
    }
    return { ab: 6, bc: 4, phi: 60 };
  }

  function qMesure(rnd) {
    var d = tireFigure(rnd), s = sommets(d);
    var bd = dist(s.B, s.D);

    return {
      enonce: 'Les points ' + pt('A') + ', ' + pt('B') + ' et ' + pt('C') + ' sont placés : ' +
        pt('AB = ' + O.tex(d.ab)) + ' cm et ' + pt('BC = ' + O.tex(d.bc)) + ' cm.<br>' +
        'Construis le point ' + pt('D') + ' pour que ' + pt('ABCD') + ' soit un ' +
        'parallélogramme.<br><b>Quelle est alors la longueur de la diagonale ' + pt('[BD]') +
        ', en cm ?</b>',
      type: 'nombre',
      figure: MathsInstruments.figure({
        points: [{ nom: 'A', p: s.A, offset: [-16, -14] }, { nom: 'B', p: s.B, offset: [10, -14] },
                 { nom: 'C', p: s.C, offset: [10, 8] }],
        traits: [[s.A, s.B], [s.B, s.C]]
      }, { outils: ['compas', 'regle'] }),
      board: { boundingbox: CADRE.slice(), keepaspectratio: true },
      consigneFig: 'Le compas affiche son écartement pendant que tu tires. La règle affiche la ' +
        'longueur : va de B jusqu\'au point D que tu as construit, et lis.',
      reponse: n1(bd), unite: 'cm', tolerance: 0.2,
      etapes: [
        '<b>La construction.</b> Les côtés opposés d\'un parallélogramme ont la même ' +
          'longueur : ' + pt('AD = BC') + ' et ' + pt('CD = AB') + '.',
        'Compas pointé sur ' + pt('A') + ', écartement <b>' + fr(d.bc) + ' cm</b> : un arc. ' +
          'Compas pointé sur ' + pt('C') + ', écartement <b>' + fr(d.ab) + ' cm</b> : un ' +
          'second arc.',
        'Les deux arcs se coupent en deux points. ' + pt('D') + ' est celui qui est <b>de ' +
          'l\'autre côté de ' + pt('(AC)') + ' par rapport à ' + pt('B') + '</b> — l\'autre ' +
          'donnerait un quadrilatère croisé.',
        '<b>La mesure.</b> À la règle, de ' + pt('B') + ' à ' + pt('D') + ' : environ <b>' +
          fr(n1(bd)) + ' cm</b>.',
        '<b>Une mesure n\'est pas un calcul</b> : à deux millimètres près, ta réponse est ' +
          'acceptée. Ce qui compte est que la construction soit juste.'
      ],
      indices: [
        'Quelle longueur doit avoir ' + pt('[AD]') + ' ? Et ' + pt('[CD]') + ' ? Chacune se ' +
          'reporte au compas.',
        'Arc de centre ' + pt('A') + ' et de rayon ' + fr(d.bc) + ' cm, arc de centre ' +
          pt('C') + ' et de rayon ' + fr(d.ab) + ' cm. Prends le croisement qui est en face ' +
          'de ' + pt('B') + '.'
      ],
      duree: 180
    };
  }

  /* ===================================================================== */
  /* 2. Construire à partir des diagonales, puis mesurer un côté           */
  /* ===================================================================== */
  // O à l'origine, A et C de part et d'autre, B au-dessus : l'angle AOB vaut `ang`.
  function sommetsDiag(d) {
    var a = (180 - d.ang) * RAD;
    var B = [d.ob * Math.cos(a), d.ob * Math.sin(a)];
    return { O: [0, 0], A: [-d.oa, 0], C: [d.oa, 0], B: B, D: [-B[0], -B[1]] };
  }

  function qDiag(rnd) {
    // Près de 90°, c'est presque un losange : AB et BC se confondraient à la
    // mesure, et l'on ne saurait plus si l'élève a pris le bon côté. Des
    // diagonales égales feraient un rectangle : on les veut différentes.
    var d, s, ok = false;
    for (var i = 0; i < 200 && !ok; i++) {
      d = { oa: rnd.entier(6, 10) / 2, ob: rnd.entier(4, 8) / 2, ang: rnd.entier(8, 26) * 5 };
      s = sommetsDiag(d);
      ok = d.ob !== d.oa && Math.abs(dist(s.A, s.B) - dist(s.B, s.C)) >= 0.6;
    }
    if (!ok) { d = { oa: 4, ob: 3, ang: 60 }; s = sommetsDiag(d); }
    var demande = rnd.choix(['AB', 'BC']);
    var val = demande === 'AB' ? dist(s.A, s.B) : dist(s.B, s.C);

    return {
      enonce: 'On veut construire le parallélogramme ' + pt('ABCD') + ' de centre ' + pt('O') +
        ' tel que ' + pt('AC = ' + O.tex(2 * d.oa)) + ' cm, ' + pt('BD = ' + O.tex(2 * d.ob)) +
        ' cm et ' + pt('\\widehat{AOB} = ' + d.ang + '°') + '.<br>' +
        'La diagonale ' + pt('[AC]') + ' et son milieu ' + pt('O') + ' sont déjà tracés : ' +
        'place ' + pt('B') + ' et ' + pt('D') + ' avec les instruments.<br>' +
        '<b>Quelle est alors la longueur du côté ' + pt('[' + demande + ']') + ', en cm ?</b>',
      type: 'nombre',
      figure: MathsInstruments.figure({
        points: [{ nom: 'A', p: s.A, offset: [-16, -14] }, { nom: 'C', p: s.C, offset: [10, -14] },
                 { nom: 'O', p: s.O, offset: [-4, -20] }],
        // deux segments, et non un seul : le rapporteur se pose sur une
        // EXTRÉMITÉ de trait, et il doit pouvoir se poser en O
        traits: [[s.A, s.O], [s.O, s.C]]
      }, { outils: ['rapporteur', 'compas', 'regle'] }),
      board: { boundingbox: [-7.5, 5.5, 7.5, -5.5], keepaspectratio: true },
      consigneFig: 'Rapporteur : appuie sur O, pars vers A (c\'est le zéro), puis tourne. ' +
        'La règle prolonge un trait d\'un point à un autre, et affiche les longueurs.',
      reponse: n1(val), unite: 'cm', tolerance: 0.2,
      etapes: [
        '<b>L\'idée.</b> Les diagonales d\'un parallélogramme se coupent en leur milieu : ' +
          pt('O') + ' est aussi le milieu de ' + pt('[BD]') + ', donc ' +
          pt('OB = OD = ' + O.tex(2 * d.ob) + ' \\div 2 = ' + O.tex(d.ob)) + ' cm.',
        'Au rapporteur, en ' + pt('O') + ', on ouvre un angle de <b>' + d.ang + '°</b> à partir ' +
          'de ' + pt('[OA)') + ' : ' + pt('B') + ' est sur cette demi-droite.',
        'Au compas, pointe sur ' + pt('O') + ', écartement <b>' + fr(d.ob) + ' cm</b> : le ' +
          'cercle coupe la demi-droite en ' + pt('B') + '.',
        'À la règle, on prolonge ' + pt('(BO)') + ' de l\'autre côté de ' + pt('O') + ' : elle ' +
          'recoupe le cercle en ' + pt('D') + '.',
        '<b>La mesure.</b> À la règle, ' + pt(demande) + ' mesure environ <b>' + fr(n1(val)) +
          ' cm</b> (réponse acceptée à deux millimètres près).'
      ],
      indices: [
        pt('O') + ' est le milieu des deux diagonales : combien mesurent ' + pt('OB') +
          ' et ' + pt('OD') + ' ?',
        'Ouvre l\'angle en ' + pt('O') + ' au rapporteur, reporte ' + fr(d.ob) + ' cm au ' +
          'compas, puis prolonge de l\'autre côté de ' + pt('O') + '.'
      ],
      duree: 240
    };
  }

  /* ===================================================================== */
  /* 3. Quel écartement pour le compas ?                                   */
  /* ===================================================================== */
  function qRayon(rnd) {
    var ab, bc, ac, ok = false;
    for (var i = 0; i < 100 && !ok; i++) {
      ab = rnd.entier(4, 9); bc = rnd.entier(3, 7); ac = rnd.entier(4, 12);
      ok = ab !== bc && ac !== ab && ac !== bc && ac < ab + bc - 1 && ac > Math.abs(ab - bc) + 1;
    }
    if (!ok) { ab = 6; bc = 4; ac = 8; }
    var enA = rnd.booleen(0.5);
    var bon = enA ? bc : ab;
    var choix = rnd.melange([
      { v: bc, nom: 'BC' }, { v: ab, nom: 'AB' }, { v: ac, nom: 'AC' }
    ]);

    return {
      enonce: 'On connaît ' + pt('A') + ', ' + pt('B') + ' et ' + pt('C') + ', avec ' +
        pt('AB = ' + ab) + ' cm, ' + pt('BC = ' + bc) + ' cm et ' + pt('AC = ' + ac) +
        ' cm. On veut construire ' + pt('D') + ' au compas pour que ' + pt('ABCD') +
        ' soit un parallélogramme. Le schéma n\'est pas à l\'échelle.' + schema() +
        'Quel écartement faut-il donner au compas pour l\'arc de <b>centre ' +
        pt(enA ? 'A' : 'C') + '</b> ?',
      type: 'qcm',
      choix: choix.map(function (c) { return c.v + ' cm'; }),
      correct: choix.map(function (c) { return c.v; }).indexOf(bon),
      etapes: [
        'L\'arc de centre ' + pt(enA ? 'A' : 'C') + ' sert à placer ' + pt('D') + ' à la bonne ' +
          'distance de ' + pt(enA ? 'A' : 'C') + ' : son rayon est la longueur ' +
          pt(enA ? 'AD' : 'CD') + '.',
        'Dans un parallélogramme, les <b>côtés opposés</b> ont la même longueur. Le côté ' +
          'opposé à ' + pt(enA ? '[AD]' : '[CD]') + ' est ' + pt(enA ? '[BC]' : '[AB]') + '.',
        'Donc ' + pt((enA ? 'AD = BC' : 'CD = AB') + ' = ' + bon) + ' cm : c\'est ' +
          'l\'écartement à prendre, <b>' + bon + ' cm</b>.',
        '✘ ' + (enA ? ab : bc) + ' cm est la longueur de l\'autre côté : c\'est le rayon de ' +
          'l\'arc de centre ' + pt(enA ? 'C' : 'A') + '.',
        '✘ ' + ac + ' cm est la longueur de la diagonale ' + pt('[AC]') + ' : elle ne sert ' +
          'pas dans cette construction.'
      ],
      indices: [
        'L\'arc de centre ' + pt(enA ? 'A' : 'C') + ' passe par ' + pt('D') + ' : son rayon ' +
          'est une longueur qui part de ' + pt(enA ? 'A' : 'C') + ' et arrive en ' + pt('D') + '.',
        'Quel côté est <b>en face</b> de ' + pt(enA ? '[AD]' : '[CD]') + ' ? Ils ont la même ' +
          'longueur.'
      ],
      duree: 60
    };
  }

  /* ===================================================================== */
  /* 4. et 5. Les programmes de construction                               */
  /* ===================================================================== */
  var PROPRIETES = [
    'Les côtés opposés ont la même longueur',
    'Les diagonales se coupent en leur milieu',
    'Les côtés opposés sont parallèles',
    'Les diagonales ont la même longueur'
  ];
  var PROGRAMMES = [
    { prop: 0,
      pas: ['Tracer un arc de cercle de centre ' + pt('A') + ' et de rayon ' + pt('BC') + '.',
            'Tracer un arc de cercle de centre ' + pt('C') + ' et de rayon ' + pt('AB') + '.',
            'Nommer ' + pt('D') + ' le point où les arcs se coupent, en face de ' + pt('B') + '.'],
      trou: 1,
      leurres: ['Tracer un arc de cercle de centre ' + pt('C') + ' et de rayon ' + pt('BC') + '.',
                'Tracer un arc de cercle de centre ' + pt('B') + ' et de rayon ' + pt('AC') + '.',
                'Tracer un arc de cercle de centre ' + pt('C') + ' et de rayon ' + pt('AC') + '.'],
      pourquoi: 'L\'arc de centre ' + pt('A') + ' donne ' + pt('AD = BC') + ' ; il faut aussi ' +
        pt('CD = AB') + ', donc un arc de centre ' + pt('C') + ' et de rayon ' + pt('AB') + '.' },
    { prop: 1,
      pas: ['Tracer ' + pt('[AC]') + ' et placer son milieu ' + pt('O') + '.',
            'Tracer la demi-droite ' + pt('[BO)') + '.',
            'Placer ' + pt('D') + ' sur ' + pt('[BO)') + ', de l\'autre côté de ' + pt('O') +
              ', tel que ' + pt('OD = OB') + '.'],
      trou: 2,
      leurres: ['Placer ' + pt('D') + ' sur ' + pt('[BO)') + ' tel que ' + pt('OD = OA') + '.',
                'Placer ' + pt('D') + ' sur ' + pt('[BO)') + ' tel que ' + pt('BD = OB') + '.',
                'Placer ' + pt('D') + ' sur ' + pt('[BO)') + ' tel que ' + pt('OD = AC') + '.'],
      pourquoi: pt('O') + ' doit être le milieu de ' + pt('[BD]') + ' comme il est celui de ' +
        pt('[AC]') + ' : il faut ' + pt('OD = OB') + '. Les deux diagonales n\'ont pas la ' +
        'même longueur, donc ' + pt('OA') + ' ne sert pas ici.' },
    { prop: 2,
      pas: ['Tracer la parallèle à ' + pt('(BC)') + ' passant par ' + pt('A') + '.',
            'Tracer la parallèle à ' + pt('(AB)') + ' passant par ' + pt('C') + '.',
            'Nommer ' + pt('D') + ' le point d\'intersection de ces deux droites.'],
      trou: 1,
      leurres: ['Tracer la parallèle à ' + pt('(AB)') + ' passant par ' + pt('A') + '.',
                'Tracer la parallèle à ' + pt('(AC)') + ' passant par ' + pt('B') + '.',
                'Tracer la perpendiculaire à ' + pt('(AB)') + ' passant par ' + pt('C') + '.'],
      pourquoi: 'Le côté ' + pt('[CD]') + ' doit être parallèle à son côté opposé ' + pt('[AB]') +
        ', et il passe par ' + pt('C') + '.' }
  ];
  function liste(pas, trou) {
    return '<ol>' + pas.map(function (p, i) {
      return '<li>' + (i === trou ? '<b>… ?</b>' : p) + '</li>';
    }).join('') + '</ol>';
  }
  var INTRO = 'On connaît ' + pt('A') + ', ' + pt('B') + ' et ' + pt('C') + '. Voici un ' +
    'programme pour construire ' + pt('D') + ' tel que ' + pt('ABCD') + ' soit un parallélogramme :';

  function qEtape(rnd) {
    var g = rnd.choix(PROGRAMMES);
    var choix = rnd.melange([{ t: g.pas[g.trou], ok: true }].concat(
      rnd.melange(g.leurres.slice()).slice(0, 3).map(function (t) { return { t: t, ok: false }; })));
    return {
      enonce: INTRO + liste(g.pas, g.trou) + 'Quelle est l\'étape qui manque ?',
      type: 'qcm',
      choix: choix.map(function (c) { return c.t; }),
      correct: choix.map(function (c) { return c.ok; }).indexOf(true),
      etapes: [
        'Ce programme s\'appuie sur une propriété du parallélogramme : <b>' +
          PROPRIETES[g.prop].toLowerCase() + '</b>.',
        g.pourquoi,
        'Le programme complet :' + liste(g.pas, -1)
      ],
      indices: [
        'Regarde les étapes données : quels instruments utilisent-elles, et quelle propriété ' +
          'du parallélogramme est derrière ?',
        'Fais la construction au brouillon, ou rejoue-la dans la leçon.'
      ],
      duree: 75
    };
  }

  function qPropriete(rnd) {
    var g = rnd.choix(PROGRAMMES);
    var ordre = rnd.melange([0, 1, 2, 3]);
    var RAISON = [
      'Les deux arcs reportent des longueurs : ' + pt('AD = BC') + ' et ' + pt('CD = AB') + '.',
      'On fait de ' + pt('O') + ' le milieu de ' + pt('[BD]') + ', alors qu\'il est déjà celui ' +
        'de ' + pt('[AC]') + '.',
      'On trace deux parallèles : ' + pt('(AD) \\parallel (BC)') + ' et ' +
        pt('(CD) \\parallel (AB)') + '. C\'est la définition même du parallélogramme.'
    ];
    return {
      enonce: INTRO + liste(g.pas, -1) + 'Sur quelle propriété du parallélogramme ce programme ' +
        's\'appuie-t-il ?',
      type: 'qcm',
      choix: ordre.map(function (i) { return PROPRIETES[i]; }),
      correct: ordre.indexOf(g.prop),
      etapes: [
        RAISON[g.prop],
        'La propriété utilisée : <b>' + PROPRIETES[g.prop].toLowerCase() + '</b>.',
        '✘ « Les diagonales ont la même longueur » n\'est pas une propriété du ' +
          'parallélogramme : elle n\'est vraie que pour le rectangle.'
      ],
      indices: [
        'Qu\'est-ce que le programme reporte ou trace : des longueurs de côtés, un milieu, ' +
          'des parallèles ?'
      ],
      duree: 60
    };
  }

  /* ===================================================================== */
  /* 6. Le centre, dans un repère                                          */
  /* ===================================================================== */
  function qCentre(rnd) {
    // A, B et C de même parité : les trois milieux tombent sur des nœuds du
    // quadrillage, et les leurres sont aussi lisibles que la bonne réponse.
    var A, B, C, Om, ok = false;
    function pair(a, b) { return 2 * rnd.entier(a, b); }
    for (var i = 0; i < 300 && !ok; i++) {
      B = [pair(-2, 2), pair(-2, 2)];
      A = [B[0] + 2 * rnd.entierNonNul(-2, 2), B[1] + pair(-2, 2)];
      C = [B[0] + pair(-2, 2), B[1] + 2 * rnd.entierNonNul(-2, 2)];
      var u = [A[0] - B[0], A[1] - B[1]], v = [C[0] - B[0], C[1] - B[1]];
      var det = Math.abs(u[0] * v[1] - u[1] * v[0]);
      ok = det >= 8 && det >= 0.5 * Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]) &&
           [A, C, [A[0] + C[0] - B[0], A[1] + C[1] - B[1]]].every(function (q) {
             return Math.abs(q[0]) <= 7 && Math.abs(q[1]) <= 6;
           });
    }
    if (!ok) { A = [-4, -2]; B = [2, -2]; C = [4, 2]; }
    Om = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    var D = [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];

    var choix = [{ p: Om, cle: 'bon' },
                 { p: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], cle: 'AB' },
                 { p: [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], cle: 'BC' }];
    var vus = {};
    choix.forEach(function (c) { vus[c.p.join()] = 1; });
    var somme = [A[0] + C[0], A[1] + C[1]];
    if (!vus[somme.join()] && Math.abs(somme[0]) <= 7 && Math.abs(somme[1]) <= 6) {
      vus[somme.join()] = 1; choix.push({ p: somme, cle: 'somme' });
    }
    while (choix.length < 4) {
      var f = [Om[0] + rnd.entierNonNul(-2, 2), Om[1] + rnd.entier(-1, 1)];
      if (!vus[f.join()]) { vus[f.join()] = 1; choix.push({ p: f, cle: 'autre' }); }
    }
    choix = rnd.melange(choix);
    function cote(q) {                      // le nom s'écarte de B (ou, pour B, de [AC])
      var r = q === B ? Om : B, vx = q[0] - r[0], vy = q[1] - r[1];
      if (Math.abs(vy) >= Math.abs(vx)) return vy > 0 ? 'haut' : 'bas';
      return vx > 0 ? 'droite' : 'gauche';
    }
    var explique = {
      AB: 'C\'est le milieu du <b>côté</b> ' + pt('[AB]') + ', pas celui d\'une diagonale.',
      BC: 'C\'est le milieu du <b>côté</b> ' + pt('[BC]') + ', pas celui d\'une diagonale.',
      somme: 'Ici on a <b>additionné</b> les coordonnées de ' + pt('A') + ' et de ' + pt('C') +
             ' sans diviser par 2.',
      autre: 'Ce point n\'est pas à mi-chemin entre ' + pt('A') + ' et ' + pt('C') + '.'
    };

    return {
      enonce: 'On veut construire le parallélogramme ' + pt('ABCD') + ' par la méthode des ' +
        'diagonales.' +
        R.repere({
          points: [{ p: A, nom: 'A', couleur: BLEU, place: cote(A) },
                   { p: B, nom: 'B', couleur: VIOLET, place: cote(B) },
                   { p: C, nom: 'C', couleur: ORANGE, place: cote(C) }],
          segments: [{ de: A, a: B, couleur: '#64748b', ep: 2.4 },
                     { de: B, a: C, couleur: '#64748b', ep: 2.4 }],
          cadre: choix.map(function (c) { return c.p; }).concat([D])
        }) +
        'Quelles sont les coordonnées du <b>centre</b> ' + pt('O') + ' du parallélogramme, ' +
        'qu\'il faut placer en premier ?',
      type: 'qcm',
      choix: choix.map(function (c) { return R.coord(c.p); }),
      correct: choix.map(function (c) { return c.cle; }).indexOf('bon'),
      etapes: [
        'Le centre d\'un parallélogramme est le point où ses diagonales se coupent : c\'est ' +
          'le <b>milieu de ' + pt('[AC]') + '</b> — ' + pt('A') + ' et ' + pt('C') + ' sont deux ' +
          'sommets opposés.',
        'On lit ' + pt('A') + R.coord(A) + ' et ' + pt('C') + R.coord(C) + '. Le milieu est à ' +
          'mi-chemin : ' + pt('x_O = (' + O.tex(A[0]) + ' + ' + O.tex(C[0]) + ') \\div 2 = ' +
          O.tex(Om[0])) + ' et ' + pt('y_O = (' + O.tex(A[1]) + ' + ' + O.tex(C[1]) +
          ') \\div 2 = ' + O.tex(Om[1])) + '.',
        'Donc ' + pt('O') + '<b>' + R.coord(Om) + '</b>. Il reste à placer ' + pt('D') +
          ', symétrique de ' + pt('B') + ' par rapport à ' + pt('O') + ' : ' + pt('D') +
          R.coord(D) + '.'
      ].concat(choix.filter(function (c) { return c.cle !== 'bon'; }).map(function (c) {
        return '✘ ' + R.coord(c.p) + ' — ' + explique[c.cle];
      })),
      indices: [
        'Les diagonales de ' + pt('ABCD') + ' sont ' + pt('[AC]') + ' et ' + pt('[BD]') +
          '. Laquelle peux-tu déjà tracer ?',
        'Le centre est le milieu de ' + pt('[AC]') + ' : compte les carreaux de ' + pt('A') +
          ' à ' + pt('C') + ' et coupe en deux.'
      ],
      duree: 80
    };
  }

  /* ===================================================================== */
  /* 7. Les deux croisements                                               */
  /* ===================================================================== */
  function qPiege(rnd) {
    var choix = rnd.melange([
      { t: 'Celui qui est de l\'autre côté de la droite ' + pt('(AC)') + ' par rapport à ' +
           pt('B'), ok: true },
      { t: 'Celui qui est du même côté de la droite ' + pt('(AC)') + ' que ' + pt('B'), ok: false },
      { t: 'N\'importe lequel : les deux donnent un parallélogramme ' + pt('ABCD'), ok: false },
      { t: 'Celui qui est le plus proche de ' + pt('B'), ok: false }
    ]);
    return {
      enonce: 'Pour construire le parallélogramme ' + pt('ABCD') + ', Lina trace l\'arc de ' +
        'centre ' + pt('A') + ' et de rayon ' + pt('BC') + ', puis l\'arc de centre ' + pt('C') +
        ' et de rayon ' + pt('AB') + '. En prolongeant ses arcs, elle s\'aperçoit qu\'ils se ' +
        'coupent en <b>deux</b> points.<br>Lequel est le point ' + pt('D') + ' ?',
      type: 'qcm',
      choix: choix.map(function (c) { return c.t; }),
      correct: choix.map(function (c) { return c.ok; }).indexOf(true),
      etapes: [
        'Dans ' + pt('ABCD') + ', les sommets ' + pt('B') + ' et ' + pt('D') + ' sont ' +
          '<b>opposés</b> : la diagonale ' + pt('[AC]') + ' passe entre eux.',
        pt('D') + ' est donc le croisement situé <b>de l\'autre côté de ' + pt('(AC)') +
          ' par rapport à ' + pt('B') + '</b>.',
        '✘ L\'autre croisement est du même côté que ' + pt('B') + '. Il vérifie bien ' +
          pt('AD = BC') + ' et ' + pt('CD = AB') + ', mais le quadrilatère obtenu est ' +
          '<b>croisé</b> : deux de ses côtés se coupent. Ce n\'est pas un parallélogramme.'
      ],
      indices: [
        'Dans un parallélogramme, deux sommets opposés sont de part et d\'autre de la diagonale ' +
          'qui joint les deux autres.',
        'Dans la leçon, la dernière étape de la méthode « Au compas » montre ce second point.'
      ],
      duree: 60
    };
  }

  /* ===================================================================== */
  /* 8. Vrai ou faux                                                       */
  /* ===================================================================== */
  var AFFIRMATIONS = [
    { t: 'Pour construire ' + pt('D') + ' au compas, on trace un arc de centre ' + pt('A') +
         ' et de rayon ' + pt('AB') + '.', ok: false, p: 1,
      d: 'L\'arc de centre ' + pt('A') + ' donne la longueur ' + pt('AD') + ', qui doit être ' +
         'égale à celle du côté opposé : son rayon est ' + pt('BC') + '.' },
    { t: 'Pour construire ' + pt('D') + ' au compas, on trace un arc de centre ' + pt('C') +
         ' et de rayon ' + pt('AB') + '.', ok: true, p: 1,
      d: pt('CD') + ' doit être égal à ' + pt('AB') + ', son côté opposé.' },
    { t: 'Dans la construction par les diagonales, ' + pt('D') + ' est le symétrique de ' +
         pt('B') + ' par rapport au milieu de ' + pt('[AC]') + '.', ok: true, p: 1,
      d: 'Le milieu ' + pt('O') + ' de ' + pt('[AC]') + ' doit aussi être le milieu de ' +
         pt('[BD]') + ' : c\'est la définition du symétrique par rapport à ' + pt('O') + '.' },
    { t: 'Dans la construction par les diagonales, ' + pt('D') + ' est le symétrique de ' +
         pt('B') + ' par rapport à la droite ' + pt('(AC)') + '.', ok: false, p: 2,
      d: 'C\'est une symétrie <b>centrale</b>, par rapport au point ' + pt('O') + ', milieu de ' +
         pt('[AC]') + ' — pas une symétrie axiale par rapport à la droite.' },
    { t: 'Les trois méthodes (compas, diagonales, parallèles) peuvent donner trois points ' +
         pt('D') + ' différents.', ok: false, p: 1,
      d: 'Il n\'existe qu\'un seul point ' + pt('D') + ' tel que ' + pt('ABCD') + ' soit un ' +
         'parallélogramme : les trois méthodes y arrivent toutes.' },
    { t: 'Si les diagonales ' + pt('[AC]') + ' et ' + pt('[BD]') + ' ont le même milieu, alors ' +
         pt('ABCD') + ' est un parallélogramme.', ok: true, p: 2,
      d: 'C\'est une propriété caractéristique : elle suffit, sans rien vérifier d\'autre.' },
    { t: 'Pour construire ' + pt('D') + ' par les parallèles, on trace la parallèle à ' +
         pt('(BC)') + ' passant par ' + pt('A') + '.', ok: true, p: 1,
      d: 'Le côté ' + pt('[AD]') + ' est parallèle à son côté opposé ' + pt('[BC]') + ', et il ' +
         'part de ' + pt('A') + '.' },
    { t: 'Pour construire ' + pt('D') + ' par les parallèles, on trace la parallèle à ' +
         pt('(AC)') + ' passant par ' + pt('B') + '.', ok: false, p: 2,
      d: pt('(AC)') + ' est une diagonale : rien ne lui est parallèle dans la construction. On ' +
         'trace la parallèle à ' + pt('(BC)') + ' passant par ' + pt('A') + ' et la parallèle ' +
         'à ' + pt('(AB)') + ' passant par ' + pt('C') + '.' },
    { t: 'Un quadrilatère ' + pt('ABCD') + ' qui vérifie ' + pt('AD = BC') + ' et ' +
         pt('CD = AB') + ' est <b>forcément</b> un parallélogramme.', ok: false, p: 4,
      d: 'Pas forcément : les deux arcs de la construction se coupent en deux points, et l\'un ' +
         'd\'eux donne un quadrilatère <b>croisé</b>. La propriété ne suffit que pour un ' +
         'quadrilatère non croisé.' }
  ];

  function qVraiFaux(rnd, palier) {
    var a = rnd.choix(AFFIRMATIONS.filter(function (x) { return x.p <= palier; }));
    return {
      enonce: 'On connaît ' + pt('A') + ', ' + pt('B') + ' et ' + pt('C') + ', et on veut ' +
        'construire ' + pt('D') + ' pour que ' + pt('ABCD') + ' soit un parallélogramme.<br>' +
        'Vrai ou faux ?<br>' + a.t,
      type: 'vraifaux',
      correct: a.ok ? 0 : 1,
      etapes: [(a.ok ? '<b>Vrai.</b> ' : '<b>Faux.</b> ') + a.d],
      indices: ['Fais un croquis de ' + pt('ABCD') + ' : repère les côtés opposés et les ' +
                'deux diagonales.'],
      duree: 45
    };
  }

  /* ===================================================================== */
  MathsExos.register({
    id: 'construire-parallelogramme', competence: 'construire-parallelogramme', level: '5eme',
    titre: 'Construire un parallélogramme', paliers: 4,

    genere: function (rnd, palier) {
      // D'abord savoir quoi reporter, puis construire pour de bon au compas,
      // enfin la construction à partir des diagonales et le piège du croisement.
      var quoi = rnd.choix(
        palier === 1 ? ['rayon', 'rayon', 'propriete', 'vf', 'mesure'] :
        palier === 2 ? ['mesure', 'mesure', 'rayon', 'etape', 'propriete', 'centre', 'vf'] :
        palier === 3 ? ['mesure', 'diag', 'etape', 'centre', 'piege', 'vf'] :
                       ['mesure', 'diag', 'diag', 'etape', 'piege', 'vf']);

      if (quoi === 'mesure') return qMesure(rnd);
      if (quoi === 'diag') return qDiag(rnd);
      if (quoi === 'rayon') return qRayon(rnd);
      if (quoi === 'etape') return qEtape(rnd);
      if (quoi === 'propriete') return qPropriete(rnd);
      if (quoi === 'centre') return qCentre(rnd);
      if (quoi === 'piege') return qPiege(rnd);
      return qVraiFaux(rnd, palier);
    }
  });

})();
