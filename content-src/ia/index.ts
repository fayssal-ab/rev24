import { setCtx, L, h, p, def, tip, trap, exam, key, table, code, steps, quiz, single, multi, num, order, ex, ref } from '../lib';
import type { Module, Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';

/**
 * Introduction et éthique de l'IA — rewritten from cours/ia/: Chap 1 (définitions, AI Act, histoire, tendances,
 * théories morales) + TD, Chap 2 (espace d'états, BFS/DFS, GBFS/A*, TSP, algorithme génétique, ML/DL),
 * Chap 3 (RGPD, loi 09-08) and Chap 4 (éthique : gouvernance, bulles, explicabilité, deepfakes, autonomie).
 */

type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
const chap = (id: string, order: number, title: T3, summary: T3, minutes: number, sections: Chapter['sections'], keyPoints: T3[]): Chapter => ({
  id, module: 'ia', order, title: L(title), summary: L(summary), estimatedMinutes: minutes, sections, keyPoints: keyPoints.map(L)
});

// =====================================================================================
// 1. Introduction à l'IA
// =====================================================================================
setCtx('ia', 'i-intro');
const q1: Question[] = [
  multi('iq-01', 1, ['Lesquels utilisent de l\'IA ?', 'Chkoun fihom IA ?', 'Which use AI?'],
    [['Recommandations Netflix', 'Netflix', 'Netflix recommendations'], ['Déverrouillage par le visage', 'Face unlock', 'Face unlock'], ['Filtre anti-spam qui apprend', 'Anti-spam', 'Learning spam filter'], ['Une calculatrice', 'Calculatrice', 'A calculator'], ['Un thermostat « si T < 19 °C alors chauffer »', 'Thermostat règle fixe', 'Fixed-rule thermostat']], [0, 1, 2],
    ['Test en 2 questions : produit-il seul ses résultats sans règle écrite pour chaque cas ? Ses résultats viennent-ils de ce qu\'il a appris des données ? Calculatrice et thermostat programmable appliquent des **règles fixes**.', 'Règles fixes = machi IA.', 'Fixed rules are not AI.'],
    [['Opérations définies à l\'avance.', 'Règles fixes.', 'Fixed operations.'], ['Règle écrite à la main.', 'Règle b yed.', 'Hand-written rule.']], ['definition']),
  single('iq-02', 2, ['Critère **central** de la définition légale d\'un système d\'IA (AI Act, art. 3) :', 'Critère **central** f AI Act :', 'Central criterion of the AI Act definition:'],
    [['il **déduit**, à partir des données d\'entrée, la manière de générer des résultats', 'kaydéduit mn data', 'it infers how to generate outputs'], ['il obéit à des règles programmées', 'kayobéi l règles', 'it obeys programmed rules'], ['il comprend le langage humain', 'kayfhem', 'it understands language']], 0,
    ['Système automatisé, **niveaux d\'autonomie**, **capacité d\'adaptation** possible après déploiement, et qui **déduit** comment produire prédictions, contenus, recommandations ou décisions.', 'Autonomie, adaptation, déduit.', 'Autonomy, adaptiveness, infers.'],
    [['« Programmation » et « obéissance » sont les pièges.', 'Pièges.', 'Traps.'], ['L\'IA ne comprend pas au sens humain.', 'Ma kat fhemch.', 'It does not understand.']], ['aiact']),
  single('iq-03', 1, ['« ChatGPT est une IA forte (AGI). »', '« ChatGPT = IA forte. »', '"ChatGPT is strong AI (AGI)."'],
    [['Faux : c\'est une IA faible, spécialisée dans la prédiction de tokens', 'Ghalat : IA faible', 'False: narrow AI'], ['Vrai', 'S7i7', 'True']], 0,
    ['Toute l\'IA actuelle est **faible** (étroite) — « faible » ≠ peu performante (AlphaGo bat les champions de go). **IA forte/AGI** : hypothétique. **Superintelligence** : spéculative (Bostrom, 2014).', 'IA faible.', 'Narrow AI.'], [NO], ['types']),
  single('iq-04', 2, ['Approche **connexionniste** :', 'Approche **connexionniste** :', '**Connectionist** approach:'],
    [['connaissance apprise depuis les données et répartie dans les poids d\'un réseau de neurones', 'apprise f poids', 'learned, stored in weights'], ['règles logiques « si… alors… » écrites par des experts', 'règles experts', 'expert rules'], ['IA forte', 'IA forte', 'strong AI']], 0,
    ['**Symbolique** : symboles et règles (systèmes experts, MYCIN) → explicable mais rigide. **Connexionniste** : deep learning, LLM → robuste mais « boîte noire ». **Hybride** (neuro-symbolique) : AlphaGo, LLM + moteur de règles.', 'Symbolique vs connexionniste.', 'Symbolic vs connectionist.'],
    [['Ça, c\'est symbolique.', 'Symbolique.', 'Symbolic.'], ['Ambition ≠ approche.', 'Machi nefs l mi7wer.', 'Different axis.']], ['approches']),
  order('iq-05', 2, ['Remets ces jalons dans l\'ordre :', 'Rtteb :', 'Order these milestones:'],
    [['1950 Test de Turing', '1950 Turing', '1950 Turing'], ['1956 Dartmouth (naissance du terme « IA »)', '1956 Dartmouth', '1956 Dartmouth'], ['1986 Rétropropagation', '1986 Rétropropagation', '1986 Backprop'], ['1997 Deep Blue bat Kasparov', '1997 Deep Blue', '1997 Deep Blue'], ['2012 AlexNet', '2012 AlexNet', '2012 AlexNet'], ['2017 Transformers', '2017 Transformers', '2017 Transformers'], ['2022 ChatGPT', '2022 ChatGPT', '2022 ChatGPT']],
    ['Avec deux **hivers** : ≈ 1974–1980 (limites du perceptron, rapport Lighthill) et ≈ 1987–1993 (fin des machines LISP, systèmes experts trop rigides).', 'Jalons + hivers.', 'Milestones + winters.'], ['histoire']),
  single('iq-06', 2, ['Selon l\'AI Act, un outil d\'IA de **recrutement** est…', 'F AI Act, IA dyal **recrutement** :', 'Under the AI Act, a **hiring** AI is…'],
    [['à haut risque : obligations strictes', 'haut risque', 'high-risk'], ['à risque minimal', 'minimal', 'minimal risk'], ['interdit', 'mamnou3', 'banned']], 0,
    ['4 niveaux : **inacceptable** (interdit : notation sociale, manipulation), **haut risque** (recrutement, crédit, santé), **limité** (transparence : chatbots, contenus générés), **minimal** (anti-spam, jeux).', '4 niveaux.', '4 levels.'],
    [NO, ['Interdit = notation sociale, manipulation.', 'Mamnou3 = notation sociale.', 'Banned = social scoring.']], ['aiact']),
  single('iq-07', 2, ['« Minimiser le nombre total de victimes » relève du…', '« Na9sso victimes » :', '"Minimise total victims" is…'],
    [['conséquentialisme (Bentham, Mill)', 'conséquentialisme', 'consequentialism'], ['déontologisme (Kant)', 'déontologisme', 'deontology'], ['éthique des vertus (Aristote)', 'vertus', 'virtue ethics']], 0,
    ['On reconnaît la théorie au **type de raison** : « bonne PARCE QUE ses effets… » (conséquences), « … une règle, un droit » (devoirs), « … une personne vertueuse le ferait » (caractère).', 'Résultats = conséquentialisme.', 'Results = consequentialism.'],
    [['« Jamais sans consentement » = règle.', 'Règle.', 'Rule.'], ['Caractère.', 'Caractère.', 'Character.']], ['morale']),
  single('iq-08', 1, ['Une **hallucination** d\'un LLM, c\'est…', '**Hallucination** hiya…', 'An LLM **hallucination** is…'],
    [['une réponse plausible et assurée mais fausse ou non sourcée', 'jawab m9ni3 walakin ghalat', 'a confident but false answer'], ['un bug d\'affichage', 'bug', 'a display bug'], ['un refus de répondre', 'refus', 'a refusal']], 0,
    ['Le LLM prédit la suite **la plus probable** sans vérifier les faits. Parades : **vérifier les sources**, **RAG** (ancrer sur des documents fiables), **humain dans la boucle**.', 'Vérifier, RAG, humain.', 'Verify, RAG, human.'], [NO, NO], ['tendances'])
];
const e1: Exercise[] = [
  ex('ix-1', 2, ['TD : est-ce de l\'IA ?', 'TD : IA wla la ?', 'TD: is it AI?'],
    ['Classe : a) anti-spam qui apprend des signalements ; b) feu tricolore toutes les 60 s ; c) ChatGPT qui rédige un courriel ; d) tableur qui calcule une moyenne ; e) score de risque de crédit appris des dossiers passés ; f) navigation selon le trafic en temps réel.', '6 systèmes.', '6 systems.'],
    [['Deux « oui » au test : autonomie + apprentissage à partir de données.', 'Test 2 questions.', '2-question test.']],
    [{ t: ['IA', 'IA', 'AI'], b: ['a (classification apprise), c (contenu généré), e (prédiction apprise), f (prédiction / recommandation à partir de données de trafic).', 'a, c, e, f.', 'a, c, e, f.'] },
     { t: ['Pas IA', 'Machi IA', 'Not AI'], b: ['b (minuterie fixe) et d (formule fixe). Pour devenir de l\'IA, le feu pourrait **apprendre** la durée optimale à partir des flux mesurés par des capteurs.', 'b, d.', 'b, d.'] }],
    ['IA : a, c, e, f ; pas IA : b, d.', 'a c e f.', 'a c e f.'],
    [['Classer d) en IA parce que c\'est un logiciel.', 'Logiciel ≠ IA.', 'Software ≠ AI.']]),
  ex('ix-2', 3, ['TD : le débat Medi-Bot', 'TD : Medi-Bot', 'TD: the Medi-Bot debate'],
    ['Medi-Bot trie les patients en télémédecine ; il relègue des personnes âgées malades chroniques (80 % des ressources, faible taux de guérison). Un patient décède. Analyse selon les trois factions, propose une version hybride, la responsabilité et le niveau AI Act.', 'Medi-Bot : 3 théories + AI Act.', 'Medi-Bot: 3 theories + AI Act.'],
    [['Chaque théorie juge une chose différente : résultats, règles, caractère.', 'Résultats, règles, caractère.', 'Results, rules, character.']],
    [{ t: ['KANT_BOT (devoirs)', 'KANT_BOT', 'KANT_BOT'], b: ['Inacceptable : traiter des patients comme des moyens et discriminer par l\'âge. Règle : SI urgence vitale ALORS rendez-vous immédiat, quel que soit l\'âge.', 'Dignité, égalité.', 'Dignity, equality.'] },
     { t: ['BENTHAM_OPTIMIZER (conséquences)', 'BENTHAM', 'BENTHAM'], b: ['Le calcul est incomplet : un décès et la perte de confiance coûtent plus que l\'économie. Règle : SI risque de décès > seuil ALORS priorité maximale. Faiblesse : peut encore sacrifier une minorité.', 'Calcul kaml.', 'Full accounting.'] },
     { t: ['ARIST_CORE (vertus)', 'ARIST', 'ARIST'], b: ['Que ferait un médecin prudent et bienveillant ? Toujours un regard humain sur les cas graves.', 'Médecin vertueux.', 'Virtuous doctor.'] },
     { t: ['Synthèse', 'Synthèse', 'Synthesis'], b: ['Hybride : règles non négociables (urgence vitale, pas de critère d\'âge), optimisation à l\'intérieur, validation humaine. Responsabilité : la plateforme et les ingénieurs (l\'IA n\'est pas une personne juridique). AI Act : **haut risque** (santé) → gestion des risques, contrôle humain, documentation, données de qualité.', 'Hybride, haut risque.', 'Hybrid, high-risk.'] }],
    ['Hybride : règles + optimisation + humain ; plateforme responsable ; haut risque.', 'Hybride.', 'Hybrid.'],
    [['Dire « c\'est l\'algorithme le responsable ».', 'Algorithme machi responsable.', 'The algorithm is not liable.']])
];
const c1 = chap('i-intro', 1, ['Chap 1 — Introduction à l\'intelligence artificielle', 'Fasl 1 — Mo9addima l IA', 'Ch. 1 — Introduction to AI'],
  ['Intelligence, définitions (McCarthy, Minsky, AI Act), idées reçues, branches, Russell & Norvig, agent rationnel, test de Turing, IA faible/forte, symbolique/connexionniste, IA ⊃ ML ⊃ DL, Mitchell (T, E, P), histoire et hivers, LLM et hallucinations, AI Act, trois théories morales — et le TD.', 'Définitions, histoire, tendances, AI Act, morale.', 'Definitions, history, trends, AI Act, ethics.'], 45, [
    key(['**Système d\'IA** (AI Act) : système automatisé, autonome, éventuellement adaptatif, qui **déduit** des données comment produire des résultats. IA **faible** aujourd\'hui. **IA ⊃ ML ⊃ DL**. AI Act : 4 niveaux de risque. Morale : **conséquences**, **devoirs**, **vertus**.', 'Définition, IA faible, AI Act, 3 théories.', 'Definition, narrow AI, AI Act, 3 theories.']),
    def(['**Intelligence** (Legg & Hutter, 2007) : capacité d\'un agent à atteindre des objectifs dans une grande variété d\'environnements.\n**McCarthy (1955)** / **Minsky (1968)** : définitions comparatives, trop larges (une calculatrice serait de l\'IA ?).\n**Apprendre** (Mitchell, 1997) : la performance P sur la tâche T s\'améliore avec l\'expérience E.', 'Legg & Hutter, McCarthy, Mitchell.', 'Legg & Hutter, McCarthy, Mitchell.']),
    table([['Idée reçue', 'Idée reçue', 'Myth'], ['Réalité', 'L7a9i9a', 'Reality']], [
      [['« L\'IA comprend »', '« IA katfhem »', '"AI understands"'], ['elle calcule l\'issue la plus probable → hallucinations', 'kat7seb l a7tamal', 'it computes probabilities']],
      [['« L\'IA est neutre »', '« IA neutre »', '"AI is neutral"'], ['elle reproduit, voire amplifie, les biais des données', 'kat3awd biais', 'it reproduces biases']],
      [['« Comme un cerveau »', '« B7al mokh »', '"Like a brain"'], ['sommes pondérées et fonctions mathématiques', 'maths', 'just maths']],
      [['« Sait tout faire »', '« Kat3ref kolchi »', '"Does everything"'], ['chaque système est spécialisé (IA faible)', 'spécialisé', 'specialised']]
    ]),
    table(['Russell & Norvig', ['comme un humain', 'b7al insan', 'like a human'], ['rationnellement', 'b manti9', 'rationally']], [
      [['Penser', 'Fekker', 'Think'], ['sciences cognitives (General Problem Solver)', 'sciences cognitives', 'cognitive science'], ['logique, démonstrateurs de théorèmes', 'logique', 'logic']],
      [['Agir', 'Dir', 'Act'], ['test de Turing (1950)', 'Turing', 'Turing test'], ['**agent rationnel** : maximise sa mesure de performance attendue', 'agent rationnel', 'rational agent']]
    ]),
    p(['**Test de Turing** : un juge dialogue par écrit avec un humain et une machine. Intérêt : critère observable. Limites : mesure l\'**imitation**, pas la compréhension ; anthropocentré ; les LLM le « réussissent » sans comprendre.\n**Pourquoi maintenant ?** Données (web, capteurs) + calcul (GPU, TPU, cloud) + algorithmes (rétropropagation 1986, Transformer 2017).', 'Turing ; données + calcul + algorithmes.', 'Turing; data + compute + algorithms.']),
    h(['Tendances 2026 et AI Act', 'Tendances w AI Act', 'Trends and AI Act']),
    p(['- **IA générative / LLM** : Transformer pré-entraîné à prédire le token suivant, puis ajusté (fine-tuning) ; vocabulaire : token, prompt.\n- **Modèles de raisonnement**, **IA agentique**, **multimodalité**, **modèles à poids ouverts**.\n- Risques : hallucinations, biais, deepfakes, empreinte environnementale.\n- **AI Act** : entrée en vigueur 1ᵉʳ août 2024 ; interdictions 2 févr. 2025 ; modèles à usage général 2 août 2025 ; transparence 2 août 2026 ; haut risque (annexe III) 2 déc. 2027 ; produits (annexe I) 2 août 2028.', '- LLM\n- Agents\n- AI Act', '- LLMs\n- Agents\n- AI Act']),
    h(['Les trois théories morales', '3 théories morales', 'Three moral theories']),
    table([['Théorie', 'Théorie', 'Theory'], ['On juge par…', 'Kanjogo b…', 'Judges by…'], ['Penseurs', 'Mofakkirin', 'Thinkers'], ['Limite', 'Limite', 'Limit']], [
      [['Conséquentialisme', 'Conséquentialisme', 'Consequentialism'], ['les résultats pour tous', 'natija', 'outcomes'], 'Bentham, Mill', ['peut sacrifier un individu ; conséquences difficiles à prévoir', 'y9der ysacrifié', 'may sacrifice one']],
      [['Déontologisme', 'Déontologisme', 'Deontology'], ['le respect d\'une règle, d\'un devoir', 'règle', 'duty'], 'Kant', ['rigide quand deux devoirs s\'opposent', 'rigide', 'rigid']],
      [['Éthique des vertus', 'Vertus', 'Virtue ethics'], ['le caractère : que ferait une personne vertueuse ?', 'caractère', 'character'], 'Aristote', ['difficile à traduire en règles pour une machine', 'sa3ba l machine', 'hard to code']]
    ]),
    quiz('iq-01', 'iq-02', 'iq-03', 'iq-04', 'iq-05', 'iq-06', 'iq-07', 'iq-08')
  ], [
    ['AI Act : autonomie, adaptation, déduit ses résultats des données.', 'Définition AI Act.', 'AI Act definition.'],
    ['IA faible aujourd\'hui ; symbolique vs connexionniste ; IA ⊃ ML ⊃ DL.', 'Notions.', 'Notions.'],
    ['AI Act : inacceptable, haut, limité, minimal.', 'AI Act.', 'AI Act.'],
    ['Conséquences (Bentham, Mill), devoirs (Kant), vertus (Aristote).', 'Morale.', 'Ethics.']
  ]);

// =====================================================================================
// 2. Fondements : recherche, heuristiques, métaheuristiques
// =====================================================================================
setCtx('ia', 'i-recherche');
const q2: Question[] = [
  single('iq-10', 1, ['Structure de OPEN pour le **BFS** :', 'OPEN f **BFS** :', 'OPEN in **BFS**:'],
    [['file FIFO', 'file FIFO', 'FIFO queue'], ['pile LIFO', 'pile LIFO', 'LIFO stack'], ['file de priorité sur h', 'priorité h', 'priority on h']], 0,
    ['BFS : **file FIFO**, niveau par niveau, solution la plus courte en nombre d\'actions, mémoire O(b^d). DFS : **pile LIFO**, peu de mémoire O(b·m), pas d\'optimalité, risque de boucles.', 'BFS FIFO, DFS LIFO.', 'BFS FIFO, DFS LIFO.'],
    [['Ça, c\'est le DFS.', 'DFS.', 'DFS.'], ['Ça, c\'est GBFS.', 'GBFS.', 'GBFS.']], ['aveugle']),
  order('iq-11', 2, ['Arbre : A → (B, C) ; B → (D, E) ; C → (F, G) ; D → H ; E → T. Ordre de visite **BFS** (gauche → droite) jusqu\'à T :', 'Ordre BFS ḥtta T :', 'BFS visit order up to T:'],
    ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'T'],
    ['Niveau par niveau : A | B C | D E F G | H T. Chemin le plus court : A → B → E → T (3 liens). Le DFS visite A, B, D, H, E, T.', 'Niveau b niveau.', 'Level by level.'], ['aveugle']),
  num('iq-12', 1, ['Distance de **Manhattan** entre A = (2, 5) et B = (7, 2) :', 'Manhattan bin (2,5) w (7,2) :', 'Manhattan distance (2,5)–(7,2):'],
    8, 0, ['|2 − 7| + |5 − 2| = 5 + 3 = **8**. Euclidienne : √(25 + 9) = √34 ≈ 5,83 ; on a toujours d_E ≤ d_M.', '5 + 3.', '5 + 3.'],
    { '5.83': ['Ça, c\'est l\'euclidienne.', 'Euclidienne.', 'That is Euclidean.'] }, ['heuristique']),
  num('iq-13', 2, ['A* : à Fagaras, g = 239 km et h = 176. Calcule **f**.', 'Fagaras : g = 239, h = 176. f ?', 'Fagaras: g = 239, h = 176. f?'],
    415, 0, ['f(n) = g(n) + h(n) = 239 + 176 = **415**. GBFS n\'utiliserait que h = 176.', 'g + h.', 'g + h.'],
    { '176': ['Ça, c\'est le critère du GBFS.', 'GBFS.', 'GBFS criterion.'], '63': ['On additionne.', 'Jme3.', 'Add them.'] }, ['astar']),
  single('iq-14', 2, ['Sur la carte de Roumanie (Arad → Bucarest) :', 'Arad → Bucarest :', 'Arad → Bucharest:'],
    [['GBFS trouve 450 km (non optimal), A* trouve 418 km (optimal)', 'GBFS 450, A* 418', 'GBFS 450, A* 418'], ['Les deux trouvent 418 km', 'Bjouj 418', 'Both 418'], ['GBFS trouve 418 km', 'GBFS 418', 'GBFS 418']], 0,
    ['GBFS : Arad → Sibiu → Fagaras → Bucarest = 140 + 99 + 211 = 450 km (3 développements). A* : Arad → Sibiu → Rimnicu Vilcea → Pitesti → Bucarest = 418 km. A* est optimal si h est **admissible**.', 'A* optimal.', 'A* optimal.'], [NO, NO], ['astar']),
  single('iq-15', 2, ['Une heuristique est **admissible** si…', 'Heuristique **admissible** :', 'An heuristic is **admissible** if…'],
    [['elle ne surestime jamais le coût réel restant', 'ma katfoutch l coût l7a9i9i', 'it never overestimates'], ['elle est toujours exacte', 'dima exacte', 'always exact'], ['elle est toujours nulle', 'dima 0', 'always zero']], 0,
    ['Admissible : h(n) ≤ h*(n) → A* optimal en arbre. **Consistante** : h(n) ≤ coût(n, n′) + h(n′) → optimal en graphe. Toute heuristique consistante est admissible (pas l\'inverse). La distance à vol d\'oiseau est admissible.', 'h ≤ h*.', 'h ≤ h*.'], [NO, ['h = 0 est admissible mais inutile.', 'h = 0 inutile.', 'h = 0 is useless.']], ['astar']),
  num('iq-16', 2, ['TSP : nombre de circuits distincts pour **5 villes** ?', 'TSP : ch7al circuit l 5 mdon ?', 'TSP: circuits for **5 cities**?'],
    12, 0, ['(n − 1)! / 2 = 4! / 2 = **12** (un circuit et son inverse sont identiques). 10 villes : 181 440 ; 20 villes : 6,1 × 10¹⁶ → **explosion combinatoire** → métaheuristiques.', '4!/2.', '4!/2.'],
    { '24': ['Divise par 2.', '9ssem 3la 2.', 'Divide by 2.'], '120': ['(n−1)!/2, pas n!.', '(n−1)!/2.', '(n−1)!/2.'] }, ['tsp']),
  order('iq-17', 2, ['Cycle d\'un algorithme génétique :', 'Cycle dyal AG :', 'Genetic algorithm cycle:'],
    [['Population initiale', 'Population', 'Initial population'], ['Évaluation (fitness)', 'Fitness', 'Fitness'], ['Sélection des meilleurs', 'Sélection', 'Selection'], ['Croisement (crossover)', 'Croisement', 'Crossover'], ['Mutation', 'Mutation', 'Mutation'], ['Nouvelle population, jusqu\'au critère d\'arrêt', 'Nouvelle population', 'New population']],
    ['AG (Holland, 1975) : sélection (roulette, tournoi), **croisement** pour combiner, **mutation** pour garder la diversité. Autres métaheuristiques : recuit simulé, colonies de fourmis, essaims particulaires.', 'Sélection, croisement, mutation.', 'Selection, crossover, mutation.'], ['ag'])
];
const e2: Exercise[] = [
  ex('ix-3', 2, ['TD1 : carrefours A → E', 'TD1 : A → E', 'TD1: A → E'],
    ['Routes A–B, A–C, B–D, C–D, C–E ; voisins par ordre alphabétique. Simule BFS et DFS de A à E.', 'BFS w DFS mn A l E.', 'BFS and DFS from A to E.'],
    [['BFS : file ; DFS : on descend dans le premier voisin.', 'File / pile.', 'Queue / stack.']],
    [{ t: ['BFS', 'BFS', 'BFS'], b: ['OPEN : [A] → [B, C] → [C, D] → [D, E] → E atteint. Visite : A, B, C, D, E. Chemin A → C → E (2 routes, minimal).', 'A B C D E.', 'A B C D E.'] },
     { t: ['DFS', 'DFS', 'DFS'], b: ['A → B → D → C → E. Chemin trouvé A–B–D–C–E (4 routes) : plus long.', 'A B D C E.', 'A B D C E.'] },
     { t: ['Analyse', 'Analyse', 'Analysis'], b: ['Un GPS veut le plus court : BFS (ou ses variantes pondérées, coût uniforme / A*). Le DFS sert à explorer tout le réseau avec peu de mémoire (ex. détecter des cycles).', 'GPS = BFS/A*.', 'GPS = BFS/A*.'] }],
    ['BFS : A–C–E (2) ; DFS : A–B–D–C–E (4).', 'BFS a9sar.', 'BFS is shorter.'],
    [['Oublier l\'ordre alphabétique imposé.', 'Ordre alphabétique.', 'Alphabetical order.']])
];
const c2 = chap('i-recherche', 2, ['Chap 2 — Fondements : recherche, heuristiques et métaheuristiques', 'Fasl 2 — Recherche w heuristiques', 'Ch. 2 — Search, heuristics, metaheuristics'],
  ['Espace d\'états (Arad → Bucarest), OPEN/CLOSED, BFS, DFS, coût uniforme, heuristiques (Manhattan, euclidienne), GBFS, A* (f = g + h, admissibilité, consistance), TSP et explosion combinatoire, algorithme génétique, ML et Deep Learning — TD 1 et 2.', 'BFS, DFS, A*, TSP, AG.', 'BFS, DFS, A*, TSP, GA.'], 50, [
    key(['Modéliser = **états**, **actions** (avec coût), **état initial**, **but**. Tous les algorithmes suivent le même processus ; seule change la **stratégie de choix dans OPEN** : FIFO (BFS), LIFO (DFS), plus petit g (coût uniforme), plus petit h (GBFS), plus petit **f = g + h** (A*).', 'États, OPEN, stratégie.', 'States, OPEN, strategy.']),
    steps(['Processus général de recherche', 'Processus', 'General search loop'], [
      { t: ['Initialiser', 'Initialiser', 'Init'], b: ['OPEN = {état initial}, CLOSED = ∅, parent = ∅.', 'OPEN, CLOSED.', 'OPEN, CLOSED.'] },
      { t: ['1. Choisir', '1. Khtar', '1. Choose'], b: ['un nœud n dans OPEN selon la stratégie.', 'stratégie.', 'by strategy.'] },
      { t: ['2. Tester', '2. Test', '2. Test'], b: ['si n est le but → reconstruire le chemin via parent.', 'but ?', 'goal?'] },
      { t: ['3–4. Développer, enregistrer', '3–4. Développer', '3–4. Expand'], b: ['générer les successeurs ; pour chaque nouveau v : parent[v] = n, ajouter à OPEN.', 'successeurs.', 'successors.'] },
      { t: ['5. Déplacer', '5. Déplacer', '5. Move'], b: ['n de OPEN vers CLOSED, puis recommencer.', 'CLOSED.', 'CLOSED.'] }
    ]),
    table([['Algorithme', 'Algorithme', 'Algorithm'], ['OPEN', 'OPEN', 'OPEN'], ['Critère', 'Critère', 'Criterion'], ['Optimal ?', 'Optimal ?', 'Optimal?']], [
      ['BFS', ['file FIFO', 'FIFO', 'FIFO'], ['niveau par niveau', 'niveau', 'level'], ['oui (en nombre d\'actions)', 'ah (actions)', 'yes (steps)']],
      ['DFS', ['pile LIFO', 'LIFO', 'LIFO'], ['branche par branche', 'branche', 'branch'], ['non', 'la', 'no']],
      [['Coût uniforme', 'Coût uniforme', 'Uniform cost'], ['file de priorité', 'priorité', 'priority'], ['plus petit g(n)', 'g', 'g'], ['oui (≈ Dijkstra)', 'ah', 'yes']],
      ['GBFS', ['file de priorité', 'priorité', 'priority'], ['plus petit h(n)', 'h', 'h'], ['non', 'la', 'no']],
      ['A*', ['file de priorité', 'priorité', 'priority'], ['plus petit f = g + h', 'g + h', 'g + h'], ['oui si h admissible', 'ah ila admissible', 'yes if admissible']]
    ]),
    code('from collections import deque\ndef bfs(graph, start):\n    queue, visited = deque([start]), {start}\n    while queue:\n        node = queue.popleft()          # FIFO\n        print("Visite :", node)\n        for v in graph[node]:\n            if v not in visited:\n                visited.add(v); queue.append(v)\n\ndef dfs(graph, start, visited=None):\n    visited = visited or set()\n    visited.add(start); print("Visite :", start)\n    for v in graph[start]:\n        if v not in visited:\n            dfs(graph, v, visited)      # récursion = pile', 'python', ['BFS et DFS', 'BFS w DFS', 'BFS and DFS']),
    tip(['BFS en entreprise : « vous êtes à 2 connexions de X » (LinkedIn). DFS : robot dans un labyrinthe avec backtracking.', 'LinkedIn = BFS.', 'LinkedIn = BFS.']),
    trap(['A* est optimal **seulement** si h est admissible. Si h surestime (ex. h(A) = 10 alors que le vrai coût est 7), A* peut rater le meilleur chemin.', 'h admissible.', 'Admissible h.']),
    p(['**Métaheuristique** : stratégie générale pour trouver des solutions **approchées** de problèmes trop vastes (tournées, plannings, ordonnancement). **ML** : supervisé / non supervisé ; **Deep Learning** : neurone artificiel, perceptron, réseaux à plusieurs couches.', 'Métaheuristiques ; ML/DL.', 'Metaheuristics; ML/DL.']),
    quiz('iq-10', 'iq-11', 'iq-12', 'iq-13', 'iq-14', 'iq-15', 'iq-16', 'iq-17')
  ], [
    ['OPEN/CLOSED ; la stratégie de choix fait l\'algorithme.', 'OPEN/CLOSED.', 'OPEN/CLOSED.'],
    ['BFS FIFO optimal en actions ; DFS LIFO économe.', 'BFS/DFS.', 'BFS/DFS.'],
    ['A* : f = g + h, optimal si h admissible (418 km vs 450 pour GBFS).', 'A*.', 'A*.'],
    ['TSP : (n−1)!/2 circuits → algorithme génétique.', 'TSP, AG.', 'TSP, GA.']
  ]);

