/*
 * Les schémas de circuits des exercices d'électricité (5ème, physique-chimie).
 *
 * Un circuit se décrit en quelques mots :
 *
 *   { gen: 4.5, boucle: [dipôle, dipôle…] }                      une seule boucle (série)
 *   { gen: 4.5, principal: [dipôle…], branches: [[…], […]] }      une échelle (dérivation)
 *
 * et un dipôle : { t: 'lampe' | 'moteur' | 'int' | 'del' | 'diode' | 'res' | 'objet',
 *                  nom: 'L1', ferme: true, grille: true, sens: 1 | -1,
 *                  conducteur: true }
 *
 * La diode se dessine comme la DEL, sans ses deux flèches. L'« objet » est un
 * objet quelconque glissé dans le circuit (un clou, une règle…) : un petit
 * rectangle gris, qui laisse passer le courant si `conducteur` est vrai.
 *
 * Le générateur est dessiné à gauche, borne + en haut : le courant part par
 * le haut, parcourt le fil du haut de gauche à droite, descend, et revient
 * par le fil du bas. Une DEL de `sens` 1 a sa pointe dans ce sens-là.
 *
 * Chaque dipôle est un <g class="dipole"> qui dit où il est (data-place :
 * « boucle », « principal », « b0 », « b1 »…), dans quel sens le courant le
 * traverserait (data-courant, en degrés) et, pour un récepteur grillé,
 * data-grille. Le contrôle relit ces schémas et refait le raisonnement à
 * côté : la forme dessinée dit le dipôle, le levier dit si l'interrupteur
 * est fermé, la rotation de la DEL dit son sens.
 *
 * À charger AVANT exos/pc/5eme/circuit-*.js.
 */
