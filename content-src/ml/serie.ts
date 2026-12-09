import { setCtx, L, h, def, tip, trap, exam, key, table, code, steps, quiz, single, multi, num, order, ex, rb, fc, ref, plain } from '../lib';
import type { Chapter, Question, Exercise, Flashcard, RefEntry, Section } from '../../src/lib/schema';

/**
 * Machine Learning — complément « à fond » du Chapitre 1 (Pr. Idrissi Zouggari) :
 *  - sections supplémentaires pour chaque chapitre existant (titres, données, supervisé / non supervisé, gradient,
 *    R², notations, polynomial, BIC, Python étapes 1 à 8, standardisation),
 *  - TOUS les exercices des diapos (1.1, 1.2, 2.1, 3.1, 3.2, 4.1, 4.2, 5.1, 6.1, 6.2, 7.1, 7.2, exercice flash
 *    de la section 8 ; 2.2 est déjà mx-1) corrigés pas à pas, avec barème,
 *  - un chapitre « Série corrigée et synthèse » (fiche formules, processus du ML, examen blanc).
 * Tous les résultats numériques ont été recalculés (python).
 */

type T3 = [string, string, string];
const NO: T3 = ["Non.", "La.", "No."];

// =====================================================================================
// m-intro — compléments
// =====================================================================================
setCtx("ml", "m-intro");
const qIntro: Question[] = [
  single("mq-50", 1, ["Programmation classique pour distinguer pomme / citron : « si rouge et rond → pomme ». Quel est le problème ?", "Programmation classique : « ila 7mer w mdowwer → pomme ». Fin l-mochkil ?", "Classic rule « red and round → apple »: what is the problem?"],
    [["Une pomme jaune ou un citron un peu rond font échouer la règle : on ajoute des cas sans fin", "Pomme sfra wla citron mdowwer kaykhssrou la règle : kanzido cas bla nihaya", "A yellow apple or a round lemon breaks the rule: endless special cases"], ["Le programme est trop rapide", "Sri3 bzaf", "Too fast"], ["Il faut un réseau de neurones", "Khass réseau de neurones", "A neural network is required"]], 0,
    ["C'est l'exemple du cours : le programme à règles devient **fragile** et grossit sans arrêt. En ML on montre **1 000 fruits déjà identifiés** (couleur, forme, poids) et la machine trouve elle-même ce qui les distingue. Nouvelle variété ? On montre de nouveaux exemples, **sans réécrire une ligne de code**.", "Les règles katwelli fragile. F ML kanwerriw 1000 fakiha m3arfin w hiya katl9a la règle bou7dha.", "Rules get fragile; ML learns from 1,000 labelled fruits."],
    [NO, ["Le ML classique (ce module) n'utilise pas de réseau profond.", "ML classique bla réseau.", "Classic ML needs no deep network."]], ["definition"]),
  single("mq-51", 1, ["Le Deep Learning est…", "Deep Learning howa…", "Deep Learning is…"],
    [["la partie du ML qui utilise des réseaux de neurones profonds (images, son, texte)", "jouz2 mn ML b réseaux de neurones profonds", "the part of ML using deep neural networks"], ["un synonyme d'IA", "nefs l-ma3na dyal IA", "a synonym of AI"], ["l'inverse du ML", "l3eks dyal ML", "the opposite of ML"]], 0,
    ["Trois cercles emboîtés : **IA** ⊃ **Machine Learning** ⊃ **Deep Learning**. Ce module travaille dans le cercle du milieu : le ML « classique » sur des **données en tableau**.", "IA ⊃ ML ⊃ DL. Had l-module : ML classique 3la tableau.", "AI ⊃ ML ⊃ DL; this module: classic ML on tables."],
    [["L'IA inclut aussi des systèmes à règles écrites à la main.", "IA fiha 7ta les règles.", "AI also includes hand-written rules."], NO], ["definition"]),
  multi("mq-52", 1, ["Lesquelles sont des données **non structurées** ?", "Chkoun homa données **non structurées** ?", "Which are **unstructured** data?"],
    [["Des photos de radiographies", "Tswer radio", "X-ray photos"], ["Des enregistrements audio d'appels", "Tasjilat audio", "Call recordings"], ["Des avis clients en texte libre", "Commentaires b texte", "Free-text reviews"], ["Un fichier CSV employés (âge, salaire)", "CSV employés", "An employee CSV"]], [0, 1, 2],
    ["**Structurées** = lignes et colonnes (tableur, base de données, CSV). **Non structurées** = textes, images, sons, vidéos. Dans ce module : données **structurées**.", "Structurées = tableau ; non structurées = texte, image, son, vidéo.", "Structured = rows/columns; unstructured = text, image, sound, video."],
    [["Un CSV est rangé en lignes et colonnes : structuré.", "CSV = structuré.", "A CSV is structured."]], ["donnees"]),
  single("mq-53", 1, ["Des tumeurs mesurées au microscope **sans diagnostic** sont des données…", "Tumeurs m9yassin **bla diagnostic** homa données…", "Tumours measured **without diagnosis** are…"],
    [["non étiquetées", "non étiquetées", "unlabelled"], ["étiquetées", "étiquetées", "labelled"], ["non structurées", "non structurées", "unstructured"]], 0,
    ["**Étiquetée** = chaque exemple a sa réponse y (ce fruit est une pomme, cet ingénieur gagne 277 000 DHS). **Non étiquetée** = on a seulement les X. C'est cette question (« connaît-on y ? ») qui décide du **type d'apprentissage**.", "Étiquetée = 3ndha y. Bla y = non étiquetée.", "Labelled = has y."],
    [NO, ["Les mesures sont dans un tableau : elles sont structurées.", "F tableau = structurées.", "In a table = structured."]], ["donnees"]),
  single("mq-54", 2, ["En apprentissage **non supervisé**, après avoir regroupé les fruits, la machine sait-elle qu'un groupe contient des pommes ?", "F non supervisé, l-machine kat3ref belli groupe fih pommes ?", "Unsupervised: does the machine know a group is apples?"],
    [["Non : elle sait seulement que les fruits d'un groupe se ressemblent ; c'est nous qui donnons un sens aux groupes", "La : kat3ref ghir belli kayt chabho ; 7na li kan3tiw smiya", "No: only that they look alike; we name the groups"], ["Oui, elle nomme chaque groupe", "Ah, katsemmi", "Yes, it names them"], ["Oui, si k = 2", "Ah ila k = 2", "Yes if k = 2"]], 0,
    ["Pas de y → **pas d'erreur à corriger**, seulement des ressemblances à trouver. Comme trier une pile de photos par ressemblance sans savoir qui est dessus. Tâche principale : le **clustering** (ex. regrouper des clients en profils).", "Bla y, bla erreur : ghir tchabouh.", "No y, no error: only similarity."],
    [NO, ["k-means ne connaît jamais le nom des groupes.", "k-means ma kay3refch smiyat.", "k-means never knows names."]], ["types"]),
  num("mq-55", 1, ["Cours : ŷ ≈ 8 784 × X + 134 338 (292 ingénieurs). Salaire prédit (DHS, arrondi au millier) pour **5 ans** ?", "ŷ ≈ 8784X + 134338. X = 5 ? (arrondi l alf)", "ŷ ≈ 8784X + 134338. X = 5? (nearest thousand)"],
    178000, 1000, ["8 784 × 5 = 43 920 ; 43 920 + 134 338 = 178 258 ≈ **178 000 DHS**. a = 8 784 : chaque année ajoute ≈ 8 784 DHS ; b = 134 338 : salaire d'un débutant (0 an).", "43 920 + 134 338 ≈ 178 000.", "43,920 + 134,338 ≈ 178,000."],
    { "43920": ["Il manque b = 134 338.", "Nsiti b.", "You forgot b."] }, ["regression"]),
  single("mq-56", 2, ["569 tumeurs du sein, X₁ = taille des noyaux, X₂ = texture, y = bénigne / maligne. Le modèle obtient **89 %** de bonnes réponses. Pourquoi pas 100 % ?", "569 tumeurs, 89 %. 3lach machi 100 % ?", "569 tumours, 89 %. Why not 100 %?"],
    [["Aucune droite ne sépare parfaitement les points : certaines tumeurs bénignes et malignes se ressemblent", "7ta droite ma katfre9 kolchi : kayn li kaytchabho", "No line separates all points: some look alike"], ["Le modèle n'a pas été entraîné", "Ma t-entraînach", "Not trained"], ["Il fallait 1 000 tumeurs", "Khass 1000", "Needed 1,000"]], 0,
    ["**Classification** : la machine place une **frontière** et la déplace jusqu'à faire le moins d'erreurs possible. 357 bénignes, 212 malignes. Les nuages se chevauchent → un peu d'erreur est inévitable.", "Frontière ; les nuages kaydakhlo f ba3d.", "A boundary; clouds overlap."],
    [NO, ["Ce n'est pas qu'une question de quantité : les classes se chevauchent.", "Machi ghir l-3adad.", "Not just quantity."]], ["types"]),
  single("mq-57", 2, ["On cache le diagnostic des 569 tumeurs ; **k-means** forme 2 groupes qui coïncident à **86 %** avec le vrai diagnostic. Ce résultat illustre…", "Kan khabbiw diagnostic, k-means 2 groupes = 86 %. Hada…", "Hidden diagnosis, k-means → 86 % match. This shows…"],
    [["que le non supervisé peut retrouver une structure réelle sans voir une seule étiquette", "non supervisé kayl9a structure bla étiquette", "unsupervised finds real structure without labels"], ["que k-means est supervisé", "k-means supervisé", "k-means is supervised"], ["que la classification est inutile", "classification ma kat-nfa3ch", "classification is useless"]], 0,
    ["k-means (chapitre 3) répète **deux gestes simples** jusqu'à ce que plus rien ne bouge. Il ignore ce que représentent les groupes ; on vérifie **après coup** avec le vrai diagnostic (86 %, un peu moins que la classification : 89 %).", "k-means bla y ; kanverifiw mn b3d.", "k-means has no y; checked afterwards."],
    [["Il ne reçoit que les X.", "Ghir X.", "Only X."], NO], ["types"]),
  num("mq-58", 1, ["Droite de départ ŷ = 5 000X + 100 000. Ingénieur : 16 ans, 277 000 DHS. **Erreur** y − ŷ (DHS) ?", "ŷ = 5000X + 100000, X = 16, y = 277000. y − ŷ ?", "ŷ = 5000X + 100000, X = 16, y = 277000. y − ŷ?"],
    97000, 0, ["ŷ = 5 000 × 16 + 100 000 = 180 000 ; y − ŷ = 277 000 − 180 000 = **97 000**. Droite trop basse → on augmente a et b. Après des centaines de tours : ŷ = 8 784 × 16 + 134 338 ≈ 274 900 → erreur ≈ 2 100.", "180 000 ; 97 000.", "180,000; 97,000."],
    { "-97000": ["L'erreur se calcule y − ŷ (réel − prédit).", "y − ŷ.", "y − ŷ."], "180000": ["Ça, c'est ŷ, pas l'erreur.", "Hadi ŷ.", "That is ŷ."] }, ["entrainement"]),
  order("mq-59", 1, ["Boucle d'entraînement (schéma des fruits) :", "Boucle d'entraînement :", "Training loop:"],
    [["Prédire une réponse ŷ", "Prédire ŷ", "Predict ŷ"], ["La comparer au vrai y (erreur)", "Comparer m3a y", "Compare with y"], ["Corriger le modèle (a, b)", "Corriger a, b", "Correct a, b"], ["Recommencer jusqu'à presque ne plus se tromper", "3awed", "Repeat"]],
    ["**Prédire → comparer → corriger**, et on recommence. Les réponses y jouent le rôle du **professeur qui corrige** : c'est l'apprentissage supervisé. En pratique, on corrige avec les erreurs de **tous** les exemples à la fois (fonction coût + descente de gradient).", "Prédire, comparer, corriger, 3awed.", "Predict, compare, correct, repeat."], ["entrainement"])
];
const exIntro: Exercise[] = [
  ex("mx-10", 2, ["Exercice 1.1 — Quel type de problème ?", "Exercice 1.1 — Ach mn naw3 ?", "Exercise 1.1 — Which kind of problem?"],
    ["Pour chaque situation : (1) supervisé ou non ; (2) si supervisé, régression ou classification ; (3) la cible y.\n a) Consommation d'essence (L/100 km) à partir de la masse et de la puissance.\n b) Un client remboursera-t-il son crédit (oui/non), à partir de l'historique de la banque.\n c) Regrouper des articles de presse qui parlent du même sujet, sans liste de sujets.\n d) Note sur 20 à l'examen final à partir des notes de contrôle continu.\n e) Reconnaître le chiffre (0 à 9) écrit à la main sur un chèque.", "Kol situation : supervisé ? régression wla classification ? y ?\n a) Consommation essence\n b) Crédit oui/non\n c) Regrouper articles bla sujets\n d) Note /20\n e) Chiffre 0–9", "For each: supervised? regression or classification? target y?\n a) fuel use b) credit yes/no c) group articles d) mark /20 e) digit 0–9"],
    [["Une seule question : a-t-on y ? Si oui, est-ce un nombre ou une catégorie ?", "So2al wa7ed : kayn y ? nombre wla catégorie ?", "One question: is there a y? number or category?"]],
    [{ t: ["a) Consommation", "a) Consommation", "a) Fuel"], b: ["Supervisé · **régression** · y = consommation en L/100 km (un nombre).", "Supervisé · régression · y = L/100 km.", "Supervised · regression · y = L/100 km."] },
     { t: ["b) Crédit", "b) Crédit", "b) Credit"], b: ["Supervisé · **classification** (2 classes) · y = rembourse oui / non. L'historique fournit les réponses passées.", "Supervisé · classification · y = oui/non.", "Supervised · classification · y = yes/no."] },
     { t: ["c) Articles", "c) Articles", "c) Articles"], b: ["**Non supervisé** · clustering · **pas de y** (aucune liste de sujets fournie). On nomme les groupes après coup.", "Non supervisé · clustering · bla y.", "Unsupervised · clustering · no y."] },
     { t: ["d) Note", "d) Note", "d) Mark"], b: ["Supervisé · **régression** · y = note sur 20 (un nombre, même si elle est bornée).", "Supervisé · régression · y = note.", "Supervised · regression · y = mark."] },
     { t: ["e) Chiffre", "e) Chiffre", "e) Digit"], b: ["Supervisé · **classification** (10 classes) · y = le chiffre 0…9. Piège : c'est écrit avec des chiffres mais ce sont des **catégories** (pas de sens à « 3,5 »).", "Classification · 10 classes · y = chiffre.", "Classification · 10 classes."] }],
    ["a régression · b classification · c non supervisé (clustering) · d régression · e classification.", "a reg · b class · c clustering · d reg · e class.", "a reg · b class · c clustering · d reg · e class."],
    [["Dire « régression » pour e) parce que la réponse est un chiffre.", "e) machi régression.", "Calling e) regression."], ["Donner une cible y pour c).", "c) ma fihach y.", "Giving c) a target."]],
    { rubric: [rb(["a) régression", "a) régression", "a) regression"], 1, "a) r", "a : r", "a: r", "a régression"), rb(["b) classification", "b) classification", "b) classification"], 1, "b) c", "b classification", "b : c"), rb(["c) non supervisé / clustering", "c) clustering", "c) clustering"], 2, "non supervis", "clustering"), rb(["d) régression", "d) régression", "d) regression"], 1, "d) r", "d régression", "d : r"), rb(["e) classification", "e) classification", "e) classification"], 1, "e) c", "e classification", "e : c")] }),
  ex("mx-11", 2, ["Exercice 1.2 — Le vocabulaire sur un tableau", "Exercice 1.2 — Vocabulaire 3la tableau", "Exercise 1.2 — Vocabulary on a table"],
    ["Agence immobilière :\n| N° | Surface (m²) | Pièces | Quartier | Prix (milliers DHS) |\n| 1 | 65 | 3 | Maârif | 1 300 |\n| 2 | 90 | 4 | Gauthier | 1 950 |\n| 3 | 45 | 2 | Aïn Sebaâ | 520 |\n| 4 | 100 | 4 | Maârif | ? |\n1. Que représente une ligne ? Son nom en ML ?\n2. Variables explicatives X ? Cible y ?\n3. Lignes 1 à 3 étiquetées ? Et la ligne 4 ?\n4. Régression ou classification ? Justifier.\n5. Le modèle prédit ŷ = 1 450 pour le logement n° 1. Se trompe-t-il ? De combien ?", "Tableau immobilier, 5 questions : ligne, X/y, étiquetées, type, erreur dyal ŷ = 1450.", "Real-estate table, 5 questions: row, X/y, labelled, type, error of ŷ = 1450."],
    [["L'erreur se calcule y − ŷ, dans l'unité du tableau (milliers de DHS).", "y − ŷ b alf DHS.", "y − ŷ in thousands."]],
    [{ t: ["1. Ligne", "1. Ligne", "1. Row"], b: ["Un logement = un **exemple** (une **observation**).", "Ligne = exemple (observation).", "Row = example (observation)."] },
     { t: ["2. X et y", "2. X w y", "2. X and y"], b: ["X = **Surface, Pièces, Quartier** (variables explicatives, features) ; y = **Prix** (cible, étiquette). Le N° n'est qu'un identifiant : ce n'est pas une variable utile.", "X = surface, pièces, quartier ; y = prix. N° machi variable.", "X = surface, rooms, district; y = price. N° is just an id."] },
     { t: ["3. Étiquetées ?", "3. Étiquetées ?", "3. Labelled?"], b: ["Lignes 1–3 : **étiquetées** (prix connu) → servent à entraîner. Ligne 4 : **non étiquetée** (prix « ? ») → c'est ce qu'on veut prédire.", "1–3 étiquetées ; 4 la.", "1–3 labelled; 4 not."] },
     { t: ["4. Type", "4. Naw3", "4. Type"], b: ["**Régression** supervisée : y (prix) est un **nombre**.", "Régression : prix = nombre.", "Regression: price is a number."] },
     { t: ["5. Erreur", "5. Erreur", "5. Error"], b: ["y − ŷ = 1 300 − 1 450 = **−150** milliers de DHS : le modèle **surestime** le prix de **150 000 DHS**.", "1300 − 1450 = −150 → zayd b 150 000 DHS.", "1300 − 1450 = −150 → overestimates by 150,000 DHS."] }],
    ["Ligne = exemple ; X = surface, pièces, quartier ; y = prix ; 1–3 étiquetées, 4 non ; régression ; erreur −150 (surestimation de 150 000 DHS).", "Exemple ; X/y ; régression ; −150.", "Example; X/y; regression; −150."],
    [["Mettre le prix dans X.", "Prix f X.", "Price in X."], ["Répondre +150 sans dire que le modèle surestime.", "Signe.", "Sign."]],
    { rubric: [rb(["exemple / observation", "exemple", "example"], 1, "exemple", "observation"), rb(["y = prix", "y = prix", "y = price"], 1, "prix"), rb(["ligne 4 non étiquetée", "4 non étiquetée", "row 4 unlabelled"], 1, "non étiquet", "non-étiquet"), rb(["régression", "régression", "regression"], 1, "régression", "regression"), rb(["erreur 150", "150", "150"], 2, "150")] })
];
const sIntro: Section[] = [
  h(["Les données : deux questions pour les classer", "Les données : jouj as2ila", "Data: two questions"]),
  table([["Question", "So2al", "Question"], ["Oui", "Ah", "Yes"], ["Non", "La", "No"]], [
    [["Rangées dans un tableau ?", "F tableau ?", "In a table?"], ["**Structurées** : tableur, base de données, CSV", "Structurées", "Structured"], ["**Non structurées** : textes, images, sons, vidéos", "Non structurées", "Unstructured"]],
    [["Connaît-on la réponse y ?", "Kayn y ?", "Is y known?"], ["**Étiquetées** → apprentissage supervisé", "Étiquetées → supervisé", "Labelled → supervised"], ["**Non étiquetées** → non supervisé", "Non étiquetées → non supervisé", "Unlabelled → unsupervised"]]
  ]),
  h(["Les trois tâches sur des données réelles", "3 taches 3la data 7a9i9iya", "Three tasks on real data"]),
  table([["Tâche", "Tâche", "Task"], ["Données du cours", "Data dyal cours", "Course data"], ["Résultat", "Natija", "Result"]], [
    [["Régression", "Régression", "Regression"], ["292 ingénieurs : expérience X → salaire y", "292 ingénieur", "292 engineers"], "ŷ ≈ 8 784X + 134 338"],
    ["Classification", ["569 tumeurs du sein : taille des noyaux, texture → bénigne (357) / maligne (212)", "569 tumeur", "569 tumours"], ["89 % de bonnes réponses", "89 %", "89 % correct"]],
    ["Clustering (k-means)", ["les mêmes 569 tumeurs, diagnostic caché", "nefs tumeurs bla diagnostic", "same tumours, no labels"], ["2 groupes qui coïncident à 86 % avec le diagnostic", "86 %", "86 % match"]]
  ]),
  plain(["F darija : **supervisé** = 3ndek l-jawab (y) dyal kol exemple, b7al talib kayt-entraîna m3a corrigé. **Non supervisé** = ma 3ndekch y, l-machine katjme3 ghir li kaytchabho, w nta li katsemmi l-groupes mn b3d.", "Supervisé = m3a corrigé ; non supervisé = bla corrigé.", "Supervised = with the answer key; unsupervised = without."]),
  h(["Généralisation", "Généralisation", "Generalisation"]),
  table([["Étudiant", "Talib", "Student"], ["Entraînement", "Entraînement", "Training"], ["Nouveaux exercices", "Exercices jdad", "New exercises"], ["Conclusion", "Conclusion", "Verdict"]], [
    [["qui comprend", "fahem", "who understands"], ["se trompe un peu", "kayghlat chwiya", "a few errors"], ["réussit", "kayn-jah", "succeeds"], ["bonne généralisation", "généralisation mzyana", "good generalisation"]],
    [["qui apprend par cœur", "7afed", "who memorises"], ["0 erreur", "0 ghalat", "0 errors"], ["échoue dès que l'énoncé change", "kaysa9et", "fails"], ["sur-apprentissage", "sur-apprentissage", "overfitting"]]
  ]),
  exam(["Question de cours fréquente : « régression ou classification ? » → regardez **le type de y**, jamais le type de X. Et un **chiffre** (0–9, code postal, n° de classe) peut être une **catégorie**.", "Chouf naw3 dyal y. Chiffre ymken ykoun catégorie.", "Look at y's type; a digit can be a category."]),
  quiz("mq-50", "mq-51", "mq-52", "mq-53", "mq-54", "mq-55", "mq-56", "mq-57", "mq-58", "mq-59")
];

