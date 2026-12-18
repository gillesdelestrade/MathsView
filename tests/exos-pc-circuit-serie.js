/*
 * Les exercices « Le circuit en série » (5ème, physique-chimie).
 *
 * Chaque schéma est relu dans son SVG : sa forme dit s'il est en série ; le
 * levier des interrupteurs, les lampes grillées et le sens de la DEL disent
 * si la boucle est fermée, et donc si la lampe désignée brille. Le partage
 * et l'additivité des tensions, l'éclat des lampes et le nombre de lampes à
 * brancher sont recalculés ici d'après les nombres de l'énoncé (et la pile
 * et les lampes dessinées) ; les affirmations sont confrontées à une table.
 */
load('tests/exos-pc-circuit-decor.js');
load('exos/pc/5eme/circuit-serie.js');
if (!G || G.id !== 'pc-circuit-serie' || G.level !== '5eme' || G.competence !== 'pc-circuit-serie') { print('ÉCHEC : le générateur ne s\'enregistre pas comme prévu'); throw new Error('register'); }

var MOTS = { deux: 2, trois: 3, quatre: 4 };
var VF = [[/sur une seule boucle/, true], [/si une lampe grille, les autres continuent/, false], [/l'ordre des dipôles change/, false], [/commande toutes les lampes, où qu'il soit/, true],
          [/plus chacune brille/, false], [/somme des tensions/, true], [/la plus proche de la borne \+/, false], [/ne comporte aucun nœud/, true]];
