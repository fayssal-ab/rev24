import { setCtx, L, h, p, key, plain, tip, trap, exam, table, steps, demo, code, quiz, single, multi, num, order, ex, ref } from '../lib';
import type { Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';

/**
 * « Python pour Machine Learning » (cours/ml/08) and the two graded labs S6 (IoT) and S7 (agroalimentaire).
 * Every output below comes from running the code (scikit-learn 1.10, random_state=42) and equals the slides.
 * S6 / S7: method, control values and interpretation; the fill-in code itself is left to the student.
 */
type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];

setCtx('ml', 'm-python');
export const pyQuestions: Question[] = [
  order('mp-01', 1, ["Le protocole complet, dans l'ordre :", "Protocole kaml, b tertib :", 'The full protocol, in order:'],
    [["Séparer Train / Validation / Test", "9sem Train / Validation / Test", 'Split Train / Validation / Test'], ["Ajuster le scaler sur Train", "fit scaler 3la Train", 'Fit the scaler on Train'], ["Entraîner chaque candidat sur Train", "Entraîni kol candidat 3la Train", 'Train each candidate on Train'], ["Choisir le meilleur sur Validation", "Khtar l-7sen b Validation", 'Pick the best on Validation'], ["Évaluer une seule fois sur Test", "Évalui merra wa7da 3la Test", 'Evaluate once on Test']],
    ["Train **apprend**, Validation **choisit**, Test **juge**.", "Train **kayt3ellem**, Validation **katkhtar**, Test **kay7kem**.", 'Train **learns**, Validation **chooses**, Test **judges**.'], ['protocole']),
  num('mp-02', 2, ["569 lignes, premier découpage `test_size=0.2`, puis `test_size=0.25` sur le reste. Quel pourcentage du total va à la validation ?", "569 lignes, `test_size=0.2`, w mn b3d `test_size=0.25` 3la li b9a. Ch7al f lmya l validation ?", '569 rows, first split `test_size=0.2`, then `test_size=0.25` on the rest. What percentage of the total is validation?'], 20, 0,
    ["0,25 × 80 % = **20 %**. Il reste 60 % pour Train.", "0,25 × 80 % = **20 %**. Train = 60 %.", '0.25 × 80% = **20%**, leaving 60% for Train.'],
    { '25': ["25 % du **reste** (80 %), pas du total.", "25 % mn **li b9a** (80 %).", '25% of the **rest** (80%), not of the total.'] }, ['split']),
  single('mp-03', 2, ["Pourquoi `scaler.transform(X_val)` et pas `fit_transform(X_val)` ?", "3lach `scaler.transform(X_val)` machi `fit_transform(X_val)` ?", 'Why `scaler.transform(X_val)` and not `fit_transform(X_val)`?'],
    [["la validation doit utiliser la moyenne et l'écart-type de Train", "validation khassha moyenne w écart-type dyal Train", 'validation must use the Train mean and standard deviation'], ["fit_transform est plus lent", "fit_transform b9el", 'fit_transform is slower'], ["X_val n'a pas de moyenne", "X_val ma 3andhach moyenne", 'X_val has no mean']], 0,
    ["Sinon il y a **fuite de données** : on se sert d'informations qu'on n'est pas censé connaître. C'est normal que la moyenne de Validation ne soit pas exactement 0.", "Sinon **fuite de données** : kansta3mlo ma3loumat li ma khasnach n3erfohom. 3adi moyenne dyal Validation ma tkounch 0 b dabt.", 'Otherwise there is **data leakage**. It is normal for the Validation mean not to be exactly 0.'],
    [["Ce n'est pas la raison.", "Machi hada sabab.", 'That is not the reason.'], NO], ['standardisation']),
  single('mp-04', 1, ["Quel modèle s'entraîne sur les données **brutes** ?", "Chmen modèle kaytentraîna 3la data **brute** ?", 'Which model is trained on the **raw** data?'],
    [["l'arbre de décision", "arbre de décision", 'the decision tree'], ['KNN', 'KNN', 'KNN'], ['SVM', 'SVM', 'SVM']], 0,
    ["L'arbre pose des questions sur **une** variable à la fois (`rayon ≤ 15`) : l'échelle ne change rien. KNN et SVM calculent des distances ou des produits entre toutes les variables.", "Arbre kaysewwel 3la variable **wa7da** f merra (`rayon ≤ 15`) : l'échelle ma kat2etterch. KNN w SVM kay7sbo distances.", 'The tree asks about **one** variable at a time (`rayon ≤ 15`), so scale does not matter. KNN and SVM compute distances or products across variables.'],
    [["Distances → standardiser.", "Distances → standardiser.", 'Distances → standardise.'], ["Marge → standardiser.", "Marge → standardiser.", 'Margin → standardise.']], ['standardisation']),
  num('mp-05', 2, ["Matrice de confusion [[67, 5], [4, 38]] : quel est le rappel ? (3 décimales)", "Matrice [[67, 5], [4, 38]] : ch7al rappel ? (3 décimales)", 'Confusion matrix [[67, 5], [4, 38]]: what is the recall? (3 decimals)'], 0.905, 0.002,
    ["Lignes = réalité. VP = 38, FN = 4 → 38 / 42 = **0,905**.", "Lignes = réalité. VP = 38, FN = 4 → 38 / 42 = **0,905**.", 'Rows = truth. TP = 38, FN = 4 → 38 / 42 = **0.905**.'],
    { '0.884': ["C'est la précision : 38 / (38 + 5).", "Hadi précision : 38 / 43.", 'That is precision: 38 / (38 + 5).'] }, ['metriques']),
  single('mp-06', 2, ["K = 3 et K = 9 ont le même meilleur rappel de validation. Que renvoie `K[scores_val.index(max(scores_val))]` ?", "K = 3 w K = 9 3andhom nefs a7sen rappel. Chno kayrje3 `K[scores_val.index(max(scores_val))]` ?", 'K = 3 and K = 9 share the best validation recall. What does `K[scores_val.index(max(scores_val))]` return?'],
    [['3', '3', '3'], ['9', '9', '9'], ['[3, 9]', '[3, 9]', '[3, 9]']], 0,
    ["`index()` renvoie la **première** position trouvée.", "`index()` kat3ti l-position **lowla**.", '`index()` returns the **first** position found.'],
    [["Il faudrait chercher depuis la fin.", "Khassek t9elleb mn lekher.", 'You would have to search from the end.'], ["index() renvoie un seul nombre.", "index() = ra9m wa7ed.", 'index() returns one number.']], ['python']),
  multi('mp-07', 3, ["Quels signes montrent un **surapprentissage** ?", "Chno kaybeyyen **surapprentissage** ?", 'Which signs show **overfitting**?'],
    [["rappel Train 1,00 et Validation 0,64", "Train 1,00 w Validation 0,64", 'Train recall 1.00 and Validation 0.64'], ["arbre de profondeur 16 avec 69 feuilles pour 360 lignes", "arbre profondeur 16, 69 feuilles, 360 lignes", 'a depth-16 tree with 69 leaves for 360 rows'], ["gamma = 100 : Train 1,00 et Validation 0,02", "gamma = 100 : Train 1,00, Validation 0,02", 'gamma = 100: Train 1.00, Validation 0.02'], ["Train 0,28 et Validation 0,27", "Train 0,28, Validation 0,27", 'Train 0.28 and Validation 0.27']], [0, 1, 2],
    ["Parfait sur Train, mauvais sur Validation : le modèle a appris **par cœur**.", "Kamel f Train, khayb f Validation : modèle **7fed** w safi.", 'Perfect on Train, poor on Validation: the model **memorised**.'],
    [["Les deux sont faibles : **sous**-apprentissage.", "Bjouj da3fin : **sous**-apprentissage.", 'Both are low: **under**fitting.']], ['surapprentissage']),
  single('mp-08', 2, ["Le SVM polynomial gagne sur Validation, mais le RBF est meilleur sur Test. Lequel retenir ?", "SVM poly rba7 f Validation, walakin RBF 7sen f Test. Chmen wa7ed nkhtaro ?", 'The polynomial SVM wins on Validation but RBF is better on Test. Which one do you keep?'],
    [["le polynomial : le choix se fait sur Validation uniquement", "poly : l-ikhtiyar ghir b Validation", 'the polynomial one: selection uses Validation only'], ["le RBF, il est meilleur sur Test", "RBF, 7sen f Test", 'RBF, it is better on Test'], ["on change C jusqu'à ce que le Test soit bon", "nbeddlo C 7ta Test ywelli mezyan", 'tweak C until Test looks good']], 0,
    ["Choisir avec le Test, c'est le transformer en deuxième validation : il ne mesure plus rien d'honnête.", "Ila khterti b Test, wella validation tanya : ma b9ach kay7seb b sse7.", 'Choosing with Test turns it into a second validation set: it no longer measures anything honestly.'],
    [["Le Test ne sert qu'à constater.", "Test ghir bach tchouf.", 'Test is only for reporting.'], ["C'est de la triche involontaire.", "Hadi triche.", 'That is unintentional cheating.']], ['protocole'])
];

