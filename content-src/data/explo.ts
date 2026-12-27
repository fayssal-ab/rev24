import { setCtx, L, h, p, key, plain, trap, table, demo, quiz, single, num, ex, ref } from '../lib';
import type { Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';

/** Chapter 3 is missing on the Drive (its title is unknown): this one covers what sits between cleaning (2) and visualisation (4). Outputs come from running the code. */
type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
setCtx('data', 'd-explo');
export const questions: Question[] = [
  single('dx-01', 1, ["Moyenne 11,75 et médiane 11,5 : que dire ?", "Moyenne 11,75 w médiane 11,5 : chno ?", 'Mean 11.75 and median 11.5: what does it say?'], [["la distribution est à peu près symétrique", "ta9riban symétrique", 'roughly symmetric distribution'], ["il y a de grandes valeurs extrêmes", "valeurs extrêmes kbar", 'large outliers'], ["les données sont fausses", "data ghalta", 'the data is wrong']], 0, ["Moyenne ≫ médiane annoncerait une queue à droite.", "Moyenne ≫ médiane = queue 3la limen.", 'Mean ≫ median would mean a right tail.'], [["La moyenne serait tirée loin de la médiane.", "Moyenne kante tb3ed.", 'The mean would be pulled away.'], NO], ['resume']),
  single('dx-02', 2, ["Corrélation de 0,99 entre heures et note. Peut-on dire que réviser **cause** la bonne note ?", "Corrélation 0,99. Wach révision **sabab** dyal note ?", 'Correlation 0.99 between hours and grade. Does studying **cause** the grade?'], [["non, la corrélation seule ne le prouve pas", "la, corrélation bo7dha ma katbetch", 'no, correlation alone does not prove it'], ["oui, elle est presque 1", "ah", 'yes, it is nearly 1'], ["oui si n > 5", "ah ila n > 5", 'yes if n > 5']], 0, ["C'est plausible, mais une autre variable peut agir sur les deux.", "Ymken, walakin variable khra t9der t2etter f bjouj.", 'Plausible, but a third variable may drive both.'], [NO, NO], ['correlation']),
  single('dx-03', 2, ["Quand préférer Spearman à Pearson ?", "Imta Spearman 3la Pearson ?", 'When is Spearman preferred to Pearson?'], [["relation croissante mais pas droite, ou valeurs extrêmes", "relation kattla3 walakin machi droite", 'increasing but not straight, or outliers'], ["données toujours normales", "data normale", 'always-normal data'], ["variables qualitatives sans ordre", "qualitatives bla ordre", 'unordered categories']], 0, ["Spearman travaille sur les **rangs**.", "Spearman 3la **rangs**.", 'Spearman uses **ranks**.'], [["Pearson convient alors.", "Pearson mezyan.", 'Pearson is fine there.'], ["Il faut un tableau croisé.", "Tableau croisé.", 'Use a crosstab.']], ['correlation']),
  num('dx-04', 2, ["Q1 = 8,75 et Q3 = 14,75. Borne haute de Tukey ?", "Q1 = 8,75, Q3 = 14,75. Borne haute ?", 'Q1 = 8.75, Q3 = 14.75. Tukey upper fence?'], 23.75, 0.01, ["14,75 + 1,5 × 6 = **23,75** : aucune note n'est aberrante.", "14,75 + 1,5 × 6 = **23,75**.", '14.75 + 1.5 × 6 = **23.75**.'], {}, ['resume'])
];
const DF = `import pandas as pd

df = pd.DataFrame({
    "groupe":  ["G21","G21","G21","G22","G22","G22","G22","G21"],
    "heures":  [2, 5, 8, 3, 6, 9, 1, 4],
    "absences":[6, 3, 0, 5, 2, 1, 8, 4],
    "note":    [8, 12, 17, 9, 14, 18, 5, 11]})
print(df.describe().round(2))`;
export const chapter: Chapter = {
  id: 'd-explo', module: 'data', order: 4.5, title: L(['Chap 3 — Analyse exploratoire (résumer, regrouper, corréler)', 'Fasl 3 — Analyse exploratoire (résumé, groupes, corrélation)', 'Ch. 3 — Exploratory analysis (summarise, group, correlate)']),
  summary: L(["Entre le nettoyage et la visualisation : comprendre un tableau avec describe, groupby, crosstab et corr.", "Bin nettoyage w visualisation : fhem tableau b describe, groupby, crosstab, corr.", 'Between cleaning and plotting: understand a table with describe, groupby, crosstab and corr.']), estimatedMinutes: 35,
  sections: [
    key(["Explorer = 3 questions dans l'ordre : **une** variable (comment est-elle ?), **deux** variables (sont-elles liées ?), des **groupes** (sont-ils différents ?).", "Exploration = 3 as2ila : variable **wa7da**, **jouj** variables, **groupes**.", 'Exploring = 3 questions in order: **one** variable, **two** variables, **groups**.']),
    p(["Le chapitre 3 du prof n'est pas sur le Drive et son titre n'est pas connu. Celui-ci est une proposition du groupe ; il sera remplacé par le vrai cours.", "Fasl 3 dyal prof ma kaynch f Drive w ma 3refnach smiyto. Hada iqtira7 dyal groupe, w ghadi ytbeddel b l-cours l-7a9i9i.", "The professor's chapter 3 is not on the Drive and its title is unknown. This is the group's proposal, to be replaced by the real course."]),
    h(["1. Une variable à la fois", "1. Variable b variable", '1. One variable at a time']),
    demo(['Résumer', 'Résumé', 'Summarise'], DF, `       heures  absences   note
count    8.00      8.00   8.00
mean     4.75      3.62  11.75
std      2.82      2.67   4.46
min      1.00      0.00   5.00
25%      2.75      1.75   8.75
50%      4.50      3.50  11.50
75%      6.50      5.25  14.75
max      9.00      8.00  18.00`),
    table([['Je regarde', 'Kanchouf', 'I look at'], ['Pour savoir', 'Bach n3ref', 'To know']], [['`count`', ["s'il manque des valeurs", 'wach na9sin valeurs', 'if values are missing']], [['`mean` et `50%`', '`mean` w `50%`', '`mean` and `50%`'], ['si c\'est symétrique', 'wach symétrique', 'if it is symmetric']], ['`std`', ['si les valeurs sont dispersées', 'wach mferr9in', 'how spread out it is']], [['`min` et `max`', '`min` w `max`', '`min` and `max`'], ['une erreur de saisie (note = 170 ?)', 'ghalta saisie (note = 170 ?)', 'a typing error (grade = 170?)']]]),
    p(["Pour une variable en catégories : `df[\"groupe\"].value_counts()`, avec `normalize=True` pour les proportions.", "Catégories : `value_counts()`, `normalize=True` l proportions.", 'For categories: `df["groupe"].value_counts()`, with `normalize=True` for proportions.']),
    h(["2. Comparer des groupes", "2. 9aren groupes", '2. Compare groups']),
    demo(['groupby et agg', 'groupby w agg', 'groupby and agg'], `print(df.groupby("groupe").agg(
    effectif=("note", "size"), moyenne=("note", "mean"), maxi=("note", "max")).round(2))`, `        effectif  moyenne  maxi
groupe                         
G21            4     12.0    17
G22            4     11.5    18`, { note: ["Un écart de 0,5 sur 4 étudiants ne prouve rien : c'est le travail du chapitre 5 (tests).", "Far9 0,5 3la 4 tollab ma kaybet walou : fasl 5 (tests).", 'A 0.5 gap over 4 students proves nothing: that is chapter 5 (tests).'] }),
    plain(["groupby = trier le linge par couleur, laver chaque tas, puis ranger un résultat par tas : **séparer, calculer, réunir**.", "groupby = kat9sem 7wayej b lloun, katghsel kol tas : **9sem, 7seb, jme3**.", 'groupby = sort laundry by colour, wash each pile: **split, apply, combine**.']),
    demo(['Découper en classes et croiser', 'Classes w tableau croisé', 'Bin and cross-tabulate'], `df["mention"] = pd.cut(df["note"], [0, 10, 14, 20], right=False,
                       labels=["non", "passable", "bien"])
print(pd.crosstab(df["groupe"], df["mention"]))`, `mention  non  passable  bien
groupe                      
G21        1         2     1
G22        2         0     2`, { note: ["`right=False` : 10 compte dans [10, 14). G22 est coupé en deux, sa moyenne le cachait. Attention, une note de 20 serait exclue : mets 20.1 comme dernière borne.", "`right=False` : 10 f [10, 14). G22 m9soum 3la jouj, moyenne kante mkhebbyah. Note 20 ghadi tkhrej : dir 20.1.", '`right=False`: 10 falls in [10, 14). G22 is split in two, which its mean hid. A grade of 20 would be excluded: use 20.1 as the last edge.'] }),
    h(["3. Relier deux variables", "3. Rbet jouj variables", '3. Relate two variables']),
    demo(['Matrice de corrélation', 'Matrice de corrélation', 'Correlation matrix'], `print(df[["heures", "absences", "note"]].corr().round(2))`, `          heures  absences  note
heures      1.00     -0.96  0.99
absences   -0.96      1.00 -0.98
note        0.99     -0.98  1.00`),
    demo(['Pearson ou Spearman ?', 'Pearson wla Spearman ?', 'Pearson or Spearman?'], `x = pd.Series([1, 2, 3, 4, 5, 6])
print(x.corr(x**3).round(3), x.corr(x**3, method="spearman").round(3))`, '0.938 1.0', { note: ["La relation est parfaite mais courbe : seul Spearman le voit.", "Relation kamla walakin courbe : ghir Spearman kaychoufha.", 'The relation is perfect but curved: only Spearman sees it.'] }),
    table([['Variables', 'Variables', 'Variables'], ['Outil', 'Outil', 'Tool']], [[['nombre × nombre', 'ra9m × ra9m', 'number × number'], ['corrélation, nuage de points', 'corrélation, nuage', 'correlation, scatter plot']], [['catégorie × nombre', 'catégorie × ra9m', 'category × number'], ['groupby, boîtes à moustaches', 'groupby, boxplot', 'groupby, box plots']], [['catégorie × catégorie', 'catégorie × catégorie', 'category × category'], ['crosstab, test du χ²', 'crosstab, χ²', 'crosstab, χ² test']]]),
    trap(["Corrélation nulle ne veut pas dire « aucun lien » : une relation en U donne 0. **Trace toujours** le nuage (chapitre 4).", "Corrélation 0 machi « bla 3ala9a » : forme U = 0. **Dima rsem** nuage.", 'Zero correlation does not mean "no link": a U shape gives 0. **Always plot** it.']),
    quiz('dx-01', 'dx-02', 'dx-03', 'dx-04')
  ],
  keyPoints: ([["describe, puis groupby, puis corr.", "describe, groupby, corr.", 'describe, then groupby, then corr.'], ["Une moyenne peut cacher deux groupes.", "Moyenne t9der tkhebbi jouj groupes.", 'A mean can hide two groups.'], ["Corrélation ≠ cause.", "Corrélation ≠ sabab.", 'Correlation ≠ cause.']] as T3[]).map(L)
};
export const exercises: Exercise[] = [ex('dx-x1', 2, ["Explorer un tableau inconnu", "Exploration dyal tableau", 'Explore an unknown table'], ["Avec le tableau du cours, trouve : la note médiane par groupe, l'étudiant le plus absent, et la corrélation entre absences et note. Écris une phrase d'interprétation.", "B tableau dyal l-cours : médiane par groupe, chkoun l-ktar absences, corrélation absences/note. Jomla wa7da.", 'With the course table find: median grade per group, the most absent student, and the absences/grade correlation. Write one sentence.'], [["groupby(...).median(), idxmax(), corr().", "median(), idxmax(), corr().", 'groupby(...).median(), idxmax(), corr().']], [{ t: ['Code', 'Code', 'Code'], b: ["`loc[idxmax()]` donne la ligne entière.", "`loc[idxmax()]` = ster kaml.", '`loc[idxmax()]` returns the full row.'], code: 'print(df.groupby("groupe")["note"].median())\nprint(df.loc[df["absences"].idxmax()])\nprint(df["absences"].corr(df["note"]).round(2))' }], ["Médianes : G21 = 11,5 et G22 = 11,5. Le plus absent : 8 absences, note 5. Corrélation −0,98 : plus d'absences, note plus basse, sans prouver la cause.", "G21 = 11,5, G22 = 11,5. 8 absences → note 5. Corrélation −0,98.", 'Medians: G21 = 11.5, G22 = 11.5. Most absent: 8 absences, grade 5. Correlation −0.98: more absences go with lower grades, without proving cause.'], [["Conclure « les absences causent la mauvaise note ».", "Tgoul « sabab ».", 'Concluding "absences cause bad grades".']])];
export const flashcards = [];
export const reference: RefEntry[] = [ref('r-dx-1', 'df.groupby("g").agg(m=("note", "mean"))', ['Résumé par groupe', 'Résumé b groupe', 'Summary per group']), ref('r-dx-2', 'pd.crosstab(df.a, df.b) · pd.cut(s, bornes)', ['Tableau croisé, classes', 'Tableau croisé', 'Crosstab, bins'])];