// =====================================================================================
// m-simple — compléments
// =====================================================================================
setCtx("ml", "m-simple");
const qSimple: Question[] = [
  single("mq-60", 1, ["On remplace b = 30 000 par **35 000** dans Salaire = 6 000X + 30 000 (a inchangé). La droite…", "b = 35 000 (a nefsou). Droite…", "b → 35,000 (same a). The line…"],
    [["monte de 5 000, parallèle à l'ancienne", "katṭla3 b 5000, parallèle", "shifts up 5,000, parallel"], ["devient plus pentue", "katwelli mayla kter", "gets steeper"], ["devient horizontale", "katwelli ofo9iya", "becomes flat"]], 0,
    ["b = **translation verticale** : même pente, toute la droite monte de 5 000. Si a = 0 : droite **horizontale** ŷ = 30 000, l'expérience n'a plus d'effet.", "b = tal3a/hbta ; a = 0 → ofo9iya.", "b shifts; a = 0 → flat."],
    [["C'est a qui règle l'inclinaison.", "a hiya l-mayl.", "a sets the slope."], ["Ce serait a = 0.", "a = 0.", "That is a = 0."]], ["parametres"]),
  single("mq-61", 1, ["« Pour chaque année d'expérience supplémentaire, le modèle Salaire = 6 000X + 30 000 prédit… »", "« Kol 3am zayda, l-modèle kayprédi… »", "« Each extra year, the model predicts… »"],
    [["6 000 DHS de plus", "6000 DHS zayda", "6,000 DHS more"], ["30 000 DHS de plus", "30 000 zayda", "30,000 more"], ["36 000 DHS", "36 000", "36,000"]], 0,
    ["a = 6 000 = **pente** = gain par unité de X. b = 30 000 = salaire prédit pour 0 an (embauche).", "a = 6000/3am.", "a = 6,000/year."], [["30 000, c'est b.", "Hadak b.", "That is b."], ["6 000 + 30 000 n'a pas de sens ici.", "Ma 3andhach ma3na.", "Meaningless."]], ["parametres"]),
  single("mq-62", 1, ["Laquelle de ces droites **descend** ?", "Ina droite kat-hbet ?", "Which line goes **down**?"],
    [["ŷ = −3 000X + 110 000", "ŷ = −3000X + 110000", "ŷ = −3000X + 110000"], ["ŷ = 5 000X + 40 000", "ŷ = 5000X + 40000", "ŷ = 5000X + 40000"], ["ŷ = 7 000X + 31 000", "ŷ = 7000X + 31000", "ŷ = 7000X + 31000"]], 0,
    ["Le **signe de a** décide : a < 0 → la droite descend. Elle ne convient pas aux salaires du cours qui **augmentent** avec l'expérience (exercice 2.2, question 5).", "a < 0 → kat-hbet.", "a < 0 → goes down."], [["a > 0 : monte.", "a > 0.", "a > 0."], ["a > 0 : monte.", "a > 0.", "a > 0."]], ["parametres"]),
  num("mq-63", 2, ["Exercice 3.2 : points (1 ; 2), (2 ; 2), (3 ; 5). Calcule **J(a, b)** pour **M₂ : ŷ = 1,5X** (2 décimales).", "J pour M₂ = 1,5X ?", "J for M₂ = 1.5X?"],
    0.25, 0.005, ["ŷ = 1,5 ; 3 ; 4,5 → résidus 0,5 ; −1 ; 0,5 → carrés 0,25 + 1 + 0,25 = 1,5. J = 1,5 / (2 × 3) = **0,25**.", "Carrés = 1,5 ; J = 1,5/6.", "Squares = 1.5; J = 1.5/6."],
    { "0.5": ["Ça, c'est le MSE (1,5/3). J = MSE / 2.", "Hada MSE ; J = MSE/2.", "That is MSE; J = MSE/2."], "1.5": ["Il faut diviser par 2n = 6.", "9ssem 3la 6.", "Divide by 2n = 6."] }, ["cout"]),
  num("mq-64", 2, ["Mêmes points, **M₃ : ŷ = 3X − 2**. Calcule **J** (2 décimales).", "J pour M₃ = 3X − 2 ?", "J for M₃ = 3X − 2?"],
    1.5, 0.005, ["ŷ = 1 ; 4 ; 7 → résidus 1 ; −2 ; −2 → carrés 1 + 4 + 4 = 9 → J = 9/6 = **1,5**. Classement : M₂ (0,25) < M₁ (0,33) < M₃ (1,5).", "Carrés 9 ; J = 9/6.", "Squares 9; J = 9/6."],
    { "3": ["Ça, c'est le MSE (9/3).", "Hada MSE.", "That is MSE."], "9": ["Diviser par 2n = 6.", "9ssem 3la 6.", "Divide by 6."] }, ["cout"]),
  single("mq-65", 2, ["Pour M₃, les résidus sont 1, −2, −2. Pourquoi dit-on que le MSE « pénalise fortement les grandes erreurs » ?", "3lach MSE kay3a9eb l-akhta2 l-kbar ?", "Why does MSE punish big errors?"],
    [["Une erreur de 2 compte 4 fois plus qu'une erreur de 1 (carré)", "Ghalat 2 = 4 marrat ghalat 1", "An error of 2 counts 4× an error of 1"], ["Parce qu'on divise par n", "7it kan9ssmo 3la n", "Because we divide by n"], ["Parce que les erreurs négatives comptent double", "Saleb mdoubla", "Negatives count double"]], 0,
    ["Carrés : 1, **4, 4**. Les deux points (2 ; 2) et (3 ; 5) apportent 8 des 9 unités du coût. Doubler une erreur **quadruple** sa contribution.", "Carré : 2 → 4.", "Square: 2 → 4."], [NO, ["Le carré rend tout positif, sans double compte.", "Carré = positif.", "Squares are positive."]], ["cout"]),
  single("mq-66", 3, ["On admet que **M₂ (ŷ = 1,5X)** donne le plus petit coût possible pour ces 3 points. Où est-il sur la surface J(a, b) ?", "M₂ fin kayn f l-bol ?", "Where is M₂ on the bowl?"],
    [["Au fond du bol, au point (a ; b) = (1,5 ; 0)", "F l-9a3 dyal l-bol, (1,5 ; 0)", "At the bottom, (1.5 ; 0)"], ["Sur le bord du bol", "F l-7afa", "On the rim"], ["Au point (2 ; −1)", "F (2 ; −1)", "At (2 ; −1)"]], 0,
    ["J(a, b) est un **bol** : chaque point (a, b) est une droite, la hauteur est son coût. Le **minimum** = la meilleure droite : a = 1,5 et b = 0 (on le retrouve par moindres carrés : pente = Σ(x−x̄)(y−ȳ)/Σ(x−x̄)² = 3/2, b = ȳ − a x̄ = 3 − 3 = 0).", "Minimum = (1,5 ; 0).", "Minimum = (1.5 ; 0)."],
    [["Le bord = coût élevé.", "L-7afa = coût kbir.", "Rim = high cost."], ["(2 ; −1) = M₁, coût 0,33 > 0,25.", "M₁.", "That is M₁."]], ["cout"]),
  num("mq-67", 2, ["Exercice 4.1 : A₀ = 2, B₀ = 1, ∂J/∂A = −4, **∂J/∂B = 3**, α = 0,1. Calcule **B₁**.", "B₀ = 1, ∂J/∂B = 3, α = 0,1. B₁ ?", "B₀ = 1, dJ/dB = 3, α = 0.1. B₁?"],
    0.7, 0.001, ["B₁ = B₀ − α ∂J/∂B = 1 − 0,1 × 3 = **0,7**. B **diminue** car la dérivée est **positive** (le coût monte quand B monte). A₁ = 2 − 0,1 × (−4) = 2,4 : A **augmente** car sa dérivée est négative.", "1 − 0,3 = 0,7.", "1 − 0.3 = 0.7."],
    { "1.3": ["On soustrait α × dérivée (signe moins de la formule).", "Na9es, machi zayed.", "Subtract, do not add."] }, ["gradient"]),
  single("mq-68", 2, ["Même exercice avec **α = 1** : A₁ = 6 et B₁ = −2. Comparé à α = 0,1…", "α = 1 : A₁ = 6, B₁ = −2. Mo9arana m3a 0,1…", "With α = 1 vs 0.1…"],
    [["les pas sont 10 fois plus grands (4 et 3 au lieu de 0,4 et 0,3)", "Les pas kbar b 10 marrat", "steps are 10× larger"], ["les pas sont identiques", "nefs les pas", "same steps"], ["on va dans le sens inverse", "l3eks", "opposite direction"]], 0,
    ["La **direction** vient du signe de la dérivée (identique) ; α règle la **taille du pas**. Trop grand : on risque de **dépasser** le minimum (oscillation, divergence). Trop petit : convergence **très lente**.", "Direction = signe ; α = taille.", "Direction = sign; α = size."],
    [NO, ["Le sens dépend du signe de la dérivée, pas de α.", "Sens = signe.", "Direction = sign."]], ["gradient"]),
  num("mq-69", 2, ["Exercice 4.2 : J(A) = (A − 5)², A₀ = 1, **α = 0,25**. Calcule **A₂**.", "J = (A−5)², A₀ = 1, α = 0,25. A₂ ?", "J = (A−5)², A₀ = 1, α = 0.25. A₂?"],
    4, 0, ["∂J/∂A = 2(A − 5). A₁ = 1 − 0,25 × 2(1 − 5) = 1 + 2 = 3 (J = 4). A₂ = 3 − 0,25 × 2(3 − 5) = 3 + 1 = **4** (J = 1). A₃ = 4,5 (J = 0,25). Pas : 2, 1, 0,5 → **de plus en plus petits** car la pente diminue près du minimum.", "1 → 3 → 4.", "1 → 3 → 4."],
    { "3": ["Ça, c'est A₁ ; refais une itération.", "Hadi A₁.", "That is A₁."] }, ["gradient"]),
  multi("mq-70", 2, ["Vrai sur la **descente de gradient** :", "S7i7 3la descente de gradient :", "True about gradient descent:"],
    [["Elle cherche le minimum de la fonction coût J(a, b)", "Katl9a minimum dyal J", "Finds the minimum of J"], ["On se déplace dans le sens opposé à la dérivée", "Kanmchiw 3eks dérivée", "Move against the derivative"], ["Au minimum, la dérivée vaut 0 et les paramètres ne bougent plus", "F minimum dérivée = 0", "At the minimum the derivative is 0"], ["Plus α est grand, plus on converge vite, toujours", "α kbir dima a7san", "Larger α is always faster"]], [0, 1, 2],
    ["A ← A − α ∂J/∂A : si la pente est positive on recule, si elle est négative on avance. Au fond du bol la pente est nulle → A ne change plus : **convergence**. α trop grand → on saute par-dessus (exercice 4.2 avec α = 1 : 1 → 9 → 1 → 9…).", "Kanmchiw l-taht ; α kbir bzaf kaysauté.", "Go downhill; too large α overshoots."],
    [["Avec α = 1 sur J = (A−5)², A oscille 1, 9, 1, 9 sans jamais converger.", "α = 1 : 1, 9, 1, 9.", "α = 1 oscillates."]], ["gradient"]),
  single("mq-71", 3, ["Pour J(a, b) = 1/(2n) Σ (yᵢ − (a xᵢ + b))², la dérivée **∂J/∂b** vaut…", "∂J/∂b = ?", "∂J/∂b = ?"],
    [["−(1/n) Σ (yᵢ − ŷᵢ)", "−(1/n) Σ (yᵢ − ŷᵢ)", "−(1/n) Σ (yᵢ − ŷᵢ)"], ["−(1/n) Σ (yᵢ − ŷᵢ) xᵢ", "−(1/n) Σ (yᵢ − ŷᵢ) xᵢ", "−(1/n) Σ (yᵢ − ŷᵢ) xᵢ"], ["(1/n) Σ (yᵢ − ŷᵢ)²", "(1/n) Σ (…)²", "(1/n) Σ (…)²"]], 0,
    ["Dérivée de u² = 2u u′ (rappel de dérivation) ; le 2 s'annule avec le 1/2 de J ; u′ par rapport à b vaut −1 → **∂J/∂b = −(1/n) Σ (yᵢ − ŷᵢ)**. Par rapport à a, u′ = −xᵢ → ∂J/∂a = −(1/n) Σ (yᵢ − ŷᵢ) xᵢ. C'est pour cela qu'on met 1/(2n) : la dérivée est plus simple.", "(u²)' = 2u u' ; 2 m3a 1/2 kaytme7aw.", "(u²)' = 2u u'; the 2 cancels the 1/2."],
    [["Ça, c'est ∂J/∂a (facteur xᵢ).", "Hadi ∂J/∂a.", "That is ∂J/∂a."], ["Ça, c'est le MSE, pas une dérivée.", "Hada MSE.", "That is MSE."]], ["gradient"])
];
const exSimple: Exercise[] = [
  ex("mx-12", 2, ["Exercice 2.1 — Lire un modèle Ŷ = aX + b", "Exercice 2.1 — 9ra modèle", "Exercise 2.1 — Read a model"],
    ["Salaire = 6 000 × (Années d'expérience) + 30 000.\n1. Valeurs de a et b ?\n2. Que représente b pour 0 an d'expérience ?\n3. Compléter : « Pour chaque année supplémentaire, le modèle prédit… »\n4. Salaire prédit pour 4,5 ans, puis 10 ans.\n5. b → 35 000 (a inchangé) : comment bouge la droite ? Et si a → 0 ?", "Salaire = 6000X + 30000 : a, b, ma3na, 4,5 w 10 ans, b = 35 000, a = 0.", "Salary = 6000X + 30000: a, b, meaning, 4.5 and 10 years, b → 35,000, a → 0."],
    [["Remplace X par la valeur, puis ajoute b.", "Bddel X w zid b.", "Plug X in, add b."]],
    [{ t: ["1–3. Lire", "1–3. 9ra", "1–3. Read"], b: ["a = **6 000**, b = **30 000**. b = salaire d'**embauche** prédit (0 an). a : « …**6 000 DHS de plus** par année d'expérience ».", "a = 6000, b = 30000 (embauche), +6000/3am.", "a = 6000, b = 30000 (starting), +6000/year."] },
     { t: ["4. Calculer", "4. 7seb", "4. Compute"], b: ["4,5 ans : 6 000 × 4,5 + 30 000 = 27 000 + 30 000 = **57 000 DHS**. 10 ans : 60 000 + 30 000 = **90 000 DHS**.", "57 000 w 90 000.", "57,000 and 90,000."] },
     { t: ["5. Déplacer", "5. 7errek", "5. Shift"], b: ["b = 35 000 : la droite **monte de 5 000**, parallèle (translation verticale). a = 0 : droite **horizontale** ŷ = 30 000 → l'expérience n'a plus aucun effet.", "b → tal3a 5000 ; a = 0 → ofo9iya.", "Up 5,000; a = 0 → flat."] }],
    ["a = 6 000, b = 30 000 ; 57 000 et 90 000 DHS ; translation de +5 000 ; a = 0 → horizontale.", "57 000, 90 000.", "57,000, 90,000."],
    [["Confondre a et b.", "a ≠ b.", "Mixing a and b."], ["Dire que b = 35 000 change la pente.", "b ma kaybeddelch l-mayl.", "b does not change the slope."]],
    { rubric: [rb(["a = 6000, b = 30000", "a, b", "a, b"], 1, "6000 && 30000", "6 000 && 30 000"), rb(["57 000", "57 000", "57,000"], 2, "57000", "57 000", "57.000"), rb(["90 000", "90 000", "90,000"], 1, "90000", "90 000", "90.000"), rb(["translation / parallèle", "parallèle", "parallel"], 1, "parall", "translat", "monte"), rb(["horizontale", "horizontale", "flat"], 1, "horizontal")] }),
  ex("mx-13", 2, ["Exercice 3.1 — Résidus et MSE à la main", "Exercice 3.1 — Résidus w MSE", "Exercise 3.1 — Residuals and MSE by hand"],
    ["Points (1 ; 2), (2 ; 2), (3 ; 5) ; modèle Ŷ = 2X − 1.\n1. Compléter le tableau X, Y, Ŷ, résidu yᵢ − ŷᵢ, résidu².\n2. Somme des résidus : le modèle ne fait-il aucune erreur ?\n3. Somme des carrés, puis MSE.\n4. J(2, −1) avec J(a,b) = 1/(2n) Σ (y − (ax + b))². Relation entre J et MSE ?", "3 points, ŷ = 2X − 1 : tableau, somme résidus, MSE, J.", "3 points, ŷ = 2X − 1: table, residual sum, MSE, J."],
    [["Résidu = réel − prédit.", "Résidu = y − ŷ.", "Residual = y − ŷ."]],
    [{ t: ["1. Tableau", "1. Tableau", "1. Table"], b: ["X = 1 : ŷ = 1, résidu **1**, carré 1. X = 2 : ŷ = 3, résidu **−1**, carré 1. X = 3 : ŷ = 5, résidu **0**, carré 0.", "Résidus 1, −1, 0.", "Residuals 1, −1, 0."] },
     { t: ["2. Somme", "2. Somme", "2. Sum"], b: ["1 + (−1) + 0 = **0**, et pourtant le modèle se trompe sur 2 points sur 3 : les erreurs positives et négatives **s'annulent**. On ne peut rien conclure → il faut les **carrés**.", "Somme 0 walakin kayn ghalat : kayt7ayydo.", "Sum 0 but errors exist: they cancel."] },
     { t: ["3. MSE", "3. MSE", "3. MSE"], b: ["Σ résidus² = 1 + 1 + 0 = **2** ; MSE = 2 / 3 ≈ **0,67**.", "2 ; MSE = 0,67.", "2; MSE = 0.67."] },
     { t: ["4. J", "4. J", "4. J"], b: ["J(2, −1) = 2 / (2 × 3) = 1/3 ≈ **0,33**. **J = MSE / 2** : le ½ simplifie la dérivée (le 2 de (u²)′ s'annule).", "J = 0,33 = MSE/2.", "J = 0.33 = MSE/2."] }],
    ["Résidus 1, −1, 0 ; somme 0 (trompeuse) ; Σ² = 2 ; MSE ≈ 0,67 ; J ≈ 0,33 = MSE / 2.", "MSE 0,67 ; J 0,33.", "MSE 0.67; J 0.33."],
    [["Conclure « somme nulle = modèle parfait ».", "Somme 0 ≠ parfait.", "Zero sum ≠ perfect."], ["Diviser par n au lieu de 2n pour J.", "J = /2n.", "J divides by 2n."]],
    { rubric: [rb(["résidus 1, −1, 0", "1, −1, 0", "1, −1, 0"], 1, "-1", "−1"), rb(["les erreurs s'annulent", "kayt7ayydo", "they cancel"], 1, "annul", "compens"), rb(["MSE = 0,67", "MSE 0,67", "MSE 0.67"], 2, "0,67", "0.67", "2/3", "0,666", "0.666"), rb(["J = 0,33 = MSE/2", "J = MSE/2", "J = MSE/2"], 2, "0,33", "0.33", "1/3", "mse/2", "mse / 2")] }),
  ex("mx-14", 3, ["Exercice 3.2 — Comparer des modèles avec la fonction coût", "Exercice 3.2 — Comparer b J", "Exercise 3.2 — Compare models with the cost"],
    ["Mêmes points (1 ; 2), (2 ; 2), (3 ; 5). M₁ : Ŷ = 2X − 1 ; M₂ : Ŷ = 1,5X ; M₃ : Ŷ = 3X − 2.\n1. J pour M₂ et M₃ (M₁ : exercice 3.1).\n2. Classer du meilleur au moins bon.\n3. Pour M₃, quels points contribuent le plus au coût ? Pourquoi le MSE pénalise-t-il fortement les grandes erreurs ?\n4. M₂ donne le plus petit coût possible : où est-il sur le bol ? Coordonnées (a ; b) ?", "J(M₂), J(M₃), classement, points li kaykebbro coût, fin M₂ f l-bol.", "J(M₂), J(M₃), ranking, which points cost most, M₂ on the bowl."],
    [["Fais un tableau ŷ / résidu / carré pour chaque modèle.", "Tableau l kol modèle.", "One table per model."]],
    [{ t: ["1. M₂", "1. M₂", "1. M₂"], b: ["ŷ = 1,5 ; 3 ; 4,5 → résidus 0,5 ; −1 ; 0,5 → carrés 0,25 ; 1 ; 0,25 → Σ = 1,5 → **J = 1,5/6 = 0,25**.", "J(M₂) = 0,25.", "J(M₂) = 0.25."] },
     { t: ["1. M₃", "1. M₃", "1. M₃"], b: ["ŷ = 1 ; 4 ; 7 → résidus 1 ; −2 ; −2 → carrés 1 ; 4 ; 4 → Σ = 9 → **J = 9/6 = 1,5**.", "J(M₃) = 1,5.", "J(M₃) = 1.5."] },
     { t: ["2. Classement", "2. Tartib", "2. Ranking"], b: ["**M₂ (0,25) < M₁ (0,33) < M₃ (1,5)**. M₂ est le meilleur.", "M₂ < M₁ < M₃.", "M₂ < M₁ < M₃."] },
     { t: ["3. Grandes erreurs", "3. Akhta2 kbar", "3. Big errors"], b: ["Pour M₃, les points (2 ; 2) et (3 ; 5) (résidu −2 → carré 4) font 8 des 9 unités. Une erreur 2 fois plus grande compte **4 fois** plus : le carré **amplifie** les grandes erreurs.", "Ghalat ×2 → coût ×4.", "Error ×2 → cost ×4."] },
     { t: ["4. Bol", "4. Bol", "4. Bowl"], b: ["M₂ est **au fond du bol** (minimum de J), au point **(a ; b) = (1,5 ; 0)**. Toute autre droite est plus haut sur la surface.", "F l-9a3 : (1,5 ; 0).", "At the bottom: (1.5 ; 0)."] }],
    ["J(M₁) ≈ 0,33 ; J(M₂) = 0,25 ; J(M₃) = 1,5 → M₂ > M₁ > M₃ ; M₂ = fond du bol (1,5 ; 0).", "M₂ a7san ; (1,5 ; 0).", "M₂ best; (1.5 ; 0)."],
    [["Classer avec la somme des résidus (M₂ : 0, M₁ : 0 → égalité trompeuse).", "Somme résidus ma kat-sla7ch.", "Residual sums mislead."], ["Croire que le minimum est en (2 ; −1).", "(2 ; −1) = M₁.", "(2 ; −1) is M₁."]],
    { rubric: [rb(["J(M₂) = 0,25", "0,25", "0.25"], 2, "0,25", "0.25"), rb(["J(M₃) = 1,5", "1,5", "1.5"], 2, "1,5", "1.5"), rb(["M₂ meilleur", "M₂", "M₂"], 1, "m2", "m₂"), rb(["(1,5 ; 0)", "(1,5 ; 0)", "(1.5 ; 0)"], 1, "1,5 ; 0", "1.5, 0", "1,5;0", "1.5;0", "b = 0", "b=0")] }),
  ex("mx-15", 2, ["Exercice 4.1 — Une itération de descente de gradient", "Exercice 4.1 — Itération wa7da", "Exercise 4.1 — One gradient step"],
    ["Aᵢ = Aᵢ₋₁ − α ∂J/∂A ; Bᵢ = Bᵢ₋₁ − α ∂J/∂B. Départ : A₀ = 2, B₀ = 1 ; en ce point ∂J/∂A = −4 et ∂J/∂B = 3.\n1. Avec α = 0,1 : A₁ et B₁.\n2. A a-t-il augmenté ou diminué ? Et B ? Lien avec le signe de la dérivée.\n3. Refaire avec α = 1. Comparer la taille des pas.\n4. Risque si α est trop grand ? trop petit ?", "A₀ = 2, B₀ = 1, dérivées −4 w 3, α = 0,1 w 1.", "A₀ = 2, B₀ = 1, derivatives −4 and 3, α = 0.1 and 1."],
    [["Attention au double signe moins : 2 − 0,1 × (−4).", "Moins f moins = plus.", "Minus times minus = plus."]],
    [{ t: ["1. α = 0,1", "1. α = 0,1", "1. α = 0.1"], b: ["A₁ = 2 − 0,1 × (−4) = 2 + 0,4 = **2,4** ; B₁ = 1 − 0,1 × 3 = 1 − 0,3 = **0,7**.", "A₁ = 2,4 ; B₁ = 0,7.", "A₁ = 2.4; B₁ = 0.7."] },
     { t: ["2. Sens", "2. Ttijah", "2. Direction"], b: ["A **augmente** (dérivée négative : le coût baisse quand A monte, donc on monte A). B **diminue** (dérivée positive). On va toujours **à l'opposé** de la dérivée = vers le bas du bol.", "Dérivée saleba → A yzid ; mojaba → B yn9es.", "Negative derivative → A up; positive → B down."] },
     { t: ["3. α = 1", "3. α = 1", "3. α = 1"], b: ["A₁ = 2 + 4 = **6** ; B₁ = 1 − 3 = **−2**. Pas de 4 et 3 au lieu de 0,4 et 0,3 : **10 fois plus grands**, même direction.", "A₁ = 6 ; B₁ = −2 ; ×10.", "A₁ = 6; B₁ = −2; ×10."] },
     { t: ["4. Risques", "4. Mokhatar", "4. Risks"], b: ["α **trop grand** : on saute par-dessus le minimum, on oscille, voire on **diverge**. α **trop petit** : on avance très lentement, il faut énormément d'itérations.", "Kbir : ysauté ; sghir : bti2.", "Big: overshoot; small: slow."] }],
    ["α = 0,1 : A₁ = 2,4, B₁ = 0,7 ; α = 1 : A₁ = 6, B₁ = −2 (pas ×10).", "2,4 ; 0,7 ; 6 ; −2.", "2.4; 0.7; 6; −2."],
    [["A₁ = 2 − 0,4 = 1,6 (oubli du double signe).", "Signe.", "Sign error."]],
    { rubric: [rb(["A₁ = 2,4", "2,4", "2.4"], 2, "2,4", "2.4"), rb(["B₁ = 0,7", "0,7", "0.7"], 2, "0,7", "0.7"), rb(["α = 1 : 6 et −2", "6, −2", "6, −2"], 1, "6 && -2", "6 && −2"), rb(["trop grand : dépasse / diverge", "dépasse", "overshoot"], 1, "dépass", "diverg", "oscill")] }),
  ex("mx-16", 2, ["Exercice 4.2 — Le rôle du taux d'apprentissage α", "Exercice 4.2 — Dawr α", "Exercise 4.2 — The learning rate α"],
    ["J(A) = (A − 5)², ∂J/∂A = 2(A − 5), A₀ = 1 (J = 16).\n1. A optimal ? J en ce point ?\n2. Compléter Aᵢ et J(Aᵢ) pour i = 1, 2, 3 avec α = 0,25 et avec α = 1.\n3. α = 0,25 : se rapproche-t-on du minimum ? Les pas grandissent-ils ou diminuent-ils ?\n4. α = 1 : que se passe-t-il ? Relier à une phrase du cours.", "J = (A−5)², A₀ = 1, α = 0,25 w α = 1.", "J = (A−5)², A₀ = 1, α = 0.25 and 1."],
    [["À chaque ligne : calcule 2(A − 5), multiplie par α, soustrais.", "2(A−5) × α, na9es.", "2(A−5) × α, subtract."]],
    [{ t: ["1. Optimum", "1. Optimum", "1. Optimum"], b: ["J ≥ 0 et J = 0 pour **A = 5** : c'est le minimum.", "A = 5, J = 0.", "A = 5, J = 0."] },
     { t: ["2. α = 0,25", "2. α = 0,25", "2. α = 0.25"], b: ["A₁ = 1 − 0,25 × (−8) = **3** (J = 4) ; A₂ = 3 − 0,25 × (−4) = **4** (J = 1) ; A₃ = 4 − 0,25 × (−2) = **4,5** (J = 0,25).", "3, 4, 4,5 ; J = 4, 1, 0,25.", "3, 4, 4.5; J = 4, 1, 0.25."] },
     { t: ["2. α = 1", "2. α = 1", "2. α = 1"], b: ["A₁ = 1 − 1 × (−8) = **9** (J = 16) ; A₂ = 9 − 1 × 8 = **1** (J = 16) ; A₃ = **9** (J = 16).", "9, 1, 9 ; J = 16.", "9, 1, 9; J = 16."] },
     { t: ["3. Lecture α = 0,25", "3. α = 0,25", "3. Reading α = 0.25"], b: ["Oui, J passe de 16 à 0,25. Pas : 2 → 1 → 0,5, **de plus en plus petits** : la pente s'aplatit près du fond, donc les pas rétrécissent tout seuls.", "Pas kaysgharo.", "Steps shrink."] },
     { t: ["4. Lecture α = 1", "4. α = 1", "4. Reading α = 1"], b: ["On saute de 1 à 9 et de 9 à 1 : **oscillation**, J reste à 16, aucune convergence. Cours : « si α est trop grand, on risque de **dépasser le minimum** ».", "Oscillation 1 ↔ 9.", "Oscillation 1 ↔ 9."] }],
    ["A* = 5 (J = 0) ; α = 0,25 : 3, 4, 4,5 (converge) ; α = 1 : 9, 1, 9 (oscille, J = 16).", "α = 0,25 converge ; α = 1 oscille.", "0.25 converges; 1 oscillates."],
    [["Oublier que 2(A − 5) est négatif quand A < 5.", "Signe.", "Sign."]],
    { rubric: [rb(["A optimal = 5", "A = 5", "A = 5"], 1, "a = 5", "a=5", "5"), rb(["3, 4, 4,5", "3, 4, 4,5", "3, 4, 4.5"], 2, "4,5", "4.5"), rb(["9, 1, 9", "9, 1, 9", "9, 1, 9"], 2, "9 && 1"), rb(["oscille / dépasse", "oscille", "oscillates"], 1, "oscill", "dépass", "diverg")] })
];
const sSimple: Section[] = [
  h(["Pas à pas : l'exemple qui sert dans tous les exercices", "Pas à pas : l-mithal dyal ga3 exercices", "Step by step: the running example"]),
  table([["X", "X", "X"], ["y", "y", "y"], ["M₁ : 2X − 1", "M₁", "M₁"], ["M₂ : 1,5X", "M₂", "M₂"], ["M₃ : 3X − 2", "M₃", "M₃"]], [
    ["1", "2", "ŷ 1 · r 1 · r² 1", "ŷ 1,5 · r 0,5 · r² 0,25", "ŷ 1 · r 1 · r² 1"],
    ["2", "2", "ŷ 3 · r −1 · r² 1", "ŷ 3 · r −1 · r² 1", "ŷ 4 · r −2 · r² 4"],
    ["3", "5", "ŷ 5 · r 0 · r² 0", "ŷ 4,5 · r 0,5 · r² 0,25", "ŷ 7 · r −2 · r² 4"],
    [["Σ r²", "Σ r²", "Σ r²"], "—", "2", "1,5", "9"],
    [["MSE = Σ r² / n", "MSE", "MSE"], "—", "0,67", "0,5", "3"],
    [["J = Σ r² / 2n", "J", "J"], "—", "0,33", "**0,25** (minimum)", "1,5"]
  ]),
  tip(["Méthode d'examen : toujours le même tableau **X | y | ŷ | r = y − ŷ | r²**, puis Σ r², puis ÷ n (MSE) ou ÷ 2n (J). Écrivez les unités : un MSE de salaires est en **DHS²**.", "Dima nefs tableau : X, y, ŷ, r, r².", "Always the same table."]),
  h(["Descente de gradient : les deux tableaux de l'exercice 4.2", "Gradient : jouj tableaux", "Gradient descent: the two tables"]),
  table([["i", "i", "i"], ["Aᵢ (α = 0,25)", "Aᵢ (0,25)", "Aᵢ (0.25)"], ["J(Aᵢ)", "J", "J"], ["Aᵢ (α = 1)", "Aᵢ (1)", "Aᵢ (1)"], ["J(Aᵢ) ", "J ", "J "]], [
    ["0", "1", "16", "1", "16"], ["1", "3", "4", "9", "16"], ["2", "4", "1", "1", "16"], ["3", "4,5", "0,25", "9", "16"]
  ]),
  def(["**Rappel de dérivation** (annexe du cours) : (xⁿ)′ = n xⁿ⁻¹ ; (u²)′ = 2 u u′ ; dérivée d'une constante = 0. Pour J = (A − 5)² : J′ = 2(A − 5). Dérivée **partielle** ∂J/∂A : on dérive par rapport à A en traitant B comme une constante.", "(u²)' = 2u u'. Partielle : lba9i constant.", "(u²)' = 2u u'. Partial: others constant."]),
  plain(["F darija : J howa **l-bol**. Kol (a, b) hiya droite, w l-3lou dyalha howa l-ghalat dyalha. Descente de gradient = tkoun 3la l-7afa w tnzel b khatawat l l-9a3. α = **toul dyal l-khatwa** : ila kbira bzaf katnaqqez mn jiha l jiha (1 → 9 → 1), ila sghira bzaf katwsel b ch-chwiya.", "J = bol ; α = toul l-khatwa.", "J = bowl; α = step length."]),
  quiz("mq-60", "mq-61", "mq-62", "mq-63", "mq-64", "mq-65", "mq-66", "mq-67", "mq-68", "mq-69", "mq-70", "mq-71")
];

