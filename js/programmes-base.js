/*
 * Les PROGRAMMES DE CALCUL — commun aux leçons « Programme de calcul et
 * expression » et « Image et antécédents par le calcul », et à leurs exercices.
 *
 * Un programme de calcul est une CHAÎNE d'opérations appliquées l'une après
 * l'autre à un nombre de départ :
 *
 *     choisir un nombre → prendre l'inverse → prendre l'opposé → ajouter 3
 *
 * Ce fichier sait en tirer tout le reste, et rien n'y est écrit à la main :
 *
 *   — l'EXPRESSION obtenue après chaque opération (x, 1/x, −1/x, −1/x + 3),
 *     avec les parenthèses là où il en faut, en HTML, en texte et en LaTeX ;
 *   — le CALCUL EXACT d'une image, en fractions, étape par étape ;
 *   — le CHEMIN DU RETOUR : les antécédents d'un nombre, en défaisant les
 *     opérations de la dernière à la première (un carré se défait en deux
 *     nombres, un inverse ne vaut jamais 0, une racine n'est jamais négative).
 *
 * Une opération est un petit objet : { t: 'add', k: 3 }.
 *
 *   t = 'add'      ajouter k            (k entier > 0)
 *       'sub'      soustraire k         (k entier > 0)
 *       'mul'      multiplier par k     (k entier, ni 0 ni ±1)
 *       'div'      diviser par k        (k entier ⩾ 2)
 *       'carre'    élever au carré
 *       'inverse'  prendre l'inverse
 *       'oppose'   prendre l'opposé
 *       'racine'   prendre la racine carrée
 *
 * Une expression est un arbre : { t: 'x' }, { t: 'num', q: { n, d } }, ou
 * { t: <opération>, k, e: <l'arbre sur lequel elle porte> }.
 *
 * Une VALEUR est { q, a, v } : la fraction exacte q = { n, d } quand il y en a
 * une (sinon null), l'arbre a qui l'écrit exactement (« −√5 »), et sa valeur
 * approchée v.
 *
 * Ce fichier ne dépend de rien : il est chargé par index.html (avant les
 * leçons) et par exercices.html et admin.html (avant les générateurs).
 */
