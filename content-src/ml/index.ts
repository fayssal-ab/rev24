import { setCtx, L, p, def, tip, trap, exam, key, table, code, steps, quiz, single, multi, num, order, ex, ref } from '../lib';
import type { Module, Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';
import { serieChapter, serieQuestions, serieExercises, serieFlashcards, serieReference, extraSections } from './serie';
import { classifChapters, classifQuestions, classifExercises, classifReference } from './classification';
import { pyChapter, pyQuestions, pyExercises, pyReference } from './python';
import { kmChapter, kmQuestions, kmExercises, kmReference } from './kmeans';
import complements from './complements.json';

/**
 * Machine Learning (Pr. Idrissi Zouggari) — rewritten from cours/ml/: Chapitre 1 (ML, régression simple,
 * fonction coût, descente de gradient, R², multiple, polynomiale, BIC), TP1, TP2 and TP KNN.
 * Numerical answers are those of the course exercises (recomputed).
 */

type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
const chap = (id: string, order: number, title: T3, summary: T3, minutes: number, sections: Chapter['sections'], keyPoints: T3[]): Chapter => ({
  id, module: 'ml', order, title: L(title), summary: L(summary), estimatedMinutes: minutes, sections, keyPoints: keyPoints.map(L)
});

// =====================================================================================
// 1. Qu'est-ce que le Machine Learning ?
// =====================================================================================
setCtx('ml', 'm-intro');
const q1: Question[] = [
  single('mq-01', 1, ['La différence entre programmation classique et Machine Learning :', 'Far9 bin programmation classique w ML :', 'Classic programming vs ML:'],
    [['Classique : règles + données → réponses ; ML : données + réponses → règles', 'Classique : règles → réponses ; ML : exemples → règles', 'Classic: rules → answers; ML: examples → rules'], ['Le ML n\'utilise pas de données', 'ML bla data', 'ML uses no data'], ['Il n\'y a aucune différence', 'Walou', 'None']], 0,
    ['Le ML **apprend ses règles à partir d\'exemples** au lieu d\'être programmé règle par règle (pomme / citron).', 'ML kayt3allem mn amthila.', 'ML learns rules from examples.'], [NO, NO], ['definition']),
  single('mq-02', 1, ['Prédire le **prix** d\'un appartement est un problème de…', 'Tprédire **prix** dyal appartement :', 'Predicting a flat\'s **price** is…'],
    [['régression (supervisé)', 'régression', 'regression'], ['classification', 'classification', 'classification'], ['clustering', 'clustering', 'clustering']], 0,
    ['Une seule question : a-t-on y, et est-ce un **nombre** (régression) ou une **catégorie** (classification) ? Sans y → non supervisé (clustering).', 'Nombre = régression.', 'Number = regression.'],
    [['La classification prédit une catégorie.', 'Catégorie.', 'A category.'], ['Le clustering n\'a pas de y.', 'Bla y.', 'No y.']], ['types']),
  multi('mq-03', 2, ['Lesquels sont des problèmes de **classification** ?', 'Chkoun homa **classification** ?', 'Which are **classification**?'],
    [['Courriel spam ou non', 'Spam wla la', 'Spam or not'], ['Remboursera-t-il son crédit (oui/non) ?', 'Crédit oui/non', 'Repay credit yes/no'], ['Reconnaître le chiffre 0–9 écrit à la main', 'Chiffre 0–9', 'Handwritten digit'], ['Température de demain', 'Température', 'Tomorrow\'s temperature'], ['Regrouper des articles sans liste de sujets', 'Regrouper articles', 'Grouping articles']], [0, 1, 2],
    ['Spam, crédit, chiffre = **catégories**. Température = régression ; regrouper sans étiquettes = **non supervisé**.', 'Catégories.', 'Categories.'],
    [['Nombre → régression.', 'Régression.', 'Regression.'], ['Pas de y → clustering.', 'Clustering.', 'Clustering.']], ['types']),
  single('mq-04', 1, ['Dans un tableau de données, une **ligne** est…', 'F tableau, **ligne** hiya…', 'In a data table, a **row** is…'],
    [['un exemple (observation)', 'exemple (observation)', 'an example (observation)'], ['une variable explicative', 'variable', 'a feature'], ['la cible', 'cible', 'the target']], 0,
    ['Ligne = **exemple** ; colonnes = **variables explicatives X** (features) et **cible y**. Le modèle donne une prédiction **ŷ** (« y chapeau »).', 'Ligne = exemple.', 'Row = example.'], [['Une variable est une colonne.', 'Colonne.', 'A column.'], NO], ['vocabulaire']),
  single('mq-05', 2, ['Un étudiant qui a 0 erreur sur les exercices déjà vus mais échoue dès que l\'énoncé change illustre…', 'Talib 0 ghalat f exercices li chaf w kaysa9et f jdad :', 'Perfect on seen exercises, fails on new ones:'],
    [['le sur-apprentissage', 'sur-apprentissage', 'overfitting'], ['une bonne généralisation', 'généralisation', 'good generalisation'], ['le clustering', 'clustering', 'clustering']], 0,
    ['**Sur-apprentissage** : il a appris par cœur. D\'où la règle : garder un **jeu de test** jamais vu pour juger le modèle.', 'Sur-apprentissage → jeu de test.', 'Overfitting → test set.'], [NO, NO], ['generalisation']),
  order('mq-06', 1, ['Démarche d\'un projet de ML :', 'Marahil projet ML :', 'ML project steps:'],
    [['Collecter les données', 'Collecter', 'Collect'], ['Explorer et nettoyer', 'Explorer', 'Explore and clean'], ['Préparer (encoder, mettre à l\'échelle, séparer train/test)', 'Préparer', 'Prepare'], ['Entraîner un modèle', 'Entraîner', 'Train'], ['Évaluer sur le test', 'Évaluer', 'Evaluate']],
    ['Collecter → explorer/nettoyer → préparer → entraîner → évaluer. « Un modèle n\'est jamais meilleur que ses données. »', '5 marahil.', '5 steps.'], ['demarche'])
];
const c1 = chap('m-intro', 1, ['Qu\'est-ce que le Machine Learning ?', 'Chno howa Machine Learning ?', 'What is Machine Learning?'],
  ['IA, ML et Deep Learning, apprendre plutôt que programmer, vocabulaire (exemple, X, y, modèle, ŷ), données structurées / étiquetées, supervisé (régression, classification) et non supervisé (clustering), entraînement, généralisation, démarche d\'un projet.', 'IA/ML/DL, vocabulaire, types, généralisation.', 'AI/ML/DL, vocabulary, task types, generalisation.'], 25, [
    key(['**ML** = la machine apprend ses règles **à partir d\'exemples**. Supervisé (on connaît y) : **régression** (y nombre) ou **classification** (y catégorie). Non supervisé (pas de y) : **clustering**. Le vrai but : bien prédire sur des données **jamais vues**.', 'Exemples → règles ; supervisé / non supervisé.', 'Examples → rules; supervised / unsupervised.']),
    table([['Cercle', 'Cercle', 'Circle'], ['Définition', 'Ta3rif', 'Definition']], [
      [['IA', 'IA', 'AI'], ['tout système qui réalise une tâche « intelligente », même avec des règles écrites à la main', 'ay système dki', 'any "intelligent" system']],
      ['Machine Learning', ['la partie de l\'IA où la machine apprend ses règles à partir des données', 'kayt3allem mn data', 'learns rules from data']],
      ['Deep Learning', ['la partie du ML qui utilise des réseaux de neurones profonds (images, son, texte)', 'réseaux de neurones', 'deep neural networks']]
    ]),
    table([['Terme', 'Kelma', 'Term'], ['Sens', 'Ma3na', 'Meaning']], [
      [['Exemple (observation)', 'Exemple', 'Example'], ['une ligne du tableau', 'ligne', 'a row']], [['Variables explicatives X', 'X', 'Features X'], ['colonnes connues qui aident à prédire', 'colonnes connues', 'known columns']],
      [['Cible y', 'Cible y', 'Target y'], ['la colonne à prédire (ex. salaire)', 'li bghina nprédiw', 'what we predict']], [['Modèle', 'Modèle', 'Model'], ['la formule apprise, ex. ŷ = a × expérience + b', 'formule', 'learned formula']],
      [['Entraînement', 'Entraînement', 'Training'], ['la machine choisit a et b à partir des exemples', 'kaykhtar a w b', 'choosing a and b']], [['Prédiction ŷ', 'ŷ', 'Prediction ŷ'], ['réponse du modèle pour un nouvel exemple', 'jawab dyal modèle', 'model output']]
    ]),
    steps(['Comment un modèle apprend (ingénieur : 16 ans, 277 000 DHS)', 'Kifach kayt3allem', 'How a model learns'], [
      { t: ['1 · Prédire', '1 · Prédire', '1 · Predict'], b: ['Droite au hasard ŷ = 5 000X + 100 000 → ŷ = 180 000.', 'ŷ = 180 000.', 'ŷ = 180,000.'] },
      { t: ['2 · Comparer', '2 · Comparer', '2 · Compare'], b: ['Erreur y − ŷ = 277 000 − 180 000 = 97 000.', 'Erreur 97 000.', 'Error 97,000.'] },
      { t: ['3 · Corriger', '3 · Corriger', '3 · Correct'], b: ['Droite trop basse → on augmente a et b, et on recommence. Après des centaines de tours : ŷ = 8 784X + 134 338 ≈ 274 900 (erreur ≈ 2 100).', 'Nzido a w b.', 'Raise a and b, repeat.'] }
    ]),
    table([['Famille', 'Famille', 'Family'], ['Question', 'So2al', 'Question'], ['Algorithmes', 'Algorithmes', 'Algorithms'], ['Chapitre', 'Fasl', 'Chapter']], [
      [['Régression', 'Régression', 'Regression'], ['Combien ?', 'Ch7al ?', 'How much?'], ['linéaire simple, multiple, polynomiale', 'linéaire', 'linear'], '1'],
      ['Classification', ['Quelle catégorie ?', 'Ach mn catégorie ?', 'Which class?'], 'KNN, SVM, arbres de décision', '2'],
      [['Non supervisé', 'Non supervisé', 'Unsupervised'], ['Quels groupes ?', 'Ach mn groupes ?', 'Which groups?'], 'k-means', '3'],
      [['Ensemblistes', 'Ensemblistes', 'Ensembles'], ['Combiner des modèles ?', 'Njem3o modèles ?', 'Combine models?'], ['bagging, forêts aléatoires, boosting', 'bagging, boosting', 'bagging, boosting'], '5']
    ]),
    exam(['Exercice 1.1 type : pour chaque situation, dire supervisé ou non, régression ou classification, et donner la cible y.', 'Supervisé ? régression ? y ?', 'Supervised? regression? y?']),
    quiz('mq-01', 'mq-02', 'mq-03', 'mq-04', 'mq-05', 'mq-06')
  ], [
    ['ML : données + réponses → règles.', 'Exemples → règles.', 'Examples → rules.'],
    ['Supervisé : régression (nombre) / classification (catégorie) ; non supervisé : clustering.', 'Types.', 'Task types.'],
    ['Juger sur un jeu de test pour détecter le sur-apprentissage.', 'Jeu de test.', 'Test set.']
  ]);

// =====================================================================================
// 2. Régression simple, fonction coût, descente de gradient
// =====================================================================================
setCtx('ml', 'm-simple');
const q2: Question[] = [
  num('mq-10', 1, ['Modèle : Salaire = 6 000 × Expérience + 30 000. Salaire prédit (DHS) pour **4,5 ans** ?', 'Salaire = 6000X + 30000. X = 4,5 ?', 'Salary = 6000X + 30000. X = 4.5?'],
    57000, 0, ['6 000 × 4,5 + 30 000 = 27 000 + 30 000 = **57 000 DHS**. (Pour 10 ans : 90 000.)', '27 000 + 30 000.', '27,000 + 30,000.'],
    { '27000': ['Tu as oublié b = 30 000.', 'Nsiti b.', 'You forgot b.'] }, ['lecture']),
  single('mq-11', 1, ['Dans ŷ = aX + b, **b** représente…', 'F ŷ = aX + b, **b** howa…', 'In ŷ = aX + b, **b** is…'],
    [['la valeur de ŷ quand X = 0 (salaire d\'embauche) : translation verticale', 'ŷ mli X = 0', 'ŷ when X = 0'], ['l\'augmentation par année', 'zyada f l3am', 'yearly increase'], ['l\'erreur du modèle', 'erreur', 'the error']], 0,
    ['**b** (ordonnée à l\'origine) monte/descend la droite sans changer son inclinaison. **a** (pente) : + quand X augmente d\'une unité ; a > 0 monte, a < 0 descend, a = 0 horizontale.', 'b = X=0 ; a = pente.', 'b = intercept; a = slope.'],
    [['Ça, c\'est a.', 'Hadi a.', 'That is a.'], NO], ['parametres']),
  single('mq-12', 2, ['Pourquoi ne peut-on pas simplement **additionner les résidus** ?', '3lach ma njem3och résidus ?', 'Why not just **sum the residuals**?'],
    [['Les erreurs positives et négatives s\'annulent', 'Moujab w saleb kayt7ayydo', 'Positive and negative errors cancel'], ['C\'est trop long à calculer', 'Twil', 'Too slow'], ['Les résidus sont toujours nuls', 'Dima 0', 'Always zero']], 0,
    ['D\'où le **MSE** : on met chaque résidu yᵢ − ŷᵢ **au carré** puis on fait la moyenne ; les grandes erreurs sont fortement pénalisées.', 'Carré → MSE.', 'Square → MSE.'], [NO, NO], ['mse']),
  num('mq-13', 2, ['Points (1 ; 2), (2 ; 2), (3 ; 5) et modèle ŷ = 2X − 1. Calcule le **MSE** (2 décimales).', '3 points, ŷ = 2X − 1. MSE ?', 'Three points, ŷ = 2X − 1. MSE?'],
    0.67, 0.01, ['ŷ = 1, 3, 5 ; résidus 1, −1, 0 (somme 0 alors que le modèle se trompe !) ; carrés 1 + 1 + 0 = 2 ; MSE = 2/3 ≈ **0,67**. Et J(2, −1) = 2/(2×3) ≈ 0,33 = MSE / 2.', 'Carrés = 2 ; 2/3.', 'Squares = 2; 2/3.'],
    { '0': ['La somme des résidus est 0, pas le MSE.', 'Somme machi MSE.', 'Sum ≠ MSE.'], '0.33': ['Ça, c\'est J = MSE/2.', 'Hadi J.', 'That is J.'], '2': ['Divise par n = 3.', '9ssem 3la 3.', 'Divide by n.'] }, ['mse']),
  order('mq-14', 3, ['Mêmes 3 points. Classe du **meilleur** au moins bon : M₁ : ŷ = 2X − 1 ; M₂ : ŷ = 1,5X ; M₃ : ŷ = 3X − 2.', 'Rtteb M1, M2, M3 :', 'Rank M1, M2, M3:'],
    [['M₂ (J = 0,25)', 'M₂', 'M₂'], ['M₁ (J ≈ 0,33)', 'M₁', 'M₁'], ['M₃ (J = 1,5)', 'M₃', 'M₃']],
    ['M₂ : résidus 0,5 ; −1 ; 0,5 → Σ² = 1,5 → J = 1,5/6 = 0,25. M₃ : résidus 1 ; −2 ; −2 → Σ² = 9 → J = 1,5 (les grosses erreurs pèsent lourd).', 'J = 0,25 ; 0,33 ; 1,5.', 'J = 0.25; 0.33; 1.5.'], ['cout']),
  num('mq-15', 2, ['Descente de gradient : A₀ = 2, ∂J/∂A = −4, α = 0,1. Calcule **A₁**.', 'A₀ = 2, ∂J/∂A = −4, α = 0,1. A₁ ?', 'A₀ = 2, dJ/dA = −4, α = 0.1. A₁?'],
    2.4, 0.001, ['A₁ = A₀ − α · ∂J/∂A = 2 − 0,1 × (−4) = **2,4** (dérivée négative → A augmente). Avec ∂J/∂B = 3 : B₁ = 1 − 0,3 = 0,7.', '2 + 0,4.', '2 + 0.4.'],
    { '1.6': ['Signe : on retranche α × (−4), donc on ajoute.', 'Signe.', 'Sign error.'] }, ['gradient']),
  single('mq-16', 2, ['J(A) = (A − 5)², A₀ = 1, **α = 1**. Que se passe-t-il ?', 'J = (A−5)², α = 1 :', 'J = (A−5)², α = 1:'],
    [['A oscille entre 1 et 9 sans converger : α trop grand', 'kaytrdded bin 1 w 9', 'oscillates between 1 and 9'], ['Converge en une itération', 'Converge', 'Converges at once'], ['A reste à 1', 'Kayb9a 1', 'Stays at 1']], 0,
    ['∂J/∂A = 2(A − 5). α = 1 : A₁ = 1 − 1×(−8) = 9, A₂ = 9 − 8 = 1… on **dépasse** le minimum. Avec α = 0,25 : 1 → 3 → 4 → 4,5 (pas de plus en plus petits). Trop petit α = convergence lente.', 'α kbir = dépasse.', 'Large α overshoots.'], [NO, NO], ['gradient'])
];
const e2: Exercise[] = [
  ex('mx-1', 2, ['Deux droites candidates', 'Jouj droites', 'Two candidate lines'],
    ['Exercice 2.2 : points (1,1 ; 39 000) et (10,3 ; 105 000). D₁ : ŷ = 5 000X + 40 000 ; D₂ : ŷ = 7 000X + 31 000. Laquelle est la plus proche ?', 'D₁ wla D₂ ?', 'D₁ or D₂?'],
    [['Calcule ŷ pour X = 1,1 et 10,3 avec chaque droite.', '7seb ŷ.', 'Compute ŷ.']],
    [{ t: ['D₁', 'D₁', 'D₁'], b: ['ŷ(1,1) = 45 500 (écart 6 500) ; ŷ(10,3) = 91 500 (écart 13 500).', '6 500 w 13 500.', '6,500 and 13,500.'] },
     { t: ['D₂', 'D₂', 'D₂'], b: ['ŷ(1,1) = 38 700 (écart 300) ; ŷ(10,3) = 103 100 (écart 1 900).', '300 w 1 900.', '300 and 1,900.'] },
     { t: ['Conclusion', 'Conclusion', 'Conclusion'], b: ['**D₂** est bien plus proche. Les deux montent (a > 0) ; D₁ coupe l\'axe plus haut (40 000 > 31 000). Une droite qui descend (a < 0) contredirait la tendance croissante.', 'D₂.', 'D₂.'] }],
    ['D₂ : écarts 300 et 1 900 contre 6 500 et 13 500.', 'D₂ a7san.', 'D₂ is closer.'],
    [['Choisir D₁ parce que son b est plus haut.', 'b kbir machi mzyan daroori.', 'Higher b is not better.']])
];
const c2 = chap('m-simple', 2, ['Régression linéaire simple, coût et descente de gradient', 'Régression simple, coût, gradient', 'Simple regression, cost and gradient descent'],
  ['ŷ = aX + b, rôle de a et de b, résidus, MSE, fonction coût J(a, b) en forme de bol, descente de gradient et taux d\'apprentissage α — exercices 2.1 à 4.2.', 'ŷ = aX + b, MSE, J, gradient, α.', 'ŷ = aX + b, MSE, J, gradient, α.'], 40, [
    key(['**ŷ = aX + b** : a = pente (gain par unité de X), b = valeur pour X = 0. **Résidu** = yᵢ − ŷᵢ. **MSE** = moyenne des résidus au carré. **J(a, b) = 1/(2n) Σ (y − (ax + b))²** a une forme de **bol** ; la **descente de gradient** descend vers son minimum.', 'ŷ = aX + b, MSE, J, gradient.', 'ŷ = aX + b, MSE, J, gradient.']),
    def(['**MSE** = (1/n) Σ (yᵢ − ŷᵢ)².\n**J(a, b)** = 1/(2n) Σ (yᵢ − (a xᵢ + b))² = MSE / 2.\n**Mise à jour** : A ← A − α · ∂J/∂A et B ← B − α · ∂J/∂B, avec α le **taux d\'apprentissage**.', 'MSE, J, mise à jour.', 'MSE, J, update rule.']),
    table([['Paramètre', 'Paramètre', 'Parameter'], ['Rôle', 'Dawr', 'Role'], ['Effet visuel', 'Chno kaybane', 'Visual effect']], [
      ['b', ['valeur de ŷ quand X = 0 (salaire de base)', 'X = 0', 'value at X = 0'], ['translation verticale', 'tal3a/hbta', 'vertical shift']],
      ['a', ['variation de ŷ quand X augmente de 1', 'zyada b unité', 'change per unit'], ['inclinaison : a > 0 monte, a < 0 descend, a = 0 horizontale', 'inclinaison', 'slope']]
    ]),
    p(['Exemple du cours (292 ingénieurs) : ŷ ≈ 8 784 × X + 134 338 → 5 ans ⇒ ŷ ≈ 178 000 DHS.', '8 784 × 5 + 134 338 ≈ 178 000.', '8,784 × 5 + 134,338 ≈ 178,000.']),
    trap(['α **trop grand** : on saute par-dessus le minimum (oscillation, divergence). α **trop petit** : la convergence est très lente.', 'α kbir = ysauté ; sghir = bti2.', 'Large α overshoots; small α is slow.']),
    code('import numpy as np\nX = np.array([1, 2, 3]); y = np.array([2, 2, 5])\na, b, alpha = 0.0, 0.0, 0.05\nfor _ in range(2000):\n    y_hat = a * X + b\n    da = -(1 / len(X)) * np.sum((y - y_hat) * X)   # ∂J/∂a\n    db = -(1 / len(X)) * np.sum(y - y_hat)         # ∂J/∂b\n    a, b = a - alpha * da, b - alpha * db\nprint(round(a, 2), round(b, 2))   # 1.5  0.0  → le minimum est M₂', 'python', ['Descente de gradient à la main', 'Gradient b Python', 'Gradient descent by hand']),
    quiz('mq-10', 'mq-11', 'mq-12', 'mq-13', 'mq-14', 'mq-15', 'mq-16')
  ], [
    ['ŷ = aX + b : a = pente, b = ordonnée à l\'origine.', 'a, b.', 'a, b.'],
    ['MSE = moyenne des résidus au carré ; J = MSE / 2.', 'MSE, J.', 'MSE, J.'],
    ['A ← A − α ∂J/∂A ; α ni trop grand ni trop petit.', 'Gradient.', 'Gradient.']
  ]);

// =====================================================================================
// 3. R², régression multiple, polynomiale et BIC
// =====================================================================================
setCtx('ml', 'm-r2-bic');
const q3: Question[] = [
  num('mq-20', 2, ['X = 1, 2, 3, 4 ; Y = 20, 40, 50, 90 ; modèle ŷ = 20X. Calcule le **R²** en % (1 décimale).', 'Y = 20, 40, 50, 90 ; ŷ = 20X. R² (%) ?', 'Y = 20, 40, 50, 90; ŷ = 20X. R² (%)?'],
    92.3, 0.1, ['ȳ = 50 ; SStot = 900 + 100 + 0 + 1 600 = 2 600 ; ŷ = 20, 40, 60, 80 → SSres = 0 + 0 + 100 + 100 = 200 ; R² = 1 − 200/2 600 ≈ **92,3 %** de la variation expliquée.', '1 − 200/2600.', '1 − 200/2600.'],
    { '7.7': ['Ça, c\'est SSres/SStot : R² = 1 − cela.', '1 − hadak.', 'R² is 1 minus that.'] }, ['r2']),
  single('mq-21', 1, ['R² = 0 signifie…', 'R² = 0 ma3nah…', 'R² = 0 means…'],
    [['le modèle n\'explique rien de plus que la moyenne', 'ma kayfsser walou', 'no better than the mean'], ['le modèle est parfait', 'parfait', 'perfect'], ['le MSE est nul', 'MSE = 0', 'MSE is zero']], 0,
    ['**R² = 1 − SSres / SStot** : 1 = toute la variation expliquée ; 0 = pas mieux que prédire ȳ pour tout le monde.', 'R² = 1 − SSres/SStot.', 'R² = 1 − SSres/SStot.'], [['R² = 1.', 'R² = 1.', 'R² = 1.'], ['Ce serait R² = 1.', 'R² = 1.', 'That gives R² = 1.']], ['r2']),
  num('mq-22', 2, ['ŷ = 50 000 + 2 000 × Expérience − 1 000 × Âge + 3 000 × Niveau. Ingénieur : X = [4, 26, 2]. ŷ (DHS) ?', 'X = [4, 26, 2]. ŷ ?', 'X = [4, 26, 2]. ŷ?'],
    38000, 0, ['50 000 + 8 000 − 26 000 + 6 000 = **38 000 DHS**. C\'est Xᵀ·A + b avec A = [2 000, −1 000, 3 000] ; 4 paramètres à apprendre.', '50k + 8k − 26k + 6k.', '50k + 8k − 26k + 6k.'],
    { '90000': ['Âge : coefficient −1 000, il faut soustraire.', '−1000.', 'Subtract the age term.'] }, ['multiple']),
  single('mq-23', 2, ['Dans le modèle multiple, a₂ = −1 000 (Âge) signifie…', 'a₂ = −1000 ma3nah…', 'a₂ = −1000 means…'],
    [['+1 an d\'âge, **toutes les autres variables constantes**, → −1 000 DHS prédits', '+1 3am → −1000, lba9i tabit', '+1 year → −1000, others fixed'], ['l\'âge cause une baisse de salaire', 'âge kaysabbeb', 'age causes it'], ['l\'âge n\'a aucun effet', 'Bla effet', 'No effect']], 0,
    ['On interprète « **toutes choses égales par ailleurs** ». Le signe d\'un coefficient ne prouve **pas** une causalité (TP2).', 'Toutes choses égales ; pas causalité.', 'Other things equal; not causal.'], [NO, NO], ['multiple']),
  single('mq-24', 2, ['La régression polynomiale de degré 2 sur l\'expérience utilise…', 'Polynomiale degré 2 katsta3mel…', 'Degree-2 polynomial regression uses…'],
    [['plus de puissances de la même variable (X et X²)', 'X w X²', 'X and X²'], ['plus de variables différentes', 'variables khrin', 'more different features'], ['moins de paramètres que la simple', '9el', 'fewer parameters']], 0,
    ['ŷ = b + a₁X + a₂X² : c\'est encore une régression **linéaire en ses paramètres**, sur les colonnes X et X² (`PolynomialFeatures`).', 'X, X².', 'X, X².'], [['Ça, c\'est la multiple.', 'Multiple.', 'That is multiple.'], NO], ['polynomiale']),
  num('mq-25', 3, ['BIC = n ln(MSE) + K ln(n). Avec n = 10, MSE = 4 et K = 2, calcule le BIC (2 décimales).', 'n = 10, MSE = 4, K = 2. BIC ?', 'n = 10, MSE = 4, K = 2. BIC?'],
    18.47, 0.02, ['10 × ln 4 = 13,86 ; 2 × ln 10 = 4,61 ; BIC ≈ **18,47**. Le terme K ln(n) **pénalise la complexité** : on choisit le degré qui **minimise** le BIC (calculé sur train, jamais sur test ; TP2 : K = d + 1).', '13,86 + 4,61.', '13.86 + 4.61.'],
    { '13.86': ['Il manque la pénalité K ln(n).', 'Nsiti K ln n.', 'Missing K ln n.'] }, ['bic'])
];
const c3 = chap('m-r2-bic', 3, ['R², régression multiple, polynomiale et BIC', 'R², multiple, polynomiale, BIC', 'R², multiple and polynomial regression, BIC'],
  ['Coefficient de détermination R² (SStot, SSres), régression multiple et forme vectorielle ŷ = Xᵀ·A + b, interprétation des coefficients, régression polynomiale de degré d et choix du degré par le critère BIC.', 'R², multiple, polynomiale, BIC.', 'R², multiple, polynomial, BIC.'], 35, [
    key(['**R² = 1 − SSres / SStot** = part de la variation de y expliquée. **Multiple** : ŷ = b + a₁X₁ + … = Xᵀ·A + b (plan / hyperplan). **Polynomiale** : ŷ = b + a₁X + … + a_dX^d. **BIC = n ln(MSE) + K ln(n)** : le plus petit gagne.', 'R², multiple, polynomiale, BIC.', 'R², multiple, polynomial, BIC.']),
    steps(['R² sur l\'exemple du cours', 'R² f l\'exemple', 'R² worked example'], [
      { t: ['Erreur totale', 'SStot', 'SStot'], b: ['Salaires 40k, 50k, 90k ; moyenne 60k ; erreurs −20k, −10k, +30k → SStot = 1 400 000 000.', 'SStot = 1,4 milliard.', 'SStot = 1.4 bn.'] },
      { t: ['Erreur du modèle', 'SSres', 'SSres'], b: ['ŷ = 25 000X + 15 000 → 40k, 65k, 90k ; erreurs 0, −15k, 0 → SSres = 225 000 000.', 'SSres = 225 M.', 'SSres = 225 M.'] },
      { t: ['R²', 'R²', 'R²'], b: ['(1 400 − 225) / 1 400 = 0,84 → **R² = 84 %**.', '84 %.', '84 %.'] }
    ]),
    p(['**Notations** : Xᵢ = i-ème variable (colonne), Xʲ = j-ème cas (ligne), Xᵢʲ = valeur de la colonne i au cas j. Exemple : X⁷ = [13, 42, 3] et X₁⁷ = 13.', 'Xᵢ colonne, Xʲ ligne.', 'Xᵢ column, Xʲ row.']),
    table([['Modèle', 'Modèle', 'Model'], ['Forme', 'Forme', 'Form']], [
      [['Simple', 'Simple', 'Simple'], 'ŷ = b + a × Expérience'], [['Multiple', 'Multiple', 'Multiple'], 'ŷ = b + a₁ × Expérience + a₂ × Âge + a₃ × Niveau'], [['Polynomial (degré 2)', 'Polynomial', 'Polynomial'], 'ŷ = b + a₁ × Expérience + a₂ × Expérience²']
    ]),
    tip(['Pourquoi ln(MSE) ? Le log rend les écarts comparables (MSE 10 → 100 → 1 000 donne ln 2,3 → 4,6 → 6,9). Pourquoi × n ? On mesure l\'erreur sur **tout** le jeu.', 'ln kaynaqqas l far9.', 'ln compresses differences.']),
    trap(['Un degré trop élevé colle au train (MSE train ↓) mais généralise mal : le BIC remonte car K ln(n) augmente. C\'est le **sur-apprentissage**.', 'Degré kbir = sur-apprentissage.', 'High degree overfits.']),
    quiz('mq-20', 'mq-21', 'mq-22', 'mq-23', 'mq-24', 'mq-25')
  ], [
    ['R² = 1 − SSres/SStot (1 parfait, 0 = moyenne).', 'R².', 'R².'],
    ['Multiple : coefficients « toutes choses égales par ailleurs », pas de causalité.', 'Multiple.', 'Multiple.'],
    ['BIC = n ln(MSE) + K ln(n), à minimiser, calculé sur train.', 'BIC.', 'BIC.']
  ]);

// =====================================================================================
// 4. TP1 et TP2 en Python (scikit-learn)
// =====================================================================================
setCtx('ml', 'm-tp-regression');
const q4: Question[] = [
  num('mq-30', 1, ['`employes_ml_demo.csv` a 80 lignes, dont 3 incomplètes. Combien de lignes après `dropna()` ?', '80 ligne, 3 na9sin. Ch7al ba9i ?', '80 rows, 3 incomplete. After dropna()?'],
    77, 0, ['80 − 3 = **77**. On nettoie **avant** `fit()` : scikit-learn refuse les valeurs manquantes (NaN).', '80 − 3.', '80 − 3.'], {}, ['nettoyage']),
  single('mq-31', 2, ['`train_test_split(X, y, test_size=0.20, random_state=42)` :', 'Had l fonction katdir…', 'This call…'],
    [['réserve 20 % des données au test, de façon reproductible', '20 % test, reproductible', '20 % test, reproducible'], ['entraîne le modèle', 'katentraîni', 'trains the model'], ['supprime 20 % des données', 'katms7 20 %', 'deletes 20 %']], 0,
    ['Renvoie X_train, X_test, y_train, y_test ; `random_state` fixe le tirage pour retrouver les mêmes résultats.', 'Split reproductible.', 'Reproducible split.'], [NO, NO], ['split']),
  single('mq-32', 2, ['Avec `StandardScaler`, la bonne pratique est…', 'StandardScaler : chno s7i7 ?', 'With StandardScaler you should…'],
    [['fit_transform sur train, transform sur test', 'fit_transform train, transform test', 'fit_transform train, transform test'], ['fit_transform sur test aussi', 'fit_transform test', 'fit_transform test too'], ['standardiser avant de séparer', '9bel split', 'scale before splitting']], 0,
    ['Moyennes et écarts-types calculés **sur train seulement** ; sinon le test « fuite » dans la préparation (**fuite de données**). Standardiser ne garantit pas un meilleur R² en régression ordinaire.', 'Fit sur train seulement.', 'Fit on train only.'],
    [['Fuite de données.', 'Fuite.', 'Data leakage.'], ['Fuite de données aussi.', 'Fuite.', 'Leakage too.']], ['preparation']),
  multi('mq-33', 2, ['Après `model = LinearRegression().fit(X_train, y_train)` :', 'Mor fit :', 'After fit:'],
    [['model.coef_ donne la (ou les) pente(s)', 'coef_ = a', 'coef_ = slopes'], ['model.intercept_ donne b', 'intercept_ = b', 'intercept_ = b'], ['model.predict(X_test) prédit sans réentraîner', 'predict', 'predict'], ['model.score_ donne le BIC', 'BIC', 'BIC']], [0, 1, 2],
    ['`coef_`, `intercept_`, `predict()`. Les métriques viennent de `sklearn.metrics` : `mean_squared_error`, `r2_score` ; RMSE = √MSE (en DHS).', 'coef_, intercept_, predict.', 'coef_, intercept_, predict.'],
    [['Le BIC se calcule à la main (np.log).', 'BIC b yed.', 'BIC by hand.']], ['sklearn']),
  single('mq-34', 2, ['Pour prédire 8,5 ans d\'expérience, on écrit…', 'Bach nprédiw 8,5 :', 'To predict 8.5 years:'],
    [['model.predict(pd.DataFrame({"YearsExperience": [8.5]}))', 'DataFrame b nefs colonne', 'DataFrame with the same column'], ['model.predict(8.5)', 'predict(8.5)', 'predict(8.5)'], ['model.fit(8.5)', 'fit(8.5)', 'fit(8.5)']], 0,
    ['`predict` attend un tableau 2D avec **les mêmes colonnes** que X_train ; on ne réentraîne pas.', '2D + nefs colonne.', '2D, same columns.'], [['Un scalaire n\'est pas un tableau 2D.', 'Machi 2D.', 'Not 2D.'], ['fit réentraînerait.', 'fit = entraînement.', 'fit retrains.']], ['sklearn'])
];
const e4: Exercise[] = [
  ex('mx-2', 2, ['TP1 : régression simple complète', 'TP1 kaml', 'Full TP1'],
    ['Prédire Salary (DHS) à partir de YearsExperience : charger, nettoyer, visualiser, séparer, entraîner, prédire 8,5 ans, évaluer (MSE, R², réel vs prédit).', 'TP1 mn lowel l lkhr.', 'TP1 end to end.'],
    [['Ne touche jamais au test avant l\'évaluation finale.', 'Test f lkhr.', 'Test only at the end.']],
    [{ t: ['Charger et nettoyer', 'Charger', 'Load'], b: ['80 lignes → 77 après dropna.', '80 → 77.', '80 → 77.'], code: 'import pandas as pd, matplotlib.pyplot as plt\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error, r2_score\n\ndf = pd.read_csv("employes_ml_demo.csv")\nprint(df.head(), df.shape, df.columns)\nprint(df.isna().sum())\ndf = df.dropna()\nprint(df.shape)' },
     { t: ['Visualiser et séparer', 'Visualiser', 'Plot and split'], b: ['Tendance croissante : une droite est plausible.', 'Croissante.', 'Increasing.'], code: 'plt.scatter(df["YearsExperience"], df["Salary"])\nplt.xlabel("Expérience (années)"); plt.ylabel("Salaire (DHS)"); plt.title("Salaire vs expérience"); plt.show()\n\nX = df[["YearsExperience"]]; y = df["Salary"]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.20, random_state=42)' },
     { t: ['Entraîner et prédire', 'Entraîner', 'Train'], b: ['a = gain annuel en DHS ; b = salaire prévu à 0 an.', 'a, b.', 'a, b.'], code: 'model = LinearRegression().fit(X_train, y_train)\nprint(model.coef_[0], model.intercept_)\nfor ans in [3, 8.5, 12]:\n    print(ans, model.predict(pd.DataFrame({"YearsExperience": [ans]}))[0])' },
     { t: ['Évaluer', 'Évaluer', 'Evaluate'], b: ['MSE en DHS² ; R² sans unité. Points proches de la diagonale = bonnes prédictions.', 'MSE DHS², R².', 'MSE DHS², R².'], code: 'y_pred = model.predict(X_test)\nprint(mean_squared_error(y_test, y_pred), r2_score(y_test, y_pred))\nplt.scatter(y_test, y_pred)\nplt.plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()])   # y = x\nplt.xlabel("Salaire réel"); plt.ylabel("Salaire prédit"); plt.show()' }],
    ['Nettoyage, split 80/20, fit sur train, predict, MSE et R² sur test.', 'Pipeline TP1.', 'TP1 pipeline.'],
    [['Diviser les salaires par 1 000 (consigne : rester en DHS).', 'Khlli DHS.', 'Keep DHS.'], ['Évaluer seulement sur train.', 'Ghir train.', 'Train only.']]),
  ex('mx-3', 3, ['TP2 : choisir le degré avec le BIC', 'TP2 : BIC', 'TP2: BIC'],
    ['Pour d = 1 à 6, entraîner une régression polynomiale sur l\'expérience, calculer MSE train et BIC (K = d + 1), garder le degré qui minimise le BIC, puis comparer simple / multiple / polynôme sur le test (RMSE, R²).', 'd = 1..6, BIC, comparaison.', 'd = 1..6, BIC, comparison.'],
    [['BIC sur train, jamais sur test.', 'BIC f train.', 'BIC on train.']],
    [{ t: ['Boucle BIC', 'Boucle', 'Loop'], b: ['`idxmin()` donne la ligne du BIC minimal.', 'idxmin.', 'idxmin.'], code: 'import numpy as np\nfrom sklearn.preprocessing import PolynomialFeatures\nrows = []\nn = len(X_train_s)\nfor d in range(1, 7):\n    poly = PolynomialFeatures(degree=d, include_bias=False)\n    Xp = poly.fit_transform(X_train_s)\n    m = LinearRegression().fit(Xp, y_train)\n    mse = mean_squared_error(y_train, m.predict(Xp))\n    rows.append({"d": d, "mse": mse, "bic": n * np.log(mse) + (d + 1) * np.log(n)})\nres = pd.DataFrame(rows)\nbest_d = res.loc[res["bic"].idxmin(), "d"]' },
     { t: ['Comparer sur test', 'Comparer', 'Compare'], b: ['Même test_df pour les 3 modèles ; RMSE = √MSE en DHS.', 'RMSE, R².', 'RMSE, R².'], code: 'rmse = np.sqrt(mean_squared_error(y_test, y_pred)); r2 = r2_score(y_test, y_pred)' }],
    ['Degré = argmin BIC sur train ; comparaison finale unique sur test.', 'argmin BIC.', 'argmin BIC.'],
    [['Utiliser le test pour choisir le degré.', 'Test l choix.', 'Using test to select.'], ['Oublier transform() (et pas fit_transform) sur le test.', 'transform f test.', 'transform on test.']])
];
const c4 = chap('m-tp-regression', 4, ['TP1 et TP2 : régression en Python', 'TP1 w TP2 : Python', 'Labs 1–2: regression in Python'],
  ['pandas et scikit-learn : chargement, valeurs manquantes, nuage de points, train_test_split, LinearRegression (coef_, intercept_), prédiction, MSE/RMSE/R², StandardScaler sans fuite de données, PolynomialFeatures et BIC.', 'pandas, sklearn, split, fit, métriques, BIC.', 'pandas, sklearn, split, fit, metrics, BIC.'], 40, [
    key(['Pipeline : `read_csv` → `isna().sum()` / `dropna()` → `train_test_split(test_size=0.2, random_state=42)` → `LinearRegression().fit(X_train, y_train)` → `predict(X_test)` → `mean_squared_error`, `r2_score`. Toute préparation (scaler, polynôme) est **ajustée sur train** puis appliquée au test.', 'Pipeline sklearn.', 'sklearn pipeline.']),
    table([['Fonction', 'Fonction', 'Function'], ['Rôle', 'Dawr', 'Role']], [
      ['`df.isna().sum()` / `df.dropna()`', ['compter / supprimer les manquants', 'manquants', 'missing values']], ['`df[["col"]]` vs `df["col"]`', ['DataFrame 2D (X) vs Series (y)', '2D vs Series', '2D vs Series']],
      ['`train_test_split`', ['séparer apprentissage / test', 'split', 'split']], ['`LinearRegression().fit`', ['apprendre a et b', 't3allem', 'learn a, b']],
      ['`StandardScaler`', ['centrer-réduire (fit sur train)', 'standardiser', 'standardise']], ['`PolynomialFeatures(degree=d)`', ['créer X, X², …', 'X, X²', 'X, X²']],
      ['`mean_squared_error`, `r2_score`', ['MSE (DHS²) et R²', 'MSE, R²', 'MSE, R²']]
    ]),
    trap(['Level est codé 1 = Licence, 2 = Master, 3 = Doctorat : ce codage **ordinal** suppose des écarts égaux. Alternative : variables indicatrices (one-hot).', 'Codage 1/2/3 limité → one-hot.', 'Ordinal coding is limited → one-hot.']),
    quiz('mq-30', 'mq-31', 'mq-32', 'mq-33', 'mq-34')
  ], [
    ['dropna avant fit ; split 80/20 avec random_state=42.', 'Nettoyage, split.', 'Clean, split.'],
    ['fit_transform sur train, transform sur test (pas de fuite).', 'Pas de fuite.', 'No leakage.'],
    ['Métriques sur test ; BIC sur train pour le degré.', 'Métriques.', 'Metrics.']
  ]);

// =====================================================================================
// 5. TP KNN
// =====================================================================================
setCtx('ml', 'm-knn');
const q5: Question[] = [
  order('mq-40', 1, ['Algorithme des k plus proches voisins :', 'Algorithme KNN :', 'KNN algorithm:'],
    [['Calculer la distance entre le nouveau point et chaque point du jeu', '7seb distance m3a kol point', 'Distance to every point'], ['Garder les k plus petites distances', 'Khod k a9rab', 'Keep the k smallest'], ['Prendre la classe majoritaire parmi ces k voisins', 'Classe majoritaire', 'Majority class']],
    ['Distances → k plus proches → **vote majoritaire**. KNN est un algorithme de **classification** supervisée.', 'Distance, k, vote.', 'Distance, k, vote.'], ['knn']),
  single('mq-41', 2, ['Iris mystère (longueur 2,5 ; largeur 0,75), k = 3 : 2 voisins setosa et 1 versicolor. Prédiction ?', 'k = 3 : 2 setosa, 1 versicolor :', 'k = 3: 2 setosa, 1 versicolor:'],
    [['setosa', 'setosa', 'setosa'], ['versicolor', 'versicolor', 'versicolor'], ['virginica', 'virginica', 'virginica']], 0,
    ['Vote majoritaire : 2 contre 1 → **setosa**. Avec k = 5, le résultat peut changer : le choix de k demande plusieurs essais.', 'Majorité = setosa.', 'Majority = setosa.'], [['Minoritaire.', 'Ghir wa7ed.', 'Minority.'], NO], ['knn']),
  single('mq-42', 2, ['Pourquoi écrit-on `prediction[0]` ?', '3lach `prediction[0]` ?', 'Why `prediction[0]`?'],
    [['predict renvoie un tableau (une prédiction par ligne demandée)', 'predict kayrje3 tableau', 'predict returns an array'], ['Pour prendre le premier voisin', 'Awal voisin', 'First neighbour'], ['Pour arrondir', 'Arrondi', 'To round']], 0,
    ['`model.predict([[longueur, largeur]])` reçoit une liste de points et renvoie une liste de labels ; ici un seul élément.', 'Liste → [0].', 'List → [0].'], [NO, NO], ['sklearn']),
  single('mq-43', 2, ['`d = list(zip(x, y))` sert à…', '`zip(x, y)` katdir…', '`zip(x, y)` does…'],
    [['former les couples (longueur, largeur) attendus par fit', 'couples (x, y)', 'build (x, y) pairs'], ['trier les points', 'trier', 'sort points'], ['calculer les distances', 'distances', 'compute distances']], 0,
    ['Deux listes → une liste de tuples [(1.4, 0.2), …] ; puis `KNeighborsClassifier(n_neighbors=k).fit(d, lab)`.', 'Tuples.', 'Tuples.'], [NO, NO], ['sklearn'])
];
const c5 = chap('m-knn', 5, ['TP : k plus proches voisins (iris)', 'TP KNN (iris)', 'Lab: k-nearest neighbours (iris)'],
  ['Jeu iris d\'Edgar Anderson (1936), visualisation pétales longueur/largeur, principe du KNN (distances, k voisins, vote), KNeighborsClassifier de scikit-learn, influence de k.', 'Iris, KNN, scikit-learn, choix de k.', 'Iris, KNN, scikit-learn, k.'], 20, [
    key(['KNN : pour classer un point, on regarde ses **k plus proches voisins** et on prend la **classe majoritaire**. Pas de vraie phase d\'apprentissage : le modèle garde les exemples.', 'k voisins, vote.', 'k neighbours, vote.']),
    p(['Iris : 3 espèces (0 setosa, 1 versicolor, 2 virginica), mesures des pétales en cm. Les nuages setosa sont bien séparés ; versicolor et virginica se mélangent un peu.', '3 espèces.', '3 species.']),
    code('import pandas, matplotlib.pyplot as plt\nfrom sklearn.neighbors import KNeighborsClassifier\niris = pandas.read_csv("iris.csv")\nx = iris.loc[:, "petal_length"]; y = iris.loc[:, "petal_width"]; lab = iris.loc[:, "species"]\nlongueur, largeur, k = 2.5, 0.75, 3\nplt.axis("equal")\nfor c, col, nom in [(0, "g", "setosa"), (1, "r", "versicolor"), (2, "b", "virginica")]:\n    plt.scatter(x[lab == c], y[lab == c], color=col, label=nom)\nplt.scatter(longueur, largeur, color="k"); plt.legend()\nd = list(zip(x, y))\nmodel = KNeighborsClassifier(n_neighbors=k).fit(d, lab)\nprediction = model.predict([[longueur, largeur]])\nprint(["setosa", "versicolor", "virginica"][prediction[0]])\nplt.show()', 'python', ['knn_iris_2.py (simplifié)', 'knn_iris_2.py', 'knn_iris_2.py']),
    tip(['À faire 3 : refaire avec k = 5, 7… Un k trop petit est sensible au bruit ; un k trop grand efface les frontières. On choisit k par essais (validation).', 'Jarreb k mkhtalfin.', 'Try several k.']),
    quiz('mq-40', 'mq-41', 'mq-42', 'mq-43')
  ], [
    ['Distances → k plus proches → vote majoritaire.', 'KNN.', 'KNN.'],
    ['KNeighborsClassifier(n_neighbors=k).fit(d, lab) puis predict([[…]])[0].', 'sklearn.', 'sklearn.'],
    ['Le choix de k change la prédiction.', 'Choix de k.', 'Choice of k.']
  ]);

// =====================================================================================
export const module: Module = {
  id: 'ml',
  title: L(['Machine Learning', 'Machine Learning', 'Machine learning']),
  subtitle: L(['Chap 1 : régression, coût, gradient, R², BIC · Chap 2 : classification (KNN, arbres, SVM), TD corrigé · TP1, TP2, KNN, IoT et Vin en Python', 'Régression, gradient, R², BIC · classification (KNN, arbres, SVM) · TP Python', 'Regression, gradient, R², BIC · classification (KNN, trees, SVM) · Python labs']),
  color: '#1f6f5c',
  icon: 'sparkles',
  theme: 'amber',
  chapters: ['m-intro', 'm-simple', 'm-r2-bic', 'm-tp-regression', 'm-knn', 'm-serie', 'm-classification', 'm-arbres', 'm-svm', 'm-python', 'm-kmeans'],
  upcoming: [],
  annales: [],
  weights: { 'm-intro': 3, 'm-simple': 5, 'm-r2-bic': 5, 'm-tp-regression': 4, 'm-knn': 3, 'm-serie': 5, 'm-classification': 5, 'm-arbres': 5, 'm-svm': 5, 'm-python': 5, 'm-kmeans': 4 }
};
for (const c of [c1, c2, c3, c4, c5]) c.sections.push(...(extraSections[c.id] ?? []));
/** additions of 13/12 (annexe, résultats réels des TP) : positions in the final chapter, applied after extraSections */
type Patch = Record<string, { remove: number[]; insert: { at: number; item: unknown }[] }>;
const patch = <T>(list: T[], op?: Patch[string]): T[] => {
  if (!op) return list;
  const out = list.filter((_, i) => !op.remove.includes(i));
  for (const { at, item } of op.insert) out.splice(at, 0, item as T);
  return out;
};
for (const c of [c1, c2, c3, c4, c5, serieChapter]) {
  c.sections = patch(c.sections, (complements.sections as Patch)[c.id]);
  c.keyPoints = patch(c.keyPoints, (complements.keyPoints as Patch)[c.id]);
}
export const chapters = [c1, c2, c3, c4, c5, serieChapter, ...classifChapters, pyChapter, kmChapter];
export const questions = [...q1, ...q2, ...q3, ...q4, ...q5, ...serieQuestions, ...(complements.questions as unknown as Question[]), ...classifQuestions, ...pyQuestions, ...kmQuestions];
export const exercises = [...e2, ...e4, ...serieExercises, ...(complements.exercises as unknown as Exercise[]), ...classifExercises, ...pyExercises, ...kmExercises];
export const flashcards = [...serieFlashcards];
setCtx('ml', 'm-simple');
const r1 = [ref('r-mq-1', 'MSE = (1/n) Σ (yᵢ − ŷᵢ)² · J = MSE/2 · A ← A − α ∂J/∂A', ['Coût et gradient', 'Coût, gradient', 'Cost and gradient'])];
setCtx('ml', 'm-r2-bic');
const r2 = [ref('r-mq-2', 'R² = 1 − SSres/SStot · BIC = n ln(MSE) + K ln(n)', ['R² et BIC', 'R², BIC', 'R² and BIC'])];
setCtx('ml', 'm-tp-regression');
const r3 = [ref('r-mq-3', 'train_test_split(X, y, test_size=0.2, random_state=42) · LinearRegression().fit(X_train, y_train)', ['scikit-learn', 'sklearn', 'scikit-learn'])];
export const reference: RefEntry[] = [...r1, ...r2, ...r3, ...serieReference, ...classifReference, ...pyReference, ...kmReference];
export const missions = [];
