/*
 * Le catalogue des compétences (SPEC §5.1).
 *
 * Une compétence est l'unité de progression : c'est elle qui portera plus tard
 * la maîtrise, la ceinture et la plante du jardin. Un même code peut être
 * alimenté par plusieurs générateurs — c'est même souhaitable, cela varie les
 * angles d'attaque d'une même notion.
 *
 * `chapitre` sert au regroupement visuel et, plus tard, au déclenchement du
 * boss de fin de chapitre.
 *
 * `matiere` ('maths' par défaut, 'pc' pour la physique-chimie) range la
 * compétence sous la bonne matière sur la page d'entraînement. Un code de
 * chapitre de physique-chimie reprend les thèmes du programme : 'chimie',
 * 'mouvement', 'energie', 'signaux' (voir CHAPITRES dans exercices.html).
 */
MathsExos.catalogue = [
  /* --- Fonctions (2nde), branchées sur js/fonctions-base.js --------------- */
  { code: 'fn-images',    libelle: 'Calculer une image',        niveau: '2nde',
    chapitre: 'fonctions', prerequis: [] },
  { code: 'fn-programme', libelle: 'Programme de calcul et expression', niveau: '2nde',
    chapitre: 'fonctions', prerequis: [] },
  { code: 'fn-antecedents', libelle: 'Image et antécédents par le calcul', niveau: '2nde',
    chapitre: 'fonctions', prerequis: ['fn-images', 'fn-programme'] },
  { code: 'fn-domaine',   libelle: 'Ensemble de définition',    niveau: '2nde',
    chapitre: 'fonctions', prerequis: ['fn-images'] },
  { code: 'fn-resolution', libelle: 'Équations et inéquations', niveau: '2nde',
    chapitre: 'fonctions', prerequis: ['fn-images', 'intervalles'] },
  { code: 'fn-parite',    libelle: 'Parité d\'une fonction',    niveau: '2nde',
    chapitre: 'fonctions', prerequis: ['fn-images'] },
  { code: 'variations',   libelle: 'Variations et tableau de valeurs', niveau: '2nde',
    chapitre: 'fonctions', prerequis: ['fn-images'] },

  /* --- Nombres et ensembles (2nde) --------------------------------------- */
  { code: 'ensembles',    libelle: 'Ensembles de nombres',      niveau: '2nde',
    chapitre: 'nombres', prerequis: [] },
  { code: 'intervalles',  libelle: 'Intervalles',               niveau: '2nde',
    chapitre: 'nombres', prerequis: [] },
  { code: 'union-inter',  libelle: 'Union et intersection',     niveau: '2nde',
    chapitre: 'nombres', prerequis: ['intervalles'] },
  { code: 'et-ou',        libelle: 'Inéquations reliées par « et » ou « ou »', niveau: '2nde',
    chapitre: 'nombres', prerequis: ['intervalles', 'union-inter'] },
  { code: 'encadrement',  libelle: 'Encadrement décimal',       niveau: '2nde',
    chapitre: 'nombres', prerequis: ['ensembles'] },
  { code: 'val-abs',      libelle: 'Valeur absolue et distance', niveau: '2nde',
    chapitre: 'nombres', prerequis: ['intervalles'] },
  { code: 'racines',      libelle: 'Racines carrées',           niveau: '2nde',
    chapitre: 'nombres', prerequis: [] },
  { code: 'quotients-division', libelle: 'Inverse et division de quotients', niveau: '2nde',
    chapitre: 'nombres', prerequis: ['fractions'] },

  /* --- Algèbre (2nde) ------------------------------------------------------ */
  { code: 'double-distributivite', libelle: 'Double distributivité', niveau: '2nde',
    chapitre: 'algebre', prerequis: ['distributivite'] },
  { code: 'factorisation', libelle: 'Factorisation',        niveau: '2nde',
    chapitre: 'algebre', prerequis: ['double-distributivite'] },
  { code: 'eq-equivalentes', libelle: 'Équations équivalentes',  niveau: '2nde',
    chapitre: 'algebre', prerequis: ['eq1'] },
  { code: 'eq-produit-nul', libelle: 'Équations produit nul',    niveau: '2nde',
    chapitre: 'algebre', prerequis: [] },
  { code: 'eq-carres',    libelle: 'Équations x² = k et a² − b²', niveau: '2nde',
    chapitre: 'algebre', prerequis: ['factorisation', 'eq-produit-nul'] },
  { code: 'eq-quotient-nul', libelle: 'Équations quotient nul',  niveau: '2nde',
    chapitre: 'algebre', prerequis: ['eq-produit-nul'] },
  { code: 'inequations',  libelle: 'Inéquations du 1er degré',  niveau: '2nde',
    chapitre: 'algebre', prerequis: ['intervalles'] },
  { code: 'ineq-produit', libelle: 'Inéquations produit',       niveau: '2nde',
    chapitre: 'algebre', prerequis: ['inequations'] },
  { code: 'ineq-quotient', libelle: 'Inéquations quotient',     niveau: '2nde',
    chapitre: 'algebre', prerequis: ['ineq-produit'] },

  /* --- Vecteurs (2nde), une compétence par leçon du chapitre ------------- */
  { code: 'vec-egalite',  libelle: 'Direction, sens, longueur', niveau: '2nde',
    chapitre: 'vecteurs', prerequis: [] },
  { code: 'vec-coord',    libelle: 'Coordonnées d\'un vecteur', niveau: '2nde',
    chapitre: 'vecteurs', prerequis: ['vec-egalite'] },
  { code: 'vec-somme',    libelle: 'Somme de deux vecteurs',    niveau: '2nde',
    chapitre: 'vecteurs', prerequis: ['vec-coord'] },
  { code: 'vec-colin',    libelle: 'Produit par un réel et colinéarité', niveau: '2nde',
    chapitre: 'vecteurs', prerequis: ['vec-coord'] },
  { code: 'vec-det',      libelle: 'Déterminant de deux vecteurs', niveau: '2nde',
    chapitre: 'vecteurs', prerequis: ['vec-colin'] },
  { code: 'vec-translation', libelle: 'La translation',         niveau: '2nde',
    chapitre: 'vecteurs', prerequis: ['vec-coord'] },

  /* --- Géométrie plane (2nde) --------------------------------------------- */
  { code: 'cercle-demi',  libelle: 'Triangle inscrit dans un demi-cercle', niveau: '2nde',
    chapitre: 'geometrie', prerequis: ['pythagore'] },
  { code: 'angle-inscrit', libelle: 'Angle inscrit et angle au centre', niveau: '2nde',
    chapitre: 'geometrie', prerequis: ['somme-angles'] },

  /* --- 6ème -------------------------------------------------------------- */
  { code: 'tables',       libelle: 'Tables de multiplication', niveau: '6eme',
    chapitre: 'calcul-mental', prerequis: [] },
  { code: 'additions-20', libelle: 'Additions jusqu\'à 20',    niveau: '6eme',
    chapitre: 'calcul-mental', prerequis: [] },
  { code: 'divisibilite', libelle: 'Critères de divisibilité', niveau: '6eme',
    chapitre: 'nombres-6e', prerequis: [] },
  { code: 'fractions',    libelle: 'Fractions',                niveau: '6eme',
    chapitre: 'nombres-6e', prerequis: ['divisibilite', 'tables'] },
  { code: 'mult-div-10',  libelle: 'Multiplier et diviser par 10', niveau: '6eme',
    chapitre: 'nombres-6e', prerequis: [] },
  { code: 'perimetres',   libelle: 'Périmètres',               niveau: '6eme',
    chapitre: 'grandeurs', prerequis: [] },
  { code: 'aires',        libelle: 'Périmètres et aires',      niveau: '6eme',
    chapitre: 'grandeurs', prerequis: [] },
  { code: 'conversions',  libelle: 'Conversions d\'unités',    niveau: '6eme',
    chapitre: 'grandeurs', prerequis: ['mult-div-10'] },
  { code: 'quadrilateres', libelle: 'Propriétés des quadrilatères', niveau: '6eme',
    chapitre: 'geometrie-6e', prerequis: [] },
  { code: 'sym-axiale',   libelle: 'Symétrie axiale',          niveau: '6eme',
    chapitre: 'geometrie-6e', prerequis: [] },
  { code: 'compas',       libelle: 'Constructions au compas',   niveau: '6eme',
    chapitre: 'geometrie-6e', prerequis: [] },
  { code: 'angles-6e',    libelle: 'Reconnaître et mesurer un angle', niveau: '6eme',
    chapitre: 'geometrie-6e', prerequis: [] },
  { code: 'perp-para',    libelle: 'Droites perpendiculaires et parallèles', niveau: '6eme',
    chapitre: 'geometrie-6e', prerequis: [] },

  /* --- 5ème -------------------------------------------------------------- */
  { code: 'relatifs',       libelle: 'Nombres relatifs',       niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: [] },
  { code: 'comparer',       libelle: 'Comparer et ranger des relatifs', niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: ['relatifs'] },
  { code: 'somme-relatifs', libelle: 'Additionner et soustraire des relatifs', niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: ['relatifs'] },
  { code: 'parentheses',    libelle: 'Les parenthèses indispensables', niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: ['relatifs'] },
  { code: 'comparer-fractions', libelle: 'Comparer des fractions', niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: ['fractions'] },
  { code: 'fraction-pourcentage', libelle: 'Fraction et pourcentage d\'une quantité',
    niveau: '5eme', chapitre: 'calcul-5e', prerequis: ['fractions'] },
  { code: 'puissances',     libelle: 'Découvrir les puissances', niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: ['tables'] },
  { code: 'priorites',      libelle: 'Priorités opératoires',  niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: [] },
  { code: 'distributivite', libelle: 'Distributivité',         niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: ['priorites'] },
  { code: 'volumes',        libelle: 'Volumes des solides usuels', niveau: '5eme',
    chapitre: 'espace-5e', prerequis: ['aires'] },
  { code: 'angles-par',     libelle: 'Angles et droites parallèles', niveau: '5eme',
    chapitre: 'geometrie-5e', prerequis: [] },
  { code: 'somme-angles',   libelle: 'Somme des angles d\'un triangle', niveau: '5eme',
    chapitre: 'geometrie-5e', prerequis: ['angles-par'] },
  { code: 'construire-triangles', libelle: 'Construire un triangle', niveau: '5eme',
    chapitre: 'geometrie-5e', prerequis: ['somme-angles'] },
  { code: 'mediatrices',    libelle: 'Médiatrices et cercle circonscrit', niveau: '5eme',
    chapitre: 'geometrie-5e', prerequis: [] },
  { code: 'bissectrices',   libelle: 'Bissectrices et cercle inscrit', niveau: '5eme',
    chapitre: 'geometrie-5e', prerequis: [] },
  { code: 'substitution',   libelle: 'Calculer une expression littérale', niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: ['priorites'] },
  { code: 'reperage',       libelle: 'Repérage dans le plan',    niveau: '5eme',
    chapitre: 'geometrie-5e', prerequis: [] },
  { code: 'proportions',    libelle: 'Proportions et pourcentages', niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: ['fractions'] },
  { code: 'proportionnalite-graphique',
    libelle: 'Proportionnalité : tableau et graphique', niveau: '5eme',
    chapitre: 'calcul-5e', prerequis: ['proportions'] },
  { code: 'probabilites-vocabulaire',
    libelle: 'Le vocabulaire des probabilités', niveau: '5eme',
    chapitre: 'donnees-5e', prerequis: [] },
  { code: 'probabilites-equiprobabilite',
    libelle: 'Attribuer des probabilités', niveau: '5eme',
    chapitre: 'donnees-5e', prerequis: ['probabilites-vocabulaire'] },
  { code: 'hauteurs',       libelle: 'Les hauteurs d\'un triangle', niveau: '5eme',
    chapitre: 'geometrie-5e', prerequis: [] },
  { code: 'medianes',       libelle: 'Les médianes d\'un triangle', niveau: '5eme',
    chapitre: 'geometrie-5e', prerequis: [] },
  { code: 'sym-centrale',   libelle: 'Symétrie centrale',        niveau: '5eme',
    chapitre: 'geometrie-5e', prerequis: [] },
  { code: 'parallelogramme', libelle: 'Le parallélogramme : propriétés et aire',
    niveau: '5eme', chapitre: 'geometrie-5e', prerequis: ['aires'] },
  { code: 'construire-parallelogramme', libelle: 'Construire un parallélogramme',
    niveau: '5eme', chapitre: 'geometrie-5e', prerequis: ['parallelogramme'] },
  { code: 'patrons-prisme-cylindre', libelle: 'Patrons du prisme droit et du cylindre',
    niveau: '5eme', chapitre: 'geometrie-5e', prerequis: [] },
  { code: 'aire-figures-complexes', libelle: 'Aire d\'une figure complexe',
    niveau: '5eme', chapitre: 'geometrie-5e', prerequis: ['parallelogramme', 'conversions'] },
  { code: 'durees',         libelle: 'Convertir des durées',     niveau: '5eme',
    chapitre: 'grandeurs-5e', prerequis: ['tables'] },

  /* --- 4ème -------------------------------------------------------------- */
  { code: 'eq1',       libelle: 'Équations du 1er degré', niveau: '4eme',
    chapitre: 'litteral', prerequis: ['relatifs'] },
  { code: 'pythagore', libelle: 'Théorème de Pythagore',  niveau: '4eme',
    chapitre: 'geometrie', prerequis: [] },
  { code: 'thales',    libelle: 'Théorème de Thalès',     niveau: '4eme',
    chapitre: 'geometrie', prerequis: ['fractions'] },

  /* --- 3ème -------------------------------------------------------------- */
  { code: 'identites', libelle: 'Identités remarquables', niveau: '3eme',
    chapitre: 'litteral', prerequis: ['distributivite'] },
  { code: 'trigo',     libelle: 'Trigonométrie',          niveau: '3eme',
    chapitre: 'geometrie', prerequis: ['pythagore'] },

  /* --- Fonctions (3ème) ---------------------------------------------------
     Chapitre à part de celui de 2nde : un boss exige TOUTES les compétences de
     son chapitre, et une élève de troisième ne verra jamais celles du lycée. */
  { code: 'fn-affine', libelle: 'Fonction affine',        niveau: '3eme',
    chapitre: 'fonctions-3e', prerequis: [] },

  /* --- Physique-chimie (5ème) : la matière et ses transformations ------- */
  { code: 'pc-melanges',  libelle: 'Mélanges homogènes et hétérogènes', niveau: '5eme',
    chapitre: 'chimie', matiere: 'pc', prerequis: [] },
  { code: 'pc-etats-eau', libelle: 'Les trois états de l\'eau',        niveau: '5eme',
    chapitre: 'chimie', matiere: 'pc', prerequis: [] },
  { code: 'pc-masse',     libelle: 'La masse et ses unités',            niveau: '5eme',
    chapitre: 'chimie', matiere: 'pc', prerequis: [] },
  { code: 'pc-volume',    libelle: 'Le volume et ses unités',           niveau: '5eme',
    chapitre: 'chimie', matiere: 'pc', prerequis: [] },
  { code: 'pc-masse-ou-volume', libelle: 'Masse ou volume ?',           niveau: '5eme',
    chapitre: 'chimie', matiere: 'pc', prerequis: ['pc-masse', 'pc-volume'] },
  { code: 'pc-masse-volumique', libelle: 'La masse volumique',          niveau: '5eme',
    chapitre: 'chimie', matiere: 'pc', prerequis: ['pc-masse', 'pc-volume'] },

  /* --- Physique-chimie (5ème) : l'énergie et ses conversions — l'électricité */
  { code: 'pc-circuit-electrique', libelle: 'Le circuit électrique',     niveau: '5eme',
    chapitre: 'energie', matiere: 'pc', prerequis: [] },
  { code: 'pc-circuit-serie',      libelle: 'Le circuit en série',       niveau: '5eme',
    chapitre: 'energie', matiere: 'pc', prerequis: ['pc-circuit-electrique'] },
  { code: 'pc-circuit-derivation', libelle: 'Le circuit en dérivation',  niveau: '5eme',
    chapitre: 'energie', matiere: 'pc', prerequis: ['pc-circuit-electrique'] },
  { code: 'pc-conducteurs-isolants', libelle: 'Conducteurs et isolants', niveau: '5eme',
    chapitre: 'energie', matiere: 'pc', prerequis: ['pc-circuit-electrique'] },

  /* --- Physique-chimie (5ème) : des signaux pour observer et communiquer — la lumière */
  { code: 'pc-sources-lumiere',    libelle: 'Les sources de lumière',    niveau: '5eme',
    chapitre: 'signaux', matiere: 'pc', prerequis: [] },
  { code: 'pc-rayon-ombres',       libelle: 'Le rayon de lumière et les ombres', niveau: '5eme',
    chapitre: 'signaux', matiere: 'pc', prerequis: ['pc-sources-lumiere'] },
  { code: 'pc-soleil-terre-lune',  libelle: 'Le système Soleil – Terre – Lune', niveau: '5eme',
    chapitre: 'signaux', matiere: 'pc', prerequis: ['pc-sources-lumiere'] },
  { code: 'pc-phases-lune',        libelle: 'Les phases de la Lune',     niveau: '5eme',
    chapitre: 'signaux', matiere: 'pc', prerequis: ['pc-soleil-terre-lune'] },

  /* --- Physique-chimie (2nde) : constitution de la matière ---------------
     Un chapitre à part ('chimie-2de') : le boss d'un chapitre demande la
     ceinture verte sur TOUTES ses compétences, et un élève de 5ème n'a pas
     à maîtriser la mole pour valider le sien. */
  { code: 'pc-composition-melange', libelle: 'Corps purs, mélanges et composition', niveau: '2nde',
    chapitre: 'chimie-2de', matiere: 'pc', prerequis: [] },
  { code: 'pc-identifier-espece', libelle: 'Identifier une espèce chimique', niveau: '2nde',
    chapitre: 'chimie-2de', matiere: 'pc', prerequis: ['pc-composition-melange'] },
  { code: 'pc-concentration-masse', libelle: 'Concentration en masse et dissolution', niveau: '2nde',
    chapitre: 'chimie-2de', matiere: 'pc', prerequis: [] },
  { code: 'pc-dilution', libelle: 'La dilution', niveau: '2nde',
    chapitre: 'chimie-2de', matiere: 'pc', prerequis: ['pc-concentration-masse'] },
  { code: 'pc-dosage-etalonnage', libelle: 'Dosage par étalonnage', niveau: '2nde',
    chapitre: 'chimie-2de', matiere: 'pc', prerequis: ['pc-dilution'] },
  { code: 'pc-quantite-matiere', libelle: 'La quantité de matière : mole et masse molaire', niveau: '2nde',
    chapitre: 'chimie-2de', matiere: 'pc', prerequis: [] }
];
