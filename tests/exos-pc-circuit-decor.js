/*
 * Décor commun aux contrôles des exercices d'électricité (5ème) : charge un
 * générateur, relit les schémas de circuits dans leur SVG et refait le
 * raisonnement à côté.
 *
 * Le dipôle est reconnu à sa FORME dessinée (un cercle barré d'une croix,
 * un cercle seul, deux points et un levier, un triangle, un rectangle), pas à
 * une étiquette ; l'interrupteur est fermé si son levier rejoint le second
 * point ; la DEL est passante si elle est tournée dans le sens du courant.
 */
var window = this;
load('js/alea.js');
load('exos/outils.js');
load('exos/pc/5eme/circuit-outils.js');
var G = null;
var MathsExos = { register: function (g) { G = g; } };
window.MathsExos = MathsExos;

var err = [], vus = {}, nb = 0;
function ko(m) { if (err.length < 20 && err.indexOf(m) < 0) err.push(m); }
function vu(k) { vus[k] = (vus[k] || 0) + 1; }
function texte(s) { return s.replace(/<svg[\s\S]*<\/svg>/, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
function nombres(s, unite) { var re = new RegExp('(\\d+(?:,\\d+)?) ' + unite, 'g'), m, out = []; while ((m = re.exec(s))) out.push(+m[1].replace(',', '.')); return out; }

function formeDe(inner) {
  if (/<polygon/.test(inner)) return (inner.match(/<line/g) || []).length > 1 ? 'del' : 'diode';   // la DEL a ses deux flèches
  if (/class="objet"/.test(inner)) return 'objet';
  if (/class="res"/.test(inner)) return 'res';
  if (/class="levier"/.test(inner)) return 'int';
  if (/class="borne-plus"/.test(inner)) return 'gen';
  if (/<circle r="11"/.test(inner)) return /<line/.test(inner) ? 'lampe' : 'moteur';
  return '?';
}
function lireSchema(enonce) {
  var m = /<svg class="exo-figure (circuit|symbole)"[\s\S]*?<\/svg>/.exec(enonce);
  if (!m) return null;
  var svg = m[0], f = { symbole: m[1] === 'symbole', dipoles: [], noeuds: (svg.match(/class="noeud"/g) || []).length };
  f.forme = (/data-forme="(\w+)"/.exec(svg) || [])[1];
  var tg = /class="tension-gen">([\d,]+) V</.exec(svg); f.gen = tg ? +tg[1].replace(',', '.') : null;
  var re = /<g class="dipole"([^>]*)>([\s\S]*?)<\/g>/g, g;
  while ((g = re.exec(svg))) {
    var a = g[1], d = { t: formeDe(g[2]) };
    d.place = (/data-place="(\w+)"/.exec(a) || [])[1];
    d.nom = (/data-nom="([^"]+)"/.exec(a) || [])[1];
    d.grille = /data-grille/.test(a);
    d.courant = +(/data-courant="(\d+)"/.exec(a) || [0, 0])[1];
    d.rot = +(/rotate\((-?\d+)\)/.exec(a) || [0, 0])[1];
    if (d.t === 'int') d.ferme = /class="levier"[^>]*y2="0"/.test(g[2]);
    if (d.t === '?') ko('dipôle de forme inconnue dans un schéma');
    f.dipoles.push(d);
  }
  if (!f.symbole && f.dipoles.filter(function (d) { return d.t === 'gen'; }).length !== 1) ko('un schéma doit avoir un générateur, et un seul');
  // le nom affiché à côté d'un récepteur grillé doit le dire
  f.dipoles.forEach(function (d) { if (d.grille && svg.indexOf(d.nom + ' (grillée)') < 0) ko('une lampe grillée doit être signalée sur le schéma'); });
  return f;
}
function passeDipole(d) { return d.t === 'int' ? d.ferme : d.t === 'del' || d.t === 'diode' ? d.rot === d.courant && !d.grille : !d.grille; }
function passePlace(f, place) { return f.dipoles.filter(function (d) { return d.place === place; }).every(passeDipole); }
function branchesDe(f) { var b = {}; f.dipoles.forEach(function (d) { if (/^b\d/.test(d.place)) b[d.place] = 1; }); return Object.keys(b).sort(); }
// le dipôle nommé est-il parcouru par le courant ?
function parcouru(f, nom) {
  var d = f.dipoles.filter(function (x) { return x.nom === nom; })[0];
  if (!d) { ko('dipôle « ' + nom + ' » introuvable sur le schéma'); return false; }
  if (f.forme === 'boucle') return passePlace(f, 'boucle');
  return passePlace(f, 'principal') && passePlace(f, d.place);
}
function recepteurs(f) { return f.dipoles.filter(function (d) { return d.t === 'lampe' || d.t === 'moteur'; }); }

// Les vérifications communes à toutes les questions.
function commun(q, nom) {
  if (!q.etapes || q.etapes.length < 2) ko(nom + ' : correction trop courte');
  if (!q.indices || !q.indices.length) ko(nom + ' : pas d\'indice');
  if (q.type === 'qcm' || q.type === 'qcm-multi') {
    var uniques = {}; q.choix.forEach(function (c) { uniques[c] = 1; });
    if (Object.keys(uniques).length !== q.choix.length) ko(nom + ' : deux propositions identiques');
  }
  if (q.type === 'qcm' && !(q.correct >= 0 && q.correct < q.choix.length)) ko(nom + ' : la bonne réponse est hors des choix');
  if (q.type === 'qcm-multi' && (!q.corrects || !q.corrects.length || q.corrects.some(function (i) { return !(i >= 0 && i < q.choix.length); }))) ko(nom + ' : cases correctes absentes ou hors des choix');
  if (q.type === 'vraifaux' && q.correct !== 0 && q.correct !== 1) ko(nom + ' : vrai/faux sans réponse');
  if (q.type === 'nombre' && !(typeof q.reponse === 'number' && isFinite(q.reponse) && q.reponse > 0)) ko(nom + ' : réponse numérique absente');
  if (/undefined|NaN/.test(q.enonce + (q.etapes || []).join(' ') + (q.choix || []).join(' '))) ko(nom + ' : « undefined » ou « NaN » dans le texte');
}
// Une affirmation vrai/faux, confrontée à une table tenue par le contrôle.
function vraiFaux(q, nom, table) {
  var s = texte(q.enonce), v = table.filter(function (x) { return x[0].test(s); });
  if (v.length !== 1) { ko(nom + ' : affirmation ' + (v.length ? 'ambiguë' : 'inconnue') + ' : « ' + s + ' »'); return; }
  if (q.correct !== (v[0][1] ? 0 : 1)) ko(nom + ' : « ' + s.slice(0, 70) + ' » devrait être ' + (v[0][1] ? 'vrai' : 'faux'));
  vu('vf-' + table.indexOf(v[0]));
}
function reconnaitre(q, nom) {
  var f = lireSchema(q.enonce);
  if (!f) { ko(nom + ' : schéma illisible'); return; }
  var serie = f.forme === 'boucle';
  if (serie !== (branchesDe(f).length === 0) || serie !== (f.noeuds === 0)) ko(nom + ' : la forme du schéma et ses nœuds se contredisent');
  if (q.choix[q.correct] !== (serie ? 'en série' : 'en dérivation')) ko(nom + ' : schéma ' + (serie ? 'en série' : 'en dérivation') + ', annoncé « ' + q.choix[q.correct] + ' »');
  if (recepteurs(f).length < 2) ko(nom + ' : il faut au moins deux récepteurs pour parler de série ou de dérivation');
}
function tirer(n, verifie) {
  for (var palier = 1; palier <= 4; palier++) for (var g = 0; g < n; g++) {
    var q = G.genere(MathsAlea(palier * 15485863 + g), palier), nom = 'palier ' + palier + ', ' + q.famille;
    nb++; commun(q, nom); vu(q.famille);
    verifie(q, nom, texte(q.enonce), palier);
  }
}
function conclure(attendues, message) {
  attendues.forEach(function (k) { if (!vus[k]) ko('jamais vu : ' + k); });
  if (err.length) { print('ÉCHEC'); err.forEach(function (e) { print('  ' + e); }); }
  else print(message.replace('%n', nb));
}
