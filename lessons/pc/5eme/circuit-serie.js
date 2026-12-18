/*
 * Le circuit en série (5ème, physique-chimie).
 *
 * Dans un circuit en série, tous les composants sont sur UNE SEULE boucle,
 * les uns à la suite des autres. Trois choses à voir dans l'atelier :
 *
 *  1. La tension du générateur se partage : deux lampes 4,5 V sur une pile
 *     4,5 V brillent faiblement, trois à peine. Avec une pile de 9 V, deux
 *     lampes 4,5 V retrouvent leur éclat normal.
 *  2. Si un récepteur est enlevé ou grillé, la boucle est ouverte : tous
 *     s'arrêtent (la guirlande dont une ampoule a claqué).
 *  3. L'interrupteur commande tout le circuit, où qu'il soit placé, et
 *     l'ordre des composants ne change rien.
 *
 * L'atelier (banque, grille, calcul, électrons, analyse « série ou
 * dérivation ? ») vit dans js/circuit-atelier.js.
 */
MathsView.register({
  id: 'circuit-serie',
  title: 'Le circuit en série',
  level: '5eme',
  matiere: 'pc',
  exercices: ['pc-circuit-serie'],
  category: 'energie',
  subcategory: 'Circuits électriques',
  theme: 'Une seule boucle : les récepteurs se partagent la tension du générateur, et si l\'un s\'arrête, tous s\'arrêtent',
  description:
    'Dans un circuit <strong>en série</strong>, tous les composants sont sur <strong>une seule boucle</strong>, les uns à la ' +
    'suite des autres : les électrons n\'ont qu\'un chemin possible.' +
    '<br><strong>Observe.</strong> Deux lampes en série sur la même pile brillent <strong>moins</strong> qu\'une seule : elles ' +
    'se partagent la tension. Essaie les exemples, puis <strong>enlève une lampe avec la gomme</strong> : que fait l\'autre ?' +
    '<br><strong>Construis.</strong> Ajoute une lampe, déplace l\'interrupteur, change la pile… Le panneau sous la figure te ' +
    'dit si ton circuit est bien en série.' +
    '<br><strong>Deux nouveaux dipôles</strong> dans la banque : la <strong>résistance</strong>, qui limite le courant, et la ' +
    '<strong>DEL</strong> (LED), qui ne laisse passer le courant que dans un sens — et qu\'il faut protéger par une résistance.',
  notes:
    '<ul>' +
    '<li><strong>En série</strong> : les composants forment une seule boucle, sans embranchement. On dit aussi ' +
    '« circuit à une seule maille ».</li>' +
    '<li><strong>La tension se partage.</strong> Plus on met de lampes en série sur la même pile, moins chacune brille. ' +
    'Deux lampes identiques reçoivent chacune la moitié de la tension du générateur.</li>' +
    '<li><strong>Pour qu\'elles brillent normalement</strong>, il faut un générateur plus fort : deux lampes de 4,5 V en ' +
    'série demandent 9 V.</li>' +
    '<li><strong>Si un récepteur est enlevé ou grillé</strong>, la boucle est ouverte : le courant ne circule plus, ' +
    '<strong>tous les autres s\'arrêtent</strong>. C\'est le défaut des vieilles guirlandes.</li>' +
    '<li><strong>L\'interrupteur</strong> commande tous les récepteurs à la fois, où qu\'il soit dans la boucle.</li>' +
    '<li><strong>L\'ordre des composants ne change rien</strong> : lampe puis moteur, ou moteur puis lampe, le ' +
    'fonctionnement est le même.</li>' +
    '<li><strong>La résistance</strong> (ou conducteur ohmique, un rectangle sur le schéma) <strong>limite le courant</strong>. ' +
    'Sa valeur se mesure en ohms (Ω) : plus elle est grande, plus le courant est faible.</li>' +
    '<li><strong>La DEL</strong> (diode électroluminescente, ou LED : un triangle contre une barre) ne laisse passer le courant que ' +
    '<strong>dans un sens</strong>, celui de la pointe du triangle. À l\'envers, elle bloque tout.</li>' +
    '<li><strong>Une DEL se protège toujours</strong> par une résistance en série : seule sur la pile, elle reçoit trop de ' +
    'courant et grille.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Le circuit en série',
    figures: [{
      legende: 'Deux lampes en série : une seule boucle.',
      boundingbox: [0, 210, 320, 0],
      keepaspectratio: false,
      largeur: 66, hauteur: 44,
      dessine: function (board) {
        var L = MathsCircuit.calques(), trace = MathsCircuit.trace, ENCRE = MathsCircuit.ENCRE;
        var X1 = 60, X2 = 260, Y1 = 55, Y2 = 160, XM = 160;
        trace(L, { t: 'gen', pol: 1 }, X1, Y2, X2, Y2);
        trace(L, { t: 'int', ferme: true }, X2, Y2, X2, Y1);
        trace(L, { t: 'lampe' }, X2, Y1, XM, Y1);
        trace(L, { t: 'lampe' }, XM, Y1, X1, Y1);
        trace(L, { t: 'fil' }, X1, Y1, X1, Y2);
        MathsCircuit.courbes(board, function () { return L; });
        function t(x, y, txt, opts) {
          var o = { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: '#475569', fixed: true, highlight: false };
          for (var k in (opts || {})) o[k] = opts[k];
          board.create('text', [x, y, txt], o);
        }
        t(XM - 22, Y2 + 13, '+', { fontSize: 11, color: ENCRE }); t(XM + 22, Y2 + 13, '−', { fontSize: 11, color: ENCRE });
        t((X1 + XM) / 2, Y1 - 28, 'L₁'); t((X2 + XM) / 2, Y1 - 28, 'L₂');
      }
    }],
    points: [
      '<b>En série</b> : tous les composants sont sur <b>une seule boucle</b>, à la suite.',
      'Les récepteurs <b>se partagent</b> la tension du générateur : plus il y a de lampes, moins elles brillent.',
      'Si un récepteur est enlevé ou grillé, la boucle est ouverte : <b>tous s\'arrêtent</b>.',
      'L\'interrupteur commande tout le circuit, <b>où qu\'il soit</b>. L\'ordre des composants ne change rien.',
      'Une <b>résistance</b> limite le courant. Une <b>DEL</b> ne le laisse passer que dans un sens ; on la protège par une résistance en série.'
    ],
    exemples: [
      'Pile 4,5 V et deux lampes 4,5 V en série : chacune reçoit environ 2,25 V et brille faiblement.',
      'Pile 9 V et deux lampes 4,5 V en série : chacune reçoit 4,5 V et brille normalement.'
    ]
  },

  setup: function (board, mv) {
    MathsCircuit.atelier(board, mv, {
      structure: 'serie',
      outils: ['del', 'res'],
      exemples: [
        { nom: 'Deux lampes', serie: { gens: [4.5], recs: [['lampe', 4.5], ['lampe', 4.5]], ferme: true } },
        { nom: 'Une seule lampe', serie: { gens: [4.5], recs: [['lampe', 4.5]], ferme: true } },
        { nom: 'Trois lampes', serie: { gens: [4.5], recs: [['lampe', 4.5], ['lampe', 4.5], ['lampe', 4.5]], ferme: true } },
        { nom: 'Deux lampes, pile de 9 V', serie: { gens: [9], recs: [['lampe', 4.5], ['lampe', 4.5]], ferme: true } },
        { nom: 'Lampe et moteur', serie: { gens: [9], recs: [['lampe', 4.5], ['moteur', 4.5]], ferme: true } },
        { nom: 'Une lampe grillée', serie: { gens: [9], recs: [['lampe', 4.5], ['lampe', 4.5]], ferme: true, casse: [1] } },
        { nom: 'Lampe et résistance', serie: { gens: [4.5], recs: [['res', 10], ['lampe', 4.5]], ferme: true } },
        { nom: 'DEL et résistance', serie: { gens: [4.5], recs: [['res', 100], ['del']], ferme: true } },
        { nom: 'DEL à l\'envers', serie: { gens: [4.5], recs: [['res', 100], ['del', -1]], ferme: true } },
        { nom: 'DEL sans résistance', serie: { gens: [4.5], recs: [['del']], ferme: false } }
      ]
    });
  }
});
