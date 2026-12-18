/*
 * Exercices « Le rayon de lumière et les ombres » (5ème, physique-chimie).
 *
 * Sept familles :
 *   - zone : sur un schéma (source, balle opaque, écran), quelle lettre
 *     désigne l'ombre propre, le cône d'ombre, l'ombre portée, la partie
 *     éclairée de l'écran ?
 *   - voit : un œil est dessiné quelque part — voit-il la source ? (avec le
 *     cône d'ombre dessiné aux paliers 1 et 2, sans lui ensuite) ;
 *   - tracé : trois rayons numérotés, un seul est bien tracé (les autres
 *     traversent la balle, sont courbes, ou ont leur flèche à l'envers) ;
 *   - taille : on déplace la lampe, l'écran, on change la balle… que devient
 *     l'ombre portée ?
 *   - vrai ou faux, questions de cours, et le mot juste à écrire.
 *
 * Sur les schémas : <circle class="source">, <circle class="balle">,
 * <line class="ecran">, les rayons en <line class="rayon"> ou
 * <path class="rayon"> (courbe), leur flèche en <polygon class="pointe"> dont
 * le premier sommet est la pointe. Le contrôle relit ces formes et refait la
 * géométrie à côté.
 */
(function () {
  'use strict';
  var XE = 282, YB = 12, YT = 168, ENCRE = '#1e293b', ROUILLE = '#c2410c';
  function f1(v) { return +v.toFixed(1); }

  /* ---------------------------------------------------------------------- */
  /* La scène : une source ponctuelle, une balle, un écran                    */
  /* ---------------------------------------------------------------------- */
  function scene(rnd) {
    for (var essai = 0; essai < 60; essai++) {
      var S = [30, rnd.entier(60, 120)], C = [rnd.entier(115, 150), rnd.entier(70, 110)], R = rnd.entier(16, 24);
      var sc = calcule(S, C, R);
      if (sc.y1 > YB + 18 && sc.y2 < YT - 18) return sc;
    }
    return calcule([30, 90], [130, 90], 20);
  }
  function calcule(S, C, R) {
    var wx = C[0] - S[0], wy = C[1] - S[1], d = Math.sqrt(wx * wx + wy * wy), phi = Math.atan2(wy, wx), al = Math.asin(R / d), lt = Math.sqrt(d * d - R * R);
    var lim = [-1, 1].map(function (sg) { var a = phi + sg * al; return { T: [S[0] + lt * Math.cos(a), S[1] + lt * Math.sin(a)], y: S[1] + Math.tan(a) * (XE - S[0]) }; });
    return { S: S, C: C, R: R, phi: phi, al: al, axe: [wx / d, wy / d], lim: lim, y1: Math.min(lim[0].y, lim[1].y), y2: Math.max(lim[0].y, lim[1].y) };
  }
  // la distance du point p au segment [a ; b]
  function dSeg(p, a, b) {
    var vx = b[0] - a[0], vy = b[1] - a[1], l2 = vx * vx + vy * vy, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / l2));
    return Math.sqrt(Math.pow(p[0] - a[0] - t * vx, 2) + Math.pow(p[1] - a[1] - t * vy, 2));
  }
  function pointe(m, u, coul) {
    return '<polygon class="pointe" points="' + f1(m[0]) + ',' + f1(m[1]) + ' ' + f1(m[0] - 12 * u[0] - 4.5 * u[1]) + ',' + f1(m[1] - 12 * u[1] + 4.5 * u[0]) + ' ' +
           f1(m[0] - 12 * u[0] + 4.5 * u[1]) + ',' + f1(m[1] - 12 * u[1] - 4.5 * u[0]) + '" fill="' + coul + '"/>';
  }
  // o : { ecran, cone (cône, rayons limites, ombre portée), propre } ; dessus : ce qui se dessine par-dessus la balle
  function figure(sc, o, dessous, dessus) {
    var s = ['<svg class="exo-figure ombres" viewBox="0 0 320 180" width="320" height="180" xmlns="http://www.w3.org/2000/svg">'], a = sc.lim[0], b = sc.lim[1];
    if (o.cone) s.push('<polygon class="cone" points="' + f1(a.T[0]) + ',' + f1(a.T[1]) + ' ' + XE + ',' + f1(a.y) + ' ' + XE + ',' + f1(b.y) + ' ' + f1(b.T[0]) + ',' + f1(b.T[1]) + '" fill="#cbd5e1"/>');
    if (o.cone) sc.lim.forEach(function (l) { s.push('<line class="limite" x1="' + sc.S[0] + '" y1="' + sc.S[1] + '" x2="' + XE + '" y2="' + f1(l.y) + '" stroke="' + ROUILLE + '" stroke-width="1.4"/>'); });
    s.push(dessous || '');
    if (o.ecran) s.push('<line class="ecran" x1="' + XE + '" y1="' + YB + '" x2="' + XE + '" y2="' + YT + '" stroke="#64748b" stroke-width="3"/>');
    if (o.ecran && o.cone) s.push('<line class="ombre-portee" x1="' + XE + '" y1="' + f1(sc.y1) + '" x2="' + XE + '" y2="' + f1(sc.y2) + '" stroke="' + ENCRE + '" stroke-width="5"/>');
    s.push('<circle class="balle" cx="' + sc.C[0] + '" cy="' + sc.C[1] + '" r="' + sc.R + '" fill="#fed7aa" stroke="' + ENCRE + '" stroke-width="1.6"/>');
    if (o.propre) {
      var p = [];
      for (var i = 0; i <= 24; i++) { var an = sc.phi - Math.PI / 2 - sc.al + (Math.PI + 2 * sc.al) * i / 24; p.push(f1(sc.C[0] + sc.R * Math.cos(an)) + ',' + f1(sc.C[1] + sc.R * Math.sin(an))); }
      s.push('<polygon class="ombre-propre" points="' + p.join(' ') + '" fill="#475569"/>');
    }
    s.push(dessus || '');
    s.push('<circle class="source" cx="' + sc.S[0] + '" cy="' + sc.S[1] + '" r="6" fill="#fde047" stroke="#d97706" stroke-width="1.6"/>');
    s.push('<text x="' + sc.S[0] + '" y="' + (sc.S[1] + 20) + '" font-size="10.5" text-anchor="middle" fill="#475569">lampe</text>');
    if (o.ecran) s.push('<text x="' + (XE + 6) + '" y="' + (YT + 9) + '" font-size="10.5" text-anchor="start" fill="#475569">écran</text>');
    s.push('</svg>');
    return s.join('');
  }

  /* ---------------------------------------------------------------------- */
  /* Les zones d'ombre                                                       */
  /* ---------------------------------------------------------------------- */
  var ZONES = {
    propre: { nom: 'l\'ombre propre de la balle', why: 'L\'ombre propre est sur l\'objet lui-même : c\'est la face de la balle que la lampe n\'éclaire pas.' },
    cone: { nom: 'le cône d\'ombre', why: 'Le cône d\'ombre est la zone de l\'espace située derrière la balle, entre les rayons limites : aucun rayon n\'y arrive.' },
    portee: { nom: 'l\'ombre portée', why: 'L\'ombre portée est sur l\'écran : c\'est la tache sombre, là où l\'écran coupe le cône d\'ombre.' },
    eclairee: { nom: 'une partie éclairée de l\'écran', why: 'En dehors de l\'ombre portée, l\'écran reçoit la lumière de la lampe.' }
  };
  function zone(rnd, palier) {
    var sc = scene(rnd), cles = palier >= 2 ? ['propre', 'cone', 'portee', 'eclairee'] : ['propre', 'cone', 'portee'];
    var lettres = rnd.melange(['A', 'B', 'C', 'D'].slice(0, cles.length)), finBalle = (XE - sc.C[0]) / sc.axe[0];
    var haut = rnd.booleen(0.5);
    var places = {
      propre: [sc.C[0] + sc.axe[0] * sc.R * 0.55, sc.C[1] + sc.axe[1] * sc.R * 0.55, '#fff', 'middle'],
      cone: [sc.C[0] + sc.axe[0] * (sc.R + (finBalle - sc.R) * 0.55), sc.C[1] + sc.axe[1] * (sc.R + (finBalle - sc.R) * 0.55), ENCRE, 'middle'],
      portee: [XE + 9, (sc.y1 + sc.y2) / 2, ENCRE, 'start'],
      eclairee: [XE + 9, haut ? (YB + sc.y1) / 2 : (sc.y2 + YT) / 2, ENCRE, 'start']
    };
    var textes = cles.map(function (k, i) {
      var p = places[k];
      return '<text class="lettre" x="' + f1(p[0]) + '" y="' + f1(p[1] + 4) + '" font-size="12" font-weight="700" text-anchor="' + p[3] + '" fill="' + p[2] + '">' + lettres[i] + '</text>';
    }).join('');
    var quoi = rnd.choix(cles), bonne = lettres[cles.indexOf(quoi)], choix = lettres.slice().sort();
    return { famille: 'zone-' + quoi, enonce: figure(sc, { ecran: true, cone: true, propre: true }, '', textes) + '<p>Une lampe éclaire une balle opaque placée devant un écran. Quelle lettre désigne <b>' + ZONES[quoi].nom + '</b> ?</p>',
             type: 'qcm', choix: choix, correct: choix.indexOf(bonne), etapes: [ZONES[quoi].why, 'C\'est la lettre <b>' + bonne + '</b>.'],
             indices: ['Ombre propre : sur l\'objet. Cône d\'ombre : dans l\'espace, derrière l\'objet. Ombre portée : sur l\'écran.'], duree: 35 };
  }

  /* ---------------------------------------------------------------------- */
  /* L'œil voit-il la lampe ?                                                */
  /* ---------------------------------------------------------------------- */
  function voit(rnd, palier) {
    var sc = scene(rnd), aide = palier <= 2, veutCache = rnd.booleen(0.5), E = null, cache = false;
    for (var essai = 0; essai < 200 && !E; essai++) {
      var p = [rnd.entier(Math.round(sc.C[0] + sc.R + 22), XE - 24), rnd.entier(24, 156)], ds = dSeg(sc.C, sc.S, p);
      if (Math.abs(ds - sc.R) < 7) continue;                       // trop près d'un rayon limite pour trancher à l'œil
      if ((ds < sc.R) !== veutCache) continue;
      E = p; cache = ds < sc.R;
    }
    if (!E) { E = [XE - 40, Math.round(sc.C[1] + sc.axe[1] / sc.axe[0] * (XE - 40 - sc.C[0]))]; cache = true; }
    var oeil = '<ellipse class="oeil" cx="' + E[0] + '" cy="' + E[1] + '" rx="11" ry="6.5" fill="#fff" stroke="' + ENCRE + '" stroke-width="1.5"/><circle cx="' + E[0] + '" cy="' + E[1] + '" r="3.4" fill="' + ENCRE + '"/>' +
               '<text x="' + E[0] + '" y="' + (E[1] + 19) + '" font-size="10.5" text-anchor="middle" fill="#475569">œil</text>';
    return { famille: 'voit-' + (cache ? 'non' : 'oui') + (aide ? '-aide' : ''), enonce: figure(sc, { ecran: aide, cone: aide, propre: aide }, '', oeil) + '<p>Une lampe éclaire une balle opaque. Vrai ou faux : l\'œil voit la lampe.</p>',
             type: 'vraifaux', correct: cache ? 1 : 0,
             etapes: ['La lumière va en ligne droite : on trace (à la règle) la droite qui joint la lampe à l\'œil.',
                      cache ? 'Cette droite est coupée par la balle : l\'œil est dans le <b>cône d\'ombre</b>. Aucun rayon de la lampe ne lui parvient : c\'est <b>faux</b>.'
                            : 'Cette droite ne rencontre pas la balle : un rayon va de la lampe à l\'œil. C\'est <b>vrai</b>.'],
             indices: ['Imagine la droite qui joint la lampe à l\'œil : la balle est-elle sur le chemin ?'], duree: 35 };
  }

  /* ---------------------------------------------------------------------- */
  /* Trois rayons, un seul bien tracé                                        */
  /* ---------------------------------------------------------------------- */
  var DEFAUTS = {
    traverse: 'il traverse la balle, alors qu\'un objet opaque arrête la lumière',
    courbe: 'il est courbe, alors que la lumière se propage en ligne droite',
    inverse: 'sa flèche va vers la lampe, alors que la lumière part de la source'
  };
  function trace(rnd) {
    // les deux rayons droits visent les parties éclairées de l'écran, en passant nettement à côté de la balle
    var sc, yHaut, yBas, essai = 0;
    do {
      sc = essai < 40 ? scene(rnd) : calcule([30, 90], [130, 90], 20);
      yHaut = YB + 0.3 * (sc.y1 - YB); yBas = YT - 0.3 * (YT - sc.y2);
    } while (essai++ < 40 && (dSeg(sc.C, sc.S, [XE, yHaut]) - sc.R < 8 || dSeg(sc.C, sc.S, [XE, yBas]) - sc.R < 8));
    var S = sc.S, hautBon = rnd.booleen(0.5), milieu = rnd.choix(['traverse', 'courbe']), yMil = (sc.y1 + sc.y2) / 2;
    // « traverse » : un bon rayon, un rayon fléché à l'envers de l'autre côté, un rayon à travers la balle.
    // « courbe » : un bon rayon, un rayon à travers la balle, et un rayon courbe qui la contourne par le côté resté libre.
    var h = sc.y2 - sc.y1, bonR = { type: 'bon', y: hautBon ? yHaut : yBas };
    var rayons = rnd.melange(milieu === 'traverse'
      ? [bonR, { type: 'inverse', y: hautBon ? yBas : yHaut }, { type: 'traverse', y: yMil }]
      : [bonR, { type: 'traverse', y: sc.y1 + (hautBon ? 0.3 : 0.7) * h }, { type: 'courbe', y: sc.y1 + (hautBon ? 0.7 : 0.3) * h }]);
    var dessus = rayons.map(function (r, i) {
      var b = [XE, r.y], dx = b[0] - S[0], dy = b[1] - S[1], l = Math.sqrt(dx * dx + dy * dy), u = [dx / l, dy / l], out;
      if (r.type === 'courbe') {
        var cote = hautBon ? 1 : -1, ctrl = [sc.C[0], sc.C[1] + cote * (sc.R + 48)], m = [0.25 * S[0] + 0.5 * ctrl[0] + 0.25 * b[0], 0.25 * S[1] + 0.5 * ctrl[1] + 0.25 * b[1]];
        out = '<path class="rayon" d="M ' + S[0] + ' ' + S[1] + ' Q ' + f1(ctrl[0]) + ' ' + f1(ctrl[1]) + ' ' + b[0] + ' ' + f1(b[1]) + '" fill="none" stroke="' + ROUILLE + '" stroke-width="1.8"/>' + pointe([m[0] + 6 * u[0], m[1] + 6 * u[1]], u, ROUILLE);
      } else {
        var pos = r.type === 'traverse' ? 0.3 : 0.5, mm = [S[0] + dx * pos, S[1] + dy * pos], v = r.type === 'inverse' ? [-u[0], -u[1]] : u;
        out = '<line class="rayon" x1="' + S[0] + '" y1="' + S[1] + '" x2="' + b[0] + '" y2="' + f1(b[1]) + '" stroke="' + ROUILLE + '" stroke-width="1.8"/>' + pointe([mm[0] + 6 * v[0], mm[1] + 6 * v[1]], v, ROUILLE);
      }
      return out + '<text class="numero" x="' + (XE + 9) + '" y="' + f1(r.y + 4) + '" font-size="12" font-weight="700" text-anchor="start" fill="' + ENCRE + '">' + (i + 1) + '</text>';
    }).join('');
    var bon = rayons.map(function (r) { return r.type; }).indexOf('bon'), choix = ['le rayon 1', 'le rayon 2', 'le rayon 3'];
    var faux = rayons.map(function (r, i) { return r.type === 'bon' ? '' : 'Le rayon ' + (i + 1) + ' est faux : ' + DEFAUTS[r.type] + '.'; }).filter(Boolean).join(' ');
    return { famille: 'trace-' + milieu, enonce: figure(sc, { ecran: true }, '', dessus) + '<p>Un élève a tracé trois rayons partant de la lampe. Un seul est <b>correct</b> : lequel ?</p>',
             type: 'qcm', choix: choix, correct: bon,
             etapes: [faux, '<b>' + cap(choix[bon]) + '</b> est correct : une droite, fléchée de la lampe vers l\'écran, qui ne rencontre pas la balle.'],
             indices: ['Un rayon est une droite. Il part de la source. Il ne traverse pas un objet opaque.'], duree: 40 };
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------------------------------------------------------------------- */
  /* La taille de l'ombre portée                                             */
  /* ---------------------------------------------------------------------- */
  var ACTIONS = [
    { q: 'On <b>approche la lampe</b> de la balle, sans toucher au reste.', r: 'elle grandit', why: 'Plus la lampe est près, plus les rayons limites s\'écartent en frôlant la balle : le cône d\'ombre s\'élargit.' },
    { q: 'On <b>éloigne la lampe</b> de la balle, sans toucher au reste.', r: 'elle rapetisse', why: 'Plus la lampe est loin, moins les rayons limites s\'écartent : le cône d\'ombre est plus étroit.' },
    { q: 'On <b>éloigne l\'écran</b> de la balle, sans toucher au reste.', r: 'elle grandit', why: 'Le cône d\'ombre s\'élargit en s\'éloignant de la balle : plus loin, l\'écran en coupe une partie plus large.' },
    { q: 'On <b>approche l\'écran</b> de la balle, sans toucher au reste.', r: 'elle rapetisse', why: 'Le cône d\'ombre est plus étroit près de la balle : l\'écran en coupe une partie plus petite.' },
    { q: 'On remplace la balle par une <b>balle plus grosse</b>, au même endroit.', r: 'elle grandit', why: 'Une balle plus grosse arrête davantage de rayons : le cône d\'ombre est plus large.' },
    { q: 'On remplace la balle par une <b>balle plus petite</b>, au même endroit.', r: 'elle rapetisse', why: 'Une balle plus petite arrête moins de rayons : le cône d\'ombre est plus étroit.' },
    { q: 'On <b>éteint la lampe</b>.', r: 'elle disparaît', why: 'Une ombre est une zone que la lumière de la source n\'atteint pas : sans lumière, il n\'y a plus d\'ombre.', dur: true },
    { q: 'On <b>fait tourner la balle</b> sur elle-même, sans la déplacer.', r: 'elle ne change pas', why: 'La balle est ronde : en tournant sur elle-même, elle arrête exactement les mêmes rayons.', dur: true }
  ];
  var REPONSES = ['elle grandit', 'elle rapetisse', 'elle ne change pas', 'elle disparaît'];
  function taille(rnd, palier) {
    var a = rnd.choix(ACTIONS.filter(function (x) { return palier >= 3 || !x.dur; }));
    return { famille: 'taille', enonce: '<p>Une lampe éclaire une balle opaque : son ombre portée se forme sur un écran. ' + a.q + ' Que devient l\'ombre portée ?</p>', type: 'qcm', choix: REPONSES, correct: REPONSES.indexOf(a.r),
             etapes: [a.why, 'L\'ombre portée : <b>' + a.r + '</b>.'], indices: ['Imagine les deux rayons limites, qui frôlent la balle : s\'écartent-ils plus, ou moins ?'], duree: 35 };
  }

  /* ---------------------------------------------------------------------- */
  /* Le cours                                                                */
  /* ---------------------------------------------------------------------- */
  var VF = [
    { q: 'Dans l\'air, la lumière se propage en ligne droite.', vrai: true, why: 'Dans un milieu transparent et homogène comme l\'air, la lumière se propage en ligne droite.' },
    { q: 'La lumière peut contourner un objet opaque pour éclairer ce qui est derrière lui.', vrai: false, why: 'La lumière va en ligne droite : elle ne contourne pas l\'objet. C\'est pour cela qu\'il y a une ombre derrière.' },
    { q: 'Sur un schéma, la flèche d\'un rayon indique le sens de propagation de la lumière.', vrai: true, why: 'La flèche va de la source vers l\'objet éclairé : c\'est le sens où va la lumière.' },
    { q: 'L\'ombre propre est la partie de l\'objet qui n\'est pas éclairée.', vrai: true, why: 'L\'ombre propre est sur l\'objet lui-même : c\'est sa face qui ne reçoit pas de lumière.' },
    { q: 'L\'ombre portée se trouve sur l\'objet opaque lui-même.', vrai: false, why: 'Sur l\'objet, c\'est l\'ombre propre. L\'ombre portée, elle, se forme sur l\'écran placé derrière.' },
    { q: 'Le cône d\'ombre est la zone située derrière l\'objet opaque, où la lumière de la source n\'arrive pas.', vrai: true, why: 'C\'est la définition du cône d\'ombre ; il est délimité par les rayons limites.' },
    { q: 'Un œil placé dans le cône d\'ombre voit la source.', vrai: false, why: 'Dans le cône d\'ombre, la droite qui joint l\'œil à la source est coupée par l\'objet : aucun rayon n\'arrive à l\'œil.' },
    { q: 'Un objet opaque laisse passer la lumière.', vrai: false, why: 'Un objet opaque arrête la lumière. C\'est un objet transparent qui la laisse passer.' },
    { q: 'Sans source de lumière, il n\'y a pas d\'ombre.', vrai: true, why: 'Une ombre est une zone que la lumière d\'une source n\'atteint pas : il faut donc une source.' },
    { q: 'Avec une petite lampe, quand on éloigne l\'écran de l\'objet, l\'ombre portée grandit.', vrai: true, why: 'Le cône d\'ombre s\'élargit en s\'éloignant de l\'objet : l\'écran en coupe une partie plus large.' },
    { q: 'Un rayon de lumière se dessine par une ligne courbe.', vrai: false, why: 'Un rayon se dessine par une droite (tracée à la règle), avec une flèche.' },
    { q: 'Les rayons limites sont ceux qui frôlent l\'objet opaque.', vrai: true, why: 'Les rayons limites passent juste au bord de l\'objet : ils séparent la zone éclairée du cône d\'ombre.' }
  ];
  function vraiFaux(rnd) {
    var v = rnd.choix(VF);
    return { famille: 'vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [v.why, 'Donc c\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'], indices: ['La lumière va en ligne droite et ne traverse pas un objet opaque.'], duree: 30 };
  }

  var SAVOIR = [
    { q: 'Pourquoi une ombre se forme-t-elle derrière un objet opaque éclairé ?', rep: 'parce que la lumière va en ligne droite et ne peut pas le contourner',
      autres: ['parce que l\'objet produit de l\'ombre', 'parce que la lumière ralentit près de l\'objet', 'parce que l\'écran est trop loin'],
      why: 'L\'objet arrête les rayons qui le rencontrent ; comme la lumière va en ligne droite, rien n\'arrive derrière lui.' },
    { q: 'Comment appelle-t-on la tache sombre qui apparaît sur un écran placé derrière un objet éclairé ?', rep: 'l\'ombre portée', autres: ['l\'ombre propre', 'le cône d\'ombre', 'le rayon limite'],
      why: 'Sur l\'écran, c\'est l\'ombre portée : la partie de l\'écran située dans le cône d\'ombre.' },
    { q: 'Comment appelle-t-on la partie non éclairée d\'un objet opaque ?', rep: 'l\'ombre propre', autres: ['l\'ombre portée', 'le cône d\'ombre', 'le rayon limite'],
      why: 'Sur l\'objet lui-même, c\'est l\'ombre propre.' },
    { q: 'Comment appelle-t-on la zone de l\'espace, derrière l\'objet, que la lumière n\'atteint pas ?', rep: 'le cône d\'ombre', autres: ['l\'ombre portée', 'l\'ombre propre', 'le rayon limite'],
      why: 'Dans l\'espace, derrière l\'objet et entre les rayons limites, c\'est le cône d\'ombre.' },
    { q: 'Tu es dans le cône d\'ombre d\'un arbre éclairé par le Soleil. Que vois-tu en regardant vers le Soleil ?', rep: 'l\'arbre, qui cache le Soleil',
      autres: ['le Soleil, à travers l\'arbre', 'le Soleil, car sa lumière contourne l\'arbre', 'rien du tout, pas même l\'arbre'],
      why: 'Dans le cône d\'ombre, la droite qui te joint au Soleil est coupée par l\'arbre : tu vois l\'arbre, pas le Soleil.' },
    { q: 'Dans quel sens trace-t-on la flèche d\'un rayon de lumière ?', rep: 'de la source vers l\'objet éclairé', autres: ['de l\'objet éclairé vers la source', 'dans les deux sens', 'toujours vers le haut'],
      why: 'La flèche indique le sens de propagation : la lumière part de la source.' }
  ];
  function savoir(rnd) {
    var s = rnd.choix(SAVOIR), choix = rnd.melange([s.rep].concat(s.autres));
    return { famille: 'savoir', enonce: '<p>' + s.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(s.rep),
             etapes: [s.why, 'Réponse : <b>' + s.rep + '</b>.'], indices: ['Ombre propre : sur l\'objet. Cône d\'ombre : dans l\'espace. Ombre portée : sur l\'écran.'], duree: 35 };
  }

  var MOTS = [
    { q: 'Complète : dans l\'air, la lumière se propage en ligne…', rep: ['droite', 'ligne droite', 'en ligne droite', 'rectiligne'], why: 'La lumière se propage en ligne droite : on parle de propagation rectiligne.' },
    { q: 'Comment qualifie-t-on un objet qui <b>ne laisse pas passer</b> la lumière ?', rep: ['opaque', 'un objet opaque', 'objet opaque', 'opaques'], why: 'Un objet qui arrête la lumière est opaque (le contraire de transparent).' },
    { q: 'Comment appelle-t-on la tache sombre qui se forme <b>sur l\'écran</b>, derrière un objet éclairé ?', rep: ['ombre portée', 'l\'ombre portée', 'une ombre portée', 'ombre portee', 'l\'ombre portee'], why: 'Sur l\'écran, c\'est l\'ombre portée.' }
  ];
  function mot(rnd) {
    var m = rnd.choix(MOTS);
    return { famille: 'mot', enonce: '<p>' + m.q + '</p>', type: 'texte', reponse: m.rep, etapes: [m.why, 'Réponse : <b>' + m.rep[0] + '</b>.'], indices: ['Un ou deux mots suffisent.'], duree: 30 };
  }

  MathsExos.register({
    id: 'pc-rayon-ombres',
    competence: 'pc-rayon-ombres',
    level: '5eme',
    titre: 'Le rayon de lumière et les ombres',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 30 ? zone(rnd, 1) : r <= 55 ? voit(rnd, 1) : r <= 80 ? taille(rnd, 1) : vraiFaux(rnd);
      if (palier === 2) return r <= 20 ? zone(rnd, 2) : r <= 40 ? voit(rnd, 2) : r <= 60 ? trace(rnd) : r <= 80 ? taille(rnd, 2) : vraiFaux(rnd);
      if (palier === 3) return r <= 25 ? voit(rnd, 3) : r <= 45 ? trace(rnd) : r <= 60 ? taille(rnd, 3) : r <= 75 ? vraiFaux(rnd) : r <= 90 ? savoir(rnd) : mot(rnd);
      return r <= 25 ? voit(rnd, 4) : r <= 45 ? trace(rnd) : r <= 60 ? taille(rnd, 4) : r <= 75 ? savoir(rnd) : r <= 90 ? vraiFaux(rnd) : mot(rnd);
    }
  });
})();
