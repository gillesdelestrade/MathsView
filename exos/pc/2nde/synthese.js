/*
 * pc-synthese — la synthèse d'une espèce chimique (leçon 2nde « La synthèse
 * d'une espèce chimique », fiche A11 (1) du livre de la classe).
 *
 *   P1  classer une espèce (naturelle, synthétique, artificielle), des
 *       vrai/faux sur les définitions ;
 *   P2  le montage de chauffage à reflux : nommer une pièce repérée par un
 *       numéro, dire à quoi elle sert ;
 *   P3  le sens de circulation de l'eau, des vrai/faux sur le reflux ;
 *   P4  les étapes d'une synthèse : leur ordre, l'étape d'une opération, la
 *       technique selon l'état (solide ou liquide) du produit.
 *
 * Le classement d'une espèce est DÉDUIT de deux faits donnés par l'énoncé :
 * existe-t-elle dans la nature, a-t-elle été fabriquée.
 */
(function () {
  'use strict';

  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function maj(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  /* ======================================================================= */
  /* P1 — naturelle, synthétique, artificielle                               */
  /* ======================================================================= */
  // nom, où on la trouve dans la nature (ou rien), à quoi elle sert
  var NATURE = [
    ['la vanilline', 'la gousse de vanille', 'un arôme'], ['le menthol', 'les feuilles de menthe', 'un arôme'], ['la caféine', 'les grains de café', 'un stimulant'],
    ['le limonène', 'l\'écorce d\'orange', 'un parfum'], ['la vitamine C', 'les agrumes', 'un nutriment'], ['l\'acide salicylique', 'l\'écorce de saule', 'un antidouleur ancien']
  ];
  var ARTIFICIELLES = [['le paracétamol', 'un médicament'], ['l\'aspirine', 'un médicament'], ['le nylon', 'une fibre textile'], ['l\'éthylvanilline', 'un arôme'], ['le polystyrène', 'une matière plastique'], ['l\'aspartame', 'un édulcorant']];
  var CLASSES = ['naturelle', 'synthétique, mais pas artificielle', 'synthétique et artificielle'];
  function classer(rnd) {
    var r = rnd.entier(1, 3), nom, existe, fab, l1, l2;
    if (r === 3) { var a = rnd.choix(ARTIFICIELLES); nom = a[0]; existe = false; fab = true; l1 = maj(nom) + ' est ' + a[1] + '. Cette espèce n\'existe pas dans la nature.'; }
    else { var n = rnd.choix(NATURE); nom = n[0]; existe = true; fab = r === 2; l1 = maj(nom) + ' est ' + n[2] + '. Cette espèce existe dans la nature : on la trouve dans ' + n[1] + '.'; }
    l2 = fab ? 'L\'échantillon étudié a été fabriqué en usine, par transformation chimique.' : 'L\'échantillon étudié a été extrait de la plante.';
    var bon = !fab ? 0 : existe ? 1 : 2;           // le classement, déduit des deux faits
    return { famille: 'classer', enonce: p(l1) + p(l2) + p('L\'espèce chimique de cet échantillon est :'), type: 'qcm', choix: CLASSES.slice(), correct: bon,
             etapes: [fab ? 'L\'échantillon a été fabriqué par transformation chimique : l\'espèce est ' + b('synthétique') + '.' : 'L\'échantillon a été extrait de la nature, sans transformation chimique : l\'espèce est ' + b('naturelle') + '.',
                      !fab ? 'Elle n\'est donc ni synthétique ni artificielle.' : existe ? 'Elle existe aussi dans la nature : elle n\'est ' + b('pas artificielle') + '.' : 'Elle n\'existe pas dans la nature : elle est aussi ' + b('artificielle') + '.'],
             indices: ['Naturelle : extraite de la nature. Synthétique : fabriquée par transformation chimique.', 'Artificielle : synthétique ET absente de la nature.'], duree: 45 };
  }
  var NOTIONS = [
    { q: 'une espèce chimique naturelle existe dans la nature', vrai: true, d: 'On peut l\'en extraire.' },
    { q: 'une espèce chimique synthétique est fabriquée par l\'homme à l\'aide de transformations chimiques', vrai: true, d: 'C\'est la définition.' },
    { q: 'une espèce chimique artificielle existe dans la nature', vrai: false, d: 'Une espèce artificielle est une espèce synthétique qui n\'existe pas dans la nature.' },
    { q: 'toute espèce chimique synthétique est artificielle', vrai: false, d: 'La vanilline de synthèse est synthétique, mais la vanilline existe dans la nature.' },
    { q: 'toute espèce chimique artificielle est synthétique', vrai: true, d: 'Elle n\'existe pas dans la nature : il a bien fallu la fabriquer.' },
    { q: 'la vanilline de synthèse et la vanilline de la gousse sont la même espèce chimique', vrai: true, d: 'Seule leur origine diffère.' },
    { q: 'la chimie de synthèse permet de produire des espèces naturelles sans épuiser les ressources', vrai: true, d: 'On les fabrique en grande quantité au lieu de les extraire.' },
    { q: 'une espèce chimique fabriquée en usine est forcément différente de celles de la nature', vrai: false, d: 'On peut synthétiser une espèce identique à une espèce naturelle.' },
    { q: 'réaliser une synthèse, c\'est extraire une espèce chimique de la nature', vrai: false, d: 'C\'est la produire par transformation chimique, puis l\'isoler.' }
  ];
  var REFLUX = [
    { q: 'le chauffage à reflux permet d\'accélérer la transformation chimique', vrai: true, d: 'On chauffe le milieu réactionnel.' },
    { q: 'le chauffage à reflux évite les pertes de matière', vrai: true, d: 'Les vapeurs se condensent et retombent dans le ballon.' },
    { q: 'dans le réfrigérant, les vapeurs se condensent et retombent dans le ballon', vrai: true, d: 'C\'est le reflux.' },
    { q: 'l\'eau du réfrigérant entre par le haut et sort par le bas', vrai: false, d: 'Elle entre par le bas et sort par le haut : le réfrigérant reste rempli.' },
    { q: 'l\'eau du réfrigérant se mélange au milieu réactionnel', vrai: false, d: 'Elle circule dans la double paroi du réfrigérant, sans contact avec le mélange.' },
    { q: 'on bouche le haut du réfrigérant pour que rien ne s\'échappe', vrai: false, d: 'On ne chauffe jamais un montage fermé : le réfrigérant reste ouvert en haut.' },
    { q: 'chauffer le milieu réactionnel ralentit la transformation chimique', vrai: false, d: 'Chauffer l\'accélère.' },
    { q: 'le support élévateur permet d\'arrêter rapidement le chauffage', vrai: true, d: 'Il suffit de l\'abaisser pour écarter le chauffe-ballon.' },
    { q: 'au cours du chauffage, des espèces du milieu réactionnel se vaporisent', vrai: true, d: 'Elles montent dans le réfrigérant, où elles se condensent.' }
  ];
  function vf(rnd, banque, famille, retenir) {
    var v = rnd.choix(banque);
    return { famille: famille, enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d, retenir], indices: ['Relis la définition dans la leçon.'], duree: 30 };
  }

  /* ======================================================================= */
  /* P2 et P3 — le montage de chauffage à reflux                             */
  /* ======================================================================= */
  var PIECES = [
    { cle: 'refrigerant', nom: 'le réfrigérant à boules', role: 'à condenser les vapeurs, qui retombent dans le ballon', num: [100, 68], vers: [134, 68] },
    { cle: 'ballon', nom: 'le ballon', role: 'à contenir le milieu réactionnel', num: [222, 148], vers: [183, 152] },
    { cle: 'chauffe', nom: 'le chauffe-ballon', role: 'à chauffer le milieu réactionnel', num: [232, 194], vers: [196, 194] },
    { cle: 'elevateur', nom: 'le support élévateur', role: 'à retirer rapidement le chauffage, en l\'abaissant', num: [226, 229], vers: [191, 229] },
    { cle: 'potence', nom: 'la potence', role: 'à maintenir le montage', num: [18, 170], vers: [43, 170] }
  ];
  // numeros : la pièce de chaque numéro ; eau : 'bas' (entre par le bas, correct), 'haut' (entre par le haut) ou rien
  function montage(numeros, eau) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="260" viewBox="0 0 320 260" style="display:block;margin:.4rem 0;background:#ffffff;border-radius:8px" font-family="sans-serif">';
    s += '<line x1="20" y1="248" x2="72" y2="248" stroke="#475569" stroke-width="4"/><line x1="45" y1="248" x2="45" y2="18" stroke="#475569" stroke-width="3"/><line x1="45" y1="118" x2="142" y2="118" stroke="#475569" stroke-width="3"/>';
    s += '<rect x="110" y="216" width="80" height="26" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/><line x1="116" y1="220" x2="184" y2="238" stroke="#64748b"/><line x1="116" y1="238" x2="184" y2="220" stroke="#64748b"/>';
    s += '<rect x="105" y="172" width="90" height="44" fill="#fdba74" stroke="#475569" stroke-width="1.5"/>';
    s += '<circle cx="150" cy="158" r="33" fill="#bae6fd" stroke="#475569" stroke-width="2"/><line x1="142" y1="127" x2="142" y2="108" stroke="#475569" stroke-width="2"/><line x1="158" y1="127" x2="158" y2="108" stroke="#475569" stroke-width="2"/>';
    s += '<rect x="135" y="28" width="30" height="80" fill="#e0f2fe" stroke="#475569" stroke-width="1.5"/>';
    [42, 60, 78, 96].forEach(function (y) { s += '<circle cx="150" cy="' + y + '" r="8" fill="#ffffff" stroke="#475569"/>'; });
    s += '<line x1="143" y1="28" x2="143" y2="16" stroke="#475569" stroke-width="2"/><line x1="157" y1="28" x2="157" y2="16" stroke="#475569" stroke-width="2"/>';
    if (eau) {
      // la flèche du bas et celle du haut : l'une arrive, l'autre repart
      [['bas', 96], ['haut', 40]].forEach(function (t) {
        var entre = t[0] === eau, x1 = entre ? 215 : 168, x2 = entre ? 168 : 215, pointe = entre ? 6 : -6;
        s += '<g data-eau="' + (entre ? 'entree' : 'sortie') + '" data-y="' + t[1] + '"><line x1="' + x1 + '" y1="' + t[1] + '" x2="' + x2 + '" y2="' + t[1] + '" stroke="#0284c7" stroke-width="2.5"/>' +
             '<path d="M' + x2 + ' ' + t[1] + ' l' + pointe + ' -4 l0 8 z" fill="#0284c7"/></g>';
        s += '<text x="222" y="' + (t[1] + 4) + '" font-size="11" fill="#0284c7">' + (entre ? 'entrée d\'eau' : 'sortie d\'eau') + '</text>';
      });
    }
    (numeros || []).forEach(function (pc, i) {
      s += '<line x1="' + pc.num[0] + '" y1="' + pc.num[1] + '" x2="' + pc.vers[0] + '" y2="' + pc.vers[1] + '" stroke="#7c3aed" stroke-width="1"/>' +
           '<circle cx="' + pc.num[0] + '" cy="' + pc.num[1] + '" r="10" fill="#ede9fe" stroke="#7c3aed"/>' +
           '<text data-num="' + (i + 1) + '" x="' + pc.num[0] + '" y="' + (pc.num[1] + 4) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">' + (i + 1) + '</text>';
    });
    return s + '</svg>';
  }
  function piece(rnd) {
    var ordre = rnd.melange(PIECES), k = rnd.entier(0, ordre.length - 1), bonne = ordre[k];
    var choix = rnd.melange(PIECES).filter(function (x) { return x !== bonne; }).slice(0, 3).concat([bonne]);
    choix = rnd.melange(choix).map(function (x) { return x.nom; });
    return { famille: 'piece', enonce: p('Voici un montage de chauffage à reflux :') + montage(ordre) + p('Quel est le nom de l\'élément n° ' + b(String(k + 1)) + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bonne.nom),
             etapes: ['De bas en haut : le support élévateur, le chauffe-ballon, le ballon, puis le réfrigérant à boules. La potence tient l\'ensemble.', 'L\'élément n° ' + (k + 1) + ' est ' + b(bonne.nom) + ' : il sert ' + bonne.role + '.'],
             indices: ['Repère d\'abord le ballon, qui contient le mélange.', 'Le réfrigérant est au-dessus du ballon, le chauffe-ballon en dessous.'], duree: 40 };
  }
  function role(rnd) {
    var bonne = rnd.choix(PIECES), choix = rnd.melange(PIECES).filter(function (x) { return x !== bonne; }).slice(0, 3).concat([bonne]);
    choix = rnd.melange(choix).map(function (x) { return x.role; });
    return { famille: 'role', enonce: p('Dans un montage de chauffage à reflux, à quoi sert ' + b(bonne.nom) + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bonne.role),
             etapes: [maj(bonne.nom) + ' sert ' + b(bonne.role) + '.', 'Le montage entier permet de chauffer pour accélérer la transformation, sans perte de matière.'],
             indices: ['Imagine le montage sans cette pièce : que se passerait-il ?'], duree: 40 };
  }
  function sensEau(rnd) {
    var bon = rnd.booleen(0.5);
    return { famille: 'sens-eau', enonce: p('Un élève a branché l\'eau sur le réfrigérant de son montage :') + montage(null, bon ? 'bas' : 'haut') + p('Vrai ou faux : l\'eau circule dans le bon sens.'), type: 'vraifaux', correct: bon ? 0 : 1,
             etapes: ['Sur ce montage, l\'eau entre par le ' + (bon ? 'bas' : 'haut') + ' du réfrigérant et sort par le ' + (bon ? 'haut' : 'bas') + '.',
                      (bon ? b('Vrai') : b('Faux')) + ' : l\'eau doit entrer par le ' + b('bas') + ' et sortir par le haut, pour que le réfrigérant reste rempli d\'eau froide.'],
             indices: ['Regarde le sens des deux flèches.', 'L\'eau entre par le bas du réfrigérant.'], duree: 40 };
  }

  /* ======================================================================= */
  /* P4 — les étapes d'une synthèse                                          */
  /* ======================================================================= */
  var ETAPES = ['transformation', 'séparation', 'analyse'];
  function ordre(rnd) {
    function ecrit(o) { return o.map(function (i) { return ETAPES[i]; }).join(' → '); }
    var choix = rnd.melange([[0, 1, 2]].concat(rnd.melange([[0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).slice(0, 3)).map(ecrit));
    return { famille: 'ordre', enonce: p('Dans quel ordre réalise-t-on les trois étapes d\'une synthèse (transformation chimique, séparation et purification, analyse) ?'), type: 'qcm', choix: choix, correct: choix.indexOf(ecrit([0, 1, 2])),
             etapes: ['On produit d\'abord l\'espèce par transformation chimique, puis on l\'isole et on la purifie.', 'On termine par l\'analyse, qui identifie le produit et contrôle sa pureté : ' + b(ecrit([0, 1, 2])) + '.'],
             indices: ['On ne peut isoler une espèce qu\'après l\'avoir produite.', 'L\'analyse vient en dernier.'], duree: 40 };
  }
  var OPERATIONS = [
    ['chauffer à reflux le mélange des réactifs', 0], ['introduire les réactifs dans le ballon', 0],
    ['filtrer le mélange pour récupérer les cristaux formés', 1], ['recristalliser le solide obtenu', 1], ['distiller le liquide obtenu', 1], ['réaliser une extraction liquide-liquide', 1],
    ['mesurer la température de fusion du produit', 2], ['réaliser une chromatographie du produit', 2], ['mesurer la densité du produit', 2]
  ];
  var NOM_ETAPE = ['1 · la transformation chimique', '2 · la séparation et la purification', '3 · l\'analyse'];
  function etapeDe(rnd) {
    var o = rnd.choix(OPERATIONS);
    return { famille: 'etape-de', enonce: p('Au cours d\'une synthèse, on doit ' + b(o[0]) + '.') + p('À quelle étape appartient cette opération ?'), type: 'qcm', choix: NOM_ETAPE.slice(), correct: o[1],
             etapes: [['Cette opération sert à produire l\'espèce voulue.', 'Cette opération sert à isoler le produit ou à le débarrasser de ses impuretés.', 'Cette opération sert à identifier le produit ou à contrôler sa pureté.'][o[1]], 'C\'est l\'étape ' + b(NOM_ETAPE[o[1]]) + '.'],
             indices: ['Produire, isoler et purifier, vérifier : trois étapes.'], duree: 40 };
  }
  var TECHNIQUES = { 'séparation': { solide: 'la filtration', liquide: 'l\'extraction liquide-liquide' }, 'purification': { solide: 'la recristallisation', liquide: 'la distillation fractionnée' } };
  function technique(rnd) {
    var op = rnd.choix(['séparation', 'purification']), etat = rnd.choix(['solide', 'liquide']), bon = TECHNIQUES[op][etat];
    var choix = rnd.melange([TECHNIQUES['séparation'].solide, TECHNIQUES['séparation'].liquide, TECHNIQUES.purification.solide, TECHNIQUES.purification.liquide]);
    return { famille: 'technique', enonce: p('À la fin d\'une transformation chimique, l\'espèce synthétisée est ' + b(etat) + '.') + p('Quelle technique utilise-t-on pour sa ' + b(op) + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['Le choix dépend de l\'état physique de l\'espèce : ici, elle est ' + etat + '.', 'Pour la ' + op + ' d\'une espèce ' + etat + ', on utilise ' + b(bon) + '.'],
             indices: ['Séparation : filtration (solide) ou extraction liquide-liquide (liquide).', 'Purification : recristallisation (solide) ou distillation fractionnée (liquide).'], duree: 45 };
  }

  MathsExos.register({
    id: 'pc-synthese',
    competence: 'pc-synthese',
    level: '2nde',
    titre: 'La synthèse d\'une espèce chimique',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 60 ? classer(rnd) : vf(rnd, NOTIONS, 'notion-vf', 'À retenir : naturelle (existe dans la nature), synthétique (fabriquée), artificielle (synthétique et absente de la nature).');
      if (palier === 2) return r <= 55 ? piece(rnd) : role(rnd);
      if (palier === 3) return r <= 40 ? sensEau(rnd) : vf(rnd, REFLUX, 'reflux-vf', 'À retenir : le chauffage à reflux accélère la transformation, sans perte de matière.');
      return r <= 25 ? ordre(rnd) : r <= 62 ? etapeDe(rnd) : technique(rnd);
    }
  });
})();
