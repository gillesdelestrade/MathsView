/*
 * Le circuit en dérivation (5ème, physique-chimie).
 *
 * Dans un circuit avec dérivation, le courant a PLUSIEURS chemins : le
 * circuit se sépare en un nœud et se rejoint en un autre. Entre les deux
 * nœuds, des branches : la branche principale (celle du générateur) et les
 * branches dérivées. Trois choses à voir dans l'atelier :
 *
 *  1. Chaque branche dérivée forme sa propre boucle avec le générateur et
 *     reçoit toute sa tension : deux lampes 4,5 V en dérivation sur une pile
 *     4,5 V brillent normalement toutes les deux.
 *  2. Les branches sont indépendantes : une lampe enlevée ou grillée, un
 *     interrupteur ouvert dans une branche, et les autres continuent.
 *  3. Un interrupteur dans la branche principale commande tout. Et dans
 *     cette branche, les électrons vont plus vite : les courants s'ajoutent.
 *
 * L'atelier (banque, grille, calcul, électrons, analyse « série ou
 * dérivation ? » avec les nœuds nommés A, B…) vit dans js/circuit-atelier.js.
 */
MathsView.register({
  id: 'circuit-derivation',
  title: 'Le circuit en dérivation',
  level: '5eme',
  matiere: 'pc',
  exercices: ['pc-circuit-derivation'],
  category: 'energie',
  subcategory: 'Circuits électriques',
  theme: 'Plusieurs boucles : nœuds, branche principale et branches dérivées — chaque récepteur fonctionne indépendamment des autres',
  description:
    'Dans un circuit <strong>avec dérivation</strong>, le circuit se sépare en un <strong>nœud</strong> (un gros point sur le ' +
    'schéma) et se rejoint en un autre. Entre les nœuds, les <strong>branches</strong> : la <strong>branche principale</strong>, ' +
    'celle du générateur, et les <strong>branches dérivées</strong>.' +
    '<br><strong>Observe.</strong> Deux lampes en dérivation brillent <strong>toutes les deux normalement</strong> : chacune ' +
    'forme sa propre boucle avec la pile. Ouvre l\'interrupteur d\'une branche, ou <strong>enlève une lampe avec la ' +
    'gomme</strong> : l\'autre reste allumée. Regarde aussi la vitesse des électrons dans la branche principale.' +
    '<br><strong>Construis.</strong> Ajoute une branche, un moteur, un interrupteur… Le panneau sous la figure compte les ' +
    'nœuds et décrit chaque branche.' +
    '<br><strong>Deux nouveaux dipôles</strong> dans la banque : la <strong>résistance</strong>, qui limite le courant, et la ' +
    '<strong>DEL</strong> (LED), qui ne laisse passer le courant que dans un sens. Dans sa branche, la DEL a besoin d\'une résistance.',
  notes:
    '<ul>' +
    '<li><strong>Un nœud</strong> est un point du circuit où se rejoignent au moins trois fils. Sur un schéma, on le marque ' +
    'd\'un gros point.</li>' +
    '<li><strong>Une branche</strong> est une portion de circuit entre deux nœuds. La <strong>branche principale</strong> ' +
    'contient le générateur ; les autres sont les <strong>branches dérivées</strong>.</li>' +
    '<li><strong>Chaque branche dérivée forme une boucle avec le générateur</strong> : elle reçoit toute sa tension. Les ' +
    'lampes brillent comme si elles étaient seules.</li>' +
    '<li><strong>Les branches sont indépendantes</strong> : si une lampe est enlevée ou grillée, les autres continuent de ' +
    'fonctionner. C\'est pour cela que les appareils de la maison sont branchés en dérivation.</li>' +
    '<li><strong>L\'interrupteur</strong> : dans une branche dérivée, il ne commande que cette branche ; dans la branche ' +
    'principale, il commande tout le circuit.</li>' +
    '<li><strong>Dans la branche principale</strong>, le courant est plus fort : il est la somme des courants des branches ' +
    'dérivées. Trop de récepteurs en dérivation, et le générateur (ou la prise) est surchargé.</li>' +
    '<li><strong>La résistance</strong> (ou conducteur ohmique, un rectangle sur le schéma) <strong>limite le courant</strong>. ' +
    'Sa valeur se mesure en ohms (Ω) : plus elle est grande, plus le courant est faible.</li>' +
    '<li><strong>La DEL</strong> (diode électroluminescente, ou LED : un triangle contre une barre) ne laisse passer le courant que ' +
    '<strong>dans un sens</strong>, celui de la pointe du triangle. À l\'envers, elle bloque tout.</li>' +
    '<li><strong>Une DEL se protège</strong> par une résistance placée <strong>dans sa branche</strong>, en série avec elle. ' +
    'Si elle grille, seule sa branche s\'arrête.</li>' +
    '<li><strong>Attention au court-circuit</strong> : une branche faite d\'un fil seul relie directement les deux bornes ' +
    'du générateur.</li>' +
    '</ul>',
  board: {
    boundingbox: [0, 480, 640, 0], keepaspectratio: false,
    axis: false, grid: false, showNavigation: false,
    pan: { enabled: false }, zoom: { enabled: false, wheel: false, pinch: false }
  },

  /* La fiche bristol à recopier (voir js/fiches.js). */
  fiche: {
    titre: 'Le circuit en dérivation',
    figures: [{
      legende: 'Deux nœuds A et B, trois branches.',
      boundingbox: [0, 210, 320, 0],
      keepaspectratio: false,
      largeur: 66, hauteur: 44,
      dessine: function (board) {
        var L = MathsCircuit.calques(), trace = MathsCircuit.trace, ENCRE = MathsCircuit.ENCRE;
        var X1 = 50, XA = 160, X2 = 270, Y1 = 45, Y2 = 165;
        trace(L, { t: 'gen', pol: 1 }, X1, Y2, X1, Y1);
        trace(L, { t: 'fil' }, X1, Y2, X2, Y2); trace(L, { t: 'fil' }, X1, Y1, X2, Y1);
        trace(L, { t: 'lampe' }, XA, Y2, XA, Y1); trace(L, { t: 'lampe' }, X2, Y2, X2, Y1);
        MathsCircuit.courbes(board, function () { return L; });
        function t(x, y, txt, opts) {
          var o = { anchorX: 'middle', anchorY: 'middle', fontSize: 9, color: '#475569', fixed: true, highlight: false };
          for (var k in (opts || {})) o[k] = opts[k];
          board.create('text', [x, y, txt], o);
        }
        [[XA, Y2, 'A'], [XA, Y1, 'B']].forEach(function (n) {
          board.create('point', [n[0], n[1]], { name: '', size: 3, fillColor: ENCRE, strokeColor: ENCRE, fixed: true, withLabel: false, showInfobox: false, highlight: false });
          t(n[0] + 12, n[1] + (n[2] === 'A' ? 14 : -14), n[2], { fontSize: 10, color: '#7c3aed', cssStyle: 'font-weight:800' });
        });
        t(X1 + 12, 118, '+', { fontSize: 11, color: ENCRE });
        t(XA + 26, 105, 'L₁'); t(X2 + 26, 105, 'L₂');
      }
    }],
    points: [
      'Un <b>nœud</b> : un point où se rejoignent au moins trois fils. Une <b>branche</b> : entre deux nœuds.',
      '<b>Branche principale</b> : celle du générateur. Les autres : <b>branches dérivées</b>.',
      'Chaque branche dérivée forme une boucle avec le générateur : les lampes brillent <b>normalement</b>.',
      'Les branches sont <b>indépendantes</b> : une lampe grillée, les autres continuent.',
      'Interrupteur dans une branche dérivée : il ne commande qu\'elle. Dans la principale : tout.',
      'Une <b>DEL</b> ne laisse passer le courant que dans un sens : on la protège par une <b>résistance</b> dans sa branche.'
    ],
    exemples: [
      'Pile 4,5 V et deux lampes 4,5 V en dérivation : les deux brillent normalement.',
      'À la maison, les appareils sont en dérivation : éteindre une lampe n\'éteint pas les autres.'
    ]
  },

  setup: function (board, mv) {
    var lampe = ['lampe', 4.5];
    MathsCircuit.atelier(board, mv, {
      structure: 'derivation',
      outils: ['del', 'res'],
      exemples: [
        { nom: 'Deux lampes', derivation: { gen: 4.5, branches: [{ rec: lampe }, { rec: lampe }] } },
        { nom: 'Un interrupteur par branche', derivation: { gen: 4.5, branches: [{ rec: lampe, int: true }, { rec: lampe, int: false }] } },
        { nom: 'Interrupteur principal', derivation: { gen: 4.5, principal: false, branches: [{ rec: lampe }, { rec: lampe }] } },
        { nom: 'Une lampe grillée', derivation: { gen: 4.5, branches: [{ rec: lampe }, { rec: lampe, casse: true }] } },
        { nom: 'Lampe et moteur', derivation: { gen: 4.5, branches: [{ rec: lampe, int: true }, { rec: ['moteur', 4.5], int: true }] } },
        { nom: 'Trois branches', derivation: { gen: 4.5, branches: [{ rec: lampe }, { rec: lampe }, { rec: lampe }] } },
        { nom: 'Lampe, et DEL protégée', derivation: { gen: 4.5, branches: [{ rec: lampe }, { rec: ['del'], avec: ['res', 100] }] } },
        { nom: 'Lampe, et DEL sans résistance', derivation: { gen: 4.5, principal: false, branches: [{ rec: lampe }, { rec: ['del'] }] } }
      ]
    });
  }
});
