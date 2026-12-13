/*
 * Programme de calcul et expression de f(x) (2nde) — dans les deux sens.
 *
 * Un programme de calcul est une chaîne d'opérations :
 *
 *     choisir un nombre → prendre l'inverse → prendre l'opposé → ajouter 3
 *
 * Si le nombre choisi s'appelle x, le résultat est f(x) = −1/x + 3. Toute la
 * leçon tient en une figure, lue de haut en bas : trois colonnes qui avancent
 * ensemble, ligne après ligne —
 *
 *   — la CONSIGNE (« Multiplier par 2 ») ;
 *   — l'EXPRESSION obtenue à ce moment-là, avec x ;
 *   — le même calcul fait sur un NOMBRE, pour garder les pieds sur terre.
 *
 * Deux sens de lecture, au choix :
 *
 *   1) DU PROGRAMME À L'EXPRESSION. Les consignes sont données ; l'expression
 *      se construit opération par opération. Le point dur est montré là où il
 *      se produit : une opération porte sur TOUT le résultat précédent, d'où
 *      les parenthèses (2(x + 3), (x + 1)²) ou la barre de fraction.
 *   2) DE L'EXPRESSION AU PROGRAMME. L'expression est donnée ; on se demande
 *      dans quel ordre on ferait les calculs si x était un nombre. La partie
 *      déjà calculée s'allume en orange dans l'expression, et la consigne
 *      correspondante s'écrit.
 *
 * Rien n'est écrit à la main : les expressions, leurs parenthèses et les
 * calculs exacts viennent de js/programmes-base.js. L'élève peut fabriquer son
 * propre programme, opération par opération.
 *
 * Même discipline que les autres leçons animées : état absolu par étape,
 * rafraîchissement explicite.
 */
