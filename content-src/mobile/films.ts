import { setCtx, L, h, p, key, plain, tip, trap, exam, table, code, steps, quiz, single, multi, order, ex, ref } from '../lib';
import type { Chapter } from '../../src/lib/schema';

/**
 * Flutter (supports 01 to 04 and the CC1 « Ma liste de films ») and the transition lab to native Android.
 * The Dart app was run through `flutter analyze` and a widget test of the CC1 scenarios; the Java of the lab was
 * compiled against android.jar, which showed two places where the PDF code is cut (MainActivity, MaListeActivity).
 */

// =============================== Flutter ===============================
setCtx('mobile', 'flutter');
const qf = [
  single('mob-90', 1, ["StatelessWidget ou StatefulWidget pour un écran avec un compteur qui change ?", "StatelessWidget wla StatefulWidget l écran fih compteur kaytbeddel ?", 'StatelessWidget or StatefulWidget for a screen with a changing counter?'],
    [['StatefulWidget', 'StatefulWidget', 'StatefulWidget'], ['StatelessWidget', 'StatelessWidget', 'StatelessWidget'], ['MaterialApp', 'MaterialApp', 'MaterialApp']], 0,
    ["Une valeur qui change **pendant** que l'écran est affiché vit dans un objet `State`, modifié avec `setState()`.", "Valeur li katbeddel w l'écran ma7loul katkoun f `State`, w katbeddelha b `setState()`.", 'A value that changes **while** the screen is shown lives in a `State` object, updated with `setState()`.'],
    [["Il ne peut pas se redessiner lui-même.", "Ma y9derch y3awed yrsem raso.", 'It cannot redraw itself.'], ["C'est l'application, pas un écran.", "Hadi application.", 'That is the app, not a screen.']], ['etat']),
  single('mob-91', 2, ["On modifie une variable **sans** `setState()`. Que voit l'utilisateur ?", "Beddelna variable **bla** `setState()`. Chno kaychouf user ?", 'A variable is changed **without** `setState()`. What does the user see?'],
    [["l'ancienne valeur : build() n'est pas relancé", "valeur l9dima : build() ma t3awdatch", 'the old value: build() is not run again'], ["la nouvelle valeur", "valeur jdida", 'the new value'], ["une erreur de compilation", "erreur compilation", 'a compile error']], 0,
    ["La variable change bien en mémoire, mais Flutter ne sait pas qu'il faut **redessiner**.", "Variable tbeddlat f mémoire, walakin Flutter ma 3arfch bli khass **y3awed yrsem**.", 'The variable does change in memory, but Flutter does not know it must **redraw**.'],
    [["Il faut un nouveau build().", "Khass build() jdid.", 'A new build() is needed.'], ["Le code compile.", "L-code kaycompili.", 'The code compiles.']], ['setState']),
  single('mob-92', 2, ["Dans `itemBuilder`, après un filtre, quel film lire ?", "F `itemBuilder`, mor filtre, chmen film n9raw ?", 'In `itemBuilder`, after filtering, which film do you read?'],
    [['films[index] (la liste filtrée)', 'films[index] (liste filtrée)', 'films[index] (the filtered list)'], ['catalogue[index]', 'catalogue[index]', 'catalogue[index]'], ['films[film.id]', 'films[film.id]', 'films[film.id]']], 0,
    ["`index` est la position **à l'écran**. Avec `catalogue[index]`, chercher « RAT » puis toucher Ratatouille ouvrirait Coco.", "`index` = blassa **f l'écran**. B `catalogue[index]`, t9elleb 3la « RAT » w tclicki, t7ell lik Coco.", '`index` is the position **on screen**. With `catalogue[index]`, searching "RAT" and tapping Ratatouille would open Coco.'],
    [["C'est le piège du scénario B.", "Hada l-fekh dyal scénario B.", 'This is the scenario B trap.'], ["L'id n'est pas une position.", "id machi position.", 'The id is not a position.']], ['liste', 'filtre']),
  single('mob-93', 2, ["`final choix = await Navigator.push<bool>(…)` : que vaut `choix` si on revient avec la flèche Retour ?", "`final choix = await Navigator.push<bool>(…)` : ch7al `choix` ila rje3na b flèche Retour ?", '`final choix = await Navigator.push<bool>(…)`: what is `choix` when leaving with the Back arrow?'],
    [['null', 'null', 'null'], ['false', 'false', 'false'], ['true', 'true', 'true']], 0,
    ["`null` = « pas de décision ». Le remplacer par `false` **retirerait** un élément déjà validé juste parce qu'on a regardé la fiche.", "`null` = « bla 9arar ». Ila derti `false`, ghadi t7eyyed élément valide ghir 7it tferrejti f fiche.", '`null` = "no decision". Turning it into `false` would **remove** an item just because its page was viewed.'],
    [["false est une décision : retirer.", "false = 7eyyed.", 'false is a decision: remove.'], ["Rien n'a été validé.", "Walou ma tvalida.", 'Nothing was validated.']], ['navigation']),
  multi('mob-94', 2, ["Pourquoi un `Set` (ou une `Map` par id) plutôt qu'un simple compteur ?", "3lach `Set` (wla `Map` b id) machi ghir compteur ?", 'Why a `Set` (or a `Map` by id) instead of a plain counter?'],
    [["pas de doublon possible", "ma ymkench doublon", 'no duplicates possible'], ["on sait **quel** élément est choisi", "kan3erfo **chmen** élément", 'we know **which** item is chosen'], ["le compteur se calcule avec length", "compteur = length", 'the count is just length'], ["les données restent après fermeture de l'application", "data katb9a mor ma tsedd app", 'data survives closing the app']], [0, 1, 2],
    ["Une seule source de vérité : tout le reste (lignes, compteur, texte du bouton) se **calcule** à partir d'elle.", "Source wa7da : kolchi lakhor (sotora, compteur, bouton) kayt7seb mnha.", 'One source of truth: rows, counter and button text are all **computed** from it.'],
    [["Tout est en mémoire vive : rien n'est sauvegardé.", "Kolchi f RAM.", 'It is all in memory: nothing is saved.']], ['etat'])
];