// =====================================================================================
// m-r2-bic — compléments
// =====================================================================================
setCtx("ml", "m-r2-bic");
const qR2: Question[] = [
  num("mq-72", 1, ["Exercice 5.1 : Y = 20, 40, 50, 90. Calcule **SStot** = Σ (yᵢ − ȳ)².", "Y = 20, 40, 50, 90. SStot ?", "Y = 20, 40, 50, 90. SStot?"],
    2600, 0, ["ȳ = 200 / 4 = 50 ; écarts −30, −10, 0, +40 ; carrés 900 + 100 + 0 + 1 600 = **2 600**. SStot = l'erreur si l'on prédisait **toujours la moyenne**.", "ȳ = 50 ; 900 + 100 + 0 + 1600.", "ȳ = 50; 900 + 100 + 0 + 1600."],
    { "200": ["Ça, c'est SSres pour ŷ = 20X.", "Hada SSres.", "That is SSres."] }, ["r2"]),
  num("mq-73", 1, ["Même exercice, ŷ = 20X (X = 1…4). Calcule **SSres** = Σ (yᵢ − ŷᵢ)².", "ŷ = 20X. SSres ?", "ŷ = 20X. SSres?"],
    200, 0, ["ŷ = 20, 40, 60, 80 ; résidus 0, 0, −10, +10 ; SSres = 0 + 0 + 100 + 100 = **200**. Erreur éliminée = 2 600 − 200 = 2 400 → R² = 2 400/2 600 ≈ 0,923.", "0 + 0 + 100 + 100.", "0 + 0 + 100 + 100."],
    { "0": ["Les résidus −10 et +10 s'annulent en somme, pas en carrés.", "Carrés.", "Squares."] }, ["r2"]),
  single("mq-74", 2, ["Un modèle a **R² = 0,84**. Interprétation correcte :", "R² = 0,84 ma3nah…", "R² = 0.84 means…"],
    [["il explique 84 % de la variation de y autour de sa moyenne", "kayfsser 84 % mn variation dyal y", "explains 84 % of y's variation"], ["84 % des prédictions sont exactes", "84 % s7a7", "84 % of predictions are exact"], ["l'erreur moyenne est de 16 DHS", "ghalat 16 DHS", "mean error is 16 DHS"]], 0,
    ["R² = (SStot − SSres) / SStot = **part de l'erreur éliminée** par rapport à « prédire la moyenne ». Exemple du cours : (1 400 − 225) / 1 400 = 0,84. Ce n'est **pas** un taux de bonnes réponses (ça, c'est l'accuracy de la classification).", "R² = l-ghalat li t7ayed.", "R² = share of error removed."],
    [["R² n'est pas un taux d'exactitude.", "Machi accuracy.", "Not accuracy."], ["R² n'a pas d'unité.", "R² bla unité.", "R² has no unit."]], ["r2"]),
  single("mq-75", 3, ["Sur le **test**, un modèle obtient **R² = −0,2**. C'est possible ?", "R² = −0,2 f test : momkin ?", "R² = −0.2 on test: possible?"],
    [["Oui : le modèle fait pire que prédire la moyenne (SSres > SStot)", "Ah : kaydir khayb mn l-moyenne", "Yes: worse than predicting the mean"], ["Non, R² est toujours entre 0 et 1", "La, dima bin 0 w 1", "No, always in [0, 1]"], ["Oui, c'est un excellent modèle", "Ah, mzyan bzaf", "Yes, excellent"]], 0,
    ["R² = 1 − SSres/SStot. Si SSres > SStot, R² < 0. Sur le **train** d'une régression linéaire avec b, R² ≥ 0 ; sur des **données nouvelles**, un mauvais modèle (souvent sur-appris) peut descendre sous 0.", "SSres > SStot → R² < 0.", "SSres > SStot → negative."],
    [["Sur de nouvelles données, rien ne l'empêche d'être négatif.", "F test ymken saleb.", "On test it can be negative."], NO], ["r2"]),
  single("mq-76", 1, ["Tableau de l'exercice 6.1 (8 cas, Expérience, Âge, Niveau → Salaire). Combien de **variables indépendantes** ?", "Tableau 6.1 : ch7al variable mosta9illa ?", "Table 6.1: how many features?"],
    [["3 (Expérience, Âge, Niveau)", "3", "3"], ["4", "4", "4"], ["8", "8", "8"]], 0,
    ["X₁ = Expérience, X₂ = Âge, X₃ = Niveau ; la **cible** est le Salaire. 8 = nombre de **cas** (lignes), pas de variables.", "3 variables, 8 cas.", "3 features, 8 cases."], [["Le salaire est la cible, pas une variable explicative.", "Salaire = cible.", "Salary is the target."], ["8 = nombre de lignes.", "8 = lignes.", "8 = rows."]], ["multiple"]),
  single("mq-77", 2, ["Avec la notation du cours, que vaut **X₂⁵** dans le tableau 6.1 (cas 5 : 9 ans, 35 ans, Master, 65 000) ?", "X₂⁵ = ?", "X₂⁵ = ?"],
    [["35 (l'âge du 5ᵉ cas)", "35 (3omr dyal cas 5)", "35 (age of case 5)"], ["9", "9", "9"], ["2", "2", "2"], ["65 000", "65 000", "65,000"]], 0,
    ["**Indice en bas = colonne (variable)**, **exposant = ligne (cas)**. X₂ = Âge, cas 5 → **35**. De même X₃⁸ = 3 (Doctorat du cas 8) et X³ = [5, 28, 2].", "Taht = colonne ; fo9 = ligne.", "Subscript = column; superscript = row."],
    [["9 = X₁⁵ (expérience).", "X₁⁵.", "That is X₁⁵."], ["2 = X₃⁵ (niveau).", "X₃⁵.", "That is X₃⁵."], ["65 000 = y⁵, la cible.", "y.", "That is y."]], ["multiple"]),
  num("mq-78", 2, ["Modèle multiple, A = [2 000, −1 000, 3 000], b = 50 000. Combien de **paramètres** le modèle apprend-il ?", "Ch7al paramètre ?", "How many parameters?"],
    4, 0, ["3 poids a₁, a₂, a₃ (un par variable) **+ b** = **4 paramètres**. En général : p variables → p + 1 paramètres.", "3 + b = 4.", "3 + b = 4."],
    { "3": ["N'oublie pas b.", "Nsiti b.", "Do not forget b."] }, ["multiple"]),
  num("mq-79", 2, ["Exercice 7.1 : Ŷ = 2 + 0,5X − 0,5X² + 0,5X³. Calcule **Ŷ pour x = 2**.", "Ŷ = 2 + 0,5X − 0,5X² + 0,5X³. x = 2 ?", "Ŷ = 2 + 0.5X − 0.5X² + 0.5X³. x = 2?"],
    5, 0, ["Z = [x, x², x³] = [2, 4, 8]. Ŷ = Zᵀ·A + b = 2 × 0,5 + 4 × (−0,5) + 8 × 0,5 + 2 = 1 − 2 + 4 + 2 = **5**.", "1 − 2 + 4 + 2 = 5.", "1 − 2 + 4 + 2 = 5."],
    { "3": ["Tu as oublié b = 2.", "Nsiti b.", "You forgot b."] }, ["polynomiale"]),
  num("mq-80", 2, ["Même modèle polynomial : Ŷ pour **x = −1** ?", "Nefs modèle : x = −1 ?", "Same model: x = −1?"],
    0.5, 0.001, ["Z = [−1, 1, −1]. Ŷ = −0,5 − 0,5 − 0,5 + 2 = **0,5**. Et pour x = 0 : Z = [0, 0, 0] → Ŷ = **2 = b** (l'ordonnée à l'origine).", "−0,5 − 0,5 − 0,5 + 2.", "−0.5 − 0.5 − 0.5 + 2."],
    { "3.5": ["(−1)² = +1 et (−1)³ = −1 : attention aux signes.", "Signes.", "Mind the signs."], "1.5": ["(−1)³ = −1, donc 0,5 × (−1) = −0,5.", "(−1)³ = −1.", "(−1)³ = −1."] }, ["polynomiale"]),
  single("mq-81", 2, ["Ŷ = 2 + 0,5X − 0,5X² + 0,5X³ trace une **courbe**. Pourquoi parle-t-on quand même de régression **linéaire** ?", "Courbe walakin « linéaire » : 3lach ?", "A curve, yet « linear »: why?"],
    [["Le modèle est linéaire par rapport à ses paramètres : c'est Zᵀ·A + b avec Z = [x, x², x³]", "Linéaire f les paramètres : Zᵀ·A + b", "Linear in its parameters: Zᵀ·A + b"], ["Parce que le degré est impair", "Degré fard", "Odd degree"], ["C'est une erreur de vocabulaire", "Ghalat f l-kelma", "A naming mistake"]], 0,
    ["On crée de nouvelles colonnes x², x³ (`PolynomialFeatures`) puis on fait une régression **multiple** ordinaire : même fonction coût, même `LinearRegression`. « Linéaire » qualifie les **coefficients**, pas la forme de la courbe.", "Colonnes jdad x², x³ → régression multiple.", "New columns → multiple regression."],
    [NO, NO], ["polynomiale"]),
  num("mq-82", 3, ["Exercice 7.2 (n = 30, ln 30 ≈ 3,40) : degré **d = 3**, ln(MSE) = 1,556, K = 3. Calcule le **BIC** (2 décimales).", "n = 30, ln(MSE) = 1,556, K = 3. BIC ?", "n = 30, ln(MSE) = 1.556, K = 3. BIC?"],
    56.88, 0.02, ["BIC = n ln(MSE) + K ln(n) = 30 × 1,556 + 3 × 3,40 = 46,68 + 10,20 = **56,88**. C'est le **minimum** du tableau (d = 1 : 78,13 ; 2 : 72,74 ; 3 : 56,88 ; 4 : 60,22 ; 5 : 63,17 ; 6 : 64,23) → degré retenu : **3**.", "46,68 + 10,20.", "46.68 + 10.20."],
    { "46.68": ["Il manque la pénalité K ln(n) = 10,20.", "Nsiti pénalité.", "Missing penalty."] }, ["bic"]),
  single("mq-83", 3, ["Exercice 7.2 : passer de d = 3 à d = 4 fait gagner n ln(MSE₃/MSE₄) = 30 ln(4,74/4,73) ≈ **0,06** mais coûte ln(n) ≈ **3,40**. Conclusion ?", "Gain 0,06, coût 3,40. Conclusion ?", "Gain 0.06, cost 3.40. Conclusion?"],
    [["Le degré 4 n'en vaut pas la peine : le gain d'ajustement est bien plus petit que la pénalité", "d = 4 ma yeswach : gain sghir bzaf", "Not worth it: gain ≪ penalty"], ["Il faut prendre d = 4 car son MSE est plus petit", "d = 4 7it MSE sghir", "Take d = 4, smaller MSE"], ["Il faut prendre d = 6, MSE minimal", "d = 6", "Take d = 6"]], 0,
    ["Chaque coefficient en plus doit **gagner** au moins ln(n) en ajustement. Ici 0,06 ≪ 3,40 → on garde **d = 3**. Le MSE le plus petit (d = 6 : 4,31) vient du **sur-apprentissage** : la pénalité 6 × 3,40 = 20,4 fait remonter le BIC à 64,23.", "Gain < ln(n) → la.", "Gain < ln(n) → no."],
    [["Le MSE train baisse toujours avec d : ce n'est pas un critère.", "MSE train dima kaynzel.", "Train MSE always falls."], ["d = 6 est le sur-apprentissage.", "Sur-apprentissage.", "Overfitting."]], ["bic"])
];
const exR2: Exercise[] = [
  ex("mx-17", 2, ["Exercice 5.1 — Calculer un R²", "Exercice 5.1 — 7seb R²", "Exercise 5.1 — Compute R²"],
    ["X = années d'expérience, Y = salaire (milliers de DHS). Modèle Ŷ = 20X.\n| X | 1 | 2 | 3 | 4 |\n| Y | 20 | 40 | 50 | 90 |\n1. Moyenne ȳ.\n2. SStot = Σ (yᵢ − ȳ)².\n3. Colonne Ŷ, puis SSres = Σ (yᵢ − ŷᵢ)².\n4. Erreur éliminée, puis R² (en %).\n5. Interpréter.", "Y = 20, 40, 50, 90 ; ŷ = 20X : ȳ, SStot, SSres, R².", "Y = 20, 40, 50, 90; ŷ = 20X: ȳ, SStot, SSres, R²."],
    [["R² = 1 − SSres / SStot = (SStot − SSres) / SStot.", "R² = 1 − SSres/SStot.", "R² = 1 − SSres/SStot."]],
    [{ t: ["1. Moyenne", "1. Moyenne", "1. Mean"], b: ["ȳ = (20 + 40 + 50 + 90) / 4 = 200 / 4 = **50**.", "ȳ = 50.", "ȳ = 50."] },
     { t: ["2. SStot", "2. SStot", "2. SStot"], b: ["Écarts −30, −10, 0, 40 → 900 + 100 + 0 + 1 600 = **2 600**.", "2 600.", "2,600."] },
     { t: ["3. SSres", "3. SSres", "3. SSres"], b: ["Ŷ = 20, 40, 60, 80 → résidus 0, 0, −10, 10 → 0 + 0 + 100 + 100 = **200**.", "200.", "200."] },
     { t: ["4. R²", "4. R²", "4. R²"], b: ["Erreur éliminée = 2 600 − 200 = **2 400**. R² = 2 400 / 2 600 = 1 − 200/2 600 ≈ **0,923 = 92,3 %**.", "92,3 %.", "92.3 %."] },
     { t: ["5. Interprétation", "5. Tafsir", "5. Meaning"], b: ["Le modèle explique environ **92 %** de la variation des salaires autour de leur moyenne ; il reste 8 % (surtout les cas X = 3 et X = 4).", "Kayfsser 92 %.", "Explains 92 %."] }],
    ["ȳ = 50 ; SStot = 2 600 ; SSres = 200 ; R² ≈ 0,923 (92,3 %).", "R² = 92,3 %.", "R² = 92.3 %."],
    [["Donner SSres/SStot = 7,7 % comme R².", "Hada 1 − R².", "That is 1 − R²."], ["Oublier de mettre au carré.", "Carré.", "Square."]],
    { rubric: [rb(["ȳ = 50", "ȳ = 50", "ȳ = 50"], 1, "50"), rb(["SStot = 2 600", "2600", "2600"], 2, "2600", "2 600"), rb(["SSres = 200", "200", "200"], 2, "200"), rb(["R² ≈ 92,3 %", "92,3 %", "92.3 %"], 2, "92,3", "92.3", "0,923", "0.923", "0,92", "0.92")] }),
  ex("mx-18", 2, ["Exercice 6.1 — Lire le tableau et les notations", "Exercice 6.1 — Notations", "Exercise 6.1 — Table and notation"],
    ["| Cas | Exp. | Âge | Niveau (1 Licence, 2 Master, 3 Doctorat) | Salaire |\n| 1 | 1 | 22 | 1 | 28 000 |\n| 2 | 3 | 25 | 1 | 35 000 |\n| 3 | 5 | 28 | 2 | 48 000 |\n| 4 | 7 | 32 | 2 | 58 000 |\n| 5 | 9 | 35 | 2 | 65 000 |\n| 6 | 11 | 38 | 3 | 74 000 |\n| 7 | 13 | 42 | 3 | 82 000 |\n| 8 | 15 | 45 | 3 | 91 000 |\n1. Nombre de variables indépendantes ? Cible ?\n2. Vecteur X³.\n3. X₂⁵ et X₃⁸ : valeurs et sens.\n4. Colonne X₁ en liste.\n5. Équation du modèle avec le nom des variables.", "Tableau 8 cas : variables, X³, X₂⁵, X₃⁸, X₁, équation.", "8-case table: features, X³, X₂⁵, X₃⁸, X₁, equation."],
    [["Indice en bas = colonne ; exposant = ligne.", "Taht = colonne ; fo9 = ligne.", "Subscript = column; superscript = row."]],
    [{ t: ["1.", "1.", "1."], b: ["**3** variables indépendantes (Expérience, Âge, Niveau) ; cible = **Salaire**.", "3 ; cible = salaire.", "3; target = salary."] },
     { t: ["2.", "2.", "2."], b: ["X³ = **[5, 28, 2]** (3ᵉ cas : 5 ans, 28 ans, Master).", "X³ = [5, 28, 2].", "X³ = [5, 28, 2]."] },
     { t: ["3.", "3.", "3."], b: ["X₂⁵ = **35** = âge du 5ᵉ cas ; X₃⁸ = **3** = niveau (Doctorat) du 8ᵉ cas.", "35 w 3.", "35 and 3."] },
     { t: ["4.", "4.", "4."], b: ["X₁ = **[1, 3, 5, 7, 9, 11, 13, 15]** (toute la colonne Expérience).", "[1, 3, …, 15].", "[1, 3, …, 15]."] },
     { t: ["5.", "5.", "5."], b: ["**Ŷ = a₁ × Expérience + a₂ × Âge + a₃ × Niveau + b** = Xᵀ·A + b.", "Ŷ = a₁ Exp + a₂ Âge + a₃ Niveau + b.", "Ŷ = a₁ Exp + a₂ Age + a₃ Level + b."] }],
    ["3 variables, cible Salaire ; X³ = [5, 28, 2] ; X₂⁵ = 35, X₃⁸ = 3 ; X₁ = [1, 3, …, 15] ; Ŷ = a₁Exp + a₂Âge + a₃Niv + b.", "Notations.", "Notation."],
    [["Inverser ligne et colonne (X₂⁵ = 3).", "Ma t9allebch.", "Do not swap."]],
    { rubric: [rb(["3 variables", "3", "3"], 1, "3"), rb(["X³ = [5, 28, 2]", "[5, 28, 2]", "[5, 28, 2]"], 2, "5, 28, 2", "5,28,2", "5 ; 28 ; 2"), rb(["X₂⁵ = 35", "35", "35"], 1, "35"), rb(["X₁ liste", "X₁", "X₁"], 1, "1, 3, 5", "1,3,5"), rb(["équation", "équation", "equation"], 1, "a1", "a₁")] }),
  ex("mx-19", 2, ["Exercice 6.2 — Prédire avec un modèle multiple", "Exercice 6.2 — Prédire multiple", "Exercise 6.2 — Predict with a multiple model"],
    ["Ŷ = 50 000 + 2 000 × Expérience − 1 000 × Âge + 3 000 × Niveau ; A = [2 000, −1 000, 3 000], b = 50 000.\n1. X = [4, 26, 2] : calculer Ŷ.\n2. L'écrire comme Xᵀ·A + b = X₁A₁ + X₂A₂ + X₃A₃ + b.\n3. Interpréter a₃ = 3 000.\n4. Interpréter a₂ = −1 000.\n5. Nombre de paramètres à apprendre ?", "X = [4, 26, 2] : Ŷ, produit scalaire, a₃, a₂, paramètres.", "X = [4, 26, 2]: Ŷ, dot product, a₃, a₂, parameters."],
    [["Attention au signe du coefficient de l'âge.", "Signe dyal âge.", "Mind the age sign."]],
    [{ t: ["1–2. Calcul", "1–2. 7sab", "1–2. Compute"], b: ["Xᵀ·A + b = 4 × 2 000 + 26 × (−1 000) + 2 × 3 000 + 50 000 = 8 000 − 26 000 + 6 000 + 50 000 = **38 000 DHS**.", "38 000 DHS.", "38,000 DHS."] },
     { t: ["3. a₃", "3. a₃", "3. a₃"], b: ["+1 niveau d'études (ex. Licence → Master), **expérience et âge identiques** → +3 000 DHS prédits.", "+1 niveau → +3000.", "+1 level → +3,000."] },
     { t: ["4. a₂", "4. a₂", "4. a₂"], b: ["+1 an d'âge, les autres variables **inchangées** → −1 000 DHS prédits. C'est une **association** dans ces données, pas une preuve de causalité.", "+1 3am → −1000 (machi sabab).", "+1 year → −1,000 (not causal)."] },
     { t: ["5. Paramètres", "5. Paramètres", "5. Parameters"], b: ["a₁, a₂, a₃ et b → **4 paramètres**.", "4.", "4."] }],
    ["Ŷ = 38 000 DHS ; a₃ : +3 000 par niveau ; a₂ : −1 000 par an d'âge (toutes choses égales) ; 4 paramètres.", "38 000 ; 4 paramètres.", "38,000; 4 parameters."],
    [["Ajouter 26 000 au lieu de le soustraire (90 000).", "Na9es 26 000.", "Subtract 26,000."], ["Dire 3 paramètres (oubli de b).", "b.", "Forgetting b."]],
    { rubric: [rb(["Ŷ = 38 000", "38 000", "38,000"], 3, "38000", "38 000", "38.000"), rb(["toutes choses égales", "lba9i tabit", "others fixed"], 1, "égales", "constantes", "inchang", "identiques"), rb(["4 paramètres", "4", "4"], 1, "4 param", "4")] }),
  ex("mx-20", 2, ["Exercice 7.1 — Prédire avec un modèle polynomial", "Exercice 7.1 — Polynomial", "Exercise 7.1 — Predict with a polynomial model"],
    ["Ŷ = 2 + 0,5X − 0,5X² + 0,5X³ ; b = 2 ; A = [0,5 ; −0,5 ; 0,5] ; Z = [x, x², x³].\n1. Degré ? Nombre de coefficients appris ?\n2. x = 2 : Z puis Ŷ.\n3. x = −1, puis x = 0. Que représente Ŷ(0) ?\n4. Réécrire la question 2 comme Ŷ = Zᵀ·A + b.\n5. Pourquoi est-ce une régression linéaire alors que la courbe n'est pas une droite ?", "Polynôme degré 3 : Z, Ŷ(2), Ŷ(−1), Ŷ(0), linéaire 3lach.", "Degree-3 polynomial: Z, Ŷ(2), Ŷ(−1), Ŷ(0), why linear."],
    [["(−1)² = 1 et (−1)³ = −1.", "(−1)² = 1 ; (−1)³ = −1.", "(−1)² = 1; (−1)³ = −1."]],
    [{ t: ["1. Degré", "1. Degré", "1. Degree"], b: ["Degré **3** (plus haute puissance X³) ; 3 poids a₁, a₂, a₃ + b = **4 paramètres** appris.", "Degré 3 ; 4 paramètres.", "Degree 3; 4 parameters."] },
     { t: ["2 et 4. x = 2", "x = 2", "x = 2"], b: ["Z = [2, 4, 8] ; Ŷ = Zᵀ·A + b = 2 × 0,5 + 4 × (−0,5) + 8 × 0,5 + 2 = 1 − 2 + 4 + 2 = **5**.", "Ŷ(2) = 5.", "Ŷ(2) = 5."] },
     { t: ["3. x = −1 et x = 0", "x = −1, 0", "x = −1, 0"], b: ["x = −1 : Z = [−1, 1, −1] → −0,5 − 0,5 − 0,5 + 2 = **0,5**. x = 0 : Z = [0, 0, 0] → Ŷ = **2 = b**, l'ordonnée à l'origine.", "0,5 w 2 (= b).", "0.5 and 2 (= b)."] },
     { t: ["5. Linéaire ?", "5. Linéaire ?", "5. Linear?"], b: ["Le modèle est une **combinaison linéaire des paramètres** a₁, a₂, a₃, b sur les colonnes x, x², x³. Une fois Z construit, c'est exactement une **régression multiple** (même coût, même descente de gradient, même `LinearRegression`).", "Linéaire f les paramètres.", "Linear in the parameters."] }],
    ["Degré 3, 4 paramètres ; Ŷ(2) = 5 ; Ŷ(−1) = 0,5 ; Ŷ(0) = 2 = b ; linéaire en ses paramètres.", "5 ; 0,5 ; 2.", "5; 0.5; 2."],
    [["(−1)³ = +1.", "(−1)³ = −1.", "(−1)³ = −1."], ["Oublier b.", "b.", "Forgetting b."]],
    { rubric: [rb(["degré 3", "degré 3", "degree 3"], 1, "3"), rb(["Ŷ(2) = 5", "5", "5"], 2, "5"), rb(["Ŷ(−1) = 0,5", "0,5", "0.5"], 2, "0,5", "0.5"), rb(["Ŷ(0) = 2 = b", "2 = b", "2 = b"], 1, "= b", "ordonnée"), rb(["linéaire en les paramètres", "paramètres", "parameters"], 1, "paramètre", "coefficient")] }),
  ex("mx-21", 3, ["Exercice 7.2 — Choisir le degré avec le BIC", "Exercice 7.2 — Degré b BIC", "Exercise 7.2 — Choose the degree with BIC"],
    ["Polynômes de degré 1 à 6 sur n = 30 observations ; ln(30) ≈ 3,40.\n| d | MSE | ln(MSE) |\n| 1 | 12,07 | 2,491 |\n| 2 | 9,01 | 2,198 |\n| 3 | 4,74 | 1,556 |\n| 4 | 4,73 | 1,554 |\n| 5 | 4,66 | 1,539 |\n| 6 | 4,31 | 1,461 |\n1. Colonne K (= degré).\n2. BIC = n ln(MSE) + K ln(n) pour chaque degré.\n3. Degré retenu ?\n4. Le plus petit MSE est pour d = 6 : pourquoi ne pas le retenir ?\n5. De d = 3 à d = 4 : gain n ln(MSE₃/MSE₄) et coût ln(n). Conclure.", "BIC l d = 1…6, n = 30.", "BIC for d = 1…6, n = 30."],
    [["Deux termes : 30 × ln(MSE) (erreur) + K × 3,40 (pénalité).", "30 ln(MSE) + K × 3,40.", "30 ln(MSE) + K × 3.40."]],
    [{ t: ["1–2. Tableau", "1–2. Tableau", "1–2. Table"], b: ["d = 1 : 74,73 + 3,40 = **78,13** · d = 2 : 65,94 + 6,80 = **72,74** · d = 3 : 46,68 + 10,20 = **56,88** · d = 4 : 46,62 + 13,60 = **60,22** · d = 5 : 46,17 + 17,00 = **63,17** · d = 6 : 43,83 + 20,40 = **64,23**.", "78,13 ; 72,74 ; 56,88 ; 60,22 ; 63,17 ; 64,23.", "78.13; 72.74; 56.88; 60.22; 63.17; 64.23."] },
     { t: ["3. Choix", "3. Ikhtiyar", "3. Choice"], b: ["BIC minimal = 56,88 → **degré 3**. La courbe du BIC **descend puis remonte**.", "d = 3.", "d = 3."] },
     { t: ["4. Pourquoi pas d = 6", "4. 3lach machi 6", "4. Why not 6"], b: ["Le MSE **d'entraînement** baisse toujours quand on ajoute des puissances : d = 6 colle au bruit (**sur-apprentissage**). Sa pénalité 6 × 3,40 = 20,40 dépasse son petit gain.", "Sur-apprentissage.", "Overfitting."] },
     { t: ["5. d = 3 → 4", "5. 3 → 4", "5. 3 → 4"], b: ["Gain = 30 × ln(4,74/4,73) ≈ 30 × 0,0021 ≈ **0,06** ; coût = ln(30) ≈ **3,40**. 0,06 ≪ 3,40 → le 4ᵉ coefficient **n'est pas justifié**.", "0,06 < 3,40.", "0.06 < 3.40."] }],
    ["BIC : 78,13 · 72,74 · **56,88** · 60,22 · 63,17 · 64,23 → degré 3 ; d = 6 = sur-apprentissage ; gain 0,06 < coût 3,40.", "d = 3.", "d = 3."],
    [["Choisir le plus petit MSE (d = 6).", "Machi MSE.", "Not the smallest MSE."], ["Oublier le terme K ln(n).", "Pénalité.", "Penalty."]],
    { rubric: [rb(["BIC d = 3 = 56,88", "56,88", "56.88"], 2, "56,88", "56.88", "56,9", "56.9"), rb(["degré 3 retenu", "d = 3", "d = 3"], 2, "degré 3", "d = 3", "d=3"), rb(["sur-apprentissage", "sur-apprentissage", "overfitting"], 1, "sur-apprent", "surapprent", "overfit"), rb(["gain 0,06 < 3,40", "0,06", "0.06"], 1, "0,06", "0.06", "0,063", "0.063")] })
];
const sR2: Section[] = [
  h(["R² : la recette en 4 lignes", "R² : 4 str", "R²: the 4-line recipe"]),
  steps(null, [
    { t: ["1 · Moyenne", "1 · Moyenne", "1 · Mean"], b: ["ȳ = Σ yᵢ / n.", "ȳ.", "ȳ."] },
    { t: ["2 · Erreur totale", "2 · SStot", "2 · SStot"], b: ["SStot = Σ (yᵢ − ȳ)² : l'erreur si l'on prédisait toujours ȳ.", "SStot.", "SStot."] },
    { t: ["3 · Erreur du modèle", "3 · SSres", "3 · SSres"], b: ["SSres = Σ (yᵢ − ŷᵢ)².", "SSres.", "SSres."] },
    { t: ["4 · R²", "4 · R²", "4 · R²"], b: ["R² = 1 − SSres / SStot = part de l'erreur **éliminée** par le modèle.", "R² = 1 − SSres/SStot.", "R² = 1 − SSres/SStot."] }
  ]),
  table([["R²", "R²", "R²"], ["Lecture", "9raya", "Reading"]], [
    ["1", ["parfait : SSres = 0, toutes les prédictions exactes", "parfait", "perfect"]],
    ["0,84 – 0,92", ["bon : le modèle explique 84 à 92 % de la variation (exemples du cours)", "mzyan", "good"]],
    ["0", ["pas mieux que prédire la moyenne", "b7al l-moyenne", "same as the mean"]],
    [["< 0 (sur le test)", "< 0", "< 0"], ["pire que la moyenne : modèle inadapté ou sur-appris", "khayb", "worse than the mean"]]
  ]),
  h(["Régression multiple : forme vectorielle", "Multiple : forme vectorielle", "Multiple regression: vector form"]),
  def(["Ŷ = **Xᵀ · A + b** = X₁A₁ + X₂A₂ + … + XₚAₚ + b. X = [X₁, …, Xₚ] (une ligne du tableau), A = vecteur des poids. Avec 1 variable : une droite ; 2 variables : un **plan** ; plus : un **hyperplan**. Même fonction coût J, même descente de gradient (une dérivée partielle par paramètre).", "Ŷ = Xᵀ·A + b ; plan/hyperplan.", "Ŷ = Xᵀ·A + b; plane/hyperplane."]),
  h(["Régression polynomiale et BIC", "Polynomiale w BIC", "Polynomial regression and BIC"]),
  def(["Degré d : Ŷ = b + a₁X + a₂X² + … + a_dX^d = **Zᵀ·A + b** avec Z = [x, x², …, x^d]. Plus d est grand, plus la courbe est souple… et plus le risque de **sur-apprentissage** est grand. **BIC = n ln(MSE) + K ln(n)** : n ln(MSE) récompense l'ajustement, K ln(n) **pénalise** chaque paramètre. On retient le degré au **BIC minimal**.", "Z = [x, …, x^d] ; BIC min.", "Z = [x, …, x^d]; min BIC."]),
  table([["d", "d", "d"], ["30 ln(MSE)", "30 ln(MSE)", "30 ln(MSE)"], ["K ln(n)", "K ln(n)", "K ln(n)"], ["BIC", "BIC", "BIC"]], [
    ["1", "74,73", "3,40", "78,13"], ["2", "65,94", "6,80", "72,74"], ["3", "46,68", "10,20", "**56,88** (min)"], ["4", "46,62", "13,60", "60,22"], ["5", "46,17", "17,00", "63,17"], ["6", "43,83", "20,40", "64,23"]
  ]),
  tip(["Effet de n : avec le même MSE = 4, n ln(MSE) vaut 13,86 pour n = 10 et 138,6 pour n = 100. Le BIC compare des modèles **sur les mêmes données** ; sa valeur absolue n'a pas de sens.", "BIC kay9arn ghir 3la nefs data.", "Compare BIC on the same data only."]),
  plain(["F darija : **R²** = ch7al mn l-ghalat 7iyyedti mo9arana m3a « ngoul dima l-moyenne ». **BIC** = l-ghalat + thaman dyal kol paramètre zayed. Paramètre jdid khasso yrbe7 ktar mn ln(n), sinon ma yeswach.", "R² = ghalat li t7ayed ; BIC = ghalat + thaman.", "R² = error removed; BIC = error + price."]),
  quiz("mq-72", "mq-73", "mq-74", "mq-75", "mq-76", "mq-77", "mq-78", "mq-79", "mq-80", "mq-81", "mq-82", "mq-83")
];