const PREP = `import pandas as pd
from sklearn.datasets import load_breast_cancer

d = load_breast_cancer(as_frame=True).frame
df = pd.DataFrame({
    "rayon": d["mean radius"], "texture": d["mean texture"],
    "surface": d["mean area"], "lissage": d["mean smoothness"],
    "concavite": d["mean concavity"],
    "maligne": 1 - d["target"]        # 1 = maligne, comme dans le cours
})
print(df.head())
print(df.shape)`;

export const pyChapter: Chapter = {
  id: 'm-python', module: 'ml', order: 10,
  title: L(['Python pour ML : KNN, arbre et SVM de A à Z', 'Python l ML : KNN, arbre w SVM mn A l Z', 'Python for ML: KNN, tree and SVM end to end']),
  summary: L(["Le protocole complet en scikit-learn : trois ensembles, standardisation sans fuite, choix des hyperparamètres sur la validation, comparaison finale sur le test. Prépare les TP IoT (salle) et Vin (agroalimentaire).", "Protocole kaml b scikit-learn : 3 ensembles, standardisation bla fuite, ikhtiyar hyperparamètres b validation, mo9arana f test. Kaywejjed l TP IoT (salle) w Vin (agroalimentaire).", 'The full scikit-learn protocol: three sets, leak-free scaling, hyperparameter choice on validation, final comparison on test. Prepares the IoT (room) and Wine (food quality) labs.']),
  estimatedMinutes: 60,
  sections: [
    key(["Une seule recette pour les trois modèles : **essayer** plusieurs réglages sur Train, **garder** celui qui a le meilleur rappel sur Validation, **mesurer** une fois sur Test. Seuls les réglages changent d'un modèle à l'autre.", "Recette wa7da l 3 modèles : **jerreb** réglages 3la Train, **khelli** li 3ando a7sen rappel f Validation, **9iss** merra wa7da f Test. Ghir réglages li kaytbeddlo.", 'One recipe for all three models: **try** several settings on Train, **keep** the one with the best Validation recall, **measure** once on Test. Only the settings differ.']),
    table([['Ensemble', 'Ensemble', 'Set'], ['Part', 'Ch7al', 'Share'], ['Sert à', 'Lach', 'Used for']], [
      ['Train', '60 %', ["`fit()` : apprendre, et calculer μ et σ du scaler", "`fit()` : t3ellem, w 7seb μ w σ", '`fit()`: learn, and compute the scaler μ and σ']],
      ['Validation', '20 %', ["choisir K, profondeur, C, gamma, noyau", "khtar K, profondeur, C, gamma, noyau", 'choose K, depth, C, gamma, kernel']],
      ['Test', '20 %', ["note finale, **une seule fois**", "note finale, **merra wa7da**", 'final score, **once only**']]
    ]),
    plain(["Train = les **exercices** faits à la maison. Validation = l'**examen blanc** qui t'aide à choisir ta méthode. Test = l'**examen** : on ne change plus rien après.", "Train = **exercices** f dar. Validation = **examen blanc** bach tkhtar tari9a. Test = **l'examen** : ma katbeddel walou mn b3d.", 'Train = **homework**. Validation = the **mock exam** that helps you pick a method. Test = the **exam**: nothing changes afterwards.']),

    h(['1. Charger et vérifier', '1. Chargi w vérifi', '1. Load and check']),
    p(["Données du cours : 569 tumeurs, 5 mesures, cible `maligne`. Le fichier `donnees_tumeurs.csv` vient de scikit-learn : ce code le reconstruit.", "Data dyal l-cours : 569 tumeurs, 5 mesures, cible `maligne`. `donnees_tumeurs.csv` jay mn scikit-learn : had l-code kay3awed ysawbo.", 'Course data: 569 tumours, 5 measurements, target `maligne`. The file `donnees_tumeurs.csv` comes from scikit-learn: this code rebuilds it.']),
    demo(['Les données du cours', 'Data dyal l-cours', 'The course data'], PREP, `   rayon  texture  surface  lissage  concavite  maligne
0  17.99    10.38   1001.0  0.11840     0.3001        1
1  20.57    17.77   1326.0  0.08474     0.0869        1
2  19.69    21.25   1203.0  0.10960     0.1974        1
3  11.42    20.38    386.1  0.14250     0.2414        1
4  20.29    14.34   1297.0  0.10030     0.1980        1
(569, 6)`),
    code(`print(df.isna().sum())                            # manquants par colonne : 0 partout
print(df.dtypes)                                  # tout est numérique
print(df["maligne"].value_counts())               # 357 bénignes, 212 malignes
print(df["maligne"].value_counts(normalize=True)) # 0.627 et 0.373`, 'python'),
    tip(["Classes 63 % / 37 % : un modèle qui répond toujours « bénigne » aurait déjà 63 % d'accuracy **sans détecter une seule tumeur**. D'où le choix du **rappel**.", "Classes 63 % / 37 % : modèle li dima kaygoul « bénigne » ghadi yjib 63 % accuracy **bla ma yl9a 7ta tumeur**. Donc kansta3mlo **rappel**.", 'Classes are 63% / 37%: a model always answering "benign" already gets 63% accuracy **without finding one tumour**. Hence **recall**.']),

    h(['2. Séparer et standardiser', '2. 9sem w standardisi', '2. Split and standardise']),
    demo(['Deux découpages stratifiés', 'Jouj découpages stratifiés', 'Two stratified splits'], `from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

X = df[["rayon", "texture", "surface", "lissage", "concavite"]]
y = df["maligne"]
X_temp, X_test, y_temp, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)
X_train, X_val, y_train, y_val = train_test_split(
    X_temp, y_temp, test_size=0.25, stratify=y_temp, random_state=42)
print(X_train.shape, X_val.shape, X_test.shape)

scaler = StandardScaler()
X_train_s = scaler.fit_transform(X_train)   # calcule μ, σ puis transforme
X_val_s   = scaler.transform(X_val)         # mêmes μ, σ
X_test_s  = scaler.transform(X_test)`, '(341, 5) (114, 5) (114, 5)', { note: ["`stratify` garde la même proportion de classes dans les trois ensembles.", "`stratify` kaykhelli nefs proportion f 3 ensembles.", '`stratify` keeps the same class proportions in all three sets.'] }),
    trap(["La cible ne doit **jamais** être dans X, et `fit` ne doit voir **que** Train.", "Cible **3emmrha** ma tkoun f X, w `fit` khasso ychouf **ghir** Train.", 'The target must **never** be in X, and `fit` must see **only** Train.']),

    h(['3. KNN : la recette sur un exemple', '3. KNN : recette b mital', '3. KNN: the recipe on an example']),
    demo(['Tester, choisir, entraîner', 'Jerreb, khtar, entraîni', 'Try, choose, train'], `from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import recall_score

K = [1, 3, 5, 7, 9, 11, 15]
scores_train, scores_val = [], []
for k in K:
    knn = KNeighborsClassifier(n_neighbors=k)
    knn.fit(X_train_s, y_train)
    scores_train.append(recall_score(y_train, knn.predict(X_train_s)))
    scores_val.append(recall_score(y_val, knn.predict(X_val_s)))
print(pd.DataFrame({"K": K, "Train": scores_train, "Validation": scores_val}).round(3))

meilleur_k = K[scores_val.index(max(scores_val))]
knn_final = KNeighborsClassifier(n_neighbors=meilleur_k).fit(X_train_s, y_train)
print("Meilleur K :", meilleur_k)`, `    K  Train  Validation
0   1  1.000       0.930
1   3  0.945       0.907
2   5  0.929       0.907
3   7  0.937       0.907
4   9  0.921       0.907
5  11  0.921       0.907
6  15  0.890       0.884
Meilleur K : 1`),
    p(["K = 1 gagne, mais il est **suspect** : avec un seul voisin, chaque point de Train est son propre voisin, donc Train = 1,000 par construction. On le garde car la règle est « meilleur sur Validation », et on signale le risque.", "K = 1 rba7, walakin **fih chekk** : b voisin wa7ed, kol point dyal Train howa voisin dyal raso, donc Train = 1,000 dima. Kankhelliwh 7it l-9a3ida hiya « l-7sen f Validation », w kan9olo bli kayn risque.", 'K = 1 wins but is **suspicious**: with one neighbour each Train point is its own neighbour, so Train = 1.000 by construction. Keep it because the rule is "best on Validation", and mention the risk.']),

    h(['4. Arbre de décision', '4. Arbre de décision', '4. Decision tree']),
    code(`from sklearn.tree import DecisionTreeClassifier, plot_tree

parametres, scores_val = [], []
for profondeur in [2, 3, 4, 5, None]:
    for feuilles in [1, 5, 10]:                       # 5 × 3 = 15 candidats
        m = DecisionTreeClassifier(criterion="entropy", max_depth=profondeur,
                                   min_samples_leaf=feuilles, random_state=42)
        m.fit(X_train, y_train)                       # données BRUTES
        parametres.append((profondeur, feuilles))
        scores_val.append(recall_score(y_val, m.predict(X_val)))

profondeur, feuilles = parametres[scores_val.index(max(scores_val))]   # (3, 1)`, 'python'),
    table([['Critère', 'Critère', 'Criterion'], ['Sans limite', 'Bla limite', 'No limit'], ['Après réglage (3, 1)', 'Mor réglage (3, 1)', 'After tuning (3, 1)']], [
      [['Profondeur / feuilles', 'Profondeur / feuilles', 'Depth / leaves'], '6 / 18', '3 / 8'],
      [['Rappel Train', 'Rappel Train', 'Train recall'], '1,000', '0,953'],
      [['Rappel Validation', 'Rappel Validation', 'Validation recall'], '0,860', '**0,884**']
    ]),
    p(["C'est le **pré-élagage** : l'arbre plus simple fait un peu moins bien sur Train, et **mieux** sur des données nouvelles.", "Hada **pré-élagage** : arbre sahel na9es chwiya f Train, w **7sen** f data jdida.", 'This is **pre-pruning**: the simpler tree does slightly worse on Train and **better** on new data.']),

    h(['5. Les trois SVM', '5. 3 SVM', '5. The three SVMs']),
    table([['Noyau', 'Noyau', 'Kernel'], ['Réglages', 'Réglages', 'Settings'], ['Candidats', 'Candidats', 'Candidates'], ['Retenu', 'Li khterna', 'Chosen'], ['Rappel Val.', 'Rappel Val.', 'Val. recall']], [
      [['Linéaire', 'Linéaire', 'Linear'], '`C`', '5', 'C = 1', '0,930'],
      ['Polynomial', '`C`, `degree`, `coef0` (`gamma=1`)', '27', 'C = 10, d = 3, c = 0', '**0,977**'],
      ['RBF', '`C`, `gamma`', '16', 'C = 10, γ = 0,1', '0,953']
    ]),
    code(`from sklearn.svm import SVC

parametres, scores_val = [], []
for C in [0.1, 1, 10]:
    for d in [2, 3, 4]:
        for c in [0, 1, 2]:
            m = SVC(kernel="poly", C=C, degree=d, coef0=c, gamma=1)
            m.fit(X_train_s, y_train)
            parametres.append((C, d, c))
            scores_val.append(recall_score(y_val, m.predict(X_val_s)))
C, d, c = parametres[scores_val.index(max(scores_val))]
svm_poly = SVC(kernel="poly", C=C, degree=d, coef0=c, gamma=1).fit(X_train_s, y_train)`, 'python'),
    table([['Gamma (RBF, C = 10)', 'Gamma (RBF, C = 10)', 'Gamma (RBF, C = 10)'], 'Train', 'Validation', ['Lecture', 'Ma3na', 'Reading']], [
      ['0,001', '0,827', '0,860', ['trop lisse', 'lisse bzaf', 'too smooth']],
      ['0,1', '0,937', '**0,953**', ['bon compromis', 'mezyan', 'good balance']],
      ['1', '0,984', '0,930', ['commence à apprendre par cœur', 'bda kay7fed', 'starting to memorise']],
      ['100', '1,000', '0,023', ['surapprentissage total', 'surapprentissage kaml', 'total overfitting']]
    ]),

    h(['6. Comparer sur le test', '6. 9aren f test', '6. Compare on the test set']),
    demo(['Une fonction pour tous les modèles', 'Fonction wa7da l ga3 les modèles', 'One function for every model'], `from sklearn.metrics import accuracy_score, precision_score, f1_score, confusion_matrix

def evaluer(modele, Xte):
    pred = modele.predict(Xte)
    vn, fp, fn, vp = confusion_matrix(y_test, pred).ravel()
    return {"accuracy": round(accuracy_score(y_test, pred), 3),
            "precision": round(precision_score(y_test, pred), 3),
            "rappel": round(recall_score(y_test, pred), 3),
            "F1": round(f1_score(y_test, pred), 3), "FP": int(fp), "FN": int(fn)}

print(evaluer(knn_final, X_test_s))`, "{'accuracy': 0.921, 'precision': 0.884, 'rappel': 0.905, 'F1': 0.894, 'FP': 5, 'FN': 4}"),
    table([['Modèle', 'Modèle', 'Model'], 'Accuracy', ['Précision', 'Précision', 'Precision'], ['Rappel', 'Rappel', 'Recall'], 'F1', 'FP', 'FN'], [
      ['KNN (K = 1)', '0,921', '0,884', '0,905', '0,894', '5', '4'],
      [['Arbre (3, 1)', 'Arbre (3, 1)', 'Tree (3, 1)'], '0,895', '0,857', '0,857', '0,857', '6', '6'],
      [['SVM linéaire', 'SVM linéaire', 'Linear SVM'], '0,939', '0,907', '0,929', '0,918', '4', '3'],
      ['SVM poly', '0,904', '0,830', '0,929', '0,876', '8', '3'],
      ['SVM RBF', '0,947', '0,909', '0,952', '0,930', '4', '2']
    ]),
    trap(["Le RBF est le meilleur sur Test, mais le protocole avait retenu le **polynomial** (meilleur sur Validation). On **ne change pas** d'avis après avoir vu le Test : on le signale seulement.", "RBF howa l-7sen f Test, walakin protocole khtar **poly** (l-7sen f Validation). **Ma kanbeddlouch** ra2y mor ma chefna Test : kan9olouha w safi.", 'RBF is best on Test, but the protocol selected the **polynomial** one (best on Validation). **Do not** switch after seeing Test: just report it.']),
    tip(["Quand un FN coûte plus cher qu'un FP, calcule un **coût** : `10 × FN + FP`. Ici : KNN 45, arbre 66, linéaire 34, poly 38, RBF 24.", "Mlli FN ghali 3la FP, 7seb **coût** : `10 × FN + FP`. Hna : KNN 45, arbre 66, linéaire 34, poly 38, RBF 24.", 'When a FN costs more than a FP, compute a **cost**: `10 × FN + FP`. Here: KNN 45, tree 66, linear 34, poly 38, RBF 24.']),

    h(['7. Prédire une nouvelle observation', '7. Prédi observation jdida', '7. Predict a new observation']),
    code(`nouveau = pd.DataFrame({"rayon": [14.2], "texture": [20.0], "surface": [620.0],
                        "lissage": [0.10], "concavite": [0.08]})   # mêmes colonnes, même ordre
nouveau_s = scaler.transform(nouveau)      # le scaler de Train, jamais un nouveau fit
print(svm_poly.predict(nouveau_s))         # [1]
# pour l'arbre : arbre_final.predict(nouveau)  → données brutes`, 'python'),

    h(['8. TP IoT et TP Vin : comment s\'y prendre', '8. TP IoT w TP Vin : kifach dir', '8. IoT and Wine labs: how to approach them']),
    p(["Les deux TP suivent **exactement** ce chapitre, avec d'autres données : [donnees_salle.csv](/docs/donnees_salle.csv) (IoT) et [donnees_qualite.csv](/docs/donnees_qualite.csv) (Vin). Les énoncés sont dans « Supports du cours ».", "Jouj TP kaymchiw **b dabt** b7al had l-fasl, b data khra : [donnees_salle.csv](/docs/donnees_salle.csv) (IoT) w [donnees_qualite.csv](/docs/donnees_qualite.csv) (Vin). Les énoncés f « Supports du cours ».", 'Both labs follow this chapter **exactly**, on other data: [donnees_salle.csv](/docs/donnees_salle.csv) (IoT) and [donnees_qualite.csv](/docs/donnees_qualite.csv) (Vin). The statements are in "Course files".']),
    steps(null, [
      { t: ['Partie A', 'Partie A', 'Part A'], b: ["Remplacer les noms de colonnes et la cible ; vérifier que tu obtiens `(360, 5) (120, 5) (120, 5)`.", "Beddel smiyat colonnes w cible ; khassek tl9a `(360, 5) (120, 5) (120, 5)`.", 'Change the column names and target; check you get `(360, 5) (120, 5) (120, 5)`.'] },
      { t: ['Parties B, C, D', 'Parties B, C, D', 'Parts B, C, D'], b: ["Toujours la même boucle : `fit` sur Train, score sur Validation, `append`, `max`, `index`.", "Dima nefs boucle : `fit` Train, score Validation, `append`, `max`, `index`.", 'Always the same loop: `fit` on Train, score on Validation, `append`, `max`, `index`.'] },
      { t: ['Interprétations', 'Interprétations', 'Interpretations'], b: ["Une phrase = un **chiffre** + ce qu'il **veut dire** pour le problème (une salle occupée non détectée, un mauvais vin accepté).", "Jomla = **ra9m** + **ma3nah** f l-mochkil (salle occupée li ma tl9atch, vin khayb dazz).", 'One sentence = a **number** + what it **means** for the problem (an occupied room missed, a poor wine accepted).'] }
    ]),
    exam(["Pour chaque modèle, sache répondre : quels hyperparamètres ? données brutes ou standardisées ? quel signe de surapprentissage ? combien de FN, et que coûtent-ils ?", "L kol modèle, 3ref tjaweb : chmen hyperparamètres ? data brute wla standardisée ? fin kayban surapprentissage ? ch7al FN, w ch7al kaykellfo ?", 'For each model, be ready to say: which hyperparameters? raw or standardised data? what sign of overfitting? how many FN, and what do they cost?']),
    quiz('mp-01', 'mp-02', 'mp-03', 'mp-04', 'mp-05', 'mp-06', 'mp-07', 'mp-08')
  ],
  keyPoints: ([
    ["Train apprend, Validation choisit, Test juge une seule fois.", "Train kayt3ellem, Validation katkhtar, Test kay7kem merra.", 'Train learns, Validation chooses, Test judges once.'],
    ["fit_transform sur Train ; transform ailleurs. L'arbre garde les données brutes.", "fit_transform f Train ; transform f lakhrin. Arbre b data brute.", 'fit_transform on Train; transform elsewhere. The tree keeps raw data.'],
    ["max() puis index() : en cas d'égalité, le premier candidat.", "max() w index() : ila t3adlo, lowel.", 'max() then index(): on ties, the first candidate.'],
    ["Train parfait + Validation faible = surapprentissage (K = 1, arbre profond, grand gamma).", "Train kamel + Validation d3ifa = surapprentissage.", 'Perfect Train + weak Validation = overfitting (K = 1, deep tree, large gamma).']
  ] as T3[]).map(L)
};

