/*
 * Conducteurs et isolants (5ème, physique-chimie).
 *
 * Un CIRCUIT-TEST : une pile, une lampe témoin et deux pinces. On glisse un
 * objet entre les pinces :
 *   la lampe brille      → la matière de l'objet est un CONDUCTEUR ;
 *   la lampe reste éteinte → c'est un ISOLANT.
 *
 * Onze objets à essayer (cuivre, fer, aluminium, graphite, eau salée,
 * plastique, verre, bois, papier, air, eau distillée) : chaque essai remplit
 * le tableau « conducteurs / isolants » sous la figure.
 *
 * Le CÂBLE ÉLECTRIQUE réunit les deux : du cuivre (conducteur) au centre, une
 * gaine de plastique de couleur (isolant) autour. Pinces sur le cuivre dénudé,
 * la lampe brille ; pinces sur la gaine, elle reste éteinte — voilà pourquoi
 * on peut tenir un câble sans danger.
 *
 * Et deux cas particuliers, qui ne sont ni l'un ni l'autre une fois pour
 * toutes :
 *   - l'INTERRUPTEUR : fermé, ses lames de métal se touchent, il se comporte
 *     comme un conducteur ; ouvert, de l'air les sépare, il se comporte comme
 *     un isolant ;
 *   - la DIODE : dans le sens passant (la pointe du triangle suit le courant,
 *     du + vers le −), elle se comporte comme un interrupteur fermé ; dans
 *     l'autre sens, comme un interrupteur ouvert.
 *
 * Les symboles viennent de js/circuit-atelier.js (MathsCircuit.trace). La
 * figure est mise en page en pixels (640 × 480) ; tout le dessin découle de
 * l'ÉTAT (l'objet, l'interrupteur, le sens de la diode, la place des pinces
 * sur le câble, l'horloge) que
 * refresh() traduit en tracés et en attributs AVANT board.update().
 */
