/*
 * Exercices « Le circuit électrique » (5ème, physique-chimie).
 *
 * Six familles :
 *   - symbole : reconnaître un dipôle à son symbole dessiné, en QCM puis en
 *     réponse écrite ;
 *   - rôle : qui fournit l'énergie, qui ouvre le circuit, qui la convertit ?
 *   - boucle : un circuit simple dessiné — le récepteur fonctionne-t-il ?
 *     (interrupteur ouvert ou fermé, lampe grillée) ;
 *   - compter : combien de récepteurs sur ce schéma ?
 *   - tension : la pile est-elle adaptée à la lampe ou au moteur ? Normal,
 *     faible, ou risque de griller ; et choisir la bonne pile ;
 *   - vrai ou faux : la boucle fermée, le sens du courant, le court-circuit.
 *
 * Les schémas viennent de exos/pc/5eme/circuit-outils.js ; le contrôle les
 * relit et refait le raisonnement à côté.
 */
(function () {
  'use strict';
  var O = ExosOutils, C = ExosCircuit;

  var DIPOLES = [
    { c: { t: 'gen' }, nom: 'un générateur (une pile)', ecrit: ['générateur', 'un générateur', 'le générateur', 'pile', 'une pile', 'la pile', 'generateur'], aide: 'Deux traits parallèles : le grand trait fin est la borne +, le petit trait épais la borne −.' },
    { c: { t: 'lampe' }, nom: 'une lampe', ecrit: ['lampe', 'une lampe', 'la lampe', 'ampoule', 'une ampoule'], aide: 'Un cercle barré d\'une croix.' },
    { c: { t: 'moteur' }, nom: 'un moteur', ecrit: ['moteur', 'un moteur', 'le moteur'], aide: 'Un cercle avec la lettre M.' },
    { c: { t: 'int', ferme: false }, nom: 'un interrupteur ouvert', ecrit: ['interrupteur ouvert', 'un interrupteur ouvert', 'interrupteur', 'un interrupteur'], aide: 'Deux points et un levier relevé : le circuit est coupé.' },
    { c: { t: 'int', ferme: true }, nom: 'un interrupteur fermé', ecrit: ['interrupteur fermé', 'un interrupteur fermé', 'interrupteur', 'un interrupteur', 'interrupteur ferme'], aide: 'Deux points reliés par le levier : le courant passe.' }
  ];
  function symbole(rnd, palier) {
    var d = rnd.choix(DIPOLES), fig = C.symbole(d.c);
    var etapes = [d.aide, 'C\'est le symbole d\'<b>' + d.nom + '</b>.'];
    if (palier >= 3) {
      return { famille: 'symbole-texte', enonce: fig + '<p>Quel dipôle ce symbole représente-t-il ? Écris son nom.</p>', type: 'texte', reponse: d.ecrit, etapes: etapes,
               indices: ['Générateur, lampe, moteur ou interrupteur ?'], duree: 30 };
    }
    var choix = rnd.melange(DIPOLES.map(function (x) { return x.nom; }).filter(function (n) { return n !== d.nom; })).slice(0, 3).concat([d.nom]);
    choix = rnd.melange(choix);
    return { famille: 'symbole-qcm', enonce: fig + '<p>Quel dipôle ce symbole représente-t-il ?</p>', type: 'qcm', choix: choix, correct: choix.indexOf(d.nom), etapes: etapes,
             indices: ['Un cercle avec une croix, un cercle avec un M, deux traits parallèles, ou deux points et un levier ?'], duree: 25 };
  }

  var ROLES = [
    { q: 'Quel dipôle <b>fournit l\'énergie électrique</b> au circuit ?', rep: 'le générateur', why: 'Le générateur (pile, batterie…) fournit l\'énergie électrique : sans lui, aucun courant.' },
    { q: 'Quel dipôle permet d\'<b>ouvrir ou de fermer</b> le circuit ?', rep: 'l\'interrupteur', why: 'L\'interrupteur commande le circuit : fermé, le courant passe ; ouvert, il ne passe plus.' },
    { q: 'Quel dipôle convertit l\'énergie électrique en <b>lumière</b> ?', rep: 'la lampe', why: 'La lampe est un récepteur : elle convertit l\'énergie électrique en lumière (et en chaleur).' },
    { q: 'Quel dipôle convertit l\'énergie électrique en <b>mouvement</b> ?', rep: 'le moteur', why: 'Le moteur est un récepteur : il convertit l\'énergie électrique en mouvement.' },
    { q: 'Qu\'est-ce qui <b>relie les dipôles</b> entre eux ?', rep: 'les fils de connexion', why: 'Les fils de connexion conduisent le courant d\'un dipôle au suivant.' },
    { q: 'La lampe et le moteur reçoivent l\'énergie électrique et la convertissent. Ce sont des…', rep: 'récepteurs', autres: ['générateurs', 'interrupteurs', 'fils de connexion'], why: 'Un récepteur reçoit l\'énergie électrique et la convertit : lumière pour la lampe, mouvement pour le moteur.' }
  ];
  var TOUS = ['le générateur', 'l\'interrupteur', 'la lampe', 'le moteur', 'les fils de connexion'];
  function role(rnd) {
    var r = rnd.choix(ROLES);
    var autres = r.autres || rnd.melange(TOUS.filter(function (x) { return x !== r.rep; })).slice(0, 3);
    var choix = rnd.melange([r.rep].concat(autres));
    return { famille: 'role', enonce: '<p>' + r.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(r.rep),
             etapes: [r.why, 'Réponse : <b>' + r.rep + '</b>.'], indices: ['Générateur : il donne. Récepteur : il reçoit. Interrupteur : il commande.'], duree: 30 };
  }

  /* Un circuit simple dessiné : le récepteur fonctionne-t-il ? */
  function boucle(rnd, palier) {
    var moteur = rnd.booleen(0.35), rec = moteur ? { t: 'moteur', nom: 'M' } : { t: 'lampe', nom: 'L' };
    var cas = palier >= 2 ? rnd.choix(['ferme', 'ouvert', 'ouvert', 'grille', 'ferme']) : rnd.choix(['ferme', 'ouvert']);
    if (cas === 'grille' && moteur) cas = 'ouvert';
    if (cas === 'grille') rec.grille = true;
    var inter = { t: 'int', ferme: cas !== 'ouvert' };
    var comps = rnd.booleen(0.5) ? [inter, rec] : [rec, inter];
    var d = { gen: 4.5, boucle: comps }, oui = C.passe(comps);
    var sujet = moteur ? 'Le moteur tourne' : 'La lampe brille';
    return { famille: 'boucle-' + cas, enonce: C.schema(d) + '<p>Vrai ou faux : dans ce circuit, ' + sujet.charAt(0).toLowerCase() + sujet.slice(1) + '.</p>', type: 'vraifaux', correct: oui ? 0 : 1,
             etapes: [oui ? 'L\'interrupteur est fermé : la boucle est <b>fermée</b>, du + au − du générateur.' : 'Ici, ' + C.coupure(comps) + ' : la boucle est <b>ouverte</b>, le courant ne peut pas circuler.',
                      'Donc c\'est <b>' + (oui ? 'vrai' : 'faux') + '</b>' + (oui ? ' : le courant traverse ' + (moteur ? 'le moteur.' : 'la lampe.') : '.')],
             indices: ['Le courant ne circule que dans une boucle fermée, sans aucune coupure.'], duree: 35 };
  }

  function compter(rnd, palier) {
    var n = rnd.entier(1, palier >= 3 ? 4 : 3), comps = [], nl = 0;
    for (var i = 0; i < n; i++) {
      if (rnd.booleen(0.3) && !comps.some(function (c) { return c.t === 'moteur'; })) comps.push({ t: 'moteur', nom: 'M' });
      else comps.push({ t: 'lampe', nom: 'L' + C.IND[nl++] });
    }
    var nInt = palier >= 2 ? rnd.entier(0, n >= 4 ? 0 : 1) : 0;
    if (nInt) comps.splice(rnd.entier(0, comps.length), 0, { t: 'int', ferme: rnd.booleen(0.5) });
    return { famille: 'compter', enonce: C.schema({ gen: 4.5, boucle: comps }) + '<p>Combien de <b>récepteurs</b> ce circuit comporte-t-il ?</p>', type: 'nombre', reponse: n,
             etapes: ['Les récepteurs sont les lampes et les moteurs : ils reçoivent l\'énergie électrique. Le générateur la fournit' + (nInt ? ', l\'interrupteur commande le circuit' : '') + ' : ce ne sont pas des récepteurs.',
                      'On compte ' + comps.filter(function (c) { return c.t !== 'int'; }).map(function (c) { return c.nom; }).join(', ') + ' : <b>' + n + '</b> récepteur' + (n > 1 ? 's' : '') + '.'],
             indices: ['Un récepteur convertit l\'énergie électrique : en lumière, en mouvement…'], duree: 35 };
  }

  /* La tension de la pile et celle du récepteur. */
  var TENSIONS = [1.5, 3, 4.5, 6, 9, 12];
  function verdict(E, U) { return E === U ? 'normal' : E < U ? 'faible' : 'grille'; }
  function tension(rnd, palier) {
    var moteur = rnd.booleen(0.3), nom = moteur ? 'un moteur' : 'une lampe', le = moteur ? 'Le moteur' : 'La lampe';
    var U = rnd.choix(TENSIONS);
    if (palier >= 3 && rnd.booleen(0.45)) {
      var piles = rnd.melange(TENSIONS.filter(function (x) { return x !== U; })).slice(0, 3).concat([U]).sort(function (a, b) { return a - b; });
      var choixP = piles.map(function (p) { return 'une pile de ' + O.fr(p) + ' V'; });
      return { famille: 'tension-pile', enonce: '<p>On veut faire fonctionner <b>normalement</b> ' + nom + ' de tension nominale <b>' + O.fr(U) + ' V</b>. Quelle pile faut-il choisir ?</p>', type: 'qcm', choix: choixP, correct: piles.indexOf(U),
               etapes: ['Un récepteur fonctionne normalement quand la tension du générateur est <b>égale</b> (ou très proche) à sa tension nominale.',
                        'Il faut donc <b>une pile de ' + O.fr(U) + ' V</b> : plus faible, ' + (moteur ? 'il tournerait à peine' : 'elle brillerait à peine') + ' ; plus forte, ' + (moteur ? 'il' : 'elle') + ' risquerait de griller.'],
               indices: ['La tension nominale est celle pour laquelle le récepteur est fabriqué.'], duree: 35 };
    }
    var E = rnd.booleen(0.34) ? U : rnd.choix(TENSIONS.filter(function (x) { return x !== U; })), v = verdict(E, U);
    var choix = moteur ? ['il tourne normalement', 'il tourne lentement', 'il risque de griller'] : ['elle brille normalement', 'elle brille faiblement', 'elle risque de griller'];
    return { famille: 'tension-' + v, enonce: '<p>On branche ' + nom + ' de tension nominale <b>' + O.fr(U) + ' V</b> sur une pile de <b>' + O.fr(E) + ' V</b>. Que se passe-t-il ?</p>', type: 'qcm', choix: choix, correct: ['normal', 'faible', 'grille'].indexOf(v),
             etapes: ['On compare la tension de la pile (' + O.fr(E) + ' V) à la tension nominale du récepteur (' + O.fr(U) + ' V).',
                      v === 'normal' ? 'Elles sont égales : la tension est adaptée. ' + le + ' fonctionne <b>normalement</b>.'
                      : v === 'faible' ? 'La pile est trop faible (sous-tension) : ' + le.toLowerCase() + (moteur ? ' <b>tourne lentement</b>.' : ' <b>brille faiblement</b>.')
                      : 'La pile est trop forte (surtension) : ' + le.toLowerCase() + ' <b>risque de griller</b>.'],
             indices: ['Tension de la pile plus petite, égale ou plus grande que la tension nominale ?'], duree: 35 };
  }

  var VF = [
    { q: 'Pour que le courant circule, le circuit doit former une boucle fermée.', vrai: true, why: 'Le courant ne circule que dans une boucle fermée qui part d\'une borne du générateur et revient à l\'autre.' },
    { q: 'Quand l\'interrupteur est ouvert, le courant circule.', vrai: false, why: 'Interrupteur ouvert = circuit ouvert : le courant ne circule pas. C\'est quand il est fermé que le courant passe.' },
    { q: 'Quand l\'interrupteur est fermé, le circuit est fermé et le courant circule.', vrai: true, why: 'Attention au vocabulaire : « fermé » veut dire que la boucle est complète, donc que le courant passe.' },
    { q: 'À l\'extérieur du générateur, le courant va de la borne + vers la borne −.', vrai: true, why: 'C\'est le sens conventionnel du courant : il sort par la borne + et revient par la borne −.' },
    { q: 'Les électrons se déplacent dans le même sens que le courant.', vrai: false, why: 'Les électrons vont de la borne − vers la borne + : c\'est le sens contraire du sens conventionnel du courant.' },
    { q: 'Relier directement les deux bornes d\'une pile par un fil est sans danger.', vrai: false, why: 'C\'est un court-circuit : le courant devient très intense, le fil et la pile chauffent. Il ne faut jamais le faire.' },
    { q: 'Une lampe peut briller si elle est reliée à une seule borne de la pile.', vrai: false, why: 'Il faut une boucle : la lampe doit être reliée aux deux bornes du générateur.' },
    { q: 'Une lampe 4,5 V branchée sur une pile de 9 V brille deux fois plus longtemps.', vrai: false, why: 'Elle reçoit une tension trop forte (surtension) : elle brille très fort un instant, puis grille.' },
    { q: 'Sur le symbole du générateur, le grand trait fin représente la borne +.', vrai: true, why: 'Grand trait fin : borne +. Petit trait épais : borne −.' },
    { q: 'Dans un circuit en boucle simple, on peut placer l\'interrupteur avant ou après la lampe : cela ne change rien.', vrai: true, why: 'Où qu\'il soit dans la boucle, un interrupteur ouvert coupe tout le circuit.' }
  ];
  function vraiFaux(rnd) {
    var v = rnd.choix(VF);
    return { famille: 'vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [v.why, 'Donc c\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'], indices: ['Pense à la boucle : générateur, fils, récepteur, et retour au générateur.'], duree: 30 };
  }

  MathsExos.register({
    id: 'pc-circuit-electrique',
    competence: 'pc-circuit-electrique',
    level: '5eme',
    titre: 'Le circuit électrique',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 40 ? symbole(rnd, 1) : r <= 70 ? role(rnd) : boucle(rnd, 1);
      if (palier === 2) return r <= 20 ? symbole(rnd, 2) : r <= 45 ? boucle(rnd, 2) : r <= 65 ? compter(rnd, 2) : r <= 85 ? tension(rnd, 2) : vraiFaux(rnd);
      if (palier === 3) return r <= 20 ? symbole(rnd, 3) : r <= 40 ? boucle(rnd, 3) : r <= 70 ? tension(rnd, 3) : r <= 85 ? vraiFaux(rnd) : compter(rnd, 3);
      return r <= 15 ? symbole(rnd, 4) : r <= 50 ? tension(rnd, 4) : r <= 75 ? vraiFaux(rnd) : r <= 90 ? boucle(rnd, 4) : compter(rnd, 4);
    }
  });
})();