export const pyExercises: Exercise[] = [
  ex('mp-x1', 3, ["TP IoT — Occupation d'une salle : valeurs de contrôle", "TP IoT — Salle occupée : valeurs de contrôle", 'IoT lab — Room occupancy: check values'],
    ["Fais le TP IoT avec `donnees_salle.csv` (600 relevés ; température, CO₂, humidité, ratio d'humidité, heure ; cible `occupee`), puis compare tes résultats et rédige l'interprétation.", "Dir TP IoT b `donnees_salle.csv` (600 relevés ; cible `occupee`), 9aren résultats dyalek w kteb l'interprétation.", 'Do the IoT lab with `donnees_salle.csv` (600 readings; temperature, CO₂, humidity, humidity ratio, hour; target `occupee`), then compare your results and write the interpretation.'],
    [["79 % / 21 % : l'accuracy seule est trompeuse.", "79 % / 21 % : accuracy bo7dha katghelt.", '79% / 21%: accuracy alone is misleading.'], ["L'arbre s'évalue sur X_test, les autres sur X_test_s.", "Arbre 3la X_test, lakhrin 3la X_test_s.", 'Evaluate the tree on X_test, the others on X_test_s.']],
    [
      { t: ['A · Données', 'A · Data', 'A · Data'], b: ["473 libres, 127 occupées (0,788 / 0,212), aucune valeur manquante, (360, 5) (120, 5) (120, 5).", "473 libres, 127 occupées (0,788 / 0,212), walou manquant, (360, 5) (120, 5) (120, 5).", '473 free, 127 occupied (0.788 / 0.212), nothing missing, (360, 5) (120, 5) (120, 5).'] },
      { t: ['B · KNN', 'B · KNN', 'B · KNN'], b: ["K = 1, rappel de validation 1,000. Test : accuracy 0,967, rappel 0,880, matrice [[94, 1], [3, 22]].", "K = 1, rappel validation 1,000. Test : accuracy 0,967, rappel 0,880, [[94, 1], [3, 22]].", 'K = 1, validation recall 1.000. Test: accuracy 0.967, recall 0.880, matrix [[94, 1], [3, 22]].'] },
      { t: ['C · Arbre', 'C · Arbre', 'C · Tree'], b: ["Avant : profondeur 6, 11 feuilles. Après : (3, 1), 7 feuilles. Validation 1,000 dans les deux cas : l'arbre simple fait **aussi bien**.", "9bel : profondeur 6, 11 feuilles. Mor : (3, 1), 7 feuilles. Validation 1,000 bjouj : arbre sahel **b7al b7al**.", 'Before: depth 6, 11 leaves. After: (3, 1), 7 leaves. Validation 1.000 both times: the simple tree does **just as well**.'] },
      { t: ['D · SVM', 'D · SVM', 'D · SVM'], b: ["Linéaire C = 1 (0,920) ; poly C = 0,1, d = 3, c = 1 (1,000) ; RBF C = 1, γ = 1 (1,000). Égalité : `max` garde le premier du dictionnaire, le polynomial.", "Linéaire C = 1 (0,920) ; poly C = 0,1, d = 3, c = 1 (1,000) ; RBF C = 1, γ = 1 (1,000). T3adlo : `max` kaykhelli lowel, poly.", 'Linear C = 1 (0.920); poly C = 0.1, d = 3, c = 1 (1.000); RBF C = 1, γ = 1 (1.000). Tie: `max` keeps the first in the dictionary, the polynomial.'] },
      { t: ['E · Coût 10 × FN + FP', 'E · Coût 10 × FN + FP', 'E · Cost 10 × FN + FP'], b: ["KNN 31, **arbre 1**, linéaire 53, poly 31, RBF 32. L'arbre ne rate **aucune** salle occupée. Nouvelle observation : l'arbre répond 1, les quatre autres 0.", "KNN 31, **arbre 1**, linéaire 53, poly 31, RBF 32. Arbre ma kayfewwet **7ta** salle occupée. Observation jdida : arbre 1, lakhrin 0.", 'KNN 31, **tree 1**, linear 53, poly 31, RBF 32. The tree misses **no** occupied room. New observation: the tree says 1, the other four say 0.'] }
    ],
    ["L'arbre est le moins coûteux ici : 0 FN. Une salle occupée se reconnaît par des seuils simples, ce qu'un arbre fait très bien.", "Arbre howa l-rkhiss hna : 0 FN. Salle occupée katban b seuils sahlin, w hadchi li kaydir arbre.", 'The tree is cheapest here: 0 FN. An occupied room shows through simple thresholds, which trees handle well.'],
    [["Conclure « rappel de validation 1,000 donc modèle parfait » : il n'y a que 25 salles occupées en validation.", "Tgoul « 1,000 donc parfait » : kaynin ghir 25 salles occupées f validation.", 'Concluding "validation recall 1.000, so perfect": there are only 25 occupied rooms in validation.'], ["Refaire un fit du scaler sur la nouvelle observation.", "fit jdid dyal scaler.", 'Refitting the scaler on the new observation.']]),
  ex('mp-x2', 3, ["TP Vin — Qualité d'un vin : valeurs de contrôle", "TP Vin — Qualité dyal vin : valeurs de contrôle", 'Wine lab — Wine quality: check values'],
    ["Fais le TP Vin avec `donnees_qualite.csv` (600 vins ; alcool, acidité volatile, sulfates, SO₂ total, densité ; cible `insuffisant`), puis explique pourquoi les scores sont plus bas que dans le TP IoT.", "Dir TP Vin b `donnees_qualite.csv` (600 vins ; cible `insuffisant`), w chre7 3lach scores 9ell mn TP IoT.", 'Do the wine lab with `donnees_qualite.csv` (600 wines; alcohol, volatile acidity, sulphates, total SO₂, density; target `insuffisant`), then explain why scores are lower than in the IoT lab.'],
    [["Regarde le nuage alcool / acidité : les classes sont-elles séparées ?", "Chouf nuage alcool / acidité : wach classes mferr9in ?", 'Look at the alcohol / acidity plot: are the classes separated?']],
    [
      { t: ['A · Données', 'A · Data', 'A · Data'], b: ["317 satisfaisants, 283 insuffisants (0,528 / 0,472) : classes presque équilibrées.", "317 / 283 (0,528 / 0,472) : ta9riban équilibrées.", '317 satisfactory, 283 insufficient (0.528 / 0.472): nearly balanced.'] },
      { t: ['B · KNN', 'B · KNN', 'B · KNN'], b: ["K = 1 : Train 1,000 mais Validation **0,643** : surapprentissage net. Test : [[44, 19], [19, 38]].", "K = 1 : Train 1,000 walakin Validation **0,643** : surapprentissage bayn. Test : [[44, 19], [19, 38]].", 'K = 1: Train 1.000 but Validation **0.643**: clear overfitting. Test: [[44, 19], [19, 38]].'] },
      { t: ['C · Arbre', 'C · Arbre', 'C · Tree'], b: ["Avant : profondeur 16, 69 feuilles, 1,000 / 0,732. Après : (2, 1), 4 feuilles, 0,876 / **0,768**. L'élagage aide vraiment.", "9bel : profondeur 16, 69 feuilles, 1,000 / 0,732. Mor : (2, 1), 4 feuilles, 0,876 / **0,768**. Élagage nfe3.", 'Before: depth 16, 69 leaves, 1.000 / 0.732. After: (2, 1), 4 leaves, 0.876 / **0.768**. Pruning really helps.'] },
      { t: ['D · SVM', 'D · SVM', 'D · SVM'], b: ["Linéaire C = 0,01 (0,732) ; poly C = 0,1, d = 4, c = 2 (0,750) ; RBF C = 100, γ = 0,1 (0,750). Beaucoup de vecteurs de support (266, 189, 208 sur 360) : les classes se mélangent.", "Linéaire C = 0,01 (0,732) ; poly C = 0,1, d = 4, c = 2 (0,750) ; RBF C = 100, γ = 0,1 (0,750). Vecteurs de support bzaf (266, 189, 208 / 360) : classes mkhelltin.", 'Linear C = 0.01 (0.732); poly C = 0.1, d = 4, c = 2 (0.750); RBF C = 100, γ = 0.1 (0.750). Many support vectors (266, 189, 208 of 360): the classes overlap.'] },
      { t: ['E · Coût 10 × FN + FP', 'E · Coût 10 × FN + FP', 'E · Cost 10 × FN + FP'], b: ["KNN 209, **arbre 123**, linéaire 152, poly 162, RBF 158. L'arbre a la plus faible accuracy (0,650) mais rate le moins de mauvais vins (9 FN).", "KNN 209, **arbre 123**, linéaire 152, poly 162, RBF 158. Arbre 3ando a9ell accuracy (0,650) walakin kayfewwet a9ell vins khaybin (9 FN).", 'KNN 209, **tree 123**, linear 152, poly 162, RBF 158. The tree has the lowest accuracy (0.650) but misses the fewest poor wines (9 FN).'] }
    ],
    ["Les classes se chevauchent (la note d'un vin est un avis humain et 5 mesures ne suffisent pas) : aucun modèle ne dépasse 0,73 d'accuracy. Le meilleur choix dépend du coût des FN.", "Classes mkhelltin (note dyal vin ra2y dyal nass, w 5 mesures ma kafyach) : 7ta modèle ma fat 0,73. L-ikhtiyar 3la 7sab coût dyal FN.", 'The classes overlap (a wine score is a human opinion and 5 measurements are not enough): no model beats 0.73 accuracy. The best choice depends on the FN cost.'],
    [["Choisir l'arbre « parce qu'il est premier au coût sur Test » : le coût décrit, la validation choisit.", "Tkhtar b Test : la, validation li katkhtar.", 'Choosing from the Test cost: cost describes, validation chooses.'], ["Croire qu'un score bas vient forcément d'une erreur de code.", "Score na9es machi dima ghalta f code.", 'Assuming a low score must be a code bug.']])
];
export const pyReference: RefEntry[] = [
  ref('r-mp-1', 'train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)', ['Découpage stratifié', 'Découpage stratifié', 'Stratified split']),
  ref('r-mp-2', 'scaler.fit_transform(X_train) · scaler.transform(X_val)', ['Standardiser sans fuite', 'Standardiser bla fuite', 'Leak-free scaling']),
  ref('r-mp-3', 'K[scores_val.index(max(scores_val))]', ['Meilleur hyperparamètre', 'A7sen hyperparamètre', 'Best hyperparameter']),
  ref('r-mp-4', 'vn, fp, fn, vp = confusion_matrix(y_test, pred).ravel()', ['Lire la matrice de confusion', '9ra matrice', 'Unpack the confusion matrix'])
];