// =====================================================================================
// m-tp-regression — Section 8 du cours (Python) en détail
// =====================================================================================
setCtx("ml", "m-tp-regression");
const qTp: Question[] = [
  num("mq-84", 1, ["77 employés complets, `test_size=0.20`. Combien d'employés dans le **train** (cours) ?", "77, test 20 %. Ch7al f train ?", "77 rows, 20 % test. Train size?"],
    61, 0, ["Cours : **61** en train (80 %) et **16** en test (20 %) : 0,2 × 77 = 15,4 → scikit-learn arrondit le test **vers le haut** (16), le reste va au train.", "61 / 16.", "61 / 16."],
    { "62": ["scikit-learn arrondit la taille du test vers le haut : 16.", "Test = 16.", "Test = 16."], "16": ["Ça, c'est le test.", "Hada test.", "That is the test."] }, ["sklearn"]),
  single("mq-85", 1, ["`fit` vs `predict` :", "`fit` vs `predict` :", "`fit` vs `predict`:"],
    [["fit = apprendre (trouver a et b) ; predict = utiliser ce qui a été appris, sans réentraîner", "fit = t3allem ; predict = sta3mel", "fit = learn; predict = use"], ["fit = afficher ; predict = apprendre", "fit = affichage", "fit = display"], ["Ce sont des synonymes", "Nefs l-7aja", "Synonyms"]], 0,
    ["« fit = apprendre ; predict = utiliser ce qui a été appris. » Une instruction `fit` remplace le réglage manuel de a et b (la descente de gradient des sections 3–4).", "fit = apprendre.", "fit = learn."], [NO, NO], ["sklearn"]),
  single("mq-86", 1, ["Après `simple.fit(X_tr, y_tr)`, où lit-on **a** et **b** ?", "Fin kanl9aw a w b ?", "Where are a and b?"],
    [["a = simple.coef_[0] ; b = simple.intercept_", "coef_[0] w intercept_", "coef_[0] and intercept_"], ["a = simple.a ; b = simple.b", "simple.a", "simple.a"], ["simple.predict(0)", "predict(0)", "predict(0)"]], 0,
    ["`coef_` = tableau des poids (un par colonne de X) ; `intercept_` = b. Le `_` final indique un attribut **appris** par `fit`.", "coef_ w intercept_.", "coef_ and intercept_."], [NO, ["predict attend un tableau 2D.", "2D.", "Needs 2D input."]], ["sklearn"]),
  num("mq-87", 2, ["Standardisation (cours) : sur le train, μ = 9,62 ans et σ = 4,66 ans. Valeur standardisée de **5,4 ans** (2 décimales) ?", "μ = 9,62, σ = 4,66. z(5,4) ?", "μ = 9.62, σ = 4.66. z(5.4)?"],
    -0.91, 0.01, ["z = (x − μ) / σ = (5,4 − 9,62) / 4,66 = −4,22 / 4,66 ≈ **−0,91** : « 0,91 écart-type **sous** la moyenne ». Âge : (30 − 35,07) / 5,27 ≈ −0,96.", "(5,4 − 9,62)/4,66.", "(5.4 − 9.62)/4.66."],
    { "0.91": ["5,4 < 9,62 : la valeur est négative.", "Saleb.", "Negative."] }, ["standardisation"]),
  single("mq-88", 2, ["Pourquoi `scaler.fit_transform(Xm_tr)` puis seulement `scaler.transform(Xm_te)` ?", "3lach fit_transform f train w transform f test ?", "Why fit_transform on train, transform on test?"],
    [["Le test doit rester des données inconnues : on lui applique l'échelle (μ, σ) apprise sur le train", "Test khasso yb9a majhoul", "Test must stay unseen"], ["transform est plus rapide", "Asra3", "Faster"], ["fit_transform ne marche pas sur un test", "Ma khddamach", "Does not work"]], 0,
    ["Calculer μ et σ sur le test ferait **fuiter** de l'information du test vers le modèle → score trop optimiste. Le salaire **y** reste en DHS (on ne standardise que les X). La standardisation est **facultative** pour `LinearRegression`, utile pour comparer les variables ou pour le polynôme.", "Pas de fuite.", "No leakage."],
    [NO, NO], ["standardisation"]),
  single("mq-89", 2, ["`PolynomialFeatures(degree=2, include_bias=False)` appliqué à la colonne Expérience produit…", "PolynomialFeatures(2) kay3ti…", "PolynomialFeatures(2) gives…"],
    [["deux colonnes : X et X²", "jouj colonnes : X w X²", "two columns: X and X²"], ["une colonne X²", "X² bou7dha", "X² only"], ["trois colonnes 1, X, X²", "1, X, X²", "1, X, X²"]], 0,
    ["`include_bias=False` supprime la colonne de 1 (b est déjà géré par `LinearRegression`). Puis `fit_transform(X_tr)` / `transform(X_te)` et un `LinearRegression` ordinaire.", "X, X² (bla 1).", "X, X² (no 1s)."], [NO, ["La colonne 1 est retirée par include_bias=False.", "include_bias=False.", "Removed by include_bias=False."]], ["polynomiale"]),
  single("mq-90", 2, ["Comparaison simple / multiple / polynomial : quelle règle ?", "Comparaison 3 modèles : 9a3ida ?", "Comparing 3 models: rule?"],
    [["Même jeu de test, mêmes métriques (RMSE plus faible, R² plus élevé)", "Nefs test, nefs métriques", "Same test, same metrics"], ["Choisir le modèle le plus complexe", "Le plus complexe", "The most complex"], ["Comparer sur le train", "F train", "On train"]], 0,
    ["`rmse = mean_squared_error(y_te, pred) ** 0.5` (en DHS, lisible) et `r2_score(y_te, pred)`. « L'amélioration doit se constater sur les données de test » ; on n'apprécie pas un modèle à sa complexité.", "Test, RMSE, R².", "Test, RMSE, R²."], [NO, ["Le train favorise toujours le plus complexe.", "Train kaybghi complexe.", "Train favours complexity."]], ["evaluation"]),
  single("mq-91", 3, ["Dans la boucle BIC du cours, on calcule le MSE sur…", "F boucle BIC, MSE 3la…", "In the BIC loop, MSE is computed on…"],
    [["le train (les données qui ont servi à ajuster)", "train", "train"], ["le test", "test", "test"], ["toutes les données", "kolchi", "all data"]], 0,
    ["« Le BIC se calcule sur les données ayant servi à ajuster » : `n = len(y_tr)`, `mse = mean_squared_error(y_tr, m.predict(Z))`, `bic = n*np.log(mse) + d*np.log(n)` (cours : K = d ; le TP2 prend K = d + 1 en comptant b, ce qui ajoute la même constante ln(n) à tous les degrés → **même degré choisi**). Puis `bic_df['BIC'].idxmin()`.", "BIC f train.", "BIC on train."],
    [["Le test sert uniquement à la comparaison finale.", "Test f lkhr.", "Test is for the final comparison."], NO], ["bic"]),
  order("mq-92", 1, ["Étapes du projet fil rouge (section 8.1) :", "Marahil projet (8.1) :", "Project steps (8.1):"],
    [["read_csv et head / shape", "read_csv", "read_csv"], ["isna().sum() puis dropna()", "dropna", "dropna"], ["scatter : observer la tendance", "scatter", "scatter"], ["train_test_split (80/20, random_state=42)", "split", "split"], ["LinearRegression().fit sur le train", "fit", "fit"], ["predict d'un nouvel employé (8,5 ans)", "predict", "predict"], ["MSE et R² sur le test", "MSE, R²", "MSE, R²"]],
    ["Données → préparer → apprendre → prédire → évaluer : 80 lignes → 77 → 61/16 → fit → predict → MSE/R². « D'abord maîtriser un cycle complet, ensuite enrichir le modèle. »", "Cycle complet.", "Full cycle."], ["demarche"])
];
const exTp: Exercise[] = [
  ex("mx-22", 2, ["Section 8 — Exercice flash et standardisation", "Section 8 — Exercice flash", "Section 8 — Flash exercise"],
    ["1. Exercice flash du cours : pourquoi ne faut-il **ni entraîner le modèle ni calculer les moyennes** sur le jeu de test ?\n2. Premier employé du train : 5,4 ans d'expérience, 30 ans. Sur le train : expérience μ = 9,62, σ = 4,66 ; âge μ = 35,07, σ = 5,27. Calculer les valeurs standardisées et les interpréter.\n3. Écrire les 3 lignes Python qui standardisent train et test correctement.", "Flash : 3lach machi f test ? Standardiser 5,4 ans w 30 ans. Code.", "Flash: why not on test? Standardise 5.4 years and age 30. Code."],
    [["z = (x − μ) / σ.", "z = (x − μ)/σ.", "z = (x − μ)/σ."]],
    [{ t: ["1. Flash", "1. Flash", "1. Flash"], b: ["Le test simule des **données jamais vues**. Si le modèle (ou la moyenne μ du scaler) voit le test, l'information **fuit** : la note finale devient trop optimiste et ne mesure plus la **généralisation**. Le test sert **une seule fois**, à la fin.", "Test = majhoul ; sinon fuite w note kdab.", "Test = unseen; otherwise leakage."] },
     { t: ["2. Calcul", "2. 7sab", "2. Compute"], b: ["Expérience : (5,4 − 9,62) / 4,66 ≈ **−0,91** ; âge : (30 − 35,07) / 5,27 ≈ **−0,96**. Les deux sont un peu moins d'un écart-type **sous** la moyenne : les variables sont maintenant sur la même échelle.", "−0,91 w −0,96.", "−0.91 and −0.96."] },
     { t: ["3. Code", "3. Code", "3. Code"], b: ["`fit_transform` sur le train, `transform` sur le test.", "fit_transform / transform.", "fit_transform / transform."], code: `from sklearn.preprocessing import StandardScaler
scaler = StandardScaler()
Xm_tr_s = scaler.fit_transform(Xm_tr)   # apprend mu et sigma sur le train
Xm_te_s = scaler.transform(Xm_te)       # réutilise la même échelle
print(round(scaler.mean_[0], 2), round(scaler.scale_[0], 2))   # 9.62 4.66` }],
    ["Pas de fuite d'information du test ; z(5,4) ≈ −0,91 ; z(30) ≈ −0,96 ; fit_transform(train) puis transform(test).", "−0,91 ; −0,96.", "−0.91; −0.96."],
    [["scaler.fit_transform(Xm_te) : nouvelle échelle sur le test = fuite.", "fit_transform f test = ghalat.", "fit_transform on test is wrong."]],
    { rubric: [rb(["fuite / données jamais vues", "fuite", "leakage"], 2, "fuite", "jamais vu", "inconnu", "leak", "optimiste"), rb(["−0,91", "−0,91", "−0.91"], 1, "0,91", "0.91"), rb(["−0,96", "−0,96", "−0.96"], 1, "0,96", "0.96"), rb(["transform sur le test", "transform", "transform"], 2, "transform(xm_te", "transform(x_te", "transform(x_test")] })
];
const sTp: Section[] = [
  h(["Section 8 du cours : le projet fil rouge pas à pas", "Section 8 : projet pas à pas", "Section 8: the running project"]),
  table([["Étape", "Marhala", "Step"], ["Code", "Code", "Code"], ["Ce qu'on retient", "Chno ntfakro", "Takeaway"]], [
    ["1 · Charger", "`pd.read_csv(\"employes_ml_demo.csv\")`, `head()`, `shape`", ["80 employés fictifs", "80 employé", "80 employees"]],
    ["2 · Colonnes", "`df.columns.tolist()`", ["X : YearsExperience, Age, Level (1/2/3) ; y : Salary", "X w y", "X and y"]],
    ["3 · Manquants", "`df.isna().sum()`, `df.dropna().copy()`", ["80 → 77 ; dans un vrai projet on étudie aussi l'imputation", "80 → 77", "80 → 77"]],
    ["4 · Observer", "`plt.scatter(df[\"YearsExperience\"], df[\"Salary\"]/1000)`", ["nuage montant : une droite est plausible", "nuage tal3", "rising cloud"]],
    ["5 · Séparer", "`train_test_split(X, y, test_size=0.20, random_state=42)`", ["61 train / 16 test ; random_state = même tirage reproductible", "61 / 16", "61 / 16"]],
    ["6 · Apprendre", "`LinearRegression().fit(X_tr, y_tr)`, `coef_[0]`, `intercept_`", ["fit trouve a, b qui minimisent les erreurs carrées sur le train", "fit = a, b", "fit = a, b"]],
    ["7 · Prédire", "`simple.predict(pd.DataFrame({\"YearsExperience\": [8.5]}))[0]`", ["une estimation, pas un salaire garanti", "ta9dir", "an estimate"]],
    ["8 · Évaluer", "`mean_squared_error(y_te, pred)`, `r2_score(y_te, pred)`", ["enfin, on utilise le test", "f lkhr test", "test at last"]]
  ]),
  code(`import pandas as pd, numpy as np, matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.preprocessing import StandardScaler, PolynomialFeatures
from sklearn.metrics import mean_squared_error, r2_score

df = pd.read_csv("employes_ml_demo.csv").dropna().copy()      # 80 -> 77
y = df["Salary"]

# 8.1 Régression simple
X = df[["YearsExperience"]]
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.20, random_state=42)
simple = LinearRegression().fit(X_tr, y_tr)
pred_simple = simple.predict(X_te)

# 8.2 Variante 1 : régression multiple (même split grâce à random_state=42)
Xm = df[["YearsExperience", "Age", "Level"]]
Xm_tr, Xm_te, ym_tr, ym_te = train_test_split(Xm, y, test_size=0.20, random_state=42)
multi = LinearRegression().fit(Xm_tr, ym_tr)
pred_multi = multi.predict(Xm_te)

# 8.2 Variante 2 : polynôme de degré 2
poly = PolynomialFeatures(degree=2, include_bias=False)
poly_model = LinearRegression().fit(poly.fit_transform(X_tr), y_tr)
pred_poly = poly_model.predict(poly.transform(X_te))

# 8.3 Comparer sur le même test
for nom, pred in {"Simple": pred_simple, "Multiple": pred_multi, "Polynomial": pred_poly}.items():
    print(nom, round(mean_squared_error(y_te, pred) ** 0.5), round(r2_score(y_te, pred), 3))

# 8.3 Choisir le degré avec le BIC (sur le train)
sc = StandardScaler().fit(X_tr); n = len(y_tr); res = []
for d in range(1, 7):
    Z = PolynomialFeatures(d, include_bias=False).fit_transform(sc.transform(X_tr))
    m = LinearRegression().fit(Z, y_tr)
    mse = mean_squared_error(y_tr, m.predict(Z))
    res.append([d, n * np.log(mse) + d * np.log(n)])
bic_df = pd.DataFrame(res, columns=["degre", "BIC"])
print("Meilleur degré :", bic_df.loc[bic_df["BIC"].idxmin(), "degre"])`, "python", ["Le projet complet de la section 8 en un seul script", "Projet kaml f script wa7ed", "The whole section 8 project in one script"]),
  trap(["Trois fautes qui coûtent des points : (1) `df[\"YearsExperience\"]` (Series 1D) au lieu de `df[[\"YearsExperience\"]]` (DataFrame 2D) pour X ; (2) `fit_transform` sur le test ; (3) choisir le degré ou le modèle en regardant le test pendant la mise au point.", "3 akhta2 : 1D, fit_transform f test, ikhtiyar b test.", "Three mistakes: 1D X, fit_transform on test, selecting on test."]),
  table([["Où ?", "Fin ?", "Where?"], ["Train", "Train", "Train"], ["Test", "Test", "Test"]], [
    [["Apprendre a, b (fit)", "fit", "fit"], ["oui", "ah", "yes"], ["jamais", "abadan", "never"]],
    [["Calculer μ, σ (StandardScaler)", "μ, σ", "μ, σ"], ["oui (fit_transform)", "ah", "yes"], ["non : transform seulement", "ghir transform", "transform only"]],
    [["BIC (choix du degré)", "BIC", "BIC"], ["oui", "ah", "yes"], ["non", "la", "no"]],
    [["MSE / RMSE / R² finaux", "Métriques", "Final metrics"], ["non (trop optimiste)", "la", "no"], ["oui, une seule fois", "ah, marra wa7da", "yes, once"]]
  ]),
  quiz("mq-84", "mq-85", "mq-86", "mq-87", "mq-88", "mq-89", "mq-90", "mq-91", "mq-92")
];