const cFlutter: Chapter = {
  id: 'flutter', module: 'mobile', order: 8,
  title: L(['Flutter : widgets, listes, navigation, état', 'Flutter : widgets, listes, navigation, état', 'Flutter: widgets, lists, navigation, state']),
  summary: L(["Le cours derrière les exercices DartPad, les TP3 et TP4 et le CC1 « Ma liste de films » : widgets, ListView.builder, Navigator, setState, recherche et filtre.", "L-cours li mora exercices DartPad, TP3, TP4 w CC1 « Ma liste de films » : widgets, ListView.builder, Navigator, setState, recherche w filtre.", 'The lesson behind the DartPad exercises, labs 3 and 4 and the CC1 "My film list": widgets, ListView.builder, Navigator, setState, search and filter.']),
  estimatedMinutes: 45,
  sections: [
    key(["En Flutter, **tout est widget** : un texte, un bouton, un écran. On décrit l'écran dans `build()`. Quand une donnée change, `setState()` relance `build()` et l'écran se met à jour.", "F Flutter, **kolchi widget** : texte, bouton, écran. kanwesfo l'écran f `build()`. Mlli data katbeddel, `setState()` kat3awed `build()` w l'écran kaytbeddel.", 'In Flutter **everything is a widget**: a text, a button, a screen. You describe the screen in `build()`. When data changes, `setState()` runs `build()` again and the screen updates.']),
    h(['1. Le squelette', '1. Squelette', '1. The skeleton']),
    code(`import 'package:flutter/material.dart';

void main() => runApp(const MonApplication());

class MonApplication extends StatelessWidget {
  const MonApplication({super.key});
  @override
  Widget build(BuildContext context) =>
      const MaterialApp(home: CatalogueScreen());
}`, 'text', ['main.dart', 'main.dart', 'main.dart']),
    table([['Widget', 'Widget', 'Widget'], ['Rôle', 'Dor', 'Role']], [
      ['`MaterialApp`', ["l'application : thème, premier écran (`home`)", "application : thème, écran lowel (`home`)", 'the app: theme, first screen (`home`)']],
      ['`Scaffold`', ["un écran : `appBar`, `body`, bouton flottant", "écran : `appBar`, `body`", 'one screen: `appBar`, `body`, floating button']],
      ['`Column` / `Row`', ["empiler verticalement / horizontalement (`children`)", "wa7ed fou9 wa7ed / 7da wa7ed (`children`)", 'stack vertically / horizontally (`children`)']],
      ['`Text`, `Icon`, `ElevatedButton`', ["contenu et actions (`onPressed`)", "contenu w actions (`onPressed`)", 'content and actions (`onPressed`)']],
      ['`Expanded`', ["prend la place restante : **obligatoire** autour d'une ListView dans une Column", "kayakhod lblassa li b9at : **darori** 3la ListView f Column", 'takes the remaining space: **required** around a ListView in a Column']]
    ]),
    h(['2. Stateless ou Stateful', '2. Stateless wla Stateful', '2. Stateless or Stateful']),
    table([['Critère', 'Critère', 'Criterion'], 'StatelessWidget', 'StatefulWidget'], [
      [['Change tout seul ?', 'Kaytbeddel bo7do ?', 'Changes by itself?'], ['non : il affiche ce qu\'on lui donne', 'la : kaywerri li 3titih', 'no: it shows what it is given'], ['oui, avec `setState()`', 'ah, b `setState()`', 'yes, with `setState()`']],
      [['Exemple', 'Mital', 'Example'], ['fiche d\'un film', 'fiche dyal film', 'film page'], ['catalogue avec recherche', 'catalogue b recherche', 'catalogue with search']]
    ]),
    plain(["Stateless = une **photo** : elle ne bouge pas. Stateful = un **tableau blanc** : `setState()` dit « j'ai changé une donnée, redessine ».", "Stateless = **teswira** : ma kat7errekch. Stateful = **tableau** : `setState()` = « beddelt data, 3awed rsem ».", 'Stateless = a **photo**: it does not move. Stateful = a **whiteboard**: `setState()` says "data changed, redraw".']),
    h(['3. Le modèle et la liste (TP3)', '3. Modèle w liste (TP3)', '3. Model and list (Lab 3)']),
    code(`class Film {
  final int id;
  final String titre, genre, resume;
  const Film({required this.id, required this.titre,
              required this.genre, required this.resume});
}

ListView.builder(
  itemCount: films.length,             // combien de lignes
  itemBuilder: (context, index) {      // fabrique la ligne n° index
    final film = films[index];
    return ListTile(
      title: Text(film.titre),
      subtitle: Text(film.genre),
      onTap: () => ouvrir(film),
    );
  },
)`, 'text'),
    tip(["`ListView.builder` ne construit que les lignes **visibles** : 1000 films ne ralentissent pas l'écran.", "`ListView.builder` kaysaweb ghir sotora **li baynin** : 1000 film ma kaytet99elch.", '`ListView.builder` only builds the **visible** rows: 1000 films stay fast.']),
    h(['4. Aller sur un écran et revenir avec une réponse (TP4)', '4. Mchi l écran w rje3 b jawab (TP4)', '4. Going to a screen and coming back with an answer (Lab 4)']),
    code(`Future<void> ouvrir(Film film) async {
  final ajouter = await Navigator.push<bool>(
    context,
    MaterialPageRoute<bool>(
      builder: (_) => FicheScreen(
        film: film,                               // paramètre : objet de la ligne
        dansListe: maListe.containsKey(film.id),
      ),
    ),
  );
  if (!mounted || ajouter == null) return;        // flèche Retour : rien ne change
  setState(() {
    if (ajouter) {
      maListe[film.id] = false;                   // false = « À voir »
    } else {
      maListe.remove(film.id);
    }
  });
}

// dans la fiche :
ElevatedButton(
  onPressed: () => Navigator.pop(context, !dansListe),
  child: Text(dansListe ? 'Retirer de ma liste' : 'Ajouter à ma liste'),
)`, 'text'),
    steps(['Le trajet complet', 'Tri9 kamla', 'The full trip'], [
      { t: ['push', 'push', 'push'], b: ["On ouvre la fiche en lui donnant le film **et** son statut.", "Kan7ello fiche w kan3tiwha film **w** statut dyalo.", 'Open the page, giving it the film **and** its status.'] },
      { t: ['await', 'await', 'await'], b: ["Le catalogue attend la réponse.", "Catalogue kaytsenna l-jawab.", 'The catalogue waits for the answer.'] },
      { t: ['pop', 'pop', 'pop'], b: ["La fiche se ferme en renvoyant `true` ou `false`.", "Fiche katsedd w katrje3 `true` wla `false`.", 'The page closes and returns `true` or `false`.'] },
      { t: ['setState', 'setState', 'setState'], b: ["Le catalogue change sa donnée et se redessine.", "Catalogue kaybeddel data w kay3awed yrsem.", 'The catalogue updates its data and redraws.'] }
    ]),
    trap(["Ne crée pas `maListe` **dans** `build()` : elle serait remise à vide à chaque redessin. C'est un champ de la classe State.", "Ma dirch `maListe` **west** `build()` : ghadi tkhwa f kol rsem. Khassha tkoun champ f classe State.", 'Do not create `maListe` **inside** `build()`: it would be emptied at each redraw. It is a field of the State class.']),
    h(['5. Recherche et filtre combinés (CC1)', '5. Recherche w filtre (CC1)', '5. Combined search and filter (CC1)']),
    code(`String recherche = '';
String genre = 'Tous';
final Map<int, bool> maListe = {};   // id du film → déjà vu ?

List<Film> get visibles => catalogue.where((f) {
      final okGenre = genre == 'Tous' || f.genre == genre;
      final okTitre = f.titre.toLowerCase()
          .contains(recherche.trim().toLowerCase());
      return okGenre && okTitre;     // les DEUX conditions
    }).toList();

final vus = maListe.values.where((vu) => vu).length;
Text('\${maListe.length - vus} à voir · $vus vu')`, 'text'),
    table([['Collection', 'Collection', 'Collection'], ['Contient', 'Chno fiha', 'Holds'], ['Change quand', 'Imta katbeddel', 'Changes when']], [
      ['`catalogue`', ['tous les films', 'ga3 les films', 'all films'], ['jamais', '3emmrha', 'never']],
      ['`visibles`', ['résultat du filtre', 'résultat dyal filtre', 'filter result'], ['à chaque recherche ou genre', 'f kol recherche wla genre', 'on each search or genre']],
      ['`maListe`', ['les choix de l\'utilisateur', 'li khtar user', 'the user\'s choices'], ['ajout, retrait, « vu »', 'zid, 7eyyed, « vu »', 'add, remove, "seen"']]
    ]),
    exam(["À l'oral du CC1 on te demande : quel code réagit au clic ? quelle donnée change ? comment le compteur est-il calculé ? Réponds toujours dans cet ordre : `onTap` → collection modifiée dans `setState` → `build()` recalcule.", "F l'oral dyal CC1 kaysewlouk : chmen code kaykhdem f click ? chmen data katbeddel ? kifach kayt7seb compteur ? Jaweb b had tertib : `onTap` → collection f `setState` → `build()`.", 'In the CC1 oral you are asked: which code handles the tap? which data changes? how is the counter computed? Always answer in this order: `onTap` → collection changed in `setState` → `build()` recomputes.']),
    quiz('mob-90', 'mob-91', 'mob-92', 'mob-93', 'mob-94')
  ],
  keyPoints: [
    L(["Donnée qui change = StatefulWidget + setState().", "Data katbeddel = StatefulWidget + setState().", 'Changing data = StatefulWidget + setState().']),
    L(["ListView.builder : itemCount et itemBuilder ; lire dans la liste filtrée.", "ListView.builder : itemCount w itemBuilder ; 9ra mn liste filtrée.", 'ListView.builder: itemCount and itemBuilder; read from the filtered list.']),
    L(["await Navigator.push → Navigator.pop(context, valeur) ; null = aucun choix.", "await push → pop(context, valeur) ; null = walou.", 'await Navigator.push → Navigator.pop(context, value); null = no choice.'])
  ]
};

