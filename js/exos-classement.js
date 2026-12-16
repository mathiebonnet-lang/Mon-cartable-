// ================= CLASSEMENT : niveaux STI2D et ordre des chapitres =================
// Exercices communs ajoutés aux niveaux STI2D (programmes de la filière)
const STI2D = {
  '1re-STI2D': ['m-second-degre', 'm-derivation-tangente', 'm-suite-arith', 'm-suite-geo', 'm-probas-cond', 'm-produit-scalaire', 'm-evolutions',
    'p-loi-ohm', 'p-energie-electrique', 'p-ondes', 'p-sti2d-rendement', 'p-sti2d-thermique', 'p-energie-mecanique', 'p-energie-cinetique', 'p-quantite-matiere'],
  'Tle-STI2D': ['m-exp-etude', 'm-ln-placement', 'm-integrale-aire', 'm-complexes', 'm-equa-diff', 'm-binomiale', 'm-suite-geo',
    'p-rc', 'p-sti2d-alternatif', 'p-sti2d-rendement', 'p-sti2d-thermique', 'p-ondes'],
};
Object.entries(STI2D).forEach(([niv, ids]) => ids.forEach((id) => { const e = EXOS.find((x) => x.id === id); if (e && !e.niveaux.includes(niv)) e.niveaux.push(niv); }));

// Ordre des chapitres (programme officiel) ; les chapitres absents de la liste viennent à la fin
const ORDRE_CHAPITRES = {
  maths: ['Nombres décimaux', 'Division euclidienne', 'Fractions', 'Priorités opératoires', 'Nombres relatifs', 'Calcul littéral', 'Puissances', 'Arithmétique',
    'Équations', 'Inéquations', 'Équations produit nul', 'Systèmes d’équations', 'Proportionnalité', 'Pourcentages', 'Évolutions en pourcentage', 'Durées',
    'Périmètres et aires', 'Cercle et disque', 'Volumes', 'Angles et triangles', 'Théorème de Pythagore', 'Théorème de Thalès', 'Agrandissement et réduction', 'Trigonométrie',
    'Fonctions', 'Fonctions affines', 'Vecteurs et repère', 'Équations de droites', 'Statistiques', 'Probabilités',
    'Second degré', 'Suites', 'Dérivation', 'Fonction exponentielle', 'Trigonométrie (cercle)', 'Produit scalaire', 'Probabilités conditionnelles', 'Variables aléatoires',
    'Limites et continuité', 'Fonction logarithme', 'Intégrales', 'Équations différentielles', 'Dénombrement', 'Loi binomiale', 'Géométrie dans l’espace', 'Nombres complexes',
    'Intégration par parties', 'Matrices', 'Développements limités', 'Loi de Poisson'],
  physique: ['États de la matière', 'Mélanges et solutions', 'Masse volumique', 'Vitesse et mouvement', 'Électricité', 'Signaux sonores', 'Lumière', 'Atomes et ions', 'Poids et masse',
    'Énergie', 'Énergie électrique', 'Énergie mécanique', 'Quantité de matière', 'Solutions et dilution', 'Transformation chimique', 'Réfraction', 'Gravitation', 'Ondes',
    'Lentilles minces', 'Lumière et photons', 'Fluides et pression', 'Dosage par spectrophotométrie', 'Énergie et rendement', 'Énergie thermique', 'Courant alternatif', 'Titrage',
    'Acides et bases', 'Lois de Newton', 'Mouvement dans un champ', 'Mouvement des satellites', 'Cinétique chimique', 'Radioactivité', 'Son et décibels', 'Gaz parfait',
    'Transferts thermiques', 'Circuit RC', 'Oscillateurs', 'Circuits RLC', 'Mécanique des fluides'],
};
// Chimie séparée de la Physique : tous les exercices de ces chapitres passent en Chimie, à tous les niveaux
const CHAPITRES_CHIMIE = ['États de la matière', 'Mélanges et solutions', 'Masse volumique', 'Atomes et ions', 'Quantité de matière', 'Solutions et dilution',
  'Transformation chimique', 'Titrage', 'Acides et bases', 'Dosage par spectrophotométrie', 'Cinétique chimique'];
EXOS.forEach((e) => { if (e.matiere === 'physique' && CHAPITRES_CHIMIE.includes(e.chapitre)) e.matiere = 'chimie'; });
ORDRE_CHAPITRES.chimie = ['États de la matière', 'Mélanges et solutions', 'Masse volumique', 'Molécules et formules', 'Combustion', 'Conservation de la masse', 'Équations de réaction',
  'Tests chimiques', 'Atomes et ions', 'Ions et tests', 'Acides et bases', 'Réactions acide-métal', 'Quantité de matière', 'Solutions et dilution', 'Transformation chimique',
  'Dosage par spectrophotométrie', 'Titrage', 'Cinétique chimique'];
const rangChapitre = (mat, chap) => { const i = (ORDRE_CHAPITRES[mat] || []).indexOf(chap); return i < 0 ? 999 : i; };