// =====================================================================================
// m-knn — compléments
// =====================================================================================
setCtx("ml", "m-knn");
const qKnn: Question[] = [
  num("mq-93", 2, ["Distance euclidienne entre l'iris mystère (2,5 ; 0,75) et le point (1,4 ; 0,2) (2 décimales) ?", "Distance bin (2,5 ; 0,75) w (1,4 ; 0,2) ?", "Distance between (2.5 ; 0.75) and (1.4 ; 0.2)?"],
    1.23, 0.01, ["d = √((2,5 − 1,4)² + (0,75 − 0,2)²) = √(1,21 + 0,3025) = √1,5125 ≈ **1,23** cm.", "√(1,21 + 0,3025).", "√(1.21 + 0.3025)."],
    { "1.51": ["Tu as oublié la racine carrée.", "Nsiti l-jidr.", "Forgot the square root."], "1.65": ["Ce n'est pas la somme des écarts : il faut la racine de la somme des carrés.", "Machi somme.", "Not a plain sum."] }, ["knn"]),
  multi("mq-94", 2, ["Vrai sur le choix de **k** ?", "S7i7 3la ikhtiyar k :", "True about choosing k:"],
    [["Le résultat peut changer quand k change", "Natija tbeddel m3a k", "The result can change with k"], ["Un k trop petit rend la prédiction sensible au bruit", "k sghir = 7assas l bruit", "Small k is noise-sensitive"], ["On fait plusieurs essais pour trouver le meilleur k", "Kanjarrbo bzaf", "Try several k"], ["k doit toujours valoir 1", "k = 1 dima", "k must be 1"]], [0, 1, 2],
    ["TP : « le choix de la valeur de k est important, il faut souvent effectuer plusieurs essais ». Avec 2 classes, on évite un k pair (égalité possible).", "Jarreb k.", "Try k values."],
    [["k = 1 suit le moindre point aberrant.", "k = 1 7assas.", "k = 1 is fragile."]], ["knn"]),
  single("mq-95", 1, ["Dans le TP, `plt.scatter(x[lab==0], y[lab==0], color='g')` trace…", "`x[lab==0]` katrsem…", "`x[lab==0]` plots…"],
    [["uniquement les iris setosa (espèce 0), en vert", "ghir setosa b l-khdar", "only setosa, in green"], ["tous les iris", "kolchi", "all irises"], ["l'iris mystère", "iris mystère", "the mystery iris"]], 0,
    ["`lab == 0` est un **filtre booléen** : on ne garde que les lignes setosa. 1 = versicolor (rouge), 2 = virginica (bleu). L'iris mystère est tracé à part avec `color='k'` (noir) ; `plt.axis('equal')` donne un repère orthonormé.", "Filtre lab == 0.", "Boolean filter."], [NO, ["Le mystère est tracé en noir (k).", "Mystère b k7el.", "Mystery in black."]], ["sklearn"]),
  single("mq-96", 2, ["KNN est-il supervisé ?", "KNN supervisé ?", "Is KNN supervised?"],
    [["Oui : il utilise l'espèce connue (y) de chaque iris du jeu de données", "Ah : kaysta3mel l-espèce (y)", "Yes: uses the known species"], ["Non, c'est du clustering", "La, clustering", "No, it is clustering"], ["Ni l'un ni l'autre", "Hta wa7ed", "Neither"]], 0,
    ["KNN = **classification supervisée** (chapitre 2 du module, avec SVM et arbres). Ne pas confondre avec **k-means** (non supervisé, chapitre 3) : même lettre k, sens différent (k voisins vs k groupes).", "KNN supervisé ; k-means non supervisé.", "KNN supervised; k-means not."],
    [["k-means est le clustering ; KNN a besoin des étiquettes.", "KNN ≠ k-means.", "KNN ≠ k-means."], NO], ["knn"])
];
const exKnn: Exercise[] = [
  ex("mx-23", 2, ["KNN à la main : 5 voisins", "KNN b l-yed", "KNN by hand"],
    ["Iris mystère : longueur 2,5 cm, largeur 0,75 cm. Cinq iris connus :\nA (1,4 ; 0,2) setosa · B (1,9 ; 0,4) setosa · C (3,0 ; 1,1) versicolor · D (1,7 ; 0,5) setosa · E (3,3 ; 1,0) versicolor.\n1. Calculer la distance du mystère à chaque point.\n2. Prédire l'espèce avec k = 1, k = 3 et k = 5.", "5 iris, distances, k = 1, 3, 5.", "5 irises, distances, k = 1, 3, 5."],
    [["d = √((Δlongueur)² + (Δlargeur)²).", "Pythagore.", "Pythagoras."]],
    [{ t: ["1. Distances", "1. Distances", "1. Distances"], b: ["A : √(1,21 + 0,3025) ≈ **1,23** · B : √(0,36 + 0,1225) ≈ **0,69** · C : √(0,25 + 0,1225) ≈ **0,61** · D : √(0,64 + 0,0625) ≈ **0,84** · E : √(0,64 + 0,0625) ≈ **0,84**.", "C 0,61 < B 0,69 < D = E 0,84 < A 1,23.", "C < B < D = E < A."] },
     { t: ["2. k = 1", "k = 1", "k = 1"], b: ["Plus proche : C → **versicolor**.", "versicolor.", "versicolor."] },
     { t: ["2. k = 3", "k = 3", "k = 3"], b: ["C, B, puis D ou E à égalité (0,84) : le résultat dépend du départage → 2 setosa / 1 versicolor si D, 1 / 2 si E. Exemple concret d'**égalité** : il faut une règle (scikit-learn garde l'ordre des données).", "Égalité D/E.", "D/E tie."] },
     { t: ["2. k = 5", "k = 5", "k = 5"], b: ["Tous : 3 setosa (A, B, D) contre 2 versicolor → **setosa**.", "setosa.", "setosa."] }],
    ["Distances 1,23 ; 0,69 ; 0,61 ; 0,84 ; 0,84 ; k = 1 → versicolor ; k = 5 → setosa ; k = 3 dépend du départage D/E.", "k change la réponse.", "k changes the answer."],
    [["Oublier la racine (les classements restent justes, mais les distances sont fausses).", "Jidr.", "Square root."]],
    { rubric: [rb(["distance C ≈ 0,61", "0,61", "0.61"], 1, "0,61", "0.61"), rb(["distance A ≈ 1,23", "1,23", "1.23"], 1, "1,23", "1.23"), rb(["k = 1 versicolor", "k = 1", "k = 1"], 2, "versicolor"), rb(["k = 5 setosa", "k = 5", "k = 5"], 2, "setosa")] })
];
const sKnn: Section[] = [
  h(["Distance et vote, à la main", "Distance w vote b l-yed", "Distance and vote by hand"]),
  def(["Distance euclidienne entre (x₁ ; y₁) et (x₂ ; y₂) : **d = √((x₁ − x₂)² + (y₁ − y₂)²)** (Pythagore). KNN calcule cette distance vers **tous** les points du jeu, garde les k plus petites et fait voter leurs classes.", "d = √(Δx² + Δy²).", "d = √(Δx² + Δy²)."]),
  tip(["KNN mesure des distances : si une variable est en cm et une autre en mm (ou en DHS), la plus grande échelle domine. D'où la **standardisation** (section 8) avant un KNN sur des variables d'unités différentes.", "Standardiser 9bel KNN.", "Standardise before KNN."]),
  quiz("mq-93", "mq-94", "mq-95", "mq-96")
];

