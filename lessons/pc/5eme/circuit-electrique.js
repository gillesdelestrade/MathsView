/*
 * Le circuit électrique (5ème, physique-chimie).
 *
 * Un atelier : on apprend les symboles normalisés (générateur, fil de
 * connexion, interrupteur, lampe, moteur) en CONSTRUISANT un circuit.
 *
 *  - LA BANQUE, en haut de la figure : six tuiles (fil, générateur,
 *    interrupteur, lampe, moteur, gomme), chacune avec son symbole. Pour un
 *    générateur ou un récepteur, on choisit aussi la tension : 1,5 V, 4,5 V
 *    ou 9 V.
 *
 *  - LA GRILLE : 7 × 4 nœuds. Un composant se pose sur un TRAIT entre deux
 *    nœuds voisins (un clic) ; les fils se posent aussi en glissant. Cliquer
 *    sur un interrupteur l'ouvre ou le ferme, quel que soit l'outil en main ; recliquer sur un générateur
 *    avec la même tuile retourne ses bornes.
 *
 *  - CE QUI SE PASSE. Le circuit est réellement calculé (loi des nœuds sur
 *    la grille : chaque trait est une conductance, chaque générateur une
 *    source de tension avec une petite résistance interne). On en tire la
 *    tension aux bornes de chaque récepteur, comparée à sa tension nominale :
 *      presque rien   → il ne s'allume pas / ne tourne pas ;
 *      trop faible    → la lampe brille faiblement, le moteur tourne à peine ;
 *      adaptée        → fonctionnement normal ;
 *      trop forte     → un éclair, puis le récepteur est grillé (et le
 *                       circuit est coupé, comme avec un filament fondu).
 *    Un générateur relié à lui-même par des fils seuls : court-circuit.
 *
 *  - LES ÉLECTRONS : des boules jaunes à halo parcourent les traits où le
 *    courant passe, de la borne − du générateur vers sa borne +, d'autant
 *    plus vite que le courant est fort.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle de
 * l'ÉTAT (les composants posés, l'outil, les résultats du calcul, l'horloge)
 * que refresh() traduit en tracés et en attributs AVANT board.update().
 */