const ef = [
  ex('mob-x-20', 2, ["CC1, épreuve 2 : une petite évolution en direct", "CC1, épreuve 2 : tbdil sghir en direct", 'CC1, part 2: a small live change'],
    ["Dans l'application de films, affiche au-dessus de la liste le nombre de résultats de la recherche (« 2 résultats »). Explique quelle collection tu utilises.", "F application dyal films, werri fou9 liste ch7al mn résultat (« 2 résultats »). Chre7 chmen collection sta3melti.", 'In the film app, show the number of search results above the list ("2 résultats"). Explain which collection you use.'],
    [["Trois collections existent : catalogue, visibles, maListe.", "3 collections : catalogue, visibles, maListe.", 'Three collections exist: catalogue, visibles, maListe.']],
    [
      { t: ["Choisir la collection", "Khtar collection", 'Choose the collection'], b: ["`visibles` : ce sont les films **après** filtre. `catalogue.length` afficherait toujours 6.", "`visibles` : les films **mor** filtre. `catalogue.length` dima 6.", '`visibles`: the films **after** filtering. `catalogue.length` would always be 6.'] },
      { t: ["Ajouter le widget", "Zid widget", 'Add the widget'], b: ["Dans la Column, juste avant `Expanded`.", "F Column, 9bel `Expanded`.", 'In the Column, just before `Expanded`.'], code: "final films = visibles;\n…\nText('${films.length} résultats'),\nExpanded(child: …)" },
      { t: ["Montrer que ça marche", "Werri bli khdama", 'Show that it works'], b: ["Animation → 2 ; puis « rat » → 1 ; « xyz » → 0. Aucun `setState` à ajouter : celui de la recherche relance déjà `build()`.", "Animation → 2 ; « rat » → 1 ; « xyz » → 0. Ma t7tajch `setState` jdid.", 'Animation → 2; then "rat" → 1; "xyz" → 0. No extra `setState`: the search one already reruns `build()`.'] }
    ],
    ["`Text('${films.length} résultats')` avec la liste filtrée.", "`films.length`, liste filtrée.", "`Text('${films.length} résultats')` using the filtered list."],
    [["Créer une variable compteur mise à jour à la main : elle finit par être fausse.", "Compteur b yeddik : ghadi yghlet.", 'A hand-updated counter ends up wrong.']])
];