MathsView.register({
  id: 'conducteurs-isolants',
  title: 'Conducteurs et isolants',
  level: '5eme',
  matiere: 'pc',
  exercices: ['pc-conducteurs-isolants'],
  category: 'energie',
  subcategory: 'Circuits électriques',
  theme: 'Un circuit-test pour trier les matières ; l\'interrupteur et la diode, tantôt conducteurs, tantôt isolants',
  description:
    'Certaines matières <strong>laissent passer le courant</strong> : ce sont des <strong>conducteurs</strong>. D\'autres ' +
    'l\'<strong>arrêtent</strong> : ce sont des <strong>isolants</strong>.' +
    '<br><strong>Teste.</strong> Choisis un objet : il vient se placer entre les deux pinces du circuit-test. Si la ' +
    '<strong>lampe témoin</strong> brille, le courant passe. Essaie les onze objets et regarde ton tableau se remplir.' +
    '<br><strong>Le câble électrique.</strong> Du cuivre au centre, une gaine de plastique de couleur autour : place les ' +
    'pinces sur le cuivre, puis sur la gaine, et tu sauras pourquoi on le fabrique ainsi.' +
    '<br><strong>Deux cas particuliers.</strong> L\'<strong>interrupteur</strong> et la <strong>diode</strong> ne se laissent ' +
    'pas ranger dans une colonne : clique dessus (ou sur les boutons) pour ouvrir et fermer l\'un, retourner l\'autre.',
  notes:
    '<ul>' +
    '<li><strong>Un conducteur</strong> laisse passer le courant électrique ; <strong>un isolant</strong> ne le laisse pas passer.</li>' +
    '<li><strong>Tous les métaux sont conducteurs</strong> : cuivre, fer, aluminium, or, argent… Le <strong>graphite</strong> ' +
    '(la mine de crayon) l\'est aussi, alors que ce n\'est pas un métal.</li>' +
    '<li><strong>Le plastique, le verre, le bois sec, le papier et l\'air sont des isolants.</strong></li>' +
    '<li><strong>Pourquoi les câbles électriques sont en cuivre, dans une gaine de plastique de couleur.</strong> Le ' +
    '<strong>cuivre</strong>, au centre, est un très bon conducteur : le courant passe comme on l\'espère. La ' +
    '<strong>gaine de plastique</strong>, autour, est un isolant : le courant reste dans le cuivre, on peut toucher le ' +
    'câble sans danger, et deux fils qui se touchent ne se mélangent pas. La <strong>couleur</strong> sert à reconnaître ' +
    'les fils. Attention : si la gaine est abîmée et que le cuivre apparaît, le câble devient dangereux.</li>' +
    '<li><strong>L\'eau salée conduit le courant</strong> (moins bien qu\'un métal) ; l\'eau distillée, presque pas. ' +
    '<strong>Le corps humain</strong>, qui contient de l\'eau salée, est conducteur : on ne touche jamais une prise ou un ' +
    'appareil électrique avec les mains mouillées.</li>' +
    '<li><strong>L\'interrupteur fermé</strong> se comporte comme un conducteur : ses lames de métal se touchent. ' +
    '<strong>Ouvert</strong>, il se comporte comme un isolant : de l\'air sépare les lames.</li>' +
    '<li><strong>La diode</strong> ne laisse passer le courant que <strong>dans un sens</strong>, le sens passant : celui de la ' +
    'pointe du triangle de son symbole, quand elle suit le courant (du + vers le −). Elle se comporte alors comme un ' +
    'interrupteur fermé ; dans le sens bloquant, comme un interrupteur ouvert.</li>' +
    '<li><strong>La DEL</strong> (diode électroluminescente, ou LED) est une diode qui émet de la lumière quand le courant la traverse.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Conducteurs et isolants',
    figures: [{
      legende: 'Le circuit-test : la lampe brille si l\'objet est conducteur.',
      boundingbox: [0, 210, 320, 0],
      keepaspectratio: false,
      largeur: 66, hauteur: 44,
      dessine: function (board) {
        var L = MathsCircuit.calques(), trace = MathsCircuit.trace, ENCRE = MathsCircuit.ENCRE;
        var X1 = 50, X2 = 270, Y1 = 60, Y2 = 165;
        trace(L, { t: 'gen', pol: 1 }, X1, Y2, X1, Y1);
        trace(L, { t: 'lampe' }, X1, Y2, X2, Y2);
        trace(L, { t: 'fil' }, X2, Y2, X2, Y1);
        trace(L, { t: 'fil' }, X2, Y1, 205, Y1); trace(L, { t: 'fil' }, 115, Y1, X1, Y1);
        MathsCircuit.courbes(board, function () { return L; });
        board.create('curve', [[121, 199, 199, 121, 121], [Y1 - 7, Y1 - 7, Y1 + 7, Y1 + 7, Y1 - 7]], { strokeColor: '#b45309', strokeWidth: 1.5, fillColor: '#fde68a', fillOpacity: 1, fixed: true, highlight: false });
        [115, 205].forEach(function (x) { board.create('point', [x, Y1], { name: '', size: 3, fillColor: ENCRE, strokeColor: ENCRE, fixed: true, withLabel: false, highlight: false }); });
        function t(x, y, txt, opts) {
          var o = { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: '#475569', fixed: true, highlight: false };
          for (var k in (opts || {})) o[k] = opts[k];
          board.create('text', [x, y, txt], o);
        }
        t(X1 + 14, 128, '+', { fontSize: 11, color: ENCRE }); t(X1 + 14, 97, '−', { fontSize: 11, color: ENCRE });
        t(160, Y2 + 26, 'lampe témoin'); t(160, Y1 - 22, 'objet à tester');
      }
    }, {
      legende: 'Le câble : le cuivre conduit, la gaine isole.',
      boundingbox: [0, 66, 320, 0],
      keepaspectratio: false,
      largeur: 66, hauteur: 14,
      dessine: function (board) {
        function boite(x1, y1, x2, y2, fond, bord) { board.create('curve', [[x1, x2, x2, x1, x1], [y1, y1, y2, y2, y1]], { strokeColor: bord, strokeWidth: 1.2, fillColor: fond, fillOpacity: 1, fixed: true, highlight: false }); }
        boite(30, 28, 290, 38, '#c2703d', '#8a4a22');
        boite(85, 20, 235, 46, '#2563eb', '#1e3a8a');
        board.create('text', [160, 57, 'gaine de plastique : isolant'], { anchorX: 'middle', anchorY: 'middle', fontSize: 7, color: '#1e3a8a', cssStyle: 'font-weight:700', fixed: true, highlight: false });
        board.create('text', [160, 9, 'cuivre, au centre : conducteur'], { anchorX: 'middle', anchorY: 'middle', fontSize: 7, color: '#8a4a22', cssStyle: 'font-weight:700', fixed: true, highlight: false });
      }
    }],
    points: [
      'Un <b>conducteur</b> laisse passer le courant ; un <b>isolant</b> ne le laisse pas passer.',
      '<b>Conducteurs</b> : tous les métaux (cuivre, fer, aluminium…), le graphite, l\'eau salée.',
      '<b>Isolants</b> : plastique, verre, bois sec, papier, air, eau distillée.',
      '<b>Câble électrique</b> : du <b>cuivre</b> au centre (conducteur : le courant passe), une <b>gaine de plastique</b> de couleur autour (isolant : on peut le toucher sans danger).',
      '<b>Interrupteur</b> fermé : comme un conducteur. Ouvert : comme un isolant (de l\'air sépare ses lames).',
      '<b>Diode</b> : sens passant (la pointe du triangle suit le courant), comme un interrupteur fermé ; sens bloquant, comme un interrupteur ouvert.'
    ],
    exemples: [
      'Un câble dont la gaine est abîmée laisse voir le cuivre : il devient dangereux.',
      'Le corps humain est conducteur : jamais d\'appareil électrique avec les mains mouillées.'
    ]
  },

  setup: function (board, mv) {
    var ENCRE = MathsCircuit.ENCRE, trace = MathsCircuit.trace;
    var X1 = 90, X2 = 550, YB = 190, YT = 350, PG = 235, PD = 405, XL = 320, YS = 92;

    /* ================================================================== */
    /* Les objets                                                          */
    /* ================================================================== */
    // c : 'bon' (la lampe brille), 'faible' (elle brille faiblement), 'non' (elle reste éteinte)
    var OBJETS = [
      { cle: 'cuivre', puce: 'Fil de cuivre', nom: 'un fil de cuivre', matiere: 'le cuivre', famille: 'un métal', c: 'bon', forme: 'barre', h: 3, fond: '#c2703d', bord: '#8a4a22' },
      { cle: 'plastique', puce: 'Règle en plastique', nom: 'une règle en plastique', matiere: 'le plastique', famille: 'une matière plastique', c: 'non', forme: 'barre', h: 10, fond: '#93c5fd', bord: '#2563eb' },
      { cle: 'fer', puce: 'Clou en fer', nom: 'un clou en fer', matiere: 'le fer', famille: 'un métal', c: 'bon', forme: 'barre', h: 5, fond: '#9ca3af', bord: '#4b5563' },
      { cle: 'bois', puce: 'Bâtonnet en bois', nom: 'un bâtonnet en bois sec', matiere: 'le bois sec', famille: 'du bois', c: 'non', forme: 'barre', h: 8, fond: '#e0b074', bord: '#92613a' },
      { cle: 'graphite', puce: 'Mine de crayon', nom: 'une mine de crayon', matiere: 'le graphite', famille: 'du graphite (du carbone) : ce n\'est pas un métal', c: 'bon', forme: 'barre', h: 4, fond: '#374151', bord: '#111827' },
      { cle: 'verre', puce: 'Tige de verre', nom: 'une tige de verre', matiere: 'le verre', famille: 'du verre', c: 'non', forme: 'barre', h: 6, fond: '#e0f2fe', bord: '#7dd3fc' },
      { cle: 'alu', puce: 'Papier d\'aluminium', nom: 'une bande de papier d\'aluminium', matiere: 'l\'aluminium', famille: 'un métal', c: 'bon', forme: 'barre', h: 9, fond: '#e2e8f0', bord: '#94a3b8' },
      { cle: 'papier', puce: 'Bande de papier', nom: 'une bande de papier', matiere: 'le papier', famille: 'du papier', c: 'non', forme: 'barre', h: 9, fond: '#fffdf5', bord: '#a8a29e' },
      { cle: 'eau-salee', puce: 'Eau salée', nom: 'de l\'eau salée', matiere: 'l\'eau salée', famille: 'un liquide : de l\'eau et du sel dissous', c: 'faible', forme: 'becher', fond: '#bfdbfe', bord: '#60a5fa' },
      { cle: 'eau-distillee', puce: 'Eau distillée', nom: 'de l\'eau distillée', matiere: 'l\'eau distillée', famille: 'un liquide : de l\'eau pure', c: 'non', forme: 'becher', fond: '#ecfeff', bord: '#a5f3fc' },
      { cle: 'air', puce: 'Air (rien)', nom: 'rien : seulement de l\'air', matiere: 'l\'air', famille: 'un gaz', c: 'non', forme: 'vide' },
      { cle: 'cable', puce: 'Câble électrique', nom: 'un câble électrique', special: true, forme: 'cable' },
      { cle: 'interrupteur', puce: 'Interrupteur', nom: 'un interrupteur', special: true, forme: 'interrupteur' },
      { cle: 'diode', puce: 'Diode', nom: 'une diode', special: true, forme: 'diode' }
    ];
    var MATIERES = OBJETS.filter(function (o) { return !o.special; });
    function objet(cle) { return OBJETS.filter(function (o) { return o.cle === cle; })[0] || null; }

    /* ================================================================== */
    /* L'état                                                              */
    /* ================================================================== */
    var etat = { objet: null, ferme: false, sens: 1, cuivre: true, testes: {}, vuInt: false, vuDiode: false, vuCable: false };
    var temps = 0;
    // 'bon', 'faible' ou 'non' : ce que laisse passer ce qu'il y a entre les pinces
    function passage() {
      var o = objet(etat.objet);
      if (!o) return 'non';
      if (o.cle === 'interrupteur') return etat.ferme ? 'bon' : 'non';
      if (o.cle === 'diode') return etat.sens > 0 ? 'bon' : 'non';
      if (o.cle === 'cable') return etat.cuivre ? 'bon' : 'non';   // les pinces touchent le cuivre, ou seulement la gaine
      return o.c;
    }
    function maj(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
    function bilan() {
      var o = objet(etat.objet), p = passage();
      if (!o) return 'Choisis un objet à placer entre les deux pinces.';
      if (o.cle === 'interrupteur') return etat.ferme ? 'Interrupteur fermé : ses lames de métal se touchent, le courant passe.'
                                                     : 'Interrupteur ouvert : de l\'air sépare ses lames, le courant ne passe pas.';
      if (o.cle === 'diode') return etat.sens > 0 ? 'Sens passant : la diode laisse passer le courant, comme un interrupteur fermé.'
                                                  : 'Sens bloquant : la diode arrête le courant, comme un interrupteur ouvert.';
      if (o.cle === 'cable') return etat.cuivre ? 'Pinces sur le cuivre : le courant passe par le cuivre, la lampe brille.'
                                                : 'Pinces sur la gaine : le plastique arrête le courant, la lampe reste éteinte.';
      if (p === 'bon') return 'La lampe brille : ' + o.matiere + ' est un conducteur.';
      if (p === 'faible') return 'La lampe brille faiblement : ' + o.matiere + ' conduit le courant, moins bien qu\'un métal.';
      return 'La lampe reste éteinte : ' + o.matiere + ' est un isolant.';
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
    // une forme dont les sommets sont recalculés à chaque mise à jour ; rien à dessiner : un seul NaN
    function forme(sommets, attrs) {
      var o = { strokeColor: ENCRE, strokeWidth: 1.5, fillColor: '#fff', fillOpacity: 1, fixed: true, highlight: false, transitionDuration: 0, layer: 4 };
      for (var k in attrs) o[k] = attrs[k];
      var cv = board.create('curve', [[0], [0]], o);
      cv.updateDataArray = function () {
        var p = sommets() || [];
        this.dataX = p.length ? p.map(function (q) { return q[0]; }) : [NaN];
        this.dataY = p.length ? p.map(function (q) { return q[1]; }) : [NaN];
      };
      return cv;
    }
    function rect(x1, y1, x2, y2) { return [[x1, y1], [x2, y1], [x2, y2], [x1, y2], [x1, y1]]; }
    function est(f) { var o = objet(etat.objet); return !!o && o.forme === f; }

    // --- Le circuit fixe : la pile, la lampe témoin, les fils jusqu'aux pinces ---
    var Lfixe = MathsCircuit.calques();
    trace(Lfixe, { t: 'gen', pol: 1 }, X1, YT, X1, YB);
    trace(Lfixe, { t: 'lampe' }, X1, YT, X2, YT);
    trace(Lfixe, { t: 'fil' }, X2, YT, X2, YB);
    trace(Lfixe, { t: 'fil' }, X2, YB, PD, YB);
    trace(Lfixe, { t: 'fil' }, PG, YB, X1, YB);
    var lueur = board.create('point', [XL, YT], { name: '', size: 26, fillColor: '#fde047', fillOpacity: 0.8, strokeWidth: 0, strokeColor: '#fde047', fixed: true, withLabel: false, showInfobox: false, highlight: false, transitionDuration: 0, layer: 3, visible: false });
    lueur.mvRole = 'lueur';
    MathsCircuit.courbes(board, function () { return Lfixe; });
    texte(X1 + 16, (YT + YB) / 2 + 15, '+', ENCRE, 13); texte(X1 + 16, (YT + YB) / 2 - 15, '−', ENCRE, 13);
    texte(X1 - 16, (YT + YB) / 2, '4,5 V', '#334155', 12, { anchorX: 'right' });
    texte(XL, YT + 30, 'lampe témoin', '#475569', 11.5, { cssStyle: 'font-weight:400;white-space:nowrap;pointer-events:none' });
    [PG, PD].forEach(function (x, i) {
      var d = i ? 1 : -1;                                 // une pince : un bec sombre tourné vers l'objet
      board.create('curve', [[x + 12 * d, x - 6 * d, x - 6 * d, x + 12 * d], [YB + 7, YB + 3, YB - 3, YB - 7]], { strokeColor: '#b91c1c', strokeWidth: 1.5, fillColor: '#ef4444', fillOpacity: 1, fixed: true, highlight: false, layer: 6 });
    });
    texte((PG + X1) / 2 + 20, YB - 16, 'pince', '#94a3b8', 10.5, { cssStyle: 'font-weight:400;pointer-events:none' });
    texte((PD + X2) / 2 - 20, YB - 16, 'pince', '#94a3b8', 10.5, { cssStyle: 'font-weight:400;pointer-events:none' });

    // --- L'objet entre les pinces --------------------------------------------
    var barre = forme(function () { var o = objet(etat.objet); return est('barre') ? rect(PG - 4, YB - o.h, PD + 4, YB + o.h) : null; }, {});
    barre.mvRole = 'barre';
    // le bécher : ses parois, le liquide, deux électrodes qui y plongent
    var liquide = forme(function () { return est('becher') ? rect(268, YB - 62, 372, YB - 6) : null; }, { strokeWidth: 0 });
    forme(function () { return est('becher') ? [[266, YB + 12], [266, YB - 64], [374, YB - 64], [374, YB + 12]] : null; }, { fillOpacity: 0, strokeWidth: 2.5, strokeColor: '#64748b', layer: 5 });
    forme(function () { return est('becher') ? [[PG, YB], [292, YB], [292, YB - 48], [NaN, NaN], [PD, YB], [348, YB], [348, YB - 48]] : null; }, { fillOpacity: 0, strokeWidth: 3, strokeColor: '#475569', layer: 5 });
    // l'interrupteur « en vrai » : un socle de plastique, deux plots de métal, une lame qui pivote
    forme(function () { return est('interrupteur') ? rect(262, YB - 18, 378, YB - 7) : null; }, { fillColor: '#cbd5e1', strokeColor: '#94a3b8' });
    forme(function () { return est('interrupteur') ? rect(PG, YB - 4, 286, YB + 4).concat([[NaN, NaN]], rect(354, YB - 4, PD, YB + 4)) : null; }, { fillColor: '#c2703d', strokeColor: '#8a4a22' });
    var lame = forme(function () {
      if (!est('interrupteur')) return null;
      var a = etat.ferme ? 0 : 0.5;
      return [[282, YB], [282 + 76 * Math.cos(a), YB + 76 * Math.sin(a)]];
    }, { strokeColor: '#c2703d', strokeWidth: 7, lineCap: 'round', fillOpacity: 0, layer: 6 });
    lame.mvRole = 'lame';
    // la diode « en vrai » : un petit cylindre noir, un anneau clair du côté où pointe le triangle
    forme(function () { return est('diode') ? [[PG, YB], [292, YB], [NaN, NaN], [348, YB], [PD, YB]] : null; }, { fillOpacity: 0, strokeWidth: 2.5, strokeColor: '#64748b' });
    forme(function () { return est('diode') ? rect(292, YB - 11, 348, YB + 11) : null; }, { fillColor: '#1f2937', strokeColor: '#111827', layer: 5 });
    var anneau = forme(function () { if (!est('diode')) return null; var x = etat.sens > 0 ? 298 : 334; return rect(x, YB - 11, x + 8, YB + 11); }, { fillColor: '#e5e7eb', strokeWidth: 0, layer: 6 });
    anneau.mvRole = 'anneau';

    // le câble « en vrai » : une âme de cuivre, une gaine de plastique de couleur. Pinces sur le cuivre : les
    // deux bouts sont dénudés jusqu'aux pinces. Pinces sur la gaine : elle court d'une pince à l'autre.
    var XG1 = 268, XG2 = 372;
    var ame = forme(function () { return est('cable') ? rect(PG - 4, YB - 3, PD + 4, YB + 3) : null; }, { fillColor: '#c2703d', strokeColor: '#8a4a22' });
    ame.mvRole = 'ame';
    var gaine = forme(function () { if (!est('cable')) return null; return etat.cuivre ? rect(XG1, YB - 10, XG2, YB + 10) : rect(PG - 8, YB - 10, PD + 8, YB + 10); },
      { fillColor: '#2563eb', strokeColor: '#1e3a8a', layer: 5 });
    gaine.mvRole = 'gaine';
    // le cuivre continue sous la gaine : un filet clair le rappelle
    forme(function () { return est('cable') ? [[etat.cuivre ? XG1 : PG - 8, YB], [etat.cuivre ? XG2 : PD + 8, YB]] : null; }, { fillOpacity: 0, strokeColor: '#fdba74', strokeWidth: 1.5, dash: 2, layer: 6 });
    var labGaine = texte(XL, YB + 24, 'gaine de plastique : isolant', '#1e3a8a', 11, { cssStyle: 'font-weight:700;white-space:nowrap;pointer-events:none' });
    var labAme = texte(XL, YB - 24, 'cuivre, au centre : conducteur', '#8a4a22', 11, { cssStyle: 'font-weight:700;white-space:nowrap;pointer-events:none' });

    var labAir = texte(XL, YB, 'air', '#94a3b8', 12, { cssStyle: 'font-weight:400;font-style:italic;pointer-events:none' });
    var labAirInt = texte(352, YB + 20, 'air', '#94a3b8', 11, { cssStyle: 'font-weight:400;font-style:italic;pointer-events:none' });
    var labGeste = texte(XL, YB + 58, function () { return est('cable') ? 'clique sur le câble pour déplacer les pinces : sur le cuivre ou sur la gaine' : est('diode') ? 'clique sur la diode pour la retourner' : 'clique sur l\'interrupteur pour l\'ouvrir ou le fermer'; }, '#64748b', 11, { cssStyle: 'font-weight:400;white-space:nowrap;pointer-events:none' });
    var labObjet = texte(XL, 446, function () { var o = objet(etat.objet); return o ? 'Entre les pinces : ' + o.nom : 'Entre les pinces : rien pour l\'instant'; }, ENCRE, 14);
    labObjet.mvRole = 'objet';
    var labFamille = texte(XL, 424, function () { var o = objet(etat.objet); return est('cable') ? 'Du cuivre au centre, une gaine de plastique de couleur autour.' : o && o.famille ? maj(o.matiere) + ', c\'est ' + o.famille + '.' : ''; }, '#64748b', 11.5, { cssStyle: 'font-weight:400;white-space:nowrap;pointer-events:none' });

    // --- Le symbole, pour l'interrupteur et la diode ----------------------------
    var Lsym = MathsCircuit.calques();
    MathsCircuit.courbes(board, function () { return Lsym; });
    var labSymbole = texte(232, YS, 'Son symbole :', '#475569', 12, { anchorX: 'right', cssStyle: 'font-weight:400;white-space:nowrap;pointer-events:none' });
    var labSens = texte(408, YS, function () {
      return est('diode') ? (etat.sens > 0 ? 'sens passant' : 'sens bloquant') : (etat.ferme ? 'fermé' : 'ouvert');
    }, ENCRE, 12, { anchorX: 'left' });
    labSens.mvRole = 'sens';
    var labCourant = texte(XL, YS - 26, 'sens du courant (du + vers le −)  ←', '#94a3b8', 10.5, { cssStyle: 'font-weight:400;white-space:nowrap;pointer-events:none' });

    var labBilan = texte(XL, 28, bilan, ENCRE, 13.5);
    labBilan.mvRole = 'bilan';

    // --- Les électrons : de la borne − vers la borne +, tout autour de la boucle --
    var COINS = [[X1, YB], [X2, YB], [X2, YT], [X1, YT]], TOUR = 2 * (X2 - X1) + 2 * (YT - YB), N_E = 18, posE = [];
    function sur(d) {                                       // le point à la distance d de la borne −, en tournant
      d = ((d % TOUR) + TOUR) % TOUR;
      for (var i = 0; i < 4; i++) {
        var a = COINS[i], b2 = COINS[(i + 1) % 4], l = Math.abs(b2[0] - a[0]) + Math.abs(b2[1] - a[1]);
        if (d <= l) return [a[0] + (b2[0] - a[0]) * d / l, a[1] + (b2[1] - a[1]) * d / l];
        d -= l;
      }
      return COINS[0];
    }
    var ELECTRONS = [];
    for (var k = 0; k < N_E; k++) (function (i) {
      posE.push(sur(i * TOUR / N_E));
      function X() { return posE[i][0]; }
      function Y() { return posE[i][1]; }
      var commun = { name: '', fixed: true, withLabel: false, showInfobox: false, highlight: false, transitionDuration: 0, visible: false };
      var halo = board.create('point', [X, Y], JXG.merge({ size: 8, fillColor: '#fde047', fillOpacity: 0.4, strokeWidth: 0, strokeColor: '#fde047', layer: 7 }, commun));
      var boule = board.create('point', [X, Y], JXG.merge({ size: 3.5, fillColor: '#facc15', strokeColor: '#ca8a04', strokeWidth: 1, layer: 8 }, commun));
      halo.mvRole = 'halo'; boule.mvRole = 'electron';
      ELECTRONS.push({ halo: halo, boule: boule });
    })(k);

    function refresh() {
      var o = objet(etat.objet), p = passage(), special = !!o && o.special;
      // l'objet
      if (o && o.fond) { attr(barre, 'fillColor', o.fond); attr(barre, 'strokeColor', o.bord); attr(liquide, 'fillColor', o.fond); }
      show(labAir, !!o && o.forme === 'vide'); show(labAirInt, est('interrupteur') && !etat.ferme);
      show(labGeste, special);
      // son symbole
      Lsym = MathsCircuit.calques();
      if (est('interrupteur')) trace(Lsym, { t: 'int', ferme: etat.ferme }, 250, YS, 390, YS);
      if (est('diode')) trace(Lsym, { t: 'diode', pol: etat.sens }, 390, YS, 250, YS);
      var symbole = est('interrupteur') || est('diode');
      show(labSymbole, symbole); show(labSens, symbole); show(labCourant, est('diode'));
      show(labGaine, est('cable')); show(labAme, est('cable'));
      attr(labSens, 'color', p === 'bon' ? '#15803d' : '#b91c1c');
      // la lampe témoin
      show(lueur, p !== 'non');
      attr(lueur, 'size', p === 'bon' ? 27 : 17); attr(lueur, 'fillOpacity', p === 'bon' ? 0.8 : 0.35);
      // les électrons : dans l'eau salée, ce ne sont pas eux qui portent le courant — on ne les montre pas dans le liquide
      var v = p === 'bon' ? 90 : 32;
      ELECTRONS.forEach(function (el, i) {
        var q = sur(i * TOUR / N_E + v * temps);
        posE[i] = q;
        var dansLiquide = est('becher') && q[1] === YB && q[0] > 262 && q[0] < 378;
        show(el.boule, p !== 'non' && !dansLiquide); show(el.halo, p !== 'non' && !dansLiquide);
      });
      board.update();
    }

    /* ================================================================== */
    /* Les gestes                                                          */
    /* ================================================================== */
    function choisir(cle) {
      etat.objet = cle;
      var o = objet(cle);
      if (o && !o.special) etat.testes[cle] = true;
      if (cle === 'interrupteur') etat.vuInt = true;
      if (cle === 'diode') etat.vuDiode = true;
      if (cle === 'cable') { etat.vuCable = true; etat.cuivre = true; }
      temps = 0;
      ecrirePanneau(); refresh();
    }
    function basculer() {
      if (est('interrupteur')) etat.ferme = !etat.ferme;
      else if (est('diode')) etat.sens = -etat.sens;
      else if (est('cable')) etat.cuivre = !etat.cuivre;
      else return;
      temps = 0;
      ecrirePanneau(); refresh();
    }
    function clic(x, y) { if (x > PG - 10 && x < PD + 10 && y > YB - 30 && y < YB + 50) basculer(); }
    function position(ev) {
      var pos = board.getMousePosition(ev, ev && ev[JXG.touchProperty] ? 0 : undefined);
      var co = new JXG.Coords(JXG.COORDS_BY_SCREEN, pos, board);
      return [co.usrCoords[1], co.usrCoords[2]];
    }
    board.on('down', function (ev) { var q = position(ev); clic(q[0], q[1]); });
    function tic() { if (passage() === 'non') return; temps += 0.04; refresh(); }
    if (typeof setInterval === 'function') {
      var horloge = setInterval(function () { try { tic(); } catch (err) { clearInterval(horloge); } }, 40);
      mv.onCleanup(function () { clearInterval(horloge); });
    }

    /* ================================================================== */
    /* Les objets à choisir, et le tableau des résultats                    */
    /* ================================================================== */
    var rangee = document.createElement('div');
    rangee.className = 'ineq-presets conducteurs-objets';
    var intitule = document.createElement('span');
    intitule.textContent = 'Objet à tester :';
    intitule.style.cssText = 'align-self:center;font-size:.85rem;color:#64748b;margin-right:.2rem';
    rangee.appendChild(intitule);
    var PUCES = OBJETS.map(function (o) {
      var bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'ineq-preset conducteurs-objet'; bt.textContent = o.puce; bt.onclick = function () { choisir(o.cle); };
      bt.setAttribute('data-objet', o.cle);
      rangee.appendChild(bt);
      return { cle: o.cle, bt: bt };
    });

    var panel = document.createElement('div');
    panel.className = 'props-panel conducteurs-panel';
    function b(s) { return '<strong>' + s + '</strong>'; }
    function ecrirePanneau() {
      PUCES.forEach(function (p) { p.bt.className = 'ineq-preset conducteurs-objet' + (p.cle === etat.objet ? ' active' : ''); });
      var cond = MATIERES.filter(function (o) { return etat.testes[o.cle] && o.c !== 'non'; });
      var isol = MATIERES.filter(function (o) { return etat.testes[o.cle] && o.c === 'non'; });
      var reste = MATIERES.length - cond.length - isol.length;
      function colonne(titre, couleur, l) {
        return '<div style="flex:1;min-width:11rem"><div style="font-weight:700;color:' + couleur + ';border-bottom:2px solid ' + couleur + ';padding-bottom:.15rem;margin-bottom:.25rem">' + titre + '</div>' +
               (l.length ? l.map(function (o) { return '<div>' + maj(o.matiere.replace(/^(le |la |l\')/, '')) + (o.c === 'faible' ? ' <span style="color:#64748b">(faiblement)</span>' : '') + '</div>'; }).join('') : '<div style="color:#94a3b8">—</div>') + '</div>';
      }
      var h = '<div class="props-label">Ton tableau de résultats</div>' +
              '<div class="conducteurs-tableau" style="display:flex;gap:1.2rem;flex-wrap:wrap;margin:.3rem 0 .4rem">' +
              colonne('Conducteurs — la lampe brille', '#15803d', cond) + colonne('Isolants — la lampe reste éteinte', '#b91c1c', isol) + '</div>';
      if (reste) h += '<p style="margin:.2rem 0;color:#64748b">Il te reste ' + reste + ' objet' + (reste > 1 ? 's' : '') + ' à tester.</p>';
      else h += '<p style="margin:.2rem 0">' + b('Bilan.') + ' Les trois métaux sont conducteurs — c\'est vrai de ' + b('tous les métaux') + ' — et le graphite aussi. ' +
                'Le plastique, le verre, le bois sec, le papier et l\'air sont des isolants. L\'eau conduit quand elle est salée.</p>';
      var lignes = [];
      if (etat.vuInt) lignes.push(b('L\'interrupteur') + ' n\'est ni conducteur ni isolant une fois pour toutes. ' + b('Fermé') + ', ses lames de métal se touchent : il se comporte comme un ' +
        b('conducteur') + '. ' + b('Ouvert') + ', de l\'air les sépare : il se comporte comme un ' + b('isolant') + '.' + (est('interrupteur') ? ' En ce moment : ' + b(etat.ferme ? 'fermé' : 'ouvert') + '.' : ''));
      if (etat.vuDiode) lignes.push(b('La diode') + ' ne laisse passer le courant que ' + b('dans un sens') + '. Quand la pointe du triangle de son symbole suit le courant (du + vers le −), ' +
        'c\'est le ' + b('sens passant') + ' : elle se comporte comme un interrupteur fermé. Retournée, c\'est le ' + b('sens bloquant') + ' : comme un interrupteur ouvert.' +
        (est('diode') ? ' En ce moment : ' + b(etat.sens > 0 ? 'sens passant' : 'sens bloquant') + '.' : ''));
      if (!lignes.length) lignes.push('Essaie aussi l\'' + b('interrupteur') + ' et la ' + b('diode') + ' : conducteurs ou isolants ?');
      h += '<div class="props-label">Deux cas particuliers</div><ul class="props-list">' + lignes.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      h += '<div class="props-label">Le câble électrique</div>';
      if (!etat.vuCable) h += '<p style="margin:.2rem 0">Essaie aussi le ' + b('câble électrique') + ' : pourquoi du cuivre, et pourquoi une gaine de plastique autour ?</p>';
      else h += '<p style="margin:.2rem 0" class="conducteurs-cable">Un câble réunit un conducteur et un isolant. ' + b('Au centre, du cuivre') + ' : c\'est un métal, un très bon ' + b('conducteur') +
                ', le courant y passe comme on l\'espère. ' + b('Autour, une gaine de plastique de couleur') + ' : c\'est un ' + b('isolant') + ', le courant reste dans le cuivre et ' +
                b('on peut toucher le câble sans danger') + '. La couleur sert à reconnaître les fils.' +
                (est('cable') ? ' En ce moment : ' + b(etat.cuivre ? 'pinces sur le cuivre, la lampe brille' : 'pinces sur la gaine, la lampe reste éteinte') + '.' : '') +
                ' Attention : si la gaine est abîmée et que le cuivre apparaît, le câble devient dangereux.</p>';
      panel.innerHTML = h;
    }

    // pour les contrôles : jouer un clic sans souris, lire l'état
    board.mvConducteurs = { clic: clic, tic: tic, objets: OBJETS, passage: passage, etat: function () { return etat; }, zone: [XL, YB] };

    mv.extras.appendChild(rangee);
    mv.addControls([
      { type: 'button', id: 'interrupteur', label: 'Ouvrir / fermer l\'interrupteur', onClick: function () { if (!est('interrupteur')) choisir('interrupteur'); else basculer(); } },
      { type: 'button', id: 'diode', label: 'Retourner la diode', onClick: function () { if (!est('diode')) choisir('diode'); else basculer(); } },
      { type: 'button', id: 'cable', label: 'Câble : pinces sur le cuivre / sur la gaine', onClick: function () { if (!est('cable')) choisir('cable'); else basculer(); } },
      { type: 'button', id: 'vider', label: 'Vider le tableau', onClick: function () { etat.testes = {}; etat.vuInt = false; etat.vuDiode = false; etat.vuCable = false; etat.objet = null; ecrirePanneau(); refresh(); } }
    ]);
    mv.extras.appendChild(panel);
    ecrirePanneau(); refresh();
  }
});
