import { setCtx, L, h, p, key, plain, tip, trap, exam, table, demo, quiz, single, num, order, ex, ref } from '../lib';
import type { Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';

/** Chap 3 — k-means. Announced by the course, slides not shared yet; every output comes from running the code (scikit-learn, random_state=42). */
type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
setCtx('ml', 'm-kmeans');
export const kmQuestions: Question[] = [
  single('km-01', 1, ["Qu'est-ce qui distingue le non supervisé ?", "Chno kaymeyyez non supervisé ?", 'What makes learning unsupervised?'], [["il n'y a pas de réponse `y` dans les données", "ma kaynch `y` f data", 'there is no answer `y` in the data'], ["il y a moins de lignes", "a9ell ster", 'there are fewer rows'], ["il n'y a pas de variables", "ma kaynch variables", 'there are no variables']], 0, ["L'algorithme cherche des **groupes** tout seul, à toi de leur donner un nom.", "Algorithme kay9elleb **groupes** bo7do, nta katsemmihom.", 'The algorithm finds **groups**; you name them.'], [NO, NO], ['kmeans']),
  order('km-02', 1, ["L'algorithme k-means :", "Algorithme k-means :", 'The k-means algorithm:'], [["Choisir K centres de départ", "Khtar K centres", 'Choose K starting centres'], ["Affecter chaque point au centre le plus proche", "Kol point l a9reb centre", 'Assign each point to the nearest centre'], ["Recalculer chaque centre = moyenne de son groupe", "Centre = moyenne dyal groupe", 'Move each centre to its group mean'], ["Répéter jusqu'à ce que rien ne bouge", "3awed 7ta ma yt7errek walou", 'Repeat until nothing moves']], ["Affecter, recalculer, affecter, recalculer…", "Affecter, 7seb, 3awed…", 'Assign, update, assign, update…'], ['kmeans']),
  num('km-03', 2, ["Groupe {2, 4, 9} en une dimension. Quel est son nouveau centre ?", "Groupe {2, 4, 9}. Centre jdid ?", 'Group {2, 4, 9} in one dimension. What is its new centre?'], 5, 0.01, ["(2 + 4 + 9) / 3 = **5**. Ce n'est pas forcément un point des données.", "15 / 3 = **5**.", '15 / 3 = **5**; not necessarily a data point.'], { '4': ["C'est la médiane.", "Médiane.", 'That is the median.'] }, ['kmeans']),
  single('km-04', 2, ["Pourquoi ne pas choisir le K qui donne la plus petite inertie ?", "3lach ma nkhtarouch K li 3ndo a9ell inertie ?", 'Why not pick the K with the smallest inertia?'], [["elle baisse toujours quand K augmente", "dima katn9es mlli K kaytla3", 'it always decreases as K grows'], ["elle est aléatoire", "aléatoire", 'it is random'], ["elle augmente avec K", "kattla3 m3a K", 'it grows with K']], 0, ["Avec K = nombre de points, elle vaut 0. On cherche le **coude**, et on regarde la silhouette.", "K = nombre de points → 0. N9elbo 3la **coude**.", 'With K = number of points it is 0. Look for the **elbow** and the silhouette.'], [NO, NO], ['kmeans']),
  single('km-05', 2, ["Revenu en DH (0 à 50 000) et âge (18 à 80), sans standardiser. Que fait k-means ?", "Revenu (0-50 000) w âge (18-80), bla standardisation ?", 'Income (0–50,000) and age (18–80), not standardised. What does k-means do?'], [["il ne regarde presque que le revenu", "kaychouf ghir revenu", 'it looks almost only at income'], ["il ne regarde que l'âge", "ghir âge", 'only at age'], ["il refuse", "kayrfed", 'it refuses']], 0, ["La distance est dominée par la plus grande échelle : **standardise d'abord**.", "Distance kat7kem fiha échelle kbira : **standardisi**.", 'The largest scale dominates the distance: **standardise first**.'], [NO, NO], ['standardisation'])
];
export const kmChapter: Chapter = {
  id: 'm-kmeans', module: 'ml', order: 11, title: L(['Chap 3 — Non supervisé : k-means', 'Fasl 3 — Non supervisé : k-means', 'Ch. 3 — Unsupervised: k-means']),
  summary: L(["Former des groupes sans réponse connue : l'algorithme à la main, choisir K, interpréter les groupes.", "Dir groupes bla réponse : algorithme b yeddik, khtar K, fhem groupes.", 'Form groups without known answers: the algorithm by hand, choosing K, interpreting groups.']), estimatedMinutes: 40,
  sections: [
    key(["k-means range les points en **K groupes** : chaque point va au centre le plus proche, puis chaque centre se place au milieu de son groupe. On répète.", "k-means kay9sem points l **K groupes** : kol point l a9reb centre, w centre kaymchi l west. W n3awdo.", 'k-means splits points into **K groups**: each point joins its nearest centre, then each centre moves to its group mean. Repeat.']),
    p(["Chapitre rédigé pour le groupe en attendant les diapos du prof.", "Fasl mktoub l groupe 7ta yjiw les diapos.", "Written for the group until the professor's slides are shared."]),
    plain(["Trois vendeurs de glaces sur une plage. Chaque client va au plus proche. Le soir, chaque vendeur se déplace au milieu de ses clients. Au bout de quelques jours, plus personne ne bouge.", "3 bya3in dyal glace f la plage. Kol client l a9reb wa7ed. F l3chiya, kol bya3 kaymchi l west dyal clients dyalo. Mor chi yam, 7ta wa7ed ma kayt7errek.", 'Three ice-cream sellers on a beach. Customers go to the nearest; each evening sellers move to the middle of their customers. After a few days nobody moves.']),
    h(["1. L'algorithme à la main", "1. Algorithme b yeddik", '1. The algorithm by hand']),
    demo(['Six points, deux groupes', '6 points, 2 groupes', 'Six points, two groups'], `import numpy as np

X = np.array([[1, 1], [2, 1], [1, 2], [8, 8], [9, 8], [8, 9]], dtype=float)
C = X[[0, 1]]                       # deux centres de départ
for tour in range(1, 10):
    d = np.linalg.norm(X[:, None] - C, axis=2)     # distances point - centre
    groupe = d.argmin(axis=1)                      # centre le plus proche
    C2 = np.array([X[groupe == k].mean(axis=0) for k in range(2)])
    print(tour, groupe, C2.round(2).tolist())
    if np.allclose(C, C2): break
    C = C2`, `1 [0 1 0 1 1 1] [[1.0, 1.5], [6.75, 6.5]]
2 [0 0 0 1 1 1] [[1.33, 1.33], [8.33, 8.33]]
3 [0 0 0 1 1 1] [[1.33, 1.33], [8.33, 8.33]]`, { note: ["Départ maladroit (deux centres voisins), corrigé dès le 2e tour. Au 3e, rien ne bouge : fini.", "Lbda khayba, tsel7at f tour 2. F tour 3 walou ma t7errek.", 'A poor start (two neighbouring centres), fixed at round 2. Round 3 changes nothing: done.'] }),
    p(["On minimise l'**inertie** : la somme des distances au carré entre chaque point et son centre.", "Kan9ello **inertie** : majmou3 distances² bin kol point w centre dyalo.", 'We minimise **inertia**: the sum of squared distances from each point to its centre.']),
    { type: 'formula', tex: 'J = \\sum_{k=1}^{K} \\sum_{x \\in G_k} \\lVert x - \\mu_k \\rVert^2' },
    h(["2. Choisir K", "2. Khtar K", '2. Choosing K']),
    demo(['Les iris, sans regarder les espèces', 'Iris, bla ma nchoufo espèces', 'Iris, ignoring the species'], `from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

iris = load_iris()
Z = StandardScaler().fit_transform(iris.data)
for k in range(2, 7):
    km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(Z)
    print(k, round(km.inertia_, 1), round(silhouette_score(Z, km.labels_), 3))`, `2 222.4 0.582
3 139.8 0.46
4 114.1 0.387
5 90.9 0.346
6 81.5 0.317`),
    table([['Outil', 'Outil', 'Tool'], ['Lecture', 'Kifach t9rah', 'Reading'], ['Ici', 'Hna', 'Here']], [[['Coude (inertie)', 'Coude (inertie)', 'Elbow (inertia)'], ['là où la baisse ralentit nettement', 'fin l-hboT kaybTa2', 'where the drop slows clearly'], 'K = 3'], [['Silhouette (−1 à 1)', 'Silhouette (−1 → 1)', 'Silhouette (−1 to 1)'], ['la plus haute = groupes les mieux séparés', 'l-3alya = groupes mfer9in', 'highest = best separated'], 'K = 2'], [['Métier', 'Métier', 'Domain'], ['combien de groupes sont utiles ?', 'ch7al groupes ynf3ouna ?', 'how many groups are useful?'], ['3 espèces', '3 espèces', '3 species']]]),
    tip(["Les deux outils ne sont pas d'accord : c'est normal. Deux espèces d'iris se ressemblent beaucoup. **Justifie** ton choix, il n'y a pas de K « vrai ».", "Outils ma mttaf9inch : 3adi. **Berrer** l-ikhtiyar dyalek.", 'The tools disagree, which is normal: two species look alike. **Justify** your choice.']),
    h(["3. Interpréter", "3. Fhem groupes", '3. Interpret']),
    demo(['Les groupes et les vraies espèces', 'Groupes w espèces', 'Groups versus true species'], `import pandas as pd

km = KMeans(n_clusters=3, n_init=10, random_state=42).fit(Z)
print(pd.crosstab(iris.target_names[iris.target], km.labels_,
                  rownames=["espece"], colnames=["groupe"]))`, `groupe       0   1   2
espece                
setosa       0  50   0
versicolor  39   0  11
virginica   14   0  36`, { note: ["Setosa est parfaitement isolée. Les deux autres se mélangent. Le numéro du groupe n'a **aucun sens** en lui-même.", "Setosa bo7dha. Lakhrin mkhelltin. Ra9m dyal groupe **ma 3ndo 7ta ma3na**.", 'Setosa is perfectly isolated; the others mix. Group numbers carry **no meaning**.'] }),
    table([['Limite', 'Limite', 'Limit'], ['Réponse', '7ell', 'Answer']], [[['dépend du départ', 'm3elleq b lbda', 'depends on the start'], ['`n_init=10` : 10 essais, on garde le meilleur', '`n_init=10`', '`n_init=10`: 10 tries, keep the best']], [['groupes ronds seulement', 'ghir groupes mdewwrin', 'round groups only'], ['DBSCAN pour les formes allongées', 'DBSCAN', 'DBSCAN for elongated shapes']], [['sensible aux valeurs extrêmes', 'valeurs extrêmes', 'sensitive to outliers'], ['nettoyer avant', 'nettoyer 9bel', 'clean first']], [['échelles', 'échelles', 'scales'], ['StandardScaler', 'StandardScaler', 'StandardScaler']]]),
    trap(["K en k-means = nombre de **groupes** (non supervisé). K en KNN = nombre de **voisins** (supervisé). Rien à voir.", "K f k-means = **groupes**. K f KNN = **voisins**. Walou 3ala9a.", 'K in k-means = number of **groups**. K in KNN = number of **neighbours**. Unrelated.']),
    exam(["À la main : tableau des distances, affectation, nouveaux centres, puis « les affectations ne changent plus, donc arrêt ».", "B yeddik : tableau distances, affectation, centres jdad, « ma tbeddel walou, donc arrêt ».", 'By hand: distance table, assignment, new centres, then "assignments no longer change, so stop".']),
    quiz('km-01', 'km-02', 'km-03', 'km-04', 'km-05')
  ],
  keyPoints: ([["Affecter au plus proche, recalculer la moyenne, répéter.", "Affecter, moyenne, 3awed.", 'Assign to nearest, recompute the mean, repeat.'], ["K : coude + silhouette + bon sens.", "K : coude + silhouette + l-3e9l.", 'K: elbow + silhouette + common sense.'], ["Toujours standardiser.", "Dima standardisi.", 'Always standardise.']] as T3[]).map(L)
};
export const kmExercises: Exercise[] = [ex('km-x1', 2, ["Un tour de k-means à la main", "Tour dyal k-means b yeddik", 'k-means by hand'], ["Points sur une droite : 1, 2, 6, 7, 11. K = 2, centres de départ 1 et 2. Déroule jusqu'à l'arrêt.", "Points : 1, 2, 6, 7, 11. K = 2, centres 1 w 2. Kemmel 7ta l'arrêt.", 'Points on a line: 1, 2, 6, 7, 11. K = 2, starting centres 1 and 2. Run to the end.'], [["Un point va au centre le plus proche.", "Point l a9reb centre.", 'A point joins the nearest centre.']], [
  { t: ['Tour 1', 'Tour 1', 'Round 1'], b: ["{1} et {2, 6, 7, 11} → centres 1 et 6,5.", "{1} w {2, 6, 7, 11} → 1 w 6,5.", '{1} and {2, 6, 7, 11} → centres 1 and 6.5.'] },
  { t: ['Tour 2', 'Tour 2', 'Round 2'], b: ["Frontière 3,75 : {1, 2} et {6, 7, 11} → centres 1,5 et 8.", "{1, 2} w {6, 7, 11} → 1,5 w 8.", 'Boundary 3.75: {1, 2} and {6, 7, 11} → centres 1.5 and 8.'] },
  { t: ['Tour 3', 'Tour 3', 'Round 3'], b: ["Frontière 4,75 : mêmes groupes. Arrêt.", "Nefs groupes. Arrêt.", 'Boundary 4.75: same groups. Stop.'] }
], ["{1, 2} centre 1,5 et {6, 7, 11} centre 8. Inertie = 0,5 + 14 = 14,5.", "{1, 2} → 1,5 ; {6, 7, 11} → 8. Inertie 14,5.", '{1, 2} centre 1.5 and {6, 7, 11} centre 8. Inertia = 0.5 + 14 = 14.5.'], [["Oublier le tour de vérification.", "Tnsa tour dyal vérification.", 'Skipping the final check round.']])];
export const kmReference: RefEntry[] = [ref('r-km-1', 'KMeans(n_clusters=3, n_init=10, random_state=42).fit(Z)', ['k-means', 'k-means', 'k-means']), ref('r-km-2', 'silhouette_score(Z, km.labels_)', ['Qualité des groupes', 'Qualité', 'Cluster quality'])];
