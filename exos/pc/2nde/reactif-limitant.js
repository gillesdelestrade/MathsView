/*
 * pc-reactif-limitant — réactif limitant et bilan de matière (leçon 2nde
 * « Réactif limitant et bilan de matière », fiche A10 (2) du livre de la classe).
 *
 *   P1  réactif, produit ou espèce spectatrice d'après un diagramme en barres
 *       état initial / état final, endothermique ou exothermique d'après la
 *       température, des vrai/faux ;
 *   P2  réactif limitant et quantité restante quand tous les coefficients
 *       valent 1 ;
 *   P3  réactif limitant avec des coefficients quelconques, mélange
 *       stœchiométrique ou non ;
 *   P4  le bilan : quantité de produit formée, quantité consommée ou
 *       restante du réactif en excès.
 *
 * Comme le livre, pas de tableau d'avancement : on compare les rapports
 * quantité initiale ÷ coefficient, puis on raisonne par proportionnalité.
 * Les quantités sont comptées en dixièmes de mole (des entiers) et tout le
 * bilan est CALCULÉ à partir des coefficients et des quantités initiales.
 */
(function () {
  'use strict';

  function h(f, q) { return f.replace(/(\d+)/g, '<sub>$1</sub>') + (q ? '<sup>' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') + '</sup>' : ''); }
  // [réactifs [écriture, coefficient], produits [écriture, coefficient]]
  var REACTIONS = [
    { r: [[h('CH4'), 1], [h('O2'), 2]], p: [[h('CO2'), 1], [h('H2O'), 2]] },
    { r: [[h('H2'), 2], [h('O2'), 1]], p: [[h('H2O'), 2]] },
    { r: [[h('N2'), 1], [h('H2'), 3]], p: [[h('NH3'), 2]] },
    { r: [[h('Cu', 2), 1], [h('HO', -1), 2]], p: [[h('Cu(OH)2'), 1]] },
    { r: [[h('Fe'), 1], [h('H', 1), 2]], p: [[h('Fe', 2), 1], [h('H2'), 1]] },
    { r: [[h('Zn'), 1], [h('H', 1), 2]], p: [[h('Zn', 2), 1], [h('H2'), 1]] },
    { r: [[h('Mg'), 2], [h('O2'), 1]], p: [[h('MgO'), 2]] },
    { r: [[h('Al'), 4], [h('O2'), 3]], p: [[h('Al2O3'), 2]] },
    { r: [[h('Na'), 2], [h('Cl2'), 1]], p: [[h('NaCl'), 2]] },
    { r: [[h('C3H8'), 1], [h('O2'), 5]], p: [[h('CO2'), 3], [h('H2O'), 4]] },
    { r: [[h('Fe', 3), 1], [h('HO', -1), 3]], p: [[h('Fe(OH)3'), 1]] }
  ];
  var SIMPLES = [
    { r: [[h('C'), 1], [h('O2'), 1]], p: [[h('CO2'), 1]] },
    { r: [[h('Ag', 1), 1], [h('Cl', -1), 1]], p: [[h('AgCl'), 1]] },
    { r: [[h('Fe'), 1], [h('S'), 1]], p: [[h('FeS'), 1]] },
    { r: [[h('Cu', 2), 1], [h('Zn'), 1]], p: [[h('Cu'), 1], [h('Zn', 2), 1]] },
    { r: [[h('Ba', 2), 1], [h('SO4', -2), 1]], p: [[h('BaSO4'), 1]] }
  ];

  /* --- Les écritures ---------------------------------------------------- */
  function b(t) { return '<b>' + t + '</b>'; }
  function p(t) { return '<p>' + t + '</p>'; }
  function nb(v) { return (v / 10).toFixed(1).replace('.', ','); }
  function equation(R) {
    function cote(a) { return a.map(function (x) { return (x[1] > 1 ? x[1] + ' ' : '') + x[0]; }).join(' + '); }
    return cote(R.r) + ' → ' + cote(R.p);
  }
  function bloc(R) { return '<p style="font-size:1.1em;margin:.5rem 0 .5rem 1rem">' + equation(R) + '</p>'; }

  /* --- Une situation : la réaction, les quantités initiales, le bilan ----- */
  // stoechio : true (mélange stœchiométrique), false (un réactif limitant), null (au hasard)
  function situation(rnd, liste, stoechio) {
    var R = rnd.choix(liste), x = rnd.choix([5, 10, 15, 20, 30]), st = stoechio === null ? rnd.booleen(0.2) : stoechio;
    var lim = rnd.entier(0, 1), extra = st ? 0 : rnd.choix([5, 10, 20]);
    var ni = R.r.map(function (r, i) { return r[1] * (i === lim ? x : x + extra); });
    var rap = ni.map(function (v, i) { return v / R.r[i][1]; });
    return { R: R, ni: ni, rap: rap, x: x, st: st, lim: st ? -1 : lim, exc: st ? -1 : 1 - lim,
             conso: R.r.map(function (r) { return r[1] * x; }), reste: ni.map(function (v, i) { return v - R.r[i][1] * x; }), forme: R.p.map(function (q) { return q[1] * x; }) };
  }
  function presente(S) {
    return p('On réalise la transformation chimique totale d\'équation :') + bloc(S.R) +
           p('État initial : ' + b(nb(S.ni[0]) + ' mol') + ' de ' + S.R.r[0][0] + ' et ' + b(nb(S.ni[1]) + ' mol') + ' de ' + S.R.r[1][0] + '.');
  }
  function etapeRapports(S) { return 'On calcule quantité initiale ÷ coefficient. ' + S.R.r.map(function (r, i) { return r[0] + ' : ' + nb(S.ni[i]) + ' ÷ ' + r[1] + ' = ' + nb(S.rap[i]); }).join(' ; ') + '.'; }
  function etapeVerdict(S) {
    return S.st ? 'Les deux rapports sont égaux : le mélange est ' + b('stœchiométrique') + ', les deux réactifs sont entièrement consommés.'
                : 'Le plus petit rapport est celui de ' + S.R.r[S.lim][0] + ' : ' + b(S.R.r[S.lim][0]) + ' est le réactif limitant.';
  }

  /* ======================================================================= */
  /* P1 — lire un diagramme, endothermique ou exothermique                   */
  /* ======================================================================= */
  var COUL = ['#d97706', '#dc2626', '#16a34a', '#92400e'];
  function diagramme(E) {
    var W = 380, Hh = 190, base = 150, pas = 34, larg = 20, ech = 6;
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + Hh + '" viewBox="0 0 ' + W + ' ' + Hh + '" style="display:block;margin:.4rem 0;background:#ffffff;border-radius:8px">';
    ['i', 'f'].forEach(function (etat, g) {
      var cx = g ? 280 : 100;
      s += '<line x1="' + (cx - 80) + '" y1="' + base + '" x2="' + (cx + 80) + '" y2="' + base + '" stroke="#64748b" stroke-width="1.5"/>';
      s += '<text x="' + cx + '" y="' + (base + 34) + '" text-anchor="middle" font-size="12" fill="#64748b" font-family="sans-serif">' + (g ? 'État final' : 'État initial') + '</text>';
      E.forEach(function (e, k) {
        var x = cx + (k - (E.length - 1) / 2) * pas, v = g ? e.nf : e.ni;
        s += '<rect data-e="' + e.nom + '" data-s="' + etat + '" x="' + (x - larg / 2) + '" y="' + (base - v * ech) + '" width="' + larg + '" height="' + (v * ech) + '" fill="' + COUL[k] + '"/>';
        s += '<text x="' + x + '" y="' + (base + 15) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b" font-family="sans-serif">' + e.nom + '</text>';
      });
    });
    return s + '</svg>';
  }
  var ROLES = [['r', 'un réactif'], ['p', 'un produit'], ['s', 'une espèce spectatrice']];
  function evolution(rnd) {
    var types = rnd.melange(['r', 'p'].concat(rnd.melange(['r', 'p', 's']).slice(0, rnd.entier(1, 2))));
    var E = types.map(function (t, k) {
      var ni, nf;
      if (t === 'r') { ni = rnd.entier(8, 20); nf = rnd.entier(0, ni - 5); }
      else if (t === 'p') { ni = rnd.choix([0, 0, 2]); nf = rnd.entier(ni + 5, 20); }
      else { ni = nf = rnd.entier(6, 16); }
      return { nom: 'ABCD'.charAt(k), type: t, ni: ni, nf: nf };
    });
    var e = rnd.choix(E), choix = ROLES.map(function (x) { return x[1]; }), bon = ROLES.filter(function (x) { return x[0] === e.type; })[0][1];
    return { famille: 'evolution', enonce: p('Le diagramme donne les quantités de matière des espèces d\'un système chimique, avant et après une transformation :') + diagramme(E) + p('L\'espèce ' + b(e.nom) + ' est :'),
             type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: ['On compare la barre de ' + e.nom + ' à l\'état initial et à l\'état final.',
                      e.type === 'r' ? 'Sa quantité de matière diminue : ' + e.nom + ' est consommée, c\'est ' + b('un réactif') + '.' : e.type === 'p' ? 'Sa quantité de matière augmente : ' + e.nom + ' est formée, c\'est ' + b('un produit') + '.'
                        : 'Sa quantité de matière ne varie pas : ' + e.nom + ' n\'intervient pas, c\'est ' + b('une espèce spectatrice') + '.'],
             indices: ['Un réactif est consommé, un produit est formé.', 'Une espèce spectatrice garde la même quantité de matière.'], duree: 40 };
  }
  function thermoVf(rnd) {
    var Ti = rnd.entier(18, 25), exo = rnd.booleen(0.5), Tf = exo ? Ti + rnd.entier(5, 25) : Ti - rnd.entier(4, 15), ditExo = rnd.booleen(0.5), vrai = ditExo === exo;
    return { famille: 'thermo-vf', enonce: p('Au cours d\'une transformation chimique, la température du système passe de ' + b(Ti + ' °C') + ' à ' + b(Tf + ' °C') + '.') + p('Vrai ou faux : cette transformation est ' + (ditExo ? 'exothermique' : 'endothermique') + '.'),
             type: 'vraifaux', correct: vrai ? 0 : 1,
             etapes: ['La température du système ' + (exo ? 'augmente' : 'diminue') + ' : le système ' + (exo ? 'libère de l\'énergie' : 'reçoit de l\'énergie') + '.', (vrai ? b('Vrai') : b('Faux')) + ' : la transformation est ' + b(exo ? 'exothermique' : 'endothermique') + '.'],
             indices: ['La température monte-t-elle ou descend-elle ?', 'Exothermique : le système libère de l\'énergie, sa température augmente.'], duree: 35 };
  }
  var NOTIONS = [
    { q: 'le réactif limitant est entièrement consommé à l\'état final', vrai: true, d: 'C\'est sa disparition qui arrête la transformation.' },
    { q: 'le réactif limitant est toujours celui dont la quantité de matière initiale est la plus petite', vrai: false, d: 'Il faut tenir compte des coefficients : on compare les rapports quantité initiale ÷ coefficient.' },
    { q: 'dans un mélange stœchiométrique, les deux réactifs sont entièrement consommés', vrai: true, d: 'Il ne reste aucun réactif à l\'état final.' },
    { q: 'la quantité de matière d\'un produit diminue au cours de la transformation', vrai: false, d: 'Elle augmente : un produit est formé.' },
    { q: 'la quantité de matière d\'une espèce spectatrice ne varie pas', vrai: true, d: 'Elle n\'intervient pas dans la transformation.' },
    { q: 'lors d\'une transformation exothermique, la température du système augmente', vrai: true, d: 'Le système libère de l\'énergie.' },
    { q: 'lors d\'une transformation endothermique, le système libère de l\'énergie', vrai: false, d: 'Il en reçoit du milieu extérieur : sa température diminue.' },
    { q: 'l\'état final est l\'état du système une fois la transformation terminée', vrai: true, d: 'L\'état initial, lui, est l\'état juste avant le début de la transformation.' },
    { q: 'à l\'état final d\'une transformation totale, il reste toujours un peu de chaque réactif', vrai: false, d: 'Le réactif limitant, au moins, est entièrement consommé.' }
  ];
  function notion(rnd) {
    var v = rnd.choix(NOTIONS);
    return { famille: 'notion-vf', enonce: p('Vrai ou faux : ' + v.q + '.'), type: 'vraifaux', correct: v.vrai ? 0 : 1,
             etapes: [(v.vrai ? b('Vrai') : b('Faux')) + '. ' + v.d, 'À retenir : une transformation totale s\'arrête quand le réactif limitant est entièrement consommé.'], indices: ['Relis la définition dans la leçon.'], duree: 30 };
  }

  /* ======================================================================= */
  /* P2 et P3 — le réactif limitant                                          */
  /* ======================================================================= */
  var AUCUN = 'aucun : le mélange est stœchiométrique';
  function limitant(rnd, simple) {
    var S = situation(rnd, simple ? SIMPLES : REACTIONS, null), choix = [S.R.r[0][0], S.R.r[1][0], AUCUN], bon = S.st ? AUCUN : S.R.r[S.lim][0];
    return { famille: simple ? 'limitant-simple' : 'limitant', enonce: presente(S) + p('Quel est le ' + b('réactif limitant') + ' ?'), type: 'qcm', choix: choix, correct: choix.indexOf(bon),
             etapes: [etapeRapports(S), etapeVerdict(S)],
             indices: [simple ? 'Les deux coefficients valent 1 : compare directement les quantités.' : 'Divise chaque quantité initiale par le coefficient du réactif.', 'Le plus petit rapport désigne le réactif limitant.'], duree: simple ? 45 : 70 };
  }
  function resteSimple(rnd) {
    var S = situation(rnd, SIMPLES, false), e = S.R.r[S.exc][0];
    return { famille: 'reste-simple', enonce: presente(S) + p('Calculer la quantité de matière de ' + b(e) + ' restant à l\'état final, en mol.'), type: 'nombre', reponse: S.reste[S.exc] / 10, unite: 'mol',
             etapes: [etapeRapports(S), etapeVerdict(S), 'Les coefficients valent 1 : il se consomme autant de ' + e + ', soit ' + nb(S.conso[S.exc]) + ' mol.', 'Il en reste ' + nb(S.ni[S.exc]) + ' − ' + nb(S.conso[S.exc]) + ' = ' + b(nb(S.reste[S.exc]) + ' mol') + '.'],
             indices: ['Trouve d\'abord le réactif limitant : il est entièrement consommé.', 'L\'autre réactif est consommé en même quantité.'], duree: 60 };
  }
  function stoechioVf(rnd) {
    var S = situation(rnd, REACTIONS, rnd.booleen(0.45));
    return { famille: 'stoechio-vf', enonce: presente(S) + p('Vrai ou faux : ce mélange est stœchiométrique.'), type: 'vraifaux', correct: S.st ? 0 : 1,
             etapes: [etapeRapports(S), (S.st ? b('Vrai') : b('Faux')) + '. ' + (S.st ? 'Les deux rapports sont égaux : les deux réactifs sont entièrement consommés.' : 'Les rapports sont différents : ' + S.R.r[S.lim][0] + ' est limitant, il reste ' + nb(S.reste[S.exc]) + ' mol de ' + S.R.r[S.exc][0] + '.')],
             indices: ['Un mélange est stœchiométrique si les rapports quantité initiale ÷ coefficient sont égaux.'], duree: 60 };
  }

  /* ======================================================================= */
  /* P4 — le bilan                                                           */
  /* ======================================================================= */
  function bilan(rnd) {
    var S = situation(rnd, REACTIONS, false), r = rnd.entier(1, 100), L = S.R.r[S.lim], X = S.R.r[S.exc], et = [etapeRapports(S), etapeVerdict(S) + ' Il est entièrement consommé : ' + nb(S.ni[S.lim]) + ' mol.'];
    if (r <= 40) {
      var k = rnd.entier(0, S.R.p.length - 1), P = S.R.p[k];
      return { famille: 'forme', enonce: presente(S) + p('Calculer la quantité de matière de ' + b(P[0]) + ' formée, en mol.'), type: 'nombre', reponse: S.forme[k] / 10, unite: 'mol',
               etapes: et.concat(['Proportionnalité avec les coefficients : n(' + P[0] + ') formé = ' + P[1] + ' × ' + nb(S.x) + ' = ' + b(nb(S.forme[k]) + ' mol') + '.']),
               indices: ['Cherche d\'abord le réactif limitant.', 'Les quantités formées sont proportionnelles aux coefficients.'], duree: 90 };
    }
    var conso = 'Proportionnalité avec les coefficients : n(' + X[0] + ') consommé = ' + X[1] + ' × ' + nb(S.x) + ' = ' + nb(S.conso[S.exc]) + ' mol.';
    if (r <= 68) return { famille: 'conso', enonce: presente(S) + p('Calculer la quantité de matière de ' + b(X[0]) + ' consommée, en mol.'), type: 'nombre', reponse: S.conso[S.exc] / 10, unite: 'mol',
                          etapes: et.concat([conso, 'Il se consomme ' + b(nb(S.conso[S.exc]) + ' mol') + ' de ' + X[0] + '.']),
                          indices: ['Cherche d\'abord le réactif limitant.', X[0] + ' n\'est pas entièrement consommé.'], duree: 90 };
    return { famille: 'reste', enonce: presente(S) + p('Calculer la quantité de matière de ' + b(X[0]) + ' restant à l\'état final, en mol.'), type: 'nombre', reponse: S.reste[S.exc] / 10, unite: 'mol',
             etapes: et.concat([conso, 'Il en reste ' + nb(S.ni[S.exc]) + ' − ' + nb(S.conso[S.exc]) + ' = ' + b(nb(S.reste[S.exc]) + ' mol') + '.']),
             indices: ['Cherche d\'abord le réactif limitant.', 'Quantité restante = quantité initiale − quantité consommée.'], duree: 100 };
  }

  MathsExos.register({
    id: 'pc-reactif-limitant',
    competence: 'pc-reactif-limitant',
    level: '2nde',
    titre: 'Réactif limitant et bilan de matière',
    paliers: 4,
    genere: function (rnd, palier) {
      var r = rnd.entier(1, 100);
      if (palier === 1) return r <= 40 ? evolution(rnd) : r <= 68 ? thermoVf(rnd) : notion(rnd);
      if (palier === 2) return r <= 60 ? limitant(rnd, true) : resteSimple(rnd);
      if (palier === 3) return r <= 62 ? limitant(rnd, false) : stoechioVf(rnd);
      return bilan(rnd);
    }
  });
})();
