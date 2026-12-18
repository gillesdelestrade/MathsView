/*
 * Exercices « Conducteurs et isolants » (5ème, physique-chimie).
 *
 * Neuf familles :
 *   - matière : cet objet est-il conducteur ou isolant ?
 *   - test : l'objet est dessiné dans le circuit-test — la lampe brille-t-elle ?
 *     (avec un interrupteur en plus à partir du palier 3) ;
 *   - déduire : la lampe brille ou reste éteinte — qu'en conclure sur l'objet ?
 *   - trier : cocher les conducteurs (ou les isolants) d'une liste ;
 *   - interrupteur : ouvert ou fermé d'après son symbole, il se comporte comme
 *     un isolant ou comme un conducteur ;
 *   - diode : reconnaître son symbole (et ne pas le confondre avec la DEL),
 *     dire dans quel sens elle laisse passer le courant, et si la lampe brille
 *     dans le circuit dessiné ;
 *   - vrai ou faux, questions de cours, et le mot juste à écrire.
 *
 * Les schémas viennent de exos/pc/5eme/circuit-outils.js ; le contrôle les
 * relit et refait le raisonnement à côté, avec sa propre table des matières.
 */
(function () {
  'use strict';
  var C = ExosCircuit;

  /* g : 'metal', 'graphite' (conducteurs) ou 'isolant'. */
  var OBJETS = [
    { nom: 'un fil de cuivre', court: 'fil de cuivre', mat: 'le cuivre', g: 'metal' },
    { nom: 'un clou en fer', court: 'clou en fer', mat: 'le fer', g: 'metal' },
    { nom: 'une feuille d\'aluminium', court: 'feuille d\'aluminium', mat: 'l\'aluminium', g: 'metal' },
    { nom: 'une cuillère en acier', court: 'cuillère en acier', mat: 'l\'acier', g: 'metal' },
    { nom: 'une lame de zinc', court: 'lame de zinc', mat: 'le zinc', g: 'metal' },
    { nom: 'une bague en argent', court: 'bague en argent', mat: 'l\'argent', g: 'metal' },
    { nom: 'une mine de crayon', court: 'mine de crayon', mat: 'le graphite', g: 'graphite' },
    { nom: 'une règle en plastique', court: 'règle en plastique', mat: 'le plastique', g: 'isolant' },
    { nom: 'une tige de verre', court: 'tige de verre', mat: 'le verre', g: 'isolant' },
    { nom: 'un bâtonnet en bois', court: 'bâtonnet en bois', mat: 'le bois', g: 'isolant' },
    { nom: 'une feuille de papier', court: 'feuille de papier', mat: 'le papier', g: 'isolant' },
    { nom: 'une gomme en caoutchouc', court: 'gomme en caoutchouc', mat: 'le caoutchouc', g: 'isolant' },
    { nom: 'un bouchon de liège', court: 'bouchon de liège', mat: 'le liège', g: 'isolant' },
    { nom: 'une tasse en porcelaine', court: 'tasse en porcelaine', mat: 'la porcelaine', g: 'isolant' }
  ];
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function conduit(o) { return o.g !== 'isolant'; }
  function pourquoi(o) {
    return o.g === 'metal' ? cap(o.mat) + ' est un métal : tous les métaux sont conducteurs.'
         : o.g === 'graphite' ? 'La mine de crayon est en graphite : ce n\'est pas un métal, mais le graphite est conducteur.'
         : cap(o.mat) + ' ne laisse pas passer le courant : c\'est un isolant.';
  }
  var IND_TEST = 'Dans le circuit-test : la lampe brille avec un conducteur, elle reste éteinte avec un isolant.';

  function matiere(rnd) {
    var o = rnd.choix(OBJETS), c = conduit(o), fam = 'matiere-' + (c ? 'conducteur' : 'isolant');
    var fin = cap(o.nom) + ' est donc <b>un ' + (c ? 'conducteur' : 'isolant') + '</b>.';
    if (rnd.booleen(0.5)) {
      return { famille: fam, enonce: '<p>' + cap(o.nom) + ' est…</p>', type: 'qcm', choix: ['un conducteur', 'un isolant'], correct: c ? 0 : 1,
               etapes: [pourquoi(o), fin], indices: ['Les métaux sont tous conducteurs. Plastique, verre, bois, papier : isolants.'], duree: 20 };
    }
    return { famille: fam, enonce: '<p>Vrai ou faux : ' + o.nom + ' laisse passer le courant électrique.</p>', type: 'vraifaux', correct: c ? 0 : 1,
             etapes: [pourquoi(o), fin + ' C\'est <b>' + (c ? 'vrai' : 'faux') + '</b>.'], indices: ['Les métaux sont tous conducteurs. Plastique, verre, bois, papier : isolants.'], duree: 20 };
  }

  /* L'objet dessiné dans le circuit-test : la lampe brille-t-elle ? */
  function test(rnd, palier) {
    var o = rnd.choix(OBJETS), c = conduit(o);
    var inter = palier >= 3 && rnd.booleen(0.5) ? { t: 'int', ferme: rnd.booleen(0.6) } : null;
    var boucle = [{ t: 'objet', nom: o.court, conducteur: c }];
    if (inter) boucle.push(inter);
    boucle.push({ t: 'lampe', nom: 'L' });
    var oui = C.passe(boucle), suite;
    if (oui) suite = 'Rien ne coupe la boucle' + (inter ? ' (l\'interrupteur est fermé)' : '') + ' : le courant circule et la lampe brille. C\'est <b>vrai</b>.';
    else if (!c) suite = 'L\'isolant ouvre le circuit, comme un interrupteur ouvert : la lampe reste éteinte. C\'est <b>faux</b>.';
    else suite = 'Mais l\'interrupteur est ouvert : la boucle est coupée et la lampe reste éteinte. C\'est <b>faux</b>.';
    return { famille: 'test-' + (oui ? 'oui' : 'non'), enonce: C.schema({ gen: 4.5, boucle: boucle }) + '<p>On a placé ' + o.nom + ' dans ce circuit. Vrai ou faux : la lampe brille.</p>',
             type: 'vraifaux', correct: oui ? 0 : 1, etapes: [pourquoi(o), suite], indices: [IND_TEST], duree: 35 };
  }

  function deduire(rnd, palier) {
    var brille = rnd.booleen(0.5);
    var debut = '<p>On place un objet entre les pinces du circuit-test : la lampe <b>' + (brille ? 'brille' : 'reste éteinte') + '</b>. ';
    var e1 = brille ? 'La lampe brille : le courant traverse l\'objet. Sa matière est <b>conductrice</b>.' : 'La lampe reste éteinte : le courant ne traverse pas l\'objet. Sa matière est <b>isolante</b>.';
    if (palier <= 2) {
      return { famille: 'deduire-matiere', enonce: debut + 'La matière de cet objet est…</p>', type: 'qcm', choix: ['conductrice', 'isolante'], correct: brille ? 0 : 1,
               etapes: [e1, 'Réponse : <b>' + (brille ? 'conductrice' : 'isolante') + '</b>.'], indices: [IND_TEST], duree: 25 };
    }
    var bons = rnd.melange(OBJETS.filter(function (o) { return conduit(o) === brille; })), autres = rnd.melange(OBJETS.filter(function (o) { return conduit(o) !== brille; }));
    var bon = bons[0], choix = rnd.melange([bon].concat(autres.slice(0, 3))).map(function (o) { return o.nom; });
    return { famille: 'deduire-objet', enonce: debut + 'Lequel de ces objets a-t-on pu placer ?</p>', type: 'qcm', choix: choix, correct: choix.indexOf(bon.nom),
             etapes: [e1, pourquoi(bon) + ' C\'est donc <b>' + bon.nom + '</b> ; les trois autres objets sont des ' + (brille ? 'isolants' : 'conducteurs') + '.'],
             indices: [IND_TEST, 'Cherche le seul ' + (brille ? 'conducteur' : 'isolant') + ' de la liste.'], duree: 35 };
  }

  function trier(rnd, palier) {
    var n = palier >= 3 ? 5 : 4, liste, k, essais = 0;
    do { liste = rnd.melange(OBJETS).slice(0, n); k = liste.filter(conduit).length; } while ((k < 1 || k > n - 1) && ++essais < 50);
    var veutC = palier >= 3 ? rnd.booleen(0.6) : true;
    var corrects = []; liste.forEach(function (o, i) { if (conduit(o) === veutC) corrects.push(i); });
    function noms(oui) { return liste.filter(function (o) { return conduit(o) === oui; }).map(function (o) { return o.court + ' (' + o.mat.replace(/^l[ea'] ?/, '') + ')'; }).join(', '); }
    return { famille: 'trier-' + (veutC ? 'conducteurs' : 'isolants'), enonce: '<p>Coche tous les <b>' + (veutC ? 'conducteurs' : 'isolants') + '</b>.</p>', type: 'qcm-multi',
             choix: liste.map(function (o) { return o.nom; }), corrects: corrects,
             etapes: ['Conducteurs (métaux et graphite) : ' + noms(true) + '.', 'Isolants : ' + noms(false) + '. Il fallait donc cocher <b>' + corrects.length + '</b> case' + (corrects.length > 1 ? 's' : '') + '.'],
             indices: ['Repère d\'abord les métaux : ils sont tous conducteurs. N\'oublie pas le graphite de la mine de crayon.'], duree: 45 };
  }

  function interrupteur(rnd) {
    var ferme = rnd.booleen(0.5);
    return { famille: 'interrupteur-' + (ferme ? 'ferme' : 'ouvert'), enonce: C.symbole({ t: 'int', ferme: ferme }) + '<p>Voici un interrupteur. Dans cette position, il se comporte comme…</p>',
             type: 'qcm', choix: ['un conducteur', 'un isolant'], correct: ferme ? 0 : 1,
             etapes: [ferme ? 'Le levier relie les deux points : l\'interrupteur est <b>fermé</b>. Ses lames de métal se touchent.' : 'Le levier est relevé : l\'interrupteur est <b>ouvert</b>. De l\'air sépare ses deux lames, et l\'air est un isolant.',
                      'Il se comporte donc comme <b>' + (ferme ? 'un conducteur' : 'un isolant') + '</b> : le courant ' + (ferme ? 'passe.' : 'ne passe pas.')],
             indices: ['Interrupteur fermé : le courant passe. Interrupteur ouvert : il ne passe pas.'], duree: 25 };
  }

  /* La diode : son symbole, son sens, et la lampe du circuit. */
  var IND_DIODE = 'Le courant ne traverse la diode que dans le sens de la pointe du triangle.';
  function diode(rnd, palier) {
    var r = rnd.entier(1, 100), sens = rnd.booleen(0.5) ? 1 : -1;
    if (r <= 20) {
      var del = rnd.booleen(0.4), choix = rnd.melange(['une diode', 'une DEL', 'une lampe', 'un interrupteur']), bonne = del ? 'une DEL' : 'une diode';
      return { famille: 'diode-symbole', enonce: C.symbole({ t: del ? 'del' : 'diode', sens: 1 }) + '<p>Quel dipôle ce symbole représente-t-il ?</p>', type: 'qcm', choix: choix, correct: choix.indexOf(bonne),
               etapes: ['Un triangle dont la pointe touche une barre : c\'est une diode. ' + (del ? 'Les deux petites flèches indiquent qu\'elle émet de la lumière.' : 'Il n\'y a pas de petites flèches : elle n\'émet pas de lumière.'),
                        'C\'est le symbole d\'<b>' + bonne + '</b>' + (del ? ' (diode électroluminescente).' : '.')],
               indices: ['Diode et DEL se ressemblent : la DEL a deux petites flèches en plus.'], duree: 25 };
    }
    if (r <= 40 && palier >= 3) {
      var cs = ['de gauche à droite', 'de droite à gauche'];
      return { famille: 'diode-sens', enonce: C.symbole({ t: 'diode', sens: sens }) + '<p>Dans quel sens le courant peut-il traverser cette diode ?</p>', type: 'qcm', choix: cs, correct: sens > 0 ? 0 : 1,
               etapes: ['Le triangle du symbole est une flèche : il indique le <b>sens passant</b>. Ici sa pointe est tournée vers la ' + (sens > 0 ? 'droite' : 'gauche') + '.',
                        'Le courant ne peut donc passer que <b>' + cs[sens > 0 ? 0 : 1] + '</b>. Dans l\'autre sens, la diode le bloque.'],
               indices: [IND_DIODE], duree: 30 };
    }
    var d = { t: 'diode', nom: 'D', sens: sens }, lampe = { t: 'lampe', nom: 'L' };
    var inter = palier >= 4 && rnd.booleen(0.4) ? { t: 'int', ferme: rnd.booleen(0.65) } : null;
    var boucle = rnd.booleen(0.5) ? [d, lampe] : [lampe, d];
    if (inter) boucle.splice(1, 0, inter);
    var passante = sens > 0, oui = C.passe(boucle);
    var e1 = 'Le courant sort par la borne + du générateur et fait le tour de la boucle. La pointe du triangle de la diode est tournée ' +
             (passante ? '<b>dans ce sens</b> : c\'est le sens passant.' : '<b>à contresens</b> : c\'est le sens bloquant.');
    var schema = C.schema({ gen: 4.5, boucle: boucle });
    if (!inter && rnd.booleen(0.4)) {
      var cc = ['un interrupteur fermé', 'un interrupteur ouvert'];
      return { famille: 'diode-comme', enonce: schema + '<p>Dans ce circuit, la diode D se comporte comme…</p>', type: 'qcm', choix: cc, correct: passante ? 0 : 1,
               etapes: [e1, 'La diode se comporte comme <b>' + cc[passante ? 0 : 1] + '</b> : la lampe ' + (passante ? 'brille.' : 'reste éteinte.')], indices: [IND_DIODE, 'Suis le courant à partir de la borne +.'], duree: 40 };
    }
    return { famille: 'diode-circuit-' + (oui ? 'oui' : 'non'), enonce: schema + '<p>Vrai ou faux : dans ce circuit, la lampe brille.</p>', type: 'vraifaux', correct: oui ? 0 : 1,
             etapes: [e1, oui ? 'La diode laisse passer le courant' + (inter ? ' et l\'interrupteur est fermé' : '') + ' : la lampe brille. C\'est <b>vrai</b>.'
                              : !passante ? 'La diode bloque le courant, comme un interrupteur ouvert : la lampe reste éteinte. C\'est <b>faux</b>.'
                              : 'Mais l\'interrupteur est ouvert : la boucle est coupée, la lampe reste éteinte. C\'est <b>faux</b>.'],
             indices: [IND_DIODE, 'Suis le courant à partir de la borne +.'], duree: 40 };
  }

  var VF = [
    { q: 'Tous les métaux sont conducteurs.', vrai: true, why: 'Cuivre, fer, aluminium, zinc, argent, or… : tous les métaux laissent passer le courant.' },
    { q: 'Tous les conducteurs sont des métaux.', vrai: false, why: 'Le graphite de la mine de crayon et l\'eau salée conduisent le courant sans être des métaux.' },
    { q: 'Le graphite de la mine de crayon est conducteur, bien que ce ne soit pas un métal.', vrai: true, why: 'Le graphite est l\'exception à connaître : ce n\'est pas un métal, mais il conduit le courant.' },
    { q: 'L\'eau salée conduit mieux le courant que l\'eau distillée.', vrai: true, why: 'L\'eau distillée (pure) est isolante ; l\'eau salée conduit le courant, plus faiblement qu\'un métal.' },
    { q: 'L\'air est un conducteur.', vrai: false, why: 'L\'air est un isolant : c\'est lui qui coupe le circuit entre les lames d\'un interrupteur ouvert.' },
    { q: 'Un interrupteur ouvert se comporte comme un isolant.', vrai: true, why: 'Ouvert, ses deux lames sont séparées par de l\'air, un isolant : le courant ne passe pas.' },
    { q: 'Un interrupteur fermé se comporte comme un isolant.', vrai: false, why: 'Fermé, ses lames de métal se touchent : il se comporte comme un conducteur.' },
    { q: 'Une diode laisse passer le courant dans les deux sens.', vrai: false, why: 'Une diode ne laisse passer le courant que dans un seul sens : le sens passant, celui de la pointe du triangle.' },
    { q: 'Branchée dans le sens bloquant, une diode se comporte comme un interrupteur ouvert.', vrai: true, why: 'Dans le sens bloquant, le courant ne passe pas : tout se passe comme si le circuit était ouvert.' },
    { q: 'Le corps humain est un isolant : on peut toucher un appareil électrique avec les mains mouillées.', vrai: false, why: 'Le corps humain est conducteur, et l\'eau du robinet aussi : c\'est dangereux.' },
    { q: 'La gaine en plastique d\'un fil électrique sert à isoler le fil de cuivre.', vrai: true, why: 'Le cuivre conduit le courant ; le plastique, isolant, empêche de toucher le métal et évite les courts-circuits.' },
    { q: 'Si on place un isolant dans un circuit en boucle simple, la lampe s\'éteint.', vrai: true, why: 'L\'isolant ouvre le circuit : le courant ne peut plus circuler nulle part dans la boucle.' }
  ];
  function vraiFaux(rnd) {
    var v = rnd.choix(VF);
    return { famille: 'vf', enonce: '<p>Vrai ou faux : ' + v.q + '</p>', type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [v.why, 'Donc c\'est <b>' + (v.vrai ? 'vrai' : 'faux') + '</b>.'], indices: ['Conducteur : laisse passer le courant. Isolant : ne le laisse pas passer.'], duree: 30 };
  }

  var SAVOIR = [
    { q: 'Dans un fil électrique, quelle partie conduit le courant ?', rep: 'le cuivre, au centre', autres: ['la gaine en plastique', 'l\'air autour du fil', 'la couleur de la gaine'],
      why: 'Le cuivre est un métal, donc un conducteur : c\'est lui qui transporte le courant. La gaine en plastique est isolante.' },
    { q: 'À quoi sert la gaine en plastique d\'un fil électrique ?', rep: 'à isoler le fil, pour ne pas toucher le métal', autres: ['à mieux conduire le courant', 'à rendre le fil plus lourd', 'à produire de l\'énergie'],
      why: 'Le plastique est un isolant : il empêche le courant de sortir du fil et protège celui qui le tient.' },
    { q: 'Quand un interrupteur est ouvert, qu\'est-ce qui empêche le courant de passer ?', rep: 'l\'air entre ses deux lames', autres: ['la pile, qui s\'arrête', 'le plastique du bouton', 'la lampe, qui est grillée'],
      why: 'Ouvert, les deux lames de métal ne se touchent plus : il y a de l\'air entre elles, et l\'air est un isolant.' },
    { q: 'Pourquoi ne faut-il pas toucher un appareil électrique avec les mains mouillées ?', rep: 'parce que le corps humain et l\'eau conduisent le courant', autres: ['parce que l\'eau est un isolant', 'parce que l\'appareil pourrait rouiller', 'parce que la peau est un isolant parfait'],
      why: 'Le corps humain est conducteur, l\'eau du robinet aussi : le courant pourrait traverser le corps.' },
    { q: 'Qu\'ont en commun le cuivre, le fer et l\'aluminium ?', rep: 'ce sont des métaux, donc des conducteurs', autres: ['ce sont des isolants', 'ils ne laissent passer le courant que dans un sens', 'ils ne conduisent pas le courant'],
      why: 'Tous les métaux sont conducteurs.' },
    { q: 'Quel dipôle ne laisse passer le courant que dans un seul sens ?', rep: 'la diode', autres: ['la lampe', 'l\'interrupteur', 'le moteur'],
      why: 'La diode a un sens passant et un sens bloquant ; la lampe et le moteur fonctionnent dans les deux sens.' }
  ];
  function savoir(rnd) {
    var s = rnd.choix(SAVOIR), choix = rnd.melange([s.rep].concat(s.autres));
    return { famille: 'savoir', enonce: '<p>' + s.q + '</p>', type: 'qcm', choix: choix, correct: choix.indexOf(s.rep),
             etapes: [s.why, 'Réponse : <b>' + s.rep + '</b>.'], indices: ['Métal : conducteur. Plastique, air : isolants.'], duree: 35 };
  }

  var MOTS = [
    { q: 'Comment appelle-t-on une matière qui <b>laisse passer</b> le courant électrique ?', rep: ['conducteur', 'un conducteur', 'conductrice', 'conducteur électrique', 'un conducteur électrique'], why: 'Une matière qui laisse passer le courant est un conducteur : les métaux, le graphite.' },
    { q: 'Comment appelle-t-on une matière qui <b>ne laisse pas passer</b> le courant électrique ?', rep: ['isolant', 'un isolant', 'isolante', 'isolant électrique', 'un isolant électrique'], why: 'Une matière qui ne laisse pas passer le courant est un isolant : le plastique, le verre, le bois, l\'air.' },
    { q: 'Quel dipôle ne laisse passer le courant que <b>dans un seul sens</b> ? Écris son nom.', rep: ['diode', 'une diode', 'la diode'], why: 'C\'est la diode : sens passant d\'un côté, sens bloquant de l\'autre.' }
  ];
  function mot(rnd) {
    var m = rnd.choix(MOTS);
    return { famille: 'mot', enonce: '<p>' + m.q + '</p>', type: 'texte', reponse: m.rep, etapes: [m.why, 'Réponse : <b>' + m.rep[0] + '</b>.'], indices: ['Un seul mot suffit.'], duree: 30 };
  }

  MathsExos.register({
    id: 'pc-conducteurs-isolants',
    competence: 'pc-conducteurs-isolants',
    level: '5eme',
    titre: 'Conducteurs et isolants',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 45 ? matiere(rnd) : r <= 70 ? test(rnd, 1) : r <= 85 ? interrupteur(rnd) : deduire(rnd, 1);
      if (palier === 2) return r <= 15 ? matiere(rnd) : r <= 30 ? test(rnd, 2) : r <= 50 ? trier(rnd, 2) : r <= 60 ? interrupteur(rnd) : r <= 80 ? diode(rnd, 2) : r <= 90 ? deduire(rnd, 2) : vraiFaux(rnd);
      if (palier === 3) return r <= 15 ? trier(rnd, 3) : r <= 30 ? test(rnd, 3) : r <= 55 ? diode(rnd, 3) : r <= 65 ? deduire(rnd, 3) : r <= 80 ? vraiFaux(rnd) : r <= 90 ? savoir(rnd) : mot(rnd);
      return r <= 30 ? diode(rnd, 4) : r <= 45 ? trier(rnd, 4) : r <= 55 ? test(rnd, 4) : r <= 70 ? vraiFaux(rnd) : r <= 85 ? savoir(rnd) : r <= 95 ? mot(rnd) : deduire(rnd, 4);
    }
  });
})();
