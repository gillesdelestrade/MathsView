/*
 * Exercices « Les phases de la Lune » (5ème, physique-chimie).
 *
 * Les familles :
 *   - nom-ciel : la Lune telle qu'on la voit — quel est le nom de la phase ? ;
 *   - croit : la Lune croît-elle ou décroît-elle (le « p » et le « d ») ? ;
 *   - schema-nom : le schéma vu de dessus (lumière du Soleil, Terre, Lune) —
 *     quelle phase voit-on depuis la Terre ? ;
 *   - schema-ciel : le même schéma, et quatre vues A, B, C, D — laquelle
 *     voit-on ? ;
 *   - position : quatre positions A, B, C, D sur l'orbite — où est la Lune à
 *     telle phase ? ;
 *   - ordre : la phase qui suit, celle qui précède ;
 *   - eclipse : l'alignement, la phase, l'astre du milieu, ce qui cache, et
 *     pourquoi c'est rare ;
 *   - duree : 27 jours ⅓, 29 jours ½, une semaine, quinze jours ;
 *   - lunaisons : compter des jours et des lunaisons (29,5 jours) ;
 *   - vrai ou faux, questions de cours, et le mot juste à écrire.
 *
 * Les figures sont des SVG que le contrôle relit :
 *   - la vue du ciel : <circle class="disque"> et <path class="eclaire"> (le
 *     polygone de la partie éclairée ; absent à la nouvelle lune) ;
 *   - le schéma : des <line class="rayon"> (la lumière va de x1,y1 vers x2,y2),
 *     un <circle class="astre-terre">, un ou plusieurs <circle class="astre-lune">
 *     (avec data-l="A" quand les positions sont repérées par des lettres).
 * Vu de dessus depuis le nord : la Lune tourne dans le sens inverse des
 * aiguilles d'une montre ; l'observateur est dans l'hémisphère nord (au
 * premier quartier, la moitié droite est éclairée).
 */
