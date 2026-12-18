/*
 * Le circuit électrique (5ème, physique-chimie).
 *
 * Un atelier : on apprend les symboles normalisés (générateur, fil de
 * connexion, interrupteur, lampe, moteur) en CONSTRUISANT un circuit, et on
 * découvre que la tension du générateur doit être adaptée au récepteur.
 *
 * Tout l'atelier (la banque de composants, la grille, le calcul du circuit,
 * les électrons) vit dans js/circuit-atelier.js, partagé avec les leçons
 * « Le circuit en série » et « Le circuit en dérivation ». Cette leçon n'y
 * ajoute que ses textes, sa fiche et ses exemples.
 */
MathsView.register({
  id: 'circuit-electrique',
  title: 'Le circuit électrique',
  level: '5eme',
  matiere: 'pc',
  exercices: ['pc-circuit-electrique'],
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
        var L = MathsCircuit.calques(), trace = MathsCircuit.trace, ENCRE = MathsCircuit.ENCRE;
        var X1 = 70, X2 = 250, Y1 = 50, Y2 = 160, XM = 160, YM = 105;
        trace(L, { t: 'gen', pol: 1 }, X1, Y2, X2, Y2);
        trace(L, { t: 'int', ferme: false }, X2, Y2, X2, Y1);
        trace(L, { t: 'lampe' }, X2, Y1, XM, Y1);
        trace(L, { t: 'moteur' }, XM, Y1, X1, Y1);
        trace(L, { t: 'fil' }, X1, Y1, X1, Y2);
        MathsCircuit.courbes(board, function () { return L; });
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
    MathsCircuit.atelier(board, mv, {
      symboles: true,
      exemples: [
        { nom: 'Lampe et interrupteur', serie: { gens: [4.5], recs: [['lampe', 4.5]], ferme: false } },
        { nom: 'Un moteur', serie: { gens: [9], recs: [['moteur', 9]], ferme: true } },
        { nom: 'Pile trop faible', serie: { gens: [1.5], recs: [['lampe', 4.5]], ferme: true } },
        { nom: 'Pile trop forte', serie: { gens: [9], recs: [['lampe', 4.5]], ferme: false } },
        { nom: 'Deux piles en série', serie: { gens: [4.5, 4.5], recs: [['moteur', 9]], ferme: true } }
      ]
    });
  }
});