// =============================== TP Android natif ===============================
setCtx('mobile', 'films');
const qa = [
  single('mob-70', 1, ["Quel modèle choisir dans Android Studio pour avoir du **Java et du XML** ?", "Chmen modèle f Android Studio bach ykoun **Java w XML** ?", 'Which Android Studio template gives **Java and XML**?'],
    [['Empty Views Activity', 'Empty Views Activity', 'Empty Views Activity'], ['Empty Activity', 'Empty Activity', 'Empty Activity'], ['No Activity', 'No Activity', 'No Activity']], 0,
    ["« Empty Activity » crée un projet Kotlin / Compose, **sans** fichiers XML.", "« Empty Activity » = Kotlin / Compose, **bla** XML.", '"Empty Activity" creates a Kotlin / Compose project **without** XML files.'],
    [["Compose : pas de XML.", "Compose : bla XML.", 'Compose: no XML.'], ["Il faudrait tout créer et déclarer à la main.", "Khassek dir kolchi b yeddik.", 'You would create and declare everything by hand.']], ['projet']),
  single('mob-71', 2, ["Pourquoi rafraîchir « Ma liste » dans `onResume()` et pas dans `onCreate()` ?", "3lach n3awdo « Ma liste » f `onResume()` machi f `onCreate()` ?", 'Why refresh "My list" in `onResume()` rather than `onCreate()`?'],
    [["en revenant de la fiche, onCreate() n'est pas rappelée, onResume() oui", "mlli kanrej3o mn fiche, onCreate() ma kat3awedch, onResume() ah", 'coming back from the page, onCreate() is not called again but onResume() is'], ["onCreate() ne peut pas lire des données", "onCreate() ma t9derch t9ra data", 'onCreate() cannot read data'], ["onResume() est plus rapide", "onResume() asra3", 'onResume() is faster']], 0,
    ["`onResume()` s'exécute au premier affichage **et** à chaque retour. C'est l'équivalent du `setState()` au retour d'un écran Flutter.", "`onResume()` katkhdem f lowel **w** f kol rjou3. B7al `setState()` mor rjou3 f Flutter.", '`onResume()` runs on first display **and** on every return. It plays the part of `setState()` after coming back in Flutter.'],
    [["Elle le peut.", "T9der.", 'It can.'], ["Ce n'est pas une question de vitesse.", "Machi vitesse.", 'Speed is not the point.']], ['cycle']),
  single('mob-72', 2, ["Pourquoi les listes de `DataManager` sont-elles `static` ?", "3lach les listes dyal `DataManager` `static` ?", 'Why are the `DataManager` lists `static`?'],
    [["les trois Activities partagent les mêmes données", "3 Activities kaychtarko nefs data", 'the three Activities share the same data'], ["pour les sauvegarder sur le téléphone", "bach ytsauvegardaw f téléphone", 'to save them on the phone'], ["parce que ListView l'exige", "7it ListView kaytlebha", 'because ListView requires it']], 0,
    ["Un champ `static` appartient à la **classe** : une seule copie pour toute l'application, tant que le processus vit.", "`static` dyal **classe** : copie wa7da l application kamla, ma7ed processus 7ay.", 'A `static` field belongs to the **class**: one copy for the whole app while the process is alive.'],
    [["Si le processus est tué, tout est perdu.", "Ila processus tue, kolchi kaydi3.", 'If the process is killed, everything is lost.'], ["ListView veut seulement un adaptateur.", "ListView baghya ghir adaptateur.", 'ListView only needs an adapter.']], ['static']),
  order('mob-73', 2, ["Du clic sur un film filtré à la bonne fiche :", "Mn click 3la film filtré l fiche s7i7a :", 'From tapping a filtered film to the right page:'],
    [["filmsAffiches.get(position)", "filmsAffiches.get(position)", 'filmsAffiches.get(position)'], [".getId()", ".getId()", '.getId()'], ["intent.putExtra(\"FILM_ID\", id)", "intent.putExtra(\"FILM_ID\", id)", 'intent.putExtra("FILM_ID", id)'], ["startActivity(intent)", "startActivity(intent)", 'startActivity(intent)'], ["getIntent().getStringExtra(\"FILM_ID\")", "getIntent().getStringExtra(\"FILM_ID\")", 'getIntent().getStringExtra("FILM_ID")'], ["DataManager.getFilmById(id)", "DataManager.getFilmById(id)", 'DataManager.getFilmById(id)']],
    ["On transmet l'**identifiant**, jamais la position : elle change avec le filtre.", "Kansifto **id**, machi position : hiya katbeddel m3a filtre.", 'Pass the **id**, never the position: it changes with the filter.'], ['intent']),
  single('mob-74', 3, ["Dans « Ma liste », chaque ligne contient des boutons. Pourquoi mettre le clic sur `zone_info_film` plutôt que `setOnItemClickListener` ?", "F « Ma liste », kol ster fih boutons. 3lach click f `zone_info_film` machi `setOnItemClickListener` ?", 'Each "My list" row has buttons. Why put the click on `zone_info_film` instead of `setOnItemClickListener`?'],
    [["un bouton dans la ligne prend le focus et bloque le clic de la ligne", "bouton f ster kayakhod focus w kay7bess click dyal ster", 'a button in the row takes focus and blocks the row click'], ["ListView n'a pas de clic", "ListView ma fihach click", 'ListView has no click'], ["c'est plus joli", "zwin ktar", 'it looks better']], 0,
    ["Problème classique de ListView : un `Button` focusable dans la ligne empêche `onItemClick`. On pose donc un écouteur par vue, dans `getView()`.", "Mochkil ma3rouf : `Button` f ster kaymne3 `onItemClick`. Donc écouteur l kol vue f `getView()`.", 'A classic ListView issue: a focusable `Button` in the row stops `onItemClick`. So set one listener per view in `getView()`.'],
    [["Il existe et sert dans le catalogue.", "Kayn, sta3melnah f catalogue.", 'It exists and is used in the catalogue.'], ["C'est fonctionnel, pas esthétique.", "Machi l zwaq.", 'It is about behaviour, not looks.']], ['listview'])
];

