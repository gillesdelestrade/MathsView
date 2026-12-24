/*
 * Aire d'une figure complexe (5ème).
 *
 * ---------------------------------------------------------------------------
 * Deux stratégies, une seule aire
 * ---------------------------------------------------------------------------
 * Une figure complexe n'a pas de formule. On la ramène à des figures qui en ont
 * une — rectangle, triangle, demi-disque — de deux façons :
 *
 *   J'ADDITIONNE   on la DÉCOUPE en morceaux simples, et on ajoute leurs aires ;
 *   JE SOUSTRAIS   on l'ENTOURE d'un rectangle, et on enlève ce qui dépasse.
 *
 * Quatre figures, dont on déplace les poignées sur le quadrillage :
 *   — en L et la maison : les deux stratégies marchent, et la leçon montre
 *     qu'elles donnent le même nombre ;
 *   — avec un demi-disque EN PLUS : seule l'addition donne des morceaux simples
 *     (le rectangle qui l'entoure laisserait deux coins arrondis) ;
 *   — avec un demi-disque EN MOINS : seule la soustraction marche.
 * Choisir la stratégie fait partie du travail, et la leçon le dit quand l'une
 * des deux ne mène nulle part.
 *
 * ---------------------------------------------------------------------------
 * Le carrelage : convertir avant de diviser
 * ---------------------------------------------------------------------------
 * Une pièce en L mesurée en mètres, des carreaux de 50 cm de côté. Il faut la
 * même unité des deux côtés, et le piège est là : 1 m² ne vaut pas 100 cm² mais
 * 100 × 100 = 10 000 cm². Le quadrillage des carreaux, posé à la fin sur la
 * pièce, permet de recompter.
 *
 * ---------------------------------------------------------------------------
 * Ce qui est calculé
 * ---------------------------------------------------------------------------
 * Une seule fonction, decrit(), décrit la figure courante : son contour, ses
 * morceaux, le rectangle qui l'entoure et ce qu'on lui retire, chacun avec ses
 * points et son calcul. Le dessin et le panneau lisent tous deux cette
 * description : ils ne peuvent pas se contredire.
 */
