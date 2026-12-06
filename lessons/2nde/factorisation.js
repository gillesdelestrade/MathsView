/*
 * Factorisation (2nde) — transformer une somme en produit.
 *
 * Quatre situations, celles des exercices de seconde :
 *
 *   1. le facteur commun « simple » : 2x² + 4x = 2x(x + 2) ;
 *   2. une parenthèse entière en commun :
 *        (2x − 5)(x − 3) − 4(x − 3) = (x − 3)[(2x − 5) − 4] = (x − 3)(2x − 9) ;
 *   3. le facteur commun caché, qu'il faut d'abord faire apparaître :
 *        5x − 20 = 5(x − 4),  3 − x = −(x − 3),  9x² − 81 = (3x − 9)(3x + 9)… ;
 *   4. les identités remarquables lues à l'envers :
 *        a² ± 2ab + b² = (a ± b)²  et  a² − b² = (a − b)(a + b).
 *
 * La figure reprend le rectangle de la leçon « Double distributivité », lu
 * dans l'autre sens : les TERMES sont des aires, les FACTEURS sont les côtés.
 *
 *   - facteur commun : deux rectangles de même hauteur k se recollent en un
 *     seul, de côtés k et (a + b) ;
 *   - identités : les cases a², ab, ab, b² d'un tableau 2 × 2 dont on
 *     retrouve les côtés. Pour a² − b², les deux cases croisées s'annulent.
 *
 * Ce sont des schémas (x n'a pas de longueur imposée) ; avec un signe « − »
 * le découpage se lit comme un tableau de produits, comme dans la leçon de
 * développement.
 *
 * Chaque problème est fabriqué par un constructeur (probMono, probParen,
 * probCarre, probDiff) qui rend TOUT ce que l'écran affichera : le plan des
 * étapes, les lignes du calcul, les textes de la figure, et de quoi vérifier
 * numériquement (f0 pour l'expression de départ, fv pour les facteurs).
 * Même discipline que les autres leçons animées : état absolu par étape,
 * rafraîchissement explicite.
 */
