import { setCtx, L, h, p, key, plain, trap, table, demo, steps, quiz, single, num, ex, ref } from '../lib';
import type { Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';

/** Complements to the graph course (Bellman-Ford, flows, scheduling): usual end of the RO programme, written for the group. Outputs come from running the code. */
type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
const NOTE: T3 = ["Complément rédigé pour le groupe : ce chapitre n'est pas dans les supports partagés. Vérifie avec le prof s'il est au programme.", "Complément mktoub l groupe : ma kaynch f supports. Swwel prof wach f programme.", 'Complement written for the group: not in the shared files. Check with the professor whether it is on the programme.'];
export const plusChapters: Chapter[] = [];
export const plusQuestions: Question[] = [];
export const plusExercises: Exercise[] = [];
setCtx('ro', 'bellman');
plusQuestions.push(
  single('rp-01', 1, ["Quand faut-il Bellman-Ford au lieu de Dijkstra ?", "Imta Bellman-Ford f blast Dijkstra ?", 'When do you need Bellman-Ford instead of Dijkstra?'], [["quand un poids est négatif", "mlli kayn poids négatif", 'when a weight is negative'], ["quand le graphe est grand", "graphe kbir", 'when the graph is large'], ["quand le graphe est complet", "complet", 'when the graph is complete']], 0, ["Dijkstra fixe un sommet pour toujours ; un poids négatif peut l'améliorer plus tard.", "Dijkstra kayfixi sommet ; poids négatif y9der ya7sen mn b3d.", 'Dijkstra fixes a vertex for good; a negative arc could still improve it.'], [["Dijkstra est plus rapide.", "Dijkstra ser3 ktar.", 'Dijkstra is faster.'], NO], ['bellman']),
  num('rp-02', 1, ["Graphe de 6 sommets : combien de tours au maximum ?", "6 sommets : ch7al tours max ?", 'A 6-vertex graph: how many rounds at most?'], 5, 0, ["n − 1 = **5** : un plus court chemin a au plus n − 1 arcs.", "n − 1 = **5**.", 'n − 1 = **5**: a shortest path has at most n − 1 arcs.'], {}, ['bellman']),
  single('rp-03', 2, ["Au tour n, une valeur baisse encore. Conclusion ?", "F tour n, valeur mazal katn9es ?", 'A value still decreases at round n. Conclusion?'], [["il existe un circuit de poids négatif", "kayn circuit négatif", 'there is a negative cycle'], ["il faut continuer", "kemmel", 'keep going'], ["erreur de calcul forcément", "ghalta", 'necessarily a mistake']], 0, ["Circuit **absorbant** : en tournant dedans, le coût descend sans fin. Aucun plus court chemin.", "Circuit **absorbant** : coût kayhbet bla nihaya.", 'A **negative cycle**: looping lowers the cost forever, so no shortest path exists.'], [NO, NO], ['bellman'])
);
plusChapters.push({
  id: 'bellman', module: 'ro', order: 7, title: L(['Complément — Plus court chemin : Bellman-Ford', 'Complément — Plus court chemin : Bellman-Ford', 'Extra — Shortest path: Bellman-Ford']),
  summary: L(["Quand des poids sont négatifs : relâcher tous les arcs, tour après tour, et détecter un circuit absorbant.", "Poids négatifs : relâchi ga3 les arcs, tour b tour, w detecti circuit absorbant.", 'With negative weights: relax every arc round after round, and detect a negative cycle.']), estimatedMinutes: 25,
  sections: [
    key(["On répète **n − 1 fois** : pour chaque arc (u, v), si `d(u) + poids < d(v)`, on améliore `d(v)`. Un tour sans changement = terminé.", "3awed **n − 1 merra** : kol arc (u, v), ila `d(u) + poids < d(v)`, 7ssen `d(v)`. Tour bla tbdil = salina.", 'Repeat **n − 1 times**: for each arc (u, v), if `d(u) + weight < d(v)`, improve `d(v)`. A round without change = done.']),
    p(NOTE),
    h(["Exemple", "Mital", 'Example']),
    demo(['Un arc de poids −1', 'Arc b poids −1', 'An arc of weight −1'], `arcs = [("A","B",4), ("A","C",2), ("C","B",-1), ("B","D",3), ("C","D",5)]
sommets = "ABCD"
d = {s: float("inf") for s in sommets}; pred = {}
d["A"] = 0
for tour in range(1, len(sommets)):
    change = False
    for u, v, p in arcs:
        if d[u] + p < d[v]:
            d[v], pred[v], change = d[u] + p, u, True
    print("tour", tour, d)
    if not change: break
print("circuit absorbant :", any(d[u] + p < d[v] for u, v, p in arcs))`, `tour 1 {'A': 0, 'B': 1, 'C': 2, 'D': 4}
tour 2 {'A': 0, 'B': 1, 'C': 2, 'D': 4}
circuit absorbant : False`),
    steps(["Le tour 1 en détail", "Tour 1 b tafsil", 'Round 1 in detail'], [
      { t: ['A → B, A → C', 'A → B, A → C', 'A → B, A → C'], b: ["B = 4, C = 2.", "B = 4, C = 2.", 'B = 4, C = 2.'] },
      { t: ['C → B (−1)', 'C → B (−1)', 'C → B (−1)'], b: ["2 − 1 = 1 < 4 : B passe à **1**, prédécesseur C.", "2 − 1 = 1 < 4 : B = **1**, prédécesseur C.", '2 − 1 = 1 < 4: B becomes **1**, predecessor C.'] },
      { t: ['B → D (3)', 'B → D (3)', 'B → D (3)'], b: ["1 + 3 = 4 : D = 4. C → D donnerait 7, on garde 4.", "D = 4. C → D = 7, la.", '1 + 3 = 4: D = 4. C → D would give 7, keep 4.'] },
      { t: ['Chemin', 'Chemin', 'Path'], b: ["On remonte les prédécesseurs : D ← B ← C ← A, coût 4.", "Trje3 b prédécesseurs : A → C → B → D, coût 4.", 'Follow predecessors: A → C → B → D, cost 4.'] }
    ]),
    table([['Critère', 'Critère', 'Criterion'], 'Dijkstra', 'Bellman-Ford'], [[['Poids négatifs', 'Poids négatifs', 'Negative weights'], ['non', 'la', 'no'], ['oui', 'ah', 'yes']], [['Coût', 'Coût', 'Cost'], ['plus rapide', 'ser3 ktar', 'faster'], 'O(n × m)'], [['Circuit négatif', 'Circuit négatif', 'Negative cycle'], ['résultat faux', 'ghalet', 'wrong result'], ['**détecté**', '**kayl9ah**', '**detected**']]]),
    trap(["Le nombre de tours dépend de l'**ordre des arcs**, pas le résultat. Garde le même ordre à chaque tour sur ta copie.", "Nombre de tours m3elleq b **ordre dyal arcs**, résultat la. Khelli nefs ordre.", 'The number of rounds depends on the **arc order**, the result does not. Keep the same order.']),
    quiz('rp-01', 'rp-02', 'rp-03')
  ],
  keyPoints: ([["n − 1 tours au maximum.", "n − 1 tours max.", 'At most n − 1 rounds.'], ["Amélioration au tour n = circuit absorbant.", "Amélioration f tour n = circuit absorbant.", 'Improvement at round n = negative cycle.']] as T3[]).map(L)
});
setCtx('ro', 'flots');
plusQuestions.push(
  single('rp-10', 1, ["Qu'est-ce qui est conservé en chaque sommet intermédiaire ?", "Chno kayb9a f kol sommet dyal lwest ?", 'What is conserved at each intermediate vertex?'], [["flot entrant = flot sortant", "li dkhel = li khrej", 'inflow = outflow'], ["la capacité", "capacité", 'capacity'], ["le nombre d'arcs", "nombre d'arcs", 'the number of arcs']], 0, ["Rien ne se perd entre la source et le puits.", "Walou ma kaydi3.", 'Nothing is lost between source and sink.'], [NO, NO], ['flots']),
  single('rp-11', 2, ["Flot maximal = …", "Flot max = …", 'Maximum flow = …'], [["capacité de la coupe minimale", "capacité dyal coupe min", 'capacity of the minimum cut'], ["somme de toutes les capacités", "majmou3 capacités", 'sum of all capacities'], ["plus grande capacité", "akbar capacité", 'largest capacity']], 0, ["Théorème de **Ford-Fulkerson** : la coupe prouve que ton flot est optimal.", "**Ford-Fulkerson** : coupe katbet bli optimal.", '**Ford-Fulkerson** theorem: the cut proves optimality.'], [NO, NO], ['flots']),
  num('rp-12', 2, ["Chaîne s → a → b → t avec capacités résiduelles 7, 4, 6. De combien augmente-t-on ?", "s → a → b → t : 7, 4, 6. Ch7al nzido ?", 'Path s → a → b → t with residual capacities 7, 4, 6. How much can we add?'], 4, 0, ["Le **minimum** : le tuyau le plus étroit décide.", "**Minimum** : tuyau d9i9 kay7kem.", 'The **minimum**: the narrowest pipe decides.'], {}, ['flots'])
);
plusChapters.push({
  id: 'flots', module: 'ro', order: 8, title: L(['Complément — Flot maximal : Ford-Fulkerson', 'Complément — Flot max : Ford-Fulkerson', 'Extra — Maximum flow: Ford-Fulkerson']),
  summary: L(["Faire passer le plus possible de la source au puits, et le prouver avec la coupe minimale.", "Douwez akbar kemmiya mn source l puits, w bet b coupe min.", 'Push as much as possible from source to sink, and prove it with the minimum cut.']), estimatedMinutes: 30,
  sections: [
    key(["On cherche une **chaîne augmentante** de s à t, on ajoute le minimum de ses capacités restantes, on recommence. Plus de chaîne = flot **maximal**.", "9elleb **chaîne augmentante** mn s l t, zid minimum, 3awed. Ma b9atch chaîne = flot **max**.", 'Find an **augmenting path** from s to t, add the minimum residual capacity, repeat. No path left = **maximum** flow.']),
    p(NOTE),
    plain(["Des tuyaux d'eau entre un château d'eau (s) et une ville (t). Chaque tuyau a un débit maximal. Combien de litres au plus arrivent en ville ?", "Tuyaux dyal lma bin s w mdina t. Kol tuyau b débit max. Ch7al lma ywsel ?", 'Water pipes between a tower (s) and a town (t), each with a maximum flow. How much can reach the town?']),
    table([['Arc', 'Arc', 'Arc'], 's→a', 's→b', 'a→b', 'a→t', 'b→t'], [[['Capacité', 'Capacité', 'Capacity'], '10', '5', '4', '5', '10'], [['Flot final', 'Flot final', 'Final flow'], '9', '5', '4', '5', '9']]),
    demo(['Ford-Fulkerson, parcours en largeur', 'Ford-Fulkerson, parcours en largeur', 'Ford-Fulkerson with breadth-first search'], `from collections import deque

cap = {("s","a"):10, ("s","b"):5, ("a","b"):4, ("a","t"):5, ("b","t"):10}

def flot_max(cap, s, t):
    r = dict(cap)
    for u, v in cap: r.setdefault((v, u), 0)       # arcs retour
    total = 0
    while True:
        pred, file = {s: None}, deque([s])
        while file and t not in pred:              # parcours en largeur
            u = file.popleft()
            for (a, b), c in r.items():
                if a == u and c > 0 and b not in pred:
                    pred[b] = a; file.append(b)
        if t not in pred: return total, sorted(pred)
        ch, v = [t], t
        while pred[v]: v = pred[v]; ch.insert(0, v)
        k = min(r[a, b] for a, b in zip(ch, ch[1:]))
        for a, b in zip(ch, ch[1:]): r[a, b] -= k; r[b, a] += k
        total += k
        print(" -> ".join(ch), ": +", k)

print(flot_max(cap, "s", "t"))`, `s -> a -> t : + 5
s -> b -> t : + 5
s -> a -> b -> t : + 4
(14, ['a', 's'])`),
    h(["Prouver que 14 est le maximum", "Bet bli 14 howa max", 'Prove that 14 is the maximum']),
    p(["À la fin, depuis s on n'atteint plus que {s, a}. Les arcs qui **sortent** de cet ensemble : s→b (5), a→b (4), a→t (5). Total **14** : aucune solution ne peut dépasser cette coupe.", "F lekher, mn s kanwslo ghir l {s, a}. Arcs li kay**kherjo** : 5 + 4 + 5 = **14**. 7ta 7ell ma yfoutha.", 'At the end s only reaches {s, a}. Arcs **leaving** that set: s→b (5), a→b (4), a→t (5). Total **14**: no solution can beat this cut.']),
    trap(["N'oublie pas les arcs **retour** : ils permettent d'annuler un mauvais choix. Sans eux, on peut rester bloqué sous le maximum.", "Ma tnsach arcs **retour** : kaykhelliwk t-annuler ikhtiyar khayb.", 'Do not forget **reverse** arcs: they undo a bad choice. Without them you may get stuck below the maximum.']),
    quiz('rp-10', 'rp-11', 'rp-12')
  ],
  keyPoints: ([["Augmenter du minimum de la chaîne.", "Zid minimum dyal chaîne.", 'Augment by the path minimum.'], ["Flot max = coupe min.", "Flot max = coupe min.", 'Max flow = min cut.']] as T3[]).map(L)
});
setCtx('ro', 'pert');
plusQuestions.push(
  single('rp-20', 1, ["Une tâche critique a une marge de…", "Tâche critique marge dyalha…", 'A critical task has a slack of…'], [['0', '0', '0'], ['1', '1', '1'], ["sa durée", "durée dyalha", 'its duration']], 0, ["Un jour de retard sur elle = un jour de retard sur le **projet**.", "Nhar retard fiha = nhar f **projet**.", 'One day late on it = one day late on the **project**.'], [NO, NO], ['pert']),
  num('rp-21', 2, ["D commence après B (finit à 5) et C (finit à 7). Date au plus tôt de D ?", "D mor B (5) w C (7). Date au plus tôt ?", 'D follows B (ends 5) and C (ends 7). Earliest start of D?'], 7, 0, ["Le **maximum** : il faut que les deux soient finies.", "**Max** : khass bjouj ysaliw.", 'The **maximum**: both must be finished.'], { '5': ["C n'est pas finie.", "C mazal.", 'C is not finished.'] }, ['pert'])
);
plusChapters.push({
  id: 'pert', module: 'ro', order: 9, title: L(["Complément — Ordonnancement : dates, marges, chemin critique", "Complément — Ordonnancement : dates, marges, chemin critique", 'Extra — Scheduling: dates, slack, critical path']),
  summary: L(["Planifier un projet : dates au plus tôt, au plus tard, marges, et les tâches qui ne doivent jamais glisser.", "Planifi projet : au plus tôt, au plus tard, marges, tâches critiques.", 'Plan a project: earliest and latest dates, slack, and the tasks that must never slip.']), estimatedMinutes: 25,
  sections: [
    key(["**Au plus tôt** : de gauche à droite, on prend le **max**. **Au plus tard** : de droite à gauche, on prend le **min**. Marge = différence. Marge 0 = **critique**.", "**Au plus tôt** : mn liser l limen, **max**. **Au plus tard** : l3eks, **min**. Marge 0 = **critique**.", '**Earliest**: left to right, take the **max**. **Latest**: right to left, take the **min**. Slack = difference. Slack 0 = **critical**.']),
    p(NOTE),
    table([['Tâche', 'Tâche', 'Task'], ['Durée', 'Durée', 'Duration'], ['Après', 'Mor', 'After'], ['Au plus tôt', 'Au plus tôt', 'Earliest'], ['Au plus tard', 'Au plus tard', 'Latest'], ['Marge', 'Marge', 'Slack']], [['A', '3', '—', '0', '0', '**0**'], ['B', '2', 'A', '3', '6', '3'], ['C', '4', 'A', '3', '3', '**0**'], ['D', '2', 'B, C', '7', '8', '1'], ['E', '3', 'C', '7', '7', '**0**']]),
    steps(["Remplir le tableau", "3emmer tableau", 'Fill in the table'], [
      { t: ['Au plus tôt', 'Au plus tôt', 'Earliest'], b: ["A = 0 ; B = C = 0 + 3 = 3 ; D = max(3 + 2, 3 + 4) = 7 ; E = 3 + 4 = 7.", "A = 0 ; B = C = 3 ; D = max(5, 7) = 7 ; E = 7.", 'A = 0; B = C = 3; D = max(5, 7) = 7; E = 7.'] },
      { t: ['Durée du projet', 'Durée projet', 'Project duration'], b: ["max(7 + 2, 7 + 3) = **10**.", "max(9, 10) = **10**.", 'max(9, 10) = **10**.'] },
      { t: ['Au plus tard', 'Au plus tard', 'Latest'], b: ["E = 10 − 3 = 7 ; D = 10 − 2 = 8 ; C = min(8, 7) − 4 = 3 ; B = 8 − 2 = 6 ; A = min(6, 3) − 3 = 0.", "E = 7 ; D = 8 ; C = min(8, 7) − 4 = 3 ; B = 6 ; A = 0.", 'E = 7; D = 8; C = min(8, 7) − 4 = 3; B = 6; A = 0.'] },
      { t: ['Chemin critique', 'Chemin critique', 'Critical path'], b: ["A → C → E : 3 + 4 + 3 = 10. La somme doit redonner la durée.", "A → C → E = 10.", 'A → C → E: 3 + 4 + 3 = 10. The sum must match the duration.'] }
    ]),
    trap(["Accélérer B ne sert à rien : elle a 3 jours de marge. Pour finir plus tôt, agis sur A, C ou E.", "Tser3 B ma kaynfe3ch : 3ndha marge 3. Khdem 3la A, C wla E.", 'Speeding up B is useless: it has 3 days of slack. Act on A, C or E.']),
    quiz('rp-20', 'rp-21')
  ],
  keyPoints: ([["Tôt = max, tard = min.", "Tôt = max, tard = min.", 'Earliest = max, latest = min.'], ["Marge 0 = critique.", "Marge 0 = critique.", 'Slack 0 = critical.']] as T3[]).map(L)
});
plusExercises.push(ex('rp-x1', 2, ["Que se passe-t-il si C prend du retard ?", "Ila C t2ekhrat ?", 'What if C is late?'], ["Dans l'exemple, C dure 6 au lieu de 4. Nouvelle durée du projet et marge de B ?", "C = 6 f blast 4. Durée jdida w marge dyal B ?", 'In the example C takes 6 instead of 4. New duration and slack of B?'], [["Refais les deux passes.", "3awed jouj passes.", 'Redo both passes.']], [{ t: ['Passes', 'Passes', 'Passes'], b: ["Tôt : D = max(5, 9) = 9, E = 9, durée 12. Tard : D = 10, B = 10 − 2 = 8, marge 8 − 3 = 5.", "D = 9, E = 9, durée 12. D tard = 10, B = 8, marge 5.", 'Earliest: D = max(5, 9) = 9, E = 9, duration 12. Latest: D = 10, B = 8, slack 5.'] }], ["Durée 12 (+2, car C est critique) ; marge de B = 5.", "Durée 12 ; marge B = 5.", 'Duration 12 (+2, C is critical); slack of B = 5.'], [["Croire que la marge de B reste 3.", "Marge B = 3.", "Assuming B's slack stays 3."]]));
export const plusReference: RefEntry[] = [ref('r-rp-1', 'd(v) = min(d(v), d(u) + w(u, v))', ['Relâchement (Bellman-Ford)', 'Relâchement', 'Relaxation'])];
