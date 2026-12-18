/*
 * Les exercices « Conducteurs et isolants » (5ème, physique-chimie).
 *
 * Le contrôle tient sa propre table des matières (métaux et graphite
 * conducteurs, le reste isolant) et s'en sert partout : objet nommé dans
 * l'énoncé, objet dessiné dans le circuit-test, liste à trier. Les schémas
 * sont relus dans leur SVG : levier de l'interrupteur, rotation de la diode
 * comparée au sens du courant, flèches qui distinguent la DEL de la diode.
 */
load('tests/exos-pc-circuit-decor.js');
load('exos/pc/5eme/conducteurs-isolants.js');
if (!G || G.id !== 'pc-conducteurs-isolants' || G.level !== '5eme' || G.competence !== 'pc-conducteurs-isolants') { print('ÉCHEC : le générateur ne s\'enregistre pas comme prévu'); throw new Error('register'); }

var CONDUCTEURS = /cuivre|fer\b|aluminium|acier|zinc|argent|mine de crayon/, ISOLANTS = /plastique|verre|bois|papier|caoutchouc|liège|porcelaine/;
// vrai : conducteur ; faux : isolant ; null : matière inconnue du contrôle
function conduit(nom) {
  var c = CONDUCTEURS.test(nom), i = ISOLANTS.test(nom);
  if (c === i) { ko('matière inconnue ou ambiguë : « ' + nom + ' »'); return null; }
  return c;
}
var VF = [[/Tous les métaux sont conducteurs/, true], [/Tous les conducteurs sont des métaux/, false], [/graphite de la mine de crayon est conducteur/, true], [/eau salée conduit mieux/, true],
          [/L'air est un conducteur/, false], [/Un interrupteur ouvert se comporte comme un isolant/, true], [/Un interrupteur fermé se comporte comme un isolant/, false],
          [/dans les deux sens/, false], [/diode se comporte comme un interrupteur ouvert/, true], [/mains mouillées/, false], [/sert à isoler le fil/, true], [/place un isolant dans un circuit/, true]];
var SAVOIR = [[/quelle partie conduit/, /cuivre/], [/À quoi sert la gaine/, /isoler/], [/qu'est-ce qui empêche le courant/, /air entre/], [/mains mouillées/, /conduisent/],
              [/Qu'ont en commun/, /métaux, donc des conducteurs/], [/dans un seul sens/, /diode/]];
var MOTS = [[/qui laisse passer/, 'conducteur'], [/qui ne laisse pas passer/, 'isolant'], [/dans un seul sens/, 'diode']];
function parmi(table, s, nom) {
  var r = table.filter(function (x) { return x[0].test(s); });
  if (r.length !== 1) { ko(nom + ' : question inconnue ou ambiguë : « ' + s + ' »'); return null; }
  vu(nom.replace(/^.*, /, '') + '#' + table.indexOf(r[0]));
  return r[0][1];
}

tirer(500, function (q, nom, s) {
  var f, c, bonne = q.type === 'qcm' ? q.choix[q.correct] : null;
  if (/^matiere/.test(q.famille)) {
    c = conduit(s); if (c === null) return;
    if (q.type === 'qcm' ? bonne !== (c ? 'un conducteur' : 'un isolant') : q.correct !== (c ? 0 : 1)) ko(nom + ' : « ' + s + ' » — c\'est un ' + (c ? 'conducteur' : 'isolant') + ', la réponse annoncée dit le contraire');
    if (q.famille !== 'matiere-' + (c ? 'conducteur' : 'isolant')) ko(nom + ' : famille mal nommée');
    vu('matiere-' + q.type);
  }
  else if (/^test/.test(q.famille)) {
    f = lireSchema(q.enonce);
    if (!f || f.forme !== 'boucle') { ko(nom + ' : schéma illisible'); return; }
    var objets = f.dipoles.filter(function (d) { return d.t === 'objet'; });
    if (objets.length !== 1 || recepteurs(f).length !== 1) { ko(nom + ' : un objet et une lampe attendus'); return; }
    if (s.indexOf(objets[0].nom) < 0) ko(nom + ' : l\'énoncé ne nomme pas l\'objet dessiné (« ' + objets[0].nom + ' »)');
    c = conduit(objets[0].nom); if (c === null) return;
    var inters = f.dipoles.filter(function (d) { return d.t === 'int'; });
    var oui = c && inters.every(function (d) { return d.ferme; });
    if (q.correct !== (oui ? 0 : 1)) ko(nom + ' : ' + objets[0].nom + (inters.length ? ', interrupteur ' + (inters[0].ferme ? 'fermé' : 'ouvert') : '') + ' → la lampe ' + (oui ? 'brille' : 'est éteinte') + ', la réponse annoncée dit le contraire');
    vu('test-' + (c ? 'conducteur' : 'isolant') + (inters.length ? '-int-' + (inters[0].ferme ? 'ferme' : 'ouvert') : ''));
  }
  else if (/^deduire/.test(q.famille)) {
    var brille = /la lampe brille/.test(s);
    if (brille === /reste éteinte/.test(s)) { ko(nom + ' : la lampe brille-t-elle ?'); return; }
    if (q.famille === 'deduire-matiere') { if (bonne !== (brille ? 'conductrice' : 'isolante')) ko(nom + ' : lampe ' + (brille ? 'allumée' : 'éteinte') + ', annoncé « ' + bonne + ' »'); }
    else {
      var justes = q.choix.filter(function (x) { return conduit(x) === brille; });
      if (justes.length !== 1) ko(nom + ' : un seul objet de la liste doit convenir');
      if (conduit(bonne) !== brille) ko(nom + ' : lampe ' + (brille ? 'allumée' : 'éteinte') + ', annoncé « ' + bonne + ' »');
    }
    vu('deduire-' + (brille ? 'brille' : 'eteinte'));
  }
  else if (/^trier/.test(q.famille)) {
    var veutC = /tous les conducteurs/.test(s);
    if (veutC === /tous les isolants/.test(s)) { ko(nom + ' : que faut-il cocher ?'); return; }
    var attendus = []; q.choix.forEach(function (x, i) { if (conduit(x) === veutC) attendus.push(i); });
    if (attendus.join() !== q.corrects.slice().sort().join()) ko(nom + ' : cases attendues ' + attendus.join() + ', annoncées ' + q.corrects.join() + ' (' + q.choix.join(' ; ') + ')');
    if (attendus.length === q.choix.length) ko(nom + ' : toutes les cases à cocher, la question ne trie rien');
    // la correction doit ranger chaque objet du bon côté
    var e = q.etapes.map(function (x) { return x.replace(/<[^>]+>/g, ''); });
    if (ISOLANTS.test(e[0].replace(/^Conducteurs \(métaux et graphite\)/, '')) || CONDUCTEURS.test(e[1].replace(/Il fallait.*$/, ''))) ko(nom + ' : la correction range un objet du mauvais côté');
  }
  else if (/^interrupteur/.test(q.famille)) {
    f = lireSchema(q.enonce);
    if (!f || !f.symbole || f.dipoles.length !== 1 || f.dipoles[0].t !== 'int') { ko(nom + ' : symbole d\'interrupteur illisible'); return; }
    if (bonne !== (f.dipoles[0].ferme ? 'un conducteur' : 'un isolant')) ko(nom + ' : interrupteur dessiné ' + (f.dipoles[0].ferme ? 'fermé' : 'ouvert') + ', annoncé « ' + bonne + ' »');
  }
  else if (/^diode/.test(q.famille)) {
    f = lireSchema(q.enonce);
    if (!f) { ko(nom + ' : schéma illisible'); return; }
    if (q.famille === 'diode-symbole') {
      var t = f.dipoles[0].t;
      if (bonne !== (t === 'diode' ? 'une diode' : t === 'del' ? 'une DEL' : '?')) ko(nom + ' : symbole dessiné « ' + t + ' », annoncé « ' + bonne + ' »');
      vu('symbole-' + t);
    } else if (q.famille === 'diode-sens') {
      if (f.dipoles[0].t !== 'diode') { ko(nom + ' : une diode attendue'); return; }
      // rotation 0 : la pointe du triangle est à droite
      if (bonne !== (f.dipoles[0].rot === 0 ? 'de gauche à droite' : 'de droite à gauche')) ko(nom + ' : pointe tournée vers la ' + (f.dipoles[0].rot === 0 ? 'droite' : 'gauche') + ', annoncé « ' + bonne + ' »');
      vu('sens-' + f.dipoles[0].rot);
    } else {
      var ds = f.dipoles.filter(function (d) { return d.t === 'diode'; });
      if (f.forme !== 'boucle' || ds.length !== 1 || recepteurs(f).length !== 1) { ko(nom + ' : une diode et une lampe attendues'); return; }
      var passante = ds[0].rot === ds[0].courant, boucleOk = passePlace(f, 'boucle');
      if (q.famille === 'diode-comme') {
        if (bonne !== (passante ? 'un interrupteur fermé' : 'un interrupteur ouvert')) ko(nom + ' : diode ' + (passante ? 'passante' : 'bloquante') + ', annoncé « ' + bonne + ' »');
        if (f.dipoles.some(function (d) { return d.t === 'int'; })) ko(nom + ' : pas d\'interrupteur dans cette question');
      } else if (q.correct !== (boucleOk ? 0 : 1)) ko(nom + ' : la boucle dessinée ' + (boucleOk ? 'laisse' : 'ne laisse pas') + ' passer le courant, la réponse annoncée dit le contraire');
      vu('diode-' + (passante ? 'passante' : 'bloquante') + '-fil-' + (ds[0].courant === 0 ? 'haut' : 'bas'));
      if (f.dipoles.some(function (d) { return d.t === 'int'; })) vu('diode-avec-int');
    }
  }
  else if (q.famille === 'vf') vraiFaux(q, nom, VF);
  else if (q.famille === 'savoir') { var a = parmi(SAVOIR, s, nom); if (a && !a.test(bonne)) ko(nom + ' : « ' + s.slice(0, 50) + ' » — annoncé « ' + bonne + ' »'); }
  else if (q.famille === 'mot') {
    var m = parmi(MOTS, s, nom), reps = [].concat(q.reponse);
    if (m && reps[0] !== m) ko(nom + ' : « ' + s.slice(0, 50) + ' » → ' + m + ', annoncé « ' + reps[0] + ' »');
    if (reps.length < 3) ko(nom + ' : accepter plusieurs écritures');
  }
  else ko(nom + ' : famille inconnue du contrôle');
});

var attendues = ['matiere-conducteur', 'matiere-isolant', 'matiere-qcm', 'matiere-vraifaux', 'test-oui', 'test-non', 'test-conducteur', 'test-isolant', 'test-conducteur-int-ferme', 'test-conducteur-int-ouvert',
                 'test-isolant-int-ferme', 'deduire-matiere', 'deduire-objet', 'deduire-brille', 'deduire-eteinte', 'trier-conducteurs', 'trier-isolants', 'interrupteur-ferme', 'interrupteur-ouvert',
                 'diode-symbole', 'symbole-diode', 'symbole-del', 'diode-sens', 'sens-0', 'sens-180', 'diode-comme', 'diode-circuit-oui', 'diode-circuit-non',
                 'diode-passante-fil-haut', 'diode-passante-fil-bas', 'diode-bloquante-fil-haut', 'diode-bloquante-fil-bas', 'diode-avec-int', 'vf', 'savoir', 'mot'];
for (var i = 0; i < 12; i++) attendues.push('vf-' + i);
for (i = 0; i < 6; i++) attendues.push('savoir#' + i);
for (i = 0; i < 3; i++) attendues.push('mot#' + i);
conclure(attendues, 'CHAQUE OBJET EST RANGÉ D\'APRÈS LA TABLE DU CONTRÔLE, INTERRUPTEURS ET DIODES SONT RELUS SUR LE SCHÉMA : %n QUESTIONS CONFORMES AU PROGRAMME');