// =====================================================================================
// 3. RGPD
// =====================================================================================
setCtx('ia', 'i-rgpd');
const q3: Question[] = [
  single('iq-20', 1, ['Le RGPD est entré en application le…', 'RGPD tbda b…', 'GDPR applies since…'],
    [['25 mai 2018', '25 mai 2018', '25 May 2018'], ['27 avril 2016', '27 avril 2016', '27 April 2016'], ['1ᵉʳ août 2024', '1ᵉʳ août 2024', '1 Aug 2024']], 0,
    ['Règlement (UE) 2016/679, **adopté le 27 avril 2016**, **appliqué le 25 mai 2018**. C\'est un **règlement** : applicable directement dans les 27 États (la directive 95/46 devait être transposée). 1ᵉʳ août 2024 = AI Act.', '2016 adopté, 2018 appliqué.', 'Adopted 2016, applied 2018.'], [['Date d\'adoption.', 'Adoption.', 'Adoption date.'], ['AI Act.', 'AI Act.', 'AI Act.']], ['cadre']),
  single('iq-21', 2, ['Une start-up de Casablanca vend en ligne et livre des clientes à Paris. Le RGPD s\'applique-t-il ?', 'Start-up f Casa katlivri Paris :', 'Casablanca start-up shipping to Paris:'],
    [['Oui, par le critère de ciblage (art. 3.2) ; la loi 09-08 s\'applique aussi', 'Ah, ciblage + 09-08', 'Yes, targeting + Law 09-08'], ['Non, elle est au Maroc', 'La', 'No'], ['Seulement si ses serveurs sont en Europe', 'Ghir serveurs', 'Only if servers in EU']], 0,
    ['Ce qui compte : où se trouve **la personne**, pas la nationalité. Art. 3.1 : établissement dans l\'UE ; art. 3.2 : **ciblage** de personnes dans l\'UE.', 'Ciblage.', 'Targeting.'], [NO, NO], ['champ']),
  multi('iq-22', 2, ['Données **sensibles** au sens de l\'article 9 :', 'Données **sensibles** :', '**Special-category** data:'],
    [['Groupe sanguin', 'Groupe sanguin', 'Blood type'], ['Empreinte digitale utilisée pour badger', 'Empreinte', 'Fingerprint for ID'], ['Opinions politiques', 'Opinions politiques', 'Political opinions'], ['Adresse IP', 'IP', 'IP address'], ['Salaire', 'Salaire', 'Salary']], [0, 1, 2],
    ['Art. 9 : santé, biométrie (si elle identifie), génétique, origine, religion, opinions politiques, syndicat, vie sexuelle → **interdit par principe**, sauf exceptions (consentement explicite, soins…). IP et salaire : personnelles, pas sensibles.', 'Santé, biométrie, opinions.', 'Health, biometrics, opinions.'],
    [['Personnelle, pas sensible.', 'Personnelle.', 'Personal, not special.'], ['Personnelle, pas sensible.', 'Personnelle.', 'Personal, not special.']], ['donnees']),
  single('iq-23', 2, ['Des données où le nom est remplacé par un code (table de correspondance conservée) sont…', 'Smiya tbeddlat b code :', 'Name replaced by a code (lookup kept):'],
    [['pseudonymisées : toujours des données personnelles', 'pseudonymisées : personnelles', 'pseudonymised: still personal'], ['anonymes : hors RGPD', 'anonymes', 'anonymous'], ['sensibles', 'sensibles', 'special']], 0,
    ['Pseudonymiser ≠ anonymiser. Seules des statistiques agrégées sans retour possible à une personne sortent du RGPD. Code postal + date de naissance + sexe identifient 87 % des Américains (Sweeney, 2000).', 'Pseudo ≠ anonyme.', 'Pseudo ≠ anonymous.'], [['Le retour à la personne reste possible.', 'Ymken traje3.', 'Re-identification possible.'], NO], ['donnees']),
  order('iq-24', 2, ['Les 7 principes de l\'article 5 :', '7 principes :', 'The 7 principles:'],
    [['Licéité, loyauté, transparence', 'Transparence', 'Lawfulness, transparency'], ['Limitation des finalités', 'Finalités', 'Purpose limitation'], ['Minimisation', 'Minimisation', 'Minimisation'], ['Exactitude', 'Exactitude', 'Accuracy'], ['Limitation de la conservation', 'Conservation', 'Storage limitation'], ['Intégrité et confidentialité', 'Sécurité', 'Integrity, confidentiality'], ['Responsabilité (accountability)', 'Responsabilité', 'Accountability']],
    ['Exemple YallaFood : l\'adresse sert à livrer (finalité), pas à un score de solvabilité ; pas de date de naissance ni de religion (minimisation) ; registre à jour (responsabilité).', 'YallaFood.', 'YallaFood.'], ['principes']),
  num('iq-25', 1, ['Délai (en heures) pour notifier une violation de données à l\'autorité :', 'Délai notification (sa3at) :', 'Breach notification deadline (hours):'],
    72, 0, ['**72 h** (RGPD). La loi 09-08 ne fixe pas de délai. Amendes RGPD : jusqu\'à **20 M€ ou 4 % du CA mondial** ; loi 09-08 : 10 000 à 300 000 DH (doublées pour une personne morale).', '72 h.', '72 h.'], { '48': ['C\'est 72 h.', '72.', '72.'], '24': ['C\'est 72 h.', '72.', '72.'] }, ['responsabilite']),
  single('iq-26', 2, ['Au Maroc, l\'autorité de protection des données est…', 'F Maghrib, l autorité hiya…', 'In Morocco, the data authority is…'],
    [['la CNDP (loi 09-08 de 2009)', 'CNDP', 'CNDP'], ['la CNIL', 'CNIL', 'CNIL'], ['l\'ANRT', 'ANRT', 'ANRT']], 0,
    ['**Loi 09-08** (18 février 2009) et **CNDP** ; formalités préalables (déclaration/autorisation), pas de DPO prévu. La CNIL est l\'autorité française.', 'CNDP.', 'CNDP.'], [['France.', 'Fransa.', 'France.'], ['Télécoms.', 'Télécoms.', 'Telecoms.']], ['maroc'])
];
const c3 = chap('i-rgpd', 3, ['Chap 3 — Le RGPD : protéger les données', 'Fasl 3 — RGPD', 'Ch. 3 — GDPR'],
  ['Pourquoi un règlement, objectifs, champ d\'application (établissement, ciblage), traitement, loi 09-08 et CNDP, donnée personnelle / sensible / pseudonymisée / anonyme, risques (profilage, discrimination, IA), 7 principes, bases légales, droits, rôles, AIPD, notification 72 h, sanctions.', 'Cadre, données, principes, droits, sanctions.', 'Scope, data, principles, rights, fines.'], 40, [
    key(['**RGPD** (UE 2016/679, appliqué le 25/05/2018) : règlement directement applicable. S\'applique si l\'organisation est **établie** dans l\'UE ou **cible** des personnes dans l\'UE. **Donnée personnelle** = permet d\'identifier, même par recoupement. **7 principes**, **6 bases légales**, droits des personnes, **72 h** pour notifier une fuite, jusqu\'à **4 % du CA**.', 'RGPD essentiel.', 'GDPR essentials.']),
    table([['Objectif', 'Objectif', 'Goal'], ['Exemple', 'Mithal', 'Example']], [
      [['Renforcer les droits', 'Droits', 'Rights'], ['effacement, portabilité', 'effacement', 'erasure, portability']], [['Responsabiliser', 'Responsabiliser', 'Accountability'], ['prouver sa conformité', 'prouver', 'prove compliance']],
      [['Harmoniser', 'Harmoniser', 'Harmonise'], ['un seul texte pour 27 pays', 'texte wa7ed', 'one text']], [['Sécuriser', 'Sécuriser', 'Secure'], ['notifier toute fuite en 72 h', '72 h', '72 h']]
    ]),
    def(['**Traitement** : toute opération sur des données personnelles (collecte, conservation, consultation, transmission, effacement…) — un simple fichier Excel des inscrits d\'un club en est un.\n**Donnée personnelle** (art. 4.1) : toute information sur une personne identifiée ou **identifiable**, directement ou indirectement (nom, e-mail, IP, voix, géolocalisation…).', 'Traitement, donnée personnelle.', 'Processing, personal data.']),
    trap(['Une donnée « professionnelle » reste personnelle (e-mail nominatif, badge, horaires de connexion). `contact@entreprise.ma` ou une statistique agrégée ne le sont pas.', 'Pro = personnelle.', 'Work data is personal.']),
    table([['Critère', 'Critère', 'Criterion'], ['RGPD', 'RGPD', 'GDPR'], ['Loi 09-08 (Maroc)', '09-08', 'Law 09-08']], [
      [['Autorité', 'Autorité', 'Authority'], ['une par pays (CNIL…)', 'CNIL…', 'one per country'], 'CNDP'], [['Logique', 'Logique', 'Approach'], ['responsabilisation', 'accountability', 'accountability'], ['formalités préalables', 'déclaration', 'prior formalities']],
      ['DPO', ['obligatoire dans certains cas', 'parfois', 'sometimes'], ['non prévu', 'la', 'none']], [['Fuite', 'Fuite', 'Breach'], ['notification sous 72 h', '72 h', '72 h'], ['pas de délai fixé', 'bla délai', 'no deadline']],
      [['Sanctions', 'Sanctions', 'Fines'], ['20 M€ ou 4 % du CA mondial', '4 %', '4 %'], ['10 000 à 300 000 DH, voire prison', '10k–300k DH', '10k–300k MAD']]
    ]),
    p(['**Risques** : profilage (Kosinski), Cambridge Analytica (87 M de comptes), recrutement Amazon biaisé, ciblage des vulnérables, usurpation d\'identité, data brokers. **IA** : scraping (Clearview AI, 20 M€), réutilisation de finalité (ChatGPT suspendu en Italie en 2023, 15 M€), mémorisation par le modèle, fuites via les prompts.', 'Risques + IA.', 'Risks + AI.']),
    exam(['Règle d\'or pour l\'ingénieur : ne jamais coller de données clients dans un outil d\'IA non validé par l\'entreprise. Entraîner un modèle sur des données pseudonymisées reste un traitement soumis au RGPD.', 'Ma tcollich data clients.', 'Never paste customer data.']),
    quiz('iq-20', 'iq-21', 'iq-22', 'iq-23', 'iq-24', 'iq-25', 'iq-26')
  ], [
    ['Règlement UE 2016/679, appliqué le 25 mai 2018 ; établissement ou ciblage.', 'Cadre.', 'Scope.'],
    ['Personnelle (identifiable) ; sensible (art. 9) ; pseudonymisée ≠ anonyme.', 'Données.', 'Data.'],
    ['7 principes (art. 5) ; notification 72 h ; 4 % du CA.', 'Principes.', 'Principles.'],
    ['Maroc : loi 09-08 et CNDP.', 'Maroc.', 'Morocco.']
  ]);