(function (global) {
  'use strict';

  /* ===================================================================== */
  /* Les fractions exactes                                                  */
  /* ===================================================================== */
  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function Q(n, d) {
    if (d === undefined) d = 1;
    if (d < 0) { n = -n; d = -d; }
    var g = pgcd(n, d);
    return { n: n / g, d: d / g };
  }
  function carreParfait(n) { var r = Math.round(Math.sqrt(n)); return r * r === n ? r : null; }
  function valQ(q) { return { q: q, a: { t: 'num', q: q }, v: q.n / q.d }; }
  function entier(k) { return valQ(Q(k, 1)); }

  /* ===================================================================== */
  /* Les opérations : leur nom, leur étiquette, et comment on les défait    */
  /* ===================================================================== */
  function op(t, k) { return k === undefined ? { t: t } : { t: t, k: k }; }
  function ecritK(k) { return (k < 0 ? '−' : '') + Math.abs(k); }

  // « Multiplier par 2 » — la consigne, comme dans un énoncé
  function phrase(o) {
    switch (o.t) {
      case 'add': return 'Ajouter ' + o.k;
      case 'sub': return 'Soustraire ' + o.k;
      case 'mul': return 'Multiplier par ' + ecritK(o.k);
      case 'div': return 'Diviser par ' + ecritK(o.k);
      case 'carre': return 'Élever au carré';
      case 'inverse': return 'Prendre l\'inverse';
      case 'oppose': return 'Prendre l\'opposé';
      case 'racine': return 'Prendre la racine carrée';
    }
    return '?';
  }
  // « × 2 » — l'étiquette d'une flèche
  function court(o) {
    switch (o.t) {
      case 'add': return '+ ' + o.k;
      case 'sub': return '− ' + o.k;
      case 'mul': return '× ' + (o.k < 0 ? '(' + ecritK(o.k) + ')' : o.k);
      case 'div': return '÷ ' + (o.k < 0 ? '(' + ecritK(o.k) + ')' : o.k);
      case 'carre': return 'carré';
      case 'inverse': return 'inverse';
      case 'oppose': return 'opposé';
      case 'racine': return 'racine';
    }
    return '?';
  }
  // l'opération qui DÉFAIT o. Le carré est à part : il se défait en DEUX
  // nombres (ou un, ou aucun) — voir defait().
  function retour(o) {
    switch (o.t) {
      case 'add': return op('sub', o.k);
      case 'sub': return op('add', o.k);
      case 'mul': return op('div', o.k);
      case 'div': return op('mul', o.k);
      case 'carre': return op('racine');
      case 'inverse': return op('inverse');
      case 'oppose': return op('oppose');
      case 'racine': return op('carre');
    }
    return null;
  }
  function courtRetour(o) { return o.t === 'carre' ? '± racine' : court(retour(o)); }

  /* ===================================================================== */
  /* Du programme à l'expression                                            */
  /* ===================================================================== */
  // les expressions successives : [x, après la 1re opération, …, f(x)]
  function noeuds(ops) {
    var out = [{ t: 'x' }];
    ops.forEach(function (o, i) { out.push({ t: o.t, k: o.k, e: out[i] }); });
    return out;
  }
  function contientX(a) { return a.t === 'x' || (!!a.e && contientX(a.e)); }
  // l'arbre `haut` où le sous-arbre `cible` est remplacé par `par`
  function remplace(haut, cible, par) {
    if (haut === cible) return par;
    if (!haut.e) return haut;
    return { t: haut.t, k: haut.k, e: remplace(haut.e, cible, par) };
  }

  function evalOp(o, v) {
    switch (o.t) {
      case 'add': return v + o.k;
      case 'sub': return v - o.k;
      case 'mul': return v * o.k;
      case 'div': return v / o.k;
      case 'carre': return v * v;
      case 'inverse': return v === 0 ? NaN : 1 / v;
      case 'oppose': return -v;
      case 'racine': return v < 0 ? NaN : Math.sqrt(v);
    }
    return NaN;
  }
  function evalue(a, x) {
    if (a.t === 'x') return x;
    if (a.t === 'num') return a.q.n / a.q.d;
    return evalOp(a, evalue(a.e, x));
  }
  // la fonction x ↦ f(x) d'un programme (NaN là où elle n'est pas définie)
  function fonction(ops) {
    return function (x) { var v = x; for (var i = 0; i < ops.length; i++) v = evalOp(ops[i], v); return v; };
  }

  /* ===================================================================== */
  /* L'écriture d'une expression                                            */
  /* ===================================================================== */
  /* Un seul moteur, trois styles (HTML, texte, LaTeX). Chaque morceau rendu
     dit ce qu'il est — c : 'atome', 'somme', 'prod', 'frac', 'puiss', 'rac' —
     et s'il commence par un signe moins (neg) : c'est ce qui décide des
     parenthèses. Une somme multipliée, mise au carré ou dont on prend
     l'opposé se met entre parenthèses ; un nombre négatif aussi. */
  var ATOME = { c: 'atome', neg: false };

  function brut(a, S, hl) {
    var r, s, k;
    switch (a.t) {
      case 'x':
        return { s: S.x, c: 'atome', neg: false };
      case 'num':
        var an = Math.abs(a.q.n), m = a.q.n < 0 ? S.moins : '';
        if (a.q.d === 1) return { s: m + an, c: 'atome', neg: a.q.n < 0, num: true };
        return { s: m + S.frac(String(an), String(a.q.d), ATOME, ATOME), c: 'frac', neg: a.q.n < 0, num: true };
      case 'add': case 'sub':
        r = rend(a.e, S, hl);
        return { s: r.s + (a.t === 'add' ? S.plus : S.moinsBin) + a.k, c: 'somme', neg: r.neg };
      case 'mul':
        r = rend(a.e, S, hl);
        k = (a.k < 0 ? S.moins : '') + Math.abs(a.k);
        if (S.compact && a.e.t === 'inverse') {                             // 2 × 1/x s'écrit aussi 2/x
          var bas = rend(a.e.e, S, hl);
          return { s: (a.k < 0 ? S.moins : '') + S.frac(String(Math.abs(a.k)), bas.s, ATOME, bas), c: 'frac', neg: a.k < 0 };
        }
        var entoure = r.neg || r.c === 'somme';
        var explicite = r.c === 'prod' || r.c === 'frac' || !!r.num || (!contientX(a.e) && r.c !== 'rac');
        if (explicite) s = k + S.fois + (entoure ? S.par(r.s) : r.s);       // 2 × (−3), 2 × 1/x
        else s = k + (entoure ? S.par(r.s) : r.s);                          // 2x, 2(x + 3), 2x², 2√x
        return { s: s, c: 'prod', neg: a.k < 0 };
      case 'div':
        r = rend(a.e, S, hl);
        return { s: S.frac(r.s, (a.k < 0 ? S.moins : '') + Math.abs(a.k), r, ATOME), c: 'frac', neg: false };
      case 'inverse':
        r = rend(a.e, S, hl);
        return { s: S.frac('1', r.s, ATOME, r), c: 'frac', neg: false };
      case 'oppose':
        r = rend(a.e, S, hl);
        return { s: S.moins + (r.neg || r.c === 'somme' ? S.par(r.s) : r.s), c: 'prod', neg: true };
      case 'carre':
        r = rend(a.e, S, hl);
        return { s: S.carre(r.c === 'atome' && !r.neg ? r.s : S.par(r.s)), c: 'puiss', neg: false };
      case 'racine':
        r = rend(a.e, S, hl);
        return { s: S.rac(r.s, r), c: 'rac', neg: false };
    }
    return { s: '?', c: 'atome', neg: false };
  }
  function rend(a, S, hl) {
    var r = brut(a, S, hl);
    if (hl && hl.noeud === a && S.hl) r.s = S.hl(r.s, hl);
    return r;
  }

  var HTML = {
    x: 'x', moins: '−', plus: ' + ', moinsBin: ' − ', fois: ' × ',
    par: function (s) { return '(' + s + ')'; },
    carre: function (s) { return s + '²'; },
    frac: function (h, b) { return '<span class="eq-frac"><span class="eq-num">' + h + '</span><span class="eq-den">' + b + '</span></span>'; },
    rac: function (s) { return '<span class="pg-rac">√<span class="pg-sous">' + s + '</span></span>'; },
    hl: function (s, hl) { return '<span class="pg-hl" style="color:' + hl.couleur + '">' + s + '</span>'; }
  };
  var TXT = {
    x: 'x', moins: '−', plus: ' + ', moinsBin: ' − ', fois: ' × ',
    par: function (s) { return '(' + s + ')'; },
    carre: function (s) { return s + '²'; },
    frac: function (h, b, rh, rb) {
      var H = rh.c === 'somme' ? '(' + h + ')' : h;
      var B = rb.c === 'atome' && !rb.neg || rb.c === 'puiss' || rb.c === 'rac' ? b : '(' + b + ')';
      return H + '/' + B;
    },
    rac: function (s, r) { return '√' + (r.c === 'atome' && !r.neg ? s : '(' + s + ')'); }
  };
  var TEX = {
    x: 'x', moins: '-', plus: ' + ', moinsBin: ' - ', fois: ' \\times ',
    par: function (s) { return '\\left(' + s + '\\right)'; },
    carre: function (s) { return s + '^2'; },
    frac: function (h, b) { return '\\dfrac{' + h + '}{' + b + '}'; },
    rac: function (s) { return '\\sqrt{' + s + '}'; }
  };
  function compact(S) { var C = {}; for (var k in S) C[k] = S[k]; C.compact = true; return C; }
  var HTML_C = compact(HTML), TXT_C = compact(TXT), TEX_C = compact(TEX);
  // `court` vrai : l'écriture resserrée, où 2 × 1/x devient 2/x
  function html(a, hl, court) { return rend(a, court ? HTML_C : HTML, hl).s; }
  function txt(a, court) { return rend(a, court ? TXT_C : TXT).s; }
  function tex(a, court) { return rend(a, court ? TEX_C : TEX).s; }

  /* ===================================================================== */
  /* Le calcul exact                                                        */
  /* ===================================================================== */
  /* Applique une opération à une valeur. Rend la nouvelle valeur, ou
     { err: 'zero' } (inverse de 0) ou { err: 'neg' } (racine d'un négatif). */
  function applique(o, V) {
    if (V.q) {
      var n = V.q.n, d = V.q.d;
      switch (o.t) {
        case 'add': return valQ(Q(n + o.k * d, d));
        case 'sub': return valQ(Q(n - o.k * d, d));
        case 'mul': return valQ(Q(n * o.k, d));
        case 'div': return valQ(Q(n, d * o.k));
        case 'carre': return valQ(Q(n * n, d * d));
        case 'oppose': return valQ(Q(-n, d));
        case 'inverse': return n === 0 ? { err: 'zero' } : valQ(Q(d, n));
        case 'racine':
          if (n < 0) return { err: 'neg' };
          var rn = carreParfait(n), rd = carreParfait(d);
          if (rn !== null && rd !== null) return valQ(Q(rn, rd));
          return { q: null, a: { t: 'racine', e: { t: 'num', q: V.q } }, v: Math.sqrt(n / d) };
      }
    }
    // une valeur qui ne s'écrit pas en fraction : on garde son écriture exacte
    var A = V.a, v = evalOp(o, V.v);
    if (o.t === 'racine' && V.v < 0) return { err: 'neg' };
    if (o.t === 'carre') {                                  // (√5)² = 5, (−√5)² = 5
      if (A.t === 'racine' && A.e.t === 'num') return valQ(A.e.q);
      if (A.t === 'oppose' && A.e.t === 'racine' && A.e.e.t === 'num') return valQ(A.e.e.q);
    }
    if (o.t === 'oppose' && A.t === 'oppose') return { q: null, a: A.e, v: v };
    if (o.t === 'mul' || o.t === 'div') {                   // le signe sort devant : −3√2, pas 3 × (−√2)
      var dedans = A.t === 'oppose' ? A.e : A, moins = (o.k < 0) !== (A.t === 'oppose');
      var prod = { t: o.t, k: Math.abs(o.k), e: dedans };
      return { q: null, a: moins ? { t: 'oppose', e: prod } : prod, v: v };
    }
    return { q: null, a: { t: o.t, k: o.k, e: A }, v: v };
  }

  /* Le calcul d'une image, étape par étape : vals[i] est la valeur après i
     opérations (ou { err }), lignes[i] l'arbre du calcul où tout ce qui est
     déjà calculé est remplacé par son résultat. */
  function image(ops, V0) {
    var N = noeuds(ops), haut = N[ops.length], vals = [V0], lignes = [], err = null;
    for (var i = 0; i < ops.length; i++) {
      var w = err ? { err: err.err } : applique(ops[i], vals[i]);
      if (w.err && !err) err = { err: w.err, rang: i };
      vals.push(w);
    }
    for (var j = 0; j <= ops.length; j++) {
      if (vals[j].err) break;
      lignes.push(remplace(haut, N[j], vals[j].a));
    }
    return { vals: vals, lignes: lignes, err: err, resultat: err ? null : vals[ops.length] };
  }

  /* Défaire UNE opération : quels nombres u donnent V quand on leur applique o ?
     cas : 'simple', 'deux' (un carré positif), 'un' (carré nul), 'carreNeg',
     'inverseNul', 'racineNeg'. */
  function defait(o, V) {
    if (o.t === 'carre') {
      if (V.v < 0) return { vals: [], cas: 'carreNeg' };
      if (V.v === 0) return { vals: [entier(0)], cas: 'un' };
      var r = applique(op('racine'), V);
      return { vals: [applique(op('oppose'), r), r], cas: 'deux' };
    }
    if (o.t === 'inverse' && V.v === 0) return { vals: [], cas: 'inverseNul' };
    if (o.t === 'racine' && V.v < 0) return { vals: [], cas: 'racineNeg' };
    return { vals: [applique(retour(o), V)], cas: 'simple' };
  }

  /* Les antécédents de K : on remonte le programme, de la dernière opération à
     la première. niveaux[i] = les valeurs possibles APRÈS i opérations
     (niveaux[n] = [K], niveaux[0] = les antécédents) ; pas[i] décrit comment
     l'opération n° i (1 ⩽ i ⩽ n) a été défaite, valeur par valeur. */
  function antecedents(ops, K) {
    var n = ops.length, niveaux = new Array(n + 1), pas = new Array(n + 1);
    niveaux[n] = [K];
    for (var i = n; i >= 1; i--) {
      var suite = [], detail = [];
      niveaux[i].forEach(function (V) {
        var d = defait(ops[i - 1], V);
        detail.push({ de: V, cas: d.cas, vals: d.vals });
        d.vals.forEach(function (w) { suite.push(w); });
      });
      suite.sort(function (u, w) { return u.v - w.v; });
      niveaux[i - 1] = suite; pas[i] = detail;
    }
    return { niveaux: niveaux, pas: pas, sols: niveaux[0] };
  }

  /* ===================================================================== */
  /* Un programme au hasard                                                 */
  /* ===================================================================== */
  /* Les enchaînements qui n'apprennent rien (deux additions de suite), qui
     s'écrivent mal (un inverse divisé) ou qui sortent du programme de
     seconde (√ d'un carré) sont écartés. */
  function groupe(t) { return t === 'add' || t === 'sub' ? 'A' : t === 'mul' || t === 'div' ? 'M' : t; }
  var INTERDITS = { 'oppose>carre': 1, 'oppose>racine': 1, 'oppose>inverse': 1, 'oppose>mul': 1, 'oppose>div': 1,
                    'mul>oppose': 1, 'div>oppose': 1, 'div>inverse': 1, 'inverse>div': 1,
                    'inverse>racine': 1, 'div>racine': 1, 'carre>racine': 1, 'racine>carre': 1 };
  function valide(ops) {
    var vus = {};
    for (var i = 0; i < ops.length; i++) {
      var t = ops[i].t, prec = i ? ops[i - 1].t : null;
      vus[t] = (vus[t] || 0) + 1;
      if (prec && groupe(prec) === groupe(t)) return false;
      if (prec && INTERDITS[prec + '>' + t]) return false;
    }
    if ((vus.carre || 0) + (vus.racine || 0) > 1) return false;
    if ((vus.div || 0) + (vus.inverse || 0) > 1) return false;          // une seule barre de fraction
    return (vus.inverse || 0) <= 1 && (vus.oppose || 0) <= 1;
  }
  // R : { entier(a, b), choix(tableau) } — MathsAlea, ou un habillage de Math.random
  function alea(R, o) {
    o = o || {};
    var types = o.types || ['add', 'sub', 'mul', 'div', 'carre', 'inverse', 'oppose', 'racine'];
    var facteurs = o.facteurs || [2, 3, 4, 5, -2, -3];
    for (var essai = 0; essai < 300; essai++) {
      var n = R.entier(o.min || 2, o.max || 3), ops = [];
      for (var i = 0; i < n; i++) {
        var t = R.choix(types);
        ops.push(t === 'add' || t === 'sub' ? op(t, R.entier(1, 9))
               : t === 'mul' ? op(t, R.choix(facteurs))
               : t === 'div' ? op(t, R.choix([2, 3, 4, 5])) : op(t));
      }
      if (valide(ops) && (!o.garde || o.garde(ops))) return ops;
    }
    return [op('mul', 2), op('add', 3)];
  }

  // une valeur approchée à la française : 2,24
  function nb(v, dec) {
    var k = Math.pow(10, dec === undefined ? 2 : dec), r = Math.round(v * k) / k;
    if (r === 0) r = 0;
    return String(r).replace('.', ',').replace('-', '−');
  }

  global.MathsProgrammes = {
    Q: Q, valQ: valQ, entier: entier, op: op,
    phrase: phrase, court: court, retour: retour, courtRetour: courtRetour, ecritK: ecritK,
    noeuds: noeuds, remplace: remplace, contientX: contientX, evalue: evalue, fonction: fonction,
    html: html, txt: txt, tex: tex,
    applique: applique, image: image, defait: defait, antecedents: antecedents,
    valide: valide, alea: alea, nb: nb
  };

})(typeof window !== 'undefined' ? window : this);
