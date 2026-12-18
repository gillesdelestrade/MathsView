/*
 * Les exercices « Le circuit électrique » (5ème, physique-chimie).
 *
 * Le symbole est reconnu à sa forme dessinée, et le nom annoncé doit lui
 * correspondre. Les circuits simples sont relus dans leur SVG : c'est le
 * contrôle qui dit si la boucle est fermée (levier de l'interrupteur, lampe
 * grillée) et qui compte les récepteurs. Les tensions sont relues dans
 * l'énoncé et comparées ici ; rôles et affirmations sont confrontés à une
 * table tenue à côté.
 */
load('tests/exos-pc-circuit-decor.js');
load('exos/pc/5eme/circuit-electrique.js');
if (!G || G.id !== 'pc-circuit-electrique' || G.level !== '5eme' || G.competence !== 'pc-circuit-electrique') { print('ÉCHEC : le générateur ne s\'enregistre pas comme prévu'); throw new Error('register'); }

var NOMS = { gen: /générateur/, lampe: /lampe/, moteur: /moteur/ };
var ROLES = [[/fournit l'énergie/, 'le générateur'], [/ouvrir ou de fermer/, 'l\'interrupteur'], [/en lumière/, 'la lampe'], [/en mouvement/, 'le moteur'],
             [/relie les dipôles/, 'les fils de connexion'], [/Ce sont des/, 'récepteurs']];
var VF = [[/doit former une boucle fermée/, true], [/interrupteur est ouvert, le courant circule/, false], [/interrupteur est fermé, le circuit est fermé/, true],
          [/courant va de la borne \+ vers la borne −/, true], [/électrons se déplacent dans le même sens/, false], [/est sans danger/, false],
          [/une seule borne/, false], [/deux fois plus longtemps/, false], [/grand trait fin représente la borne \+/, true], [/avant ou après la lampe/, true]];

tirer(500, function (q, nom, s) {
  var f, bonne = q.type === 'qcm' ? q.choix[q.correct] : null;
  if (/^symbole/.test(q.famille)) {
    f = lireSchema(q.enonce);
    if (!f || !f.symbole || f.dipoles.length !== 1) { ko(nom + ' : symbole illisible'); return; }
    var d = f.dipoles[0], rep = q.type === 'texte' ? [].concat(q.reponse)[0] : bonne;
    var attendu = d.t === 'int' ? (d.ferme ? /interrupteur fermé/ : /interrupteur ouvert/) : NOMS[d.t];
    if (!attendu || !attendu.test(rep)) ko(nom + ' : le symbole dessiné est « ' + d.t + (d.t === 'int' ? (d.ferme ? ' fermé' : ' ouvert') : '') + ' », annoncé « ' + rep + ' »');
    if (q.type === 'texte' && [].concat(q.reponse).length < 3) ko(nom + ' : accepter plusieurs écritures');
    vu('symbole-' + d.t + (d.t === 'int' ? (d.ferme ? '-ferme' : '-ouvert') : ''));
  }
  else if (q.famille === 'role') {
    var r = ROLES.filter(function (x) { return x[0].test(s); });
    if (r.length !== 1) { ko(nom + ' : question de rôle inconnue : « ' + s + ' »'); return; }
    if (bonne !== r[0][1]) ko(nom + ' : « ' + s.slice(0, 50) + ' » → ' + r[0][1] + ', annoncé « ' + bonne + ' »');
  }
  else if (/^boucle/.test(q.famille)) {
    f = lireSchema(q.enonce);
    if (!f || f.forme !== 'boucle') { ko(nom + ' : schéma illisible'); return; }
    var rec = recepteurs(f);
    if (rec.length !== 1) { ko(nom + ' : un seul récepteur attendu'); return; }
    if ((rec[0].t === 'moteur') !== /le moteur tourne/.test(s) || (rec[0].t === 'lampe') !== /la lampe brille/.test(s)) ko(nom + ' : l\'énoncé ne parle pas du récepteur dessiné');
    var oui = passePlace(f, 'boucle');
    if (q.correct !== (oui ? 0 : 1)) ko(nom + ' : la boucle dessinée est ' + (oui ? 'fermée' : 'ouverte') + ', la réponse annoncée dit le contraire');
    vu(oui ? 'boucle-oui' : 'boucle-non');
  }
  else if (q.famille === 'compter') {
    f = lireSchema(q.enonce);
    if (!f) { ko(nom + ' : schéma illisible'); return; }
    if (q.reponse !== recepteurs(f).length) ko(nom + ' : ' + recepteurs(f).length + ' récepteurs dessinés, annoncé ' + q.reponse);
    if (f.dipoles.length > 6) ko(nom + ' : schéma trop chargé');
  }
  else if (/^tension/.test(q.famille)) {
    var U = nombres(/nominale ([\d,]+) V/.exec(s)[0], 'V')[0];
    if (q.famille === 'tension-pile') {
      if (nombres(bonne, 'V')[0] !== U) ko(nom + ' : pour un récepteur ' + U + ' V, annoncé « ' + bonne + ' »');
      if (q.choix.filter(function (c) { return nombres(c, 'V')[0] === U; }).length !== 1) ko(nom + ' : une seule pile doit convenir');
    } else {
      var E = nombres(/pile de ([\d,]+) V/.exec(s)[0], 'V')[0];
      var attenduT = E === U ? /normalement/ : E < U ? /lentement|faiblement/ : /griller/;
      if (!attenduT.test(bonne)) ko(nom + ' : pile ' + E + ' V, récepteur ' + U + ' V, annoncé « ' + bonne + ' »');
      if (E !== U && E / U > 0.75 && E / U < 1.33) ko(nom + ' : tensions trop proches pour trancher (' + E + ' et ' + U + ')');
      if (/moteur/.test(s) !== /^il /.test(bonne)) ko(nom + ' : accord du récepteur');
    }
  }
  else if (q.famille === 'vf') vraiFaux(q, nom, VF);
  else ko(nom + ' : famille inconnue du contrôle');
});

conclure(['symbole-qcm', 'symbole-texte', 'symbole-gen', 'symbole-lampe', 'symbole-moteur', 'symbole-int-ferme', 'symbole-int-ouvert', 'role', 'boucle-ferme', 'boucle-ouvert', 'boucle-grille',
          'boucle-oui', 'boucle-non', 'compter', 'tension-normal', 'tension-faible', 'tension-grille', 'tension-pile', 'vf-0', 'vf-1', 'vf-2', 'vf-3', 'vf-4', 'vf-5', 'vf-6', 'vf-7', 'vf-8', 'vf-9'],
         'LE SYMBOLE EST RECONNU À SA FORME, LA BOUCLE RELUE ET LES TENSIONS COMPARÉES À CÔTÉ : %n QUESTIONS CONFORMES AU PROGRAMME');