// =====================================================================================
// 4. Éthique de l'IA
// =====================================================================================
setCtx('ia', 'i-ethique');
const q4: Question[] = [
  single('iq-30', 1, ['Une application respecte le RGPD et l\'AI Act. Est-elle forcément éthique ?', 'Légale = éthique ?', 'Legal = ethical?'],
    [['Non : la loi est un plancher, l\'éthique un horizon', 'La : loi = minimum', 'No: law is a floor'], ['Oui : la loi suffit', 'Ah', 'Yes']], 0,
    ['Un fil d\'actualité légal peut être conçu pour créer une dépendance ; un modèle conforme peut rester biaisé envers un groupe peu représenté.', 'Loi minimum.', 'Law is a minimum.'], [NO], ['intro']),
  single('iq-31', 2, ['Le chatbot d\'une compagnie aérienne invente une règle de remboursement. Qui est responsable envers le client ?', 'Chatbot khtare3 règle. Chkoun responsable ?', 'Chatbot invents a refund rule. Who is liable?'],
    [['La compagnie qui l\'a déployé', 'Charika li déployat', 'The deploying company'], ['Le chatbot lui-même', 'Chatbot', 'The chatbot'], ['Le fournisseur du modèle', 'Fournisseur', 'The model vendor']], 0,
    ['Air Canada (2024) : l\'entreprise répond des informations de son site, qu\'elles viennent d\'un humain ou d\'une IA. L\'IA n\'est **pas une personne juridique**.', 'Déployeur responsable.', 'Deployer liable.'], [['Pas une personne juridique.', 'Machi personne juridique.', 'Not a legal person.'], NO], ['responsabilite']),
  single('iq-32', 2, ['Votre plateforme vidéo ne vous propose plus que du football depuis un mois :', 'Ghir football chhar :', 'Only football for a month:'],
    [['bulle épistémique (filtrage algorithmique)', 'bulle épistémique', 'filter bubble'], ['chambre d\'écho', 'chambre d\'écho', 'echo chamber']], 0,
    ['**Bulle** : omission, filtrage, plutôt individuel → s\'exposer à d\'autres sources. **Chambre d\'écho** : dynamique de groupe qui rejette activement les autres points de vue → reconstruire la confiance. DSA (2022), art. 38 : fil non fondé sur le profilage pour les très grandes plateformes.', 'Bulle vs chambre.', 'Bubble vs chamber.'], [['Pas de groupe qui rejette les autres sources.', 'Bla groupe.', 'No group dynamic.']], ['bulles']),
  multi('iq-33', 2, ['Outils et pratiques d\'**explicabilité** :', 'Outils dyal **explicabilité** :', '**Explainability** tools:'],
    [['SHAP (contribution de chaque variable)', 'SHAP', 'SHAP'], ['LIME (explication locale par un modèle simple)', 'LIME', 'LIME'], ['Fiches modèles (model cards)', 'Model cards', 'Model cards'], ['Augmenter le nombre de couches', 'Zid couches', 'More layers']], [0, 1, 2],
    ['Explicabilité (XAI) : rendre une décision compréhensible (« refusé à cause de l\'emploi instable et de deux retards »). **Transparence** : documenter données, choix, limites. Plus un modèle est performant sur des données complexes, plus il est souvent opaque.', 'SHAP, LIME, model cards.', 'SHAP, LIME, model cards.'],
    [['Ça rend le modèle encore plus opaque.', 'Kayzid opacité.', 'Makes it more opaque.']], ['explicabilite']),
  multi('iq-34', 1, ['Les 7 exigences d\'une IA digne de confiance (UE, 2019) incluent :', '7 exigences (UE) :', '7 trustworthy-AI requirements:'],
    [['Action et contrôle humains', 'Contrôle humain', 'Human oversight'], ['Robustesse et sécurité', 'Robustesse', 'Robustness'], ['Transparence', 'Transparence', 'Transparency'], ['Diversité, non-discrimination, équité', 'Équité', 'Fairness'], ['Rentabilité maximale', 'Rentabilité', 'Max profit']], [0, 1, 2, 3],
    ['+ vie privée et gouvernance des données, bien-être sociétal et environnemental, responsabilité. Autres cadres : OCDE (2019, révisé 2024), UNESCO (2021, 193 États dont le Maroc), ISO/IEC 42001 (2023), AI Act (2024).', '7 exigences.', '7 requirements.'], [['Pas une exigence éthique.', 'Machi exigence.', 'Not a requirement.']], ['cadres'])
];
const c4 = chap('i-ethique', 4, ['Chap 4 — Éthique de l\'IA', 'Fasl 4 — Éthique dyal IA', 'Ch. 4 — AI ethics'],
  ['IA éthique vs légale, cadres (UE, OCDE, UNESCO, ISO 42001, AI Act), gouvernance et responsabilité (Uber Tempe 2018, Air Canada), bulles épistémiques et chambres d\'écho, explicabilité (SHAP, LIME), désinformation et deepfakes, autonomie et contrôle humain.', 'Gouvernance, bulles, explicabilité, deepfakes, autonomie.', 'Governance, bubbles, XAI, deepfakes, autonomy.'], 35, [
    key(['Éthique de l\'IA : des systèmes **justes**, **fiables**, **respectueux**. **Légal ≠ éthique**. La responsabilité retombe toujours sur des **humains et organisations**. Bulle (filtrage) ≠ chambre d\'écho (groupe). Expliquer une décision : **SHAP**, **LIME**.', 'Éthique : responsabilité, bulles, XAI.', 'Ethics: liability, bubbles, XAI.']),
    table([['Étape', 'Marhala', 'Stage'], ['Contrôle', 'Contrôle', 'Control']], [
      [['Conception', 'Conception', 'Design'], ['analyse de risques et d\'impact (AIPD)', 'AIPD', 'impact assessment']], [['Données', 'Données', 'Data'], ['qualité, représentativité, biais', 'biais', 'bias checks']],
      [['Entraînement et tests', 'Tests', 'Testing'], ['robustesse, équité', 'robustesse', 'robustness, fairness']], [['Déploiement', 'Déploiement', 'Deployment'], ['validation par un comité, information des utilisateurs', 'comité', 'committee']],
      [['Surveillance', 'Surveillance', 'Monitoring'], ['dérives, incidents, audits', 'audits', 'audits']]
    ]),
    p(['**Uber, Tempe (2018)** : piétonne détectée ~6 s avant le choc mais mal classée (logiciel), freinage d\'urgence désactivé (conception), conductrice distraite (humain). Seule la conductrice a été condamnée : la responsabilité est retombée sur **le dernier humain de la chaîne**. Droit UE : AI Act (obligations du fournisseur et du déployeur), directive 2024/2853 (le logiciel devient un « produit », réparation sans prouver de faute à partir du 9 décembre 2026).', 'Uber Tempe ; droit UE.', 'Uber Tempe; EU law.']),
    trap(['« C\'est l\'algorithme qui a décidé » n\'est pas une réponse acceptable pour une décision à fort impact (prêt, diagnostic, recrutement) : il faut pouvoir **l\'expliquer**.', 'Khass tfesser.', 'Must be explainable.']),
    tip(['Lien avec le chapitre 1 : interdire la notation sociale (déontologique), mesurer le bien-être plutôt que le temps d\'écran (vertus), comparer les dégâts de la désinformation (conséquentialiste).', 'Lien m3a 3 théories.', 'Links to the 3 theories.']),
    quiz('iq-30', 'iq-31', 'iq-32', 'iq-33', 'iq-34')
  ], [
    ['Légal ≠ éthique ; 7 exigences d\'une IA digne de confiance.', 'Éthique.', 'Ethics.'],
    ['Responsabilité : fournisseur, déployeur, humains — jamais l\'IA.', 'Responsabilité.', 'Liability.'],
    ['Bulle (filtrage) vs chambre d\'écho (groupe).', 'Bulles.', 'Bubbles.'],
    ['Explicabilité : SHAP, LIME, model cards.', 'XAI.', 'XAI.']
  ]);

