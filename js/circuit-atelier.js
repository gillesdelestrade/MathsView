/*
 * MathsCircuit — l'atelier de circuits électriques, partagé par les leçons
 * « Le circuit électrique », « Le circuit en série » et « Le circuit en
 * dérivation » (5ème, physique-chimie).
 *
 *  - LA BANQUE, en haut de la figure : six tuiles (fil, générateur,
 *    interrupteur, lampe, moteur, gomme), chacune avec son symbole. Pour un
 *    générateur ou un récepteur, on choisit aussi la tension : 1,5 V, 4,5 V
 *    ou 9 V.
 *
 *  - LA GRILLE : 7 × 4 nœuds. Un composant se pose sur un TRAIT entre deux
 *    nœuds voisins (un clic) ; les fils se posent aussi en glissant. Cliquer
 *    sur un interrupteur l'ouvre ou le ferme, quel que soit l'outil en main ;
 *    recliquer sur un générateur avec la même tuile retourne ses bornes.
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
 *  - LA DEL ET LA RÉSISTANCE (en option). La DEL ne laisse passer le courant
 *    que dans un sens ; passante, elle garde environ 2 V à ses bornes et
 *    supporte 35 mA au plus : sans résistance pour limiter le courant, elle
 *    grille. Dans les exemples, on peut écrire ['res', 100], ['del'] ou
 *    ['del', -1] (à l'envers) à la place d'un récepteur, et `avec: ['res', 100]`
 *    dans une branche dérivée.
 *
 *  - SÉRIE OU DÉRIVATION ? La forme du circuit est analysée : les points
 *    reliés par des fils ne font qu'un ; un point où se rejoignent au moins
 *    trois composants est un NŒUD (un gros point sur le schéma), et les
 *    chaînes de composants entre deux nœuds sont les BRANCHES. Sans nœud,
 *    une boucle est un circuit en série.
 *
 * Une leçon appelle, dans son setup :
 *
 *   MathsCircuit.atelier(board, mv, {
 *     exemples: [ { nom, serie: { gens: [4.5], recs: [['lampe', 4.5]], ferme: true, casse: [0] } },
 *                 { nom, derivation: { gen: 4.5, principal: true,          // interrupteur de la branche principale (absent si omis)
 *                                      branches: [{ rec: ['lampe', 4.5], int: false, casse: false }] } } ],
 *     outils: ['del', 'res'],              // ajoute à la banque la DEL et la résistance (10 Ω, 100 Ω ou 330 Ω)
 *     structure: 'serie' | 'derivation',   // ajoute au panneau l'analyse « série ou dérivation ? » (et nomme les nœuds)
 *     symboles: true                       // ajoute au panneau le rappel des symboles
 *   });
 *
 * et dessine sa fiche avec MathsCircuit.calques / trace / courbes.
 *
 * La figure est mise en page en pixels (640 × 480). Tout le dessin découle de
 * l'ÉTAT (les composants posés, l'outil, les résultats du calcul, l'horloge)
 * que refresh() traduit en tracés et en attributs AVANT board.update().
 */