var DEL_VF = [[/dans les deux sens/, false], [/à l'envers empêche/, true], [/On protège une DEL/, true], [/plus le courant qui la traverse est intense/, false], [/en ohms/, true], [/la fait briller plus fort/, false]];
var DEVISSE = [[/dévisse L1/, /s'éteint/], [/L'une d'elles grille/, /s'éteignent/], [/une deuxième lampe identique en série/, /brille moins/], [/retire une lampe/, /brille plus fort/]];

tirer(500, function (q, nom, s) {
  var f = /<svg/.test(q.enonce) ? lireSchema(q.enonce) : null, bonne = q.type === 'qcm' ? q.choix[q.correct] : null;
  if (/<svg/.test(q.enonce) && (!f || !/^reconnaitre/.test(q.famille) && f.forme !== 'boucle')) { ko(nom + ' : schéma illisible ou pas en série'); return; }
  if (/^reconnaitre/.test(q.famille)) reconnaitre(q, nom);
  else if (q.famille === 'partage') {
    var E = nombres(s, 'V')[0], n = MOTS[/^(\w+) lampes/.exec(s.toLowerCase())[1]];
    if (f.gen !== E || recepteurs(f).length !== n || recepteurs(f).some(function (d) { return d.t !== 'lampe'; })) ko(nom + ' : le schéma ne montre pas ' + n + ' lampes sur ' + E + ' V');
    if (Math.abs(q.reponse - E / n) > 1e-9 || q.unite !== 'V') ko(nom + ' : ' + E + ' V ÷ ' + n + ' = ' + E / n + ', annoncé ' + q.reponse);
    if (Math.abs(q.reponse * 100 - Math.round(q.reponse * 100)) > 1e-9) ko(nom + ' : une tension à deux décimales au plus');
    vu('partage-' + n);
  }
  else if (/^additivite/.test(q.famille)) {
    var v = nombres(s, 'V'), reste = v[0] - v.slice(1).reduce(function (a, b) { return a + b; }, 0);
    if (f.gen !== v[0] || recepteurs(f).length !== v.length) ko(nom + ' : le schéma et l\'énoncé ne disent pas le même circuit');
    if (Math.abs(q.reponse - reste) > 1e-9 || q.unite !== 'V') ko(nom + ' : il reste ' + reste + ' V, annoncé ' + q.reponse);
    if (!(reste >= 0.5)) ko(nom + ' : tension restante trop petite');
    // le dipôle demandé est bien le dernier, celui dont on n'a pas donné la tension
    var demande = /aux bornes (?:de la lampe|du moteur) (\S+) \?/.exec(s);
    if (!demande || s.indexOf(demande[1]) !== s.lastIndexOf(demande[1])) ko(nom + ' : on demande la tension d\'un dipôle déjà mesuré');
  }
  else if (/^eclat/.test(q.famille)) {
    var ne = MOTS[/série (\w+) lampes/.exec(s)[1]], Un = nombres(/nominale ([\d,]+) V/.exec(s)[0], 'V')[0], Ee = nombres(/pile de ([\d,]+) V/.exec(s)[0], 'V')[0], rapport = Ee / ne / Un;
    var att = Math.abs(rapport - 1) < 1e-9 ? /normalement/ : rapport < 1 ? /faiblement/ : /griller/;
    if (!att.test(bonne)) ko(nom + ' : ' + ne + ' lampes ' + Un + ' V sur ' + Ee + ' V, annoncé « ' + bonne + ' »');
    if (Math.abs(rapport - 1) > 1e-9 && rapport > 0.75 && rapport < 1.33) ko(nom + ' : cas trop serré pour trancher');
  }
  else if (q.famille === 'combien') {
    var vc = nombres(s, 'V');
    if (q.reponse !== vc[0] / vc[1] || q.reponse < 2 || q.reponse !== Math.round(q.reponse)) ko(nom + ' : ' + vc[0] + ' V ÷ ' + vc[1] + ' V, annoncé ' + q.reponse);
  }
  else if (/^panne/.test(q.famille)) {
    var cible = /la lampe (\S+) brille/.exec(s)[1], d = f.dipoles.filter(function (x) { return x.nom === cible; })[0];
    if (!d || d.t !== 'lampe' || d.grille) { ko(nom + ' : la lampe désignée doit être une lampe en bon état du schéma'); return; }
    var oui = parcouru(f, cible);
    if (q.correct !== (oui ? 0 : 1)) ko(nom + ' : la boucle dessinée est ' + (oui ? 'fermée' : 'coupée') + ', la réponse annoncée dit le contraire');
    var del = f.dipoles.filter(function (x) { return x.t === 'del'; })[0];
    vu(del ? (passeDipole(del) ? 'del-passante' : 'del-bloquante') : oui ? 'panne-oui' : 'panne-non');
    if (f.dipoles.filter(function (x) { return x.place === 'boucle'; }).length > 4) ko(nom + ' : schéma trop chargé');
  }
  else if (q.famille === 'devisse') {
    var dv = DEVISSE.filter(function (x) { return x[0].test(s); });
    if (dv.length !== 1 || !dv[0][1].test(bonne)) ko(nom + ' : « ' + s.slice(0, 60) + ' » → annoncé « ' + bonne + ' »');
  }
  else if (/^resistance/.test(q.famille)) {
    var o = nombres(s, 'Ω');
    if (o.length !== 2 || o[0] === o[1]) { ko(nom + ' : deux résistances différentes attendues'); return; }
    if (!(o[1] < o[0] ? /brille plus/ : /brille moins/).test(bonne)) ko(nom + ' : de ' + o[0] + ' Ω à ' + o[1] + ' Ω, annoncé « ' + bonne + ' »');
    var dl = f.dipoles.filter(function (x) { return x.t === 'del'; })[0];
    if (!dl || !passeDipole(dl) || !f.dipoles.some(function (x) { return x.t === 'res'; })) ko(nom + ' : le schéma doit montrer une DEL passante et sa résistance');
  }
  else if (q.famille === 'del-vf') vraiFaux(q, nom, DEL_VF);
  else if (q.famille === 'vf') vraiFaux(q, nom, VF);
  else ko(nom + ' : famille inconnue du contrôle');
});

conclure(['reconnaitre-serie', 'reconnaitre-derivation', 'partage', 'partage-2', 'partage-3', 'partage-4', 'additivite-2', 'additivite-3', 'eclat-normal', 'eclat-faible', 'eclat-grille', 'combien',
          'panne-rien', 'panne-ouvert', 'panne-grille', 'panne-del-envers', 'panne-del-ok', 'panne-oui', 'panne-non', 'del-passante', 'del-bloquante', 'devisse', 'resistance-plus', 'resistance-moins', 'del-vf', 'vf'],
         'CHAQUE BOUCLE EST RELUE (LEVIERS, LAMPES GRILLÉES, SENS DE LA DEL) ET LES TENSIONS RECALCULÉES À CÔTÉ : %n QUESTIONS CONFORMES AU PROGRAMME');