// =====================================================================================
// Nouveau chapitre : Série corrigée et synthèse
// =====================================================================================
setCtx("ml", "m-serie");
const qSerie: Question[] = [
  order("mq-97", 2, ["Processus du ML (diapo de synthèse) :", "Processus ML (synthèse) :", "ML process (summary slide):"],
    [["Les données : cible y, variables X, séparer train (80 %) / test (20 %)", "Données", "Data"], ["Le modèle : choisir une forme, ex. ŷ = aX + b", "Modèle", "Model"], ["La fonction coût : mesurer l'erreur (MSE)", "Coût", "Cost"], ["L'entraînement : optimiser (descente de gradient)", "Entraînement", "Training"], ["L'évaluation : R² ou MSE sur le test", "Évaluation", "Evaluation"]],
    ["Données → modèle → coût → optimisation → évaluation. Image du cours : le train sert à « **cuire** » le modèle, le test à « **goûter** » le résultat final.", "Train = cuire ; test = goûter.", "Train = cook; test = taste."], ["synthese"]),
  multi("mq-98", 2, ["Quelles formules sont **justes** ?", "Ina formules s7a7 ?", "Which formulas are **correct**?"],
    [["MSE = (1/n) Σ (yᵢ − ŷᵢ)²", "MSE", "MSE"], ["J(a, b) = 1/(2n) Σ (yᵢ − (a xᵢ + b))²", "J", "J"], ["A ← A − α ∂J/∂A", "Mise à jour", "Update"], ["R² = SSres / SStot", "R² = SSres/SStot", "R² = SSres/SStot"], ["BIC = n ln(MSE) + K ln(n)", "BIC", "BIC"]], [0, 1, 2, 4],
    ["R² = **1 −** SSres / SStot. Les quatre autres sont celles du cours, à connaître par cœur.", "R² = 1 − SSres/SStot.", "R² = 1 − SSres/SStot."],
    [["Il manque « 1 − ».", "Na9es 1 −.", "Missing 1 −."]], ["synthese"]),
  single("mq-99", 3, ["Un camarade obtient MSE train = 0 et R² test = 0,35 avec un polynôme de degré 6. Diagnostic et remède ?", "MSE train = 0, R² test = 0,35 (degré 6) :", "Train MSE 0, test R² 0.35 (degree 6):"],
    [["Sur-apprentissage : réduire le degré en choisissant celui qui minimise le BIC sur le train", "Sur-apprentissage : n9ess degré b BIC", "Overfitting: lower the degree via BIC"], ["Sous-apprentissage : augmenter le degré", "Zid degré", "Underfitting: raise degree"], ["Tout va bien", "Kolchi mzyan", "All fine"]], 0,
    ["Erreur nulle sur ce qu'il a vu, mauvais sur le nouveau = l'étudiant qui **apprend par cœur**. Le BIC pénalise les coefficients en trop ; la décision finale se vérifie sur le test.", "Sur-apprentissage → BIC.", "Overfitting → BIC."],
    [["Le train est parfait : ce n'est pas du sous-apprentissage.", "Machi sous.", "Not underfitting."], NO], ["synthese"])
];
export const serieChapter: Chapter = {
  id: "m-serie", module: "ml", order: 6,
  title: L(["Série corrigée du chapitre 1 et synthèse", "Série corrigée w synthèse dyal fasl 1", "Chapter 1 worked exercises and summary"]),
  summary: L(["Tous les exercices des diapos (1.1 à 7.2 et l'exercice flash) avec les résultats à retrouver, la fiche des formules, le processus du ML en 5 étapes, la méthode de rédaction et un examen blanc.", "Ga3 exercices m-corrigin, formules, processus, examen blanc.", "All slide exercises with answers, formula sheet, 5-step process, mock exam."]),
  estimatedMinutes: 45,
  sections: [
    key(["Cette page rassemble **toutes les réponses chiffrées** des exercices du chapitre 1. Faites d'abord chaque exercice dans son chapitre (bouton « Exercices », correction pas à pas et barème), puis vérifiez ici. Tous les nombres ont été recalculés.", "Dir l-exercice f chapitre dyalo, w verifi hna.", "Solve in each chapter, check here."]),
    h(["Fiche formules", "Fiche formules", "Formula sheet"]),
    table([["Notion", "Notion", "Concept"], ["Formule", "Formule", "Formula"], ["À retenir", "Ntfakro", "Remember"]], [
      [["Régression simple", "Simple", "Simple"], "ŷ = aX + b", ["a = pente, b = valeur en X = 0", "a pente, b X = 0", "a slope, b intercept"]],
      [["Résidu", "Résidu", "Residual"], "rᵢ = yᵢ − ŷᵢ", ["réel − prédit ; la somme peut être 0 et tromper", "y − ŷ", "y − ŷ"]],
      ["MSE", "(1/n) Σ (yᵢ − ŷᵢ)²", ["en unité² (DHS²) ; RMSE = √MSE en DHS", "unité²", "unit²"]],
      [["Coût", "Coût", "Cost"], "J(a, b) = 1/(2n) Σ (yᵢ − (a xᵢ + b))²", ["J = MSE / 2 ; forme de bol", "J = MSE/2", "J = MSE/2"]],
      [["Gradient", "Gradient", "Gradient"], "A ← A − α ∂J/∂A ; B ← B − α ∂J/∂B", ["opposé à la dérivée ; α = taille du pas", "3eks dérivée", "against the derivative"]],
      ["R²", "1 − SSres / SStot", ["SStot = Σ (yᵢ − ȳ)² ; SSres = Σ (yᵢ − ŷᵢ)²", "1 − SSres/SStot", "1 − SSres/SStot"]],
      [["Multiple", "Multiple", "Multiple"], "ŷ = Xᵀ·A + b", ["p variables → p + 1 paramètres", "p + 1", "p + 1"]],
      [["Polynomiale", "Polynomiale", "Polynomial"], "ŷ = Zᵀ·A + b, Z = [x, x², …, x^d]", ["linéaire en ses paramètres", "linéaire f paramètres", "linear in parameters"]],
      ["BIC", "n ln(MSE) + K ln(n)", ["minimiser ; sur le train", "min, train", "minimise, on train"]],
      [["Standardisation", "Standardisation", "Standardisation"], "z = (x − μ) / σ", ["μ, σ appris sur le train", "μ, σ mn train", "μ, σ from train"]]
    ]),
    h(["Réponses des exercices 1.1 à 4.2", "Ajwiba 1.1 → 4.2", "Answers 1.1 to 4.2"]),
    table([["Exercice", "Exercice", "Exercise"], ["Résultat", "Natija", "Result"]], [
      ["1.1", ["a régression · b classification · c non supervisé · d régression · e classification", "a reg, b class, c clustering, d reg, e class", "a reg, b class, c clustering, d reg, e class"]],
      ["1.2", ["ligne = exemple ; X = surface, pièces, quartier ; y = prix ; 1–3 étiquetées, 4 non ; régression ; y − ŷ = −150 (surestimation de 150 000 DHS)", "exemple ; régression ; −150", "example; regression; −150"]],
      ["2.1", ["a = 6 000, b = 30 000 ; 57 000 DHS (4,5 ans) et 90 000 DHS (10 ans) ; b = 35 000 → +5 000 parallèle ; a = 0 → horizontale", "57 000 ; 90 000", "57,000; 90,000"]],
      ["2.2", ["D₁ : 45 500 et 91 500 ; D₂ : 38 700 et 103 100 → D₂ plus proche ; D₁ coupe l'axe plus haut", "D₂", "D₂"]],
      ["3.1", ["résidus 1, −1, 0 (somme 0) ; Σ² = 2 ; MSE ≈ 0,67 ; J = 0,33 = MSE/2", "MSE 0,67 ; J 0,33", "MSE 0.67; J 0.33"]],
      ["3.2", ["J(M₂) = 0,25 ; J(M₁) ≈ 0,33 ; J(M₃) = 1,5 → M₂ > M₁ > M₃ ; minimum (1,5 ; 0)", "M₂ ; (1,5 ; 0)", "M₂; (1.5 ; 0)"]],
      ["4.1", ["α = 0,1 : A₁ = 2,4, B₁ = 0,7 ; α = 1 : A₁ = 6, B₁ = −2", "2,4 ; 0,7 ; 6 ; −2", "2.4; 0.7; 6; −2"]],
      ["4.2", ["A* = 5 ; α = 0,25 : 3, 4, 4,5 (J = 4, 1, 0,25) ; α = 1 : 9, 1, 9 (J = 16, oscillation)", "converge / oscille", "converges / oscillates"]]
    ]),
    h(["Réponses des exercices 5.1 à 7.2 et flash", "Ajwiba 5.1 → 7.2", "Answers 5.1 to 7.2"]),
    table([["Exercice", "Exercice", "Exercise"], ["Résultat", "Natija", "Result"]], [
      ["5.1", ["ȳ = 50 ; SStot = 2 600 ; SSres = 200 ; erreur éliminée 2 400 ; R² ≈ 92,3 %", "92,3 %", "92.3 %"]],
      ["6.1", ["3 variables, cible Salaire ; X³ = [5, 28, 2] ; X₂⁵ = 35 ; X₃⁸ = 3 ; X₁ = [1, 3, 5, …, 15]", "X³ = [5, 28, 2]", "X³ = [5, 28, 2]"]],
      ["6.2", ["Ŷ = 38 000 DHS ; a₃ : +3 000 par niveau ; a₂ : −1 000 par an d'âge, autres variables fixes ; 4 paramètres", "38 000", "38,000"]],
      ["7.1", ["degré 3, 4 paramètres ; Ŷ(2) = 5 ; Ŷ(−1) = 0,5 ; Ŷ(0) = 2 = b ; linéaire en ses paramètres", "5 ; 0,5 ; 2", "5; 0.5; 2"]],
      ["7.2", ["BIC 78,13 · 72,74 · 56,88 · 60,22 · 63,17 · 64,23 → degré 3 ; gain 3 → 4 ≈ 0,06 < 3,40", "d = 3", "d = 3"]],
      ["Flash (8)", ["le test doit rester inconnu : sinon fuite d'information et score trop optimiste", "test majhoul", "test stays unseen"]]
    ]),
    h(["Méthode de rédaction à l'examen", "Kifach tktb f l-examen", "How to write it up in the exam"]),
    steps(null, [
      { t: ["1 · Formule", "1 · Formule", "1 · Formula"], b: ["Écrire la formule générale (ex. R² = 1 − SSres / SStot) avant tout chiffre.", "Kteb l-formule lwla.", "Write the formula first."] },
      { t: ["2 · Tableau", "2 · Tableau", "2 · Table"], b: ["Poser le tableau X | y | ŷ | r | r² : les points de méthode sont souvent donnés même si le calcul final est faux.", "Tableau.", "Table."] },
      { t: ["3 · Résultat", "3 · Natija", "3 · Result"], b: ["Encadrer le résultat avec son unité (DHS, DHS², %, sans unité pour R²).", "Unité.", "Unit."] },
      { t: ["4 · Phrase", "4 · Jomla", "4 · Sentence"], b: ["Une phrase d'interprétation : « le modèle explique 92 % de la variation », « α trop grand → oscillation ».", "Jomla dyal tafsir.", "One interpreting sentence."] }
    ]),
    h(["Examen blanc (questions mélangées)", "Examen blanc", "Mock exam"]),
    quiz("mq-02", "mq-56", "mq-13", "mq-64", "mq-67", "mq-69", "mq-73", "mq-75", "mq-22", "mq-80", "mq-82", "mq-87", "mq-91", "mq-93", "mq-97", "mq-98", "mq-99")
  ],
  keyPoints: [
    ["Toujours : formule → tableau → résultat avec unité → interprétation.", "Formule, tableau, natija, tafsir.", "Formula, table, result, interpretation."],
    ["Résultats clés : MSE 0,67 / J 0,33 (3.1), M₂ meilleur (3.2), R² 92,3 % (5.1), Ŷ 38 000 (6.2), degré 3 (7.2).", "Natayij mouhimma.", "Key results."],
    ["Train pour apprendre et choisir ; test une seule fois pour noter.", "Train / test.", "Train / test."]
  ].map((k) => L(k as T3))
};

