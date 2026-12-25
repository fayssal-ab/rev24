import { setCtx, L, h, p, def, tip, trap, exam, key, table, code, steps, quiz, single, multi, cmd, order, ex, ref } from '../lib';
import type { Module, Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';
import { efChapters, efQuestions, efExercises, efReference } from './ef';
import { idChapters, idQuestions, idExercises, idReference } from './identity';

/**
 * .NET (Mme N. Bensalah) — rewritten from cours/dotnet/: C# et POO (classes, visibilité, propriétés,
 * constructeurs, static, héritage), TP2, cours ASP.NET MVC (CLR, JIT, BCL, MVC, routage), ateliers 1 et 2 ;
 * ateliers 3 (suite) à 5 (Entity Framework, EF Core, Identity) in ./ef.ts.
 */

type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
const chap = (id: string, order: number, title: T3, summary: T3, minutes: number, sections: Chapter['sections'], keyPoints: T3[]): Chapter => ({
  id, module: 'dotnet', order, title: L(title), summary: L(summary), estimatedMinutes: minutes, sections, keyPoints: keyPoints.map(L)
});

// =====================================================================================
// 1. C# et POO
// =====================================================================================
setCtx('dotnet', 'd-poo');
const q1: Question[] = [
  single('dq-01', 1, ['Visibilité **par défaut** d\'un attribut de classe en C# :', 'Visibilité **par défaut** f C# :', 'Default member visibility in C#:'],
    [['private', 'private', 'private'], ['public', 'public', 'public'], ['protected', 'protected', 'protected']], 0,
    ['Par défaut un membre est **private** : `voiture.Color = "red"` ne compile pas tant que `Color` n\'est pas `public` (ou exposé par une propriété).', 'private par défaut.', 'private by default.'],
    [['Il faut l\'écrire explicitement.', 'Khass tktebha.', 'Must be explicit.'], NO], ['visibilite']),
  single('dq-02', 1, ['`public string Name { get; set; }` est…', 'Hadi chno ?', 'This is…'],
    [['une propriété auto-implémentée', 'propriété auto', 'an auto-property'], ['un champ public', 'champ public', 'a public field'], ['un constructeur', 'constructeur', 'a constructor']], 0,
    ['Propriété auto-implémentée : le compilateur crée le champ caché. Sans `set` → **lecture seule** ; sans `get` → écriture seule.', 'Propriété auto.', 'Auto-property.'],
    [['Un champ n\'a pas de `{ get; set; }`.', 'Champ bla get/set.', 'Fields have no accessors.'], NO], ['proprietes']),
  single('dq-03', 2, ['On ajoute à `CompteBancaire` un constructeur à 3 paramètres. `new CompteBancaire()` …', 'Zdna constructeur b 3 paramètres. `new CompteBancaire()` …', 'After adding a 3-parameter constructor, `new CompteBancaire()`…'],
    [['ne compile plus, sauf si on redéclare un constructeur sans paramètre', 'ma kaycompilach ila ma zdtich constructeur khawi', 'fails unless you add a parameterless one'], ['marche toujours', 'kaykhdem', 'still works'], ['crée un objet null', 'null', 'creates null']], 0,
    ['Le constructeur par défaut implicite **disparaît** dès qu\'on en écrit un autre ; il faut ajouter `public CompteBancaire() { }`.', 'Constructeur par défaut kaymchi.', 'The implicit default disappears.'],
    [NO, NO], ['constructeur']),
  single('dq-04', 2, ['Un compteur d\'objets créés, partagé par toutes les instances de `Personne`, doit être…', 'Compteur partagé bin ga3 objets :', 'A counter shared by all instances must be…'],
    [['static', 'static', 'static'], ['private', 'private', 'private'], ['virtual', 'virtual', 'virtual']], 0,
    ['`public static int NbrPersonnes { get; set; }` incrémenté dans chaque constructeur, lu par `Personne.NbrPersonnes` (via la **classe**, pas l\'objet).', 'static, Personne.NbrPersonnes.', 'static, accessed via the class.'],
    [['private ne change pas le partage.', 'private ma kaypartagich.', 'private does not share.'], ['virtual sert à la redéfinition.', 'virtual = redéfinition.', 'virtual is for overriding.']], ['static']),
  multi('dq-05', 2, ['Pour redéfinir `FonctionA2` de `ClassA` dans `ClassB : ClassA` :', 'Bach tredéfini FonctionA2 :', 'To override FonctionA2:'],
    [['la déclarer virtual dans ClassA', 'virtual f ClassA', 'virtual in ClassA'], ['la déclarer override dans ClassB', 'override f ClassB', 'override in ClassB'], ['la déclarer static', 'static', 'static'], ['appeler la version mère avec base.FonctionA2()', 'base.FonctionA2()', 'base.FonctionA2()']], [0, 1, 3],
    ['`virtual` (mère) + `override` (fille). `base.` appelle la version de la classe mère, ex. `base.ToString() + " Enseignant [salaire=…]"`.', 'virtual + override + base.', 'virtual + override + base.'],
    [['Une méthode static ne se redéfinit pas.', 'static ma kattredéfinach.', 'Static cannot be overridden.']], ['heritage']),
  single('dq-06', 2, ['Laquelle est **fausse** ?', 'Ach mn wa7da **ghalta** ?', 'Which is **invalid**?'],
    [['Enseignant e = new Personne(4, "Adib", "Abdellah");', 'Enseignant = new Personne', 'Enseignant = new Personne'], ['Personne e = new Enseignant(4, "Adib", "Abdellah", 40000);', 'Personne = new Enseignant', 'Personne = new Enseignant'], ['Enseignant e = new Enseignant(4, "Adib", "Abdellah", 40000);', 'Enseignant = new Enseignant', 'Enseignant = new Enseignant']], 0,
    ['Une **fille est une mère** (un Enseignant est une Personne) mais pas l\'inverse. `is` teste le type : `enseignant2 is Personne` → True.', 'Fille = mère, machi l3ks.', 'A child is-a parent, not the reverse.'],
    [['Valide : un Enseignant est une Personne.', 'S7i7a.', 'Valid.'], ['Valide.', 'S7i7a.', 'Valid.']], ['heritage']),
  cmd('dq-07', 2, ['Déclaration de la classe `Etudiant` qui hérite de `Personne` :', 'Etudiant kayhérité mn Personne :', 'Declare Etudiant inheriting Personne:'],
    ['class Etudiant : Personne', 'public class Etudiant : Personne', 'class Etudiant:Personne'],
    ['En C#, l\'héritage s\'écrit avec `:` (pas `extends` comme en Java).', ': machi extends.', '`:` not `extends`.'],
    { 'class Etudiant extends Personne': ['`extends`, c\'est Java.', 'Hadi Java.', 'That is Java.'] }, ['heritage']),
  single('dq-08', 2, ['Le constructeur `public Enseignant(int num, string nom, string prenom, int salaire) : base(num, nom, prenom)`…', 'Had constructeur…', 'This constructor…'],
    [['appelle d\'abord le constructeur de Personne avec num, nom, prenom', 'kay3iyet l constructeur dyal Personne', 'calls Personne\'s constructor first'], ['crée deux objets', 'jouj objets', 'creates two objects'], ['est une erreur', 'ghalat', 'is an error']], 0,
    ['`: base(...)` transmet les paramètres communs au constructeur de la **classe mère** ; le corps initialise ensuite `Salaire`.', ': base(...) = constructeur mère.', ': base(...) = parent constructor.'], [NO, NO], ['heritage'])
];
const e1: Exercise[] = [
  ex('dx-1', 2, ['Personne avec âge contrôlé', 'Personne b âge contrôlé', 'Person with a checked age'],
    ['Cours, exercice 1 : classe `Personne` avec `Nom`, `Prenom`, `Age` ; l\'âge doit être strictement entre 0 et 100.', 'Age bin 0 w 100.', 'Age between 0 and 100.'],
    [['Une propriété avec un champ privé et un `set` qui vérifie `value`.', 'set kaychouf value.', 'Validate in the setter.']],
    [{ t: ['Propriété avec contrôle', 'Contrôle', 'Validation'], b: ['Champ privé + `set` qui refuse les valeurs hors bornes.', 'Champ privé + set.', 'Private field + setter.'], code: 'public class Personne\n{\n    public string Nom { get; set; }\n    public string Prenom { get; set; }\n    private int age;\n    public int Age\n    {\n        get => age;\n        set\n        {\n            if (value <= 0 || value >= 100)\n                throw new ArgumentOutOfRangeException(nameof(value), "0 < Age < 100");\n            age = value;\n        }\n    }\n    public override string ToString() => $"{Prenom} {Nom}, {Age} ans";\n}' }],
    ['Le setter vérifie `value` avant d\'écrire dans le champ privé.', 'Setter kaychouf value.', 'The setter validates value.'],
    [['Mettre le contrôle dans Main au lieu de la classe.', 'Contrôle f Main.', 'Checking in Main instead.']]),
  ex('dx-2', 2, ['Employé, temps plein et consultant', 'Employé w consultant', 'Employee hierarchy'],
    ['TP2, exercice 4 : `Employe` (Nom, Numero), `EmployeATempsPlein` (SalaireMensuel), `Consultant` (TauxHoraire, HeuresTravaillees) ; afficher les détails de chacun.', 'Héritage Employé.', 'Employee inheritance.'],
    [['ToString virtuel dans la mère, override dans les filles.', 'override ToString.', 'override ToString.']],
    [{ t: ['Classes', 'Classes', 'Classes'], b: ['La mère porte le commun ; chaque fille ajoute ses propriétés et appelle `base(...)`.', 'Mère commun, fille zyada.', 'Parent common, child extra.'], code: 'class Employe\n{\n    public string Nom { get; set; }\n    public int Numero { get; set; }\n    public Employe(string nom, int numero) { Nom = nom; Numero = numero; }\n    public override string ToString() => $"#{Numero} {Nom}";\n}\nclass EmployeATempsPlein : Employe\n{\n    public double SalaireMensuel { get; set; }\n    public EmployeATempsPlein(string nom, int num, double salaire) : base(nom, num) { SalaireMensuel = salaire; }\n    public override string ToString() => base.ToString() + $" — temps plein, {SalaireMensuel} DH/mois";\n}\nclass Consultant : Employe\n{\n    public double TauxHoraire { get; set; }\n    public int HeuresTravaillees { get; set; }\n    public Consultant(string nom, int num, double taux, int heures) : base(nom, num) { TauxHoraire = taux; HeuresTravaillees = heures; }\n    public override string ToString() => base.ToString() + $" — consultant, {TauxHoraire * HeuresTravaillees} DH";\n}' },
     { t: ['Test', 'Test', 'Test'], b: ['Une liste de `Employe` contient les deux types (polymorphisme).', 'List<Employe>.', 'List<Employe>.'], code: 'var employes = new List<Employe> {\n    new EmployeATempsPlein("Sara", 1, 12000),\n    new Consultant("Omar", 2, 300, 40)\n};\nforeach (var e in employes) Console.WriteLine(e);' }],
    ['Héritage avec `: base(...)` et `override ToString()` ; liste polymorphe.', 'base + override.', 'base + override.'],
    [['Recopier Nom et Numero dans chaque fille.', 'T3awd Nom f kol fille.', 'Duplicating common fields.']])
];
const c1 = chap('d-poo', 1, ['C# et programmation orientée objet', 'C# w POO', 'C# and object-oriented programming'],
  ['Objet et classe, instanciation avec new, visibilité, initialisation, ToString, propriétés get/set, constructeurs, membres statiques, héritage (virtual, override, base, is) — cours et TP2.', 'Classe, propriétés, constructeurs, static, héritage.', 'Classes, properties, constructors, static, inheritance.'], 40, [
    key(['**Classe** = structure d\'un objet ; **objet** = instance créée avec `new`. Membres **private** par défaut. **Propriétés** `{ get; set; }`. **Constructeur** = même nom que la classe, sans type de retour. **static** = partagé. **Héritage** : `class Fille : Mere`, `virtual` / `override`, `base`.', 'Classe, new, private, propriétés, static, héritage.', 'Class, new, private, properties, static, inheritance.']),
    h(['1. Classe et objet', '1. Classe w objet', '1. Class and object']),
    p(['Visual Studio : clic droit sur le projet → **Ajouter → Classe**. La classe ne doit pas forcément porter le nom du fichier ; un fichier peut contenir plusieurs classes ; `Main()` est le point d\'entrée.', 'Ajouter → Classe ; Main point d\'entrée.', 'Add → Class; Main is the entry point.']),
    code('class Voiture\n{\n    public string Color;\n    public string Model;\n    public int Price;\n    public override string ToString() => "Voiture [Color=" + Color + ", Model=" + Model + ", Price=" + Price + "]";\n}\n\nstatic void Main(string[] args)\n{\n    Voiture voiture = new Voiture();   // classe, nom, new, constructeur\n    voiture.Color = "red";\n    voiture.Model = "Toyota";\n    voiture.Price = 167000;\n    Console.WriteLine($"Les caractéristiques sont : {voiture.Color} {voiture.Model}");\n    Console.WriteLine(voiture);        // appelle ToString()\n}', 'java', ['Instanciation et ToString', 'new w ToString', 'new and ToString']),
    trap(['Sans `override ToString()`, `Console.WriteLine(voiture)` affiche seulement le **nom de la classe** (`MaPremiereApplication.Voiture`).', 'Bla ToString = smiya dyal classe.', 'Without ToString you get the class name.']),
    h(['2. Propriétés et constructeurs', '2. Propriétés w constructeurs', '2. Properties and constructors']),
    code('class Person\n{\n    private string name;            // champ\n    public string Name               // propriété\n    {\n        get => name;\n        set => name = value;\n    }\n    public int Age { get; }          // lecture seule\n}\n\npublic class CompteBancaire\n{\n    private string titulaire, devise;\n    private double solde;\n    public CompteBancaire(string titulaire, double solde, string devise)\n    {\n        this.titulaire = titulaire; this.solde = solde; this.devise = devise;\n    }\n    public CompteBancaire() { }      // à redéclarer si on veut encore new CompteBancaire()\n}', 'java'),
    p(['**Initialiseur d\'objet** : `new Personne { Name = "Nouhaila", Num = 100 }` appelle le constructeur sans paramètre puis les `set`.', 'Initialiseur d\'objet.', 'Object initializer.']),
    h(['3. Membres statiques', '3. Static', '3. Static members']),
    code('public class Personne\n{\n    public static int NbrPersonnes { get; set; }\n    public Personne() { NbrPersonnes++; }\n}\nConsole.WriteLine(Personne.NbrPersonnes);   // via la classe', 'java'),
    h(['4. Héritage', '4. Héritage', '4. Inheritance']),
    p(['Quand plusieurs classes partagent attributs et méthodes (Enseignant et Etudiant ont ID, nom, prénom), on les met dans une **classe mère** `Personne`. L\'héritage permet de **récupérer** le comportement, **ajouter** des membres et **modifier** (redéfinir) des méthodes.', 'Mère = commun ; fille = récupère, zid, beddel.', 'Parent = shared; child reuses, adds, overrides.']),
    code('class Enseignant : Personne\n{\n    public int Salaire { get; set; }\n    public Enseignant(int num, string nom, string prenom, int salaire) : base(num, nom, prenom) { Salaire = salaire; }\n    public Enseignant() { }\n    public override string ToString() => base.ToString() + " Enseignant [salaire=" + Salaire + "]";\n}\nPersonne p = new Enseignant(4, "Adib", "Abdellah", 40000);   // OK\nConsole.WriteLine(p is Enseignant);                          // True', 'java'),
    table([['Mot-clé', 'Mot-clé', 'Keyword'], ['Rôle', 'Dawr', 'Role']], [
      ['`: Mere`', ['hériter d\'une classe', 'hérité', 'inherit']], ['`virtual`', ['méthode redéfinissable (classe mère)', 'kattredéfina', 'overridable']], ['`override`', ['redéfinir (classe fille)', 'redéfinir', 'override']],
      ['`base`', ['appeler le constructeur ou une méthode de la mère', 'mère', 'call parent']], ['`is`', ['tester le type d\'un objet', 'test type', 'type test']], ['`this`', ['l\'objet courant', 'objet courant', 'current object']]
    ]),
    exam(['Exercices du cours : classe **Cercle** (rayon, `GetArea()` = πr², `GetPerimeter()` = 2πr) et **Complex** (constructeur, propriétés, `ToString()` → « (1, -2) », `GetMagnitude()` = √(a²+b²), `Sum`).', 'Cercle w Complex.', 'Circle and Complex.']),
    quiz('dq-01', 'dq-02', 'dq-03', 'dq-04', 'dq-05', 'dq-06', 'dq-07', 'dq-08')
  ], [
    ['Membres private par défaut ; propriétés { get; set; }.', 'private, propriétés.', 'private, properties.'],
    ['Écrire un constructeur supprime le constructeur par défaut implicite.', 'Constructeur par défaut.', 'Default constructor.'],
    ['static = partagé, accès par la classe.', 'static.', 'static.'],
    ['Héritage : `:`, virtual/override, base(...), is.', 'Héritage.', 'Inheritance.']
  ]);

// =====================================================================================
// 2. .NET et ASP.NET MVC (cours)
// =====================================================================================
setCtx('dotnet', 'd-mvc');
const q2: Question[] = [
  single('dq-10', 1, ['Le **CLR** est…', '**CLR** howa…', 'The **CLR** is…'],
    [['la machine virtuelle de .NET qui exécute le code (comme la JVM)', 'machine virtuelle dyal .NET', '.NET\'s runtime (like the JVM)'], ['un langage de programmation', 'langage', 'a language'], ['le serveur web', 'serveur web', 'the web server']], 0,
    ['**CLR** (Common Language Runtime) : compile le **CIL** en code natif avec le **JIT**, gère sécurité, mémoire, processus et threads.', 'CLR = runtime + JIT.', 'CLR = runtime + JIT.'],
    [NO, ['Le serveur web par défaut est IIS.', 'Serveur = IIS.', 'The web server is IIS.']], ['clr']),
  order('dq-11', 2, ['Du code source à l\'exécution :', 'Mn code l exécution :', 'From source to execution:'],
    [['Code C# (ou VB.NET, F#…)', 'Code C#', 'C# code'], ['Compilation en CIL (assembly .dll / .exe)', 'CIL', 'CIL'], ['Le CLR charge l\'assembly', 'CLR', 'CLR loads it'], ['Le JIT traduit en code natif au moment de l\'exécution', 'JIT', 'JIT to native']],
    ['La compilation produit du **CIL** (langage intermédiaire) dans une **assembly** ; le **JIT** le traduit en code machine « juste à temps ».', 'C# → CIL → JIT → natif.', 'C# → CIL → JIT → native.'], ['clr']),
  single('dq-12', 2, ['Différence entre **espace de noms** et **assembly** :', 'Namespace vs assembly :', 'Namespace vs assembly:'],
    [['Le namespace regroupe logiquement des classes ; l\'assembly est le fichier (.dll) qui les contient', 'namespace = boîte logique ; assembly = fichier .dll', 'namespace = logical grouping; assembly = .dll file'], ['C\'est la même chose', 'Nefs l7aja', 'Same thing'], ['L\'assembly est un dossier du projet', 'Dossier', 'A project folder']], 0,
    ['**Namespace** : « boîte » logique (ex. `Appweb.Controllers`). **Assembly** : fichier DLL/EXE compilé. Une assembly peut contenir plusieurs namespaces.', 'Logique vs fichier.', 'Logical vs file.'], [NO, NO], ['bases']),
  multi('dq-13', 1, ['Rôles dans MVC :', 'Adwar f MVC :', 'MVC roles:'],
    [['Modèle : classes qui représentent les données', 'Modèle = données', 'Model = data'], ['Vue : pages HTML/Razor affichées', 'Vue = affichage', 'View = display'], ['Contrôleur : reçoit la requête, sollicite le modèle, choisit la vue', 'Contrôleur = requête', 'Controller = request'], ['Vue : accès direct à la base de données', 'Vue = base', 'View = DB access']], [0, 1, 2],
    ['MVC (Trygve Reenskaug, 1978) sépare **données**, **affichage** et **actions**. ASP.NET MVC : Scott Guthrie, 2007, intégré en 2009.', 'M, V, C.', 'M, V, C.'],
    [['La vue n\'accède pas à la base : c\'est le rôle du modèle.', 'Vue ma katdkholch l base.', 'Views do not touch the DB.']], ['mvc']),
  order('dq-14', 2, ['Déroulement d\'une requête ASP.NET MVC :', 'Marahil requête :', 'Request flow:'],
    [['Le client déclenche une action → requête HTTP', 'Client → requête', 'Client → request'], ['Le routage choisit contrôleur et action', 'Routage', 'Routing'], ['Le contrôleur sollicite le modèle', 'Contrôleur → modèle', 'Controller → model'], ['Le modèle renvoie les données', 'Modèle → données', 'Model → data'], ['Le contrôleur passe les données à la vue', 'Contrôleur → vue', 'Controller → view'], ['La vue génère le HTML renvoyé au client', 'Vue → HTML', 'View → HTML']],
    ['Requête → routage → contrôleur → modèle → contrôleur → vue → HTML.', 'Requête → HTML.', 'Request → HTML.'], ['mvc']),
  single('dq-15', 2, ['Avec la route `{controller=Home}/{action=Index}/{id?}`, l\'URL `/Etudiant/Edit/5` appelle…', 'URL /Etudiant/Edit/5 kat3iyet…', 'URL /Etudiant/Edit/5 calls…'],
    [['EtudiantController.Edit(5)', 'EtudiantController.Edit(5)', 'EtudiantController.Edit(5)'], ['HomeController.Index()', 'Home.Index', 'Home.Index'], ['EditController.Etudiant(5)', 'EditController', 'EditController']], 0,
    ['1ᵉʳ segment = contrôleur (on ajoute « Controller »), 2ᵉ = action, 3ᵉ = `id` (facultatif). `/` seul → `HomeController.Index`. Le routage **ignore la casse** (`/HOME` = `/home`).', 'controller/action/id.', 'controller/action/id.'],
    [['Ce serait l\'URL `/`.', 'Hadi /.', 'That is `/`.'], ['Ordre inversé.', 'Ordre m9loub.', 'Reversed.']], ['routage']),
  single('dq-16', 2, ['Dans un projet ASP.NET MVC (.NET Framework), `RouteConfig.cs` se trouve dans…', 'RouteConfig.cs fin ?', 'RouteConfig.cs lives in…'],
    [['App_Start', 'App_Start', 'App_Start'], ['Views/Shared', 'Views/Shared', 'Views/Shared'], ['Models', 'Models', 'Models']], 0,
    ['`App_Start/RouteConfig.cs` (mapping route → contrôleur/action), appelé par **Global.asax** (point d\'entrée). `Web.config` = configuration ; `packages.config` = paquets NuGet ; `Views/Shared/_Layout.cshtml` = gabarit commun.', 'App_Start ; Global.asax.', 'App_Start; Global.asax.'],
    [['Shared contient le _Layout.', 'Shared = layout.', 'Shared = layout.'], ['Models = classes de données.', 'Models = données.', 'Models = data.']], ['structure']),
  single('dq-17', 1, ['ASP.NET **Core**, par rapport à ASP.NET classique :', 'ASP.NET **Core** :', 'ASP.NET **Core** vs classic:'],
    [['multiplateforme (Windows, Mac, Linux) et plus performant', 'multiplateforme w asra3', 'cross-platform and faster'], ['uniquement Windows', 'ghir Windows', 'Windows only'], ['ne supporte pas C#', 'bla C#', 'no C#']], 0,
    ['ASP.NET (classique) : Windows, .NET Framework, IIS. ASP.NET **Core** : Windows/Mac/Linux, runtime .NET Core, plus performant, VS ou VS Code.', 'Core = multiplateforme.', 'Core = cross-platform.'], [['Ça, c\'est ASP.NET classique.', 'Classique.', 'Classic.'], NO], ['aspnet'])
];
const c2 = chap('d-mvc', 2, ['.NET et ASP.NET MVC : architecture', '.NET w ASP.NET MVC', '.NET and ASP.NET MVC architecture'],
  ['Plateforme .NET (2002), CLR, CIL et JIT, BCL, namespaces et assemblies, ASP.NET et IIS, patron MVC, déroulement d\'une requête, ASP.NET vs Core, structure d\'un projet et routage.', 'CLR, JIT, BCL, MVC, routage.', 'CLR, JIT, BCL, MVC, routing.'], 30, [
    key(['**.NET** (Microsoft, 2002) : plateforme gratuite, multi-langages. **CLR** = machine virtuelle (JIT, mémoire, sécurité, threads). **BCL/FCL** = bibliothèque de classes. **ASP.NET MVC** : Modèle (données), Vue (Razor), Contrôleur (actions) ; routage `{controller}/{action}/{id?}`.', 'CLR, BCL, MVC, routage.', 'CLR, BCL, MVC, routing.']),
    table([['Couche', 'Couche', 'Layer'], ['Rôle', 'Dawr', 'Role']], [
      [['Langages', 'Langages', 'Languages'], ['C#, VB.NET, F#, C++ (+ Cobol, Delphi…)', 'C#, VB.NET, F#', 'C#, VB.NET, F#']],
      ['ASP.NET', ['sites dynamiques, WebForms, MVC, services web', 'web', 'web']], ['ADO.NET (Data, XML)', ['accès aux bases de données', 'bases', 'database access']],
      ['WinForms', ['interfaces Windows', 'IHM Windows', 'Windows UI']], ['BCL / FCL', ['classes de base communes', 'classes de base', 'base classes']],
      ['CLR', ['exécution : JIT, sécurité, mémoire, threads', 'exécution', 'execution']]
    ]),
    def(['**Contrôleur** : classe qui hérite de `Controller`, nom terminé par **Controller**. **Action** : méthode publique, retourne en général un `ActionResult` (`return View();`). `Index()` est l\'action par défaut.', 'Controller + action.', 'Controller + action.']),
    code('// .NET Framework : App_Start/RouteConfig.cs\nroutes.MapRoute(\n    name: "Default",\n    url: "{controller}/{action}/{id}",\n    defaults: new { controller = "Home", action = "Index", id = UrlParameter.Optional });\n\n// ASP.NET Core : Program.cs\napp.MapControllerRoute(name: "default", pattern: "{controller=Home}/{action=Index}/{id?}");', 'java', ['Routage', 'Routage', 'Routing']),
    table([['Dossier / fichier', 'Dossier', 'Folder / file'], ['Contenu', 'Fih', 'Contents']], [
      ['Controllers/', ['classes contrôleurs (actions C#)', 'contrôleurs', 'controllers']], ['Models/', ['classes de données', 'données', 'data classes']],
      ['Views/<Nom>/', ['pages Razor .cshtml d\'un contrôleur', 'pages .cshtml', '.cshtml pages']], ['Views/Shared/_Layout.cshtml', ['gabarit commun', 'layout', 'shared layout']],
      ['App_Start/RouteConfig.cs', ['routes', 'routes', 'routes']], ['Global.asax', ['point d\'entrée, appelle RouteConfig', 'entrée', 'entry point']], ['Web.config', ['configuration (connexion BD…)', 'config', 'config']]
    ]),
    exam(['Atelier 1 : « Que produit la compilation d\'un projet C# ? Rôle du JIT ? » → une **assembly** en **CIL** ; le JIT compile le CIL en **code natif** à l\'exécution.', 'CIL + JIT.', 'CIL + JIT.']),
    quiz('dq-10', 'dq-11', 'dq-12', 'dq-13', 'dq-14', 'dq-15', 'dq-16', 'dq-17')
  ], [
    ['CLR = runtime ; C# → CIL → JIT → natif.', 'CLR, JIT.', 'CLR, JIT.'],
    ['Namespace = regroupement logique ; assembly = .dll.', 'Namespace / assembly.', 'Namespace / assembly.'],
    ['MVC : Modèle, Vue, Contrôleur ; route controller/action/id.', 'MVC, routage.', 'MVC, routing.']
  ]);

// =====================================================================================
// 3. Ateliers 1 et 2 : contrôleurs, vues, CRUD
// =====================================================================================
setCtx('dotnet', 'd-ateliers');
const q3: Question[] = [
  single('dq-20', 1, ['Le nom d\'une classe contrôleur doit…', 'Smiya dyal contrôleur khassha…', 'A controller class name must…'],
    [['se terminer par « Controller » (ex. StudentController)', 'tsali b Controller', 'end with "Controller"'], ['commencer par « Ctrl »', 'tbda b Ctrl', 'start with Ctrl'], ['être identique au modèle', 'kif modèle', 'match the model']], 0,
    ['Convention MVC : `StudentController` répond à `/Student/...`.', '…Controller.', '…Controller.'], [NO, NO], ['controleur']),
  single('dq-21', 2, ['Dans une vue Razor, `@model List<Atelier2.Models.Student>` sert à…', '`@model` katdir…', '`@model` does…'],
    [['déclarer le type des données reçues ; on les lit ensuite avec @Model', 'tdéclari type dyal data ; @Model bach t9rahom', 'declare the data type; read it with @Model'], ['créer la table en base', 'tcréer table', 'create a DB table'], ['appeler le contrôleur', 'tappeler contrôleur', 'call the controller']], 0,
    ['`@model` (minuscule) = type ; `@Model` (majuscule) = l\'objet reçu ; `@foreach (var e in Model) { <td>@e.Nom</td> }`.', '@model vs @Model.', '@model vs @Model.'], [NO, NO], ['razor']),
  single('dq-22', 2, ['Pourquoi deux actions `Edit` dans `StudentController` ?', '3lach jouj `Edit` ?', 'Why two `Edit` actions?'],
    [['GET affiche le formulaire prérempli ; [HttpPost] enregistre les modifications soumises', 'GET formulaire ; POST enregistrer', 'GET shows the form; POST saves'], ['Pour la compatibilité avec IE', 'IE', 'IE support'], ['Une seule suffit toujours', 'Wa7da kafya', 'One is enough']], 0,
    ['`Edit(int Id)` (GET) cherche l\'étudiant et `return View(studentToEdit)` ; `[HttpPost] Edit(Student std)` met à jour puis `RedirectToAction("Index")`.', 'GET + POST.', 'GET + POST.'], [NO, NO], ['crud']),
  cmd('dq-23', 2, ['Après l\'enregistrement, revenir à la liste (action `Index`) :', 'Rje3 l Index :', 'Go back to Index:'],
    ['return RedirectToAction("Index");', 'return RedirectToAction("Index")', 'RedirectToAction("Index")'],
    ['`RedirectToAction` évite qu\'un rafraîchissement renvoie le formulaire (motif POST → Redirect → GET).', 'RedirectToAction.', 'RedirectToAction.'],
    { 'return View("Index");': ['Ça affiche la vue sans recharger la liste ; on redirige plutôt.', 'Redirect a7san.', 'Prefer a redirect.'] }, ['crud']),
  single('dq-24', 2, ['`public string Bonjour(string nom, string prenom, int n)` : appel `/Test/Bonjour?nom=Sara&prenom=Ali&n=3`. D\'où viennent les paramètres ?', 'Mnin kayjiw paramètres ?', 'Where do the parameters come from?'],
    [['de la chaîne de requête (model binding)', 'mn query string', 'from the query string (model binding)'], ['de la base de données', 'mn base', 'from the database'], ['du fichier Web.config', 'Web.config', 'from Web.config']], 0,
    ['Le **model binding** associe `?nom=…&prenom=…&n=…` aux paramètres de l\'action. Si `n` est absent ou ≤ 0, afficher une seule fois (`int? n` ou valeur par défaut).', 'Model binding.', 'Model binding.'], [NO, NO], ['controleur']),
  multi('dq-25', 2, ['Modèles de vue (scaffolding) proposés par « Ajouter une vue » :', 'Templates dyal vues :', 'View scaffolding templates:'],
    [['List', 'List', 'List'], ['Create', 'Create', 'Create'], ['Edit', 'Edit', 'Edit'], ['Details', 'Details', 'Details'], ['Delete', 'Delete', 'Delete'], ['Login', 'Login', 'Login']], [0, 1, 2, 3, 4],
    ['List, Create, Edit, Details, Delete (+ Empty), avec une **classe de modèle** (ex. Student).', 'List, Create, Edit, Details, Delete.', 'List, Create, Edit, Details, Delete.'],
    [['Pas un template standard.', 'Machi template.', 'Not a standard template.']], ['razor'])
];
const e3: Exercise[] = [
  ex('dx-3', 3, ['Atelier 2 : CRUD Student', 'Atelier 2 : CRUD', 'Workshop 2: CRUD'],
    ['Classe `Student` (StudentId, StudentName, Age), `StudentController` avec une liste en mémoire, actions Index, Edit GET/POST, puis Create, Details et Delete.', 'Student + CRUD.', 'Student + CRUD.'],
    [['Liste `static` pour garder les modifications entre requêtes.', 'Liste static.', 'Static list.']],
    [{ t: ['Modèle', 'Modèle', 'Model'], b: ['Dans Models/Student.cs.', 'Models/Student.cs.', 'Models/Student.cs.'], code: 'public class Student\n{\n    public int StudentId { get; set; }\n    public string StudentName { get; set; }\n    public int Age { get; set; }\n}' },
     { t: ['Index et Edit', 'Index w Edit', 'Index and Edit'], b: ['La liste est `static` sinon elle est recréée à chaque requête.', 'static.', 'static.'], code: 'public class StudentController : Controller\n{\n    static List<Student> studentList = new List<Student> {\n        new Student { StudentId = 1, StudentName = "John", Age = 18 },\n        new Student { StudentId = 5, StudentName = "Ron", Age = 31 }\n    };\n    public ActionResult Index() => View(studentList);\n\n    public ActionResult Edit(int Id)\n    {\n        Student studentToEdit = null;\n        foreach (var s in studentList)\n            if (s.StudentId == Id) { studentToEdit = s; break; }\n        return View(studentToEdit);\n    }\n\n    [HttpPost]\n    public ActionResult Edit(Student std)\n    {\n        foreach (var s in studentList)\n            if (s.StudentId == std.StudentId) { s.StudentName = std.StudentName; s.Age = std.Age; }\n        return RedirectToAction("Index");\n    }' },
     { t: ['Create, Details, Delete', 'Create, Details, Delete', 'Create, Details, Delete'], b: ['Même démarche, avec les vues générées (Create, Details, Delete).', 'Nefs tari9a.', 'Same approach.'], code: '    public ActionResult Create() => View();\n    [HttpPost]\n    public ActionResult Create(Student std) { studentList.Add(std); return RedirectToAction("Index"); }\n    public ActionResult Details(int id) => View(studentList.Find(s => s.StudentId == id));\n    public ActionResult Delete(int id) => View(studentList.Find(s => s.StudentId == id));\n    [HttpPost, ActionName("Delete")]\n    public ActionResult DeleteConfirmed(int id) { studentList.RemoveAll(s => s.StudentId == id); return RedirectToAction("Index"); }\n}' }],
    ['GET affiche, POST modifie puis RedirectToAction("Index") ; liste static en mémoire.', 'GET/POST + redirect.', 'GET/POST + redirect.'],
    [['Deux actions POST avec la même signature : d\'où `ActionName("Delete")`.', 'Signature wa7da = ActionName.', 'Same signature → ActionName.']])
];
const c3 = chap('d-ateliers', 3, ['Ateliers ASP.NET MVC : contrôleurs, vues et CRUD', 'Ateliers : contrôleurs, vues, CRUD', 'Workshops: controllers, views, CRUD'],
  ['Atelier 1 : installation (charges de travail), projet .NET Framework 4.8, TestController, paramètres d\'URL et tableau de routage. Atelier 2 : modèle Student, StudentController, vues Razor (List, Edit), Edit GET/POST et CRUD complet.', 'Atelier 1 w 2.', 'Workshops 1 and 2.'], 35, [
    key(['Projet « Application Web ASP.NET (.NET Framework) » → MVC. Contrôleur : clic droit **Controllers → Ajouter → Contrôleur MVC 5 – Vide**. Vue : clic droit sur l\'action → **Ajouter une vue** (template + classe de modèle). Edit = **GET** (formulaire) + **[HttpPost]** (enregistrer).', 'Contrôleur, vue, GET/POST.', 'Controller, view, GET/POST.']),
    steps(['Atelier 1', 'Atelier 1', 'Workshop 1'], [
      { t: ['Installation', 'Installation', 'Setup'], b: ['Visual Studio Installer : « Développement web et ASP.NET » + « Développement .NET Desktop » ; composants : ASP.NET MVC 4, fonctionnalités ASP.NET avancées, modèles .NET Framework, outils .NET Framework 3.5.', 'Charges de travail.', 'Workloads.'] },
      { t: ['Projet', 'Projet', 'Project'], b: ['Fichier → Nouveau → Projet → « ASP.NET Web Application (.NET Framework) », nom TP1_Groupe, .NET Framework 4.8, modèle MVC.', 'Projet MVC 4.8.', 'MVC 4.8 project.'] },
      { t: ['TestController', 'TestController', 'TestController'], b: ['Actions qui renvoient une `string` ; F5 lance le navigateur sur `https://localhost:port/`.', 'string + F5.', 'string + F5.'], code: 'public class TestController : Controller\n{\n    public string Index() => "Hello World !";\n    public string Bonjour(string nom, string prenom, int n = 1)\n    {\n        if (n <= 0) n = 1;\n        return string.Concat(Enumerable.Repeat($"Hello {nom} {prenom}<br>", n));\n    }\n}' }
    ]),
    table([['URL', 'URL', 'URL'], ['Contrôleur', 'Contrôleur', 'Controller'], ['Action', 'Action', 'Action'], ['id', 'id', 'id']], [
      ['/home', 'Home', 'Index', '—'], ['/HOME', ['Home (casse ignorée)', 'Home', 'Home (case-insensitive)'], 'Index', '—'], ['/home/index', 'Home', 'Index', '—'],
      ['/home/bonjour?nom=Sara', 'Home', 'Bonjour', ['— (nom passé en query string)', '— (nom f query)', '— (nom in query)']], ['/Student/Edit/5', 'Student', 'Edit', '5']
    ]),
    code('@model List<Atelier2.Models.Student>\n<h2>Liste des étudiants</h2>\n<table>\n  <tr><th>Nom</th><th>Age</th><th></th></tr>\n  @foreach (var e in Model)\n  {\n    <tr>\n      <td>@e.StudentName</td>\n      <td>@e.Age</td>\n      <td>@Html.ActionLink("Modifier", "Edit", new { id = e.StudentId })</td>\n    </tr>\n  }\n</table>', 'xml', ['Vue Razor Index.cshtml', 'Vue Razor', 'Razor view']),
    tip(['Une action qui renvoie `string` affiche du texte brut ; une action qui renvoie `ActionResult` avec `View(...)` passe par une vue Razor.', 'string vs View().', 'string vs View().']),
    quiz('dq-20', 'dq-21', 'dq-22', 'dq-23', 'dq-24', 'dq-25')
  ], [
    ['Contrôleur nommé …Controller, hérite de Controller.', '…Controller.', '…Controller.'],
    ['@model = type, @Model = données ; templates List/Create/Edit/Details/Delete.', 'Razor.', 'Razor.'],
    ['Edit GET + [HttpPost] puis RedirectToAction("Index").', 'GET/POST.', 'GET/POST.']
  ]);

// =====================================================================================
export const module: Module = {
  id: 'dotnet',
  title: L(['.NET (C# et ASP.NET MVC)', '.NET (C# w ASP.NET MVC)', '.NET (C# and ASP.NET MVC)']),
  subtitle: L(['POO en C#, architecture .NET, patron MVC, routage · ateliers 1 à 7 (contrôleurs, vues, CRUD, Entity Framework, EF Core, Identity, rôles, LINQ, e-mail)', 'POO C#, .NET, MVC, routage · ateliers 1 à 7 (EF, EF Core, Identity, rôles, LINQ, email)', 'C# OOP, .NET architecture, MVC, routing · workshops 1 to 7 (EF, EF Core, Identity, roles, LINQ, e-mail)']),
  color: '#5c3d99',
  icon: 'code',
  theme: 'violet',
  chapters: ['d-poo', 'd-mvc', 'd-ateliers', 'd-ef', 'd-core', 'd-roles', 'd-linq'],
  upcoming: [],
  annales: [],
  weights: { 'd-poo': 5, 'd-mvc': 4, 'd-ateliers': 4, 'd-ef': 4, 'd-core': 5, 'd-roles': 5, 'd-linq': 5 }
};
export const chapters = [c1, c2, c3, ...efChapters, ...idChapters];
export const questions = [...q1, ...q2, ...q3, ...efQuestions, ...idQuestions];
export const exercises = [...e1, ...e3, ...efExercises, ...idExercises];
export const flashcards = [];
setCtx('dotnet', 'd-poo');
const r1 = [ref('r-dq-1', 'class Fille : Mere { public override string ToString() => base.ToString() + …; }', ['Héritage et redéfinition', 'Héritage', 'Inheritance']), ref('r-dq-2', 'public int Age { get; set; }', ['Propriété auto-implémentée', 'Propriété', 'Auto-property'])];
setCtx('dotnet', 'd-mvc');
const r2 = [ref('r-dq-3', '{controller=Home}/{action=Index}/{id?}', ['Route par défaut', 'Route', 'Default route'])];
setCtx('dotnet', 'd-ateliers');
const r3 = [ref('r-dq-4', '[HttpPost] public ActionResult Edit(Student s) { …; return RedirectToAction("Index"); }', ['Action POST', 'POST', 'POST action'])];
export const reference: RefEntry[] = [...r1, ...r2, ...r3, ...efReference, ...idReference];
export const missions = [];