MathsView.register({
  id: 'fonctions-programme-calcul',
  title: 'Programme de calcul et expression de f(x)',
  level: '2nde',
  category: 'analyse',
  subcategory: 'Fonctions',
  exercices: ['programme-calcul'],
  theme: 'Fonctions — du programme de calcul à l\'expression de f(x), et retour',
  description:
    'Un <strong>programme de calcul</strong> est une suite d\'opérations : on choisit un ' +
    'nombre, puis on lui applique les consignes <strong>l\'une après l\'autre</strong>. ' +
    'Si le nombre de départ s\'appelle \\(x\\), le résultat s\'appelle \\(f(x)\\) : le ' +
    'programme définit une <strong>fonction</strong>.' +
    '<br>La figure se lit de haut en bas, sur trois colonnes : la <strong>consigne</strong>, ' +
    'l\'<strong>expression</strong> obtenue avec \\(x\\), et le même calcul sur un ' +
    '<strong>nombre</strong>.' +
    '<br>Choisis un <strong>sens</strong> — du programme à l\'expression, ou de ' +
    'l\'expression au programme — puis un exemple, et clique sur <strong>▶ Animer</strong>. ' +
    'Tu peux aussi <strong>fabriquer ton programme</strong>, opération par opération.',
  notes:
    '<ul>' +
    '<li><strong>Du programme à l\'expression.</strong> On part de \\(x\\) et on écrit le ' +
    'résultat après chaque consigne. « Multiplier par 2, puis ajouter 3 » : ' +
    '\\(x\\mapsto 2x\\mapsto 2x+3\\).</li>' +
    '<li><strong>Une opération porte sur tout le résultat précédent.</strong> C\'est le ' +
    'rôle des <strong>parenthèses</strong> : « ajouter 3, puis multiplier par 2 » donne ' +
    '\\(2(x+3)\\), pas \\(x+3\\times 2\\). De même pour le carré — \\((x+1)^2\\) — et pour ' +
    'l\'opposé — \\(-(x+1)\\).</li>' +
    '<li><strong>La barre de fraction fait office de parenthèses.</strong> Diviser par 4 ' +
    'tout le résultat : \\(\\dfrac{x+1}{4}\\). Prendre l\'inverse de tout le résultat : ' +
    '\\(\\dfrac{1}{x^2+1}\\).</li>' +
    '<li><strong>L\'ordre compte.</strong> Les mêmes consignes dans un autre ordre donnent ' +
    'une autre fonction : \\(2x+3\\) et \\(2(x+3)=2x+6\\) ne sont pas égales.</li>' +
    '<li><strong>De l\'expression au programme.</strong> On se demande : « si \\(x\\) était ' +
    'un nombre, dans quel ordre ferais-je les calculs ? » Ce sont les <strong>priorités' +
    '</strong> : d\'abord les parenthèses, puis les carrés, puis les multiplications et ' +
    'divisions, enfin les additions et soustractions. Dans \\((x+1)^2-4\\) : ajouter 1, ' +
    'élever au carré, soustraire 4.</li>' +
    '<li><strong>La dernière opération</strong> est celle qui « enveloppe » toute ' +
    'l\'expression. Dans \\(\\dfrac{1}{x^2+1}\\), c\'est l\'inverse ; dans \\(-\\dfrac1x+3\\), ' +
    'c\'est l\'addition.</li>' +
    '<li><strong>Inverse ou opposé ?</strong> L\'<em>opposé</em> de \\(x\\) est \\(-x\\) ' +
    '(on change le signe) ; l\'<em>inverse</em> de \\(x\\) est \\(\\dfrac1x\\) (on divise 1 ' +
    'par \\(x\\)). L\'opposé de 5 est \\(-5\\), son inverse est \\(\\dfrac15\\).</li>' +
    '<li><strong>Quand le programme s\'arrête.</strong> 0 n\'a pas d\'inverse, un nombre ' +
    'négatif n\'a pas de racine carrée : pour certains nombres de départ, le programme ne ' +
    'va pas au bout. Ces nombres n\'ont pas d\'image — ils ne sont pas dans l\'ensemble de ' +
    'définition de \\(f\\).</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Programme de calcul et expression',
    figures: [{
      legende: 'Inverse, opposé, ajouter 3 : chaque opération porte sur tout ce qui précède.',
      boundingbox: [0, 6, 30, 0],
      keepaspectratio: false,
      largeur: 100, hauteur: 20,
      dessine: function (board) {
        var g = '#334155', k = '#ea580c', b = '#2563eb';
        var X = [2.2, 9.6, 17.4, 26], T = ['x', '1/x', '−1/x', '−1/x + 3'], O = ['inverse', 'opposé', '+ 3'];
        function t(x, y, s, col, fs) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: fs, color: col, cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false });
        }
        X.forEach(function (x, i) {
          var w = i === 3 ? 3.4 : i === 0 ? 1.3 : 2;
          board.create('polygon', [[x - w, 1.2], [x + w, 1.2], [x + w, 3.6], [x - w, 3.6]], { fillColor: b, fillOpacity: 0.12, fixed: true, highlight: false,
            vertices: { visible: false }, borders: { strokeColor: b, strokeWidth: 1, fixed: true, highlight: false } });
          t(x, 2.4, T[i], b, 10);
          if (i === 3) return;
          var w2 = i === 2 ? 3.4 : 2;
          board.create('segment', [[x + w + 0.3, 2.4], [X[i + 1] - w2 - 0.3, 2.4]], { strokeColor: g, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 }, fixed: true, highlight: false });
          t((x + w + X[i + 1] - w2) / 2, 4.6, O[i], k, 9);
        });
      }
    }],
    points: [
      'Un <b>programme de calcul</b> est une suite d\'opérations. Si le nombre de départ est \\( x \\), le résultat est \\( f(x) \\).',
      'Chaque opération porte sur <b>tout</b> le résultat précédent : <b>parenthèses</b> pour ×, carré, opposé ; <b>barre de fraction</b> pour ÷ et inverse.',
      '<b>L\'ordre compte</b> : « × 2 puis + 3 » donne \\( 2x + 3 \\) ; « + 3 puis × 2 » donne \\( 2(x + 3) \\).',
      'De l\'expression au programme : on suit les <b>priorités</b> (parenthèses, carrés, × ÷, puis + −). La dernière opération enveloppe toute l\'expression.'
    ],
    exemples: [
      '\\( f(x) = (x + 1)^2 - 4 \\) : ajouter 1, élever au carré, soustraire 4.',
      '\\( f(x) = \\dfrac{1}{x^2 + 1} \\) : élever au carré, ajouter 1, prendre l\'inverse.',
      'Opposé de 5 : \\( -5 \\). Inverse de 5 : \\( \\dfrac15 \\).'
    ]
  },

  setup: function (board, mv) {
    var P = window.MathsProgrammes;
    if (!P) { console.error('Programme de calcul : js/programmes-base.js n\'est pas chargé.'); return; }
    var op = P.op;

    /* ==================================================================== */
    /* Palette et écritures                                                  */
    /* ==================================================================== */
    var C_X = '#2563eb', CK = '#ea580c', C_N = '#7c3aed', C_OK = '#16a34a', INK = '#334155', SOFT = '#94a3b8';
    var MAXI = 4;                                         // opérations au plus

    function coul(c, s) { return '<span style="color:' + c + '">' + s + '</span>'; }
    function minus(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
    function estSomme(a) { return a.t === 'add' || a.t === 'sub'; }
    function estNeg(a) { return a.t === 'oppose' || (a.t === 'mul' && a.k < 0); }
    // une valeur, écrite exactement — et arrondie quand elle ne tombe pas juste
    function valeur(V) { return P.html(V.a) + (V.q ? '' : ' ≈ ' + P.nb(V.v)); }

    var PRESETS = [
      [op('mul', 2), op('add', 3)],
      [op('add', 3), op('mul', 2)],
      [op('inverse'), op('oppose'), op('add', 3)],
      [op('add', 1), op('carre'), op('sub', 4)],
      [op('carre'), op('add', 1), op('inverse')],
      [op('mul', 2), op('sub', 5), op('racine')]
    ];
    function resume(ops) { return ops.map(P.court).join(' ; '); }
    function memeProg(A, B) { return A.length === B.length && A.every(function (o, i) { return o.t === B[i].t && o.k === B[i].k; }); }

    /* ==================================================================== */
    /* Ce que chaque étape dit                                               */
    /* ==================================================================== */
    /* Sens « programme → expression » : pourquoi l'expression s'écrit ainsi. */
    function ecrit(o, prec) {
      var x = prec.t === 'x', tout = x ? 'x' : '<b>tout</b> le résultat précédent';
      switch (o.t) {
        case 'add': return 'On ajoute ' + o.k + (x ? ' à x.' : ' au résultat précédent.');
        case 'sub': return 'On soustrait ' + o.k + (x ? ' à x.' : ' au résultat précédent.');
        case 'mul':
          if (x) return P.ecritK(o.k) + ' × x s\'écrit ' + P.ecritK(o.k) + 'x.';
          if (estSomme(prec) || estNeg(prec)) return 'On multiplie <b>tout</b> le résultat précédent par ' + P.ecritK(o.k) + ' : on le met entre <b>parenthèses</b>.';
          return 'On multiplie le résultat précédent par ' + P.ecritK(o.k) + '.';
        case 'div': return 'On divise ' + tout + ' par ' + o.k + ' : il passe <b>au-dessus</b> de la barre de fraction.';
        case 'carre': return x ? 'x au carré s\'écrit x².' : 'On élève au carré <b>tout</b> le résultat précédent : les <b>parenthèses</b> sont indispensables.';
        case 'inverse': return 'L\'inverse d\'un nombre, c\'est 1 divisé par ce nombre : ' + (x ? 'l\'inverse de x est 1 sur x.' : '<b>tout</b> le résultat précédent passe <b>sous</b> la barre de fraction.');
        case 'oppose': return estSomme(prec) || estNeg(prec) ? 'L\'opposé de <b>tout</b> le résultat précédent : un « − » devant des <b>parenthèses</b>.'
                                                             : 'Prendre l\'opposé, c\'est changer le signe : on écrit « − » devant.';
        case 'racine': return x ? 'La racine carrée de x s\'écrit √x.' : '<b>Tout</b> le résultat précédent passe sous la racine.';
      }
      return '';
    }
    // la fin de la légende de la figure : ce qui tient tout le résultat précédent
    function suffixe(o, prec) {
      if (prec.t === 'x') return '.';
      if ((o.t === 'mul' || o.t === 'oppose') && (estSomme(prec) || estNeg(prec)) || o.t === 'carre') return ' — avec des <b>parenthèses</b>.';
      if (o.t === 'div' || o.t === 'inverse') return ' — tout passe ' + (o.t === 'div' ? 'au-dessus de' : 'sous') + ' la barre.';
      if (o.t === 'racine') return ' — tout passe sous la racine.';
      return '.';
    }
    // le piège, là où il y en a un
    function piege(o, prec) {
      if (o.t === 'mul' && estSomme(prec)) return 'Le piège : écrire « ' + P.txt(prec) + ' × ' + P.ecritK(o.k) + ' ». Sans parenthèses, seul ' + prec.k + ' serait multiplié.';
      if (o.t === 'carre' && estSomme(prec)) return 'Le piège : écrire « ' + P.txt(prec) + '² ». Sans parenthèses, seul ' + prec.k + ' serait au carré.';
      if (o.t === 'carre' && prec.t === 'mul') return 'Le piège : écrire « ' + P.txt(prec) + '² ». Sans parenthèses, seul x serait au carré, pas le ' + P.ecritK(prec.k) + '.';
      if (o.t === 'carre' && estNeg(prec)) return 'Le piège : oublier les parenthèses. Le carré doit porter aussi sur le signe « − ».';
      if (o.t === 'oppose' && estSomme(prec)) return 'Le piège : écrire « −' + P.txt(prec) + ' ». Sans parenthèses, le « − » ne porterait que sur le début.';
      if (o.t === 'inverse' && prec.t !== 'x') return 'La barre de fraction joue le rôle des parenthèses : tout ce qui est dessous est calculé d\'abord.';
      if (o.t === 'div' && prec.t !== 'x') return 'La barre de fraction joue le rôle des parenthèses : tout ce qui est dessus est calculé d\'abord.';
      return 'Chaque opération porte sur <b>tout</b> le résultat précédent.';
    }
    /* Sens « expression → programme » : à quoi on reconnaît l'opération. */
    function lit(o, prec) {
      var x = prec.t === 'x';
      switch (o.t) {
        case 'add': case 'sub': return 'Il reste « ' + P.court(o) + ' » à côté : additions et soustractions se font <b>après</b> les multiplications, les carrés et les parenthèses.';
        case 'mul':
          if (x) return 'Le nombre ' + P.ecritK(o.k) + ' est collé à x : c\'est une <b>multiplication</b>, elle est prioritaire.';
          return 'Le nombre ' + P.ecritK(o.k) + ' est devant : une fois ce qui suit calculé, on le <b>multiplie</b> par ' + P.ecritK(o.k) + '.';
        case 'div': return 'La barre de fraction : on calcule d\'abord tout le <b>numérateur</b>, puis on divise par ' + o.k + '.';
        case 'carre': return x ? 'Le carré porte sur x seul : il passe avant le reste.' : 'Le carré porte sur <b>toute</b> la parenthèse : on le calcule une fois la parenthèse terminée.';
        case 'inverse': return x ? '1 sur x : c\'est l\'<b>inverse</b> de x.' : '1 sur… : on calcule d\'abord tout le <b>dénominateur</b>, puis on prend son inverse.';
        case 'oppose': return 'Le signe « − » devant : on prend l\'<b>opposé</b> de ce qu\'on vient de calculer.';
        case 'racine': return x ? '√x : la <b>racine carrée</b> de x.' : 'On calcule d\'abord tout ce qui est <b>sous</b> la racine, puis on prend la racine carrée.';
      }
      return '';
    }

    /* ==================================================================== */
    /* Le problème courant : un programme, lu dans un sens                   */
    /* ==================================================================== */
    var sens = 'prog';                                    // 'prog' : du programme à l'expression ; 'expr' : le contraire
    var xv = 5;                                           // le nombre de la colonne de droite
    var cur = PRESETS[0];
    var D = construit(cur);                               // avant toute création : JSXGraph évalue les textes dès leur naissance

    function construit(ops) {
      var N = P.noeuds(ops), n = ops.length, plan = ['depart'], E = {};
      var liste = ['Choisir un nombre'].concat(ops.map(P.phrase));
      var dern = ops[n - 1];
      if (sens === 'prog') {
        E.depart = { cap: 'Le nombre choisi peut être n\'importe lequel : on l\'appelle ' + coul(C_X, 'x') + '.',
                     lignes: [{ h: 'x', pq: '<b>Choisir un nombre.</b> On ne sait pas lequel : on l\'appelle x.' }],
                     note: 'x représente <b>tous</b> les nombres de départ possibles à la fois.' };
        ops.forEach(function (o, i) {
          var k = 'op' + (i + 1); plan.push(k);
          E[k] = { cap: '<b>' + P.phrase(o) + '</b> : on obtient ' + coul(C_X, P.html(N[i + 1])) + suffixe(o, N[i]),
                   lignes: [{ h: P.html(N[i + 1]), pq: '<b>' + P.phrase(o) + '.</b> ' + ecrit(o, N[i]) }], note: piege(o, N[i]) };
        });
        E.bilan = { cap: 'Le programme associe à chaque nombre x son résultat : on le note f(x).',
                    lignes: [{ h: 'f(x) = ' + P.html(N[n]), pq: 'Le résultat du programme est l\'<b>image</b> de x : on la note f(x).', fin: true }],
                    note: 'Le programme définit une <b>fonction</b> : à chaque nombre de départ, un seul résultat.' };
      } else {
        E.depart = { cap: 'Le point de départ du programme, c\'est ' + coul(CK, 'x') + ' : on le repère dans l\'expression.',
                     lignes: [{ h: 'x', pq: '<b>Choisir un nombre.</b> Dans l\'expression, c\'est x.' }],
                     note: 'La question à se poser : si x était un nombre, <b>dans quel ordre</b> ferais-je les calculs ?' };
        ops.forEach(function (o, i) {
          var k = 'op' + (i + 1); plan.push(k);
          E[k] = { cap: 'On calcule ensuite ' + coul(CK, P.html(N[i + 1])) + ' : <b>' + minus(P.phrase(o)) + '</b>.',
                   lignes: [{ h: P.html(N[i + 1]), pq: '<b>' + P.phrase(o) + '.</b> ' + lit(o, N[i]) }],
                   note: 'En orange dans l\'expression : ce qui est déjà calculé. L\'opération suivante est celle qui s\'applique à ce bloc.' };
        });
        E.bilan = { cap: 'Le programme se lit maintenant de haut en bas.',
                    lignes: [{ h: '<span class="pg-prog-fin">' + liste.join(' → ') + '</span>', pq: 'Le programme de calcul complet :', fin: true }],
                    note: 'La <b>dernière</b> opération — ici « ' + minus(P.phrase(dern)) + ' » — est celle qui enveloppe toute l\'expression.' };
      }
      plan.push('bilan');
      return { ops: ops, N: N, n: n, plan: plan, etapes: E, liste: liste, f: P.fonction(ops) };
    }

    /* ==================================================================== */
    /* L'état de l'animation (absolu)                                        */
    /* ==================================================================== */
    var vis = {};
    function V(k) { return vis[k] || 0; }
    function applyStage(i, p) {
      vis = {};
      D.plan.forEach(function (k, j) { vis[k] = j < i ? 1 : (j === i ? p : 0); });
      refresh(); renderPanel();
    }
    function fini() { return V('bilan') >= 0.999; }
    function etapeCourante() {
      for (var i = D.plan.length - 1; i >= 0; i--) if (V(D.plan[i]) > 0) return D.etapes[D.plan[i]];
      return null;
    }
    // la ligne i (0 : le départ, i : après la i-ème opération) est-elle écrite ?
    function vu(i) { return i <= D.n && V(i === 0 ? 'depart' : 'op' + i) >= 0.5; }
    function niveau() { var l = -1; for (var i = 0; i <= D.n; i++) if (vu(i)) l = i; return l; }

    /* ==================================================================== */
    /* La mise en page, en pixels                                            */
    /* ==================================================================== */
    var CW = board.canvasWidth || 640, CH = board.canvasHeight || 480;
    board.setBoundingBox([0, CH, CW, 0], false);
    var KX = CW / 640;
    var XA = 124 * KX, XB = 368 * KX, XN = 552 * KX;      // consigne, expression, nombre
    var Y_ENT = CH - 30, Y_LEG = CH - 64, Y_COL = CH - 92;
    // les lignes s'espacent quand le programme est court
    function rowY(i) { return CH - 130 - i * (D.n <= 3 ? 96 : 75); }
    function ligneY(i) { return function () { return rowY(i); }; }

    /* ==================================================================== */
    /* La figure                                                             */
    /* ==================================================================== */
    function attr(o, key, v) {
      if (!o._mv) o._mv = {};
      if (o._mv[key] !== v) { o._mv[key] = v; var t = {}; t[key] = v; o.setAttribute(t); }
    }
    function show(o, v) { attr(o, 'visible', !!v); }
    function pt(x, y) { return board.create('point', [x, y], { visible: false, fixed: true, name: '', withLabel: false }); }
    function role(o, r) { o.mvRole = r; return o; }
    function texte(x, y, txt, col, taille, css, opts) {
      var o = { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 13, color: col,
                cssStyle: 'font-weight:800;white-space:nowrap;' + (css || ''), fixed: true, highlight: false, layer: 9, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('text', [x, y, txt], o);
    }
    function fleche(x, i, col, larg) {
      return board.create('segment', [pt(x, function () { return rowY(i - 1) - 23; }), pt(x, function () { return rowY(i) + 23; })],
        { strokeColor: col, strokeWidth: larg, lastArrow: { type: 2, size: 5 }, fixed: true, highlight: false, layer: 5, visible: false });
    }
    function pastille(fond, bord) { return 'background:' + fond + ';padding:3px 11px;border-radius:10px;box-shadow:0 0 0 1.5px ' + bord + ';'; }

    // --- L'en-tête : f(x) = ?, puis l'expression ------------------------------
    function entete() {
      var full = D.N[D.n];
      if (V('bilan') >= 0.5) return coul(C_OK, 'f(x) = ' + P.html(full));
      if (sens === 'prog') return 'f(x) = ' + coul(SOFT, '?');
      var l = niveau();
      return 'f(x) = ' + (l < 0 ? P.html(full) : P.html(full, { noeud: D.N[l], couleur: CK }));
    }
    var ENT = role(texte(CW / 2, Y_ENT, entete, INK, 20, '', { visible: true }), 'entete');
    var LEG = role(texte(CW / 2, Y_LEG, function () {
      var e = etapeCourante();
      if (e) return e.cap;
      return sens === 'prog' ? 'Le programme est donné. Quelle expression fabrique-t-il ?'
                             : 'L\'expression est donnée. Quel programme de calcul la fabrique ?';
    }, INK, 13, 'font-weight:400;', { visible: true }), 'legende');
    role(texte(XA, Y_COL, 'Le programme', SOFT, 12, '', { visible: true }), 'colonne');
    role(texte(XB, Y_COL, 'Avec x', SOFT, 12, '', { visible: true }), 'colonne');
    role(texte(XN, Y_COL, function () { return 'Avec le nombre ' + P.ecritK(xv); }, SOFT, 12, '', { visible: true }), 'colonne');

    // --- Les lignes : consigne, expression, nombre ----------------------------
    function img() { return P.image(D.ops, P.entier(xv)); }
    function nombre(i) {
      var I = img(), w = I.vals[i];
      if (!w) return '';
      if (!w.err) return valeur(w);
      return i === I.err.rang + 1 ? 'impossible' : '—';
    }
    var CONS = [], EXPR = [], NUM = [], FL = [];
    for (var r = 0; r <= MAXI; r++) (function (i) {
      CONS.push(role(texte(XA, ligneY(i), function () { return i <= D.n ? D.liste[i] : ''; }, INK, 13, pastille('#f1f5f9', '#cbd5e1')), 'consigne'));
      EXPR.push(role(texte(XB, ligneY(i), function () { return i <= D.n ? P.html(D.N[i]) : ''; }, C_X, 16, pastille('#eff6ff', '#bfdbfe')), 'expr'));
      NUM.push(role(texte(XN, ligneY(i), function () { return i <= D.n ? nombre(i) : ''; }, C_N, 15, pastille('#f5f3ff', '#ddd6fe')), 'nombre'));
      if (i === 0) { FL.push(null); return; }
      FL.push({
        cons: fleche(XA, i, SOFT, 1.5), expr: fleche(XB, i, CK, 2.5), num: fleche(XN, i, C_N, 1.5),
        etq: role(texte(XB + 12, function () { return (rowY(i - 1) + rowY(i)) / 2; }, function () { return i <= D.n ? P.court(D.ops[i - 1]) : ''; }, CK, 13, '', { anchorX: 'left' }), 'etiquette')
      });
    })(r);

    function refresh() {
      for (var i = 0; i <= MAXI; i++) {
        var la = i <= D.n, ecrite = la && vu(i), consigne = la && (sens === 'prog' || ecrite);
        show(CONS[i], consigne); show(EXPR[i], ecrite); show(NUM[i], ecrite);
        if (i === 0) continue;
        show(FL[i].cons, consigne); show(FL[i].expr, ecrite); show(FL[i].num, ecrite); show(FL[i].etq, ecrite);
      }
    }

    /* ==================================================================== */
    /* Le panneau                                                            */
    /* ==================================================================== */
    function el(tag, cls, txt) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (txt != null) e.textContent = txt;
      return e;
    }
    function bouton(cls, txt, fn) { var b = el('button', cls, txt); b.type = 'button'; b.onclick = fn; return b; }
    var root = el('div', 'eq-ui ineq-ui');

    // le sens de lecture
    var sensEl = el('div', 'ineq-presets');
    var SENS = [['prog', 'Du programme à l\'expression'], ['expr', 'De l\'expression au programme']];
    var sensBtns = SENS.map(function (s) {
      var b = bouton('ineq-preset pg-sens', s[1], function () { sens = s[0]; construitPresets(); arm(cur); });
      sensEl.appendChild(b); return b;
    });
    root.appendChild(sensEl);

    // les exemples et le dé
    var presets = el('div', 'ineq-presets');
    root.appendChild(presets);
    var presetBtns = [];
    var R = { entier: function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
              choix: function (t) { return t[Math.floor(Math.random() * t.length)]; } };
    function etiquette(ops) { return sens === 'prog' ? resume(ops) : 'f(x) = ' + P.txt(P.noeuds(ops)[ops.length]); }
    function construitPresets() {
      presets.innerHTML = '';
      presetBtns = PRESETS.map(function (ops) {
        var b = bouton('ineq-preset pg-prog', etiquette(ops), function () { arm(ops); });
        b.mvOps = ops; presets.appendChild(b); return b;
      });
      presets.appendChild(bouton('eq-rand', sens === 'prog' ? '🎲 Autre programme' : '🎲 Autre expression', function () { arm(P.alea(R, { max: MAXI })); }));
    }

    // fabriquer son programme : chaque bouton ajoute une opération
    var fab = el('div', 'eq-entry');
    fab.appendChild(el('span', 'eq-entry-lab', 'Fabrique ton programme :'));
    var inN = el('input', 'pg-n'); inN.type = 'number'; inN.min = '1'; inN.max = '9'; inN.step = '1'; inN.value = '3';
    var msgEl = el('span', 'pg-msg');
    function litN() { var v = parseInt(inN.value, 10); return isNaN(v) ? 3 : Math.max(1, Math.min(9, v)); }
    function ajoute(t) {
      var k = litN();
      if (cur.length >= MAXI) { msgEl.textContent = MAXI + ' opérations au maximum : retire la dernière avec ⌫.'; return; }
      if ((t === 'mul' || t === 'div') && k === 1) { msgEl.textContent = 'Multiplier ou diviser par 1 ne change rien : choisis un autre nombre.'; return; }
      msgEl.textContent = '';
      arm(cur.concat([t === 'add' || t === 'sub' || t === 'mul' || t === 'div' ? op(t, k) : op(t)]));
    }
    [['add', '+'], ['sub', '−'], ['mul', '×'], ['div', '÷']].forEach(function (b) {
      fab.appendChild(bouton('eq-rand pg-fab', b[1], function () { ajoute(b[0]); }));
    });
    fab.appendChild(inN);
    [['carre', 'carré'], ['inverse', 'inverse'], ['oppose', 'opposé'], ['racine', 'racine']].forEach(function (b) {
      fab.appendChild(bouton('eq-rand pg-fab', b[1], function () { ajoute(b[0]); }));
    });
    fab.appendChild(bouton('eq-rand pg-retire', '⌫', function () {
      if (cur.length <= 1) { msgEl.textContent = 'Il faut au moins une opération.'; return; }
      msgEl.textContent = ''; arm(cur.slice(0, -1));
    }));
    fab.appendChild(msgEl);
    root.appendChild(fab);

    var form = el('div', 'eq-form');
    var formLab = el('span', null, ''), formTxt = el('b', 'eq-form-txt');
    form.appendChild(formLab); form.appendChild(formTxt);
    root.appendChild(form);
    var stageEl = el('div', 'eq-stage'), linesEl = el('div', 'eq-lines');
    stageEl.appendChild(linesEl); root.appendChild(stageEl);
    var noteEl = el('div', 'eq-note');
    root.appendChild(noteEl);
    // le nombre de la colonne de droite
    var essai = el('div', 'eq-entry');
    essai.appendChild(el('span', 'eq-entry-lab', 'Essayer avec le nombre'));
    var inX = el('input', 'pg-x'); inX.type = 'number'; inX.step = '1';
    essai.appendChild(inX);
    root.appendChild(essai);
    mv.extras.appendChild(root);
    var panel = el('div', 'props-panel');

    function renderLines() {
      var lignes = [];
      D.plan.forEach(function (k) {
        if (V(k) < 0.999) return;
        D.etapes[k].lignes.forEach(function (l) {
          lignes.push('<div class="eq-line-note">' + l.pq + '</div><div class="eq-line' + (l.fin ? ' eq-sol' : '') + '">' + l.h + '</div>');
        });
      });
      linesEl.innerHTML = lignes.join('');
    }
    // les mêmes opérations, les deux dernières échangées : une autre fonction ?
    function autreOrdre() {
      if (D.n < 2) return '';
      var ops = D.ops.slice(), a = ops[D.n - 2], b = ops[D.n - 1];
      ops[D.n - 2] = b; ops[D.n - 1] = a;
      var g = P.fonction(ops), memes = [-2.5, -1, 0.5, 2, 3, 7].every(function (x) {
        var u = D.f(x), w = g(x);
        return (isNaN(u) && isNaN(w)) || Math.abs(u - w) < 1e-9;
      });
      if (memes) return '';
      return '<div class="props-label">Dans un autre ordre</div>' +
        '<p style="margin:.2rem 0 .5rem">« ' + P.phrase(b) + ' » <b>avant</b> « ' + minus(P.phrase(a)) + ' » : on obtiendrait ' +
        '<strong>' + P.html(P.noeuds(ops)[D.n]) + '</strong>, une autre fonction. L\'ordre compte.</p>';
    }
    function renderPanel() {
      renderLines();
      var e = etapeCourante();
      noteEl.innerHTML = e ? e.note : '';
      var f = fini(), full = D.N[D.n], I = img();
      var resultat = sens === 'prog'
        ? (f ? 'f(x) = ' + P.html(full) : 'f(x) = … (lance l\'animation)')
        : (f ? D.liste.join(' → ') : '… (lance l\'animation)');
      var aussi = f && P.txt(full, true) !== P.txt(full)
        ? '<p style="margin:.2rem 0 .5rem">Cette expression s\'écrit aussi <strong>' + P.html(full, null, true) + '</strong>.</p>' : '';
      var chaine = [], essaiTxt;
      for (var i = 0; i <= D.n && !I.vals[i].err; i++) chaine.push(valeur(I.vals[i]));
      if (I.err) {
        var fautif = D.ops[I.err.rang], avant = P.html(I.vals[I.err.rang].a);
        essaiTxt = chaine.join(' → ') + ' → <strong style="color:#dc2626">impossible</strong>.<br>Le programme s\'arrête à « ' + minus(P.phrase(fautif)) + ' » : ' +
          (I.err.err === 'zero' ? avant + ' n\'a pas d\'inverse.' : avant + ' est négatif, il n\'a pas de racine carrée.') +
          ' Le nombre ' + P.ecritK(xv) + ' <strong>n\'a pas d\'image</strong>.';
      } else {
        essaiTxt = chaine.join(' → ') + '.<br>Le résultat : <strong style="color:' + C_N + '">f(' + P.ecritK(xv) + ') = ' + valeur(I.resultat) + '</strong>.';
      }
      panel.innerHTML =
        '<div class="props-label">' + (sens === 'prog' ? 'L\'expression' : 'Le programme') + '</div>' +
        '<p style="margin:.2rem 0 .5rem;font-size:1.15rem;font-weight:800;color:' + (f ? C_OK : SOFT) + '">' + resultat + '</p>' + aussi +
        '<div class="props-label">Avec le nombre ' + P.ecritK(xv) + '</div>' +
        '<p style="margin:.2rem 0 .5rem">' + essaiTxt + '</p>' +
        (f ? autreOrdre() : '') +
        '<div class="props-label">À retenir</div>' +
        '<p style="margin:.2rem 0 0">Chaque opération porte sur <b>tout</b> le résultat précédent : parenthèses, ou barre de fraction. ' +
        'Pour retrouver le programme, on suit les <b>priorités</b> de calcul.</p>';
    }

    /* ==================================================================== */
    /* Les étapes                                                            */
    /* ==================================================================== */
    var anim = mv.createAnimator();
    function reset() { applyStage(-1, 0); }
    function buildSteps() {
      return D.plan.map(function (k, i) {
        return { dur: k === 'depart' ? 800 : 1200, step: function (p) { applyStage(i, p); }, after: function () { applyStage(i, 1); } };
      });
    }

    /* ==================================================================== */
    /* (Re)démarrage                                                         */
    /* ==================================================================== */
    function arm(ops) {
      if (ops) cur = ops;
      D = construit(cur);
      sensBtns.forEach(function (b, i) { b.className = 'ineq-preset pg-sens' + (SENS[i][0] === sens ? ' active' : ''); });
      presetBtns.forEach(function (b) { b.className = 'ineq-preset pg-prog' + (memeProg(b.mvOps, cur) ? ' active' : ''); });
      formLab.innerHTML = sens === 'prog' ? 'Le programme&nbsp;: ' : 'L\'expression&nbsp;: ';
      formTxt.innerHTML = sens === 'prog' ? D.liste.join(' → ') : 'f(x) = ' + P.html(D.N[D.n]);
      reset();
      anim.runSteps(buildSteps(), reset);
      board.update();
    }
    function litX() { var v = parseInt(inX.value, 10); if (!isNaN(v)) xv = Math.max(-9, Math.min(9, v)); }
    inX.oninput = function () { litX(); renderPanel(); board.update(); };
    inX.onchange = function () { litX(); inX.value = xv; renderPanel(); board.update(); };

    mv.addControls([
      { type: 'button', id: 'play', label: '▶ Animer', onClick: function () { arm(); } }
    ]);
    mv.extras.appendChild(panel);
    inX.value = xv;
    construitPresets();
    arm();
  }
});