MathsView.register({
  id: 'factorisation',
  title: 'Factorisation',
  level: '2nde',
  category: 'algebre',
  subcategory: 'Calcul littéral',
  exercices: ['factorisation'],
  theme: 'Calcul littéral — ka + kb = k(a + b), a² − b² = (a − b)(a + b)',
  description:
    '<strong>Factoriser</strong>, c\'est transformer une <strong>somme</strong> en ' +
    '<strong>produit</strong> : le chemin inverse du développement. Deux outils : le ' +
    '<strong>facteur commun</strong>, \\(ka+kb=k(a+b)\\), et les <strong>identités ' +
    'remarquables</strong> lues de droite à gauche.' +
    '<br>Sur la figure, les <strong>termes</strong> sont des aires et les ' +
    '<strong>facteurs</strong> sont les côtés : factoriser, c\'est retrouver les côtés du rectangle.' +
    '<br>Choisis une méthode puis une expression, et clique sur <strong>▶ Animer</strong> ' +
    '(ou coche <strong>Pas à pas</strong>).',
  notes:
    '<ul>' +
    '<li><strong>Le facteur commun.</strong> \\(ka+kb=k(a+b)\\) et \\(ka-kb=k(a-b)\\). Le facteur ' +
    'commun peut être un nombre, une lettre, les deux — \\(2x^2+4x=2x(x+2)\\) — ou une ' +
    '<strong>parenthèse entière</strong> : \\((2x-5)(x-3)-4(x-3)=(x-3)[(2x-5)-4]=(x-3)(2x-9)\\).</li>' +
    '<li><strong>Il reste 1, pas « rien ».</strong> \\(3x^2+3x=3x(x+1)\\), et ' +
    '\\((x+2)(3x-1)+(x+2)=(x+2)[(3x-1)+1]=3x(x+2)\\).</li>' +
    '<li><strong>Le « − » devant une parenthèse</strong> change tous ses signes : ' +
    '\\((4x-7)[(x+2)-(3x-5)]=(4x-7)(x+2-3x+5)=(4x-7)(-2x+7)\\).</li>' +
    '<li><strong>Prendre l\'opposé.</strong> \\(3-x\\) est l\'opposé de \\(x-3\\) : \\(3-x=-(x-3)\\). ' +
    'Donc \\((x-3)(2x+1)+5(3-x)=(x-3)(2x+1)-5(x-3)\\).</li>' +
    '<li><strong>Faire apparaître le facteur commun.</strong> On factorise d\'abord un morceau : ' +
    '\\(5x-20=5(x-4)\\), \\(-6x-3=-3(2x+1)\\), \\(9x^2-81=(3x-9)(3x+9)\\), ' +
    '\\(4x^2+20x+25=(2x+5)^2\\).</li>' +
    '<li><strong>Les identités remarquables.</strong> \\(a^2+2ab+b^2=(a+b)^2\\), ' +
    '\\(a^2-2ab+b^2=(a-b)^2\\), \\(a^2-b^2=(a-b)(a+b)\\). Trois termes dont deux carrés : on ' +
    '<strong>vérifie le double produit</strong>. Deux carrés séparés par « − » : \\(a^2-b^2\\). ' +
    'Attention, \\(a^2+b^2\\) ne se factorise pas.</li>' +
    '<li><strong>Vérifier.</strong> On redéveloppe le résultat, ou on teste une valeur de \\(x\\) ' +
    'dans les deux formes.</li>' +
    '<li><strong>À quoi ça sert ?</strong> À résoudre des équations : un produit est nul si, et ' +
    'seulement si, l\'un de ses facteurs est nul. \\(8x^2=10x\\) devient \\(2x(4x-5)=0\\).</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Factorisation',
    figures: [{
      legende: '2x² + 4x = 2x(x + 2) : deux rectangles de même côté 2x n\'en font qu\'un.',
      boundingbox: [-2.4, 5.2, 10.4, -0.8],
      keepaspectratio: false,
      largeur: 60, hauteur: 30,
      dessine: function (board) {
        var g = '#334155', k = '#ea580c';
        function t(x, y, s, col, fs) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: fs || 9, color: col, cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false });
        }
        function cell(x1, y1, x2, y2, col, s) {
          board.create('polygon', [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], { fillColor: col, fillOpacity: 0.22, fixed: true, highlight: false,
            vertices: { visible: false }, borders: { strokeColor: g, strokeWidth: 1, fixed: true, highlight: false } });
          t((x1 + x2) / 2, (y1 + y2) / 2, s, col, 10);
        }
        cell(0, 3.4, 5, 0, '#2563eb', '2x²'); cell(5, 3.4, 9, 0, '#0d9488', '4x');
        board.create('segment', [[0, 0], [0, 3.4]], { strokeColor: k, strokeWidth: 3, fixed: true, highlight: false });
        t(-1.1, 1.7, '2x', k, 10); t(2.5, 4.2, 'x', g, 10); t(7, 4.2, '+ 2', g, 10);
      }
    }],
    points: [
      '<b>Factoriser</b> = transformer une somme en produit (le contraire de développer).',
      '<b>Facteur commun</b> : \\( ka + kb = k(a + b) \\). Il peut être une parenthèse entière. Un terme égal au facteur commun laisse <b>1</b>.',
      'Un « − » devant une parenthèse change <b>tous</b> ses signes ; \\( 3 - x = -(x - 3) \\).',
      '<b>Identités</b> : \\( a^2 + 2ab + b^2 = (a + b)^2 \\), \\( a^2 - 2ab + b^2 = (a - b)^2 \\), \\( a^2 - b^2 = (a - b)(a + b) \\).',
      'On vérifie en <b>redéveloppant</b>.'
    ],
    exemples: [
      '\\( 10x - 5x^2 = 5x(2 - x) \\).',
      '\\( (2x - 5)(x - 3) - 4(x - 3) = (x - 3)[(2x - 5) - 4] = (x - 3)(2x - 9) \\).',
      '\\( 4x^2 + 12x + 9 = (2x + 3)^2 \\) et \\( 16 - 36x^2 = (4 - 6x)(4 + 6x) \\).'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Palette et écritures                                                  */
    /* ==================================================================== */
    var C1 = '#2563eb', C2 = '#0d9488', C3 = '#7c3aed', CK = '#ea580c';
    var C_OK = '#16a34a', INK = '#334155', SOFT = '#94a3b8';

    function fmt(v) {
      var t = Math.round(v * 100) / 100;
      if (Object.is(t, -0)) t = 0;
      return t.toString().replace('-', '−').replace('.', ',');
    }
    function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
    // un monôme : « 6x² », « −x », « 4 » (deg = 2, 1 ou 0)
    function mono(k, deg) {
      if (deg === 0) return fmt(k);
      var s = k < 0 ? '−' : '', n = Math.abs(k);
      return s + (n === 1 ? '' : n) + (deg === 2 ? 'x²' : 'x');
    }
    // une somme de monômes [[k, deg], …], dans l'ordre donné, sans les termes nuls
    function somme(ts) {
      var out = '';
      ts.forEach(function (t) {
        if (t[0] === 0) return;
        if (out === '') out = mono(t[0], t[1]);
        else out += (t[0] < 0 ? ' − ' : ' + ') + mono(Math.abs(t[0]), t[1]);
      });
      return out === '' ? '0' : out;
    }
    // la suite d'une somme : « − 6x − 3 », chaque terme avec son signe
    function suite(ts) {
      return ts.map(function (t) { return t[0] === 0 ? '' : (t[0] < 0 ? ' − ' : ' + ') + mono(Math.abs(t[0]), t[1]); }).join('');
    }
    // un facteur du premier degré L = [k, m], c'est-à-dire kx + m
    function lin(L) { return somme([[L[0], 1], [L[1], 0]]); }
    function deux(L) { return L[0] !== 0 && L[1] !== 0; }
    function ent(L) { return '(' + lin(L) + ')'; }
    function br(L) { return deux(L) ? ent(L) : lin(L); }
    function sg(s) { return s < 0 ? ' − ' : ' + '; }
    function coul(c, s) { return '<span style="color:' + c + '">' + s + '</span>'; }
    function hl(s) { return coul(CK, s); }
    function val(L, x) { return L[0] * x + L[1]; }

    /* ==================================================================== */
    /* Les constructeurs de problèmes                                        */
    /* ==================================================================== */

    /* 1. Facteur commun simple : c1·x^d1 + c2·x^d2 (c1 > 0, c2 de signe quelconque). */
    function probMono(c1, d1, c2, d2) {
      var g = pgcd(c1, c2), e = Math.min(d1, d2), s = c2 < 0 ? -1 : 1;
      var K = mono(g, e), A = [c1 / g, d1 - e], B = [Math.abs(c2) / g, d2 - e];
      var t1 = mono(c1, d1), t2 = mono(Math.abs(c2), d2);
      var mA = mono(A[0], A[1]), mB = mono(B[0], B[1]);
      var dans = somme([[A[0], A[1]], [s * B[0], B[1]]]);
      var final = K + '(' + dans + ')';
      var un = mA === '1' || mB === '1';
      var quoi = g > 1 && e > 0 ? 'Le plus grand nombre qui divise ' + c1 + ' et ' + Math.abs(c2) + ' est ' + g + ', et x est dans les deux termes'
               : g > 1 ? 'Le plus grand nombre qui divise ' + c1 + ' et ' + Math.abs(c2) + ' est ' + g
               : 'x est dans les deux termes';
      return {
        fam: 'mono', methode: 'Facteur commun', regle: s < 0 ? 'ka − kb = k(a − b)' : 'ka + kb = k(a + b)',
        depart: t1 + sg(s) + t2, departH: coul(C1, t1) + sg(s) + coul(C2, t2),
        plan: ['termes', 'commun', 'facteur'],
        etapes: {
          termes: { cap: 'Une ' + (s < 0 ? 'différence' : 'somme') + ' de deux termes : ' + coul(C1, t1) + ' et ' + coul(C2, t2) + '. Qu\'ont-ils en commun ?', lignes: [],
                    note: 'Factoriser, c\'est transformer une somme en <b>produit</b> : le contraire de développer.' },
          commun: { cap: 'Chaque terme est un produit par ' + hl(K) + ' : c\'est le facteur commun.',
                    lignes: [{ h: '= ' + hl(K) + ' × ' + mA + sg(s) + hl(K) + ' × ' + mB, pq: quoi + '. Le <b>facteur commun</b> est <b>' + K + '</b> : on écrit chaque terme comme un produit par ' + K + '.' }],
                    note: un ? 'Quand un terme est le facteur commun tout entier, il reste <b>1</b> — jamais « rien » : ' + K + ' = ' + K + ' × 1.'
                             : 'On cherche le <b>plus grand</b> facteur commun : un nombre, x, ou les deux.' },
          facteur: { cap: 'Deux rectangles de même côté ' + hl(K) + ' n\'en font qu\'un : ' + K + ' × (' + dans + ').',
                     lignes: [{ h: '= ' + final, pq: 'On écrit le facteur commun <b>une seule fois</b>, devant une parenthèse qui contient ce qui reste de chaque terme.', fin: true }],
                     note: 'On vérifie en redéveloppant : ' + K + ' × ' + mA + sg(s) + K + ' × ' + mB + ' redonne bien ' + t1 + sg(s) + t2 + '.' }
        },
        fig: { type: 'bande', signe: { termes: s < 0 ? '−' : '+' },
               txt: { termes: [t1, t2], commun: [K + ' × ' + mA, K + ' × ' + mB] },
               K: K, haut: [mA, (s < 0 ? '− ' : '+ ') + mB], sous: 'un seul rectangle : ' + K + ' × (' + dans + ')' },
        droite: [{ cle: 'commun', t: 'facteur commun : ' + K }, null],
        final: final,
        f0: function (x) { return c1 * Math.pow(x, d1) + c2 * Math.pow(x, d2); },
        fv: [function (x) { return g * Math.pow(x, e); }, function (x) { return A[0] * Math.pow(x, A[1]) + s * B[0] * Math.pow(x, B[1]); }]
      };
    }

    /* 2 et 3. Une parenthèse K en commun : P·K + s·Q·K, avec K, P, Q du premier
       degré (ou constants). `prep` décrit le terme à transformer d'abord :
         'num1'   n(cx + d) écrit développé en premier terme : 5x − 20 ;
         'num2'   le même en second terme, avec son signe : … − 6x − 3 ;
         'opp2'   le second terme est écrit avec l'opposé de K : 5(3 − x) ;
         'diff1'  le premier terme est une différence de carrés : 9x² − 81 ;
         'carre2' le second terme est le carré de K, développé. */
    function probParen(o) {
      var K = o.K, P = o.P, Q = o.Q, s = o.s, prep = o.prep || null;
      var Kt = ent(K);
      var estUn = function (L) { return L[0] === 0 && L[1] === 1; };
      // un terme « L × K » : h = 0 tel quel, 1 avec K en couleur, 2 en écrivant aussi le « × 1 »
      function prod(L, kFirst, h) {
        var k = h ? hl(Kt) : Kt;
        if (estUn(L)) return h === 2 ? k + ' × 1' : k;
        if (!deux(L)) return lin(L) + k;
        return kFirst ? k + ent(L) : ent(L) + k;
      }
      var T1 = prod(P, o.k1, 0), T2 = prod(Q, o.k2, 0);
      var o1 = T1, o2 = T2, s0 = s, T2p = T2, expl = '', notePrep = '', depart = null, departH = null;
      if (prep === 'num1') {
        o1 = lin([P[1] * K[0], P[1] * K[1]]);
        expl = 'On met ' + P[1] + ' en facteur dans le premier terme : ' + o1 + ' = ' + T1 + '. Le facteur ' + Kt + ' apparaît.';
        notePrep = 'Le facteur commun est caché : on factorise d\'abord un morceau de l\'expression.';
      } else if (prep === 'num2') {
        o2 = lin([Q[1] * K[0], Q[1] * K[1]]);
        var signe2 = lin([s * Q[1] * K[0], s * Q[1] * K[1]]);
        expl = 'On met ' + fmt(s * Q[1]) + ' en facteur dans la fin de l\'expression : ' + signe2 + ' = ' + fmt(s * Q[1]) + Kt + '. Le facteur ' + Kt + ' apparaît.';
        notePrep = s < 0 ? 'On met un nombre <b>négatif</b> en facteur : les deux signes de la parenthèse changent.'
                         : 'Le facteur commun est caché : on factorise d\'abord un morceau de l\'expression.';
        depart = T1 + suite([[s * Q[1] * K[0], 1], [s * Q[1] * K[1], 0]]);
        departH = coul(C1, T1) + coul(C2, suite([[s * Q[1] * K[0], 1], [s * Q[1] * K[1], 0]]));
      } else if (prep === 'opp2') {
        var negT = somme([[-K[1], 0], [-K[0], 1]]);
        o2 = br(Q) + '(' + negT + ')'; s0 = -s;
        expl = negT + ' est l\'<b>opposé</b> de ' + lin(K) + ' : ' + negT + ' = −' + Kt + '. Le signe devant le terme change : «' + sg(s0) + '» devient «' + sg(s) + '».';
        notePrep = 'Deux parenthèses <b>opposées</b>, comme (' + negT + ') et ' + Kt + ', cachent un facteur commun : il suffit de changer un signe.';
      } else if (prep === 'diff1') {
        o1 = somme([[K[0] * K[0], 2], [-K[1] * K[1], 0]]);
        expl = o1 + ' = ' + (K[0] === 1 ? 'x' : '(' + mono(K[0], 1) + ')') + '² − ' + Math.abs(K[1]) + '² : c\'est a² − b² = (a − b)(a + b). Donc ' + o1 + ' = ' + T1 + '.';
        notePrep = 'Une identité remarquable peut faire apparaître le facteur commun.';
      } else if (prep === 'carre2') {
        o2 = somme([[K[0] * K[0], 2], [2 * K[0] * K[1], 1], [K[1] * K[1], 0]]);
        T2p = Kt + '²';
        expl = o2 + ' = ' + Kt + '² : c\'est a² ' + (K[1] < 0 ? '−' : '+') + ' 2ab + b² avec a = ' + mono(K[0], 1) + ' et b = ' + Math.abs(K[1]) + '.';
        notePrep = 'Une identité remarquable peut faire apparaître le facteur commun.';
      }
      if (!depart) { depart = o1 + sg(s0) + o2; departH = coul(C1, o1) + sg(s0) + coul(C2, o2); }

      var R = [P[0] + s * Q[0], P[1] + s * Q[1]];
      var final, fv;
      if (R[0] === 0) {
        final = (R[1] === 1 ? '' : R[1] === -1 ? '−' : fmt(R[1])) + Kt;
        fv = [function () { return R[1]; }, function (x) { return val(K, x); }];
      } else {
        final = R[1] === 0 ? mono(R[0], 1) + Kt : (R[0] === K[0] && R[1] === K[1]) ? Kt + '²' : Kt + ent(R);
        fv = [function (x) { return val(K, x); }, function (x) { return val(R, x); }];
      }
      var crochets = br(P) + sg(s) + br(Q);
      var rien = !deux(P) && !deux(Q) && (P[0] === 0) !== (Q[0] === 0);      // 2x et 3 : rien à réduire
      var reduit = [];
      if (deux(Q)) {
        reduit.push({ h: '= ' + Kt + '(' + somme([[P[0], 1], [P[1], 0], [s * Q[0], 1], [s * Q[1], 0]]) + ')',
                      pq: s < 0 ? 'Le « − » devant la parenthèse ' + ent(Q) + ' change <b>tous</b> ses signes.' : 'On supprime les parenthèses à l\'intérieur des crochets.' });
        reduit.push({ h: '= ' + final, pq: 'On réduit l\'intérieur : ' + lin(R) + '.', fin: true });
      } else {
        reduit.push({ h: '= ' + final, pq: rien ? 'Rien à réduire : les crochets deviennent des parenthèses.'
                                                : 'On réduit l\'intérieur des crochets : ' + crochets + ' = ' + lin(R) + '.', fin: true });
      }
      var gK = pgcd(K[0], K[1]), gR = deux(R) ? pgcd(R[0], R[1]) : 1;
      var plusLoin = gK > 1 ? ' On peut aller plus loin : ' + lin(K) + ' = ' + gK + ent([K[0] / gK, K[1] / gK]) + '.'
                   : gR > 1 ? ' On peut aller plus loin : ' + lin(R) + ' = ' + gR + ent([R[0] / gR, R[1] / gR]) + '.' : '';
      var un = estUn(P) || estUn(Q);
      var etapes = {
        termes: { cap: 'Deux termes : ' + coul(C1, o1) + ' et ' + coul(C2, prep === 'num2' ? lin([s * Q[1] * K[0], s * Q[1] * K[1]]) : o2) + '. On cherche un facteur présent dans les deux.', lignes: [],
                  note: 'Factoriser, c\'est transformer une somme en <b>produit</b> : le contraire de développer.' },
        commun: { cap: 'Le même facteur dans les deux termes : ' + hl(Kt) + '. C\'est le facteur commun.',
                  lignes: [{ h: '= ' + prod(P, o.k1, 2) + sg(s) + prod(Q, o.k2, 2),
                             pq: 'Le même facteur est dans les deux termes : <b>' + Kt + '</b>. C\'est le <b>facteur commun</b>' +
                                 (un ? ' — et le terme ' + Kt + ' tout seul vaut ' + Kt + ' × 1.' : '.') }],
                  note: un ? 'Quand un terme est le facteur commun tout entier, il reste <b>1</b> — jamais « rien ».'
                           : 'Le facteur commun peut être une <b>parenthèse entière</b>.' },
        facteur: { cap: 'On écrit ' + hl(Kt) + ' une seule fois ; entre crochets, ce qui reste de chaque terme.',
                   lignes: [{ h: '= ' + hl(Kt) + '[' + crochets + ']',
                              pq: 'On écrit le facteur commun <b>une seule fois</b> ; entre crochets, ce qui reste de chaque terme' +
                                  (s < 0 && deux(Q) ? ' — avec ses parenthèses, à cause du « − ».' : '.') }],
                   note: s < 0 && deux(Q) ? 'Le piège : le « − » porte sur <b>toute</b> la parenthèse ' + ent(Q) + '. On la garde entre parenthèses.'
                                          : 'Ce qui reste d\'un terme, c\'est ce terme sans le facteur commun.' },
        reduit: { cap: rien ? 'Les crochets deviennent des parenthèses : l\'expression est factorisée.'
                            : 'On réduit l\'intérieur des crochets : ' + crochets + ' = ' + lin(R) + '.',
                  lignes: reduit,
                  note: 'Un produit de facteurs : l\'expression est <b>factorisée</b>.' + plusLoin }
      };
      var plan = ['termes', 'commun', 'facteur', 'reduit'];
      var txt = { termes: [o1, o2], commun: [T1, T2] };
      var signe = { termes: s0 < 0 ? '−' : '+' };
      if (prep) {
        plan = ['termes', 'prep', 'commun', 'facteur', 'reduit'];
        etapes.prep = { cap: 'Le facteur commun est caché : on transforme d\'abord un terme pour faire apparaître ' + hl(Kt) + '.',
                        lignes: [{ h: '= ' + T1 + sg(s) + T2p, pq: expl }], note: notePrep };
        txt.prep = [T1, T2];
        signe.prep = s < 0 ? '−' : '+';
      }
      return {
        fam: prep ? 'cache' : 'paren', methode: prep ? 'Facteur commun à faire apparaître' : 'Une parenthèse en facteur commun',
        regle: s < 0 ? 'ka − kb = k(a − b)' : 'ka + kb = k(a + b)',
        depart: depart, departH: departH, plan: plan, etapes: etapes,
        fig: { type: 'bande', signe: signe, txt: txt, K: lin(K), haut: [lin(P), (s < 0 ? '− ' : '+ ') + br(Q)],
               sous: 'un seul rectangle : ' + Kt + ' × [' + crochets + ']' },
        droite: [{ cle: 'commun', t: 'facteur commun : ' + Kt }, { cle: 'facteur', t: '= ' + Kt + '[' + crochets + ']' }],
        final: final,
        f0: function (x) { return val(P, x) * val(K, x) + s * val(Q, x) * val(K, x); },
        fv: fv
      };
    }

    /* 4a. a² ± 2ab + b² avec a = px et b = q. */
    function probCarre(p, q, s) {
      var aT = mono(p, 1), a2 = mono(p * p, 2), mid = mono(2 * p * q, 1), ab = mono(p * q, 1);
      var aC = p === 1 ? 'x²' : '(' + aT + ')²';
      var final = '(' + aT + sg(s) + q + ')²';
      var idn = s < 0 ? 'a² − 2ab + b² = (a − b)²' : 'a² + 2ab + b² = (a + b)²';
      return {
        fam: 'carre', methode: 'Identité remarquable', regle: idn,
        depart: a2 + sg(s) + mid + ' + ' + q * q,
        departH: coul(C1, a2) + sg(s) + coul(C2, mid) + ' + ' + coul(C3, q * q),
        plan: ['termes', 'double', 'facteur'],
        etapes: {
          termes: { cap: 'Trois termes, dont deux carrés : ' + coul(C1, a2 + (p === 1 ? '' : ' = ' + aC)) + ' et ' + coul(C3, q * q + ' = ' + q + '²') + '.',
                    lignes: [{ h: '= ' + aC + sg(s) + mid + ' + ' + q + '²',
                               pq: 'Trois termes, dont deux <b>carrés</b> : ' + (p === 1 ? 'x²' : a2 + ' = ' + aC) + ' et ' + q * q + ' = ' + q + '². On pense à (a ' + (s < 0 ? '−' : '+') + ' b)² avec a = ' + aT + ' et b = ' + q + '.' }],
                    note: 'Pas de facteur commun ici : on cherche à <b>reconnaître</b> une identité remarquable.' },
          double: { cap: 'On vérifie le terme du milieu : le double produit 2 × ' + aT + ' × ' + q + ' = ' + coul(C2, mid) + '.',
                    lignes: [{ h: '= ' + aC + sg(s) + '2 × ' + aT + ' × ' + q + ' + ' + q + '²',
                               pq: 'On <b>vérifie</b> le terme du milieu : le double produit 2 × ' + aT + ' × ' + q + ' vaut bien ' + mid + '.' }],
                    note: 'Sans cette vérification, pas d\'identité : x² + 5x + 4 a deux carrés, mais 2 × x × 2 = 4x, pas 5x.' },
          facteur: { cap: 'Les quatre cases sont celles d\'un carré de côté ' + aT + sg(s) + q + '.',
                     lignes: [{ h: '= ' + final, pq: 'C\'est l\'identité <b>' + idn + '</b>, lue de gauche à droite.', fin: true }],
                     note: 'Le signe du double produit donne le signe dans la parenthèse. On vérifie en redéveloppant ' + final + '.' }
        },
        fig: { type: 'grille', cases: [a2, (s < 0 ? '−' : '') + ab, (s < 0 ? '−' : '') + ab, String(q * q)],
               haut: [aT, (s < 0 ? '− ' : '+ ') + q], gauche: [aT, (s < 0 ? '− ' : '+ ') + q] },
        droite: [{ cle: 'termes', t: 'a = ' + aT + '  et  b = ' + q }, { cle: 'double', t: '2 × ' + aT + ' × ' + q + ' = ' + mid + ' ✓' }],
        final: final,
        f0: function (x) { return p * p * x * x + s * 2 * p * q * x + q * q; },
        fv: [function (x) { return p * x + s * q; }, function (x) { return p * x + s * q; }]
      };
    }

    /* 4b. A² − B² : A et B du premier degré, B réduit à un seul terme positif.
       Cas simple quand A n'a qu'un terme aussi : 9x² − 16, 16 − 36x². */
    function probDiff(A, B) {
      function carre(L) { return deux(L) ? ent(L) + '²' : L[0] === 0 ? fmt(L[1] * L[1]) : mono(L[0] * L[0], 2); }
      function base(L) { return deux(L) ? ent(L) : L[0] === 0 ? fmt(L[1]) : (L[0] === 1 ? 'x' : '(' + mono(L[0], 1) + ')'); }
      var simple = !deux(A);
      var aT = lin(A), bT = lin(B), cA = carre(A), cB = carre(B);
      var R1 = [A[0] - B[0], A[1] - B[1]], R2 = [A[0] + B[0], A[1] + B[1]];
      function produitFinal(U, V) {
        if (deux(U) && deux(V)) return ent(U) + ent(V);
        if (!deux(U) && !deux(V)) {
          var k = (U[0] || U[1]) * (V[0] || V[1]), d = (U[0] ? 1 : 0) + (V[0] ? 1 : 0);
          return mono(k, d);
        }
        var S = deux(U) ? V : U, T = deux(U) ? U : V;
        if (S[0] !== 0) return mono(S[0], 1) + ent(T);
        return (S[1] === 1 ? '' : S[1] === -1 ? '−' : fmt(S[1])) + ent(T);
      }
      var final = simple ? '(' + aT + ' − ' + bT + ')(' + aT + ' + ' + bT + ')' : produitFinal(R1, R2);
      var ab = simple ? mono((A[0] || A[1]) * (B[0] || B[1]), 1) : bT + ent(A);
      var g = simple ? pgcd(A[0] || A[1], B[0] || B[1]) : 1;
      var etapes = {
        termes: { cap: 'Deux termes, un « − » entre eux, et deux carrés : ' + coul(C1, cA + ' = ' + base(A) + '²') + ' et ' + coul(C3, cB + ' = ' + base(B) + '²') + '.',
                  lignes: [{ h: '= ' + base(A) + '² − ' + base(B) + '²',
                             pq: 'Deux termes, un signe « − », et deux <b>carrés</b>. On pense à a² − b² avec a = ' + aT + ' et b = ' + bT + '.' }],
                  note: 'Une <b>différence</b> de deux carrés se factorise toujours. Une somme a² + b², jamais.' },
        double: { cap: 'Dans (a − b)(a + b), les deux produits croisés +ab et −ab s\'annulent : il reste a² − b².', lignes: [],
                  note: 'Pas de terme du milieu à vérifier : les cases croisées ' + coul(C2, '+' + ab) + ' et ' + coul(C2, '−' + ab) + ' s\'annulent.' },
        facteur: simple
          ? { cap: 'Les côtés du tableau : ' + aT + ' + ' + bT + ' en haut, ' + aT + ' − ' + bT + ' à gauche.',
              lignes: [{ h: '= ' + final, pq: 'C\'est l\'identité <b>a² − b² = (a − b)(a + b)</b>.', fin: true }],
              note: 'On vérifie en redéveloppant ' + final + '.' + (g > 1 ? ' On peut aller plus loin : chaque facteur est encore divisible par ' + g + '.' : '') }
          : { cap: 'a² − b² = (a − b)(a + b), avec a = ' + aT + ' entre parenthèses.',
              lignes: [{ h: '= [' + br(A) + ' − ' + br(B) + '][' + br(A) + ' + ' + br(B) + ']',
                         pq: 'C\'est l\'identité <b>a² − b² = (a − b)(a + b)</b>, où a est la parenthèse ' + ent(A) + ' tout entière.' }],
              note: 'Ici a n\'est pas un simple terme : c\'est toute la parenthèse ' + ent(A) + '.' }
      };
      var plan = ['termes', 'double', 'facteur'];
      if (!simple) {
        plan.push('reduit');
        etapes.reduit = { cap: 'On réduit chaque crochet : ' + lin(R1) + ' et ' + lin(R2) + '.',
                          lignes: [{ h: '= ' + final, pq: 'On réduit l\'intérieur de chaque crochet.', fin: true }],
                          note: 'Un produit de facteurs : l\'expression est <b>factorisée</b>.' };
      }
      return {
        fam: 'diff', methode: 'Identité remarquable', regle: 'a² − b² = (a − b)(a + b)',
        depart: cA + ' − ' + cB, departH: coul(C1, cA) + ' − ' + coul(C3, cB),
        plan: plan, etapes: etapes,
        fig: { type: 'grille', cases: [cA, '+' + ab, '−' + ab, '−' + cB], haut: [aT, '+ ' + bT], gauche: [aT, '− ' + bT] },
        droite: [{ cle: 'termes', t: 'a = ' + aT + '  et  b = ' + bT }, { cle: 'double', t: '+' + ab + ' − ' + ab + ' = 0' }],
        final: final,
        f0: function (x) { return val(A, x) * val(A, x) - val(B, x) * val(B, x); },
        fv: [function (x) { return val(R1, x); }, function (x) { return val(R2, x); }]
      };
    }

    /* ==================================================================== */
    /* Les méthodes, leurs préréglages et leur dé                            */
    /* ==================================================================== */
    function randInt(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
    function nonzero(lo, hi) { var v; do { v = randInt(lo, hi); } while (v === 0); return v; }
    function pile() { return Math.random() < 0.5; }
    function choix(t) { return t[randInt(0, t.length - 1)]; }
    function memeL(U, V) { return U[0] === V[0] && U[1] === V[1]; }

    function aleaMono() {
      var g = randInt(2, 6), a, b;
      do { a = randInt(1, 5); b = randInt(1, 5); } while (pgcd(a, b) !== 1 || (a === 1 && b === 1 && pile()));
      var s = pile() ? 1 : -1;
      var f = randInt(0, 2);
      if (f === 0) return probMono(g * a, 2, s * g * b, 1);        // 6x² + 4x
      if (f === 1) return probMono(g * a, 1, s * g * b, 0);        // 6x + 4
      return probMono(g * a, 1, s * g * b, 2);                     // 10x − 5x²
    }
    function tireK() { var c = choix([1, 1, 2, 3, 4]), d; do { d = nonzero(-7, 7); } while (pgcd(c, d) !== 1); return [c, d]; }
    function tireBinome(K) { var L; do { L = [choix([1, 2, 3, 4, 5]), nonzero(-7, 7)]; } while (memeL(L, K) || L[0] * K[1] === L[1] * K[0]); return L; }
    function parenOk(o) {
      var R = [o.P[0] + o.s * o.Q[0], o.P[1] + o.s * o.Q[1]];
      if (R[0] === 0 && (R[1] === 0 || Math.abs(R[1]) === 1)) return false;
      if (memeL(R, o.K)) return false;
      return !deux(R) || pgcd(R[0], R[1]) === 1;
    }
    function aleaParen() {
      var o;
      do {
        var K = tireK(), f = randInt(0, 3);
        o = { K: K, P: tireBinome(K), s: pile() ? 1 : -1, k1: pile(), k2: pile() };
        o.Q = f === 0 ? [0, randInt(2, 7)] : f === 1 ? [randInt(1, 4), 0] : f === 2 ? tireBinome(K) : [0, 1];
      } while (!parenOk(o));
      return probParen(o);
    }
    function aleaCache() {
      var o;
      do {
        var g = choix(['num1', 'num2', 'opp2', 'diff1', 'carre2']), K = tireK();
        o = { K: K, s: pile() ? 1 : -1, k1: pile(), k2: pile(), prep: g };
        if (g === 'num1') { o.P = [0, randInt(2, 6)]; o.Q = tireBinome(K); }
        else if (g === 'num2') { o.P = pile() ? [1, 0] : tireBinome(K); o.Q = [0, randInt(2, 6)]; }
        else if (g === 'opp2') { if (K[1] > 0) K[1] = -K[1]; o.P = tireBinome(K); o.Q = pile() ? [0, randInt(2, 7)] : [randInt(1, 3), 0]; }
        else if (g === 'diff1') { o.P = [K[0], -K[1]]; o.Q = pile() ? [randInt(1, 4), 0] : [0, randInt(2, 7)]; }
        else { o.P = tireBinome(K); o.Q = [K[0], K[1]]; o.s = 1; }
      } while (!parenOk(o));
      return probParen(o);
    }
    function aleaIdent() {
      var p, q;
      do { p = choix([1, 1, 2, 3, 4, 5]); q = randInt(1, 10); } while (pgcd(p, q) !== 1);
      var f = randInt(0, 4);
      if (f <= 1) return probCarre(p, q, f === 0 ? 1 : -1);
      if (f === 2) return probDiff([p, 0], [0, q]);
      if (f === 3) return probDiff([0, q], [p, 0]);
      return probDiff([1, nonzero(-6, 6)], [0, randInt(2, 7)]);
    }

    var METHODES = [
      { nom: 'Facteur commun', alea: aleaMono, presets: [
          function () { return probMono(2, 2, 4, 1); },
          function () { return probMono(10, 1, -5, 2); },
          function () { return probMono(3, 2, 3, 1); },
          function () { return probMono(12, 1, -18, 0); } ] },
      { nom: 'Une parenthèse en commun', alea: aleaParen, presets: [
          function () { return probParen({ K: [5, 1], P: [2, 0], Q: [0, 3], s: 1 }); },
          function () { return probParen({ K: [1, -3], P: [2, -5], Q: [0, 4], s: -1, k1: false }); },
          function () { return probParen({ K: [4, -7], P: [1, 2], Q: [3, -5], s: -1, k1: true, k2: false }); },
          function () { return probParen({ K: [1, 2], P: [3, -1], Q: [0, 1], s: 1, k1: true }); } ] },
      { nom: 'Facteur commun caché', alea: aleaCache, presets: [
          function () { return probParen({ K: [1, -4], P: [0, 5], Q: [2, 3], s: -1, k2: false, prep: 'num1' }); },
          function () { return probParen({ K: [2, 1], P: [1, 0], Q: [0, 3], s: -1, prep: 'num2' }); },
          function () { return probParen({ K: [1, -3], P: [2, 1], Q: [0, 5], s: -1, k1: true, prep: 'opp2' }); },
          function () { return probParen({ K: [3, -9], P: [3, 9], Q: [2, 0], s: -1, k1: true, prep: 'diff1' }); },
          function () { return probParen({ K: [2, 5], P: [1, -1], Q: [2, 5], s: 1, k1: false, prep: 'carre2' }); } ] },
      { nom: 'Identités remarquables', alea: aleaIdent, presets: [
          function () { return probCarre(1, 5, -1); },
          function () { return probCarre(2, 3, 1); },
          function () { return probDiff([1, 0], [0, 10]); },
          function () { return probDiff([0, 4], [6, 0]); },
          function () { return probDiff([1, -3], [0, 4]); } ] }
    ];

    /* ==================================================================== */
    /* Le problème courant et l'état de l'animation (absolu)                 */
    /* ==================================================================== */
    var mi = 0;                                           // la méthode choisie
    var D = METHODES[0].presets[0]();
    var xv = 2;                                           // la valeur de vérification
    var vis = {};
    function V(k) { return vis[k] || 0; }
    function applyStage(i, p) {
      vis = {};
      D.plan.forEach(function (k, j) { vis[k] = j < i ? 1 : (j === i ? p : 0); });
      refresh(); renderPanel();
    }
    function fini() { return V(D.plan[D.plan.length - 1]) >= 0.999; }
    // l'étape en cours (la dernière entamée), ou null
    function etapeCourante() {
      for (var i = D.plan.length - 1; i >= 0; i--) if (V(D.plan[i]) > 0) return D.etapes[D.plan[i]];
      return null;
    }

    /* ==================================================================== */
    /* La mise en page, en pixels                                            */
    /* ==================================================================== */
    var CW = board.canvasWidth || 640, CH = board.canvasHeight || 480;
    board.setBoundingBox([0, CH, CW, 0], false);
    var KX = CW / 640, KF = Math.max(0.6, KX);            // tout s'écarte moins sur un écran étroit
    var XC = CW / 2, Y_EXP = CH - 50;
    var RY = CH - 150;                                    // le haut des rectangles
    // la bande : deux rectangles de même hauteur, qui se recollent
    var BX = 104 * KX, B_W1 = 130 * KF, B_W2 = 104 * KF, B_H = 118, B_GAP = 30 * KF, BY = RY - 40;
    function ecart() { return B_GAP * (1 - Math.min(1, V('facteur'))); }
    function bande(i) {                                   // [x0, y haut, x1, y bas]
      var x0 = i === 0 ? BX : BX + B_W1 + ecart();
      return [x0, BY, x0 + (i === 0 ? B_W1 : B_W2), BY - B_H];
    }
    // la grille 2 × 2 des identités : a², ab / ab, b²
    var GX = 112 * KX, G1 = 128 * KF, G2 = 84 * KF;
    function grille(i) {                                  // 0 : haut-gauche, 1 : haut-droite, 2 : bas-gauche, 3 : bas-droite
      var col = i % 2, row = i < 2 ? 0 : 1;
      var x0 = GX + (col ? G1 : 0), y0 = RY - (row ? G1 : 0);
      return [x0, y0, x0 + (col ? G2 : G1), y0 - (row ? G2 : G1)];
    }
    function estBande() { return D.fig.type === 'bande'; }

    /* ==================================================================== */
    /* La figure                                                             */
    /* ==================================================================== */
    function attr(o, key, v) {
      if (!o._mv) o._mv = {};
      if (o._mv[key] !== v) { o._mv[key] = v; var t = {}; t[key] = v; o.setAttribute(t); }
    }
    function show(o, v) { attr(o, 'visible', !!v); }
    function pt(fx, fy) { return board.create('point', [fx, fy], { visible: false, fixed: true, name: '', withLabel: false }); }
    function texte(fx, fy, txt, col, taille, opts) {
      var o = { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 13, color: col,
                cssStyle: 'font-weight:800;white-space:nowrap', fixed: true, highlight: false, layer: 9 };
      for (var k in (opts || {})) o[k] = opts[k];
      return board.create('text', [fx, fy, txt], o);
    }
    function seg(x1, y1, x2, y2, o) {
      var at = { strokeColor: INK, strokeWidth: 2, fixed: true, highlight: false, layer: 5, visible: false };
      for (var k in (o || {})) at[k] = o[k];
      return board.create('segment', [pt(x1, y1), pt(x2, y2)], at);
    }
    function coin(f, i, k) { return function () { return f(i)[k]; }; }
    // une case : un polygone sans bord (on règle son remplissage) et son cadre
    function caseDe(f, i, col, role) {
      var pg = board.create('polygon', [pt(coin(f, i, 0), coin(f, i, 1)), pt(coin(f, i, 2), coin(f, i, 1)), pt(coin(f, i, 2), coin(f, i, 3)), pt(coin(f, i, 0), coin(f, i, 3))],
        { fillColor: col, fillOpacity: 0, highlightFillOpacity: 0, fixed: true, highlight: false, layer: 2,
          vertices: { visible: false }, borders: { visible: false } });
      pg.mvRole = role;
      var cadre = [seg(coin(f, i, 0), coin(f, i, 1), coin(f, i, 2), coin(f, i, 1)), seg(coin(f, i, 0), coin(f, i, 3), coin(f, i, 2), coin(f, i, 3)),
                   seg(coin(f, i, 0), coin(f, i, 1), coin(f, i, 0), coin(f, i, 3)), seg(coin(f, i, 2), coin(f, i, 1), coin(f, i, 2), coin(f, i, 3))];
      return { pg: pg, cadre: cadre };
    }
    function milieuX(f, i) { return function () { var q = f(i); return (q[0] + q[2]) / 2; }; }
    function milieuY(f, i) { return function () { var q = f(i); return (q[1] + q[3]) / 2; }; }
    function role(o, r) { o.mvRole = r; return o; }

    // --- L'expression, la légende de l'étape, la règle -----------------------
    role(texte(XC, Y_EXP, function () { return V('termes') > 0 ? D.departH : D.depart; }, INK, 21), 'depart');
    role(texte(XC, CH - 96, function () { var e = etapeCourante(); return e ? e.cap : 'Factoriser : écrire cette expression comme un produit.'; },
               INK, 13, { cssStyle: 'font-weight:400;white-space:nowrap' }), 'legende');
    role(texte(XC, 26, function () { return D.regle; }, SOFT, 13), 'regle');

    // --- La bande : deux rectangles de même côté -----------------------------
    var BANDE = [caseDe(bande, 0, C1, 'bande'), caseDe(bande, 1, C2, 'bande')];
    function texteBande(i) {
      var t = D.fig.txt;
      if (t.commun && V('commun') >= 0.5) return t.commun[i];
      if (t.prep && V('prep') >= 0.5) return t.prep[i];
      return t.termes[i];
    }
    var B_TXT = [0, 1].map(function (i) {
      return role(texte(milieuX(bande, i), milieuY(bande, i), function () { return estBande() ? texteBande(i) : ''; }, i ? C2 : C1, 13), 'cellule');
    });
    var B_SIGNE = role(texte(function () { return BX + B_W1 + ecart() / 2; }, BY - B_H / 2,
      function () { if (!estBande()) return ''; var s = D.fig.signe; return s.prep && V('prep') >= 0.5 ? s.prep : s.termes; }, INK, 18), 'signe');
    // le côté commun, en orange : à gauche de chaque rectangle
    var B_COTE = [0, 1].map(function (i) {
      return seg(coin(bande, i, 0), coin(bande, i, 1), coin(bande, i, 0), coin(bande, i, 3), { strokeColor: CK, strokeWidth: 5, layer: 6 });
    });
    var B_K = role(texte(BX - 9, BY - B_H / 2, function () { return estBande() ? D.fig.K : ''; }, CK, 14, { anchorX: 'right' }), 'cote-k');
    var B_HAUT = [0, 1].map(function (i) {
      return role(texte(milieuX(bande, i), BY + 14, function () { return estBande() ? D.fig.haut[i] : ''; }, INK, 13), 'haut');
    });
    var B_SOUS = role(texte(BX + (B_W1 + B_W2) / 2, BY - B_H - 18, function () { return estBande() ? D.fig.sous : ''; }, SOFT, 12), 'sous');

    // --- La grille des identités ---------------------------------------------
    var G_COL = [C1, C2, C2, C3];
    var GRILLE = [0, 1, 2, 3].map(function (i) { return caseDe(grille, i, G_COL[i], 'grille'); });
    var G_TXT = [0, 1, 2, 3].map(function (i) {
      return role(texte(milieuX(grille, i), milieuY(grille, i), function () { return estBande() ? '' : D.fig.cases[i]; }, G_COL[i], i === 0 ? 14 : 12), 'case-grille');
    });
    var G_HAUT = [0, 1].map(function (i) {
      return role(texte(milieuX(grille, i), RY + 14, function () { return estBande() ? '' : D.fig.haut[i]; }, CK, 13), 'haut-grille');
    });
    var G_GAUCHE = [0, 2].map(function (i, j) {
      return role(texte(GX - 9, milieuY(grille, i), function () { return estBande() ? '' : D.fig.gauche[j]; }, CK, 13, { anchorX: 'right' }), 'gauche-grille');
    });

    // --- À droite : ce qu'on a trouvé, puis le résultat ----------------------
    var XD = CW - 152 * KX;
    var DROITE = [0, 1].map(function (i) {
      return role(texte(XD, RY - 44 - 50 * i, function () { return D.droite[i] ? D.droite[i].t : ''; }, i ? INK : CK, 15), 'droite');
    });
    var FIN = role(texte(XD, RY - 156, function () { return '= ' + D.final; }, C_OK, 18,
      { cssStyle: 'font-weight:800;white-space:nowrap;background:#ecfdf5;padding:2px 9px;border-radius:8px;box-shadow:0 0 0 1px #a7f3d0' }), 'final');

    function refresh() {
      var b = estBande(), t = V('termes') > 0;
      // la bande
      BANDE.forEach(function (c, i) {
        attr(c.pg, 'fillOpacity', b && t ? 0.22 : 0);
        c.cadre.forEach(function (s) { show(s, b && t); });
        show(B_TXT[i], b && V('termes') >= 0.5);
        show(B_HAUT[i], b && V('facteur') >= 0.6);
      });
      show(B_SIGNE, b && V('termes') >= 0.5 && V('facteur') < 0.5);
      show(B_COTE[0], b && V('commun') >= 0.5);
      show(B_COTE[1], b && V('commun') >= 0.5 && V('facteur') < 0.999);
      show(B_K, b && V('commun') >= 0.5);
      show(B_SOUS, b && V('facteur') >= 0.6);
      // la grille : les deux carrés d'abord, les cases croisées ensuite, les côtés enfin
      GRILLE.forEach(function (c, i) {
        var plein = (i === 0 || i === 3) ? t : V('double') > 0;
        attr(c.pg, 'fillOpacity', !b && plein ? 0.22 : 0);
        c.cadre.forEach(function (s) { show(s, !b && t); });
        show(G_TXT[i], !b && ((i === 0 || i === 3) ? V('termes') >= 0.5 : V('double') >= 0.5));
      });
      G_HAUT.concat(G_GAUCHE).forEach(function (o) { show(o, !b && V('facteur') >= 0.5); });
      // la colonne de droite
      DROITE.forEach(function (o, i) { show(o, !!D.droite[i] && V(D.droite[i].cle) >= 0.5); });
      show(FIN, V(D.plan[D.plan.length - 1]) >= 0.5);
    }

    /* ==================================================================== */
    /* Le panneau : le calcul, ligne à ligne                                 */
    /* ==================================================================== */
    function el(tag, cls, txt) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (txt != null) e.textContent = txt;
      return e;
    }
    var root = el('div', 'eq-ui ineq-ui');
    var methodes = el('div', 'ineq-presets');
    var methodeBtns = METHODES.map(function (m, i) {
      var bt = el('button', 'ineq-preset fac-methode', m.nom);
      bt.type = 'button';
      bt.onclick = function () { mi = i; construitPresets(); arm(METHODES[i].presets[0]()); };
      methodes.appendChild(bt);
      return bt;
    });
    root.appendChild(methodes);
    var presets = el('div', 'ineq-presets');
    root.appendChild(presets);
    var presetBtns = [];
    function construitPresets() {
      presets.innerHTML = '';
      presetBtns = METHODES[mi].presets.map(function (make) {
        var bt = el('button', 'ineq-preset fac-expr', make().depart);
        bt.type = 'button';
        bt.onclick = function () { arm(make()); };
        presets.appendChild(bt);
        return bt;
      });
      var randBtn = el('button', 'eq-rand', '🎲 Autre expression'); randBtn.type = 'button';
      randBtn.onclick = function () { arm(METHODES[mi].alea()); };
      presets.appendChild(randBtn);
    }
    var form = el('div', 'eq-form'); form.innerHTML = 'Factoriser&nbsp; ';
    var formTxt = el('b', 'eq-form-txt'); form.appendChild(formTxt);
    root.appendChild(form);
    var stageEl = el('div', 'eq-stage'), linesEl = el('div', 'eq-lines');
    stageEl.appendChild(linesEl); root.appendChild(stageEl);
    var noteEl = el('div', 'eq-note');
    root.appendChild(noteEl);
    // la vérification : une valeur de x
    var verif = el('div', 'eq-entry');
    verif.appendChild(el('span', 'eq-entry-lab', 'Vérifier pour x ='));
    var inX = el('input', 'fac-x'); inX.type = 'number'; inX.step = '1';
    verif.appendChild(inX);
    root.appendChild(verif);
    mv.extras.appendChild(root);
    var panel = el('div', 'props-panel');

    function renderLines() {
      var lignes = ['<div class="eq-line">' + (V('termes') > 0 ? D.departH : D.depart) + '</div>'];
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
      var f = fini();
      var vals = D.fv.map(function (g) { return g(xv); }), total = vals.reduce(function (a, v) { return a * v; }, 1);
      var prodTxt = vals.map(function (v, i) { return i > 0 && v < 0 ? '(' + fmt(v) + ')' : fmt(v); }).join(' × ');
      panel.innerHTML =
        '<div class="props-label">Le résultat</div>' +
        '<p style="margin:.2rem 0 .5rem;font-size:1.15rem;font-weight:800;color:' + (f ? C_OK : SOFT) + '">' +
          (f ? D.depart + ' = ' + D.final : D.depart + ' = … (lance l\'animation)') + '</p>' +
        '<div class="props-label">La méthode</div>' +
        '<p style="margin:.2rem 0 .5rem"><b>' + D.methode + '</b> — ' + D.regle + '. ' +
          (D.fam === 'carre' || D.fam === 'diff' ? 'On reconnaît la forme, puis on lit l\'identité de gauche à droite.'
                                                 : 'Le facteur commun s\'écrit une seule fois ; le reste va dans la parenthèse.') + '</p>' +
        '<div class="props-label">Vérification pour x = ' + fmt(xv) + '</div>' +
        '<p style="margin:.2rem 0 0">Expression de départ : <strong>' + fmt(D.f0(xv)) + '</strong>.' +
          (f ? '<br>Forme factorisée : ' + prodTxt + ' = <strong style="color:' + C_OK + '">' + fmt(total) + '</strong> : le même nombre.'
             : '<br>Forme factorisée : à calculer une fois la factorisation terminée.') +
        '</p>';
    }

    /* ==================================================================== */
    /* Les étapes                                                            */
    /* ==================================================================== */
    var anim = mv.createAnimator();
    function reset() { applyStage(-1, 0); }
    function buildSteps() {
      return D.plan.map(function (k, i) {
        return { dur: k === 'termes' ? 900 : 1300, step: function (p) { applyStage(i, p); }, after: function () { applyStage(i, 1); } };
      });
    }

    /* ==================================================================== */
    /* (Re)démarrage                                                         */
    /* ==================================================================== */
    // garde-fou : la forme factorisée doit valoir l'expression de départ
    function coherent(P) {
      return [-3, -1, 0, 1, 2, 5].every(function (x) {
        return Math.abs(P.f0(x) - P.fv.reduce(function (a, g) { return a * g(x); }, 1)) < 1e-9;
      });
    }
    function arm(P) {
      if (P) D = P;
      if (!coherent(D)) console.error('Factorisation incohérente : ' + D.depart + ' ≠ ' + D.final);
      methodeBtns.forEach(function (bt, i) { bt.className = 'ineq-preset fac-methode' + (i === mi ? ' active' : ''); });
      presetBtns.forEach(function (bt) { bt.className = 'ineq-preset fac-expr' + (bt.textContent === D.depart ? ' active' : ''); });
      formTxt.textContent = D.depart;
      reset();
      anim.runSteps(buildSteps(), reset);
      board.update();
    }
    function litX() { var v = parseInt(inX.value, 10); if (!isNaN(v)) xv = Math.max(-9, Math.min(9, v)); }
    inX.oninput = function () { litX(); renderPanel(); };
    inX.onchange = function () { litX(); inX.value = xv; renderPanel(); };

    mv.addControls([
      { type: 'button', id: 'play', label: '▶ Animer', onClick: function () { arm(); } }
    ]);
    mv.extras.appendChild(panel);
    inX.value = xv;
    construitPresets();
    arm();
  }
});