// =====================================================================================
export const module: Module = {
  id: 'ia',
  title: L(['Introduction et éthique de l\'IA', 'Introduction w éthique dyal IA', 'Introduction to AI and ethics']),
  subtitle: L(['Définitions et AI Act · recherche (BFS, DFS, A*) et métaheuristiques · RGPD · éthique de l\'IA', 'AI Act · BFS, A* · RGPD · éthique', 'AI Act · BFS, A* · GDPR · ethics']),
  color: '#6b4c9a',
  icon: 'scale',
  theme: 'violet',
  chapters: ['i-intro', 'i-recherche', 'i-rgpd', 'i-ethique'],
  upcoming: [],
  annales: [],
  weights: { 'i-intro': 5, 'i-recherche': 5, 'i-rgpd': 4, 'i-ethique': 4 }
};
export const chapters = [c1, c2, c3, c4];
export const questions = [...q1, ...q2, ...q3, ...q4];
export const exercises = [...e1, ...e2];
export const flashcards = [];
setCtx('ia', 'i-recherche');
const r1 = [ref('r-iq-1', 'f(n) = g(n) + h(n) · d_M = |Δx| + |Δy| · TSP : (n−1)!/2', ['A*, Manhattan, TSP', 'A*, TSP', 'A*, TSP'])];
setCtx('ia', 'i-rgpd');
const r2 = [ref('r-iq-2', 'RGPD art. 3 (champ) · art. 4.1 (donnée personnelle) · art. 5 (7 principes) · art. 9 (sensibles) · 72 h', ['Articles clés du RGPD', 'Articles RGPD', 'Key GDPR articles'])];
export const reference: RefEntry[] = [...r1, ...r2];
export const missions = [];