// =====================================================================================
// Flashcards et référence
// =====================================================================================
setCtx("ml", "m-simple");
const fcSimple: Flashcard[] = [
  fc("fc-ml-1", ["Rôle de a et de b dans ŷ = aX + b ?", "Dawr a w b ?", "Role of a and b?"], ["a = pente (variation de ŷ quand X augmente de 1) ; b = valeur de ŷ pour X = 0 (translation verticale).", "a = mayl ; b = X = 0.", "a = slope; b = value at X = 0."]),
  fc("fc-ml-2", ["Pourquoi mettre les résidus au carré ?", "3lach carré ?", "Why square residuals?"], ["Pour que les erreurs + et − ne s'annulent pas, et pour pénaliser fortement les grandes erreurs.", "Bach ma yt7ayydoch.", "So they do not cancel."]),
  fc("fc-ml-3", ["J(a, b) et MSE ?", "J w MSE ?", "J vs MSE?"], ["J = 1/(2n) Σ r² = MSE / 2 ; le ½ simplifie la dérivée.", "J = MSE/2.", "J = MSE/2."]),
  fc("fc-ml-4", ["Effet d'un α trop grand / trop petit ?", "α kbir / sghir ?", "α too big / small?"], ["Trop grand : dépasse le minimum, oscille, diverge. Trop petit : convergence très lente.", "Kbir ysauté ; sghir bti2.", "Big overshoots; small is slow."])
];
setCtx("ml", "m-r2-bic");
const fcR2: Flashcard[] = [
  fc("fc-ml-5", ["Formule et sens du R² ?", "R² ?", "R²?"], ["R² = 1 − SSres / SStot : part de la variation de y expliquée par le modèle (1 parfait, 0 = la moyenne).", "1 − SSres/SStot.", "1 − SSres/SStot."]),
  fc("fc-ml-6", ["Lire Xᵢʲ ?", "Xᵢʲ ?", "Xᵢʲ?"], ["Indice i = variable (colonne), exposant j = cas (ligne). X₂⁵ = âge du 5ᵉ cas.", "i colonne, j ligne.", "i column, j row."]),
  fc("fc-ml-7", ["Pourquoi la régression polynomiale est-elle « linéaire » ?", "3lach linéaire ?", "Why linear?"], ["Elle est linéaire en ses paramètres : ŷ = Zᵀ·A + b avec Z = [x, x², …].", "Linéaire f paramètres.", "Linear in the parameters."]),
  fc("fc-ml-8", ["BIC : formule et règle ?", "BIC ?", "BIC?"], ["BIC = n ln(MSE) + K ln(n) ; on garde le modèle au BIC minimal (calculé sur le train).", "Min BIC.", "Min BIC."])
];
setCtx("ml", "m-tp-regression");
const fcTp: Flashcard[] = [
  fc("fc-ml-9", ["fit vs predict ?", "fit vs predict ?", "fit vs predict?"], ["fit = apprendre les paramètres sur le train ; predict = appliquer le modèle appris, sans réentraîner.", "fit t3allem ; predict sta3mel.", "fit learns; predict applies."]),
  fc("fc-ml-10", ["StandardScaler : où fit, où transform ?", "Scaler ?", "Scaler?"], ["fit_transform sur le train ; transform seulement sur le test (pas de fuite).", "Train fit ; test transform.", "Fit train; transform test."]),
  fc("fc-ml-11", ["X doit être 1D ou 2D pour scikit-learn ?", "X 1D wla 2D ?", "X 1D or 2D?"], ["2D : df[[\"YearsExperience\"]] (doubles crochets). y peut être 1D : df[\"Salary\"].", "2D.", "2D."])
];
setCtx("ml", "m-knn");
const fcKnn: Flashcard[] = [
  fc("fc-ml-12", ["KNN en 3 étapes ?", "KNN f 3 marahil ?", "KNN in 3 steps?"], ["Distances à tous les points → garder les k plus proches → vote majoritaire.", "Distance, k, vote.", "Distance, k, vote."])
];
export const serieFlashcards: Flashcard[] = [...fcSimple, ...fcR2, ...fcTp, ...fcKnn];

