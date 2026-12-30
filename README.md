# MathsView

Un site pour **apprendre les mathématiques et la physique-chimie du collège et du lycée en les voyant**.

Trois choses, dans cet ordre :

1. **Des leçons illustrées** — pas des textes avec un schéma, mais des figures qu'on
   manipule et des animations qui montrent le raisonnement se dérouler. Une idée par
   leçon, et la figure *est* la démonstration.
2. **Des exercices générés** — jamais deux fois les mêmes, avec une correction rédigée
   pas à pas. C'est la correction qui fait apprendre, pas le verdict.
3. **Une progression qui donne envie d'y revenir** — ceintures, jardin à arroser,
   trophées, pièces et boutique, boss de chapitre et défis entre sœurs.

Construit avec [JSXGraph](https://jsxgraph.org) (figures interactives) et
[MathJax](https://www.mathjax.org) (formules), **tous deux embarqués en local**.
Aucune installation, aucun build, aucun appel réseau : ça marche hors-ligne.

<!-- compteurs:debut -->
État actuel : **112 leçons** (85 de maths, 27 de physique-chimie) et **un jeu de repérage**, **106 générateurs d'exercices** couvrant 106 compétences ;
**109 leçons mènent directement à un entraînement**.

| Niveau | Maths | Physique-chimie | Total |
|---|---:|---:|---:|
| 6ème | 15 | — | 15 |
| 5ème | 30 | 15 | 45 |
| 4ème | 3 | — | 3 |
| 3ème | 3 | — | 3 |
| 2nde | 32 | 12 | 44 |
| 1ère | 2 | — | 2 |
| **Total** | **85** | **27** | **112** |

Une leçon est comptée dans le niveau où elle est enseignée d'abord, même si elle est rappelée plus tard.
<!-- compteurs:fin -->

## En images

L'accueil : les leçons rangées par matière, par niveau et par domaine.

![L'accueil de MathsView : le menu des leçons et les cartes par niveau](docs/captures/accueil.png)

Chaque leçon est une figure qui se manipule ou une animation qui se déroule pas à pas —
ici en seconde, en quatrième et en physique-chimie de cinquième. Les circuits électriques et
les phases de la Lune ont leurs captures un peu plus bas.

| | |
|---|---|
| ![Double distributivité : quatre flèches et un rectangle coupé en quatre](docs/captures/double-distributivite.png) | ![Inverse et division de quotients : la pièce reportée le long de la barre](docs/captures/quotients-division.png) |
| **Double distributivité** (2nde) — quatre flèches sur l'écriture, un rectangle coupé en quatre. | **Inverse et division de quotients** (2nde) — combien de fois 1/4 rentre dans 3/2. |
| ![Équations produit nul : une colonne par facteur](docs/captures/equations-produit-nul.png) | ![Équations quotient nul : dénominateur non nul, numérateur nul](docs/captures/equations-quotient-nul.png) |
| **Équations produit nul** (2nde) — une colonne par facteur ; un seul facteur nul suffit. | **Équations quotient nul** (2nde) — dénominateur non nul d'abord, puis numérateur nul. |
| ![Théorème de Pythagore : les carrés construits sur les côtés](docs/captures/pythagore.png) | ![La masse volumique : le triangle des formules](docs/captures/masse-volumique.png) |
| **Théorème de Pythagore** (4ème) — les deux petits carrés se versent dans le grand. | **La masse volumique** (5ème, physique-chimie) — le triangle des formules. |

### La physique-chimie : les circuits électriques

Un **atelier de circuits** partagé par trois leçons : on pose fils, générateur, lampes,
moteur, DEL et résistance sur une grille, les électrons se mettent à circuler et le panneau
dit ce qui se passe — série ou dérivation, tension partagée ou non, lampe grillée.
La leçon « Conducteurs et isolants » glisse quatorze objets entre les pinces d'un
circuit-test, dont le **câble électrique** : du cuivre au centre pour conduire le courant,
une gaine de plastique autour pour pouvoir le toucher sans danger.

| | |
|---|---|
| ![Le circuit en série : deux lampes sur une seule boucle](docs/captures/circuit-serie.png) | ![Le circuit en dérivation : deux lampes, chacune dans sa branche](docs/captures/circuit-derivation.png) |
| **Le circuit en série** (5ème) — une seule boucle : les deux lampes se partagent la tension et brillent faiblement. | **Le circuit en dérivation** (5ème) — deux nœuds, deux branches : chaque lampe brille normalement. |
| ![Conducteurs et isolants : un câble électrique entre les pinces du circuit-test](docs/captures/conducteurs-isolants.png) | |
| **Conducteurs et isolants** (5ème) — pinces sur le cuivre, la lampe brille ; sur la gaine, elle reste éteinte. | |

### La physique-chimie : les phases de la Lune

Une même figure pour tout expliquer par les **positions du Soleil, de la Terre et de la
Lune** : à gauche le schéma, à droite ce qu'on voit dans le ciel. Quatre volets — les huit
phases, pourquoi ce n'est pas l'ombre de la Terre, les éclipses, et les 29 jours ½ d'une
pleine lune à la suivante.

| | |
|---|---|
| ![Les phases de la Lune : le premier quartier, vu de dessus et vu depuis la Terre](docs/captures/phases-lune.png) | ![Les phases de la Lune : une éclipse de Lune, vue de profil](docs/captures/phases-lune-eclipse.png) |
| **Les huit phases** — la Lune est toujours à moitié éclairée ; au premier quartier, on en voit un demi-disque. | **Les éclipses** — Soleil, Terre et Lune alignés : la Lune entre dans l'ombre de la Terre. |
| ![Les phases de la Lune : après 27 jours ⅓, un tour complet mais pas encore la nouvelle lune](docs/captures/phases-lune-lunaison.png) | |
| **29 jours ½** — après un tour complet (27 jours ⅓), la Terre a avancé : ce n'est pas encore la nouvelle lune. | |

Un **jeu de repérage** prolonge les leçons sur les droites remarquables du triangle :
trois amis sont en A, B et C sur un plan d'un quartier de Marseille, et il faut placer
le rendez-vous au centre de gravité, à l'orthocentre, au centre du cercle circonscrit
(« à égale distance des points A, B et C ») ou du cercle inscrit (« à égale distance
des côtés »). Une règle graduée, une équerre, un compas et un rapporteur permettent de tracer sur le plan
médianes, hauteurs, médiatrices et bissectrices ; le point de rendez-vous s'accroche aux
intersections. L'écart est mesuré en mètres, la construction est montrée en correction, et
un rendez-vous réussi rapporte des pièces au profil (plafonnées par jour).

![Jeu « Rendez-vous à Marseille » : placer le point de rendez-vous sur un plan du Prado](docs/captures/rendez-vous-marseille.png)

Sous chaque leçon, la **fiche bristol** à recopier (200 × 125 mm) :

![La fiche bristol de la leçon « Double distributivité »](docs/captures/fiche-bristol.png)

Deux compétences échappent à ce régime : les **tables de multiplication** et les
**additions jusqu'à 20**. Elles ne se comprennent pas, elles s'automatisent — et
`js/flash.js` leur réserve une séance chronométrée de 20 questions, proposée
d'office tous les deux jours. Le chronomètre s'y arrête à la **première frappe**,
pas à la validation : c'est la latence de rappel qu'on veut voir descendre, pas
la vitesse de frappe — et effacer (⌫ ou Suppr) le relance, pour qu'une touche
tapée au hasard ne fige pas le temps. Les points de rapidité alimentent une jauge
d'automatisme qui leur est propre et ne touchent ni la maîtrise, ni les ceintures ;
chaque séance rapporte une pièce tous les 15 points, et la première du jour ajoute
un bonus d'une pièce tous les 12 points (5 au plus).

## Vérifier

```sh
./tests/lancer.sh
```

Plus de cent contrôles, sans rien à installer : ils tournent sous `jsc`, le
moteur JavaScript livré avec macOS. Ils refont le travail de chaque générateur à
côté plutôt que de relire ce qu'il annonce, relisent les figures produites en
SVG et rejouent les animations. Voir [tests/README.md](tests/README.md).

---

## Lancer le site

```bash
./serve.sh
```

puis <http://localhost:8000>. Le script lance `serveur/dev.py` : les fichiers du site
**et** le stockage de la progression, dans un seul processus Python 3 (déjà présent sur
macOS, aucune dépendance). La base de test est `serveur/mathsview.sqlite3` — l'effacer
remet la progression locale à zéro.

Pour l'installation sur un serveur de la maison, voir [Le serveur](#le-serveur).

## Les trois pages

| page | pour qui | ce qu'on y fait |
|---|---|---|
| `index.html` | l'élève | les leçons, rangées par niveau et par domaine |
| `exercices.html` | l'élève | son jardin, ses séries d'exercices, ses trophées, la boutique |
| `admin.html` | le parent | suivi, profils, boutique et budget, sauvegarde |

Les leçons qui déclarent le champ `exercices:` affichent un bouton **« S'entraîner sur
cette notion »** qui mène droit à la série correspondante.

---

## Partie 1 — Les leçons

**Une leçon = un fichier JS.** C'est le cœur du projet.

1. Copie un fichier existant — par exemple `lessons/4eme/pythagore.js` — dans le dossier
   du niveau voulu, et renomme-le.
2. Adapte l'appel à `MathsView.register({ … })` :

| champ | rôle |
|---|---|
| `id` | identifiant unique, sert d'adresse `#mon-id` |
| `title`, `theme` | le titre, et la phrase de la carte d'accueil |
| `level` | `'6eme'` … `'terminale'` — **doit correspondre au dossier** (un niveau inconnu fait disparaître la leçon du menu, avec un avertissement en console) |
| `matiere` | *(optionnel)* `'maths'` par défaut, `'pc'` pour la physique-chimie — voir ci-dessous |
| `category` | en maths : `'calcul'`, `'algebre'`, `'geometrie'`, `'analyse'` ou `'donnees'` ; en physique-chimie : `'chimie'`, `'mouvement'`, `'energie'` ou `'signaux'` |
| `subcategory` | libre — deux leçons qui écrivent la même chaîne se retrouvent groupées |
| `exercices` | *(optionnel)* les identifiants de générateurs associés |
| `rappels` | *(optionnel)* d'autres niveaux où la leçon est **rappelée** telle quelle, ex. `['2nde']` pour une leçon de 5ème — voir ci-dessous |
| `description`, `notes` | HTML, formules LaTeX entre `\( … \)` |
| `board` | options du repère JSXGraph |
| `setup(board, mv)` | le code qui construit la figure |
| `fiche` | *(optionnel)* le modèle de fiche bristol à recopier, voir ci-dessous |

3. Ajoute la balise `<script src="lessons/…/mon-fichier.js"></script>` dans `index.html`
   (l'ordre y est celui des cartes d'accueil, par niveau croissant).

### Une leçon rappelée dans un autre niveau

Certaines notions de collège se revoient au lycée telles quelles : les hauteurs, les
médianes, les médiatrices et les bissectrices d'un triangle (5ème) en seconde, ou les équations du
premier degré (4ème), deuxième partie du chapitre « Équations » de seconde. Plutôt que de dupliquer le
fichier, la leçon déclare `rappels: ['2nde']`. Elle reste une leçon de 5ème — même
figure, même badge, mêmes exercices — mais elle réapparaît dans la rubrique de seconde,
dans le menu comme à l'accueil, sous une sous-rubrique **« Rappels de 5ème »** placée
après les leçons propres à la seconde. Le filtre « 2de » la montre, « 5e » aussi, et sa
page affiche « Rappel en 2nde » à côté de son niveau. Un rappel vers un niveau inconnu
ou vers son propre niveau est ignoré, et la console le dit.

### Une seconde matière : la physique-chimie

Le site ne montre qu'**une matière à la fois**. Les pastilles Maths / Physique-Chimie
n'apparaissent en tête de la barre de filtres que lorsque les deux matières ont au moins
une leçon ; chacune garde ses niveaux (pas de physique-chimie en 6ème), ses domaines et
ses intercalaires de fiches. Une adresse directe `#id` vers une leçon de l'autre matière
fait suivre le menu. Tout le reste — l'animateur, la fiche bristol, les exercices, la
progression, le profil de l'élève — est commun.

Une leçon de physique-chimie déclare `matiere: 'pc'`, vit dans `lessons/pc/<niveau>/`,
et prend pour `category` l'un des thèmes du programme :

| clé | thème |
|---|---|
| `chimie` | Organisation, constitution et transformations de la matière |
| `mouvement` | Mouvement et interactions |
| `energie` | L'énergie et ses conversions |
| `signaux` | Des signaux pour observer et communiquer ; ondes et signaux |

Ses générateurs d'exercices vont dans `exos/pc/<niveau>/`, et leur ligne de catalogue
porte `matiere: 'pc'` avec un `chapitre` pris parmi ces mêmes clés : la page
d'entraînement les range alors sous un titre « Physique-Chimie ». Au lycée, le chapitre
prend un suffixe de niveau (`chimie-2de`) : le boss d'un chapitre exige la ceinture verte
sur toutes ses compétences, et celles de seconde n'ont pas à bloquer un élève de cinquième.

### La fiche bristol à recopier

Une leçon qui déclare un champ `fiche` affiche, sous ses notes, le **modèle d'une fiche
bristol 200 × 125 mm** que l'élève recopie à la main pour ancrer la leçon. Le modèle est
dessiné à sa taille réelle (en millimètres, à l'écran comme à l'impression via le bouton
« Imprimer le modèle »), et il tient sur une seule fiche : un titre, une ou deux figures,
l'essentiel en phrases courtes, quelques exemples en bas.

L'**intercalaire** (l'onglet en haut) porte la couleur du domaine, et sa **position
latérale** dépend du domaine : un cran par grand domaine, dans l'ordre de `CATEGORIES`
(Nombres et calculs tout à gauche … Données et hasard tout à droite). Les autres
emplacements sont dessinés en pointillé : l'élève voit où découper le sien, et les fiches
d'un même domaine s'alignent une fois rangées.

```js
fiche: {
  titre: 'Théorème de Pythagore',            // facultatif : le titre de la leçon sinon
  figures: [{                                // une ou deux figures, FIGÉES
    legende: 'Le carré sur l\'hypoténuse vaut les deux autres réunis.',
    boundingbox: [-4.6, 5.2, 7.9, -4.6],
    largeur: 56, hauteur: 46,                // en mm, facultatif
    dessine: function (board) { /* board.create(…) avec fixed: true */ }
  }],
  points:   [ 'Une idée par phrase.', … ],   // HTML et \( formules \) acceptés
  exemples: [ '\\( AB^2 = 3^2 + 4^2 = 25 \\), donc AB = 5.', … ]
}
```

Le module est `js/fiches.js`, le style dans `css/style.css` (section « fiche »), et
`tests/site-fiches.js` monte chaque fiche avec le vrai JSXGraph : une figure qui plante,
une phrase trop longue ou un domaine sans emplacement d'onglet font échouer le contrôle.

### Ce que `mv` fournit à `setup`

- **`mv.addControls([…])`** — curseurs, boutons et cases à cocher sous la figure.
- **`mv.createAnimator()`** — le moteur d'animation partagé. Il ajoute tout seul la barre
  « ☑ Pas à pas · ◀ Précédent · Suivante ▶ » (cochée par défaut, pilotable à la barre
  espace), ce qui permet de commenter une figure en direct.
  Règle à respecter : **chaque étape doit régler un état ABSOLU**, jamais un incrément —
  c'est ce qui permet à « Précédent » de rejouer exactement la même figure.
- **`mv.extras`** — conteneur HTML sous la figure pour tes propres panneaux. Il est vidé
  au changement de leçon : insère toujours dedans, jamais après `#board`.
- **`mv.typeset()`** — re-rend le LaTeX ajouté dynamiquement.
- **`mv.onCleanup(fn)`** — pour libérer ce qui doit l'être en quittant la leçon.
- **`mv.hideBoard()`** — masque le repère pour une leçon sans figure (tableau HTML pur).

### Ce qui fait une bonne leçon ici

Les leçons existantes suivent quelques principes, visibles dans leur en-tête de fichier :

- **une seule idée**, montrée plutôt qu'énoncée. « Encadrement décimal » n'explique pas
  la troncature : elle zoome ×10, cinq fois de suite ;
- **des couleurs qui portent du sens** et pas de la décoration — dans `|x − a| ⩽ r`,
  rouge = le réel cherché, violet = les décimaux qui l'encadrent ;
- **aucune image figée qui soit fausse.** Dans la même leçon, quand une seule borne a
  glissé, la barre de l'intervalle s'efface : un intervalle à moitié translaté n'a pas
  de sens, et le mode pas à pas s'arrête dessus ;
- **les cas particuliers traités**, pas ignorés : `3 + 4` ne fabrique pas d'étape de
  retenue inutile, `10 + 5` dit qu'il n'y a rien à compléter.

### Le pool de fonctions

Les leçons « Fonctions » n'écrivent pas leurs formules : elles piochent dans
`js/fonctions-base.js` (identité, `−x`, `ax + b`, `|x|`, `x²`, `x³`, `√x`, `1/x`,
`x³ − 3x`, `cos x`, `sin x`). **Ajouter une fonction là-bas la fait apparaître dans toutes les leçons ET
dans les quatre générateurs d'exercices**, sans toucher à rien d'autre.

```js
var POOL = MathsView.fonctions;
POOL.liste();                     // les 11 fonctions, dans l'ordre pédagogique
POOL.valeur(f, 3, p);             // f(3)
POOL.defini(f, -2, p);            // −2 a-t-il une image ?
POOL.branches(f, -5, 5);          // les morceaux traçables (1/x : deux branches)
POOL.solutions(f, '<', 4, p);     // { txt: ']−2 ; 2[', morceaux, points, vide }
POOL.etapes(f, '<', 4, p);        // le raisonnement algébrique, ligne à ligne
POOL.parite(f, p);                // paire / impaire / aucune / domaine — établi seul
POOL.variations(f, p, -5, 5);     // { cols, arcs } : le tableau de variations
POOL.chaine(f.calcul(3, p));      // « 2 × 3 − 1 = 6 − 1 = 5 »
```

Le principe : **une fonction ne déclare que le strict minimum, le pool déduit le reste.**

| ce que la fonction fournit | ce que le pool en tire |
|---|---|
| `antec(k, p)` — les antécédents de `k`, en écriture **exacte** (`−√5`, pas `−2,24`) | la résolution de `f(x) = k` **et des quatre inéquations**, découpage du domaine et sens des crochets compris |
| `sommets(p)` — les abscisses où elle change de sens | le tableau de variations complet |
| `oppose(p)` — l'écriture de `f(−x)` | le calcul montré à l'élève ; le **verdict** de parité, lui, est constaté numériquement |
| `defini`, `xmin`/`xmax`, `trous` | l'ensemble de définition, et les branches à tracer séparément |

Une fonction qui ne sait pas résoudre (`x³ − 3x`, qui demanderait Cardan ; `cos x` et
`sin x`, dont les solutions se répètent à l'infini) omet simplement `antec` :
`solutions()` renvoie `null` et les leçons se rabattent sur la **lecture graphique** —
ce qui est la bonne pédagogie à ce niveau.

Le format complet est documenté en tête de `js/fonctions-base.js`.

### Les programmes de calcul

Deux leçons de seconde — « Programme de calcul et expression de f(x) » et « Image et
antécédents par le calcul » — et leurs deux générateurs voient une fonction comme une
**chaîne d'opérations** : choisir un nombre, prendre l'inverse, prendre l'opposé,
ajouter 3. Tout ce qu'ils affichent vient de `js/programmes-base.js` :

```js
var P = MathsProgrammes;
var ops = [P.op('inverse'), P.op('oppose'), P.op('add', 3)];
var N = P.noeuds(ops);            // les expressions successives : x, 1/x, −1/x, −1/x + 3
P.html(N[3]); P.txt(N[3]); P.tex(N[3]);   // la même écriture, en HTML, en texte, en LaTeX
P.image(ops, P.entier(5));        // { vals, lignes, err } : le calcul exact, étape par étape
P.antecedents(ops, P.entier(1));  // { niveaux, pas, sols } : la remontée, opération par opération
P.alea(rnd, { max: 3 });          // un programme au hasard, sans enchaînement bancal
```

Les **parenthèses** ne sont jamais écrites à la main : chaque morceau rendu dit ce qu'il
est (somme, produit, fraction, puissance) et s'il commence par un « − », et c'est ce qui
décide — `2(x + 3)`, `(x + 1)²`, `2 × (−3)`. Les valeurs sont des **fractions exactes** ;
quand un résultat ne s'écrit pas en fraction, son écriture exacte est gardée (`−√5 − 1`)
à côté de sa valeur approchée. Défaire un carré rend deux nombres, un seul ou aucun ; un
inverse nul et une racine négative ne rendent rien : c'est de là que sortent « deux, un
ou aucun antécédent ».

---

## Partie 2 — Les exercices

Un générateur produit un énoncé, une réponse et une correction. **Il ne connaît ni les
points, ni le chrono, ni les ceintures, ni le profil** : le moteur déduit tout le reste.

```js
MathsExos.register({
  id: 'pythagore', competence: 'pyth', level: '4eme',
  titre: 'Théorème de Pythagore', paliers: 4,

  genere: function (rnd, palier) {
    // rnd est SEMÉ : la même graine régénère exactement le même énoncé
    return {
      enonce: 'Le triangle ABC est rectangle en A…',   // HTML
      tex:    'BC^2 = AB^2 + AC^2',                     // LaTeX, optionnel
      type:   'nombre',
      reponse: 25, unite: 'cm',
      etapes:  ['…', '…'],        // la correction, affichée après coup
      indices: ['…'],             // révélés un par un, à la demande
      duree:   75                 // secondes indicatives (chrono des boss)
    };
  }
});
```

Puis : une ligne dans `exos/catalogue.js` (la compétence), une balise `<script>` dans
`exercices.html` **et** `admin.html`, et le champ `exercices:` de la leçon.

### Les types de question

| type | réponse attendue | comparaison |
|---|---|---|
| `nombre` | `12`, `−2,5`, `3/4`, `√5`, `∛5` | valeur, à 1e-9 près |
| `texte` | `reponse` peut être un tableau de formes acceptées | accents et casse ignorés |
| `intervalle` | `]−2 ; 5]`, `[0 ; +∞[`, `∅`, `{−2 ; 2}` | **par structure**, jamais par la chaîne |
| `qcm` | un index | — |
| `qcm-multi` | plusieurs cases à cocher | comparaison d'**ensembles** |
| `vraifaux` | `0` (vrai) ou `1` (faux) | — |

La validation (`js/reponse.js`) tolère largement : espaces insécables, virgule décimale,
les trois sortes de tirets, les préfixes `x =` ou `S =`, `U` pour `∪`, `R` pour `ℝ`. Une
saisie **incomprise n'est jamais comptée comme une faute** — on le dit, et on laisse
réessayer. Une bonne réponse refusée pour une virgule, c'est un élève qui abandonne.

### Ce que le moteur gère tout seul

- le **palier** de chaque question, tiré autour de la maîtrise courante (70 % au palier,
  20 % au-dessus, 10 % en dessous) ;
- **aucune question répétée** dans une même série — le moteur garde la signature de ce
  qui a été posé et retire tant qu'il tombe sur du déjà-vu ;
- une **question ratée est reproposée en fin de série**, avec un nouvel énoncé du même
  type ;
- les **indices** à la demande, avec malus — et jamais en mode boss ou défi ;
- le **rejeu à l'identique** d'un exercice depuis sa graine : c'est ce qui permet au
  parent de revoir exactement l'énoncé qu'une élève a raté.

### Écrire une bonne correction

Le SPEC est catégorique et l'expérience le confirme : *un générateur sans correction
détaillée est un générateur inachevé.* Les corrections existantes suivent le
raisonnement de la leçon correspondante — les relatifs se déplacent sur la droite
graduée, les priorités font **une opération par ligne**, Thalès écrit la triple égalité
avant le produit en croix, la trigonométrie nomme les côtés avant de choisir la ligne.

Deux pièges à éviter, tous deux rencontrés :

- **une réponse qui ne s'écrit pas.** Si le résultat est irrationnel, demande un arrondi
  et **dis-le dans l'énoncé** ; sinon l'élève n'a aucun moyen de répondre ;
- **une question qui se gagne sans réfléchir.** Un QCM dont toutes les cases sont bonnes,
  ou dont la bonne réponse figure deux fois, ne mesure rien.

---

## Partie 3 — La progression

C'est ce qui transforme une série d'exercices en habitude. Chaque mécanique répond à un
problème précis, et plusieurs sont calibrées **contre** l'intuition.

### La maîtrise qui s'estompe

Chaque compétence porte un score de 0 à 100 qui **perd 5 % par semaine** sans pratique.
C'est de la répétition espacée sans jamais prononcer le mot : la décroissance est
calculée *à la lecture* (aucune tâche de fond), et **plancher à 30 % du meilleur score
jamais atteint** — on rappelle, on ne décourage pas.

La métaphore est un **jardin** : une plante par compétence, qui fleurit avec la maîtrise
et fane si on ne l'arrose pas. Le bouton principal de la page d'accueil est
**« 💧 Arroser mon jardin »** : le moteur choisit alors les trois compétences qui ont le
plus fané.

### Les ceintures

| score | 0–14 | 15–34 | 35–54 | 55–74 | 75–89 | ≥ 90 |
|---|---|---|---|---|---|---|
| ceinture | blanche | jaune | orange | verte | bleue | noire |

La ceinture affichée est la **meilleure jamais obtenue**. On ne retire jamais une
ceinture : quand le score retombe, un point signale simplement qu'elle demande à être
entretenue.

### Les trophées

Dix trophées, **narratifs** — jamais « 100 exercices réussis », qui est un compteur et ne
raconte rien : *Revanche* (rater une notion, revenir un autre jour et la réussir),
*Archéologue*, *Le pont*, *Marathon*, *Parcours parfait*… Chacun est évalué contre le
**journal** plutôt que contre un compteur : si une règle change, on relance l'évaluation
et tout l'historique est réexaminé.

*Le prof* (« expliquer une correction à sa sœur ») est **manuel** : aucun algorithme ne
le verra jamais. Le parent peut aussi inventer un trophée sur le moment.

### Les pièces — la règle la plus contre-intuitive

**Une bonne réponse ne rapporte jamais une seule pièce.** Elle rapporte de l'XP.

C'est délibéré : payer la bonne réponse transforme le travail en optimisation, et
l'élève cherche alors le chemin le moins coûteux vers les pièces plutôt que vers la
compréhension. Les pièces récompensent donc uniquement ce qui est difficile à truander :

| source | montant |
|---|---|
| nouvelle ceinture | 10 (jaune) → 40 (noire), une seule fois |
| 3 séries dans la semaine | 15 |
| coffre surprise (1 série sur 6) | 5 à 25 |
| trophée | 10 à 50 |
| boss de chapitre réussi | 25, une seule fois par chapitre |
| défi gagné par la défiée | le double de la mise |
| jeu « Rendez-vous à Marseille » | 2 pour un rendez-vous à trois étoiles, 1 pour deux étoiles — 6 au plus par jour |

Le coffre est tiré de la **graine de la série**, pas de `Math.random()` : recharger la
page de fin n'en fait pas réapparaître un.

Une élève peut travailler **en dessous de son niveau** — tous les entraînements restent
ouverts, et sa maîtrise progresse normalement. Mais l'XP, la ceinture et le boss d'une
compétence d'un niveau inférieur comptent × 0,6 (un niveau en dessous), × 0,4 (deux),
× 0,25 (au-delà). Sans cela, le chemin le plus court vers les pièces serait la 6ème.

### La boutique

Un achat n'est **jamais une transaction** : c'est une **demande**. Les pièces partent en
réserve, la demande remonte à l'admin avec un badge, et le parent valide ou refuse — sur
un refus, les pièces reviennent avec un mot d'explication.

Le **budget mensuel est plafonné en euros** (25 € par défaut, 100 pièces = 1 €) et ne
bloque que l'argent et les bons : **les privilèges restent toujours accessibles**. « Tu
choisis le film du samedi » coûte zéro euro et se négocie très cher.

### Boss et défis

Le **boss de chapitre** ne s'ouvre que lorsque toutes les compétences du chapitre sont au
moins ceinture verte : 10 questions chronométrées, **sans indice**, une seule tentative.
Il valide le chapitre sans en verrouiller aucun autre.

Le **défi** entre profils est généré **au palier de la défiée**, jamais à celui de la
défieuse — sinon une grande sœur écraserait la petite sans effort. Les deux jouent
exactement la même série (même graine).

Et surtout, l'**objectif commun** : il n'est atteint que si **toutes** y arrivent. C'est
la seule mécanique qui crée de l'entraide plutôt que de la rivalité. Dans le même esprit,
le classement hebdomadaire se fait en **points de progression, chacune sur son propre
programme** — jamais en score absolu, ce qui n'aurait aucun sens entre une 6ème et une
2nde.

---

## Les données

La progression vit **sur le serveur**, et **rien ne touche au stockage en dehors de
`js/profils.js`** — c'est cette règle, tenue depuis le début, qui a permis d'y passer
sans réécrire une ligne ailleurs. Un élève retrouve donc son jardin en changeant
d'appareil.

`localStorage` n'a pas disparu : il est devenu un **miroir**. Le site démarre dessus
quand le serveur est éteint, continue de fonctionner, et rattrape la synchronisation
tout seul au retour. Le format des clés (`mv.*`) n'a pas bougé, si bien que la
progression déjà présente dans un navigateur est reprise telle quelle à la première
connexion — et que l'export JSON de l'espace parent marche toujours.

Le point délicat, c'est **deux appareils sur le même profil**. Fusionner deux
progressions divergentes serait de la devinette, et de la devinette sur les pièces d'un
enfant, ça se remarque. On l'évite plutôt : un profil est « tenu » par un appareil à la
fois (un bail de 90 secondes, renouvelé tant que la page est ouverte), et l'autre
appareil propose franchement « reprendre ici ». En dernier recours, chaque clé porte un
numéro de version et le serveur refuse une écriture partie d'une version périmée.

Le **code parent** (4 chiffres, haché avec un sel) n'est pas de la sécurité : c'est une
porte fermée. La console l'ouvre en dix secondes, et c'est écrit dans le fichier. Le
service de stockage, lui, n'a **aucune authentification** : il est fait pour le réseau
de la maison, pas pour Internet.

---

## Le serveur

Un Raspberry Pi suffit largement — le site fait 8 Mo de fichiers statiques et le
stockage est un SQLite de quelques centaines de Ko.

```bash
sudo apt install -y nginx git python3
sudo git clone https://github.com/gillesdelestrade/MathsView.git /var/www/mathsview
sudo useradd --system --no-create-home --shell /usr/sbin/nologin mathsview

cd /var/www/mathsview
sudo cp deploy/mathsview-api.service /etc/systemd/system/
sudo systemctl daemon-reload && sudo systemctl enable --now mathsview-api

sudo cp deploy/nginx.conf /etc/nginx/sites-available/mathsview
sudo ln -sf /etc/nginx/sites-available/mathsview /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
```

Le site est alors sur `http://mathsview.local` depuis n'importe quelle machine de la
maison (donne ce nom d'hôte au Pi avec `raspi-config`).

**Mise à jour à chaque push.** `deploy/pull.sh` aligne le Pi sur `origin/main` et
redémarre le service si le code serveur a changé. Rien à exposer sur Internet, aucun
port à ouvrir : c'est le Pi qui va chercher. Dans `sudo crontab -e` :

```cron
*  *    * * *  /var/www/mathsview/deploy/pull.sh      >> /var/log/mathsview-deploy.log 2>&1
17 3    * * *  /var/www/mathsview/deploy/sauvegarde.sh >> /var/log/mathsview-deploy.log 2>&1
```

Le dépôt est un **miroir** : toute modification faite sur le Pi est écrasée. La
progression, elle, vit hors du dépôt (`/var/lib/mathsview/`) — un `git reset --hard` ne
peut pas l'atteindre.

**La carte SD est désormais le seul point de panne du projet.** `deploy/sauvegarde.sh`
en fait une copie quotidienne dans `/var/backups/mathsview/`, ce qui protège d'une base
corrompue mais pas d'une carte morte : copie ce dossier ailleurs de temps en temps. Le
bouton « Sauvegarder » d'`admin.html` reste, lui aussi, une vraie sauvegarde.

---

## Structure

```
MathsView/
├── index.html              ← les leçons + le catalogue
├── exercices.html          ← l'entraînement (élève)
├── admin.html              ← l'espace parent
├── css/                    style · exos · admin
├── js/
│   ├── app.js              moteur des leçons (menu, routage). Ne pas modifier.
│   ├── fiches.js           la fiche bristol à recopier, sous les leçons qui en ont une
│   ├── fonctions-base.js   le pool de fonctions de référence
│   ├── programmes-base.js  les programmes de calcul : expression, image exacte, antécédents
│   ├── circuit-atelier.js  l'atelier de circuits électriques (banque, grille, calcul, électrons), partagé par trois leçons
│   ├── alea.js             aléatoire semé — le seul Math.random() du module
│   ├── reponse.js          normalisation et comparaison des réponses
│   ├── exos-base.js        moteur d'exercices (session, paliers, correction)
│   ├── profils.js          profils, stockage et synchronisation — SEUL à y toucher
│   ├── sync-ui.js          le bandeau « hors ligne » / « déjà ouvert ailleurs »
│   ├── progression.js      maîtrise, ceintures, jardin, boss
│   ├── trophees.js         les dix trophées et leur évaluation
│   ├── boutique.js         articles, budget plafonné, circuit de demande
│   ├── defis.js            défis, objectif commun, classement
│   └── admin.js            la page parent
├── serveur/
│   ├── mathsview_api.py    le stockage : ~250 lignes, stdlib seule, SQLite
│   └── dev.py              le site + le stockage en local, un seul processus
├── deploy/                 nginx, systemd, mise à jour par git, sauvegarde
├── vendor/                 JSXGraph + MathJax, en local
├── docs/captures/          les captures d'écran de ce README
├── cartes/marseille/       les plans du jeu « Rendez-vous à Marseille » : 8 quartiers,
│                           4 × 3 tuiles OpenStreetMap chacun (© les contributeurs d'OpenStreetMap)
├── lessons/
│   ├── <niveau>/           une leçon de maths = un fichier
│   └── pc/<niveau>/        les leçons de physique-chimie
└── exos/
    ├── catalogue.js        les compétences et leurs prérequis
    ├── fonctions/          les générateurs branchés sur le pool
    ├── <niveau>/           les générateurs classiques
    └── pc/<niveau>/        les générateurs de physique-chimie
```

`MathsView-Exercices-SPEC.md` est la spécification d'origine du module exercices : elle
explique les **pourquoi** que ce README résume.

## Contraintes tenues

- **aucune installation, aucun build** — que des balises `<script>` ;
- **hors-ligne** — toute dépendance est vendorisée dans `vendor/` ;
- **français partout** : virgule décimale, vrai signe « − » (U+2212), intervalles à la
  française (`]−2 ; 2[`) ;
- la logique se teste **hors navigateur** avec `jsc` (fourni par macOS), en chargeant le
  vrai JSXGraph avec le renderer `no` et un shim DOM minimal — c'est ainsi qu'ont été
  vérifiées les figures, les 5460 questions produites par les générateurs et la
  cohérence du pool.