(function (global) {
  'use strict';
  var ENCRE = '#1e293b', GRIS = '#94a3b8';

  /* Le symbole, à l'horizontale, centré sur l'origine. `demi` : sa demi-longueur sur le fil. */
  var DEMI = { lampe: 11, moteur: 11, int: 10, del: 8, diode: 8, res: 13, objet: 16, gen: 3 };
  function trait(x1, y1, x2, y2, c, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || ENCRE) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"/>'; }
  function forme(c) {
    var col = c.grille ? GRIS : ENCRE;
    switch (c.t) {
      case 'lampe': return '<circle r="11" fill="#fff" stroke="' + col + '" stroke-width="2"/>' + trait(-7.8, -7.8, 7.8, 7.8, col) + trait(-7.8, 7.8, 7.8, -7.8, col);
      case 'moteur': return '<circle r="11" fill="#fff" stroke="' + col + '" stroke-width="2"/>';
      case 'int': return '<circle cx="-10" cy="0" r="2.2" fill="' + ENCRE + '"/><circle cx="10" cy="0" r="2.2" fill="' + ENCRE + '"/>' +
                         '<line class="levier" x1="-10" y1="0" x2="' + (c.ferme ? 10 : 8) + '" y2="' + (c.ferme ? 0 : -9) + '" stroke="' + ENCRE + '" stroke-width="2" stroke-linecap="round"/>';
      case 'del': return '<polygon points="-8,-8 -8,8 8,0" fill="#fff" stroke="' + col + '" stroke-width="2" stroke-linejoin="round"/>' + trait(8, -8, 8, 8, col) +
                         trait(-2, -11, 4, -18, col, 1.4) + trait(4, -18, 0.6, -17, col, 1.4) + trait(4, -18, 3.4, -14.6, col, 1.4) +
                         trait(5, -11, 11, -18, col, 1.4) + trait(11, -18, 7.6, -17, col, 1.4) + trait(11, -18, 10.4, -14.6, col, 1.4);
      case 'diode': return '<polygon points="-8,-8 -8,8 8,0" fill="#fff" stroke="' + ENCRE + '" stroke-width="2" stroke-linejoin="round"/>' + trait(8, -8, 8, 8);
      case 'objet': return '<rect class="objet" x="-16" y="-5" width="32" height="10" rx="2" fill="#cbd5e1" stroke="' + ENCRE + '" stroke-width="2"/>';
      case 'res': return '<rect class="res" x="-13" y="-5" width="26" height="10" fill="#fff" stroke="' + ENCRE + '" stroke-width="2"/>';
      default: return '<line class="borne-plus" x1="3" y1="-11" x2="3" y2="11" stroke="' + ENCRE + '" stroke-width="2"/>' +
                      '<line class="borne-moins" x1="-3" y1="-5.5" x2="-3" y2="5.5" stroke="' + ENCRE + '" stroke-width="4.5"/>';
    }
  }
  function texte(x, y, s, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.t || 11) + '" text-anchor="' + (o.a || 'middle') + '" fill="' + (o.c || '#334155') + '"' + (o.g ? ' font-weight="700"' : '') + (o.k ? ' class="' + o.k + '"' : '') + '>' + s + '</text>';
  }
  function etiquette(c) { return c.nom ? c.nom + (c.grille ? ' (grillée)' : '') : ''; }

  // Un fil de A vers B (le sens du courant), avec ses dipôles régulièrement répartis.
  function ligne(ax, ay, bx, by, comps, place, cote) {
    var s = [], dx = bx - ax, dy = by - ay, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
    var angle = Math.round(Math.atan2(dy, dx) * 180 / Math.PI), d = 0;
    (comps || []).forEach(function (c, i) {
      var pos = L * (i + 1) / (comps.length + 1), h = DEMI[c.t];
      s.push(trait(+(ax + ux * d).toFixed(1), +(ay + uy * d).toFixed(1), +(ax + ux * (pos - h)).toFixed(1), +(ay + uy * (pos - h)).toFixed(1)));
      var x = +(ax + ux * pos).toFixed(1), y = +(ay + uy * pos).toFixed(1);
      var rot = c.t === 'gen' ? angle : ((angle + ((c.t === 'del' || c.t === 'diode') && c.sens < 0 ? 180 : 0)) % 360 + 360) % 360;
      s.push('<g class="dipole" data-place="' + place + '" data-courant="' + ((angle % 360) + 360) % 360 + '"' + (c.grille ? ' data-grille="1"' : '') +
             (c.nom ? ' data-nom="' + c.nom + '"' : '') + ' transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' + forme(c) + '</g>');
      if (c.t === 'moteur') s.push(texte(x, y + 4, 'M', { g: true, c: c.grille ? GRIS : ENCRE, k: 'moteur-m' }));
      var e = etiquette(c);
      if (e) {
        if (cote === 'haut') s.push(texte(x, y - (c.t === 'del' ? 22 : 16), e));
        else if (cote === 'bas') s.push(texte(x, y + (c.t === 'del' ? 34 : 24), e));
        else s.push(texte(x + 16, y + 4, e, { a: 'start' }));
      }
      d = pos + h;
    });
    s.push(trait(+(ax + ux * d).toFixed(1), +(ay + uy * d).toFixed(1), bx, by));
    return s.join('');
  }
  function generateur(x, yBas, yHaut, U) {
    var ym = (yBas + yHaut) / 2;
    return ligne(x, yBas, x, yHaut, [{ t: 'gen' }], 'gen', 'gauche') +
           texte(x + 9, ym - 9, '+', { a: 'start', g: true, t: 12 }) + texte(x + 9, ym + 15, '−', { a: 'start', g: true, t: 12 }) +
           (U ? texte(x - 15, ym + 4, fr(U) + ' V', { a: 'end', g: true, k: 'tension-gen' }) : '');
  }
  function fr(v) { return String(v).replace('.', ','); }
  function noeud(x, y) { return '<circle class="noeud" cx="' + x + '" cy="' + y + '" r="3.6" fill="' + ENCRE + '"/>'; }

  function schema(d) {
    var W = 320, H = 178, Y1 = 34, Y2 = 142, XG = d.gen ? 62 : 30, s = [];
    s.push('<svg class="exo-figure circuit" viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" data-forme="' + (d.branches ? 'echelle' : 'boucle') + '">');
    s.push(generateur(XG, Y2, Y1, d.gen));
    if (!d.branches) {
      var n = d.boucle.length, nh = Math.ceil(n / 2), XD = 292;
      s.push(ligne(XG, Y1, XD, Y1, d.boucle.slice(0, nh), 'boucle', 'haut'));
      s.push(trait(XD, Y1, XD, Y2));
      s.push(ligne(XD, Y2, XG, Y2, d.boucle.slice(nh), 'boucle', 'bas'));
    } else {
      var nb = d.branches.length, xs = nb === 2 ? [176, 268] : [150, 212, 274], fin = xs[nb - 1];
      s.push(ligne(XG, Y1, xs[0], Y1, d.principal || [], 'principal', 'haut'));
      s.push(trait(xs[0], Y1, fin, Y1)); s.push(trait(fin, Y2, XG, Y2));
      d.branches.forEach(function (br, i) { s.push(ligne(xs[i], Y1, xs[i], Y2, br, 'b' + i, 'droite')); });
      for (var i = 0; i < nb - 1; i++) { s.push(noeud(xs[i], Y1)); s.push(noeud(xs[i], Y2)); }
      if (d.lettres) { s.push(texte(xs[0], Y1 - 9, 'A', { g: true, c: '#7c3aed' })); s.push(texte(xs[0], Y2 + 17, 'B', { g: true, c: '#7c3aed' })); }
    }
    s.push('</svg>');
    return s.join('');
  }

  // Un symbole seul, sur son bout de fil.
  function symbole(c) {
    var h = DEMI[c.t];
    return '<svg class="exo-figure symbole" viewBox="0 0 120 60" width="150" height="75" xmlns="http://www.w3.org/2000/svg">' +
           trait(18, 32, 60 - h, 32) + trait(60 + h, 32, 102, 32) +
           '<g class="dipole" transform="translate(60 32) rotate(' + (c.sens < 0 ? 180 : 0) + ')">' + forme(c) + '</g>' +
           (c.t === 'moteur' ? texte(60, 36, 'M', { g: true, c: ENCRE, k: 'moteur-m' }) : '') +
           (c.t === 'gen' ? texte(69, 18, '+', { g: true, t: 12 }) + texte(51, 18, '−', { g: true, t: 12 }) : '') + '</svg>';
  }

  /* Le raisonnement : un bout de circuit laisse passer le courant si rien ne le coupe. */
  function passe(comps) {
    return (comps || []).every(function (c) { return c.t === 'int' ? !!c.ferme : c.t === 'del' || c.t === 'diode' ? c.sens > 0 && !c.grille : c.t === 'objet' ? !!c.conducteur : !c.grille; });
  }
  // Pour chaque dipôle nommé : est-il parcouru par le courant ?
  function parcourus(d) {
    var out = {};
    function note(comps, oui) { comps.forEach(function (c) { if (c.nom) out[c.nom] = oui; }); }
    if (!d.branches) note(d.boucle, passe(d.boucle));
    else {
      var p = passe(d.principal);
      note(d.principal || [], p && d.branches.some(passe));
      d.branches.forEach(function (br) { note(br, p && passe(br)); });
    }
    return out;
  }
  // Ce qui coupe un bout de circuit, en mots.
  function coupure(comps) {
    var c = (comps || []).filter(function (x) { return !passe([x]); })[0];
    if (!c) return '';
    return c.t === 'int' ? 'l\'interrupteur est ouvert' : c.t === 'diode' ? 'la diode est branchée dans le sens bloquant' : c.t === 'objet' ? 'l\'objet placé dans le circuit est un isolant' : c.t === 'del' && !c.grille ? 'la DEL est branchée à l\'envers (sens bloquant)' : (c.nom || 'un récepteur') + ' est grillée';
  }

  var IND = ['1', '2', '3', '4'];
  function lampes(n, grillee) {
    var l = [];
    for (var i = 0; i < n; i++) l.push({ t: 'lampe', nom: 'L' + IND[i], grille: i === grillee });
    return l;
  }

  /* Une question commune aux deux leçons : ce schéma est-il en série ou en dérivation ? */
  function reconnaitre(rnd, palier) {
    var serie = rnd.booleen(0.5), d, n;
    var inter = { t: 'int', ferme: rnd.booleen(0.6) };
    if (serie) {
      n = rnd.entier(2, palier >= 3 ? 4 : 3);
      var boucle = lampes(n);
      if (palier >= 2 && rnd.booleen(0.5)) boucle[rnd.entier(0, n - 1)] = { t: 'moteur', nom: 'M' };
      if (rnd.booleen(0.6)) boucle.splice(rnd.entier(0, boucle.length), 0, inter);
      d = { gen: rnd.choix([4.5, 6, 9]), boucle: boucle };
    } else {
      n = rnd.entier(2, palier >= 3 ? 3 : 2);
      d = { gen: rnd.choix([4.5, 6, 9]), principal: rnd.booleen(0.4) ? [inter] : [], branches: lampes(n).map(function (l) { return [l]; }) };
      if (palier >= 2 && rnd.booleen(0.4)) d.branches[n - 1] = [{ t: 'moteur', nom: 'M' }];
    }
    var choix = ['en série', 'en dérivation'];
    return { famille: 'reconnaitre-' + (serie ? 'serie' : 'derivation'), enonce: schema(d) + '<p>Dans ce circuit, les récepteurs sont montés…</p>', type: 'qcm', choix: choix, correct: serie ? 0 : 1,
             etapes: [serie ? 'Tous les dipôles sont à la suite les uns des autres, sur <b>une seule boucle</b> : il n\'y a aucun nœud.'
                            : 'Le circuit a des <b>nœuds</b> (les gros points) : le courant s\'y partage entre plusieurs branches.',
                      'Les récepteurs sont donc <b>' + choix[serie ? 0 : 1] + '</b>.'],
             indices: ['Suis le fil avec ton doigt depuis la borne + : y a-t-il un endroit où le chemin se divise ?'], duree: 35 };
  }

  global.ExosCircuit = { schema: schema, symbole: symbole, passe: passe, parcourus: parcourus, coupure: coupure, lampes: lampes, reconnaitre: reconnaitre, IND: IND };
})(this);
