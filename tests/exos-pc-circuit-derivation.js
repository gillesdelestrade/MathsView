/*
 * Les exercices « Le circuit en dérivation » (5ème, physique-chimie).
 *
 * Chaque schéma est relu dans son SVG : le contrôle compte lui-même les
 * branches et les nœuds dessinés, et, pour « qui brille ? », refait le
 * raisonnement lampe par lampe — la branche principale laisse-t-elle
 * passer le courant, et la branche de cette lampe (levier, lampe grillée,
 * sens de la DEL) ? Les cases annoncées doivent être exactement celles-là.
 * Tensions et intensités sont recalculées d'après les nombres de l'énoncé ;
 * les affirmations sont confrontées à une table.
 */
load('tests/exos-pc-circuit-decor.js');
load('exos/pc/5eme/circuit-derivation.js');
if (!G || G.id !== 'pc-circuit-derivation' || G.level !== '5eme' || G.competence !== 'pc-circuit-derivation') { print('ÉCHEC : le générateur ne s\'enregistre pas comme prévu'); throw new Error('register'); }

var VF = [[/si une lampe grille, les autres continuent/, true], [/Dans une maison/, true], [/brillent moins qu'une seule/, false], [/branche dérivée commande tout le circuit/, false],
          [/branche principale éteint toutes/, true], [/au moins trois fils/, true], [/celle qui contient le générateur/, true], [/le même dans toutes les branches/, false],
          [/court-circuitée/, true], [/plus la pile débite/, true]];

tirer(500, function (q, nom, s) {
  var f = /<svg/.test(q.enonce) ? lireSchema(q.enonce) : null, bonne = q.type === 'qcm' ? q.choix[q.correct] : null;
  if (/<svg/.test(q.enonce) && (!f || !/^reconnaitre/.test(q.famille) && f.forme !== 'echelle')) { ko(nom + ' : schéma illisible ou sans dérivation'); return; }
  var nBr = f ? branchesDe(f).length : 0;
  if (f && f.forme === 'echelle') {
    if (f.noeuds !== 2 * (nBr - 1)) ko(nom + ' : ' + f.noeuds + ' gros points pour ' + nBr + ' branches dérivées');
    branchesDe(f).forEach(function (b) { if (!f.dipoles.some(function (d) { return d.place === b && (d.t === 'lampe' || d.t === 'moteur'); })) ko(nom + ' : une branche dérivée sans récepteur serait un court-circuit'); });
  }
  if (/^reconnaitre/.test(q.famille)) reconnaitre(q, nom);
  else if (/^branches|^noeuds/.test(q.famille)) {
    var att = q.famille === 'noeuds' ? 2 : q.famille === 'branches-derivees' ? nBr : nBr + 1;
    if (q.famille === 'noeuds' && (nBr !== 2 || f.noeuds !== 2)) ko(nom + ' : on ne compte les nœuds que sur un schéma à deux gros points');
    if (/dérivées/.test(s) !== (q.famille === 'branches-derivees')) ko(nom + ' : l\'énoncé et la famille ne posent pas la même question');
    if (q.reponse !== att) ko(nom + ' : ' + att + ' attendu d\'après le schéma, annoncé ' + q.reponse);
  }
  else if (/^tension/.test(q.famille)) {
    var v = nombres(s, 'V');
    if (v.length !== 1 || q.reponse !== v[0] || q.unite !== 'V') ko(nom + ' : en dérivation la tension est la même partout (' + v.join() + ' V), annoncé ' + q.reponse);
    if (f.gen !== null) ko(nom + ' : la tension ne doit pas être écrite sur le schéma');
    var noms = s.match(/L[123]/g) || [];
    noms.forEach(function (n2) { if (!f.dipoles.some(function (d) { return d.nom === n2; })) ko(nom + ' : la lampe ' + n2 + ' n\'est pas sur le schéma'); });
    if (q.famille === 'tension-inverse' && (noms.length !== 2 || noms[0] === noms[1])) ko(nom + ' : il faut deux lampes différentes');
  }
  else if (/^eclat/.test(q.famille)) {
    var E = nombres(/pile de ([\d,]+) V/.exec(s)[0], 'V')[0], U2 = nombres(/L2, de tension nominale ([\d,]+) V/.exec(s)[0], 'V')[0];
    var attE = E === U2 ? /normalement/ : E < U2 ? /faiblement/ : /griller/;
    if (!attE.test(bonne)) ko(nom + ' : L2 ' + U2 + ' V sous ' + E + ' V, annoncé « ' + bonne + ' »');
    if (E !== U2 && E / U2 > 0.75 && E / U2 < 1.33) ko(nom + ' : cas trop serré pour trancher');
  }
  else if (/^qui-brille/.test(q.famille)) {
    var lampes = f.dipoles.filter(function (d) { return d.t === 'lampe'; }), attendues = [];
    lampes.forEach(function (l) { if (!l.grille && parcouru(f, l.nom)) attendues.push('la lampe ' + l.nom); });
    if (!attendues.length) attendues = ['aucune lampe'];
    var annoncees = q.corrects.map(function (i) { return q.choix[i]; }).sort().join(' | ');
    if (annoncees !== attendues.sort().join(' | ')) ko(nom + ' : d\'après le schéma « ' + attendues.join(' | ') + ' », annoncé « ' + annoncees + ' »');
    if (q.choix.length !== lampes.length + 1 || lampes.some(function (l) { return q.choix.indexOf('la lampe ' + l.nom) < 0; })) ko(nom + ' : une case par lampe du schéma, plus « aucune lampe »');
    vu(attendues[0] === 'aucune lampe' ? 'brille-aucune' : attendues.length === lampes.length ? 'brille-toutes' : 'brille-certaines');
    var del = f.dipoles.filter(function (d) { return d.t === 'del'; })[0];
    if (del) vu(passeDipole(del) ? 'del-passante' : 'del-bloquante');
  }
  else if (/^intensite/.test(q.famille)) {
    var a = nombres(s, 'A'), att2 = q.famille === 'intensite-somme' ? a.reduce(function (x, y) { return x + y; }, 0) : a[0] - a.slice(1).reduce(function (x, y) { return x + y; }, 0);
    if (a.length !== nBr || Math.abs(q.reponse - att2) > 1e-9 || q.unite !== 'A') ko(nom + ' : ' + att2.toFixed(1) + ' A attendu, annoncé ' + q.reponse);
    if (!(att2 > 0.05)) ko(nom + ' : intensité nulle ou négative');
    vu('intensite-' + nBr);
  }
  else if (q.famille === 'vf') vraiFaux(q, nom, VF);
  else ko(nom + ' : famille inconnue du contrôle');
});

conclure(['reconnaitre-serie', 'reconnaitre-derivation', 'branches-derivees', 'branches-toutes', 'noeuds', 'tension', 'tension-inverse', 'eclat-normal', 'eclat-faible', 'eclat-grille',
          'qui-brille-branche', 'qui-brille-principal', 'qui-brille-grille', 'qui-brille-del', 'qui-brille-del-ok', 'qui-brille-tout', 'brille-aucune', 'brille-toutes', 'brille-certaines',
          'del-passante', 'del-bloquante', 'intensite-somme', 'intensite-manque', 'intensite-2', 'intensite-3', 'vf-0', 'vf-1', 'vf-2', 'vf-3', 'vf-4', 'vf-5', 'vf-6', 'vf-7', 'vf-8', 'vf-9'],
         'BRANCHES ET NŒUDS COMPTÉS SUR LE SCHÉMA, CHAQUE LAMPE REJOUÉE BRANCHE PAR BRANCHE : %n QUESTIONS CONFORMES AU PROGRAMME');
