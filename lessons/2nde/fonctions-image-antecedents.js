/*
 * Image et antécédents par le calcul (2nde) — la même fonction, dans les deux sens.
 *
 * La fonction est vue comme une chaîne d'opérations (c'est la leçon
 * « Programme de calcul et expression ») : pour f(x) = (x + 1)² − 4,
 *
 *     x  → ajouter 1 →  x + 1  → carré →  (x + 1)²  → soustraire 4 →  f(x)
 *
 * Tout tient alors en une seule figure, parcourue dans un sens ou dans l'autre :
 *
 *   1) L'IMAGE : on connaît le nombre de DÉPART, on DESCEND la chaîne en
 *      appliquant chaque opération. Le calcul s'écrit ligne à ligne, tout ce
 *      qui est déjà calculé étant remplacé par son résultat. Il n'y a qu'un
 *      chemin : une image est unique.
 *   2) LES ANTÉCÉDENTS : on connaît le RÉSULTAT, on REMONTE la chaîne en
 *      défaisant chaque opération, de la dernière à la première — c'est
 *      résoudre f(x) = k. C'est là que tout se joue : un carré se défait en
 *      DEUX nombres (ou un seul, ou aucun), un inverse ne vaut jamais 0, une
 *      racine carrée n'est jamais négative. D'où deux, un ou zéro antécédent.
 *
 * Les calculs sont exacts (fractions, racines) et viennent de
 * js/programmes-base.js : rien n'est écrit à la main ici.
 *
 * Même discipline que les autres leçons animées : état absolu par étape,
 * rafraîchissement explicite.
 */