const cFilms: Chapter = {
  id: 'films', module: 'mobile', order: 9,
  title: L(["TP — De Flutter à Android natif : Ma liste de films", "TP — Mn Flutter l Android natif : Ma liste de films", 'Lab — From Flutter to native Android: My film list']),
  summary: L(["Traduire l'application du CC1 en Java et XML : 3 Activities, Intent, ListView et ArrayAdapter personnalisé, données partagées, onResume. Avec les morceaux de code coupés dans le PDF.", "Terjem application dyal CC1 l Java w XML : 3 Activities, Intent, ListView w ArrayAdapter, data mochtaraka, onResume. M3a tarf dyal code li m9to3 f PDF.", 'Translate the CC1 app to Java and XML: 3 Activities, Intent, ListView and a custom ArrayAdapter, shared data, onResume. Includes the code cut off in the PDF.']),
  estimatedMinutes: 60,
  sections: [
    key(["Même application, autre langage. **Écran** = une Activity (`.java` + `.xml`). **Navigation** = `Intent`. **Liste** = `ListView` + adaptateur. **Mise à jour au retour** = `onResume()`.", "Nefs application, langage akhor. **Écran** = Activity (`.java` + `.xml`). **Navigation** = `Intent`. **Liste** = `ListView` + adaptateur. **Mise à jour f rjou3** = `onResume()`.", 'Same app, other language. **Screen** = an Activity (`.java` + `.xml`). **Navigation** = `Intent`. **List** = `ListView` + adapter. **Refresh on return** = `onResume()`.']),
    h(['1. Le dictionnaire Flutter → Android', '1. 9amous Flutter → Android', '1. The Flutter → Android dictionary']),
    table(['Flutter', ['Android natif', 'Android natif', 'Native Android']], [
      [['`Scaffold` dans un widget', '`Scaffold` f widget', '`Scaffold` in a widget'], ['`Activity` + layout XML', '`Activity` + layout XML', '`Activity` + XML layout']],
      ['`Navigator.push(… film)`', '`Intent` + `putExtra("FILM_ID", id)`'],
      ['`ListView.builder`', '`ListView` + `ArrayAdapter`'],
      [['`setState()` au retour', '`setState()` f rjou3', '`setState()` on return'], '`onResume()`'],
      [['variable partagée', 'variable mochtaraka', 'shared variable'], ['classe `DataManager`, listes `static`', 'classe `DataManager`, listes `static`', '`DataManager` class, `static` lists']],
      ['`onChanged` (TextField)', '`TextWatcher.onTextChanged` (EditText)'],
      ['`onTap`', '`setOnItemClickListener` / `setOnClickListener`']
    ]),
    h(['2. Les fichiers', '2. Les fichiers', '2. The files']),
    code(`java/com.example.malistedefilm/
  Film.java            modèle : id, titre, genre, resume, estVu
  DataManager.java     les 6 films + maListe (static)
  MainActivity.java    écran 1 : catalogue, recherche, filtres
  DetailActivity.java  écran 2 : fiche, ajouter / retirer
  MaListeActivity.java écran 3 : statuts et compteurs
res/layout/
  activity_main.xml  activity_detail.xml  activity_ma_liste.xml
  item_ma_liste.xml    une ligne de « Ma liste »`, 'text'),
    trap(["Projet : **Empty Views Activity**, langage **Java**, API 24. Le manifeste doit déclarer les 3 Activities ; seule `MainActivity` a le filtre MAIN / LAUNCHER. Avec un Android Studio récent, enlève `package=\"…\"` du manifeste : le nom est déjà dans `namespace` (build.gradle).", "Projet : **Empty Views Activity**, **Java**, API 24. Manifeste fih 3 Activities ; ghir `MainActivity` b MAIN / LAUNCHER. F Android Studio jdid, 7eyyed `package=\"…\"` mn manifeste : smiya deja f `namespace` (build.gradle).", 'Project: **Empty Views Activity**, **Java**, API 24. The manifest declares the 3 Activities; only `MainActivity` has the MAIN / LAUNCHER filter. With a recent Android Studio, remove `package="…"` from the manifest: the name is already in `namespace` (build.gradle).']),
    h(['3. DataManager : la mémoire commune', '3. DataManager : mémoire mochtaraka', '3. DataManager: the shared memory']),
    code(`public class DataManager {
    private static List<Film> catalogue = new ArrayList<>();
    private static List<Film> maListe   = new ArrayList<>();
    private static boolean estInitialise = false;

    public static void initialiserDonnees() {
        if (estInitialise) return;          // sinon 6 films de plus à chaque rotation
        catalogue.add(new Film("1", "Coco", "Animation", "…"));
        // … 5 autres
        estInitialise = true;
    }
    public static boolean estDansMaListe(String id) {
        for (Film f : maListe) if (f.getId().equals(id)) return true;
        return false;
    }
    public static void ajouterAMaListe(Film film) {
        if (!estDansMaListe(film.getId())) {   // pas de doublon
            film.setEstVu(false);
            maListe.add(film);
        }
    }
    public static void retirerDeMaListe(String id) {
        maListe.removeIf(f -> f.getId().equals(id));
    }
}`, 'java'),
    trap(["En Java, on compare deux textes avec `equals`, **pas** avec `==` (qui compare les objets).", "F Java, texte kayt9aren b `equals`, **machi** b `==`.", 'In Java compare text with `equals`, **not** `==` (which compares objects).']),
    h(['4. Écran 1 : catalogue, recherche et filtre', '4. Écran 1 : catalogue, recherche w filtre', '4. Screen 1: catalogue, search and filter']),
    code(`private void filtrerCatalogue() {
    String recherche = edtRecherche.getText().toString().toLowerCase().trim();
    filmsAffiches.clear();
    for (Film f : DataManager.getCatalogue()) {
        boolean okGenre = genreSelectionne.equals("Tous") || f.getGenre().equals(genreSelectionne);
        boolean okTitre = recherche.isEmpty() || f.getTitre().toLowerCase().contains(recherche);
        if (okGenre && okTitre) filmsAffiches.add(f);
    }
    // vide → message visible, liste GONE ; sinon l'inverse, puis setAdapter(...)
}`, 'java'),
    p(["**Attention, le code du PDF est coupé** entre les pages 9 et 10 : il manque le contenu du clic et la fin de `onCreate()`. Sans cela, le projet ne compile pas. Voici la partie manquante :", "**Redd balek, l-code f PDF m9to3** bin page 9 w 10 : na9es li f west click w lekher dyal `onCreate()`. Blah projet ma kaycompilich. Hahowa li na9es :", '**Careful, the PDF code is cut** between pages 9 and 10: the click body and the end of `onCreate()` are missing. Without them the project does not compile. Here is the missing part:']),
    code(`        listCatalogue.setOnItemClickListener((parent, view, position, id) -> {
            Intent intent = new Intent(MainActivity.this, DetailActivity.class);
            intent.putExtra("FILM_ID", filmsAffiches.get(position).getId());
            startActivity(intent);
        });

        filtrerCatalogue();     // premier affichage : sans cet appel, l'écran est vide
    }                           // fin de onCreate()`, 'java', ['MainActivity.java : à ajouter', 'MainActivity.java : zid hadchi', 'MainActivity.java: add this']),
    h(['5. Écran 2 : la fiche', '5. Écran 2 : fiche', '5. Screen 2: the film page']),
    code(`String filmId = getIntent().getStringExtra("FILM_ID");
filmCourant = DataManager.getFilmById(filmId);

btnActionListe.setOnClickListener(v -> {
    if (DataManager.estDansMaListe(filmCourant.getId())) {
        DataManager.retirerDeMaListe(filmCourant.getId());
        Toast.makeText(this, "Retiré de votre liste", Toast.LENGTH_SHORT).show();
    } else {
        DataManager.ajouterAMaListe(filmCourant);
        Toast.makeText(this, "Ajouté à votre liste", Toast.LENGTH_SHORT).show();
    }
    mettreAJourBouton();    // change le texte du bouton
});`, 'java'),
    h(['6. Écran 3 : Ma liste', '6. Écran 3 : Ma liste', '6. Screen 3: My list']),
    p(["Chaque ligne a 4 vues et 3 actions : `simple_list_item_1` ne suffit plus. On crée un `ArrayAdapter` et on redéfinit `getView()`, qui fabrique **une ligne**.", "Kol ster fih 4 vues w 3 actions : `simple_list_item_1` ma kafich. Kansaybo `ArrayAdapter` w kanbeddlo `getView()`, li kaysaweb **ster wa7ed**.", 'Each row has 4 views and 3 actions: `simple_list_item_1` is not enough. Create an `ArrayAdapter` and override `getView()`, which builds **one row**.']),
    code(`@Override protected void onResume() {
    super.onResume();
    rafraichirEcran();      // au premier affichage ET à chaque retour
}

// dans rafraichirEcran() :
int aVoir = 0, vu = 0;
for (Film f : maListe) { if (f.isEstVu()) vu++; else aVoir++; }
txtCompteurs.setText(aVoir + " à voir • " + vu + " vu");

ArrayAdapter<Film> adapter = new ArrayAdapter<Film>(this, R.layout.item_ma_liste, maListe) {
    @NonNull @Override
    public View getView(int position, @Nullable View convertView, @NonNull ViewGroup parent) {
        if (convertView == null)        // recycler la ligne si possible
            convertView = getLayoutInflater().inflate(R.layout.item_ma_liste, parent, false);
        Film film = getItem(position);
        // … findViewById, setText …
        btnToggle.setOnClickListener(v -> { film.setEstVu(!film.isEstVu()); rafraichirEcran(); });
        btnRetirer.setOnClickListener(v -> {
            DataManager.retirerDeMaListe(film.getId());
            rafraichirEcran();
        });
        return convertView;             // ← coupé dans le PDF (page 17)
    }
};
listPersonnelle.setAdapter(adapter);    // ← coupé aussi : sans lui, la liste reste vide`, 'java'),
    trap(["Deuxième coupure du PDF, page 17 : il manque `return convertView;`, les accolades et `listPersonnelle.setAdapter(adapter);`.", "9et3a tanya f PDF, page 17 : na9es `return convertView;`, les accolades w `listPersonnelle.setAdapter(adapter);`.", 'Second cut in the PDF, page 17: `return convertView;`, the closing braces and `listPersonnelle.setAdapter(adapter);` are missing.']),
    h(['7. Les 4 scénarios de validation', '7. 4 scénarios', '7. The 4 validation scenarios']),
    table([['N°', 'N°', 'No.'], ['Action', 'Action', 'Action'], ['Attendu', 'Khassou ykoun', 'Expected'], ['Ce que ça teste', 'Chno kaytester', 'What it tests']], [
      ['A', ['Ajouter Coco et Ratatouille, marquer Coco vu', 'Zid Coco w Ratatouille, Coco vu', 'Add Coco and Ratatouille, mark Coco seen'], '2 à voir • 0 vu → 1 à voir • 1 vu', ['compteurs', 'compteurs', 'counters']],
      ['B', ['Anim. + « RAT », toucher le résultat', 'Anim. + « RAT », click', 'Anim. + "RAT", tap the result'], ['la fiche de Ratatouille', 'fiche dyal Ratatouille', 'the Ratatouille page'], ['id et non position', 'id machi position', 'id, not position']],
      ['C', ['Chercher « xyz », puis effacer', '« xyz », w mse7', 'Search "xyz", then clear'], ['« Aucun film trouvé », puis 6 films', '« Aucun film trouvé », w 6 films', '"Aucun film trouvé", then 6 films'], ['liste vide', 'liste khawya', 'empty list']],
      ['D', ['Coco à voir, retirer Ratatouille puis Coco', 'Coco à voir, 7eyyed Ratatouille w Coco', 'Coco to watch, remove Ratatouille then Coco'], '1 à voir • 0 vu → 0 à voir • 0 vu', ['retrait', '7eyyed', 'removal']]
    ]),
    quiz('mob-70', 'mob-71', 'mob-72', 'mob-73', 'mob-74')
  ],
  keyPoints: [
    L(["Intent + putExtra(id) pour ouvrir ; getStringExtra puis getFilmById pour lire.", "Intent + putExtra(id) ; getStringExtra w getFilmById.", 'Intent + putExtra(id) to open; getStringExtra then getFilmById to read.']),
    L(["onResume() rafraîchit l'écran à chaque retour.", "onResume() kay7eyyen l'écran f kol rjou3.", 'onResume() refreshes the screen on each return.']),
    L(["Ligne complexe = ArrayAdapter + getView() + return convertView + setAdapter.", "Ster m39ed = ArrayAdapter + getView() + return convertView + setAdapter.", 'Complex row = ArrayAdapter + getView() + return convertView + setAdapter.']),
    L(["PDF coupé pages 9 et 17 : ajouter les deux morceaux.", "PDF m9to3 f 9 w 17 : zid jouj tarfat.", 'PDF cut on pages 9 and 17: add both pieces.'])
  ]
};

