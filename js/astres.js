/*
 * Le Soleil, la Terre et la Lune : les nombres, et la vue « de dessus » de
 * leurs orbites, partagée par les leçons d'astronomie (5ème).
 *
 *   MathsAstres.DONNEES            diamètres, distances (km) et durées (jours)
 *   MathsAstres.orbites(board, o)  dessine le Soleil au centre, la Terre sur
 *                                  son orbite, la Lune sur la sienne
 *
 * La vue est un SCHÉMA SANS ÉCHELLE (tailles et distances très exagérées),
 * mais les DURÉES sont justes : la Terre fait un tour du Soleil en 365,25
 * jours, la Lune un tour de la Terre en 27,32 jours, dans le même sens (le
 * sens inverse des aiguilles d'une montre, vu du nord). Au jour 0, la Lune est
 * entre la Terre et le Soleil.
 *
 * Chaque astre a sa moitié éclairée tournée vers le Soleil. Tout est recalculé
 * à chaque mise à jour à partir de o.jour() ; rien n'est dessiné quand
 * o.visible() est faux.
 *
 *   o = { jour: function, visible: function, centre: [x, y],
 *         rOrbiteTerre, rOrbiteLune, rSoleil, rTerre, rLune,
 *         traceLune: true pour dessiner la trajectoire de la Lune depuis le jour 0 }
 *
 * Rend { position(jour) → { soleil, terre, lune, aTerre, aLune }, o }.
 * Rôles posés sur les tracés (mvRole) : astre-soleil, orbite-terre,
 * chemin-terre, chemin-lune, orbite-lune, terre-jour, terre-nuit, lune-jour, lune-nuit.
 */