MathsView.register({
  id: 'fonctions-image-antecedents',
  title: 'Image et antécédents par le calcul',
  level: '2nde',
  category: 'analyse',
  subcategory: 'Fonctions',
  exercices: ['image-antecedents', 'fn-image'],
  theme: 'Fonctions — calculer une image, retrouver les antécédents en remontant les opérations',
  description:
    'Calculer l\'<strong>image</strong> d\'un nombre, c\'est partir de ce nombre et ' +
    '<strong>descendre</strong> les opérations de la fonction, l\'une après l\'autre. ' +
    'Chercher les <strong>antécédents</strong> d\'un nombre \\(k\\), c\'est faire le chemin ' +
    'inverse : on part du résultat et on <strong>remonte</strong>, en défaisant chaque ' +
    'opération — autrement dit, on résout l\'équation \\(f(x)=k\\).' +
    '<br>Choisis <strong>image</strong> ou <strong>antécédents</strong>, une fonction, un ' +
    'nombre, puis clique sur <strong>▶ Animer</strong> : à gauche les opérations de ' +
    '\\(f\\), à droite les nombres qui descendent… ou qui remontent.' +
    '<br><em>Change le nombre : avec un carré, essaie un nombre négatif ou 0 ; avec un ' +
    'inverse, essaie 0.</em>',
  notes:
    '<ul>' +
    '<li><strong>Le vocabulaire.</strong> Si \\(f(2)=5\\) : 5 est <strong>l\'</strong>image ' +
    'de 2, et 2 est <strong>un</strong> antécédent de 5. L\'article compte : l\'image est ' +
    'unique, les antécédents peuvent être plusieurs.</li>' +
    '<li><strong>Calculer une image.</strong> On remplace \\(x\\) par le nombre — entre ' +
    '<strong>parenthèses</strong> s\'il est négatif — puis on calcule en respectant les ' +
    'priorités : \\(f(-3)=(-3+1)^2-4=(-2)^2-4=4-4=0\\).</li>' +
    '<li><strong>Chercher des antécédents.</strong> On résout \\(f(x)=k\\) en défaisant les ' +
    'opérations <strong>de la dernière à la première</strong> : ajouter se défait en ' +
    'soustrayant, multiplier en divisant, l\'opposé par l\'opposé, l\'inverse par ' +
    'l\'inverse.</li>' +
    '<li><strong>Le carré se défait en deux nombres.</strong> \\(A^2=9\\) donne \\(A=3\\) ' +
    '<em>ou</em> \\(A=-3\\). \\(A^2=0\\) donne seulement \\(A=0\\). \\(A^2=-2\\) est ' +
    'impossible : un carré n\'est jamais négatif.</li>' +
    '<li><strong>Les impossibilités.</strong> Un inverse ne vaut jamais 0 ' +
    '(\\(\\frac1A=0\\) n\'a pas de solution) ; une racine carrée n\'est jamais négative ' +
    '(\\(\\sqrt A=-3\\) non plus).</li>' +
    '<li><strong>Combien d\'antécédents ?</strong> Aucun, un seul, deux… cela dépend du ' +
    'nombre et de la fonction. Pour \\(f(x)=(x+1)^2-4\\) : 5 en a deux (\\(-4\\) et 2), ' +
    '\\(-4\\) en a un (\\(-1\\)), \\(-6\\) n\'en a pas.</li>' +
    '<li><strong>Vérifier.</strong> On calcule l\'image de chaque antécédent trouvé : on ' +
    'doit retomber sur \\(k\\). \\(f(-4)=(-3)^2-4=5\\) et \\(f(2)=3^2-4=5\\).</li>' +
    '<li><strong>Et sur le graphique ?</strong> L\'image de \\(a\\) est l\'ordonnée du ' +
    'point de la courbe d\'abscisse \\(a\\) ; les antécédents de \\(k\\) sont les ' +
    'abscisses des points de la courbe d\'ordonnée \\(k\\). Le calcul donne les valeurs ' +
    'exactes, le graphique des valeurs approchées.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Image et antécédents par le calcul',
    figures: [{
      legende: 'f(x) = (x + 1)² − 4. Image : on descend. Antécédents : on remonte en défaisant.',
      boundingbox: [0, 9, 30, 0],
      keepaspectratio: false,
      largeur: 100, hauteur: 30,
      dessine: function (board) {
        var g = '#334155', bl = '#2563eb', o = '#ea580c', v = '#7c3aed';
        var X = [2.4, 10.4, 19.2, 27], T = ['x', 'x + 1', '(x + 1)²', 'f(x)'];
        var OP = ['+ 1', 'carré', '− 4'], RE = ['− 1', '± racine', '+ 4'];
        var HAUT = ['2', '3', '9', '5'], BAS = ['−4 ou 2', '−3 ou 3', '9', '5'];
        function t(x, y, s, col, fs) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: fs, color: col, cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false });
        }
        function fl(x1, x2, y, col) {
          board.create('segment', [[x1, y], [x2, y]], { strokeColor: col, strokeWidth: 1.5, lastArrow: { type: 2, size: 4 }, fixed: true, highlight: false });
        }
        X.forEach(function (x, i) {
          var w = [1.3, 2.2, 2.7, 1.7][i];
          board.create('polygon', [[x - w, 3.5], [x + w, 3.5], [x + w, 5.5], [x - w, 5.5]], { fillColor: bl, fillOpacity: 0.12, fixed: true, highlight: false,
            vertices: { visible: false }, borders: { strokeColor: bl, strokeWidth: 1, fixed: true, highlight: false } });
          t(x, 4.5, T[i], bl, 9);
          t(x, 7.9, HAUT[i], v, 9); t(x, 1.1, BAS[i], o, 9);
          if (i === 3) return;
          var m = (x + X[i + 1]) / 2;
          fl(x + 1.6, X[i + 1] - 1.6, 7.9, v); t(m, 6.7, OP[i], g, 8);
          fl(X[i + 1] - 2.4, x + 2.6, 1.1, o); t(m, 2.3, RE[i], g, 8);
        });
      }
    }],
    points: [
      '\\( f(a) = b \\) : \\( b \\) est <b>l\'</b>image de \\( a \\) ; \\( a \\) est <b>un</b> antécédent de \\( b \\).',
      '<b>Image</b> : on remplace \\( x \\) par le nombre (entre parenthèses s\'il est négatif) et on calcule. Elle est unique.',
      '<b>Antécédents de \\( k \\)</b> : on résout \\( f(x) = k \\) en défaisant les opérations, de la dernière à la première.',
      '\\( A^2 = 9 \\) donne \\( A = 3 \\) <b>ou</b> \\( A = -3 \\). Un carré n\'est jamais négatif, un inverse jamais nul : il peut y avoir 2, 1 ou 0 antécédent.'
    ],
    exemples: [
      '\\( f(-3) = (-3 + 1)^2 - 4 = (-2)^2 - 4 = 0 \\).',
      '\\( (x + 1)^2 - 4 = 5 \\) ; \\( (x + 1)^2 = 9 \\) ; \\( x + 1 = 3 \\) ou \\( x + 1 = -3 \\) ; \\( x = 2 \\) ou \\( x = -4 \\).',
      '\\( -\\dfrac1x + 3 = 1 \\) ; \\( -\\dfrac1x = -2 \\) ; \\( \\dfrac1x = 2 \\) ; \\( x = \\dfrac12 \\).'
    ]
  },

  setup: function (board, mv) {
    var P = window.MathsProgrammes;
    if (!P) { console.error('Image et antécédents : js/programmes-base.js n\'est pas chargé.'); return; }
    var op = P.op;

    /* ==================================================================== */
    /* Palette et écritures                                                  */
    /* ==================================================================== */
    var C_X = '#2563eb', CK = '#ea580c', C_N = '#7c3aed', C_OK = '#16a34a', C_KO = '#dc2626', INK = '#334155', SOFT = '#94a3b8';
    var MAXI = 4;

    function coul(c, s) { return '<span style="color:' + c + '">' + s + '</span>'; }
    function minus(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
    function valeur(V) { return P.html(V.a) + (V.q ? '' : ' ≈ ' + P.nb(V.v)); }
    var OU = '<span class="pg-ou">ou</span>';
    function liste(vals) {                                // « −4 et 2 »
      var t = vals.map(valeur);
      return t.length <= 1 ? t.join('') : t.slice(0, -1).join(', ') + ' et ' + t[t.length - 1];
    }

    /* Les fonctions proposées, chacune avec un nombre de départ et un résultat
       qui font voir quelque chose. */
    var PRESETS = [
      { ops: [op('mul', 2), op('add', 3)], a: -3, k: 7 },
      { ops: [op('add', 1), op('carre'), op('sub', 4)], a: -3, k: 5 },
      { ops: [op('inverse'), op('oppose'), op('add', 3)], a: 5, k: 1 },
      { ops: [op('carre'), op('add', 1), op('inverse')], a: 2, k: 1 },
      { ops: [op('mul', 2), op('sub', 5), op('racine')], a: 7, k: 3 },
      { ops: [op('sub', 1), op('carre'), op('oppose')], a: 4, k: -4 }
    ];
    function memeProg(A, B) { return A.length === B.length && A.every(function (o, i) { return o.t === B[i].t && o.k === B[i].k; }); }

    /* ==================================================================== */
    /* Défaire une opération : ce qu'on en dit                               */
    /* ==================================================================== */
    function defaire(o, detail, avant) {
      // avant : l'expression sur laquelle porte l'opération (écrite pour l'élève)
      var dit = [];
      detail.forEach(function (d) {
        var b = valeur(d.de), m;
        switch (d.cas) {
          case 'deux': m = '<b>Deux</b> nombres ont pour carré ' + b + ' : ' + valeur(d.vals[1]) + ' et ' + valeur(d.vals[0]) + '.'; break;
          case 'un': m = 'Un seul nombre a pour carré 0 : c\'est 0.'; break;
          case 'carreNeg': m = 'Un carré n\'est <b>jamais négatif</b> : aucun nombre n\'a pour carré ' + b + '.'; break;
          case 'inverseNul': m = 'Un inverse ne vaut <b>jamais 0</b> : c\'est impossible.'; break;
          case 'racineNeg': m = 'Une racine carrée n\'est <b>jamais négative</b> : elle ne peut pas valoir ' + b + '.'; break;
          default:
            switch (o.t) {
              case 'add': m = 'On défait « ajouter ' + o.k + ' » : on <b>soustrait ' + o.k + '</b> des deux côtés.'; break;
              case 'sub': m = 'On défait « soustraire ' + o.k + ' » : on <b>ajoute ' + o.k + '</b> des deux côtés.'; break;
              case 'mul': m = 'On défait « multiplier par ' + P.ecritK(o.k) + ' » : on <b>divise par ' + P.ecritK(o.k) + '</b> des deux côtés.'; break;
              case 'div': m = 'On défait « diviser par ' + o.k + ' » : on <b>multiplie par ' + o.k + '</b> des deux côtés.'; break;
              case 'oppose': m = 'On défait « prendre l\'opposé » en prenant encore l\'<b>opposé</b>.'; break;
              case 'inverse': m = 'On défait « prendre l\'inverse » en prenant encore l\'<b>inverse</b>.'; break;
              case 'racine': m = 'On défait la racine carrée en élevant au <b>carré</b>.'; break;
            }
        }
        if (dit.indexOf(m) < 0) dit.push(m);
      });
      return dit.join(' ');
    }
    function noteRetour(o, detail) {
      var cas = detail.map(function (d) { return d.cas; });
      if (cas.indexOf('deux') >= 0) return 'Le piège : oublier le nombre <b>négatif</b>. Un nombre positif est le carré de deux nombres opposés.';
      if (cas.indexOf('carreNeg') >= 0 || cas.indexOf('inverseNul') >= 0 || cas.indexOf('racineNeg') >= 0) return 'Quand une étape est impossible, ce chemin ne mène à aucun antécédent.';
      if (o.t === 'inverse') return 'Si l\'inverse d\'un nombre vaut b, ce nombre est l\'inverse de b.';
      return 'Défaire une opération, c\'est appliquer l\'opération <b>contraire</b> aux deux membres de l\'égalité.';
    }

    /* ==================================================================== */
    /* Le problème courant                                                   */
    /* ==================================================================== */
    var mode = 'image';                                   // 'image' ou 'antec'
    var cur = PRESETS[0].ops, av = PRESETS[0].a, kv = PRESETS[0].k;
    var D = construit();                                  // avant toute création : JSXGraph évalue les textes dès leur naissance

    function construit() {
      var ops = cur, N = P.noeuds(ops), n = ops.length, plan = ['depart'], E = {};
      var o = { ops: ops, N: N, n: n, plan: plan, etapes: E, f: P.fonction(ops) };
      if (mode === 'image') {
        var I = P.image(ops, P.entier(av)), aT = P.ecritK(av), L0 = P.html(I.lignes[0]);
        o.I = I;
        E.depart = { cap: 'On part de ' + coul(C_N, aT) + ' : on remplace x par ' + aT + '.',
                     lignes: [{ h: 'f(' + aT + ') = ' + L0,
                                pq: 'On remplace x par ' + aT + (L0.indexOf('(' + aT + ')') >= 0 ? ' — entre <b>parenthèses</b>, car il est négatif.' : '.') }],
                     note: 'Calculer une image, c\'est suivre les opérations de la fonction <b>dans l\'ordre</b>, de haut en bas.' };
        var dernier = L0;
        for (var i = 1; i <= n; i++) {
          var w = I.vals[i], avant = I.vals[i - 1], oi = ops[i - 1], k = 'op' + i;
          plan.push(k);
          if (w.err) {
            var pourquoi = w.err === 'zero' ? valeur(avant) + ' n\'a pas d\'inverse : on ne peut pas diviser par 0.'
                                            : valeur(avant) + ' est négatif : il n\'a pas de racine carrée.';
            E[k] = { cap: '<b>' + P.phrase(oi) + '</b> : ' + coul(C_KO, 'impossible') + '.',
                     lignes: [{ h: coul(C_KO, 'impossible'), pq: '<b>' + P.phrase(oi) + '.</b> ' + pourquoi }],
                     note: 'Le calcul s\'arrête : ' + aT + ' est une <b>valeur interdite</b> pour cette fonction.' };
            break;
          }
          var calcul = P.html({ t: oi.t, k: oi.k, e: avant.a }) + ' = ' + valeur(w), ligne = P.html(I.lignes[i]);
          E[k] = { cap: '<b>' + P.phrase(oi) + '</b> : ' + calcul + '.',
                   lignes: ligne === dernier ? [] : [{ h: '= ' + ligne, pq: '<b>' + P.phrase(oi) + '</b> : ' + calcul + '.' }],
                   note: 'À chaque ligne, ce qui vient d\'être calculé est remplacé par son résultat.' };
          dernier = ligne;
        }
        E.bilan = I.err
          ? { cap: aT + ' n\'a pas d\'image par f.',
              lignes: [{ h: '<span class="pg-prog-fin">' + aT + ' n\'a pas d\'image par f</span>', pq: 'Le calcul est impossible :', fin: true }],
              note: 'Un nombre qui n\'a pas d\'image n\'est pas dans l\'<b>ensemble de définition</b> de f.' }
          : { cap: 'L\'image de ' + aT + ' par f est ' + coul(C_OK, valeur(I.resultat)) + '.',
              lignes: [{ h: 'f(' + aT + ') = ' + valeur(I.resultat), pq: 'L\'image de ' + aT + ' par f :', fin: true }],
              note: 'Un seul chemin, un seul résultat : l\'image d\'un nombre est <b>unique</b>.' };
        plan.push('bilan');
      } else {
        var A = P.antecedents(ops, P.entier(kv)), kT = P.ecritK(kv);
        o.A = A;
        E.depart = { cap: 'On veut que le résultat soit ' + coul(CK, kT) + ' : on part de la <b>fin</b>.',
                     lignes: [{ h: P.html(N[n]) + ' = ' + kT, pq: 'Chercher les antécédents de ' + kT + ', c\'est résoudre l\'équation <b>f(x) = ' + kT + '</b>.' }],
                     note: 'On connaît la fin du calcul, on cherche le début : on <b>remonte</b>, en défaisant les opérations de la dernière à la première.' };
        for (var j = n; j >= 1; j--) {
          var oj = ops[j - 1], det = A.pas[j], vals = A.niveaux[j - 1], kj = 'r' + j;
          plan.push(kj);
          var dit = defaire(oj, det);
          var eq = vals.length ? vals.map(function (W) { return P.html(N[j - 1]) + ' = ' + valeur(W); }).join(OU) : coul(C_KO, 'impossible');
          E[kj] = { cap: vals.length ? 'On défait « ' + minus(P.phrase(oj)) + ' » : ' + coul(CK, P.courtRetour(oj)) + '.' : dit,
                    lignes: [{ h: eq, pq: dit }], note: noteRetour(oj, det) };
          if (!vals.length) break;
        }
        var S = A.sols, f = o.f;
        var verif = S.map(function (W) { return 'f(' + P.html(W.a) + ') ' + (W.q ? '= ' : '≈ ') + P.nb(f(W.v)); }).join(' et ');
        E.bilan = S.length === 0
          ? { cap: kT + ' n\'a <b>aucun</b> antécédent par f.',
              lignes: [{ h: '<span class="pg-prog-fin">' + kT + ' n\'a pas d\'antécédent par f</span>', pq: 'L\'équation f(x) = ' + kT + ' n\'a pas de solution :', fin: true }],
              note: 'Aucun nombre de départ ne donne ' + kT + ' : cela arrive, alors qu\'un nombre a toujours au plus une image.' }
          : { cap: S.length === 1 ? kT + ' a <b>un seul</b> antécédent : ' + coul(C_OK, valeur(S[0])) + '.'
                                  : kT + ' a <b>' + (S.length === 2 ? 'deux' : S.length) + '</b> antécédents : ' + coul(C_OK, liste(S)) + '.',
              lignes: [{ h: '<span class="pg-prog-fin">' + (S.length === 1 ? 'L\'antécédent de ' + kT + ' est ' + valeur(S[0]) : 'Les antécédents de ' + kT + ' sont ' + liste(S)) + '</span>',
                         pq: 'On vérifie en calculant ' + (S.length === 1 ? 'son image' : 'leurs images') + ' : ' + verif + '.', fin: true }],
              note: 'Un nombre peut avoir <b>plusieurs</b> antécédents, un seul, ou aucun — mais jamais plus d\'une image.' };
        plan.push('bilan');
      }
      return o;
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
    // la valeur de la ligne i (après i opérations) est-elle écrite ?
    function vu(i) {
      if (i > D.n) return false;
      if (mode === 'image') return V(i === 0 ? 'depart' : 'op' + i) >= 0.5;
      return V(i === D.n ? 'depart' : 'r' + (i + 1)) >= 0.5;
    }

    /* ==================================================================== */
    /* La mise en page, en pixels                                            */
    /* ==================================================================== */
    var CW = board.canvasWidth || 640, CH = board.canvasHeight || 480;
    board.setBoundingBox([0, CH, CW, 0], false);
    var KX = CW / 640;
    var XE = 178 * KX, XV = 462 * KX;                     // les opérations de f, les nombres
    var Y_ENT = CH - 30, Y_LEG = CH - 64, Y_COL = CH - 92;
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
    // une flèche entre deux lignes : vers le bas (sens = 1) ou vers le haut (sens = −1)
    function fleche(x, i, col, larg, sens) {
      var haut = pt(x, function () { return rowY(i - 1) - 23; }), bas = pt(x, function () { return rowY(i) + 23; });
      return board.create('segment', sens > 0 ? [haut, bas] : [bas, haut],
        { strokeColor: col, strokeWidth: larg, lastArrow: { type: 2, size: 5 }, fixed: true, highlight: false, layer: 5, visible: false });
    }
    function entre(i) { return function () { return (rowY(i - 1) + rowY(i)) / 2; }; }
    function pastille(fond, bord) { return 'background:' + fond + ';padding:3px 11px;border-radius:10px;box-shadow:0 0 0 1.5px ' + bord + ';'; }

    // --- L'en-tête : la question, puis la réponse -----------------------------
    function entete() {
      var b = V('bilan') >= 0.5;
      if (mode === 'image') {
        var aT = P.ecritK(av);
        if (!b) return 'f(' + aT + ') = ' + coul(SOFT, '?');
        return D.I.err ? coul(C_KO, aT + ' n\'a pas d\'image') : coul(C_OK, 'f(' + aT + ') = ' + valeur(D.I.resultat));
      }
      var kT = P.ecritK(kv), S = D.A.sols;
      if (!b) return P.html(D.N[D.n]) + ' = ' + coul(CK, kT);
      if (!S.length) return coul(C_KO, kT + ' n\'a pas d\'antécédent');
      return coul(C_OK, S.map(function (W) { return 'x = ' + valeur(W); }).join(OU));
    }
    role(texte(CW / 2, Y_ENT, entete, INK, 20, '', { visible: true }), 'entete');
    role(texte(CW / 2, Y_LEG, function () {
      var e = etapeCourante();
      if (e) return e.cap;
      return mode === 'image' ? 'On connaît le nombre de départ : quel est le résultat ?'
                              : 'On connaît le résultat : de quel(s) nombre(s) est-on parti ?';
    }, INK, 13, 'font-weight:400;', { visible: true }), 'legende');
    role(texte(XE, Y_COL, 'Les opérations de f', SOFT, 12, '', { visible: true }), 'colonne');
    role(texte(XV, Y_COL, function () { return mode === 'image' ? 'On descend : l\'image' : 'On remonte : les antécédents'; }, SOFT, 12, '', { visible: true }), 'colonne');

    // --- Les lignes -----------------------------------------------------------
    function nombre(i) {
      if (i > D.n) return '';
      if (mode === 'image') {
        var w = D.I.vals[i];
        if (!w.err) return valeur(w);
        return i === D.I.err.rang + 1 ? coul(C_KO, 'impossible') : '';
      }
      var L = D.A.niveaux[i];
      return L.length ? L.map(valeur).join(OU) : coul(C_KO, 'impossible');
    }
    var EXPR = [], VAL = [], FL = [];
    for (var r = 0; r <= MAXI; r++) (function (i) {
      EXPR.push(role(texte(XE, ligneY(i), function () { return i <= D.n ? P.html(D.N[i]) : ''; }, C_X, 16, pastille('#eff6ff', '#bfdbfe')), 'expr'));
      VAL.push(role(texte(XV, ligneY(i), function () { return nombre(i); }, C_N, 15, pastille('#f5f3ff', '#ddd6fe')), 'valeur'));
      if (i === 0) { FL.push(null); return; }
      FL.push({
        machine: fleche(XE, i, SOFT, 1.5, 1),
        etqMachine: role(texte(XE + 12, entre(i), function () { return i <= D.n ? P.court(D.ops[i - 1]) : ''; }, INK, 12, '', { anchorX: 'left' }), 'operation'),
        bas: fleche(XV, i, C_N, 2.5, 1), haut: fleche(XV, i, CK, 2.5, -1),
        etqBas: role(texte(XV + 12, entre(i), function () { return i <= D.n ? P.court(D.ops[i - 1]) : ''; }, C_N, 13, '', { anchorX: 'left' }), 'descend'),
        etqHaut: role(texte(XV + 12, entre(i), function () { return i <= D.n ? P.courtRetour(D.ops[i - 1]) : ''; }, CK, 13, '', { anchorX: 'left' }), 'remonte')
      });
    })(r);

    function refresh() {
      for (var i = 0; i <= MAXI; i++) {
        var la = i <= D.n;
        show(EXPR[i], la); show(VAL[i], la && vu(i));
        if (i === 0) continue;
        var desc = la && mode === 'image' && vu(i), mont = la && mode === 'antec' && vu(i - 1);
        show(FL[i].machine, la); show(FL[i].etqMachine, la);
        show(FL[i].bas, desc); show(FL[i].etqBas, desc);
        show(FL[i].haut, mont); show(FL[i].etqHaut, mont);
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

    var modeEl = el('div', 'ineq-presets');
    var MODES = [['image', 'Calculer une image'], ['antec', 'Chercher les antécédents']];
    var modeBtns = MODES.map(function (m) {
      var b = bouton('ineq-preset pg-mode', m[1], function () { mode = m[0]; arm(); });
      modeEl.appendChild(b); return b;
    });
    root.appendChild(modeEl);

    var presets = el('div', 'ineq-presets');
    var presetBtns = PRESETS.map(function (pr) {
      var b = bouton('ineq-preset pg-prog', 'f(x) = ' + P.txt(P.noeuds(pr.ops)[pr.ops.length]), function () { cur = pr.ops; av = pr.a; kv = pr.k; arm(); });
      b.mvOps = pr.ops; presets.appendChild(b); return b;
    });
    var R = { entier: function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); },
              choix: function (t) { return t[Math.floor(Math.random() * t.length)]; } };
    // le dé : une fonction, un nombre qui a une image, et un résultat atteint par un entier
    function hasard() {
      cur = P.alea(R, { max: 3 });
      var f = P.fonction(cur), i, c;
      for (i = 0; i < 40; i++) { c = R.entier(-5, 6); if (!isNaN(f(c))) { av = c; break; } }
      kv = R.entier(-5, 9);
      for (i = 0; i < 40; i++) {
        c = f(R.entier(-5, 6));
        if (!isNaN(c) && Math.abs(c - Math.round(c)) < 1e-9 && Math.abs(c) <= 60) { kv = Math.round(c); break; }
      }
      arm();
    }
    presets.appendChild(bouton('eq-rand', '🎲 Autre fonction', hasard));
    root.appendChild(presets);

    var form = el('div', 'eq-form');
    var formLab = el('span', null, ''), formTxt = el('b', 'eq-form-txt');
    form.appendChild(formLab); form.appendChild(formTxt);
    root.appendChild(form);
    // le nombre : celui dont on cherche l'image, ou celui dont on cherche les antécédents
    var saisie = el('div', 'eq-entry');
    var saisieLab = el('span', 'eq-entry-lab', '');
    saisie.appendChild(saisieLab);
    var inX = el('input', 'pg-x'); inX.type = 'number'; inX.step = '1';
    saisie.appendChild(inX);
    root.appendChild(saisie);
    var stageEl = el('div', 'eq-stage'), linesEl = el('div', 'eq-lines');
    stageEl.appendChild(linesEl); root.appendChild(stageEl);
    var noteEl = el('div', 'eq-note');
    root.appendChild(noteEl);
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
    function renderPanel() {
      renderLines();
      var e = etapeCourante();
      noteEl.innerHTML = e ? e.note : '';
      var f = fini(), aT = P.ecritK(av), kT = P.ecritK(kv), res, coulRes = SOFT, vocab = '';
      if (!f) res = '… (lance l\'animation)';
      else if (mode === 'image') {
        if (D.I.err) { res = aT + ' n\'a pas d\'image par f.'; coulRes = C_KO; }
        else {
          var y = valeur(D.I.resultat);
          res = 'f(' + aT + ') = ' + y; coulRes = C_OK;
          vocab = '<p style="margin:.2rem 0 .5rem">' + y + ' est <b>l\'image</b> de ' + aT + ' ; et ' + aT + ' est <b>un antécédent</b> de ' + y + '.</p>';
        }
      } else {
        var S = D.A.sols;
        if (!S.length) { res = kT + ' n\'a pas d\'antécédent par f.'; coulRes = C_KO; }
        else {
          res = (S.length === 1 ? 'L\'antécédent de ' + kT + ' est ' : 'Les antécédents de ' + kT + ' sont ') + liste(S) + '.'; coulRes = C_OK;
          vocab = '<p style="margin:.2rem 0 .5rem">' + S.map(function (W) { return 'f(' + P.html(W.a) + ') ' + (W.q ? '= ' : '≈ ') + P.nb(D.f(W.v)); }).join(' ; ') +
                  ' : ' + kT + ' est <b>l\'image</b> de ' + (S.length === 1 ? 'ce nombre' : 'chacun de ces nombres') + '.</p>';
        }
      }
      panel.innerHTML =
        '<div class="props-label">' + (mode === 'image' ? 'L\'image' : 'Les antécédents') + '</div>' +
        '<p style="margin:.2rem 0 .5rem;font-size:1.15rem;font-weight:800;color:' + coulRes + '">' + res + '</p>' + vocab +
        '<div class="props-label">À retenir</div>' +
        '<p style="margin:.2rem 0 0"><b>Image</b> : on descend les opérations, un seul résultat. ' +
        '<b>Antécédents</b> : on remonte en défaisant les opérations — un carré se défait en <b>deux</b> nombres, ' +
        'et certaines étapes sont impossibles : deux, un ou aucun antécédent.</p>';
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
    function arm() {
      D = construit();
      modeBtns.forEach(function (b, i) { b.className = 'ineq-preset pg-mode' + (MODES[i][0] === mode ? ' active' : ''); });
      presetBtns.forEach(function (b) { b.className = 'ineq-preset pg-prog' + (memeProg(b.mvOps, cur) ? ' active' : ''); });
      formLab.innerHTML = 'La fonction&nbsp;: ';
      formTxt.innerHTML = 'f(x) = ' + P.html(D.N[D.n]);
      saisieLab.textContent = mode === 'image' ? 'Calculer l\'image de' : 'Chercher les antécédents de';
      inX.value = mode === 'image' ? av : kv;
      reset();
      anim.runSteps(buildSteps(), reset);
      board.update();
    }
    function litX() {
      var v = parseInt(inX.value, 10);
      if (isNaN(v)) return false;
      v = Math.max(-99, Math.min(99, v));
      if (mode === 'image') av = v; else kv = v;
      return true;
    }
    inX.oninput = function () { if (litX()) { var g = inX.value; arm(); inX.value = g; } };
    inX.onchange = function () { litX(); arm(); };

    mv.addControls([
      { type: 'button', id: 'play', label: '▶ Animer', onClick: function () { arm(); } }
    ]);
    mv.extras.appendChild(panel);
    arm();
  }
});