setCtx("ml", "m-r2-bic");
const refR2 = [ref("r-mq-4", "ŷ = Xᵀ·A + b · Z = [x, x², …, x^d] · p variables → p + 1 paramètres", ["Multiple et polynomiale", "Multiple, polynomiale", "Multiple and polynomial"])];
setCtx("ml", "m-tp-regression");
const refTp = [
  ref("r-mq-5", "StandardScaler().fit_transform(X_tr) · .transform(X_te) · z = (x − μ)/σ", ["Standardisation", "Standardisation", "Standardisation"]),
  ref("r-mq-6", "PolynomialFeatures(degree=d, include_bias=False).fit_transform(X_tr)", ["Colonnes X, X², …", "X, X²", "X, X² columns"]),
  ref("r-mq-7", "mean_squared_error(y_te, pred) ** 0.5 · r2_score(y_te, pred)", ["RMSE et R² sur test", "RMSE, R²", "RMSE and R² on test"])
];
setCtx("ml", "m-knn");
const refKnn = [ref("r-mq-8", "KNeighborsClassifier(n_neighbors=k).fit(list(zip(x, y)), lab).predict([[l, w]])[0]", ["KNN scikit-learn", "KNN", "KNN"])];
export const serieReference: RefEntry[] = [...refR2, ...refTp, ...refKnn];

export const serieQuestions: Question[] = [...qIntro, ...qSimple, ...qR2, ...qTp, ...qKnn, ...qSerie];
export const serieExercises: Exercise[] = [...exIntro, ...exSimple, ...exR2, ...exTp, ...exKnn];
export const extraSections: Record<string, Section[]> = {
  "m-intro": sIntro, "m-simple": sSimple, "m-r2-bic": sR2, "m-tp-regression": sTp, "m-knn": sKnn
};