(function (global) {
  'use strict';
  var DONNEES = {
    dSoleil: 1392000, dTerre: 12742, dLune: 3474,          // diamètres, en km
    terreLune: 384400, terreSoleil: 149600000,             // distances, en km
    annee: 365.25, moisSideral: 27.32, lunaison: 29.53     // durées, en jours
  };

  function orbites(board, o) {
    o = o || {};
    var C = o.centre || [320, 240], RT = o.rOrbiteTerre || 170, RL = o.rOrbiteLune || 44;
    var rS = o.rSoleil || 26, rT = o.rTerre || 13, rL = o.rLune || 5.5;
    var visible = o.visible || function () { return true; }, jour = o.jour || function () { return 0; };

    function position(j) {
      var aT = 2 * Math.PI * j / DONNEES.annee, aL = Math.PI + 2 * Math.PI * j / DONNEES.moisSideral;
      var terre = [C[0] + RT * Math.cos(aT), C[1] + RT * Math.sin(aT)];
      return { soleil: C, terre: terre, lune: [terre[0] + RL * Math.cos(aL), terre[1] + RL * Math.sin(aL)], aTerre: aT, aLune: aL };
    }
    function ici() { return position(jour()); }

    function forme(sommets, attrs, role) {
      var a = { strokeColor: '#334155', strokeWidth: 1.5, fillColor: '#fff', fillOpacity: 1, fixed: true, highlight: false, transitionDuration: 0, layer: 5 };
      for (var k in attrs) a[k] = attrs[k];
      var cv = board.create('curve', [[0], [0]], a);
      cv.updateDataArray = function () {
        var p = visible() ? (sommets() || []) : [];
        this.dataX = p.length ? p.map(function (q) { return q[0]; }) : [NaN];
        this.dataY = p.length ? p.map(function (q) { return q[1]; }) : [NaN];
      };
      if (role) cv.mvRole = role;
      return cv;
    }
    function arc(c, r, a0, a1, n) { var p = []; n = n || 48; for (var i = 0; i <= n; i++) { var a = a0 + (a1 - a0) * i / n; p.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); } return p; }
    // le demi-disque de centre c tourné vers le point `vers` (ou, avec dos = true, celui qui lui tourne le dos)
    function demi(c, r, vers, dos) {
      var a = Math.atan2(vers[1] - c[1], vers[0] - c[0]) + (dos ? Math.PI : 0), p = arc(c, r, a - Math.PI / 2, a + Math.PI / 2, 24);
      p.push(p[0]);
      return p;
    }
    function texte(x, y, contenu, couleur, taille) {
      return board.create('text', [x, y, function () { return visible() ? contenu : ''; }], { anchorX: 'middle', anchorY: 'middle', fontSize: taille || 12, color: couleur,
        cssStyle: 'font-weight:700;white-space:nowrap;pointer-events:none', fixed: true, highlight: false, transitionDuration: 0, layer: 9 });
    }

    // les orbites, et le chemin déjà parcouru par la Terre depuis le jour 0
    forme(function () { return arc(C, RT, 0, 2 * Math.PI, 96); }, { fillOpacity: 0, strokeColor: '#475569', strokeWidth: 1.2, dash: 2, layer: 1 }, 'orbite-terre');
    forme(function () { var p = ici(), a = Math.min(p.aTerre, 2 * Math.PI); return a > 0.001 ? arc(C, RT, 0, a, Math.max(2, Math.ceil(a * 20))) : null; },
          { fillOpacity: 0, strokeColor: '#38bdf8', strokeWidth: 3, strokeOpacity: 0.75, lineCap: 'round', layer: 2 }, 'chemin-terre');
    // la trajectoire de la Lune depuis le jour 0 (sur demande) : une position tous les demi-jours, puis la Lune elle-même
    if (o.traceLune) forme(function () {
      var j = Math.min(jour(), DONNEES.annee), p = [];
      if (j <= 0.01) return null;
      for (var t = 0; t < j; t += 0.5) p.push(position(t).lune);
      p.push(position(j).lune);
      return p;
    }, { fillOpacity: 0, strokeColor: '#e2e8f0', strokeWidth: 1.4, strokeOpacity: 0.7, layer: 2 }, 'chemin-lune');
    forme(function () { return arc(ici().terre, RL, 0, 2 * Math.PI, 48); }, { fillOpacity: 0, strokeColor: '#64748b', strokeWidth: 1, dash: 2, layer: 1 }, 'orbite-lune');
    // le Soleil
    forme(function () { return arc(C, rS + 14, 0, 2 * Math.PI); }, { fillColor: '#fde047', fillOpacity: 0.18, strokeWidth: 0, layer: 3 });
    forme(function () { return arc(C, rS, 0, 2 * Math.PI); }, { fillColor: '#fde047', strokeColor: '#f59e0b', layer: 5 }, 'astre-soleil');
    // la Terre et la Lune : la moitié tournée vers le Soleil est éclairée
    forme(function () { return demi(ici().terre, rT, C, true); }, { fillColor: '#0f2a4a', strokeColor: '#1e3a5f', strokeWidth: 1, layer: 6 }, 'terre-nuit');
    forme(function () { return demi(ici().terre, rT, C, false); }, { fillColor: '#38bdf8', strokeColor: '#0ea5e9', strokeWidth: 1, layer: 6 }, 'terre-jour');
    forme(function () { return demi(ici().lune, rL, C, true); }, { fillColor: '#374151', strokeColor: '#4b5563', strokeWidth: 1, layer: 7 }, 'lune-nuit');
    forme(function () { return demi(ici().lune, rL, C, false); }, { fillColor: '#f1f5f9', strokeColor: '#cbd5e1', strokeWidth: 1, layer: 7 }, 'lune-jour');

    texte(C[0], C[1] - rS - 22, 'Soleil', '#fde047', 12.5);
    texte(function () { return ici().terre[0]; }, function () { return ici().terre[1] - rT - 11; }, 'Terre', '#7dd3fc', 12);
    texte(function () { var p = ici(); return p.lune[0] + (rL + 17) * Math.cos(p.aLune); }, function () { var p = ici(); return p.lune[1] + (rL + 11) * Math.sin(p.aLune); }, 'Lune', '#e2e8f0', 10.5);

    return { position: position, o: { centre: C, rOrbiteTerre: RT, rOrbiteLune: RL, rSoleil: rS, rTerre: rT, rLune: rL } };
  }

  global.MathsAstres = { DONNEES: DONNEES, orbites: orbites };
})(this);