(function () {
  'use strict';
  function f1(v) { return +v.toFixed(1); }
  function fr(v) { return String(v).replace('.', ','); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  var NOMS = ['nouvelle lune', 'premier croissant', 'premier quartier', 'gibbeuse croissante', 'pleine lune', 'gibbeuse décroissante', 'dernier quartier', 'dernier croissant'];
  var PRINCIPALES = [0, 2, 4, 6];
  // ce qu'on voit, et où est la Lune
  var VOIT = ['on ne voit pas la Lune : sa moitié éclairée est tournée de l\'autre côté', 'un fin croissant, éclairé à droite', 'un demi-disque, éclairé à droite', 'presque tout le disque, éclairé à droite',
              'tout le disque', 'presque tout le disque, éclairé à gauche', 'un demi-disque, éclairé à gauche', 'un fin croissant, éclairé à gauche'];
  var PLACE = ['La Lune est entre la Terre et le Soleil', 'La Lune a fait un huitième de tour depuis la nouvelle lune', 'La Lune a fait un quart de tour : elle est « sur le côté »', 'La Lune a fait trois huitièmes de tour',
               'La Terre est entre le Soleil et la Lune', 'La Lune a fait cinq huitièmes de tour', 'La Lune a fait trois quarts de tour : elle est « sur le côté »', 'La Lune a presque bouclé son tour'];
  var LUNAISON = 29.5;

  /* ---------------------------------------------------------------------- */
  /* La Lune vue depuis la Terre                                             */
  /* ---------------------------------------------------------------------- */
  // le polygone éclairé : le bord du disque d'un côté, le terminateur (une demi-ellipse) de l'autre
  function eclaire(cx, cy, r, i) {
    if (i % 8 === 0) return '';
    var phi = i * Math.PI / 4, s = i < 4 ? 1 : -1, k = Math.cos(phi), d = [], j, a, N = 24;
    for (j = 0; j <= N; j++) { a = -Math.PI / 2 + Math.PI * j / N; d.push(f1(cx + s * r * Math.cos(a)) + ' ' + f1(cy + r * Math.sin(a))); }
    for (j = N; j >= 0; j--) { a = -Math.PI / 2 + Math.PI * j / N; d.push(f1(cx + s * r * k * Math.cos(a)) + ' ' + f1(cy + r * Math.sin(a))); }
    return '<path class="eclaire" d="M ' + d.join(' L ') + ' Z" fill="#fef9c3" stroke="#fef9c3" stroke-width="0.6"/>';
  }
  function disque(cx, cy, r, i) {
    return '<circle class="disque" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#334155" stroke="#64748b" stroke-width="1"/>' + eclaire(cx, cy, r, i);
  }
  function ciel(i) {
    return '<svg class="exo-figure lune-ciel" viewBox="0 0 150 150" width="150" height="150" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="150" height="150" rx="8" fill="#0f172a"/>' + disque(75, 75, 52, i) + '</svg>';
  }
  // quatre vues côte à côte, repérées par des lettres
  function vues(indices, lettres) {
    var s = ['<svg class="exo-figure lunes-ciel" viewBox="0 0 340 112" width="340" height="112" xmlns="http://www.w3.org/2000/svg">'];
    indices.forEach(function (i, n) {
      var x = 5 + 84 * n;
      s.push('<g class="vue" data-l="' + lettres[n] + '"><rect x="' + x + '" y="4" width="78" height="78" rx="6" fill="#0f172a"/>' + disque(x + 39, 43, 28, i) +
             '<text x="' + (x + 39) + '" y="103" font-size="14" font-weight="700" text-anchor="middle" fill="#1e293b">' + lettres[n] + '</text></g>');
    });
    s.push('</svg>');
    return s.join('');
  }

  /* ---------------------------------------------------------------------- */
  /* Le schéma vu de dessus                                                  */
  /* ---------------------------------------------------------------------- */
  var CX = 170, CY = 150, RO = 78, RT = 16, RL = 9;
  function demi(cx, cy, r, dir, classe, fond) {       // la moitié tournée vers la direction dir (repère mathématique)
    var d = [], N = 16;
    for (var j = 0; j <= N; j++) { var a = dir - Math.PI / 2 + Math.PI * j / N; d.push(f1(cx + r * Math.cos(a)) + ' ' + f1(cy - r * Math.sin(a))); }
    return '<path class="' + classe + '" d="M ' + d.join(' L ') + ' Z" fill="' + fond + '"/>';
  }
  // o : { dirS : direction du Soleil vue de la Terre ; lunes : [{ i : phase, l : lettre ou rien }] }
  function schema(o) {
    var s = ['<svg class="exo-figure phases" viewBox="0 0 340 300" width="340" height="300" xmlns="http://www.w3.org/2000/svg">'];
    var u = [Math.cos(o.dirS), Math.sin(o.dirS)], p = [-u[1], u[0]];
    [-66, -22, 22, 66].forEach(function (k) {
      var a = [CX + 145 * u[0] + k * p[0], CY - 145 * u[1] - k * p[1]], b = [CX + 108 * u[0] + k * p[0], CY - 108 * u[1] - k * p[1]];
      s.push('<line class="rayon" x1="' + f1(a[0]) + '" y1="' + f1(a[1]) + '" x2="' + f1(b[0]) + '" y2="' + f1(b[1]) + '" stroke="#d97706" stroke-width="2"/>');
      // la pointe de la flèche
      var t = [[b[0], b[1]], [b[0] + 8 * u[0] + 4 * p[0], b[1] - 8 * u[1] - 4 * p[1]], [b[0] + 8 * u[0] - 4 * p[0], b[1] - 8 * u[1] + 4 * p[1]]];
      s.push('<polygon points="' + t.map(function (q) { return f1(q[0]) + ',' + f1(q[1]); }).join(' ') + '" fill="#d97706"/>');
    });
    var coin = Math.abs(u[0]) > 0.5 ? (u[0] < 0 ? [6, 16, 'start'] : [334, 16, 'end']) : (u[1] > 0 ? [334, 16, 'end'] : [334, 294, 'end']);
    s.push('<text x="' + coin[0] + '" y="' + coin[1] + '" font-size="11" font-weight="700" text-anchor="' + coin[2] + '" fill="#b45309">lumière du Soleil</text>');
    s.push('<circle class="orbite" cx="' + CX + '" cy="' + CY + '" r="' + RO + '" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>');
    s.push('<circle class="astre-terre" cx="' + CX + '" cy="' + CY + '" r="' + RT + '" fill="#1e3a8a" stroke="#1e3a8a" stroke-width="1.5"/>' + demi(CX, CY, RT - 1, o.dirS, 'jour', '#60a5fa'));
    s.push('<text x="' + CX + '" y="' + (CY + RT + 13) + '" font-size="11" font-weight="700" text-anchor="middle" fill="#1e3a8a">Terre</text>');
    o.lunes.forEach(function (m) {
      var a = o.dirS + m.i * Math.PI / 4, x = f1(CX + RO * Math.cos(a)), y = f1(CY - RO * Math.sin(a));
      s.push('<circle class="astre-lune"' + (m.l ? ' data-l="' + m.l + '"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + RL + '" fill="#475569" stroke="#334155" stroke-width="1.5"/>' + demi(x, y, RL - 1, o.dirS, 'jour', '#fef9c3'));
      var e = m.l ? 21 : 26, tx = f1(CX + (RO + e) * Math.cos(a)), ty = f1(CY - (RO + e) * Math.sin(a) + 4.5);
      s.push('<text class="' + (m.l ? 'lettre' : 'nom-lune') + '" x="' + tx + '" y="' + ty + '" font-size="' + (m.l ? 13 : 11) + '" font-weight="700" text-anchor="middle" fill="' + (m.l ? '#7c3aed' : '#334155') + '">' + (m.l || 'Lune') + '</text>');
    });
    s.push('</svg>');
    return s.join('');
  }
  var COTES = [Math.PI, 0, Math.PI / 2, -Math.PI / 2];
  var COTE_NOM = ['de la gauche', 'de la droite', 'du haut', 'du bas'];
  function cote(rnd, libre) { return libre ? rnd.entier(0, 3) : 0; }
  var LEGENDE = '<p>Schéma sans échelle, vu de dessus : la Lune tourne autour de la Terre dans le sens inverse des aiguilles d\'une montre.</p>';
  function pourquoi(i) { return PLACE[i] + '. Depuis la Terre, on voit ' + VOIT[i] + '.'; }
  // trois autres phases, dont la « jumelle » (même forme, de l'autre côté) quand il y en a une
  function autres(rnd, i, parmi) {
    var jumelle = (8 - i) % 8, pool = rnd.melange(parmi.filter(function (k) { return k !== i && k !== jumelle; }));
    var out = jumelle !== i && parmi.indexOf(jumelle) >= 0 ? [jumelle] : [];
    while (out.length < 3) out.push(pool.shift());
    return out;
  }
  var TOUTES = [0, 1, 2, 3, 4, 5, 6, 7];

  /* ---------------------------------------------------------------------- */
  /* Les familles                                                            */
  /* ---------------------------------------------------------------------- */
  function nomCiel(rnd, palier) {
    var parmi = palier === 1 ? PRINCIPALES : TOUTES, i = rnd.choix(parmi);
    var choix = rnd.melange([i].concat(autres(rnd, i, parmi))).map(function (k) { return NOMS[k]; });
    return { famille: 'nom-ciel', enonce: ciel(i) + '<p>Voici la Lune, vue depuis la France. Quel est le nom de cette phase ?</p>', type: 'qcm', choix: choix, correct: choix.indexOf(NOMS[i]),
             etapes: ['On voit ' + VOIT[i].replace(/^on ne voit pas la Lune.*/, 'un disque entièrement sombre : la Lune est invisible') + '.',
                      i > 0 && i < 4 ? 'Éclairée à droite : avec une barre, elle dessine un « p » comme premier. La Lune croît.' : i > 4 ? 'Éclairée à gauche : avec une barre, elle dessine un « d » comme dernier. La Lune décroît.' : 'Ni croissant ni quartier : c\'est l\'une des deux phases où le disque est tout sombre ou tout éclairé.',
                      'C\'est ' + (i === 0 || i === 4 ? 'la ' : i === 3 || i === 5 ? 'la lune ' : 'le ') + '<b>' + NOMS[i] + '</b>.'],
             indices: ['Croissant : moins d\'un demi-disque. Quartier : un demi-disque. Gibbeuse : plus d\'un demi-disque.', 'À droite, elle croît (« p » comme premier) ; à gauche, elle décroît (« d » comme dernier).'], duree: 30 };
  }
  function croit(rnd) {
    var i = rnd.choix([1, 2, 3, 5, 6, 7]), monte = i < 4, choix = ['elle croît', 'elle décroît'];
    return { famille: 'croit-' + (monte ? 'oui' : 'non'), enonce: ciel(i) + '<p>Voici la Lune, vue depuis la France. Dans les jours qui viennent, la partie éclairée va-t-elle grandir (la Lune croît) ou diminuer (elle décroît) ?</p>',
             type: 'qcm', choix: choix, correct: monte ? 0 : 1,
             etapes: ['La partie éclairée est à ' + (monte ? 'droite' : 'gauche') + '. Ajoute une barre droite : tu dessines un « ' + (monte ? 'p' : 'd') + ' », comme ' + (monte ? 'premier' : 'dernier') + '.',
                      'C\'est ' + (i === 3 || i === 5 ? 'une lune ' : 'un ') + NOMS[i] + ' : <b>' + choix[monte ? 0 : 1] + '</b>.'],
             indices: ['L\'astuce du « p » et du « d » : premier, dernier.'], duree: 25 };
  }
  function schemaNom(rnd, palier) {
    var parmi = palier === 1 ? PRINCIPALES : TOUTES, i = rnd.choix(parmi), c = cote(rnd, palier >= 3);
    var choix = rnd.melange([i].concat(autres(rnd, i, parmi))).map(function (k) { return NOMS[k]; });
    return { famille: 'schema-nom', enonce: schema({ dirS: COTES[c], lunes: [{ i: i }] }) + LEGENDE + '<p>Depuis la Terre, quelle phase de la Lune voit-on ?</p>', type: 'qcm', choix: choix, correct: choix.indexOf(NOMS[i]),
             etapes: ['La lumière du Soleil vient ' + COTE_NOM[c] + ' : le Soleil est de ce côté, et il éclaire la moitié de la Lune tournée vers lui.',
                      pourquoi(i), 'C\'est ' + (i === 0 || i === 4 ? 'la ' : i === 3 || i === 5 ? 'la lune ' : 'le ') + '<b>' + NOMS[i] + '</b>.'],
             indices: ['Où est le Soleil ? Du côté d\'où viennent les flèches.', 'Lune du côté du Soleil : nouvelle lune. À l\'opposé : pleine lune. Sur le côté : un quartier.'], duree: 40 };
  }
  function schemaCiel(rnd, palier) {
    var i = rnd.choix(TOUTES), c = cote(rnd, palier >= 4), lettres = ['A', 'B', 'C', 'D'], ordre = rnd.melange([i].concat(autres(rnd, i, TOUTES)));
    return { famille: 'schema-ciel', enonce: schema({ dirS: COTES[c], lunes: [{ i: i }] }) + vues(ordre, lettres) + LEGENDE + '<p>Laquelle des quatre vues montre la Lune telle qu\'on la voit depuis la Terre (en France) ?</p>',
             type: 'qcm', choix: lettres, correct: ordre.indexOf(i),
             etapes: [pourquoi(i), 'C\'est donc ' + (i === 0 || i === 4 ? 'la ' : i === 3 || i === 5 ? 'la lune ' : 'le ') + NOMS[i] + (i > 0 && i < 4 ? ' : la Lune croît, elle est éclairée à droite.' : i > 4 ? ' : la Lune décroît, elle est éclairée à gauche.' : '.'),
                      'C\'est la vue <b>' + lettres[ordre.indexOf(i)] + '</b>.'],
             indices: ['Trouve d\'abord le nom de la phase : où est la Lune par rapport au Soleil et à la Terre ?', 'Avant la pleine lune, la Lune est éclairée à droite ; après, à gauche.'], duree: 45 };
  }
  function position(rnd, palier) {
    var i = rnd.choix(palier <= 2 ? PRINCIPALES : TOUTES), c = cote(rnd, palier >= 3), places = [i].concat(autres(rnd, i, TOUTES)).sort(function (a, b) { return a - b; });
    var lettres = rnd.melange(['A', 'B', 'C', 'D']), bonne = lettres[places.indexOf(i)];
    return { famille: 'position', enonce: schema({ dirS: COTES[c], lunes: places.map(function (k, n) { return { i: k, l: lettres[n] }; }) }) + LEGENDE +
               '<p>Quatre positions de la Lune sont repérées. Dans laquelle la voit-on, depuis la Terre, en <b>' + NOMS[i] + '</b> ?</p>',
             type: 'qcm', choix: ['A', 'B', 'C', 'D'], correct: ['A', 'B', 'C', 'D'].indexOf(bonne),
             etapes: ['On part de la nouvelle lune (la Lune du côté du Soleil) et on tourne dans le sens inverse des aiguilles d\'une montre.', PLACE[i] + '.', 'C\'est la position <b>' + bonne + '</b>.'],
             indices: ['Repère d\'abord la nouvelle lune : du côté d\'où vient la lumière.', 'Premier quartier : un quart de tour après la nouvelle lune. Pleine lune : un demi-tour.'], duree: 45 };
  }
  function ordre(rnd, palier) {
    var avant = palier >= 3 && rnd.booleen(0.5), i = rnd.entier(0, 7), rep = (i + (avant ? 7 : 1)) % 8;
    var pool = rnd.melange(TOUTES.filter(function (k) { return k !== i && k !== rep; })).slice(0, 3), choix = rnd.melange([rep].concat(pool)).map(function (k) { return NOMS[k]; });
    return { famille: 'ordre-' + (avant ? 'avant' : 'apres'), enonce: '<p>Quelle phase vient juste <b>' + (avant ? 'avant' : 'après') + '</b> : ' + NOMS[i] + ' ?</p>', type: 'qcm', choix: choix, correct: choix.indexOf(NOMS[rep]),
             etapes: ['L\'ordre des huit phases : ' + NOMS.join(', ') + ' — puis de nouveau la nouvelle lune.', 'Juste ' + (avant ? 'avant' : 'après') + ' : <b>' + NOMS[rep] + '</b>.'],
             indices: ['La Lune croît jusqu\'à la pleine lune, puis décroît.', 'Croissant, quartier, gibbeuse — puis l\'inverse.'], duree: 30 };
  }

  var ECLIPSES = {
    soleil: { nom: 'une éclipse de Soleil', ordre: 'Soleil – Lune – Terre', phase: 'nouvelle lune', milieu: 'la Lune', cache: 'la Lune', q: 'qu\'est-ce qui cache le Soleil', why: 'La Lune passe exactement entre le Soleil et la Terre : elle cache le Soleil.' },
    lune: { nom: 'une éclipse de Lune', ordre: 'Soleil – Terre – Lune', phase: 'pleine lune', milieu: 'la Terre', cache: 'l\'ombre de la Terre', q: 'qu\'est-ce qui assombrit la Lune', why: 'La Terre passe exactement entre le Soleil et la Lune : la Lune entre dans l\'ombre de la Terre.' }
  };
  function eclipse(rnd) {
    var k = rnd.choix(['soleil', 'lune']), e = ECLIPSES[k], v = rnd.choix(['ordre', 'phase', 'milieu', 'cache', 'rare']), q, choix, rep, etapes;
    if (v === 'ordre') { q = 'Trois astres sont exactement alignés, dans cet ordre : <b>' + e.ordre + '</b>. Que peut-on observer ?'; choix = ['une éclipse de Soleil', 'une éclipse de Lune', 'un premier quartier', 'rien de particulier']; rep = e.nom; etapes = [e.why]; }
    else if (v === 'phase') { q = 'Pendant ' + e.nom + ', quelle est la phase de la Lune ?'; choix = ['nouvelle lune', 'pleine lune', 'premier quartier', 'dernier quartier']; rep = e.phase; etapes = [e.why, 'La Lune est donc ' + (k === 'soleil' ? 'du côté du Soleil' : 'à l\'opposé du Soleil') + ' : c\'est la ' + e.phase + '.']; }
    else if (v === 'milieu') { q = 'Pendant ' + e.nom + ', quel astre est entre les deux autres ?'; choix = ['le Soleil', 'la Terre', 'la Lune']; rep = e.milieu; etapes = [e.why, 'L\'ordre est : ' + e.ordre + '.']; }
    else if (v === 'cache') { q = 'Pendant ' + e.nom + ', ' + e.q + ' ?'; choix = ['la Lune', 'l\'ombre de la Terre', 'un nuage', 'le Soleil'].filter(function (c) { return !(k === 'soleil' && c === 'le Soleil'); }); rep = e.cache; etapes = [e.why]; }
    else { q = 'Pourquoi n\'y a-t-il pas ' + e.nom + ' à chaque ' + e.phase + ' ?'; rep = 'l\'orbite de la Lune est penchée : la Lune passe presque toujours au-dessus ou au-dessous de l\'alignement';
           choix = [rep, 'la Lune tourne trop vite', 'le Soleil est trop loin', 'la Terre est trop petite'];
           etapes = ['L\'orbite de la Lune est penchée de 5° : à la ' + e.phase + ', la Lune passe presque toujours un peu au-dessus ou au-dessous de la ligne Soleil – Terre.', 'Il n\'y a éclipse que lorsque les trois astres sont exactement alignés.']; }
    choix = rnd.melange(choix);
    return { famille: 'eclipse-' + v + '-' + k, enonce: '<p>' + q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(rep), etapes: etapes.concat(['Réponse : <b>' + rep + '</b>.']),
             indices: ['Éclipse de Soleil : la Lune cache le Soleil. Éclipse de Lune : la Lune passe dans l\'ombre de la Terre.'], duree: 35 };
  }

  var DUREES = [
    { cle: 'tour', q: 'Combien de temps la Lune met-elle pour faire un tour complet de la Terre ?', rep: '27 jours ⅓', why: 'La Lune fait le tour de la Terre en 27 jours ⅓.' },
    { cle: 'lunaison', q: 'Combien de temps s\'écoule-t-il d\'une pleine lune à la suivante ?', rep: '29 jours ½', why: 'D\'une pleine lune à la suivante : 29 jours ½, une lunaison. C\'est plus qu\'un tour (27 jours ⅓), car la Terre a avancé autour du Soleil.' },
    { cle: 'demi', q: 'Combien de temps s\'écoule-t-il, à peu près, entre la nouvelle lune et la pleine lune ?', rep: 'environ 15 jours', why: 'De la nouvelle lune à la pleine lune, il y a une demi-lunaison : 29,5 ÷ 2, soit environ 15 jours.' },
    { cle: 'quart', q: 'Combien de temps s\'écoule-t-il, à peu près, entre la nouvelle lune et le premier quartier ?', rep: 'environ 7 jours', why: 'De la nouvelle lune au premier quartier, il y a un quart de lunaison : 29,5 ÷ 4, soit environ 7 jours — une semaine.' }
  ];
  function duree(rnd) {
    var d = rnd.choix(DUREES), choix = ['environ 7 jours', 'environ 15 jours', '27 jours ⅓', '29 jours ½'];
    return { famille: 'duree-' + d.cle, enonce: '<p>' + d.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(d.rep), etapes: [d.why, 'Réponse : <b>' + d.rep + '</b>.'],
             indices: ['Une lunaison dure 29 jours ½, et compte huit phases.'], duree: 30 };
  }
  function lunaisons(rnd) {
    if (rnd.booleen(0.5)) {
      var n = rnd.entier(2, 12), rep = n * LUNAISON;
      return { famille: 'lunaisons-jours', enonce: '<p>Une lunaison (d\'une nouvelle lune à la suivante) dure 29,5 jours. Combien de jours durent ' + n + ' lunaisons ?</p>', type: 'nombre', reponse: rep, unite: 'jours',
               etapes: ['Chaque lunaison dure 29,5 jours : on multiplie.', n + ' × 29,5 = <b>' + fr(rep) + ' jours</b>.'], indices: ['Une multiplication suffit.'], duree: 60 };
    }
    var D = rnd.choix([60, 90, 100, 120, 150, 180, 200, 300, 365]), k = Math.floor(D / LUNAISON);
    return { famille: 'lunaisons-combien', enonce: '<p>Une lunaison dure 29,5 jours. Combien de lunaisons <b>complètes</b> tiennent dans ' + D + ' jours ?</p>', type: 'nombre', reponse: k, unite: 'lunaisons',
             etapes: [k + ' lunaisons durent ' + k + ' × 29,5 = ' + fr(k * LUNAISON) + ' jours : cela tient dans ' + D + ' jours.',
                      (k + 1) + ' lunaisons dureraient ' + fr((k + 1) * LUNAISON) + ' jours : c\'est trop.', 'Il tient <b>' + k + ' lunaisons</b> complètes.'],
             indices: ['Combien de fois 29,5 dans ' + D + ' ? Essaie avec 30 pour te repérer.'], duree: 75 };
  }

  var VF = [
    { q: 'La Lune produit sa propre lumière.', vrai: false, why: 'La Lune ne produit pas de lumière : on la voit parce que le Soleil l\'éclaire.' },
    { q: 'Le Soleil éclaire toujours la moitié de la Lune.', vrai: true, why: 'À chaque instant, la moitié de la Lune tournée vers le Soleil est éclairée. Ce qui change, c\'est ce qu\'on en voit depuis la Terre.' },
    { q: 'Les phases de la Lune sont dues à l\'ombre de la Terre.', vrai: false, why: 'L\'ombre de la Terre part à l\'opposé du Soleil. La partie sombre de la Lune est simplement sa moitié qui tourne le dos au Soleil : la nuit sur la Lune.' },
    { q: 'À la nouvelle lune, la Lune est entre la Terre et le Soleil.', vrai: true, why: 'La Lune est du côté du Soleil : elle nous montre sa moitié sombre.' },
    { q: 'À la pleine lune, la Terre est entre le Soleil et la Lune.', vrai: true, why: 'La Lune est à l\'opposé du Soleil : elle nous montre toute sa moitié éclairée.' },
    { q: 'Il y a une éclipse de Lune à chaque pleine lune.', vrai: false, why: 'L\'orbite de la Lune est penchée : à la pleine lune, elle passe presque toujours au-dessus ou au-dessous de l\'ombre de la Terre.' },
    { q: 'D\'une pleine lune à la suivante, il s\'écoule 29 jours ½.', vrai: true, why: 'C\'est une lunaison : 29 jours ½.' },
    { q: 'Au premier quartier, on voit un quart du disque de la Lune.', vrai: false, why: 'Au premier quartier, on voit un demi-disque. « Quartier » veut dire que la Lune a fait un quart de son tour.' },
    { q: 'Une éclipse de Soleil ne peut se produire qu\'à la nouvelle lune.', vrai: true, why: 'Pour cacher le Soleil, la Lune doit passer entre le Soleil et la Terre : c\'est la position de la nouvelle lune.' },
    { q: 'La partie sombre d\'un croissant de Lune, c\'est la nuit sur la Lune.', vrai: true, why: 'C\'est la moitié de la Lune qui tourne le dos au Soleil, comme il fait nuit sur la moitié de la Terre.' },
    { q: 'À la nouvelle lune, le Soleil n\'éclaire plus la Lune.', vrai: false, why: 'Le Soleil éclaire toujours la moitié de la Lune. À la nouvelle lune, cette moitié est tournée de l\'autre côté : on ne la voit pas.' },
    { q: 'La Lune fait le tour de la Terre en 27 jours ⅓.', vrai: true, why: 'Un tour complet : 27 jours ⅓. La lunaison, elle, dure 29 jours ½.' }
  ];
  function vraiFaux(rnd, palier) {
    var v = rnd.choix(palier === 1 ? VF.slice(0, 5) : VF);
    return { famille: 'vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1, etapes: [v.why, 'C\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'],
             indices: ['La Lune est toujours à moitié éclairée ; tout dépend d\'où on la regarde.'], duree: 25 };
  }
  var SAVOIR = [
    { q: 'Quelle part de la Lune le Soleil éclaire-t-il quand on voit un fin croissant ?', rep: 'la moitié, comme toujours', autres: ['un fin croissant', 'un quart', 'presque rien'], why: 'Le Soleil éclaire toujours la moitié de la Lune. Au croissant, on ne voit qu\'un petit bout de cette moitié.' },
    { q: 'Pourquoi ne voit-on pas la Lune à la nouvelle lune ?', rep: 'sa moitié éclairée est tournée de l\'autre côté', autres: ['elle est dans l\'ombre de la Terre', 'le Soleil ne l\'éclaire plus', 'elle est trop loin'], why: 'La Lune est entre la Terre et le Soleil : sa moitié éclairée regarde le Soleil, et nous voyons sa moitié sombre.' },
    { q: 'Qu\'est-ce que la partie sombre d\'un quartier de Lune ?', rep: 'la moitié de la Lune qui tourne le dos au Soleil', autres: ['l\'ombre de la Terre', 'un nuage devant la Lune', 'l\'ombre du Soleil'], why: 'C\'est la nuit sur la Lune : la moitié qui ne reçoit pas la lumière du Soleil. L\'ombre de la Terre, elle, part à l\'opposé du Soleil.' },
    { q: 'Pourquoi la Lune change-t-elle d\'aspect au cours du mois ?', rep: 'elle tourne autour de la Terre : on voit plus ou moins sa moitié éclairée', autres: ['l\'ombre de la Terre la recouvre plus ou moins', 'elle brille plus ou moins fort', 'elle change de forme'], why: 'La Lune reste une boule à moitié éclairée. En tournant autour de la Terre, elle nous montre plus ou moins cette moitié.' },
    { q: 'Pourquoi faut-il 29 jours ½, et non 27 jours ⅓, pour retrouver la pleine lune ?', rep: 'pendant ce temps, la Terre a avancé autour du Soleil', autres: ['la Lune ralentit en fin de tour', 'la Terre tourne sur elle-même', 'la Lune s\'éloigne de la Terre'], why: 'Après un tour complet (27 jours ⅓), la Terre a avancé autour du Soleil : la Lune doit tourner encore environ 2 jours pour retrouver le même alignement.' },
    { q: 'Vue depuis la France, la Lune est éclairée à droite. Que fait-elle ?', rep: 'elle croît', autres: ['elle décroît', 'elle va disparaître demain'], why: 'Éclairée à droite : avec une barre, un « p » comme premier. La Lune croît jusqu\'à la pleine lune.' }
  ];
  function savoir(rnd, palier) {
    var s = rnd.choix(palier === 1 ? SAVOIR.slice(0, 2).concat([SAVOIR[5]]) : SAVOIR), choix = rnd.melange([s.rep].concat(s.autres));
    return { famille: 'savoir', enonce: '<p>' + s.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(s.rep), etapes: [s.why, 'Réponse : <b>' + s.rep + '</b>.'],
             indices: ['La Lune est toujours à moitié éclairée par le Soleil.'], duree: 35 };
  }
  var MOTS = [
    { q: 'Comment appelle-t-on la durée qui sépare deux nouvelles lunes (29 jours ½) ?', rep: ['lunaison', 'une lunaison', 'la lunaison'], why: 'D\'une nouvelle lune à la suivante, il s\'écoule une lunaison : 29 jours ½.' },
    { q: 'Comment appelle-t-on la phase où l\'on voit tout le disque de la Lune ?', rep: ['pleine lune', 'la pleine lune', 'une pleine lune', 'pleine'], why: 'Quand on voit tout le disque éclairé, c\'est la pleine lune.' },
    { q: 'Comment appelle-t-on la phase où la Lune est entre la Terre et le Soleil, et où on ne la voit pas ?', rep: ['nouvelle lune', 'la nouvelle lune', 'une nouvelle lune', 'nouvelle'], why: 'La Lune nous montre sa moitié sombre : c\'est la nouvelle lune.' },
    { q: 'La Lune passe exactement entre le Soleil et la Terre et cache le Soleil. Comment appelle-t-on ce phénomène ?', rep: ['éclipse de Soleil', 'une éclipse de Soleil', 'eclipse de soleil', 'une eclipse de soleil', 'éclipse', 'une éclipse', 'eclipse', 'éclipse solaire', 'une éclipse solaire'], why: 'Quand la Lune cache le Soleil, c\'est une éclipse de Soleil.' }
  ];
  function mot(rnd) {
    var m = rnd.choix(MOTS);
    return { famille: 'mot', enonce: '<p>' + m.q + '</p>', type: 'texte', reponse: m.rep, etapes: [m.why, 'Réponse : <b>' + m.rep[0] + '</b>.'], indices: ['Un ou deux mots suffisent.'], duree: 35 };
  }

  MathsExos.register({
    id: 'pc-phases-lune',
    competence: 'pc-phases-lune',
    level: '5eme',
    titre: 'Les phases de la Lune',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 35 ? nomCiel(rnd, 1) : r <= 60 ? schemaNom(rnd, 1) : r <= 80 ? savoir(rnd, 1) : vraiFaux(rnd, 1);
      if (palier === 2) return r <= 22 ? nomCiel(rnd, 2) : r <= 42 ? schemaNom(rnd, 2) : r <= 56 ? croit(rnd) : r <= 70 ? ordre(rnd, 2) : r <= 82 ? position(rnd, 2) : r <= 92 ? vraiFaux(rnd, 2) : savoir(rnd, 2);
      if (palier === 3) return r <= 16 ? schemaNom(rnd, 3) : r <= 34 ? schemaCiel(rnd, 3) : r <= 48 ? position(rnd, 3) : r <= 64 ? eclipse(rnd) : r <= 76 ? duree(rnd) : r <= 84 ? ordre(rnd, 3) : r <= 92 ? vraiFaux(rnd, 3) : savoir(rnd, 3);
      return r <= 20 ? schemaCiel(rnd, 4) : r <= 34 ? position(rnd, 4) : r <= 48 ? eclipse(rnd) : r <= 58 ? duree(rnd) : r <= 76 ? lunaisons(rnd) : r <= 84 ? vraiFaux(rnd, 4) : r <= 92 ? savoir(rnd, 4) : mot(rnd);
    }
  });
})();