(function () {
  'use strict';

  /* Les tracés des symboles, partagés par la figure, la banque et la fiche.
   * L = { fil, sym, epais, gris, helice } : des listes de traits { x: [], y: [] }
   * séparés par des NaN. Le composant c est posé entre (ax, ay) et (bx, by). */
  function liste() { return { x: [], y: [] }; }
  function calques() { return { fil: liste(), sym: liste(), epais: liste(), gris: liste(), helice: liste() }; }
  function seg(l, x1, y1, x2, y2) { l.x.push(x1, x2, NaN); l.y.push(y1, y2, NaN); }
  function cercle(l, cx, cy, r) {
    for (var i = 0; i <= 24; i++) { l.x.push(cx + r * Math.cos(i * Math.PI / 12)); l.y.push(cy + r * Math.sin(i * Math.PI / 12)); }
    l.x.push(NaN); l.y.push(NaN);
  }
  function trace(L, c, ax, ay, bx, by, angle) {
    var dx = bx - ax, dy = by - ay, d = Math.sqrt(dx * dx + dy * dy), ux = dx / d, uy = dy / d, nx = -uy, ny = ux;
    var mx = (ax + bx) / 2, my = (ay + by) / 2, h = d / 2;
    function P(s, t) { return [mx + s * ux + t * nx, my + s * uy + t * ny]; }
    function S(l, s1, t1, s2, t2) { var p = P(s1, t1), q = P(s2, t2); seg(l, p[0], p[1], q[0], q[1]); }
    if (c.t === 'fil') { S(L.fil, -h, 0, h, 0); return; }
    if (c.t === 'gen') {                                   // grande barre fine : borne + ; petite barre épaisse : borne −
      S(L.fil, -h, 0, -4, 0); S(L.fil, 4, 0, h, 0);
      S(L.sym, -4 * c.pol, -14, -4 * c.pol, 14); S(L.epais, 4 * c.pol, -7, 4 * c.pol, 7);
      return;
    }
    if (c.t === 'int') {
      S(L.fil, -h, 0, -12, 0); S(L.fil, 12, 0, h, 0);
      var g = P(-12, 0), dr = P(12, 0); cercle(L.sym, g[0], g[1], 2); cercle(L.sym, dr[0], dr[1], 2);
      if (c.ferme) S(L.sym, -12, 0, 12, 0); else S(L.sym, -12, 0, 8.8, 12);
      return;
    }
    var l = c.casse ? L.gris : L.sym;                       // lampe ou moteur : un cercle
    S(L.fil, -h, 0, -14, 0); S(L.fil, 14, 0, h, 0);
    cercle(l, mx, my, 14);
    if (c.t === 'lampe') { seg(l, mx - 9.9, my - 9.9, mx + 9.9, my + 9.9); seg(l, mx - 9.9, my + 9.9, mx + 9.9, my - 9.9); }
    else if (angle != null) {
      for (var k = 0; k < 3; k++) {
        var a = angle + k * 2 * Math.PI / 3;
        seg(L.helice, mx + 16 * Math.cos(a), my + 16 * Math.sin(a), mx + 26 * Math.cos(a), my + 26 * Math.sin(a));
      }
    }
  }
  var ENCRE = '#1e293b';
  function courbes(board, L, couche) {
    function c(l, attrs) {
      var o = { strokeColor: ENCRE, strokeWidth: 2, fixed: true, highlight: false, layer: couche || 5 };
      for (var k in attrs) o[k] = attrs[k];
      var cv = board.create('curve', [[0], [0]], o);
      cv.updateDataArray = function () { var s = L()[l]; this.dataX = s.x.length ? s.x : [NaN]; this.dataY = s.y.length ? s.y : [NaN]; };
      return cv;
    }
    return { fil: c('fil', { strokeWidth: 2.5 }), sym: c('sym', {}), epais: c('epais', { strokeWidth: 5 }),
             gris: c('gris', { strokeColor: '#94a3b8', dash: 2 }), helice: c('helice', { strokeColor: '#0ea5e9', strokeWidth: 5, lineCap: 'round' }) };
  }

  MathsView.register({
    id: 'circuit-electrique',
    title: 'Le circuit électrique',
    level: '5eme',
    matiere: 'pc',
    category: 'energie',
    subcategory: 'Circuits électriques',
    theme: 'Générateur, fils, interrupteur, lampe, moteur : apprendre les symboles et construire un circuit qui fonctionne',
    description:
      'Un circuit électrique est une <strong>boucle</strong> : un <strong>générateur</strong> (une pile), des ' +
      '<strong>fils de connexion</strong>, un <strong>récepteur</strong> (une lampe, un moteur) et souvent un ' +
      '<strong>interrupteur</strong>. Chacun se dessine avec un <strong>symbole</strong>.' +
      '<br><strong>À toi de construire.</strong> Choisis un composant dans la banque, en haut de la figure, puis clique sur ' +
      'un <strong>trait de la grille</strong> pour le poser (les fils se posent aussi en glissant). Clique sur ' +
      'l\'interrupteur pour l\'ouvrir ou le fermer.' +
      '<br>Quand la boucle est fermée, les <strong style="color:#ca8a04">électrons</strong> circulent. Mais attention à la ' +
      '<strong>tension</strong> : pile trop faible, la lampe brille à peine ; pile trop forte, elle grille !',
    notes:
      '<ul>' +
      '<li><strong>Le générateur</strong> (pile, batterie) fournit l\'énergie électrique. Il a deux bornes : <strong>+</strong> ' +
      '(la grande barre du symbole) et <strong>−</strong> (la petite barre épaisse).</li>' +
      '<li><strong>Les récepteurs</strong> utilisent cette énergie : la <strong>lampe</strong> éclaire (un cercle avec une croix), ' +
      'le <strong>moteur</strong> tourne (un cercle avec un M).</li>' +
      '<li><strong>Les fils de connexion</strong> relient les composants. Sur un schéma, on les trace à la règle, en lignes ' +
      'droites et en angles droits.</li>' +
      '<li><strong>L\'interrupteur</strong> commande le circuit. <strong>Fermé</strong>, il laisse passer le courant ; ' +
      '<strong>ouvert</strong>, il coupe la boucle et tout s\'arrête.</li>' +
      '<li><strong>Le courant ne circule que dans une boucle fermée</strong> qui part d\'une borne du générateur et revient à ' +
      'l\'autre.</li>' +
      '<li><strong>La tension</strong>, en volts (V), est écrite sur le générateur et sur le récepteur : elles doivent être ' +
      '<strong>adaptées</strong>. Trop faible, le récepteur fonctionne mal ; trop forte, il est détruit.</li>' +
      '<li><strong>Le court-circuit</strong> : si un fil relie directement les deux bornes du générateur, sans récepteur, le ' +
      'courant devient très fort. La pile chauffe et s\'use : c\'est dangereux.</li>' +
      '<li><strong>Les électrons</strong> (les boules jaunes) sortent par la borne − et reviennent par la borne +. Par ' +
      'convention, on dit pourtant que <em>le courant</em> va du + vers le − à l\'extérieur du générateur : le sens ' +
      'conventionnel a été choisi avant la découverte des électrons.</li>' +
      '</ul>',
    board: {
      boundingbox: [0, 480, 640, 0], keepaspectratio: false,
      axis: false, grid: false, showNavigation: false,
      pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
    },

    /* La fiche bristol à recopier (voir js/fiches.js). */
    fiche: {
      titre: 'Le circuit électrique',
      figures: [{
        legende: 'Un circuit en boucle, dessiné avec les symboles.',
        boundingbox: [0, 210, 320, 0],
        keepaspectratio: false,
        largeur: 66, hauteur: 44,
        dessine: function (board) {
          var L = calques();
          var X1 = 70, X2 = 250, Y1 = 50, Y2 = 160, XM = 160, YM = 105;
          trace(L, { t: 'gen', pol: 1 }, X1, Y2, X2, Y2);
          trace(L, { t: 'int', ferme: false }, X2, Y2, X2, Y1);
          trace(L, { t: 'lampe' }, X2, Y1, XM, Y1);
          trace(L, { t: 'moteur' }, XM, Y1, X1, Y1);
          trace(L, { t: 'fil' }, X1, Y1, X1, Y2);
          courbes(board, function () { return L; });
          function t(x, y, txt, opts) {
            var o = { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: '#475569', fixed: true, highlight: false };
            for (var k in (opts || {})) o[k] = opts[k];
            board.create('text', [x, y, txt], o);
          }
          t(XM, Y2 + 30, 'générateur'); t(XM - 22, Y2 + 12, '+', { fontSize: 11, color: ENCRE }); t(XM + 22, Y2 + 12, '−', { fontSize: 11, color: ENCRE });
          t(X2 + 10, YM, 'interrupteur', { anchorX: 'left', fontSize: 8 }); t((X2 + XM) / 2, Y1 - 28, 'lampe'); t((X1 + XM) / 2, Y1 - 28, 'moteur');
          t((X1 + XM) / 2, Y1, 'M', { fontSize: 10, color: ENCRE, cssStyle: 'font-weight:800' }); t(X1 - 10, YM, 'fil', { anchorX: 'right' });
        }
      }],
      points: [
        'Un circuit est une <b>boucle</b> : un <b>générateur</b>, des <b>fils</b>, un <b>récepteur</b> (lampe, moteur), un <b>interrupteur</b>.',
        'Chaque composant a deux bornes et un <b>symbole</b>. Les fils se tracent à la règle.',
        'Interrupteur <b>fermé</b> : le courant circule. <b>Ouvert</b> : la boucle est coupée, rien ne fonctionne.',
        'La <b>tension</b> (en volts) du générateur doit être <b>adaptée</b> à celle du récepteur.',
        '<b>Court-circuit</b> : ne jamais relier les deux bornes d\'un générateur par un fil seul.'
      ],
      exemples: [
        'Pile 4,5 V et lampe 4,5 V : la lampe brille normalement.',
        'Pile 1,5 V et lampe 4,5 V : elle brille faiblement. Pile 9 V et lampe 4,5 V : elle grille.'
      ]
    },

    setup: function (board, mv) {
      /* ================================================================== */
      /* La grille                                                           */
      /* ================================================================== */
      var COLS = 7, RANGS = 4, PAS = 80, X0 = 80, Y0 = 330;
      var NN = COLS * RANGS;
      function nx(n) { return X0 + PAS * (n % COLS); }
      function ny(n) { return Y0 - PAS * Math.floor(n / COLS); }
      // les traits : d'abord les horizontaux (de gauche à droite), puis les verticaux (de haut en bas)
      var ARETES = [];
      var r, c;
      for (r = 0; r < RANGS; r++) for (c = 0; c < COLS - 1; c++) ARETES.push({ a: r * COLS + c, b: r * COLS + c + 1, h: true });
      for (r = 0; r < RANGS - 1; r++) for (c = 0; c < COLS; c++) ARETES.push({ a: r * COLS + c, b: (r + 1) * COLS + c, h: false });
      ARETES.forEach(function (ar) { ar.mx = (nx(ar.a) + nx(ar.b)) / 2; ar.my = (ny(ar.a) + ny(ar.b)) / 2; });
      function areteH(rg, col) { return rg * (COLS - 1) + col; }
      function areteV(rg, col) { return RANGS * (COLS - 1) + rg * COLS + col; }
      var NA = ARETES.length;

      /* ================================================================== */
      /* L'état                                                              */
      /* ================================================================== */
      var TENSIONS = [1.5, 4.5, 9];
      var OUTILS = [
        { cle: 'fil', nom: 'Fil', aide: 'Clique sur les traits de la grille pour poser des fils (ou fais glisser).' },
        { cle: 'gen', nom: 'Générateur', tension: true },
        { cle: 'int', nom: 'Interrupteur', aide: 'Pose l\'interrupteur, puis clique dessus pour l\'ouvrir ou le fermer.' },
        { cle: 'lampe', nom: 'Lampe', tension: true },
        { cle: 'moteur', nom: 'Moteur', tension: true },
        { cle: 'gomme', nom: 'Gomme', aide: 'Clique sur un composant pour l\'enlever.' }
      ];
      var outil = 'fil', tension = { gen: 4.5, lampe: 4.5, moteur: 4.5 };
      var comp = [];                         // comp[e] : le composant posé sur le trait e, ou null
      var I = [], U = [], etat = [], court = false, passe = false;   // les résultats du calcul, par trait
      var phase = [], angle = [];            // l'horloge : avancée des électrons, angle des hélices
      var survol = -1;
      for (var e0 = 0; e0 < NA; e0++) { comp.push(null); I.push(0); U.push(0); etat.push(''); phase.push(0); angle.push(0.5); }
      function outilDef(cle) { return OUTILS.filter(function (o) { return o.cle === cle; })[0]; }
      function recepteur(cp) { return !!cp && (cp.t === 'lampe' || cp.t === 'moteur'); }

      /* ================================================================== */
      /* Le calcul du circuit                                                */
      /* ================================================================== */
      var I_NOMINALE = 0.2, R_INTERNE = 0.05, G_FIL = 1e5, FUITE = 1e-6, SEUIL = 1e-3, I_COURT = 2;
      var DUREE_ECLAIR = 14;                 // tics entre la surtension et la destruction
      function conductance(cp) {
        if (cp.t === 'fil') return G_FIL;
        if (cp.t === 'int') return cp.ferme ? G_FIL : 0;
        if (cp.t === 'gen') return 1 / R_INTERNE;
        return cp.casse ? 0 : I_NOMINALE / cp.U;             // un récepteur : R = U nominale ÷ I nominale
      }
      // Le potentiel de chaque nœud (loi des nœuds), puis le courant dans chaque trait, compté de a vers b.
      function resoudre() {
        var G = [], B = [], i, j, k;
        for (i = 0; i < NN; i++) { G.push([]); B.push(0); for (j = 0; j < NN; j++) G[i].push(i === j ? FUITE : 0); }
        ARETES.forEach(function (ar, e) {
          var cp = comp[e]; if (!cp) return;
          var g = conductance(cp); if (!g) return;
          G[ar.a][ar.a] += g; G[ar.b][ar.b] += g; G[ar.a][ar.b] -= g; G[ar.b][ar.a] -= g;
          if (cp.t === 'gen') { B[ar.a] += cp.pol * cp.U * g; B[ar.b] -= cp.pol * cp.U * g; }
        });
        for (i = 0; i < NN; i++) {                           // pivot de Gauss, pivot partiel
          var p = i;
          for (k = i + 1; k < NN; k++) if (Math.abs(G[k][i]) > Math.abs(G[p][i])) p = k;
          var tl = G[i]; G[i] = G[p]; G[p] = tl; var tb = B[i]; B[i] = B[p]; B[p] = tb;
          for (k = i + 1; k < NN; k++) {
            var f = G[k][i] / G[i][i]; if (!f) continue;
            for (j = i; j < NN; j++) G[k][j] -= f * G[i][j];
            B[k] -= f * B[i];
          }
        }
        var V = [];
        for (i = NN - 1; i >= 0; i--) { var s = B[i]; for (j = i + 1; j < NN; j++) s -= G[i][j] * V[j]; V[i] = s / G[i][i]; }
        court = false; passe = false;
        ARETES.forEach(function (ar, e) {
          var cp = comp[e], d = V[ar.a] - V[ar.b];
          if (!cp) { I[e] = 0; U[e] = 0; return; }
          I[e] = (cp.t === 'gen' ? d - cp.pol * cp.U : d) * conductance(cp);
          U[e] = Math.abs(d);
          if (Math.abs(I[e]) > SEUIL) passe = true;
          if (cp.t === 'gen' && Math.abs(I[e]) > I_COURT) court = true;
        });
      }
      function etatDe(cp, u) {
        if (cp.casse) return 'grille';
        var q = u / cp.U;
        return q < 0.05 ? 'eteint' : q < 0.8 ? 'faible' : q <= 1.25 ? 'normal' : 'surtension';
      }
      function recalcule() {
        resoudre();
        comp.forEach(function (cp, e) {
          etat[e] = '';
          if (cp && cp.t === 'gen') etat[e] = Math.abs(I[e]) > I_COURT ? 'court' : '';
          if (!recepteur(cp)) return;
          etat[e] = etatDe(cp, U[e]);
          if (etat[e] === 'surtension') { if (cp.eclair == null) cp.eclair = DUREE_ECLAIR; } else cp.eclair = null;
        });
        for (var e = 0; e < NA; e++) phase[e] = 0;            // les électrons repartent ensemble : ils restent en file
        ecrirePanneau();
        refresh();
      }

      /* ================================================================== */
      /* Les écritures                                                       */
      /* ================================================================== */
      function volts(v) { return String(Math.round(v * 10) / 10).replace('.', ',') + ' V'; }
      function b(t) { return '<b>' + t + '</b>'; }
      function nomDe(cp) { return (cp.t === 'lampe' ? 'La lampe ' : 'Le moteur ') + volts(cp.U); }
      // ce que fait un récepteur, en une phrase
      function phrase(cp, e) {
        var L = cp.t === 'lampe', q = U[e] / cp.U, sous = ' (' + volts(U[e]) + ' pour ' + volts(cp.U) + ')';
        switch (etat[e]) {
          case 'grille': return nomDe(cp) + (L ? ' est grillée' : ' est grillé') + ' : la tension était trop forte.';
          case 'surtension': return nomDe(cp) + ' reçoit une tension trop forte' + sous + ' !';
          case 'normal': return nomDe(cp) + (L ? ' brille normalement' : ' tourne normalement') + ' : la tension est adaptée.';
          case 'faible': return nomDe(cp) + (L ? (q < 0.4 ? ' brille à peine' : ' brille faiblement') : (q < 0.4 ? ' tourne à peine' : ' tourne lentement')) +
                                ' : tension trop faible' + sous + '.';
          default: return nomDe(cp) + (L ? ' ne s\'allume pas.' : ' ne tourne pas.');
        }
      }
      function inventaire() {
        var v = { gen: 0, rec: [], ouverts: 0, total: 0 };
        comp.forEach(function (cp, e) {
          if (!cp) return;
          v.total++;
          if (cp.t === 'gen') v.gen++;
          if (cp.t === 'int' && !cp.ferme) v.ouverts++;
          if (recepteur(cp)) v.rec.push(e);
        });
        return v;
      }
      function bilan() {
        var v = inventaire();
        if (!v.total) return 'Choisis un composant, puis clique sur un trait de la grille.';
        if (court) return '⚠ Court-circuit ! Un fil relie les deux bornes du générateur.';
        var actifs = v.rec.filter(function (e) { return etat[e] !== 'eteint'; });
        if (actifs.length === 1) return phrase(comp[actifs[0]], actifs[0]);
        if (actifs.length > 1) {
          var n = { normal: 0, faible: 0, grille: 0, surtension: 0 };
          actifs.forEach(function (e) { n[etat[e]]++; });
          var m = [];
          if (n.normal) m.push(n.normal + ' en fonctionnement normal');
          if (n.faible) m.push(n.faible + ' trop peu alimenté' + (n.faible > 1 ? 's' : ''));
          if (n.surtension) m.push(n.surtension + ' en surtension');
          if (n.grille) m.push(n.grille + ' grillé' + (n.grille > 1 ? 's' : ''));
          return actifs.length + ' récepteurs : ' + m.join(', ') + '.';
        }
        if (!v.gen) return 'Il manque un générateur : rien ne peut fonctionner.';
        if (passe) return 'Le courant circule, mais il n\'alimente aucun récepteur.';
        return v.ouverts ? 'Circuit ouvert : le courant ne circule pas. Ferme l\'interrupteur !' : 'Circuit ouvert : la boucle n\'est pas fermée, le courant ne circule pas.';
      }

      /* ================================================================== */
      /* La figure                                                           */
      /* ================================================================== */
      function attr(o, key, val) {
        if (!o._mv) o._mv = {};
        if (o._mv[key] !== val) { o._mv[key] = val; var t = {}; t[key] = val; o.setAttribute(t); }
      }
      function show(o, v) { attr(o, 'visible', !!v); }
      function texte(x, y, contenu, couleur, taille, opts) {
        var o = { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 12, color: couleur || ENCRE,
                  cssStyle: 'font-weight:700;white-space:nowrap;pointer-events:none', fixed: true, highlight: false, transitionDuration: 0, layer: 9 };
        for (var k in (opts || {})) o[k] = opts[k];
        return board.create('text', [x, y, contenu], o);
      }
      function cadre(x1, y1, x2, y2, attrs) {
        var o = { strokeColor: '#cbd5e1', strokeWidth: 1.5, fillColor: '#fff', fillOpacity: 1, fixed: true, highlight: false, transitionDuration: 0, layer: 1 };
        for (var k in attrs) o[k] = attrs[k];
        return board.create('curve', [[x1, x2, x2, x1, x1], [y1, y1, y2, y2, y1]], o);
      }
      function point(x, y, attrs) {
        var o = { name: '', size: 3, fixed: true, withLabel: false, showInfobox: false, highlight: false, transitionDuration: 0 };
        for (var k in attrs) o[k] = attrs[k];
        return board.create('point', [x, y], o);
      }

      // --- La banque de composants -------------------------------------------
      var T_X = 8, T_L = 100, T_PAS = 104.8, T_BAS = 408, T_HAUT = 474;
      var Lbanque = calques();
      var TUILES = OUTILS.map(function (o, i) {
        var x = T_X + i * T_PAS, fond = cadre(x, T_BAS, x + T_L, T_HAUT, {});
        fond.mvRole = 'tuile';
        var ym = 451;
        if (o.cle === 'gomme') texte(x + 50, ym, '✕', '#dc2626', 22);
        else trace(Lbanque, { t: o.cle, pol: 1, ferme: false }, x + 20, ym, x + 80, ym);
        if (o.cle === 'moteur') texte(x + 50, ym, 'M', ENCRE, 12, { cssStyle: 'font-weight:800;pointer-events:none' });
        if (o.cle === 'gen') { texte(x + 36, ym + 13, '+', ENCRE, 12); texte(x + 64, ym + 13, '−', ENCRE, 12); }
        texte(x + 50, 419, o.nom, '#334155', 11.5);
        return { outil: o.cle, x: x + 50, y: 441, fond: fond };
      });
      courbes(board, function () { return Lbanque; }, 6);

      // --- Le choix de la tension, ou l'aide de l'outil ------------------------
      var P_BAS = 372, P_HAUT = 396, P_L = 62;
      var labTension = texte(196, 384, function () { return 'Tension ' + (outil === 'gen' ? 'du générateur' : outil === 'lampe' ? 'de la lampe' : 'du moteur') + ' :'; }, '#475569', 12, { anchorX: 'right', cssStyle: 'font-weight:400;white-space:nowrap;pointer-events:none' });
      var PUCES = TENSIONS.map(function (u, i) {
        var x = 206 + i * 72, fond = cadre(x, P_BAS, x + P_L, P_HAUT, {});
        fond.mvRole = 'puce';
        var lab = texte(x + P_L / 2, 384, volts(u), ENCRE, 12);
        return { U: u, x: x + P_L / 2, y: 384, fond: fond, lab: lab };
      });
      var labAide = texte(320, 384, function () { return outilDef(outil).aide || ''; }, '#475569', 12, { cssStyle: 'font-weight:400;white-space:nowrap;pointer-events:none' });

      // --- La grille ------------------------------------------------------------
      var Lgrille = liste();
      ARETES.forEach(function (ar) { seg(Lgrille, nx(ar.a), ny(ar.a), nx(ar.b), ny(ar.b)); });
      board.create('curve', [Lgrille.x, Lgrille.y], { strokeColor: '#e2e8f0', strokeWidth: 1.5, dash: 2, fixed: true, highlight: false, layer: 1 });
      for (var n0 = 0; n0 < NN; n0++) point(nx(n0), ny(n0), { size: 2, fillColor: '#cbd5e1', strokeColor: '#cbd5e1', layer: 2 });
      var Lsurvol = liste();
      var cvSurvol = board.create('curve', [[0], [0]], { strokeColor: '#38bdf8', strokeWidth: 9, strokeOpacity: 0.3, lineCap: 'round', fixed: true, highlight: false, layer: 2 });
      cvSurvol.updateDataArray = function () { this.dataX = Lsurvol.x.length ? Lsurvol.x : [NaN]; this.dataY = Lsurvol.y.length ? Lsurvol.y : [NaN]; };

      // --- Les composants posés : des tracés, des lueurs, des étiquettes --------
      var Lcircuit = calques();
      var CV = courbes(board, function () { return Lcircuit; }, 5);
      CV.fil.mvRole = 'fils';
      var LUEURS = ARETES.map(function (ar) {
        var p = point(ar.mx, ar.my, { size: 20, fillColor: '#fde047', strokeColor: '#fde047', strokeWidth: 0, fillOpacity: 0.5, layer: 3, visible: false });
        p.mvRole = 'lueur';
        return p;
      });
      var etiq = [], glyphe = [];                          // ce qu'écrivent les étiquettes de chaque trait
      var ETIQUETTES = ARETES.map(function (ar, e) {
        etiq.push({ t: '', c: '#475569' }); glyphe.push({ t: '', x: ar.mx, y: ar.my });
        var lab = texte(ar.h ? ar.mx : ar.mx + 44, ar.h ? ar.my + 28 : ar.my, function () { return etiq[e].t; }, '#475569', 11.5, { visible: false });
        lab.mvRole = 'etiquette';
        var gl = texte(function () { return glyphe[e].x; }, function () { return glyphe[e].y; }, function () { return glyphe[e].t; }, ENCRE, 12,
                       { visible: false, cssStyle: 'font-weight:800;white-space:nowrap;pointer-events:none' });
        return { lab: lab, gl: gl };
      });

      // --- Les électrons : deux par trait, une boule jaune dans son halo ---------
      var N_E = 2, posE = [];
      var ELECTRONS = [];
      ARETES.forEach(function (ar, e) {
        for (var k = 0; k < N_E; k++) {
          (function (i) {
            posE.push([ar.mx, ar.my]);
            function X() { return posE[i][0]; }
            function Y() { return posE[i][1]; }
            var halo = board.create('point', [X, Y], { name: '', size: 8, fillColor: '#fde047', fillOpacity: 0.4, strokeWidth: 0, strokeColor: '#fde047', fixed: true, withLabel: false, showInfobox: false, highlight: false, transitionDuration: 0, layer: 7, visible: false });
            var boule = board.create('point', [X, Y], { name: '', size: 3.5, fillColor: '#facc15', strokeColor: '#ca8a04', strokeWidth: 1, fixed: true, withLabel: false, showInfobox: false, highlight: false, transitionDuration: 0, layer: 8, visible: false });
            halo.mvRole = 'halo'; boule.mvRole = 'electron'; boule.mvArete = e;
            ELECTRONS.push({ halo: halo, boule: boule, e: e, k: k });
          })(e * N_E + k);
        }
      });

      // --- La phrase du bas -------------------------------------------------------
      var labBilan = texte(320, 30, bilan, ENCRE, 13.5);
      labBilan.mvRole = 'bilan';

      function frac(x) { return x - Math.floor(x); }
      function refresh() {
        // la banque et la tension
        TUILES.forEach(function (t) { attr(t.fond, 'fillColor', t.outil === outil ? '#dbeafe' : '#fff'); attr(t.fond, 'strokeColor', t.outil === outil ? '#2563eb' : '#cbd5e1'); });
        var avecTension = !!outilDef(outil).tension;
        show(labTension, avecTension); show(labAide, !avecTension);
        PUCES.forEach(function (p) {
          var choisie = avecTension && tension[outil] === p.U;
          show(p.fond, avecTension); show(p.lab, avecTension);
          attr(p.fond, 'fillColor', choisie ? '#2563eb' : '#fff'); attr(p.fond, 'strokeColor', choisie ? '#2563eb' : '#cbd5e1');
          attr(p.lab, 'color', choisie ? '#fff' : ENCRE);
        });
        // les tracés
        Lcircuit = calques();
        ARETES.forEach(function (ar, e) {
          var cp = comp[e], E = ETIQUETTES[e], lueur = LUEURS[e];
          if (!cp) { show(E.lab, false); show(E.gl, false); show(lueur, false); return; }
          trace(Lcircuit, cp, nx(ar.a), ny(ar.a), nx(ar.b), ny(ar.b), cp.t === 'moteur' ? angle[e] : null);
          // l'étiquette : la tension, ou « grillée »
          var t = '', col = '#475569';
          if (cp.t === 'gen') { t = volts(cp.U) + (etat[e] === 'court' ? ' ⚠' : ''); if (etat[e] === 'court') col = '#dc2626'; }
          else if (recepteur(cp)) { t = cp.casse ? (cp.t === 'lampe' ? 'grillée' : 'grillé') : volts(cp.U); if (cp.casse) col = '#dc2626'; }
          etiq[e].t = t; show(E.lab, !!t); attr(E.lab, 'color', col);
          // le signe + du générateur, le M du moteur
          var g = glyphe[e];
          if (cp.t === 'gen') { g.t = '+'; g.x = ar.mx + (ar.h ? -14 * cp.pol : 13); g.y = ar.my + (ar.h ? 13 : 14 * cp.pol); }
          else if (cp.t === 'moteur') { g.t = 'M'; g.x = ar.mx; g.y = ar.my; }
          else g.t = '';
          show(E.gl, !!g.t); attr(E.gl, 'color', cp.casse ? '#94a3b8' : ENCRE);
          // la lueur de la lampe
          var q = cp.t === 'lampe' && !cp.casse ? U[e] / cp.U : 0, brille = cp.t === 'lampe' && (etat[e] === 'faible' || etat[e] === 'normal' || etat[e] === 'surtension');
          show(lueur, brille);
          if (brille) {
            var fort = etat[e] === 'surtension';
            attr(lueur, 'size', fort ? 38 : 13 + 13 * Math.min(q, 1.25));
            attr(lueur, 'fillOpacity', fort ? 0.95 : Math.min(0.85, 0.12 + 0.6 * q));
            attr(lueur, 'fillColor', fort ? '#fef9c3' : '#fde047');
          }
        });
        // les électrons, de la borne − vers la borne + : à contre-sens du courant
        ELECTRONS.forEach(function (el, i) {
          var e = el.e, la = Math.abs(I[e]) > SEUIL;
          show(el.boule, la); show(el.halo, la);
          if (!la) return;
          var ar = ARETES[e], f = frac(phase[e] + el.k / N_E);
          posE[i] = [nx(ar.a) + f * (nx(ar.b) - nx(ar.a)), ny(ar.a) + f * (ny(ar.b) - ny(ar.a))];
        });
        // le trait survolé
        Lsurvol = liste();
        if (survol >= 0) seg(Lsurvol, nx(ARETES[survol].a), ny(ARETES[survol].a), nx(ARETES[survol].b), ny(ARETES[survol].b));
        board.update();
      }

      /* ================================================================== */
      /* L'horloge : les électrons avancent, les moteurs tournent            */
      /* ================================================================== */
      var DT = 0.04;
      function vitesse(i) { return Math.max(0.25, Math.min(3, Math.abs(i) / I_NOMINALE * 0.9)); }   // en traits par seconde
      function tic() {
        var bouge = false, detruit = false;
        comp.forEach(function (cp, e) {
          if (!cp) return;
          if (Math.abs(I[e]) > SEUIL) {
            bouge = true;
            phase[e] -= (I[e] > 0 ? 1 : -1) * vitesse(I[e]) * DT;      // I va de a vers b : les électrons vont de b vers a
            if (cp.t === 'moteur' && !cp.casse) angle[e] -= (I[e] > 0 ? 1 : -1) * Math.min(U[e] / cp.U, 2.5) * 9 * DT;
          }
          if (cp.eclair != null) { bouge = true; cp.eclair--; if (cp.eclair <= 0) { cp.casse = true; cp.eclair = null; detruit = true; } }
        });
        if (detruit) recalcule(); else if (bouge) refresh();
      }
      if (typeof setInterval === 'function') {
        var horloge = setInterval(function () { try { tic(); } catch (err) { clearInterval(horloge); } }, 40);
        mv.onCleanup(function () { clearInterval(horloge); });
      }

      /* ================================================================== */
      /* Les gestes                                                          */
      /* ================================================================== */
      // le trait le plus proche de (x, y), ou −1
      function areteVers(x, y, portee) {
        var best = -1, dmin = portee;
        ARETES.forEach(function (ar, e) { var d = Math.abs(x - ar.mx) + Math.abs(y - ar.my); if (d < dmin) { dmin = d; best = e; } });
        return best;
      }
      function choisirOutil(cle) { outil = cle; refresh(); }
      var glisse = null, dernier = -1;       // glisser avec le fil : 'pose' ou 'ote'
      function agir(e) {
        var cp = comp[e];
        if (outil === 'gomme') comp[e] = null;
        else if (cp && cp.t === 'int') cp.ferme = !cp.ferme;          // quel que soit l'outil en main : on actionne l'interrupteur
        else if (outil === 'fil') { comp[e] = cp && cp.t === 'fil' ? null : { t: 'fil' }; glisse = comp[e] ? 'pose' : 'ote'; }
        else if (outil === 'int') comp[e] = { t: 'int', ferme: false };
        else if (outil === 'gen') comp[e] = cp && cp.t === 'gen' && cp.U === tension.gen ? { t: 'gen', U: cp.U, pol: -cp.pol } : { t: 'gen', U: tension.gen, pol: 1 };
        else comp[e] = { t: outil, U: tension[outil], casse: false, eclair: null };
        dernier = e;
        recalcule();
      }
      function clic(x, y) {
        glisse = null;
        if (y >= T_BAS - 4) {
          var i = Math.floor((x - T_X) / T_PAS);
          if (i >= 0 && i < OUTILS.length) choisirOutil(OUTILS[i].cle);
          return;
        }
        if (y >= P_BAS - 3 && y <= P_HAUT + 3) {
          if (outilDef(outil).tension) PUCES.forEach(function (p) { if (Math.abs(x - p.x) <= P_L / 2 + 4) { tension[outil] = p.U; refresh(); } });
          return;
        }
        var e = areteVers(x, y, 46);
        if (e >= 0) agir(e);
      }
      function glisser(x, y) {
        var e = areteVers(x, y, 24);
        if (!glisse || outil !== 'fil' || e < 0 || e === dernier) return;
        dernier = e;
        if (glisse === 'pose' && !comp[e]) { comp[e] = { t: 'fil' }; recalcule(); }
        else if (glisse === 'ote' && comp[e] && comp[e].t === 'fil') { comp[e] = null; recalcule(); }
      }
      function position(ev) {
        var pos = board.getMousePosition(ev, ev && ev[JXG.touchProperty] ? 0 : undefined);
        var co = new JXG.Coords(JXG.COORDS_BY_SCREEN, pos, board);
        return [co.usrCoords[1], co.usrCoords[2]];
      }
      board.on('down', function (ev) { var p = position(ev); clic(p[0], p[1]); });
      board.on('move', function (ev) {
        var p = position(ev);
        if (ev && ev.buttons === 0) glisse = null;
        if (glisse) glisser(p[0], p[1]);
        var s = p[1] < P_BAS - 3 ? areteVers(p[0], p[1], 46) : -1;
        if (s !== survol) { survol = s; refresh(); }
      });
      board.on('up', function () { glisse = null; });

      /* ================================================================== */
      /* Les exemples                                                        */
      /* ================================================================== */
      function vider() { for (var e = 0; e < NA; e++) { comp[e] = null; angle[e] = 0.5; } }
      // une boucle rectangulaire : générateur(s) en haut, interrupteur à droite, récepteur en bas
      function boucle(gens, rec, ferme) {
        vider();
        var c2, r2;
        for (c2 = 1; c2 <= 4; c2++) { comp[areteH(0, c2)] = { t: 'fil' }; comp[areteH(2, c2)] = { t: 'fil' }; }
        for (r2 = 0; r2 <= 1; r2++) { comp[areteV(r2, 1)] = { t: 'fil' }; comp[areteV(r2, 5)] = { t: 'fil' }; }
        gens.forEach(function (u, i) { comp[areteH(0, gens.length > 1 ? 2 + i : 2)] = { t: 'gen', U: u, pol: 1 }; });
        comp[areteV(1, 5)] = { t: 'int', ferme: ferme };
        comp[areteH(2, 3)] = { t: rec[0], U: rec[1], casse: false, eclair: null };
        recalcule();
      }
      var EXEMPLES = [
        { nom: 'Lampe et interrupteur', fait: function () { boucle([4.5], ['lampe', 4.5], false); } },
        { nom: 'Un moteur', fait: function () { boucle([9], ['moteur', 9], true); } },
        { nom: 'Pile trop faible', fait: function () { boucle([1.5], ['lampe', 4.5], true); } },
        { nom: 'Pile trop forte', fait: function () { boucle([9], ['lampe', 4.5], false); } },
        { nom: 'Deux piles en série', fait: function () { boucle([4.5, 4.5], ['moteur', 9], true); } }
      ];
      var rangee = document.createElement('div');
      rangee.className = 'ineq-presets circuit-exemples';
      var intitule = document.createElement('span');
      intitule.textContent = 'Exemples :';
      intitule.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem';
      rangee.appendChild(intitule);
      EXEMPLES.forEach(function (ex) {
        var bt = document.createElement('button');
        bt.type = 'button'; bt.className = 'ineq-preset circuit-exemple'; bt.textContent = ex.nom; bt.onclick = ex.fait;
        rangee.appendChild(bt);
      });
      function effacer() { vider(); recalcule(); }
      function reparer() {
        comp.forEach(function (cp) { if (recepteur(cp)) { cp.casse = false; cp.eclair = null; } });
        recalcule();
      }

      /* ================================================================== */
      /* Le panneau                                                          */
      /* ================================================================== */
      var panel = document.createElement('div');
      panel.className = 'props-panel circuit-panel';
      function ecrirePanneau() {
        var v = inventaire(), lignes = [];
        if (!v.total) lignes.push('La grille est vide. Il te faut au moins un ' + b('générateur') + ', un ' + b('récepteur') + ' et des ' + b('fils') + ' pour fermer la boucle.');
        else {
          if (court) lignes.push('<span style="color:#dc2626">' + b('Court-circuit !') + '</span> Un chemin fait uniquement de fils relie les deux bornes du générateur : le courant est énorme, la pile chauffe. Mets un récepteur sur ce chemin.');
          if (!v.gen) lignes.push('Il n\'y a pas de ' + b('générateur') + ' : rien ne peut fonctionner.');
          else if (!passe) lignes.push(b('Circuit ouvert') + ' : le courant ne circule pas. ' + (v.ouverts ? 'Clique sur l\'interrupteur pour le fermer.' : 'Il faut une boucle fermée qui part d\'une borne du générateur et revient à l\'autre.'));
          else if (!court) lignes.push(b('Circuit fermé') + ' : les électrons circulent, de la borne − du générateur vers sa borne +.');
          v.rec.forEach(function (e) { lignes.push(phrase(comp[e], e)); });
          if (v.rec.some(function (e) { return comp[e].casse; })) lignes.push('Un récepteur grillé ne laisse plus passer le courant. Clique sur ' + b('Réparer') + ', puis choisis un générateur moins fort.');
        }
        panel.innerHTML = '<div class="props-label">Ce qui se passe dans ton circuit</div><ul class="props-list">' +
          lignes.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' +
          '<div class="props-label">Les symboles</div>' +
          '<p style="margin:.2rem 0 0">' + b('Générateur') + ' : deux barres, la grande est la borne +. ' + b('Lampe') + ' : un cercle et une croix. ' +
          b('Moteur') + ' : un cercle et un M (l\'hélice bleue montre s\'il tourne). ' + b('Interrupteur') + ' : un levier, levé quand il est ouvert. ' + b('Fil') + ' : un trait droit.</p>';
      }

      // pour les contrôles : jouer un clic sans souris, lire l'état
      board.mvCircuit = {
        clic: clic, glisser: glisser, tic: tic, tuiles: TUILES, puces: PUCES, aretes: ARETES, areteH: areteH, areteV: areteV,
        etat: function () { return { comp: comp, I: I, U: U, etat: etat, court: court, passe: passe, outil: outil, tension: tension }; }
      };

      mv.extras.appendChild(rangee);
      mv.addControls([
        { type: 'button', id: 'effacer', label: 'Tout effacer', onClick: effacer },
        { type: 'button', id: 'reparer', label: 'Réparer', onClick: reparer }
      ]);
      mv.extras.appendChild(panel);
      EXEMPLES[0].fait();
    }
  });
})();
