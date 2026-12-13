/*
 * Équations x² = k (2nde) — a² − b², produit nul… ou aucune solution.
 *
 * Les équations du second degré que l'on sait résoudre en seconde sont celles
 * qui s'écrivent (px + m)² = K. Trois situations, selon le signe de K :
 *
 *   — K > 0 : on ramène tout à gauche, on reconnaît une DIFFÉRENCE DE DEUX
 *     CARRÉS a² − b², on factorise en (a − b)(a + b), et le produit nul donne
 *     deux petites équations du premier degré. Deux solutions.
 *         x² − 9 = 0 ⟺ (x − 3)(x + 3) = 0 ⟺ x = 3 ou x = −3
 *         (x − 3)² − 16 = 0 ⟺ [(x − 3) − 4][(x − 3) + 4] = 0 ⟺ (x − 7)(x + 1) = 0
 *     K n'a pas besoin d'être un carré parfait : 5 = (√5)².
 *   — K = 0 : un carré n'est nul que si le nombre est nul. Une solution.
 *   — K < 0 : x² + 4 = 0 ⟺ x² = −4, et un carré n'est jamais négatif. Aucune
 *     solution — et x² + 4, SOMME de deux carrés, ne se factorise pas.
 *
 * La figure met côte à côte le calcul et ce qu'il signifie :
 *
 *   à gauche, la résolution s'écrit ligne à ligne, a en bleu et b en orange ;
 *   à droite, la courbe de y = (membre de gauche, une fois ramené à 0). Les
 *   solutions sont les abscisses où elle rencontre l'axe : deux points, un
 *   seul (elle le touche), ou aucun (elle passe entièrement au-dessus, son
 *   point le plus bas est marqué).
 *
 * Chaque problème est fabriqué par prob(p, m, K, forme), qui rend TOUT ce que
 * l'écran affichera : le plan des étapes, les lignes, les remarques, les
 * solutions exactes et le repère de la courbe. Même discipline que les autres
 * leçons animées : état absolu par étape, rafraîchissement explicite, tout ce
 * que lisent les textes calculé avant le premier board.create.
 */