MathsView.register({
  id: 'aire-figures-complexes',
  title: 'Aire d\'une figure complexe',
  level: '5eme',
  category: 'geometrie',
  subcategory: 'Grandeurs et mesures',
  theme: 'Grandeurs — aire d\'une figure complexe, conversions',
  exercices: ['aire-figures-complexes'],
  description:
    'Une figure complexe n\'a pas de formule : on la ramène à des figures simples. ' +
    'Choisis une figure, <strong>déplace ses poignées</strong> (les points bleus), puis choisis ' +
    'ta stratégie et clique sur <strong>Suivante</strong>.' +
    '<br><strong>➕ J\'additionne</strong> : on découpe la figure en morceaux simples.' +
    '<br><strong>➖ Je soustrais</strong> : on l\'entoure d\'un rectangle et on enlève ce qui dépasse.' +
    '<br><strong>② Le carrelage</strong> : un problème où il faut <strong>convertir</strong> ' +
    'avant de calculer.',
  notes:
    '<p><strong>Additionner.</strong> On découpe la figure en morceaux dont on sait calculer ' +
    'l\'aire, <em>sans chevauchement et sans trou</em>, puis on additionne.</p>' +
    '<p><strong>Soustraire.</strong> On entoure la figure d\'un rectangle, puis on retire ' +
    'l\'aire de ce qui n\'en fait pas partie.</p>' +
    '<p><strong>Les formules utiles.</strong></p>' +
    '<ul>' +
    '<li>Rectangle : \\( L \\times \\ell \\).</li>' +
    '<li>Triangle : \\( \\dfrac{b \\times h}{2} \\). Parallélogramme : \\( b \\times h \\).</li>' +
    '<li>Disque de rayon \\( r \\) : \\( \\pi \\times r^2 \\) ; un demi-disque en vaut la moitié.</li>' +
    '</ul>' +
    '<p><strong>Les longueurs manquantes.</strong> Elles ne sont pas toujours écrites : dans une ' +
    'figure en L, on les trouve par une soustraction (par exemple \\( 8 - 5 = 3 \\)).</p>' +
    '<p><strong>Convertir des aires.</strong> \\( 1\\ \\text{m} = 100\\ \\text{cm} \\), donc ' +
    '\\( 1\\ \\text{m}^2 = 100 \\times 100 = 10\\,000\\ \\text{cm}^2 \\). D\'une unité à la ' +
    'suivante, les longueurs sont multipliées par 10 et les aires par <strong>100</strong> : ' +
    '\\( 1\\ \\text{m}^2 = 100\\ \\text{dm}^2 \\), \\( 1\\ \\text{dm}^2 = 100\\ \\text{cm}^2 \\).</p>' +
    '<p>Dans un problème, on met <em>toutes</em> les mesures dans la même unité ' +
    '<em>avant</em> de calculer.</p>',
  board: { boundingbox: [-2.5, 8.75, 11.5, -1.75], keepaspectratio: true, axis: false },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Aire d\'une figure complexe',
    figures: [{
      legende: 'Additionner : 8 × 3 + 5 × 2 = 34.',
      boundingbox: [-1.4, 6, 9.2, -1.2],
      largeur: 44, hauteur: 30,
      dessine: function (board) {
        function plein(pts, col) {
          board.create('polygon', pts, { fillColor: col, fillOpacity: .35,
            borders: { strokeColor: '#334155', strokeWidth: 1.6 }, vertices: { visible: false },
            highlight: false, fixed: true });
        }
        plein([[0, 0], [8, 0], [8, 3], [0, 3]], '#6ee7b7');
        plein([[0, 3], [5, 3], [5, 5], [0, 5]], '#fdba74');
        function mot(x, y, s, col) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 11,
            color: col || '#334155', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        }
        mot(4, -0.55, '8'); mot(-0.55, 2.5, '5'); mot(2.5, 5.5, '5'); mot(8.5, 1.5, '3');
        mot(4, 1.5, '24', '#047857'); mot(2.5, 4, '10', '#c2410c');
      }
    }, {
      legende: 'Soustraire : 8 × 5 − 3 × 2 = 34.',
      boundingbox: [-1.4, 6, 9.2, -1.2],
      largeur: 44, hauteur: 30,
      dessine: function (board) {
        board.create('polygon', [[0, 0], [8, 0], [8, 3], [5, 3], [5, 5], [0, 5]], {
          fillColor: '#bfdbfe', fillOpacity: .35, borders: { strokeColor: '#334155', strokeWidth: 1.6 },
          vertices: { visible: false }, highlight: false, fixed: true });
        board.create('polygon', [[5, 3], [8, 3], [8, 5], [5, 5]], {
          fillColor: '#fca5a5', fillOpacity: .45,
          borders: { strokeColor: '#dc2626', strokeWidth: 1.2, dash: 2 },
          vertices: { visible: false }, highlight: false, fixed: true });
        function mot(x, y, s, col) {
          board.create('text', [x, y, s], { anchorX: 'middle', anchorY: 'middle', fontSize: 11,
            color: col || '#334155', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        }
        mot(4, -0.55, '8'); mot(-0.55, 2.5, '5'); mot(6.5, 4, '− 6', '#b91c1c');
      }
    }],
    points: [
      'Une figure complexe n\'a pas de formule : on la ramène à des <b>figures simples</b>.',
      '<b>Additionner</b> : on la découpe en rectangles, triangles, demi-disques… et on ajoute leurs aires.',
      '<b>Soustraire</b> : on l\'entoure d\'un rectangle et on retire l\'aire de ce qui dépasse.',
      'Une longueur manquante se trouve par une soustraction : 8 − 5 = 3.',
      '<b>Conversions</b> : 1 m² = 100 × 100 = <b>10 000 cm²</b> (et non 100). On met tout dans la <b>même unité</b> avant de calculer.'
    ],
    exemples: [
      'Rectangle 6 × 4 surmonté d\'un triangle de hauteur 3 : 24 + (6 × 3) ÷ 2 = 33 cm².',
      'Pièce de 18 m² = 180 000 cm² ; carreau de 50 cm : 2 500 cm² ; il en faut 180 000 ÷ 2 500 = 72.',
      'Rectangle 8 × 5 percé d\'un demi-disque de rayon 2 : 40 − (π × 2²) ÷ 2 ≈ 33,7 cm².'
    ]
  },

  setup: function (board, mv) {
    /* ==================================================================== */
    /* Palette                                                              */
    /* ==================================================================== */
    var INK = '#334155';
    var POIGNEE = '#2563eb';
    var FOND = '#bfdbfe';
    var MORCEAUX = ['#059669', '#ea580c'];    // les morceaux qu'on additionne
    var CADRE = '#7c3aed';                    // le rectangle qui entoure
    var TROU = '#dc2626';                     // ce qu'on retire
    var CARREAU = '#d97706';                  // le carreau et le carrelage
    var GRILLE = '#e2e8f0';

    function fr(v) { return (Math.round(v * 100) / 100).toString().replace('.', ','); }
    // 180000 → « 180 000 » (espace fine insécable)
    function grand(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f'); }
    function coul(t, c) { return '<b style="color:' + c + '">' + t + '</b>'; }

    /* ==================================================================== */
    /* Le quadrillage : un carreau = une unité                              */
    /* ==================================================================== */
    var k;
    for (k = -2; k <= 11; k++) {
      board.create('segment', [[k, -1], [k, 8]], { strokeColor: GRILLE, strokeWidth: 1, fixed: true, highlight: false });
    }
    for (k = -1; k <= 8; k++) {
      board.create('segment', [[-2, k], [11, k]], { strokeColor: GRILLE, strokeWidth: 1, fixed: true, highlight: false });
    }

    /* ==================================================================== */
    /* État                                                                 */
    /* ==================================================================== */
    var volet = 1;            // 1 = découper ou compléter, 2 = le carrelage
    var fig = 'L';            // 'L' | 'maison' | 'plus' | 'moins'
    var methode = 'add';      // 'add' | 'sub'
    var phase = 0;

    var DEPART = {
      L:      { p: [8, 5], q: [5, 3] },
      maison: { p: [6, 4], q: [2, 7] },
      plus:   { p: [6, 4], q: [6, 4] },
      moins:  { p: [8, 5], q: [6, 0] }
    };

    // Deux poignées. P est toujours le coin (largeur ; hauteur) du rectangle de
    // base. Q dépend de la figure : le coin rentrant du L, le sommet du toit,
    // le bord du demi-disque retiré.
    var ptP = board.create('point', DEPART.L.p, { name: 'P', size: 4, color: POIGNEE, withLabel: false, showInfobox: false });
    var ptQ = board.create('point', DEPART.L.q, { name: 'Q', size: 4, color: POIGNEE, withLabel: false, showInfobox: false });

    function borne(v, a, b) { return Math.max(a, Math.min(b, v)); }
    // Ramène les deux poignées sur des positions permises pour la figure courante.
    function contraindre() {
      var W = Math.round(ptP.X()), H = Math.round(ptP.Y());
      var x = ptQ.X(), y = ptQ.Y();
      if (fig === 'L') {
        W = borne(W, 3, 9); H = borne(H, 2, 6);
        x = borne(Math.round(x), 1, W - 1); y = borne(Math.round(y), 1, H - 1);
      } else if (fig === 'maison') {
        W = borne(W, 2, 9); H = borne(H, 1, 5);
        x = borne(Math.round(x), 0, W); y = borne(Math.round(y), H + 1, 8);
      } else if (fig === 'plus') {
        W = borne(W, 2, 7); H = borne(H, 2, 6);
        x = W; y = H;
      } else {
        W = borne(W, 4, 9); H = borne(H, 2, 6);
        var rmax = Math.min(W / 2 - 0.5, H - 0.5);
        var r = borne(Math.round((x - W / 2) * 2) / 2, 1, Math.floor(rmax * 2) / 2);
        x = W / 2 + r; y = 0;
      }
      ptP.setPosition(JXG.COORDS_BY_USER, [W, H]);
      ptQ.setPosition(JXG.COORDS_BY_USER, [x, y]);
    }

    /* ==================================================================== */
    /* La description de la figure courante                                 */
    /* ==================================================================== */
    function arc(c, r, a0, a1) {
      var pts = [], N = 28;
      for (var i = 0; i <= N; i++) {
        var a = (a0 + (a1 - a0) * i / N) * Math.PI / 180;
        pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
      }
      return pts;
    }
    function rect(x0, y0, x1, y1) { return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
    function pRect(nom, x0, y0, x1, y1) {
      var a = x1 - x0, b = y1 - y0;
      return { nom: nom, pts: rect(x0, y0, x1, y1), aire: a * b, exact: true,
               calc: fr(a) + ' × ' + fr(b) + ' = ' + fr(a * b), centre: [(x0 + x1) / 2, (y0 + y1) / 2] };
    }
    function pTri(nom, pts, b, h) {
      return { nom: nom, pts: pts, aire: b * h / 2, exact: true,
               calc: '(' + fr(b) + ' × ' + fr(h) + ') ÷ 2 = ' + fr(b * h / 2),
               centre: [(pts[0][0] + pts[1][0] + pts[2][0]) / 3, (pts[0][1] + pts[1][1] + pts[2][1]) / 3] };
    }
    function pDemi(nom, pts, r, centre) {
      var a = Math.PI * r * r / 2;
      return { nom: nom, pts: pts, aire: a, exact: false, rayon: r,
               calc: '(π × ' + fr(r) + ' × ' + fr(r) + ') ÷ 2 ≈ ' + fr(a), centre: centre };
    }

    var memo = { cle: null, d: null };
    function decrit() {
      var W = ptP.X(), H = ptP.Y(), x = ptQ.X(), y = ptQ.Y();
      var cle = [fig, W, H, x, y].join('|');
      if (memo.cle === cle) return memo.d;
      var d = { W: W, H: H, cotes: [], add: null, sub: null, manque: [] };

      if (fig === 'L') {
        d.contour = [[0, 0], [W, 0], [W, y], [x, y], [x, H], [0, H]];
        d.cotes = [{ p: [W / 2, -0.5], t: fr(W) }, { p: [-0.55, H / 2], t: fr(H) },
                   { p: [x / 2, H + 0.45], t: fr(x) }, { p: [W + 0.5, y / 2], t: fr(y) }];
        d.manque = [fr(H) + ' − ' + fr(y) + ' = ' + fr(H - y), fr(W) + ' − ' + fr(x) + ' = ' + fr(W - x)];
        d.add = { morceaux: [pRect('le rectangle du bas', 0, 0, W, y), pRect('le rectangle du haut', 0, y, x, H)],
                  besoin: d.manque[0] };
        d.sub = { cadre: pRect('le grand rectangle', 0, 0, W, H),
                  trous: [pRect('le coin vide', x, y, W, H)],
                  besoin: d.manque[0] + ' et ' + d.manque[1] };
      } else if (fig === 'maison') {
        var h = y - H;
        d.contour = [[0, 0], [W, 0], [W, H], [x, y], [0, H]];
        d.cotes = [{ p: [W / 2, -0.5], t: fr(W) }, { p: [-0.55, H / 2], t: fr(H) }];
        d.toit = { pied: [x, H], sommet: [x, y], h: h };
        d.add = { morceaux: [pRect('le rectangle', 0, 0, W, H), pTri('le triangle du toit', [[0, H], [W, H], [x, y]], W, h)] };
        var trous = [];
        if (x > 0) trous.push(pTri('le triangle de gauche', [[0, H], [x, y], [0, y]], x, h));
        if (x < W) trous.push(pTri('le triangle de droite', [[W, H], [W, y], [x, y]], W - x, h));
        d.sub = { cadre: pRect('le grand rectangle', 0, 0, W, y), trous: trous,
                  besoin: fr(H) + ' + ' + fr(h) + ' = ' + fr(y) };
      } else if (fig === 'plus') {
        var r = H / 2;
        d.contour = [[0, 0], [W, 0]].concat(arc([W, r], r, -90, 90)).concat([[W, H], [0, H]]);
        d.cotes = [{ p: [W / 2, -0.5], t: fr(W) }, { p: [-0.55, H / 2], t: fr(H) }];
        d.add = { morceaux: [pRect('le rectangle', 0, 0, W, H),
                             pDemi('le demi-disque', arc([W, r], r, -90, 90), r, [W + 0.42 * r, r])],
                  besoin: 'rayon = ' + fr(H) + ' ÷ 2 = ' + fr(r) };
        d.sub = { impossible: 'Le rectangle qui entoure la figure laisse deux coins arrondis : ' +
                  'ce ne sont pas des figures simples. Ici, on <b>additionne</b>.' };
      } else {
        var rr = x - W / 2;
        var demi = arc([W / 2, 0], rr, 180, 0);
        d.contour = [[0, 0]].concat(demi).concat([[W, 0], [W, H], [0, H]]);
        d.cotes = [{ p: [W / 2, H + 0.45], t: fr(W) }, { p: [-0.55, H / 2], t: fr(H) },
                   { p: [W / 2, -0.5], t: fr(2 * rr) }];
        d.add = { impossible: 'Aucun découpage ne donne des morceaux simples : le bord arrondi ' +
                  'rentre dans la figure. Ici, on <b>soustrait</b>.' };
        d.sub = { cadre: pRect('le rectangle entier', 0, 0, W, H),
                  trous: [pDemi('le demi-disque retiré', demi, rr, [W / 2, 0.42 * rr])],
                  besoin: 'rayon = ' + fr(2 * rr) + ' ÷ 2 = ' + fr(rr) };
      }
      var m = d.add.morceaux || null;
      d.aire = m ? m.reduce(function (s, p) { return s + p.aire; }, 0)
                 : d.sub.cadre.aire - d.sub.trous.reduce(function (s, p) { return s + p.aire; }, 0);
      d.exact = fig === 'L' || fig === 'maison';
      memo.cle = cle; memo.d = d;
      return d;
    }

    /* ==================================================================== */
    /* Briques de dessin                                                    */
    /* ==================================================================== */
    // Une ligne brisée fermée, redessinée à chaque image d'après ptsFn.
    function ligne(nom, ptsFn, style) {
      var c = board.create('curve', [[0], [0]],
        Object.assign({ name: nom, withLabel: false, highlight: false, fixed: true, visible: false }, style));
      c.updateDataArray = function () {
        var p = ptsFn();
        this.dataX = p.map(function (q) { return q[0]; });
        this.dataY = p.map(function (q) { return q[1]; });
      };
      return c;
    }
    function ferme(pts) { return pts && pts.length ? pts.concat([pts[0]]) : [[0, 0]]; }
    function mot(posFn, txtFn, col, taille) {
      return board.create('text', [function () { return posFn()[0]; }, function () { return posFn()[1]; }, txtFn],
        { fontSize: taille || 14, color: col, cssStyle: 'font-weight:700', anchorX: 'middle',
          anchorY: 'middle', fixed: true, visible: false, highlight: false });
    }
    function show(o, v) {
      v = !!v;
      if (o.__vu === v) return;
      o.__vu = v;
      o.setAttribute({ visible: v });
    }
    function strategie() { var d = decrit(); return methode === 'add' ? d.add : d.sub; }
    function morceau(i) { var a = decrit().add; return a.morceaux && a.morceaux[i]; }
    function trou(i) { var s = decrit().sub; return s.trous && s.trous[i]; }

    var contour = ligne('contour', function () { return ferme(decrit().contour); },
      { strokeColor: INK, strokeWidth: 2.5, fillColor: FOND, fillOpacity: 0.3 });
    var morceaux = [0, 1].map(function (i) {
      return ligne('morceau' + (i + 1), function () { var m = morceau(i); return ferme(m && m.pts); },
        { strokeColor: MORCEAUX[i], strokeWidth: 2.5, fillColor: MORCEAUX[i], fillOpacity: 0.3 });
    });
    var cadre = ligne('cadre', function () { var s = decrit().sub; return ferme(s.cadre && s.cadre.pts); },
      { strokeColor: CADRE, strokeWidth: 2.5, dash: 2, fillColor: CADRE, fillOpacity: 0.06 });
    var trous = [0, 1].map(function (i) {
      return ligne('trou' + (i + 1), function () { var t = trou(i); return ferme(t && t.pts); },
        { strokeColor: TROU, strokeWidth: 2, dash: 2, fillColor: TROU, fillOpacity: 0.28 });
    });

    // Les étiquettes des morceaux et des parties retirées : un numéro, puis
    // l'aire quand elle a été calculée.
    var NUM = ['①', '②'];
    function etiquette(quoi, i, col) {
      return mot(function () { var p = quoi(i); return p ? p.centre : [0, 0]; },
        function () {
          var p = quoi(i);
          if (!p) return '';
          return NUM[i] + (phase >= 2 ? ' ' + (p.exact ? '' : '≈ ') + fr(p.aire) : '');
        }, col, 15);
    }
    var etqMorceaux = [0, 1].map(function (i) { return etiquette(morceau, i, MORCEAUX[i]); });
    var etqTrous = [0, 1].map(function (i) { return etiquette(trou, i, TROU); });

    // Les cotes : les longueurs écrites sur la figure. Les autres se déduisent.
    function unite() { return volet === 2 ? ' m' : ''; }
    var cotes = [0, 1, 2, 3].map(function (i) {
      return mot(function () { var c = decrit().cotes[i]; return c ? c.p : [0, 0]; },
        function () { var c = decrit().cotes[i]; return c ? c.t + unite() : ''; }, INK, 14);
    });
    // La hauteur du toit de la maison, en pointillés, avec sa cote.
    var toit = ligne('toit', function () { var t = decrit().toit; return t ? [t.pied, t.sommet] : [[0, 0]]; },
      { strokeColor: INK, strokeWidth: 1.6, dash: 2 });
    var coteToit = mot(function () {
      var t = decrit().toit;
      return t ? [t.pied[0] + 0.42, (t.pied[1] + t.sommet[1]) / 2] : [0, 0]; },
      function () { var t = decrit().toit; return t ? fr(t.h) : ''; }, INK, 14);

    /* ---- le carrelage (volet 2) ---------------------------------------- */
    var COTE = 0.5;                       // un carreau : 50 cm, soit 0,5 m
    // Toutes les lignes du carrelage dans UNE seule courbe : un point NaN lève
    // le crayon entre deux traits.
    function lignesCarrelage() {
      var d = decrit(), W = d.W, H = d.H, x = ptQ.X(), y = ptQ.Y(), pts = [], v;
      for (v = COTE; v < W; v += COTE) { pts.push([v, 0], [v, v < x ? H : y], [NaN, NaN]); }
      for (v = COTE; v < H; v += COTE) { pts.push([0, v], [v < y ? W : x, v], [NaN, NaN]); }
      return pts;
    }
    var carrelage = ligne('carrelage', lignesCarrelage, { strokeColor: CARREAU, strokeWidth: 1, strokeOpacity: 0.8 });
    var carreau = ligne('carreau', function () { return ferme(rect(0, 0, COTE, COTE)); },
      { strokeColor: CARREAU, strokeWidth: 2.5, fillColor: CARREAU, fillOpacity: 0.55 });
    var coteCarreau = mot(function () { return [COTE / 2, -0.95]; }, 'carreau : 50 cm', CARREAU, 13);

    /* ==================================================================== */
    /* Le panneau                                                           */
    /* ==================================================================== */
    var panneau = document.createElement('div');
    panneau.className = 'props-panel';

    var NOM_FIG = { L: 'Figure en L', maison: 'La maison', plus: 'Avec un demi-disque en plus',
                    moins: 'Avec un demi-disque en moins' };
    function ligneTxt(l, t) { l.push('<div class="calc-line">' + t + '</div>'); }
    function egal(d) { return d.exact ? '= ' : '≈ '; }

    function lignesAdd(l, d) {
      var a = d.add;
      if (a.impossible) { l.push('<div class="calc-line calc-warn">' + a.impossible + '</div>'); return; }
      if (phase >= 1) {
        ligneTxt(l, 'On <b>découpe</b> la figure en ' + a.morceaux.length + ' morceaux simples : ' +
          a.morceaux.map(function (m, i) { return coul(NUM[i] + ' ' + m.nom, MORCEAUX[i]); }).join(' et ') + '.');
      }
      if (phase >= 2) {
        if (a.besoin) ligneTxt(l, 'Une longueur n\'est pas écrite, on la calcule : <b>' + a.besoin + '</b>.');
        a.morceaux.forEach(function (m, i) { ligneTxt(l, coul(NUM[i] + ' ' + m.calc, MORCEAUX[i])); });
      }
      if (phase >= 3) {
        l.push('<div class="calc-result">Aire = ' + a.morceaux.map(function (m) { return fr(m.aire); }).join(' + ') +
               ' ' + egal(d) + fr(d.aire) + ' cm²</div>');
      }
    }
    function lignesSub(l, d) {
      var s = d.sub;
      if (s.impossible) { l.push('<div class="calc-line calc-warn">' + s.impossible + '</div>'); return; }
      if (phase >= 1) {
        ligneTxt(l, 'On <b>entoure</b> la figure : ' + coul(s.cadre.nom + ', ' + s.cadre.calc, CADRE) + '.');
      }
      if (phase >= 2) {
        ligneTxt(l, 'On repère ce qui n\'appartient pas à la figure' +
          (s.besoin ? ' (longueurs à calculer : <b>' + s.besoin + '</b>)' : '') + ' :');
        s.trous.forEach(function (t, i) { ligneTxt(l, coul(NUM[i] + ' ' + t.nom + ' : ' + t.calc, TROU)); });
      }
      if (phase >= 3) {
        l.push('<div class="calc-result">Aire = ' + fr(s.cadre.aire) +
               s.trous.map(function (t) { return ' − ' + fr(t.aire); }).join('') +
               ' ' + egal(d) + fr(d.aire) + ' cm²</div>');
      }
    }
    function lignesVolet1(l, d) {
      l.push('<div class="props-name">' + NOM_FIG[fig] + ' — ' +
             (methode === 'add' ? 'j\'additionne' : 'je soustrais') + '</div>');
      if (phase === 0) {
        ligneTxt(l, 'Un carreau du quadrillage mesure 1 cm de côté. Cette figure n\'a pas de ' +
          'formule : clique sur <b>Suivante</b> pour la ramener à des figures simples.');
      }
      if (methode === 'add') lignesAdd(l, d); else lignesSub(l, d);
      if (phase >= 3 && !strategie().impossible) {
        var autre = methode === 'add' ? d.sub : d.add;
        ligneTxt(l, autre.impossible
          ? 'Pour cette figure, l\'autre stratégie ne mène nulle part : essaie-la pour voir pourquoi.'
          : 'Essaie l\'autre stratégie : elle donne la <b>même</b> aire.');
      }
    }
    function lignesVolet2(l, d) {
      var a = d.add.morceaux, m2 = d.aire, cm2 = m2 * 10000, nb = Math.round(m2 / (COTE * COTE));
      l.push('<div class="props-name">Le carrelage — convertir avant de diviser</div>');
      if (phase === 0) {
        ligneTxt(l, 'Cette pièce est mesurée en <b>mètres</b>. On veut la couvrir de carreaux ' +
          'carrés de <b>50 cm</b> de côté. Combien en faut-il ? Clique sur <b>Suivante</b>.');
      }
      if (phase >= 1) {
        ligneTxt(l, 'Aire de la pièce : ' + a.map(function (p, i) { return coul(p.calc, MORCEAUX[i]); }).join(' ; ') +
          ' ; en tout <b>' + fr(m2) + ' m²</b>.');
      }
      if (phase >= 2) {
        ligneTxt(l, 'Aire d\'un ' + coul('carreau', CARREAU) + ' : 50 × 50 = <b>' + grand(2500) + ' cm²</b>.');
        l.push('<div class="calc-line calc-warn">Les deux aires ne sont pas dans la même unité : ' +
               'on ne peut pas encore diviser.</div>');
      }
      if (phase >= 3) {
        ligneTxt(l, '1 m = 100 cm, donc 1 m² = 100 × 100 = <b>' + grand(10000) + ' cm²</b>.');
        ligneTxt(l, '<s>' + fr(m2) + ' m² = ' + grand(m2 * 100) + ' cm²</s> ✘ — multiplier par 100, ' +
          'c\'est convertir en dm².');
        ligneTxt(l, fr(m2) + ' m² = ' + fr(m2) + ' × ' + grand(10000) + ' = <b>' + grand(cm2) + ' cm²</b> ✔');
      }
      if (phase >= 4) {
        l.push('<div class="calc-result">' + grand(cm2) + ' ÷ ' + grand(2500) + ' = ' + nb + ' carreaux</div>');
        ligneTxt(l, 'Autre chemin : le carreau mesure 0,5 m de côté, soit 0,5 × 0,5 = 0,25 m² ; ' +
          fr(m2) + ' ÷ 0,25 = ' + nb + '.');
      }
      if (phase >= 5) {
        ligneTxt(l, 'On peut recompter sur le dessin : 2 carreaux par mètre, donc 4 carreaux par ' +
          'mètre carré, et ' + fr(m2) + ' × 4 = ' + nb + '.');
      }
    }

    var dernier = null;
    function ecrire() {
      var cle = [volet, fig, methode, phase, ptP.X(), ptP.Y(), ptQ.X(), ptQ.Y()].join('|');
      if (cle === dernier) return;
      dernier = cle;
      var l = [], d = decrit();
      if (volet === 1) lignesVolet1(l, d); else lignesVolet2(l, d);
      panneau.innerHTML = l.join('');
    }

    /* ==================================================================== */
    /* Mise à jour                                                          */
    /* ==================================================================== */
    var refs = {};
    function marque(id, actif) {
      var b = refs[id];
      if (b && b.classList) b.classList.toggle('active', !!actif);
    }

    function rafraichir() {
      var d = decrit(), v1 = volet === 1, v2 = volet === 2;
      var add = (v1 && methode === 'add' && !d.add.impossible && phase >= 1) || (v2 && phase >= 1);
      var sub = v1 && methode === 'sub' && !d.sub.impossible;

      show(contour, true);
      show(ptQ, fig !== 'plus');
      morceaux.forEach(function (c, i) { show(c, add && morceau(i)); });
      etqMorceaux.forEach(function (t, i) { show(t, add && v1 && morceau(i)); });
      show(cadre, sub && phase >= 1);
      trous.forEach(function (c, i) { show(c, sub && phase >= 2 && trou(i)); });
      etqTrous.forEach(function (t, i) { show(t, sub && phase >= 2 && trou(i)); });
      cotes.forEach(function (t, i) { show(t, !!d.cotes[i]); });
      show(toit, !!d.toit); show(coteToit, !!d.toit);

      show(carreau, v2 && phase >= 2);
      show(coteCarreau, v2 && phase >= 2);
      show(carrelage, v2 && phase >= 5);

      marque('v1', v1); marque('v2', v2);
      ['L', 'maison', 'plus', 'moins'].forEach(function (f) { marque(f, v1 && fig === f); });
      marque('add', v1 && methode === 'add'); marque('sub', v1 && methode === 'sub');
      ecrire();
      board.update();
    }

    [ptP, ptQ].forEach(function (p) {
      p.on('drag', function () { contraindre(); rafraichir(); });
    });

    /* ==================================================================== */
    /* Les étapes : chacune règle un état ABSOLU                             */
    /* ==================================================================== */
    var anim = mv.createAnimator();

    // Remise à zéro. Elle ne touche PAS à l'animateur : c'est elle que
    // « Précédent » rappelle avant de rejouer les étapes déjà vues.
    function remettre() { phase = 0; dernier = null; rafraichir(); }
    function etape(n) { return { dur: 300, step: function () { phase = n; rafraichir(); } }; }

    function lancer() {
      remettre();
      anim.runSteps(volet === 1 ? [etape(1), etape(2), etape(3)]
                                : [etape(1), etape(2), etape(3), etape(4), etape(5)], remettre);
    }
    function poser(f) {
      fig = f;
      ptP.setPosition(JXG.COORDS_BY_USER, DEPART[f].p);
      ptQ.setPosition(JXG.COORDS_BY_USER, DEPART[f].q);
      contraindre();
    }
    function choisirFigure(f) {
      volet = 1; poser(f);
      // une figure qui n'admet qu'une stratégie s'ouvre sur la bonne
      if (decrit().add.impossible) methode = 'sub';
      if (decrit().sub.impossible) methode = 'add';
      lancer();
    }
    function choisirMethode(m) { volet = 1; methode = m; lancer(); }
    function ouvrir(v) {
      volet = v;
      if (v === 2) { poser('L'); methode = 'add'; }
      lancer();
    }

    /* ==================================================================== */
    /* Contrôles                                                             */
    /* ==================================================================== */
    var r1 = mv.addControls([
      { type: 'button', id: 'v1', label: '① Découper ou compléter', onClick: function () { ouvrir(1); } },
      { type: 'button', id: 'v2', label: '② Le carrelage', onClick: function () { ouvrir(2); } },
      { type: 'button', id: 'rejouer', label: '↺ Recommencer', onClick: lancer }
    ]) || {};
    var r2 = mv.addControls([
      { type: 'button', id: 'L', label: 'En L', onClick: function () { choisirFigure('L'); } },
      { type: 'button', id: 'maison', label: 'Maison', onClick: function () { choisirFigure('maison'); } },
      { type: 'button', id: 'plus', label: 'Demi-disque en plus', onClick: function () { choisirFigure('plus'); } },
      { type: 'button', id: 'moins', label: 'Demi-disque en moins', onClick: function () { choisirFigure('moins'); } }
    ]) || {};
    var r3 = mv.addControls([
      { type: 'button', id: 'add', label: '➕ J\'additionne', onClick: function () { choisirMethode('add'); } },
      { type: 'button', id: 'sub', label: '➖ Je soustrais', onClick: function () { choisirMethode('sub'); } }
    ]) || {};
    [r1, r2, r3].forEach(function (r) { for (var c in r) refs[c] = r[c]; });

    mv.extras.appendChild(panneau);

    contraindre();
    lancer();
  }
});