const ea = [
  ex('mob-x-21', 3, ["Ajouter un filtre « Vus » dans Ma liste", "Zid filtre « Vus » f Ma liste", 'Add a "Seen" filter to My list'],
    ["Dans `MaListeActivity`, ajoute un bouton qui affiche seulement les films vus, puis tous les films au clic suivant. Les compteurs doivent continuer à porter sur toute la liste.", "F `MaListeActivity`, zid bouton kaywerri ghir films vus, w ga3 les films f click tani. Compteurs khasshom yb9aw 3la liste kamla.", 'In `MaListeActivity`, add a button showing only seen films, then all films on the next tap. The counters must still cover the whole list.'],
    [["Ne modifie pas DataManager.getMaListe() : construis une seconde liste.", "Ma tbeddelch getMaListe() : saweb liste tanya.", 'Do not alter DataManager.getMaListe(): build a second list.']],
    [
      { t: ["L'état du filtre", "État dyal filtre", 'The filter state'], b: ["Un booléen dans l'Activity.", "Boolean f Activity.", 'A boolean in the Activity.'], code: 'private boolean seulementVus = false;\n\n// dans onCreate()\nfindViewById(R.id.btn_filtre_vus).setOnClickListener(v -> {\n    seulementVus = !seulementVus;\n    rafraichirEcran();\n});' },
      { t: ["La liste affichée", "Liste li katban", 'The displayed list'], b: ["Une copie filtrée ; `maListe` reste intacte.", "Copie filtrée ; `maListe` ma kat9assch.", 'A filtered copy; `maListe` is untouched.'], code: 'List<Film> affiches = new ArrayList<>();\nfor (Film f : maListe) {\n    if (!seulementVus || f.isEstVu()) affiches.add(f);\n}' },
      { t: ["L'adaptateur", "Adaptateur", 'The adapter'], b: ["Il reçoit `affiches` ; les compteurs parcourent toujours `maListe`.", "Kayakhod `affiches` ; compteurs dima mn `maListe`.", 'It takes `affiches`; the counters still loop over `maListe`.'], code: 'new ArrayAdapter<Film>(this, R.layout.item_ma_liste, affiches) { … }' }
    ],
    ["Une liste filtrée pour l'affichage, la liste complète pour les compteurs.", "Liste filtrée l affichage, kamla l compteurs.", 'A filtered list for display, the full one for counters.'],
    [["Supprimer les films non vus de maListe pour filtrer : ils sont perdus.", "Tmse7 films mn maListe : kaydi3o.", 'Removing unseen films from maListe to filter: they are lost.']])
];

export const filmsChapters = [cFlutter, cFilms];
export const filmsQuestions = [...qf, ...qa];
export const filmsExercises = [...ef, ...ea];
setCtx('mobile', 'flutter');
const rf = [
  ref('r-mob-17', 'final r = await Navigator.push<T>(context, MaterialPageRoute<T>(builder: (_) => Ecran())); · Navigator.pop(context, v);', ['Flutter : ouvrir et recevoir une réponse', 'Flutter : 7ell w khod jawab', 'Flutter: open and get an answer']),
  ref('r-mob-18', 'ListView.builder(itemCount: l.length, itemBuilder: (context, i) => ListTile(title: Text(l[i].titre)))', ['Flutter : liste', 'Flutter : liste', 'Flutter: list'])
];
setCtx('mobile', 'films');
const ra = [ref('r-mob-19', 'edt.addTextChangedListener(new TextWatcher() { … onTextChanged(…) { filtrer(); } })', ['Recherche pendant la frappe', 'Recherche w nta katkteb', 'Search while typing'])];
export const filmsReference = [...rf, ...ra];