MathsView.register({
  id: 'equations-carres',
  title: 'Équations x² = k : a² − b² et produit nul',
  level: '2nde',
  category: 'algebre',
  subcategory: 'Équations',
  exercices: ['equations-carres'],
  theme: 'Algèbre — x² − 9 = 0 se factorise, x² + 4 = 0 n\'a pas de solution',
  description:
    'Pour résoudre \\(x^2-9=0\\), on reconnaît une <strong>différence de deux carrés</strong> : ' +
    '\\(x^2-3^2=(x-3)(x+3)\\). Un <strong>produit nul</strong> a un facteur nul, donc ' +
    '\\(x=3\\) <strong>ou</strong> \\(x=-3\\) : deux solutions.' +
    '<br>Mais \\(x^2+4=0\\) reviendrait à \\(x^2=-4\\) : <strong>impossible</strong>, un ' +
    'carré n\'est jamais négatif. Aucune solution.' +
    '<br>À gauche, la résolution s\'écrit ligne à ligne ; à droite, la <strong>courbe</strong> ' +
    'montre ce qu\'on cherche : les endroits où elle rencontre l\'axe — deux points, un ' +
    'seul, ou aucun.' +
    '<br>Choisis une famille puis une équation (ou saisis la tienne), et clique sur ' +
    '<strong>▶ Animer</strong>.',
  notes:
    '<ul>' +
    '<li><strong>L\'identité.</strong> \\(a^2-b^2=(a-b)(a+b)\\). Lue de gauche à droite, elle ' +
    '<strong>factorise</strong> une différence de deux carrés.</li>' +
    '<li><strong>La méthode.</strong> On ramène tout dans le membre de gauche (\\(=0\\)), on ' +
    'écrit les deux carrés, on factorise, puis on applique le <strong>produit nul</strong> : ' +
    '\\(x^2=49\\iff x^2-7^2=0\\iff(x-7)(x+7)=0\\iff x=7\\text{ ou }x=-7\\).</li>' +
    '<li><strong>Ne pas oublier la solution négative.</strong> \\(x^2=49\\) n\'a pas pour ' +
    'seule solution 7 : \\((-7)^2=49\\) aussi. \\(S=\\{-7\\,;7\\}\\).</li>' +
    '<li><strong>Quand a est une parenthèse.</strong> ' +
    '\\((x-3)^2-16=[(x-3)-4][(x-3)+4]=(x-7)(x+1)\\) : on garde la parenthèse entière à la ' +
    'place de \\(a\\), puis on réduit chaque crochet.</li>' +
    '<li><strong>Quand k n\'est pas un carré parfait.</strong> Tout nombre positif est le ' +
    'carré de sa racine : \\(5=(\\sqrt5)^2\\). Donc \\(x^2-5=(x-\\sqrt5)(x+\\sqrt5)\\) et ' +
    '\\(S=\\{-\\sqrt5\\,;\\sqrt5\\}\\).</li>' +
    '<li><strong>Le bilan pour \\(x^2=k\\).</strong> Si \\(k&gt;0\\) : deux solutions, ' +
    '\\(\\sqrt k\\) et \\(-\\sqrt k\\). Si \\(k=0\\) : une seule, 0. Si \\(k&lt;0\\) : aucune.</li>' +
    '<li><strong>Une somme de carrés ne se factorise pas.</strong> \\(x^2+4\\) n\'est pas ' +
    '\\((x+2)(x-2)\\) — cela, c\'est \\(x^2-4\\) — ni \\((x+2)^2\\), qui vaut \\(x^2+4x+4\\). ' +
    'Comme \\(x^2\\geqslant0\\), on a \\(x^2+4\\geqslant4\\) : jamais nul.</li>' +
    '<li><strong>Sur la courbe.</strong> Les solutions de \\(x^2-9=0\\) sont les abscisses des ' +
    'points où la courbe de \\(y=x^2-9\\) coupe l\'axe des abscisses. La courbe de ' +
    '\\(y=x^2+4\\) reste au-dessus de l\'axe : elle ne le rencontre jamais.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Équations x² = k',
    figures: [{
      legende: 'y = x² − 9 coupe l\'axe en −3 et 3 ; y = x² + 4 ne le touche jamais.',
      boundingbox: [-5.6, 15, 5.6, -11.5],
      keepaspectratio: false,
      largeur: 52, hauteur: 44,
      dessine: function (board) {
        var g = '#334155', b = '#2563eb', r = '#dc2626', v = '#16a34a';
        function t(x, y, s, col, fs) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: fs || 9, color: col, cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false });
        }
        board.create('segment', [[-5.3, 0], [5.3, 0]], { strokeColor: g, strokeWidth: 1.2, fixed: true, highlight: false });
        board.create('segment', [[0, -10.5], [0, 14.5]], { strokeColor: g, strokeWidth: 1.2, fixed: true, highlight: false });
        board.create('functiongraph', [function (x) { return x * x - 9; }, -4.8, 4.8], { strokeColor: b, strokeWidth: 2, fixed: true, highlight: false });
        board.create('functiongraph', [function (x) { return x * x + 4; }, -3.2, 3.2], { strokeColor: r, strokeWidth: 2, fixed: true, highlight: false });
        [-3, 3].forEach(function (x) {
          board.create('point', [x, 0], { size: 3, fillColor: v, strokeColor: v, name: '', fixed: true, highlight: false });
          t(x + (x < 0 ? -0.9 : 0.9), 1.4, x < 0 ? '−3' : '3', v, 10);
        });
        t(3.4, -6.5, 'x² − 9', b, 9); t(-1.3, 10.5, 'x² + 4', r, 9); t(0.7, 2.9, '4', r, 9);
      }
    }],
    points: [
      '<b>Différence de deux carrés</b> : \\( a^2 - b^2 = (a - b)(a + b) \\). On factorise, puis <b>produit nul</b>.',
      '\\( x^2 = k \\) avec \\( k > 0 \\) : <b>deux</b> solutions, \\( \\sqrt{k} \\) et \\( -\\sqrt{k} \\). N\'oublie pas la négative.',
      '\\( x^2 = 0 \\) : une seule solution, 0.',
      '\\( x^2 = k \\) avec \\( k < 0 \\) : <b>aucune</b> solution, un carré n\'est jamais négatif. Une <b>somme</b> de carrés comme \\( x^2 + 4 \\) ne se factorise pas.'
    ],
    exemples: [
      '\\( x^2 - 9 = 0 \\iff (x - 3)(x + 3) = 0 \\iff x = 3 \\) ou \\( x = -3 \\). \\( S = \\{-3\\,; 3\\} \\).',
      '\\( (x - 3)^2 - 16 = 0 \\iff [(x - 3) - 4][(x - 3) + 4] = 0 \\iff (x - 7)(x + 1) = 0 \\). \\( S = \\{-1\\,; 7\\} \\).',
      '\\( x^2 + 4 = 0 \\iff x^2 = -4 \\) : impossible. \\( S = \\varnothing \\).'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Palette et écritures                                                  */
    /* ==================================================================== */
    var CA = '#2563eb', CB = '#ea580c', C_OK = '#16a34a', C_KO = '#dc2626', INK = '#334155', SOFT = '#94a3b8';

    function fmt(v) { var t = Math.round(v * 100) / 100; if (t === 0) t = 0; return String(t).replace('-', '−').replace('.', ','); }
    function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
    function coul(c, s) { return '<span style="color:' + c + '">' + s + '</span>'; }
    function frac(h, b) { return '<span class="eq-frac"><span class="eq-num">' + h + '</span><span class="eq-den">' + b + '</span></span>'; }
    function rac(k) { return '<span class="pg-rac">√<span class="pg-sous">' + k + '</span></span>'; }
    var OU = '<span class="pg-ou">ou</span>';
    // px + c : « x − 3 », « 2x + 4 », « 2x », « x »
    function lin(p, c) { return (p === 1 ? 'x' : p + 'x') + (c === 0 ? '' : (c < 0 ? ' − ' : ' + ') + Math.abs(c)); }
    // une fraction n/d, écrite irréductible, le signe devant
    function ratio(n, d) {
      if (d < 0) { n = -n; d = -d; }
      var g = pgcd(n, d); n /= g; d /= g;
      return d === 1 ? fmt(n) : (n < 0 ? '−' : '') + frac(Math.abs(n), d);
    }
    function carreParfait(K) { var r = Math.round(Math.sqrt(K)); return r * r === K ? r : null; }
    function pas(etendue) {                               // un pas de graduation « rond »
      var t = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000];
      for (var i = 0; i < t.length; i++) if (t[i] >= etendue / 5) return t[i];
      return 10000;
    }

    /* ==================================================================== */
    /* Le constructeur de problèmes : (px + m)² = K                          */
    /* ==================================================================== */
    /* forme : 'zero' (… − K = 0, … + c = 0) ou 'egal' (… = K). */
    function prob(p, m, K, forme) {
      if (K === 0) forme = 'zero';
      var a = lin(p, m);                                              // ce qui est élevé au carré
      var aPar = m === 0 ? (p === 1 ? 'x' : '(' + a + ')') : '(' + a + ')';
      var A2 = m === 0 ? (p === 1 ? 'x²' : p * p + 'x²') : '(' + a + ')²'; // tel que l'énoncé l'écrit
      var aZero = A2 + (K > 0 ? ' − ' + K : K < 0 ? ' + ' + (-K) : '');   // le membre de gauche, ramené à 0
      var depart = forme === 'egal' ? A2 + ' = ' + fmt(K) : aZero + ' = 0';
      var plan = ['courbe'], E = {}, lignes = [{ cle: null, h: depart }], sols = [], famille, methode, verif = [];
      function pose(cle, h, cap, note) { plan.push(cle); E[cle] = { cap: cap, note: note }; if (h !== null) lignes.push({ cle: cle, h: h }); }
      E.courbe = { cap: 'Résoudre, c\'est chercher où la courbe de y = ' + aZero + ' rencontre l\'axe.',
                   note: 'À droite, la courbe de <b>y = ' + aZero + '</b>. Les solutions de l\'équation sont les <b>abscisses</b> des points où elle rencontre l\'axe horizontal — là où y vaut 0.' };

      if (K > 0) {
        var n = carreParfait(K), b = n !== null ? String(n) : rac(K), b2 = n !== null ? n + '²' : '(' + rac(K) + ')²';
        famille = 'deux'; methode = 'a² − b² = (a − b)(a + b), puis produit nul';
        if (forme === 'egal') pose('zero', aZero + ' = 0', 'On ramène tout à gauche : on soustrait ' + K + ' aux deux membres.',
          'Pour utiliser le produit nul, il faut un membre égal à <b>0</b> : on soustrait ' + K + ' aux deux membres.');
        pose('carres', coul(CA, aPar) + '² − ' + coul(CB, b2) + ' = 0',
          'Deux carrés séparés par un « − » : a² − b², avec a = ' + coul(CA, a) + ' et b = ' + coul(CB, b) + '.',
          'On reconnaît une <b>différence de deux carrés</b>, a² − b² : ' +
          (m === 0 && p > 1 ? p * p + 'x² = (' + a + ')², ' : '') +
          (n !== null ? K + ' = ' + n + '².' : K + ' n\'est pas un carré parfait, mais tout nombre positif est le carré de sa racine : ' + K + ' = (' + rac(K) + ')².') +
          ' Donc <b>a = ' + a + '</b> et <b>b = ' + b + '</b>.');
        var cA = coul(CA, aPar), cB = coul(CB, b), f1, f2, c1 = null, c2 = null;
        if (m === 0) {
          pose('facto', '(' + coul(CA, a) + ' − ' + cB + ')(' + coul(CA, a) + ' + ' + cB + ') = 0',
            'a² − b² = (a − b)(a + b) : l\'équation devient un produit nul.',
            'L\'identité remarquable <b>a² − b² = (a − b)(a + b)</b>, lue de gauche à droite, transforme la différence en <b>produit</b>.');
        } else {
          pose('facto', '[' + cA + ' − ' + cB + '][' + cA + ' + ' + cB + '] = 0',
            'a² − b² = (a − b)(a + b), où a est la parenthèse ' + aPar + ' tout entière.',
            'L\'identité <b>a² − b² = (a − b)(a + b)</b>, avec pour a la parenthèse <b>' + aPar + '</b> tout entière : on la recopie telle quelle, entre crochets.');
        }
        if (n !== null) {
          c1 = m - n; c2 = m + n; f1 = lin(p, c1); f2 = lin(p, c2);
          if (m !== 0) {
            var w1 = c1 === 0 ? f1 : '(' + f1 + ')', w2 = c2 === 0 ? f2 : '(' + f2 + ')';
            pose('reduit', (c2 === 0 ? w2 + w1 : w1 + w2) + ' = 0', 'On réduit chaque crochet : ' + f1 + ' et ' + f2 + '.',
              'On réduit l\'intérieur de chaque crochet : ' + fmt(m) + ' − ' + n + ' = ' + fmt(c1) + ' et ' + fmt(m) + ' + ' + n + ' = ' + fmt(c2) + '.');
          }
        } else {
          f1 = a + ' − ' + rac(K); f2 = a + ' + ' + rac(K);
          if (m !== 0) pose('reduit', '(' + f1 + ')(' + f2 + ') = 0', 'On supprime les parenthèses à l\'intérieur des crochets.',
            'Rien à calculer : ' + fmt(m) + ' et ' + rac(K) + ' ne se regroupent pas. On supprime seulement les parenthèses intérieures.');
        }
        pose('nul', f1 + ' = 0' + OU + f2 + ' = 0', 'Un produit est nul si, et seulement si, l\'un de ses facteurs est nul.',
          '<b>Produit nul</b> : un produit est nul si, et seulement si, l\'un de ses facteurs est nul. Chaque facteur donne une petite équation du premier degré.');
        // les deux solutions, exactes : (−m + b)/p et (−m − b)/p
        var r1, r2, i1, i2;
        if (n !== null) { r1 = ratio(-c1, p); r2 = ratio(-c2, p); i1 = fmt(-c1); i2 = fmt(-c2); }
        else {
          i1 = (m !== 0 ? fmt(-m) + ' + ' : '') + rac(K); i2 = (m !== 0 ? fmt(-m) + ' − ' : '−') + rac(K);
          r1 = p === 1 ? i1 : frac(i1, p); r2 = p === 1 ? i2 : frac(i2, p);
        }
        if (p > 1) pose('isole', p + 'x = ' + i1 + OU + p + 'x = ' + i2, 'Dans chaque équation, on isole le terme en x.',
          'On isole ' + p + 'x dans chacune des deux équations.');
        pose('sol', 'x = ' + r1 + OU + 'x = ' + r2, p > 1 ? 'On divise par ' + p + ' : deux solutions.' : 'On isole x dans chaque équation : deux solutions.',
          (p > 1 ? 'On divise par ' + p + '.' : 'On isole x dans chacune des deux équations.') + ' <b>Deux solutions</b> — dont une que l\'on oublie facilement : la plus petite.');
        var s = Math.sqrt(K);
        sols = [{ v: (-m - s) / p, h: r2 }, { v: (-m + s) / p, h: r1 }];
        verif = sols.map(function (S, j) {
          var dedans = j === 1 ? b : '−' + b;
          return 'Pour x = ' + S.h + ' : ' + (m === 0 && p === 1 ? '' : a + ' = ' + dedans + ', et ') + (j === 1 ? b2 : '(' + dedans + ')²') + ' = ' + K + ' ✓';
        });
      } else if (K === 0) {
        famille = 'une'; methode = 'un carré est nul seulement si le nombre est nul';
        var r0 = ratio(-m, p);
        pose('carreNul', a + ' = 0', 'Un carré n\'est nul que si le nombre lui-même est nul.',
          'Un carré est nul <b>seulement si</b> le nombre élevé au carré est nul : A² = 0 revient à A = 0. C\'est aussi un produit nul, A × A = 0, dont les deux facteurs sont les mêmes.');
        if (a !== 'x') pose('sol', 'x = ' + r0, 'On résout cette équation du premier degré : une seule solution.',
          'Une équation du premier degré : <b>une seule</b> solution.');
        sols = [{ v: -m / p, h: r0 }];
        verif = ['Pour x = ' + r0 + ' : ' + (a === 'x' ? '' : a + ' = 0, et ') + '0² = 0 ✓'];
      } else {
        famille = 'aucune'; methode = 'un carré n\'est jamais négatif';
        if (forme === 'zero') pose('isole', A2 + ' = ' + fmt(K), 'On isole le carré : on soustrait ' + (-K) + ' aux deux membres.',
          'On isole le carré en soustrayant ' + (-K) + ' aux deux membres. Attention : ' + aZero + ' est une <b>somme</b> de deux carrés, pas une différence — elle ne se factorise pas.');
        pose('signe', coul(C_KO, 'impossible') + ' : un carré n\'est jamais négatif', 'Un carré est toujours positif ou nul : il ne peut pas valoir ' + fmt(K) + '.',
          'Quel que soit x, <b>' + A2 + ' ⩾ 0</b> : un carré est toujours positif ou nul. Il ne peut donc pas valoir ' + fmt(K) + '. Sur la courbe : le point le plus bas est à la hauteur ' + (-K) + ', au-dessus de l\'axe.');
      }
      var S = sols.length ? '{' + sols.map(function (z) { return z.h; }).join(' ; ') + '}' : '∅';
      pose('bilan', 'S = ' + S,
        famille === 'deux' ? 'Deux solutions : la courbe coupe l\'axe en deux points.'
          : famille === 'une' ? 'Une seule solution : la courbe touche l\'axe en un seul point.'
          : 'Aucune solution : la courbe ne rencontre jamais l\'axe.',
        famille === 'deux' ? 'L\'ensemble des solutions s\'écrit entre accolades, de la plus petite à la plus grande. Sur la courbe : les deux points où elle <b>coupe</b> l\'axe.'
          : famille === 'une' ? 'Une seule solution. Sur la courbe : elle <b>touche</b> l\'axe en un seul point, sans le traverser.'
          : 'Aucune solution : l\'ensemble des solutions est <b>vide</b>, noté ∅. Sur la courbe : elle reste tout entière au-dessus de l\'axe.');

      /* Le repère de la courbe y = (px + m)² − K : centré sur le sommet, assez large pour voir les solutions. */
      var centre = -m / p, ecart = K > 0 ? Math.sqrt(K) / p : 0, demi = Math.max(2.5, ecart * 1.4 + 0.8);
      var haut = p * p * demi * demi - K, bas = Math.min(-K, 0), etendue = haut - bas;
      var G = { xmin: centre - demi, xmax: centre + demi, ymin: bas - 0.2 * etendue, ymax: haut + 0.02 * etendue,
                sx: 2 * demi <= 9 ? 1 : 2 * demi <= 18 ? 2 : 5, sy: pas(etendue), gx: [], gy: [] };
      for (var u = Math.ceil((G.xmin + 0.15) / G.sx) * G.sx; u <= G.xmax - 0.15; u += G.sx) if (u !== 0) G.gx.push(u);
      for (var w = Math.ceil(G.ymin / G.sy) * G.sy; w <= G.ymax; w += G.sy) if (w !== 0) G.gy.push(w);
      G.xAxe = G.xmin <= 0 && G.xmax >= 0 ? 0 : G.xmin;                // l'axe vertical : en 0 s'il est dans la fenêtre
      return { p: p, m: m, K: K, forme: forme, depart: depart, aZero: aZero, plan: plan, etapes: E, lignes: lignes, sols: sols, S: S,
               famille: famille, methode: methode, verif: verif, G: G, sommet: { x: centre, y: -K },
               f: function (x) { var t = p * x + m; return t * t - K; } };
    }

    /* ==================================================================== */
    /* Les familles, leurs exemples et leur dé                               */
    /* ==================================================================== */
    function randInt(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
    function nonzero(lo, hi) { var v; do { v = randInt(lo, hi); } while (v === 0); return v; }
    function choix(t) { return t[randInt(0, t.length - 1)]; }
    function forme() { return Math.random() < 0.5 ? 'zero' : 'egal'; }
    function aleaSimple() {
      if (Math.random() < 0.25) return prob(1, 0, choix([2, 3, 5, 6, 7, 10, 11, 13]), forme());
      var p = choix([1, 1, 2, 3, 4]), n;
      do { n = randInt(1, 10); } while (pgcd(p, n) !== 1 && p > 1);
      return prob(p, 0, n * n, forme());
    }
    function aleaParen() {
      if (Math.random() < 0.2) return prob(1, nonzero(-6, 6), choix([2, 3, 5, 7]), forme());
      return prob(choix([1, 1, 1, 2, 3]), nonzero(-7, 7), Math.pow(randInt(1, 8), 2), forme());
    }
    function aleaSans() {
      var t = Math.random();
      if (t < 0.2) return prob(choix([1, 1, 2]), choix([0, 0, nonzero(-6, 6)]), 0, 'zero');
      return prob(1, t < 0.6 ? 0 : nonzero(-6, 6), -randInt(1, 20), forme());
    }
    var FAMILLES = [
      { nom: 'x² = k', alea: aleaSimple, presets: [[1, 0, 9, 'zero'], [1, 0, 49, 'egal'], [2, 0, 25, 'zero'], [1, 0, 5, 'zero'], [3, 0, 16, 'egal']] },
      { nom: '(x + m)² = k', alea: aleaParen, presets: [[1, -3, 16, 'zero'], [1, 1, 9, 'egal'], [2, -1, 25, 'zero'], [1, 2, 3, 'zero']] },
      { nom: 'Une solution, ou aucune', alea: aleaSans, presets: [[1, 0, -4, 'zero'], [1, 0, -9, 'egal'], [1, -1, -5, 'zero'], [1, 0, 0, 'zero'], [1, 4, 0, 'zero']] }
    ];
    function dePreset(q) { return prob(q[0], q[1], q[2], q[3]); }

    /* ==================================================================== */
    /* Le problème courant et l'état de l'animation (absolu)                 */
    /* ==================================================================== */
    var fi = 0;
    var D = dePreset(FAMILLES[0].presets[0]);
    var vis = {};
    function V(k) { return vis[k] || 0; }
    function applyStage(i, q) {
      vis = {};
      D.plan.forEach(function (k, j) { vis[k] = j < i ? 1 : (j === i ? q : 0); });
      refresh(); renderPanel();
    }
    function fini() { return V('bilan') >= 0.999; }
    function etapeCourante() {
      for (var i = D.plan.length - 1; i >= 0; i--) if (V(D.plan[i]) > 0) return D.etapes[D.plan[i]];
      return null;
    }

    /* ==================================================================== */
    /* La mise en page, en pixels                                            */
    /* ==================================================================== */
    var CW = board.canvasWidth || 640, CH = board.canvasHeight || 480;
    board.setBoundingBox([0, CH, CW, 0], false);
    var KX = CW / 640;
    var XL = 18 * KX, Y0 = CH - 44, DL = 44;              // la colonne du calcul
    var GX0 = 400 * KX, GX1 = CW - 20, GY0 = 78, GY1 = CH - 62;   // le cadre de la courbe
    function px(x) { return GX0 + (x - D.G.xmin) / (D.G.xmax - D.G.xmin) * (GX1 - GX0); }
    function py(y) { return GY0 + (y - D.G.ymin) / (D.G.ymax - D.G.ymin) * (GY1 - GY0); }

    /* ==================================================================== */
    /* La figure                                                             */
    /* ==================================================================== */
    function attr(o, key, v) {
      if (!o._mv) o._mv = {};
      if (o._mv[key] !== v) { o._mv[key] = v; var t = {}; t[key] = v; o.setAttribute(t); }
    }
    function show(o, v) { attr(o, 'visible', !!v); }
    function role(o, r) { o.mvRole = r; return o; }
    function texte(x, y, txt, col, taille, css, opts) {
      var o = { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 13, color: col,
                cssStyle: 'font-weight:800;white-space:nowrap;' + (css || ''), fixed: true, highlight: false, layer: 9, visible: false };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('text', [x, y, txt], o);
    }

    // --- À gauche : la résolution, ligne à ligne ------------------------------
    var NL = 9;
    var LIGNES = [];
    for (var r = 0; r < NL; r++) (function (j) {
      LIGNES.push(role(texte(XL, Y0 - j * DL, function () {
        var l = D.lignes[j];
        if (!l) return '';
        if (l.cle === 'bilan') return '<span style="color:' + (D.sols.length ? C_OK : C_KO) + ';background:' + (D.sols.length ? '#ecfdf5' : '#fef2f2') +
                                      ';padding:2px 10px;border-radius:8px;box-shadow:0 0 0 1px ' + (D.sols.length ? '#a7f3d0' : '#fecaca') + '">' + l.h + '</span>';
        return (j > 0 && l.cle !== 'signe' ? coul(SOFT, '⟺ ') : '') + l.h;
      }, INK, 17, '', { anchorX: 'left' }), 'ligne'));
    })(r);
    var LEG = role(texte(CW / 2, 22, function () { var e = etapeCourante(); return e ? e.cap : 'Combien de solutions ? On cherche les nombres x qui rendent l\'égalité vraie.'; },
                         INK, 12.5, 'font-weight:400;', { visible: true }), 'legende');

    // --- À droite : la courbe -------------------------------------------------
    var AXES = board.create('curve', [[], []], { strokeColor: INK, strokeWidth: 1.4, fixed: true, highlight: false, layer: 4, visible: false });
    AXES.updateDataArray = function () {
      var g = D.G, X = [GX0, GX1, NaN, px(g.xAxe), px(g.xAxe), NaN], Y = [py(0), py(0), NaN, GY0, GY1, NaN];
      g.gx.forEach(function (u) { X.push(px(u), px(u), NaN); Y.push(py(0) - 4, py(0) + 4, NaN); });
      g.gy.forEach(function (w) { X.push(px(g.xAxe) - 4, px(g.xAxe) + 4, NaN); Y.push(py(w), py(w), NaN); });
      this.dataX = X; this.dataY = Y;
    };
    var COURBE = role(board.create('curve', [[], []], { strokeColor: CA, strokeWidth: 2.5, fixed: true, highlight: false, layer: 6, visible: false }), 'courbe');
    COURBE.updateDataArray = function () {
      var X = [], Y = [], g = D.G;
      for (var i = 0; i <= 80; i++) { var x = g.xmin + (g.xmax - g.xmin) * i / 80; X.push(px(x)); Y.push(py(D.f(x))); }
      this.dataX = X; this.dataY = Y;
    };
    var GRAD_X = [], GRAD_Y = [];
    for (var gi = 0; gi < 14; gi++) (function (i) {
      GRAD_X.push(role(texte(function () { return i < D.G.gx.length ? px(D.G.gx[i]) : 0; }, function () { return py(0) - 14; },
        function () { return i < D.G.gx.length ? fmt(D.G.gx[i]) : ''; }, SOFT, 10, 'font-weight:600;'), 'grad-x'));
      GRAD_Y.push(role(texte(function () { return px(D.G.xAxe) - 8; }, function () { return i < D.G.gy.length ? py(D.G.gy[i]) : 0; },
        function () { return i < D.G.gy.length ? fmt(D.G.gy[i]) : ''; }, SOFT, 10, 'font-weight:600;', { anchorX: 'right' }), 'grad-y'));
    })(gi);
    var NOM = role(texte((GX0 + GX1) / 2, GY1 + 20, function () { return 'y = ' + D.aZero; }, CA, 14), 'courbe-nom');
    // les solutions, posées sur l'axe
    var RAC = [0, 1].map(function (i) {
      return role(board.create('point', [function () { return D.sols[i] ? px(D.sols[i].v) : GX0; }, function () { return py(0); }],
        { size: 5, fillColor: C_OK, strokeColor: '#fff', strokeWidth: 2, name: '', withLabel: false, fixed: true, highlight: false, layer: 8, visible: false }), 'solution');
    });
    var RAC_T = [0, 1].map(function (i) {
      return role(texte(function () { return D.sols[i] ? px(D.sols[i].v) : GX0; }, function () { return py(0) - 34; },
        function () { return D.sols[i] ? D.sols[i].h : ''; }, C_OK, 14, 'background:#fff;padding:0 4px;border-radius:6px;'), 'solution-nom');
    });
    // le point le plus bas, quand la courbe ne descend pas jusqu'à l'axe
    var SOM = role(board.create('point', [function () { return px(D.sommet.x); }, function () { return py(D.sommet.y); }],
      { size: 5, fillColor: C_KO, strokeColor: '#fff', strokeWidth: 2, name: '', withLabel: false, fixed: true, highlight: false, layer: 8, visible: false }), 'sommet');
    var SOM_T = role(texte(function () { return px(D.sommet.x); }, function () { return (py(D.sommet.y) + py(0)) / 2; },
      function () { return 'jamais en dessous de ' + fmt(D.sommet.y); }, C_KO, 12, 'background:#fff;padding:0 4px;border-radius:6px;'), 'sommet-nom');

    function refresh() {
      LIGNES.forEach(function (o, j) { var l = D.lignes[j]; show(o, !!l && (l.cle === null || V(l.cle) >= 0.5)); });
      var c = V('courbe') >= 0.5, b = V('bilan') >= 0.5;
      show(AXES, c); show(COURBE, c); show(NOM, c);
      GRAD_X.forEach(function (o, i) { show(o, c && i < D.G.gx.length); });
      GRAD_Y.forEach(function (o, i) { show(o, c && i < D.G.gy.length); });
      RAC.forEach(function (o, i) { show(o, b && i < D.sols.length); });
      RAC_T.forEach(function (o, i) { show(o, b && i < D.sols.length); });
      var s = D.famille === 'aucune' && V('signe') >= 0.5;
      show(SOM, s); show(SOM_T, s);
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
    var familles = el('div', 'ineq-presets');
    var familleBtns = FAMILLES.map(function (F, i) {
      var b = bouton('ineq-preset ec-famille', F.nom, function () { fi = i; construitPresets(); arm(dePreset(F.presets[0])); });
      familles.appendChild(b); return b;
    });
    root.appendChild(familles);
    var presets = el('div', 'ineq-presets');
    root.appendChild(presets);
    var presetBtns = [];
    function construitPresets() {
      presets.innerHTML = '';
      presetBtns = FAMILLES[fi].presets.map(function (q) {
        var b = bouton('ineq-preset ec-expr', dePreset(q).depart, function () { arm(dePreset(q)); });
        presets.appendChild(b); return b;
      });
      presets.appendChild(bouton('eq-rand', '🎲 Autre équation', function () { arm(FAMILLES[fi].alea()); }));
    }
    // la saisie : ( p x + m )² = K
    var saisie = el('div', 'eq-entry');
    saisie.appendChild(el('span', 'eq-entry-lab', 'Ton équation :'));
    function champ(cls, val, lo, hi) { var i = el('input', cls); i.type = 'number'; i.step = '1'; i.min = String(lo); i.max = String(hi); i.value = String(val); return i; }
    var inP = champ('ec-p', 1, 1, 5), inM = champ('ec-m', -2, -9, 9), inK = champ('ec-k', 25, -50, 100);
    saisie.appendChild(el('span', 'eq-op', '(')); saisie.appendChild(inP); saisie.appendChild(el('span', 'eq-op', 'x +')); saisie.appendChild(inM);
    saisie.appendChild(el('span', 'eq-op', ')² =')); saisie.appendChild(inK);
    function borne(i, lo, hi, def) { var v = parseInt(i.value, 10); if (isNaN(v)) v = def; v = Math.max(lo, Math.min(hi, v)); i.value = String(v); return v; }
    saisie.appendChild(bouton('eq-rand ec-ok', 'Résoudre', function () { arm(prob(borne(inP, 1, 5, 1), borne(inM, -9, 9, 0), borne(inK, -50, 100, 9), 'egal')); }));
    root.appendChild(saisie);
    var form = el('div', 'eq-form'); form.innerHTML = 'Résoudre&nbsp; ';
    var formTxt = el('b', 'eq-form-txt'); form.appendChild(formTxt);
    root.appendChild(form);
    var noteEl = el('div', 'eq-note');
    root.appendChild(noteEl);
    mv.extras.appendChild(root);
    var panel = el('div', 'props-panel');

    function renderPanel() {
      var e = etapeCourante();
      noteEl.innerHTML = e ? e.note : 'Lance l\'animation : la résolution s\'écrit ligne à ligne, et la courbe montre ce que l\'on cherche.';
      var f = fini(), nb = D.sols.length;
      var res = !f ? 'S = … (lance l\'animation)'
              : 'S = ' + D.S + ' — ' + (nb === 2 ? 'deux solutions' : nb === 1 ? 'une seule solution' : 'aucune solution');
      panel.innerHTML =
        '<div class="props-label">Les solutions</div>' +
        '<p style="margin:.2rem 0 .5rem;font-size:1.15rem;font-weight:800;color:' + (!f ? SOFT : nb ? C_OK : C_KO) + '">' + res + '</p>' +
        '<div class="props-label">La méthode</div>' +
        '<p style="margin:.2rem 0 .5rem"><b>' + D.depart + '</b> : ' + D.methode + '.</p>' +
        (f && nb ? '<div class="props-label">Vérification</div><p style="margin:.2rem 0 .5rem">' + D.verif.join('<br>') + '</p>' : '') +
        '<div class="props-label">À retenir : x² = k</div>' +
        '<p style="margin:.2rem 0 0">k &gt; 0 : <b>deux</b> solutions, ' + rac('k') + ' et −' + rac('k') + '. &nbsp; k = 0 : <b>une</b> solution, 0. &nbsp; k &lt; 0 : <b>aucune</b> solution.</p>';
    }

    /* ==================================================================== */
    /* Les étapes                                                            */
    /* ==================================================================== */
    var anim = mv.createAnimator();
    function reset() { applyStage(-1, 0); }
    function buildSteps() {
      return D.plan.map(function (k, i) {
        return { dur: k === 'courbe' ? 900 : 1200, step: function (q) { applyStage(i, q); }, after: function () { applyStage(i, 1); } };
      });
    }

    /* ==================================================================== */
    /* (Re)démarrage                                                         */
    /* ==================================================================== */
    // garde-fou : chaque solution annoncée annule bien le membre de gauche
    function coherent(Q) { return Q.sols.every(function (s) { return Math.abs(Q.f(s.v)) < 1e-9; }) && Q.lignes.length <= NL; }
    function arm(Q) {
      if (Q) D = Q;
      if (!coherent(D)) console.error('Équation incohérente : ' + D.depart);
      familleBtns.forEach(function (b, i) { b.className = 'ineq-preset ec-famille' + (i === fi ? ' active' : ''); });
      presetBtns.forEach(function (b) { b.className = 'ineq-preset ec-expr' + (b.textContent === D.depart ? ' active' : ''); });
      formTxt.textContent = D.depart;
      reset();
      anim.runSteps(buildSteps(), reset);
      board.update();
    }

    mv.addControls([
      { type: 'button', id: 'play', label: '▶ Animer', onClick: function () { arm(); } }
    ]);
    mv.extras.appendChild(panel);
    construitPresets();
    arm();
  }
});