(function (global) {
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
    if (c.t === 'res') {                                   // résistance : un rectangle
      S(L.fil, -h, 0, -14, 0); S(L.fil, 14, 0, h, 0);
      S(L.sym, -14, -6, 14, -6); S(L.sym, 14, -6, 14, 6); S(L.sym, 14, 6, -14, 6); S(L.sym, -14, 6, -14, -6);
      return;
    }
    if (c.t === 'del' || c.t === 'diode') {                // DEL : un triangle (sens passant) contre une barre, deux flèches de lumière ; la diode, sans les flèches
      var o = c.pol, ld = c.casse ? L.gris : L.sym;
      S(L.fil, -h, 0, -9, 0); S(L.fil, 9, 0, h, 0);
      S(ld, -9 * o, -9, -9 * o, 9); S(ld, -9 * o, 9, 9 * o, 0); S(ld, 9 * o, 0, -9 * o, -9); S(ld, 9 * o, -9, 9 * o, 9);
      if (c.t === 'del') [-3, 5].forEach(function (s0) {
        S(ld, s0 * o, 12, (s0 + 6) * o, 20); S(ld, (s0 + 6) * o, 20, (s0 + 2.5) * o, 19.3); S(ld, (s0 + 6) * o, 20, (s0 + 5.3) * o, 16.5);
      });
      return;
    }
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

  function atelier(board, mv, opts) {
    opts = opts || {};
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
      { cle: 'del', nom: 'DEL (LED)', option: true, aide: 'Une DEL ne laisse passer le courant que dans un sens : reclique dessus pour la retourner.' },
      { cle: 'res', nom: 'Résistance', option: true, tension: true },
      { cle: 'gomme', nom: 'Gomme', aide: 'Clique sur un composant pour l\'enlever.' }
    ].filter(function (o) { return !o.option || (opts.outils || []).indexOf(o.cle) >= 0; });
    var RESISTANCES = [10, 100, 330];                    // en ohms
    // « tension » garde la valeur choisie pour chaque outil : des volts, ou des ohms pour la résistance
    var outil = 'fil', tension = { gen: 4.5, lampe: 4.5, moteur: 4.5, res: 100 };
    function valeurs(cle) { return cle === 'res' ? RESISTANCES : TENSIONS; }
    var comp = [];                         // comp[e] : le composant posé sur le trait e, ou null
    var I = [], U = [], etat = [], court = false, passe = false;   // les résultats du calcul, par trait
    var phase = [], angle = [];            // l'horloge : avancée des électrons, angle des hélices
    var survol = -1;
    for (var e0 = 0; e0 < NA; e0++) { comp.push(null); I.push(0); U.push(0); etat.push(''); phase.push(0); angle.push(0.5); }
    function outilDef(cle) { return OUTILS.filter(function (o) { return o.cle === cle; })[0]; }
    function recepteur(cp) { return !!cp && (cp.t === 'lampe' || cp.t === 'moteur' || cp.t === 'del'); }

    /* ================================================================== */
    /* Le calcul du circuit                                                */
    /* ================================================================== */
    var I_NOMINALE = 0.2, R_INTERNE = 0.05, G_FIL = 1e5, FUITE = 1e-6, SEUIL = 1e-3;
    // Un court-circuit débite au moins 30 A (1,5 V sur 0,05 Ω) ; dix récepteurs 1,5 V en dérivation sur 9 V, 12 A.
    var I_COURT = 20;
    var DUREE_ECLAIR = 14;                 // tics entre la surtension et la destruction
    function conductance(cp) {
      if (cp.t === 'fil') return G_FIL;
      if (cp.t === 'int') return cp.ferme ? G_FIL : 0;
      if (cp.t === 'gen') return 1 / R_INTERNE;
      if (cp.t === 'res') return 1 / cp.R;
      if (cp.t === 'del') return cp.passant && !cp.casse ? 1 / R_DEL : 0;
      return cp.casse ? 0 : I_NOMINALE / cp.U;             // un récepteur : R = U nominale ÷ I nominale
    }
    // La DEL : bloquée, elle ne laisse rien passer ; passante, elle garde U_DEL à ses bornes (plus un peu, selon le courant).
    // Elle se calcule donc comme un générateur monté en opposition — mais seulement tant que le courant la traverse dans le bon sens.
    var U_DEL = 2, R_DEL = 10, I_DEL_MIN = 0.001, I_DEL_FAIBLE = 0.012, I_DEL_MAX = 0.035, I_DEL_NOMINALE = 0.02;
    function source(cp) { return cp.t === 'gen' ? cp.pol * cp.U : cp.t === 'del' ? cp.pol * U_DEL : 0; }
    var V = [];
    // Le potentiel de chaque nœud (loi des nœuds), puis le courant dans chaque trait, compté de a vers b.
    function resoudre() {
      var G = [], B = [], i, j, k;
      for (i = 0; i < NN; i++) { G.push([]); B.push(0); for (j = 0; j < NN; j++) G[i].push(i === j ? FUITE : 0); }
      ARETES.forEach(function (ar, e) {
        var cp = comp[e]; if (!cp) return;
        var g = conductance(cp); if (!g) return;
        G[ar.a][ar.a] += g; G[ar.b][ar.b] += g; G[ar.a][ar.b] -= g; G[ar.b][ar.a] -= g;
        B[ar.a] += source(cp) * g; B[ar.b] -= source(cp) * g;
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
      V = [];
      for (i = NN - 1; i >= 0; i--) { var s = B[i]; for (j = i + 1; j < NN; j++) s -= G[i][j] * V[j]; V[i] = s / G[i][i]; }
      court = false; passe = false;
      ARETES.forEach(function (ar, e) {
        var cp = comp[e], d = V[ar.a] - V[ar.b];
        if (!cp) { I[e] = 0; U[e] = 0; return; }
        I[e] = (d - source(cp)) * conductance(cp);
        U[e] = Math.abs(d);
        if (Math.abs(I[e]) > SEUIL) passe = true;
        if (cp.t === 'gen' && Math.abs(I[e]) > I_COURT) court = true;
      });
    }
    function etatDe(cp, e) {
      if (cp.casse) return 'grille';
      if (cp.t === 'del') {
        var i = Math.abs(I[e]), sens = cp.pol * (V[ARETES[e].a] - V[ARETES[e].b]);
        if (!cp.passant) return sens < -0.2 ? 'bloquee' : 'eteint';
        return i < I_DEL_MIN ? 'eteint' : i < I_DEL_FAIBLE ? 'faible' : i <= I_DEL_MAX ? 'normal' : 'surtension';
      }
      var q = U[e] / cp.U;
      return q < 0.05 ? 'eteint' : q < 0.8 ? 'faible' : q <= 1.25 ? 'normal' : 'surtension';
    }
    // Les DEL d'abord toutes bloquées ; puis, une à la fois, on ouvre celle qui reçoit plus que U_DEL dans le bon sens
    // et on referme celle que le courant traverserait à l'envers, jusqu'à ce que plus rien ne bouge.
    function resoudreAvecDel() {
      var dels = [];
      comp.forEach(function (cp, e) { if (cp && cp.t === 'del') { cp.passant = false; dels.push(e); } });
      resoudre();
      for (var tour = 0; tour < 60 && dels.length; tour++) {
        var change = false;
        for (var k = 0; k < dels.length && !change; k++) {
          var e = dels[k], cp = comp[e];
          if (cp.casse) continue;
          var sens = cp.pol * (V[ARETES[e].a] - V[ARETES[e].b]);
          if (!cp.passant && sens > U_DEL + 1e-6) { cp.passant = true; change = true; }
          else if (cp.passant && cp.pol * I[e] < -1e-9) { cp.passant = false; change = true; }
        }
        if (!change) break;
        resoudre();
      }
    }
    function recalcule() {
      resoudreAvecDel();
      comp.forEach(function (cp, e) {
        etat[e] = '';
        if (cp && cp.t === 'gen') etat[e] = Math.abs(I[e]) > I_COURT ? 'court' : '';
        if (!recepteur(cp)) return;
        etat[e] = etatDe(cp, e);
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
      if (cp.t === 'del') {
        switch (etat[e]) {
          case 'grille': return 'La DEL est grillée : elle a reçu trop de courant. Il fallait la protéger par une résistance.';
          case 'surtension': return 'La DEL reçoit beaucoup trop de courant : sans résistance assez grande pour la protéger, elle va griller !';
          case 'normal': return 'La DEL brille normalement : elle est dans le sens passant et le courant est bien limité.';
          case 'faible': return 'La DEL brille faiblement : le courant est trop faible.';
          case 'bloquee': return 'La DEL est branchée à l\'envers (sens bloquant) : elle ne laisse pas passer le courant.';
          default: return 'La DEL ne s\'allume pas.';
        }
      }
      var L = cp.t === 'lampe', q = U[e] / cp.U, sous = ' (' + volts(U[e]) + ' pour ' + volts(cp.U) + ')';
      switch (etat[e]) {
        case 'grille': return nomDe(cp) + (L ? ' est grillée' : ' est grillé') + ' : le courant ne peut plus ' + (L ? 'la' : 'le') + ' traverser.';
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
        var n = { normal: 0, faible: 0, grille: 0, surtension: 0, bloquee: 0 };
        actifs.forEach(function (e) { n[etat[e]]++; });
        if (n.normal === actifs.length) return 'Les ' + n.normal + ' récepteurs fonctionnent normalement.';
        if (n.faible === actifs.length) return 'Les ' + n.faible + ' récepteurs fonctionnent faiblement : chacun reçoit trop peu de tension.';
        var m = [];
        if (n.normal) m.push(n.normal + ' en fonctionnement normal');
        if (n.faible) m.push(n.faible + ' trop peu alimenté' + (n.faible > 1 ? 's' : ''));
        if (n.surtension) m.push(n.surtension + ' en surtension');
        if (n.bloquee) m.push(n.bloquee + ' DEL à l\'envers');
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
    var T_X = 8, T_ECART = 4.8, T_L = (624 - (OUTILS.length - 1) * T_ECART) / OUTILS.length, T_PAS = T_L + T_ECART, T_BAS = 408, T_HAUT = 474;
    var Lbanque = calques();
    var TUILES = OUTILS.map(function (o, i) {
      var x = T_X + i * T_PAS, fond = cadre(x, T_BAS, x + T_L, T_HAUT, {});
      fond.mvRole = 'tuile';
      var ym = o.cle === 'del' ? 446 : 451, xc = x + T_L / 2, demi = Math.min(30, T_L / 2 - 7);
      if (o.cle === 'gomme') texte(xc, ym, '✕', '#dc2626', 22);
      else trace(Lbanque, { t: o.cle, pol: 1, ferme: false }, xc - demi, ym, xc + demi, ym);
      if (o.cle === 'moteur') texte(xc, ym, 'M', ENCRE, 12, { cssStyle: 'font-weight:800;pointer-events:none' });
      if (o.cle === 'gen') { texte(xc - 14, ym + 13, '+', ENCRE, 12); texte(xc + 14, ym + 13, '−', ENCRE, 12); }
      texte(xc, 419, o.nom, '#334155', OUTILS.length > 6 ? 10.5 : 11.5);
      return { outil: o.cle, x: xc, y: 441, fond: fond };
    });
    courbes(board, function () { return Lbanque; }, 6);

    // --- Le choix de la tension, ou l'aide de l'outil ------------------------
    var P_BAS = 372, P_HAUT = 396, P_L = 62;
    var labTension = texte(196, 384, function () { return outil === 'res' ? 'Valeur de la résistance :' : 'Tension ' + (outil === 'gen' ? 'du générateur' : outil === 'lampe' ? 'de la lampe' : 'du moteur') + ' :'; }, '#475569', 12, { anchorX: 'right', cssStyle: 'font-weight:400;white-space:nowrap;pointer-events:none' });
    var PUCES = TENSIONS.map(function (u, i) {
      var x = 206 + i * 72, fond = cadre(x, P_BAS, x + P_L, P_HAUT, {});
      fond.mvRole = 'puce';
      var lab = texte(x + P_L / 2, 384, function () { return outil === 'res' ? RESISTANCES[i] + ' Ω' : volts(u); }, ENCRE, 12);
      return { U: u, i: i, x: x + P_L / 2, y: 384, fond: fond, lab: lab };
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
        var choisie = avecTension && tension[outil] === valeurs(outil)[p.i];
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
        else if (cp.t === 'res') t = cp.R + ' Ω';
        else if (recepteur(cp)) { t = cp.casse ? (cp.t === 'moteur' ? 'grillé' : 'grillée') : cp.t === 'del' ? '' : volts(cp.U); if (cp.casse) col = '#dc2626'; }
        etiq[e].t = t; show(E.lab, !!t); attr(E.lab, 'color', col);
        // le signe + du générateur, le M du moteur
        var g = glyphe[e];
        if (cp.t === 'gen') { g.t = '+'; g.x = ar.mx + (ar.h ? -14 * cp.pol : 13); g.y = ar.my + (ar.h ? 13 : 14 * cp.pol); }
        else if (cp.t === 'moteur') { g.t = 'M'; g.x = ar.mx; g.y = ar.my; }
        else g.t = '';
        show(E.gl, !!g.t); attr(E.gl, 'color', cp.casse ? '#94a3b8' : ENCRE);
        // la lueur de la lampe
        var lum = cp.t === 'lampe' || cp.t === 'del', q = !lum || cp.casse ? 0 : cp.t === 'del' ? Math.abs(I[e]) / I_DEL_NOMINALE : U[e] / cp.U;
        var brille = lum && (etat[e] === 'faible' || etat[e] === 'normal' || etat[e] === 'surtension');
        show(lueur, brille);
        if (brille) {
          var fort = etat[e] === 'surtension';
          attr(lueur, 'size', fort ? 38 : (cp.t === 'del' ? 9 : 13) + 13 * Math.min(q, 1.25));
          attr(lueur, 'fillOpacity', fort ? 0.95 : Math.min(0.85, 0.12 + 0.6 * q));
          attr(lueur, 'fillColor', cp.t === 'del' ? (fort ? '#fecaca' : '#ef4444') : fort ? '#fef9c3' : '#fde047');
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
      else if (outil === 'res') comp[e] = { t: 'res', R: tension.res };
      else if (outil === 'del') comp[e] = { t: 'del', pol: cp && cp.t === 'del' ? -cp.pol : 1, casse: false, eclair: null, passant: false };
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
        if (outilDef(outil).tension) PUCES.forEach(function (p) { if (Math.abs(x - p.x) <= P_L / 2 + 4) { tension[outil] = valeurs(outil)[p.i]; refresh(); } });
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

    /* ==================================================================== */
    /* Série ou dérivation ?                                                 */
    /* ==================================================================== */
    // Les points reliés par des fils ne font qu'un. Un point où arrivent au moins trois composants est un nœud ;
    // entre deux nœuds, une branche. Sans nœud, les composants d'une boucle sont en série.
    function analyse() {
      var racine = [], n, e;
      for (n = 0; n < NN; n++) racine[n] = n;
      function R(x) { while (racine[x] !== x) x = racine[x]; return x; }
      ARETES.forEach(function (ar, k) { if (comp[k] && comp[k].t === 'fil') racine[R(ar.a)] = R(ar.b); });
      var K = [], deg = {};                                 // les composants (hors fils), entre deux points
      ARETES.forEach(function (ar, k) {
        if (!comp[k] || comp[k].t === 'fil') return;
        var a = R(ar.a), bb = R(ar.b);
        if (a !== bb) K.push({ e: k, a: a, b: bb, la: true });
      });
      function compte() { deg = {}; K.forEach(function (k) { if (k.la) { deg[k.a] = (deg[k.a] || 0) + 1; deg[k.b] = (deg[k.b] || 0) + 1; } }); }
      compte();
      for (var change = true; change;) {                    // on écarte les bouts qui ne mènent nulle part
        change = false;
        K.forEach(function (k) { if (k.la && (deg[k.a] === 1 || deg[k.b] === 1)) { k.la = false; change = true; } });
        if (change) compte();
      }
      var noeuds = Object.keys(deg).map(Number).filter(function (p) { return deg[p] >= 3; });
      function suivre(depart, k0) {
        var chaine = [], p = depart, k = k0;
        for (;;) {
          k.vu = true; chaine.push(k.e);
          p = k.a === p ? k.b : k.a;
          if (deg[p] >= 3 || p === depart) break;
          var suite = K.filter(function (x) { return x.la && !x.vu && (x.a === p || x.b === p); })[0];
          if (!suite) break;
          k = suite;
        }
        return chaine;
      }
      var branches = [], boucles = [];
      noeuds.forEach(function (p) { K.forEach(function (k) { if (k.la && !k.vu && (k.a === p || k.b === p)) branches.push(suivre(p, k)); }); });
      K.forEach(function (k) { if (k.la && !k.vu) boucles.push(suivre(k.a, k)); });
      // sur la grille : les points de jonction (au moins trois traits utiles) des nœuds, pour y dessiner un gros point
      var utile = comp.map(function (cp) { return !!cp; }), d = [];
      function compteGrille() { for (n = 0; n < NN; n++) d[n] = 0; ARETES.forEach(function (ar, k) { if (utile[k]) { d[ar.a]++; d[ar.b]++; } }); }
      compteGrille();
      for (change = true; change;) {
        change = false;
        ARETES.forEach(function (ar, k) { if (utile[k] && (d[ar.a] === 1 || d[ar.b] === 1)) { utile[k] = false; change = true; } });
        if (change) compteGrille();
      }
      var points = [];
      for (n = 0; n < NN; n++) if (d[n] >= 3 && noeuds.indexOf(R(n)) >= 0) points.push({ n: n, noeud: noeuds.indexOf(R(n)) });
      return { type: noeuds.length ? 'derivation' : boucles.length ? 'serie' : 'aucune', noeuds: noeuds.length, branches: branches, boucles: boucles, points: points };
    }
    // les gros points des nœuds, et leur lettre dans la leçon sur la dérivation
    var LETTRES = 'ABCDEFGH', lettre = [];
    var NOEUDS = [];
    for (var nd = 0; nd < NN; nd++) {
      (function (n) {
        lettre.push('');
        var p = point(nx(n), ny(n), { size: 4.5, fillColor: ENCRE, strokeColor: ENCRE, layer: 6, visible: false });
        p.mvRole = 'noeud';
        var t = texte(nx(n) + 11, ny(n) + 12, function () { return lettre[n]; }, '#7c3aed', 12, { cssStyle: 'font-weight:800;white-space:nowrap;pointer-events:none' });
        t.mvRole = 'lettre-noeud';
        NOEUDS.push(p);
      })(nd);
    }
    function nomComposant(cp) {
      return cp.t === 'gen' ? 'générateur ' + volts(cp.U) : cp.t === 'int' ? 'interrupteur ' + (cp.ferme ? 'fermé' : 'ouvert')
           : cp.t === 'res' ? 'résistance ' + cp.R + ' Ω' : cp.t === 'del' ? 'DEL' + (cp.casse ? ' (grillée)' : '')
           : (cp.t === 'lampe' ? 'lampe ' : 'moteur ') + volts(cp.U) + (cp.casse ? (cp.t === 'lampe' ? ' (grillée)' : ' (grillé)') : '');
    }
    function contenu(chaine) { return chaine.map(function (e) { return nomComposant(comp[e]); }).join(', '); }
    function aGenerateur(chaine) { return chaine.some(function (e) { return comp[e].t === 'gen'; }); }
    function lignesStructure(A) {
      var l = [];
      if (A.type === 'aucune') { l.push('Pas encore de boucle complète : relie les composants jusqu\'à revenir au générateur.'); return l; }
      if (A.type === 'serie') {
        var ch = A.boucles[0], recs = ch.filter(function (e) { return recepteur(comp[e]) || comp[e].t === 'res'; });
        l.push('Une seule boucle, ' + b('aucun nœud') + ' : les composants sont ' + b('en série') + ', les uns à la suite des autres — ' + contenu(ch) + '.');
        if (recs.length > 1 && passe) l.push('La tension du générateur ' + b('se partage') + ' entre les dipôles de la boucle : ' + recs.map(function (e) { return volts(U[e]); }).join(' + ') + '.');
        l.push('En série, si un seul récepteur est enlevé ou grillé, la boucle est ouverte : ' + b('tout s\'arrête') + '.');
        return l;
      }
      var noms = LETTRES.slice(0, A.noeuds).split('').join(', ');
      l.push(b(A.noeuds + ' nœud' + (A.noeuds > 1 ? 's' : '')) + ' (' + noms + ') et ' + b(A.branches.length + ' branches') + ' : c\'est un circuit ' + b('avec dérivation') + '.');
      var k = 0;
      A.branches.forEach(function (ch) {
        if (aGenerateur(ch)) l.push(b('Branche principale') + ' (celle du générateur) : ' + contenu(ch) + '.');
        else {
          k++;
          var recs = ch.filter(function (e) { return recepteur(comp[e]) && !comp[e].casse; });
          l.push(b('Branche dérivée ' + k) + ' : ' + contenu(ch) + (recs.length === 1 && Math.abs(I[recs[0]]) > SEUIL ? ' — sous ' + volts(U[recs[0]]) : '') + '.');
        }
      });
      l.push('Chaque branche dérivée forme sa propre boucle avec le générateur : si l\'une est coupée, ' + b('les autres continuent') + '.');
      return l;
    }

    /* ==================================================================== */
    /* Les exemples                                                          */
    /* ==================================================================== */
    function vider() { for (var e = 0; e < NA; e++) { comp[e] = null; angle[e] = 0.5; } }
    // ['lampe', 4.5], ['moteur', 9], ['res', 100], ['del'] ou ['del', -1] (à l'envers)
    function neuf(r, casse) {
      if (r[0] === 'res') return { t: 'res', R: r[1] };
      if (r[0] === 'del') return { t: 'del', pol: r[1] || 1, casse: !!casse, eclair: null, passant: false };
      return { t: r[0], U: r[1], casse: !!casse, eclair: null };
    }
    // une boucle rectangulaire : générateur(s) en haut, interrupteur à droite, récepteur(s) en bas
    function monteSerie(d) {
      vider();
      var c2, r2;
      for (c2 = 1; c2 <= 4; c2++) { comp[areteH(0, c2)] = { t: 'fil' }; comp[areteH(2, c2)] = { t: 'fil' }; }
      for (r2 = 0; r2 <= 1; r2++) { comp[areteV(r2, 1)] = { t: 'fil' }; comp[areteV(r2, 5)] = { t: 'fil' }; }
      d.gens.forEach(function (u, i) { comp[areteH(0, 2 + i)] = { t: 'gen', U: u, pol: 1 }; });
      comp[areteV(1, 5)] = { t: 'int', ferme: !!d.ferme };
      var places = [[3], [2, 4], [2, 3, 4]][d.recs.length - 1];
      d.recs.forEach(function (r, i) { comp[areteH(2, places[i])] = neuf(r, (d.casse || []).indexOf(i) >= 0); });
      recalcule();
    }
    // une échelle : le générateur à gauche (branche principale), un récepteur par barreau (branches dérivées)
    function monteDerivation(d) {
      vider();
      var cols = d.branches.length === 2 ? [3, 5] : [2, 4, 6], fin = cols[cols.length - 1];
      for (var c2 = 1; c2 < fin; c2++) { comp[areteH(0, c2)] = { t: 'fil' }; comp[areteH(2, c2)] = { t: 'fil' }; }
      comp[areteV(0, 1)] = { t: 'gen', U: d.gen, pol: 1 };
      comp[areteV(1, 1)] = d.principal == null ? { t: 'fil' } : { t: 'int', ferme: !!d.principal };
      d.branches.forEach(function (br, i) {
        comp[areteV(0, cols[i])] = br.avec ? neuf(br.avec) : br.int == null ? { t: 'fil' } : { t: 'int', ferme: !!br.int };
        comp[areteV(1, cols[i])] = neuf(br.rec, br.casse);
      });
      recalcule();
    }
    var EXEMPLES = (opts.exemples || []).map(function (ex) {
      return { nom: ex.nom, fait: function () { if (ex.serie) monteSerie(ex.serie); else monteDerivation(ex.derivation); } };
    });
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

    /* ==================================================================== */
    /* Le panneau                                                            */
    /* ==================================================================== */
    var panel = document.createElement('div');
    panel.className = 'props-panel circuit-panel';
    function ecrirePanneau() {
      // les nœuds d'abord : leurs points et leurs lettres font partie de la figure
      var A = analyse();
      NOEUDS.forEach(function (p, n) { show(p, false); lettre[n] = ''; });
      A.points.forEach(function (pt) { show(NOEUDS[pt.n], true); if (opts.structure === 'derivation') lettre[pt.n] = LETTRES.charAt(pt.noeud); });
      var v = inventaire(), lignes = [];
      if (!v.total) lignes.push('La grille est vide. Il te faut au moins un ' + b('générateur') + ', un ' + b('récepteur') + ' et des ' + b('fils') + ' pour fermer la boucle.');
      else {
        if (court) lignes.push('<span style="color:#dc2626">' + b('Court-circuit !') + '</span> Un chemin fait uniquement de fils relie les deux bornes du générateur : le courant est énorme, la pile chauffe. Mets un récepteur sur ce chemin.');
        if (!v.gen) lignes.push('Il n\'y a pas de ' + b('générateur') + ' : rien ne peut fonctionner.');
        else if (!passe) lignes.push(b('Circuit ouvert') + ' : le courant ne circule pas. ' + (v.ouverts ? 'Clique sur l\'interrupteur pour le fermer.' : 'Il faut une boucle fermée qui part d\'une borne du générateur et revient à l\'autre.'));
        else if (!court) lignes.push(b('Circuit fermé') + ' : les électrons circulent, de la borne − du générateur vers sa borne +.');
        v.rec.forEach(function (e) { lignes.push(phrase(comp[e], e)); });
        if (comp.some(function (cp, e) { return cp && cp.t === 'res' && Math.abs(I[e]) > SEUIL / 10; })) lignes.push('La ' + b('résistance') + ' limite le courant : plus sa valeur (en ohms, Ω) est grande, plus le courant est faible.');
        if (v.rec.some(function (e) { return comp[e].casse; })) lignes.push('Un récepteur grillé ne laisse plus passer le courant. Clique sur ' + b('Réparer') + ' pour le remplacer.');
      }
      function liste(l) { return '<ul class="props-list">' + l.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
      var h = '';
      if (opts.structure && v.total) h += '<div class="props-label circuit-structure">Série ou dérivation ?</div>' + liste(lignesStructure(A));
      h += '<div class="props-label">Ce qui se passe dans ton circuit</div>' + liste(lignes);
      if (opts.symboles) h += '<div class="props-label">Les symboles</div>' +
        '<p style="margin:.2rem 0 0">' + b('Générateur') + ' : deux barres, la grande est la borne +. ' + b('Lampe') + ' : un cercle et une croix. ' +
        b('Moteur') + ' : un cercle et un M (l\'hélice bleue montre s\'il tourne). ' + b('Interrupteur') + ' : un levier, levé quand il est ouvert. ' + b('Fil') + ' : un trait droit.</p>';
      panel.innerHTML = h;
    }

    // pour les contrôles : jouer un clic sans souris, lire l'état
    board.mvCircuit = {
      clic: clic, glisser: glisser, tic: tic, tuiles: TUILES, puces: PUCES, aretes: ARETES, areteH: areteH, areteV: areteV, analyse: analyse,
      etat: function () { return { comp: comp, I: I, U: U, etat: etat, court: court, passe: passe, outil: outil, tension: tension }; }
    };

    mv.extras.appendChild(rangee);
    mv.addControls([
      { type: 'button', id: 'effacer', label: 'Tout effacer', onClick: effacer },
      { type: 'button', id: 'reparer', label: 'Réparer', onClick: reparer }
    ]);
    mv.extras.appendChild(panel);
    if (EXEMPLES.length) EXEMPLES[opts.premier || 0].fait(); else recalcule();
  }

  global.MathsCircuit = { calques: calques, trace: trace, courbes: courbes, atelier: atelier, ENCRE: ENCRE };
})(this);
