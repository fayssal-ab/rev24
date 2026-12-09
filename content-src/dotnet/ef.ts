import { setCtx, L, h, p, def, tip, trap, exam, key, table, code, steps, quiz, single, multi, cmd, order, ex, ref } from '../lib';
import type { Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';

/**
 * .NET (Mme N. Bensalah) — Entity Framework: Atelier 3 (suite) Model First / Code First (EF6, .NET Framework),
 * Atelier 4 (ASP.NET Core MVC + EF Core, Database First via Scaffold-DbContext, BD_Aeroport) and
 * Atelier 5 (ASP.NET Core Identity : inscription et connexion). Rewritten from cours/dotnet/06, 07, 08.
 */

type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
const chap = (id: string, order: number, title: T3, summary: T3, minutes: number, sections: Chapter['sections'], keyPoints: T3[]): Chapter => ({
  id, module: 'dotnet', order, title: L(title), summary: L(summary), estimatedMinutes: minutes, sections, keyPoints: keyPoints.map(L)
});

// =====================================================================================
// 4. Entity Framework : Database First, Model First, Code First (Atelier 3 suite)
// =====================================================================================
setCtx('dotnet', 'd-ef');
const q4: Question[] = [
  single('dq-40', 1, ['Dans l\'approche **Model First** :', 'F **Model First** :', 'In the **Model First** approach:'],
    [['on dessine le modèle (.edmx) et EF génère la base et les entités', 'kanrsmo modèle (.edmx) w EF kaydir base w entités', 'you draw the model (.edmx) and EF generates the database and entities'], ['on crée d\'abord la base, EF génère les classes', 'base lowla, EF kaydir classes', 'you create the database first'], ['on écrit les classes C#, EF génère la base', 'classes C# lowla', 'you write C# classes first']], 0,
    ['**Database First** : base → entités. **Model First** : diagramme (modèle graphique) → base + entités. **Code First** : classes C# → base.', 'DB First : base → classes. Model First : diagramme → base. Code First : classes → base.', 'DB First: DB → classes. Model First: diagram → DB. Code First: classes → DB.'],
    [['Ça, c\'est Database First.', 'Hadi Database First.', 'That is Database First.'], ['Ça, c\'est Code First.', 'Hadi Code First.', 'That is Code First.']], ['ef-approches']),
  single('dq-41', 1, ['Assistant « ADO.NET Entity Data Model » : quelle option pour **Model First** ?', 'Ina option dyal **Model First** ?', 'Which wizard option is **Model First**?'],
    [['Modèle vide EF Designer (Empty EF Designer model)', 'Empty EF Designer model', 'Empty EF Designer model'], ['EF Designer à partir de la base', 'EF Designer from database', 'EF Designer from database'], ['Modèle Code First vide', 'Empty Code First model', 'Empty Code First model']], 0,
    ['4 options : **EF Designer from database** (Database First), **Empty EF Designer model** (Model First), **Empty Code First model** et **Code First from database** (Code First).', '4 options ; Model First = Empty EF Designer.', '4 options; Model First = Empty EF Designer.'],
    [['Database First.', 'Database First.', 'Database First.'], ['Code First.', 'Code First.', 'Code First.']], ['ef-approches']),
  single('dq-42', 2, ['Association Client – Commande dans le .edmx : multiplicités ?', 'Multiplicités Client – Commande ?', 'Client – Commande multiplicities?'],
    [['Client 1 — Commande * (un client, plusieurs commandes)', 'Client 1 — Commande *', 'Client 1 — Commande *'], ['Client * — Commande *', '* — *', '* — *'], ['Client 1 — Commande 1', '1 — 1', '1 — 1']], 0,
    ['Un client passe **plusieurs** commandes, une commande appartient à **un** client. Navigation : `Client.Commandes` et `Commande.Client` ; on coche « Ajouter les propriétés de clé étrangère » → `Commande.numcli`.', '1 client → bzaf commandes.', 'One client → many orders.'],
    [['Plusieurs-à-plusieurs demanderait une table de liaison.', '*–* = table de liaison.', 'Many-to-many needs a join table.'], NO], ['ef-model-first']),
  order('dq-43', 2, ['Model First : remets les étapes dans l\'ordre.', 'Rttab Model First.', 'Order the Model First steps.'],
    [['Créer le projet ASP.NET MVC (App_ACHAT)', 'Projet App_ACHAT', 'Create the project'], ['Installer Entity Framework (NuGet)', 'NuGet EF', 'Install EF'], ['Ajouter un ADO.NET Entity Data Model vide (EF Designer)', 'Entity Data Model vide', 'Add empty EDM'], ['Créer les entités Client et Commande', 'Entités', 'Create entities'], ['Créer l\'association numcli', 'Association', 'Create the association'], ['Générer la base à partir du modèle et exécuter le script SQL', 'Générer base', 'Generate the database'], ['Ajouter les contrôleurs avec vues (Entity Framework)', 'Contrôleurs', 'Add controllers']],
    ['Projet → EF → modèle vide → entités → association → base → contrôleurs (scaffolding) → exécution.', 'Projet → … → contrôleurs.', 'Project → … → controllers.'], ['ef-model-first']),
  single('dq-44', 2, ['Code First : à quoi sert `public DbSet<Student> Students { get; set; }` dans `Model1 : DbContext` ?', 'DbSet<Student> 3lach ?', 'What is `DbSet<Student> Students` for?'],
    [['Il représente la table Students et permet de l\'interroger et la modifier', 'table Students', 'it maps the Students table'], ['Il crée un contrôleur', 'contrôleur', 'creates a controller'], ['Il définit la chaîne de connexion', 'connexion', 'defines the connection string']], 0,
    ['Le **DbContext** représente la base ; chaque **DbSet<T>** représente une table. La connexion vient de `base("name=Model1")` → balise `connectionStrings` de **Web.config**.', 'DbContext = base, DbSet = table.', 'DbContext = database, DbSet = table.'],
    [NO, ['La connexion est dans Web.config (name=Model1).', 'Connexion f Web.config.', 'Connection is in Web.config.']], ['ef-code-first']),
  multi('dq-45', 2, ['Code First : relation Grade – Student. Quelles propriétés de navigation ?', 'Navigation Grade – Student ?', 'Grade – Student navigation properties?'],
    [['Student.Grade (de type Grade)', 'Student.Grade', 'Student.Grade'], ['Grade.Students (ICollection<Student>)', 'Grade.Students', 'Grade.Students'], ['Grade.Student (de type Student)', 'Grade.Student', 'Grade.Student'], ['Student.Grades (ICollection<Grade>)', 'Student.Grades', 'Student.Grades']], [0, 1],
    ['Un étudiant a **un** niveau (`public Grade Grade`), un niveau a **plusieurs** étudiants (`public ICollection<Student> Students`) : relation 1–*. EF crée la clé étrangère `Grade_GradeId` dans Students.', '1 Grade → bzaf Students.', '1 Grade → many Students.'],
    [['Un niveau a plusieurs étudiants, pas un seul.', 'Bzaf machi wa7ed.', 'Many, not one.'], ['Un étudiant n\'a qu\'un niveau.', 'Niveau wa7ed.', 'Only one grade.']], ['ef-code-first']),
  single('dq-46', 1, ['Clé primaire en Code First : `StudentID` et `GradeId` deviennent clés car…', 'Clé primaire 3lach ?', 'Why are StudentID / GradeId keys?'],
    [['convention : une propriété nommée Id ou <Classe>Id est la clé', 'convention Id / ClasseId', 'convention Id / <Class>Id'], ['ils sont de type int', 'int', 'they are int'], ['ils sont en premier', 'lowlin', 'they come first']], 0,
    ['Convention EF : `Id` ou `NomClasseId` (casse ignorée) = clé primaire, en `int` → auto-incrémentée.', 'Convention Id.', 'Id convention.'], [['Le type ne suffit pas.', 'Type ma kafich.', 'Type is not enough.'], NO], ['ef-code-first'])
];
const e4: Exercise[] = [
  ex('dx-4', 2, ['Code First : App_School', 'Code First : App_School', 'Code First: App_School'],
    ['Atelier 3 (suite) : écrire le contexte `Model1` et les entités `Student` (StudentID, StudentName, Grade) et `Grade` (GradeId, GradeName, Section, Students), régler la base `BD_school`, puis générer les contrôleurs.', 'Contexte + Student + Grade + BD_school.', 'Context + Student + Grade + BD_school.'],
    [['Un DbSet par table, une navigation de chaque côté.', 'DbSet l kol table.', 'One DbSet per table.']],
    [{ t: ['Contexte', 'Contexte', 'Context'], b: ['Dans Models/Model1.cs (modèle « Code First vide »).', 'Models/Model1.cs.', 'Models/Model1.cs.'], code: 'public class Model1 : DbContext\n{\n    public Model1() : base("name=Model1") { }\n    public DbSet<Student> Students { get; set; }\n    public DbSet<Grade> Grades { get; set; }\n}' },
     { t: ['Entités', 'Entités', 'Entities'], b: ['Relation 1 Grade – * Student.', '1 – *.', '1 – *.'], code: 'public class Student\n{\n    public int StudentID { get; set; }\n    public string StudentName { get; set; }\n    public Grade Grade { get; set; }\n}\npublic class Grade\n{\n    public int GradeId { get; set; }\n    public string GradeName { get; set; }\n    public string Section { get; set; }\n    public ICollection<Student> Students { get; set; }\n}' },
     { t: ['Base et contrôleurs', 'Base w contrôleurs', 'Database and controllers'], b: ['Web.config : `data source=(localdb)\\MSSQLLocalDB`, `initial catalog=BD_school`. Puis Controllers → Ajouter → Contrôleur → « MVC Controller with views, using Entity Framework » (Student, Model1) ; idem pour Grade. La base est créée au premier accès à /Students.', 'Web.config + scaffolding.', 'Web.config + scaffolding.'], code: '<connectionStrings>\n  <add name="Model1"\n       connectionString="data source=(localdb)\\MSSQLLocalDB;initial catalog=BD_school;integrated security=True;MultipleActiveResultSets=True"\n       providerName="System.Data.SqlClient" />\n</connectionStrings>' }],
    ['DbContext + 2 DbSet, entités liées 1–*, BD_school dans Web.config, StudentsController et GradesController générés.', 'Contexte, entités, Web.config, contrôleurs.', 'Context, entities, Web.config, controllers.'],
    [['Oublier de changer `initial catalog` : la base garde le nom par défaut.', 'Initial catalog.', 'Forgetting initial catalog.'], ['Écrire `List<Student>` sans navigation côté Student : pas de clé étrangère claire.', 'Navigation na9sa.', 'Missing navigation.']])
];
const c4 = chap('d-ef', 4, ['Entity Framework : Database First, Model First, Code First (Atelier 3)', 'Entity Framework : 3 approches (Atelier 3)', 'Entity Framework: Database, Model and Code First (Workshop 3)'],
  ['Les trois approches d\'Entity Framework (ORM), Model First pas à pas (App_ACHAT : Client, Commande, association, génération de la base, contrôleurs générés) et Code First (App_School : DbContext, DbSet, Student, Grade, Web.config).', 'EF : 3 approches, Model First (App_ACHAT) w Code First (App_School).', 'EF\'s 3 approaches, Model First (App_ACHAT) and Code First (App_School).'], 35, [
    key(['**Entity Framework** = ORM de Microsoft : il fait le lien entre les **classes C#** (entités) et les **tables** SQL Server. **Database First** : base → classes. **Model First** : diagramme .edmx → base + classes. **Code First** : classes → base. Ensuite, un contrôleur « avec vues, using Entity Framework » génère le CRUD complet.', 'EF = ORM ; DB First, Model First, Code First ; scaffolding = CRUD.', 'EF = ORM; DB/Model/Code First; scaffolding gives CRUD.']),
    def(['**ORM** (Object-Relational Mapping) : outil qui traduit les objets en lignes de tables et inversement, pour ne pas écrire le SQL à la main. **Entité** = classe qui représente une table. **Contexte** (`DbContext`) = classe qui représente la base.', 'ORM : objets ↔ tables. Entité = table, contexte = base.', 'ORM: objects ↔ tables. Entity = table, context = database.']),
    table([['Approche', 'Approche', 'Approach'], ['On commence par…', 'Kanbdaw b…', 'Start with…'], ['EF génère…', 'EF kaydir…', 'EF generates…'], ['Option de l\'assistant', 'Option', 'Wizard option']], [
      ['Database First', ['la base (SQL Server)', 'base', 'the database'], ['les entités + le contexte', 'entités + contexte', 'entities + context'], 'EF Designer from database'],
      ['Model First', ['le diagramme .edmx', 'diagramme', 'the .edmx diagram'], ['le script SQL de la base + les entités', 'script SQL + entités', 'SQL script + entities'], 'Empty EF Designer model'],
      ['Code First', ['les classes C#', 'classes C#', 'C# classes'], ['la base', 'base', 'the database'], ['Empty Code First model / Code First from database', 'Empty Code First', 'Empty Code First']]
    ]),
    h(['1. Model First : App_ACHAT', '1. Model First : App_ACHAT', '1. Model First: App_ACHAT']),
    steps(['Étapes', 'Les étapes', 'Steps'], [
      { t: ['Projet et EF', 'Projet w EF', 'Project and EF'], b: ['Fichier → Nouveau → Projet → ASP.NET Web App → MVC, nom **App_ACHAT**. Outils → Gestionnaire de package NuGet → **EntityFramework** (dernière version).', 'Projet App_ACHAT + NuGet EntityFramework.', 'App_ACHAT project + EntityFramework NuGet.'] },
      { t: ['Modèle vide', 'Modèle khawi', 'Empty model'], b: ['Clic droit sur **Models** → Ajouter → Nouvel élément → **ADO.NET Entity Data Model**, nom Model1 → **Modèle vide EF Designer** → Terminer.', 'Models → ADO.NET Entity Data Model → Empty EF Designer.', 'Models → ADO.NET Entity Data Model → Empty EF Designer.'] },
      { t: ['Entité Client', 'Entité Client', 'Client entity'], b: ['Clic droit dans le diagramme → Ajouter une entité : nom **Client**, jeu d\'entités **ClientSet**, clé **numcli** (Int32). Puis Ajouter → Propriété scalaire : nomcli, ville, categorie (string), Compte (double). Le type par défaut est String : le changer dans Propriétés.', 'Client : numcli + nomcli, ville, categorie, Compte.', 'Client: numcli + nomcli, ville, categorie, Compte.'] },
      { t: ['Entité Commande', 'Entité Commande', 'Commande entity'], b: ['Même démarche : **nucom** (Int32, clé), **datecom** (DateTime).', 'nucom, datecom.', 'nucom, datecom.'] },
      { t: ['Association', 'Association', 'Association'], b: ['Ajouter → Association, nom **numcli** : Client multiplicité **1**, navigation **Commandes** ; Commande multiplicité **plusieurs (*)**, navigation **Client** ; cocher « Ajouter les propriétés de clé étrangère à l\'entité Commande ».', 'Client 1 — * Commande.', 'Client 1 — * Commande.'] },
      { t: ['Générer la base', 'Générer base', 'Generate the database'], b: ['Clic droit sur le diagramme → **Générer la base de données à partir du modèle** → Nouvelle connexion → Microsoft SQL Server, serveur `(localdb)\\MSSQLLocalDB`, Chiffrer = False, base **mFirst** → le script SQL s\'ouvre → l\'exécuter dans l\'Explorateur d\'objets SQL Server.', 'Générer → mFirst → exécuter script.', 'Generate → mFirst → run the script.'] },
      { t: ['Vérifier', 'Vérifier', 'Check'], b: ['Tables Client et Commande dans SQL Server ; fichiers **Client.cs**, **Commande.cs** et **Model1.Context.cs** (contexte `Model1Container`) dans l\'Explorateur de solutions.', 'Tables + Client.cs, Commande.cs, Model1.Context.cs.', 'Tables + Client.cs, Commande.cs, Model1.Context.cs.'] },
      { t: ['Contrôleurs', 'Contrôleurs', 'Controllers'], b: ['Controllers → Ajouter → Contrôleur → **MVC Controller with views, using Entity Framework** : modèle Client, DbContext Model1Container, nom **ClientsController**. Idem **CommandesController**. Tester `/Clients` et `/Commandes`.', 'Scaffolding ClientsController, CommandesController.', 'Scaffold ClientsController, CommandesController.'] }
    ]),
    tip(['Le scaffolding génère le contrôleur **et** les 5 vues Razor : **Index, Create, Edit, Details, Delete** = CRUD complet sans écrire de code.', 'Scaffolding = contrôleur + 5 vues.', 'Scaffolding = controller + 5 views.']),
    h(['2. Code First : App_School', '2. Code First : App_School', '2. Code First: App_School']),
    p(['Même début (projet **App_School**, NuGet EntityFramework, ADO.NET Entity Data Model) mais on choisit **Modèle Code First vide**. On écrit ensuite le contexte et les classes à la main ; la base est créée par EF.', 'Nefs bdaya, walakin Empty Code First ; kanktbo contexte w classes.', 'Same start, but Empty Code First; write context and classes by hand.']),
    code('public class Model1 : DbContext\n{\n    public Model1() : base("name=Model1") { }   // nom de la chaîne dans Web.config\n    public DbSet<Student> Students { get; set; }  // table Students\n    public DbSet<Grade> Grades { get; set; }      // table Grades\n}\n\npublic class Student\n{\n    public int StudentID { get; set; }            // clé (convention <Classe>ID)\n    public string StudentName { get; set; }\n    public Grade Grade { get; set; }              // un étudiant → un niveau\n}\n\npublic class Grade\n{\n    public int GradeId { get; set; }\n    public string GradeName { get; set; }\n    public string Section { get; set; }\n    public ICollection<Student> Students { get; set; }  // un niveau → plusieurs étudiants\n}', 'java', ['Contexte et entités Code First', 'Contexte w entités', 'Code First context and entities']),
    p(['Dans **Web.config**, balise `connectionStrings` : vérifier `data source=(localdb)\\MSSQLLocalDB` et mettre `initial catalog=BD_school`. Générer ensuite **StudentsController** (modèle Student, contexte Model1) et **GradesController**, lancer `/Students` et `/Grades`, et vérifier les tables dans l\'Explorateur d\'objets SQL Server.', 'Web.config : BD_school ; contrôleurs ; /Students, /Grades.', 'Web.config: BD_school; controllers; /Students, /Grades.']),
    trap(['L\'énoncé écrit « Nom du contrôleur : ClientsController » pour Student : c\'est une coquille, le contrôleur généré s\'appelle **StudentsController**.', 'Smiya s7i7a StudentsController.', 'The right name is StudentsController.']),
    exam(['Question type : « Comparez Database First, Model First et Code First » → dire **par quoi on commence** et **ce qu\'EF génère** pour chacune (tableau ci-dessus).', '9arn 3 approches.', 'Compare the 3 approaches.']),
    quiz('dq-40', 'dq-41', 'dq-42', 'dq-43', 'dq-44', 'dq-45', 'dq-46')
  ], [
    ['EF = ORM : entités = tables, DbContext = base, DbSet = table.', 'EF = ORM.', 'EF = ORM.'],
    ['Database First : base → classes ; Model First : .edmx → base ; Code First : classes → base.', '3 approches.', '3 approaches.'],
    ['Scaffolding « with views, using Entity Framework » = contrôleur + Index/Create/Edit/Details/Delete.', 'Scaffolding = CRUD.', 'Scaffolding = CRUD.']
  ]);

// =====================================================================================
// 5. ASP.NET Core MVC + EF Core, puis Identity (Ateliers 4 et 5)
// =====================================================================================
setCtx('dotnet', 'd-core');
const q5: Question[] = [
  multi('dq-50', 1, ['Atelier 4 : packages NuGet EF Core à installer (version 10) :', 'Packages EF Core ?', 'EF Core NuGet packages:'],
    [['Microsoft.EntityFrameworkCore', 'EntityFrameworkCore', 'EntityFrameworkCore'], ['Microsoft.EntityFrameworkCore.SqlServer', '.SqlServer', '.SqlServer'], ['Microsoft.EntityFrameworkCore.Tools', '.Tools', '.Tools'], ['Microsoft.EntityFrameworkCore.Design', '.Design', '.Design'], ['EntityFramework (EF6)', 'EF6', 'EF6']], [0, 1, 2, 3],
    ['Les 4 packages EF Core : le cœur, le fournisseur **SqlServer**, **Tools** (commandes Scaffold-DbContext, Add-Migration dans la console) et **Design**. EF6 (`EntityFramework`) est pour .NET Framework (Atelier 3).', '4 packages EF Core.', '4 EF Core packages.'],
    [['EF6 = .NET Framework, pas Core.', 'EF6 machi Core.', 'EF6 is not Core.']], ['efcore']),
  cmd('dq-51', 2, ['Console du Gestionnaire de package : génère contexte et entités dans le dossier Models depuis la base BD_Aeroport sur le serveur `.` (connexion Windows).', 'Scaffold-DbContext BD_Aeroport → Models.', 'Scaffold BD_Aeroport into Models.'],
    ['Scaffold-DbContext "Server=.;Database=BD_Aeroport;Trusted_Connection=True;TrustServerCertificate=True;" Microsoft.EntityFrameworkCore.SqlServer -O Models -f', 'Scaffold-DbContext "Server=.;Database=BD_Aeroport;Trusted_Connection=True;TrustServerCertificate=True" Microsoft.EntityFrameworkCore.SqlServer -O Models -f', 'Scaffold-DbContext "Server=.; Database=BD_Aeroport; Trusted_Connection=True; TrustServerCertificate=True;" Microsoft.EntityFrameworkCore.SqlServer -O Models -f'],
    ['Chaîne de connexion + fournisseur + `-O Models` (dossier de sortie) + `-f` (écraser). Résultat : le contexte (ex. BdAeroportContext.cs) et Pilote.cs, Avion.cs, Vol.cs.', 'Connexion + provider + -O Models -f.', 'Connection + provider + -O Models -f.'],
    { 'Scaffold-DbContext Microsoft.EntityFrameworkCore.SqlServer -O Models': ['Il manque la chaîne de connexion (1ᵉʳ argument).', 'Connexion na9sa.', 'Missing the connection string.'] }, ['efcore']),
  single('dq-52', 2, ['Où placer `builder.Services.AddDbContext<…>(…)` dans Program.cs ?', 'AddDbContext fin ?', 'Where does AddDbContext go?'],
    [['Avant `var app = builder.Build();`', '9bel builder.Build()', 'before builder.Build()'], ['Après `app.Run();`', 'mn b3d app.Run()', 'after app.Run()'], ['Dans appsettings.json', 'f appsettings.json', 'in appsettings.json']], 0,
    ['Les **services** s\'enregistrent avant `Build()` ; après, le conteneur est figé. Ne pas oublier `using Microsoft.EntityFrameworkCore;` pour `UseSqlServer`.', 'Services 9bel Build().', 'Services before Build().'],
    [['Après Run() le code ne s\'exécute plus.', 'Ba3d Run walou.', 'Nothing runs after Run().'], ['appsettings.json contient seulement la chaîne de connexion.', 'JSON = connexion.', 'JSON holds the connection string only.']], ['efcore']),
  single('dq-53', 2, ['`GetConnectionString("gestionAeroportContextConnection")` lit…', 'GetConnectionString kayqra…', 'GetConnectionString reads…'],
    [['la section "ConnectionStrings" de appsettings.json', 'ConnectionStrings f appsettings.json', 'appsettings.json ConnectionStrings'], ['Web.config', 'Web.config', 'Web.config'], ['le fichier .csproj', '.csproj', 'the .csproj']], 0,
    ['ASP.NET **Core** : configuration dans **appsettings.json** (Web.config, c\'est .NET Framework). Le nom passé doit être exactement la clé de `ConnectionStrings`.', 'Core = appsettings.json.', 'Core = appsettings.json.'],
    [['Web.config = .NET Framework (Atelier 3).', 'Web.config = Framework.', 'Web.config = Framework.'], NO], ['efcore']),
  order('dq-54', 2, ['Atelier 4 : ordre des étapes.', 'Rttab Atelier 4.', 'Order Workshop 4.'],
    [['Créer BD_Aeroport (Pilote, Avion, Vol) dans SSMS', 'Base f SSMS', 'Create BD_Aeroport in SSMS'], ['Créer le projet ASP.NET Core MVC App_Voyage (.NET 10)', 'Projet App_Voyage', 'Create App_Voyage'], ['Installer les 4 packages EF Core', 'Packages EF Core', 'Install EF Core packages'], ['Scaffold-DbContext → Models', 'Scaffold-DbContext', 'Scaffold-DbContext'], ['Chaîne de connexion dans appsettings.json', 'appsettings.json', 'appsettings.json'], ['AddDbContext dans Program.cs', 'Program.cs', 'Program.cs'], ['dotnet aspnet-codegenerator controller … (CRUD)', 'codegenerator', 'codegenerator']],
    ['Base → projet → packages → modèles → connexion → service → contrôleurs générés → /Pilotes, /Avions, /Vols.', 'Base → … → contrôleurs.', 'DB → … → controllers.'], ['efcore']),
  single('dq-55', 2, ['Dans `dotnet aspnet-codegenerator controller -name PilotesController -m Pilote -dc AtelierContext …`, `-dc` désigne…', '-dc chno ?', 'What is `-dc`?'],
    [['la classe DbContext à utiliser', 'DbContext', 'the DbContext class'], ['le dossier de destination', 'dossier', 'the output folder'], ['la classe modèle', 'modèle', 'the model class']], 0,
    ['`-name` = nom du contrôleur, `-m` = classe modèle (entité), `-dc` = **DbContext**, `--relativeFolderPath Controllers` = dossier, `--useDefaultLayout` = _Layout, `--referenceScriptLibraries` = scripts de validation.', '-name, -m, -dc.', '-name, -m, -dc.'],
    [['C\'est --relativeFolderPath.', '--relativeFolderPath.', 'That is --relativeFolderPath.'], ['C\'est -m.', '-m.', 'That is -m.']], ['efcore']),
  multi('dq-56', 2, ['Atelier 5 : packages pour l\'inscription et la connexion :', 'Packages Identity ?', 'Identity packages:'],
    [['Microsoft.AspNetCore.Identity.EntityFrameworkCore', 'Identity.EntityFrameworkCore', 'Identity.EntityFrameworkCore'], ['Microsoft.AspNetCore.Identity.UI', 'Identity.UI', 'Identity.UI'], ['Microsoft.AspNetCore.Authentication.Google', 'Authentication.Google', 'Authentication.Google']], [0, 1],
    ['**Identity.EntityFrameworkCore** stocke utilisateurs et rôles dans la base (AspNetUsers, AspNetRoles…) ; **Identity.UI** fournit les pages Register, Login, Logout, Manage.', 'Identity EF + UI.', 'Identity EF + UI.'],
    [['Non utilisé dans l\'atelier.', 'Machi f atelier.', 'Not used.']], ['identity']),
  multi('dq-57', 2, ['Program.cs : pour activer les Razor Pages d\'Identity, on ajoute…', 'Razor Pages : chno nzidou ?', 'To enable Identity Razor Pages, add…'],
    [['builder.Services.AddRazorPages();', 'AddRazorPages()', 'AddRazorPages()'], ['app.MapRazorPages();', 'MapRazorPages()', 'MapRazorPages()'], ['app.UseRazor();', 'UseRazor()', 'UseRazor()']], [0, 1],
    ['Les pages d\'Identity (Areas/Identity/Pages/Account/…) sont des **Razor Pages** : il faut le service (`AddRazorPages`, avant Build) et le routage (`MapRazorPages`, après Build).', 'AddRazorPages + MapRazorPages.', 'AddRazorPages + MapRazorPages.'],
    [['N\'existe pas.', 'Ma kaynach.', 'Does not exist.']], ['identity']),
  order('dq-58', 2, ['Synchroniser la base avec Identity (console du Gestionnaire de package) :', 'Migration Identity :', 'Sync the database with Identity:'],
    [['add-migration -context BdAeroportContext', 'add-migration', 'add-migration'], ['update-database -context BdAeroportContext', 'update-database', 'update-database'], ['Vérifier les tables AspNetUsers, AspNetRoles… dans SQL Server', 'Vérifier tables', 'Check the tables']],
    ['**add-migration** écrit la migration (code C# des tables à créer) ; **update-database** l\'applique à la base. `-context` choisit le contexte quand il y en a plusieurs.', 'add-migration puis update-database.', 'add-migration then update-database.'], ['identity']),
  single('dq-59', 2, ['Pourquoi réutiliser la même chaîne de connexion pour Identity ?', 'Nefs connexion 3lach ?', 'Why reuse the same connection string?'],
    [['Pour que les tables AspNet* et les tables métier (Pilote, Avion, Vol) soient dans la même base BD_Aeroport', 'Ga3 tables f BD_Aeroport', 'all tables in BD_Aeroport'], ['Parce qu\'Identity ne supporte pas SQL Server', 'Identity bla SQL Server', 'Identity lacks SQL Server'], ['Pour chiffrer les mots de passe', 'chiffrement', 'to hash passwords']], 0,
    ['Une seule base contient la connexion (AspNetUsers, AspNetRoles…) et le métier (vols, pilotes, avions).', 'Base wa7da.', 'One database.'], [NO, ['Le hachage est fait par Identity, quelle que soit la base.', 'Identity kayhachi.', 'Identity hashes anyway.']], ['identity']),
  single('dq-60', 1, ['Dans _LoginPartial.cshtml, `SignInManager.IsSignedIn(User)` sert à…', 'IsSignedIn chno kaydir ?', 'What does IsSignedIn do?'],
    [['afficher « Bonjour … / Déconnexion » si l\'utilisateur est connecté, sinon « Inscription / Connexion »', 'mconnecti → Bonjour, sinon Inscription', 'signed in → Hello, else Register'], ['créer un compte', 'compte', 'create an account'], ['supprimer le cookie', 'cookie', 'delete the cookie']], 0,
    ['`@inject SignInManager<ApplicationUser>` et `UserManager<ApplicationUser>` ; `UserManager.GetUserName(User)` donne le nom. La vue partielle est ajoutée dans **_Layout.cshtml** avec `<partial name="_LoginPartial" />` pour apparaître sur tout le site.', 'Test connexion f navbar.', 'Sign-in test in the navbar.'], [NO, NO], ['identity'])
];
const e5: Exercise[] = [
  ex('dx-5', 2, ['Brancher EF Core sur BD_Aeroport', 'EF Core + BD_Aeroport', 'Wire EF Core to BD_Aeroport'],
    ['Atelier 4 : après Scaffold-DbContext, écris la chaîne de connexion dans appsettings.json et l\'enregistrement du contexte `BdAeroportContext` dans Program.cs, puis génère PilotesController.', 'appsettings.json + Program.cs + contrôleur.', 'appsettings.json + Program.cs + controller.'],
    [['Le nom de la clé doit être identique dans les deux fichiers.', 'Nefs smiya.', 'Same key name.']],
    [{ t: ['appsettings.json', 'appsettings.json', 'appsettings.json'], b: ['Ajouter la section à côté de "Logging".', 'Zid ConnectionStrings.', 'Add ConnectionStrings.'], code: '"ConnectionStrings": {\n  "gestionAeroportContextConnection": "Server=.;Database=BD_Aeroport;Trusted_Connection=True;MultipleActiveResultSets=True;TrustServerCertificate=True"\n}' },
     { t: ['Program.cs', 'Program.cs', 'Program.cs'], b: ['Avant `builder.Build()`.', '9bel Build().', 'Before Build().'], code: 'using Microsoft.EntityFrameworkCore;\nusing App_Voyage.Models;\n\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddControllersWithViews();\nbuilder.Services.AddDbContext<BdAeroportContext>(options =>\n    options.UseSqlServer(builder.Configuration.GetConnectionString("gestionAeroportContextConnection")));\n\nvar app = builder.Build();' },
     { t: ['Contrôleur', 'Contrôleur', 'Controller'], b: ['Package Microsoft.VisualStudio.Web.CodeGeneration.Design, puis dans le dossier du .csproj :', 'codegenerator.', 'codegenerator.'], code: 'dotnet tool install -g dotnet-aspnet-codegenerator --version 10.0.3\ndotnet restore\ndotnet build\ndotnet aspnet-codegenerator controller -name PilotesController -m Pilote -dc BdAeroportContext --relativeFolderPath Controllers --useDefaultLayout --referenceScriptLibraries' }],
    ['Clé identique dans appsettings.json et GetConnectionString, AddDbContext avant Build(), puis /Pilotes affiche le CRUD.', 'Connexion + service + codegenerator.', 'Connection + service + codegenerator.'],
    [['Mettre AddDbContext après Build() : erreur au démarrage.', 'Ba3d Build = erreur.', 'After Build = error.'], ['Lancer codegenerator hors du dossier du .csproj.', 'Dossier ghalat.', 'Wrong folder.']]),
  ex('dx-6', 2, ['Inscription et connexion avec Identity', 'Inscription w connexion', 'Register and login with Identity'],
    ['Atelier 5 : ajoute Identity à App_Voyage (même base), crée les tables et affiche les liens Inscription / Connexion dans la barre de navigation.', 'Identity f App_Voyage.', 'Identity in App_Voyage.'],
    [['Scaffold Identity, puis migration, puis _LoginPartial.', 'Scaffold → migration → partial.', 'Scaffold → migration → partial.']],
    [{ t: ['Scaffold Identity', 'Scaffold Identity', 'Scaffold Identity'], b: ['Packages Identity.EntityFrameworkCore et Identity.UI (10.0.0). Clic droit projet → Ajouter → Nouvel élément généré automatiquement → **Identity** → cocher « Remplacer tous les fichiers » → choisir le DbContext.', 'Ajouter → Identity.', 'Add → Identity.'] },
     { t: ['Program.cs', 'Program.cs', 'Program.cs'], b: ['Razor Pages + même connexion.', 'Razor Pages.', 'Razor Pages.'], code: 'builder.Services.AddDbContext<BdAeroportContext>(options =>\n    options.UseSqlServer(builder.Configuration.GetConnectionString("gestionAeroportContextConnection")));\nbuilder.Services.AddRazorPages();\n\nvar app = builder.Build();\n// ...\napp.MapRazorPages();' },
     { t: ['Migration', 'Migration', 'Migration'], b: ['Console du Gestionnaire de package.', 'Console.', 'Console.'], code: 'add-migration -context BdAeroportContext\nupdate-database -context BdAeroportContext' },
     { t: ['Barre de navigation', 'Navbar', 'Navbar'], b: ['Créer Views/Shared/_LoginPartial.cshtml (test `SignInManager.IsSignedIn(User)`) puis, dans _Layout.cshtml :', '_LoginPartial f _Layout.', '_LoginPartial in _Layout.'], code: '<partial name="_LoginPartial" />' }],
    ['Tables AspNetUsers, AspNetRoles… dans BD_Aeroport ; un nouvel utilisateur inscrit apparaît dans AspNetUsers.', 'AspNetUsers fiha user jdid.', 'New user in AspNetUsers.'],
    [['Oublier MapRazorPages : les pages /Identity/Account/Login renvoient 404.', 'Bla MapRazorPages = 404.', 'No MapRazorPages = 404.'], ['Erreur à add-migration : installer NuGet.Packaging et NuGet.Protocol puis relancer.', 'NuGet.Packaging.', 'Install NuGet.Packaging.']])
];
const c5 = chap('d-core', 5, ['ASP.NET Core MVC et EF Core, inscription et connexion (Ateliers 4 et 5)', 'ASP.NET Core + EF Core, Identity (Ateliers 4 w 5)', 'ASP.NET Core MVC with EF Core, register and login (Workshops 4 and 5)'],
  ['Atelier 4 : base BD_Aeroport (Pilote, Avion, Vol), projet App_Voyage en .NET 10, packages EF Core, Scaffold-DbContext, appsettings.json, AddDbContext, contrôleurs générés avec aspnet-codegenerator. Atelier 5 : ASP.NET Core Identity (packages, scaffolding, Razor Pages, migrations, _LoginPartial).', 'App_Voyage : EF Core + Identity.', 'App_Voyage: EF Core + Identity.'], 40, [
    key(['**ASP.NET Core** + **EF Core** : on part d\'une base existante (BD_Aeroport), **Scaffold-DbContext** génère le contexte et les entités, la connexion va dans **appsettings.json**, le contexte s\'enregistre dans **Program.cs** (`AddDbContext`, avant `Build()`), puis **aspnet-codegenerator** crée les contrôleurs CRUD. **Identity** ajoute inscription/connexion : packages, scaffold Identity, `AddRazorPages` + `MapRazorPages`, **add-migration** + **update-database**, `_LoginPartial`.', 'Scaffold → appsettings → AddDbContext → codegenerator ; Identity → migrations → _LoginPartial.', 'Scaffold → appsettings → AddDbContext → codegenerator; Identity → migrations → _LoginPartial.']),
    h(['1. La base BD_Aeroport', '1. Base BD_Aeroport', '1. The BD_Aeroport database']),
    table([['Table', 'Table', 'Table'], ['Colonnes', 'Colonnes', 'Columns']], [
      ['Pilote', 'Num_Pil, Nom_Pil, Prenom_Pil, Ville_Domicile, Num_tel, Email, Salaire'],
      ['Avion', 'Num_Av, Nom_Av, Capacite, Localisation'],
      ['Vol', ['Num_Vol, **Num_Pil** (→ Pilote), **Num_Av** (→ Avion), Ville_Depart, Ville_Arrivee, Date_depart, Date_arrivee', 'Num_Vol, Num_Pil, Num_Av, villes, dates', 'Num_Vol, Num_Pil (FK), Num_Av (FK), cities, dates']]
    ]),
    p(['Créer la base dans **SSMS** et saisir les données de l\'énoncé (5 pilotes, 4 avions, 4 vols, ex. vol 1 : pilote 2, avion 4, Agadir → Rome le 2017-11-03 de 11:00 à 15:00). Vol porte deux clés étrangères : un pilote et un avion par vol.', 'SSMS : base + données ; Vol 3ndha 2 clés étrangères.', 'SSMS: DB + data; Vol has two foreign keys.']),
    h(['2. Projet et EF Core', '2. Projet w EF Core', '2. Project and EF Core']),
    steps(['Atelier 4', 'Atelier 4', 'Workshop 4'], [
      { t: ['Projet', 'Projet', 'Project'], b: ['Nouveau projet → **ASP.NET Core Web App (Model-View-Controller)**, nom **App_Voyage**, framework **.NET 10**. Si .NET 10 n\'apparaît pas : installer le SDK .NET 10, puis Projet → Modifier le fichier projet → `<TargetFramework>net10.0</TargetFramework>` et Regénérer.', 'App_Voyage .NET 10.', 'App_Voyage on .NET 10.'] },
      { t: ['Packages', 'Packages', 'Packages'], b: ['Version 10 de Microsoft.EntityFrameworkCore, .SqlServer, .Tools, .Design ; vérifier qu\'ils sont dans App_Voyage.csproj.', '4 packages.', '4 packages.'] },
      { t: ['Scaffold-DbContext', 'Scaffold-DbContext', 'Scaffold-DbContext'], b: ['Affichage → Autres fenêtres → Console du Gestionnaire de package. Génère le contexte (ex. BdAeroportContext.cs) et Pilote.cs, Avion.cs, Vol.cs. En cas d\'erreur de cryptographie : `dotnet add package System.Security.Cryptography.Pkcs --version 10.0.13`, puis restore, clean, build.', 'Contexte + 3 entités.', 'Context + 3 entities.'], code: 'Scaffold-DbContext "Server=.;Database=BD_Aeroport;Trusted_Connection=True;TrustServerCertificate=True;" Microsoft.EntityFrameworkCore.SqlServer -O Models -f' },
      { t: ['Connexion', 'Connexion', 'Connection'], b: ['appsettings.json :', 'appsettings.json :', 'appsettings.json:'], code: '"ConnectionStrings": {\n  "gestionAeroportContextConnection": "Server=.;Database=BD_Aeroport;Trusted_Connection=True;MultipleActiveResultSets=True;TrustServerCertificate=True"\n}' },
      { t: ['Program.cs', 'Program.cs', 'Program.cs'], b: ['**Avant** `var app = builder.Build();`, avec `using Microsoft.EntityFrameworkCore;` :', '9bel Build().', 'Before Build().'], code: 'builder.Services.AddDbContext<BdAeroportContext>(options =>\n    options.UseSqlServer(builder.Configuration.GetConnectionString("gestionAeroportContextConnection")));' },
      { t: ['Contrôleurs', 'Contrôleurs', 'Controllers'], b: ['Package Microsoft.VisualStudio.Web.CodeGeneration.Design (10), puis `cd` dans le dossier du .csproj :', 'codegenerator.', 'codegenerator.'], code: 'dotnet tool uninstall -g dotnet-aspnet-codegenerator\ndotnet tool install -g dotnet-aspnet-codegenerator --version 10.0.3\ndotnet restore\ndotnet build\ndotnet aspnet-codegenerator controller -name PilotesController -m Pilote -dc BdAeroportContext --relativeFolderPath Controllers --useDefaultLayout --referenceScriptLibraries\n# idem : -name AvionsController -m Avion ; -name VolsController -m Vol' },
      { t: ['Tester', 'Tester', 'Test'], b: ['`https://localhost:xxxx/Pilotes`, `/Avions`, `/Vols` : listes avec CRUD complet.', '/Pilotes, /Avions, /Vols.', '/Pilotes, /Avions, /Vols.'] }
    ]),
    table([['.NET Framework (Atelier 3)', '.NET Framework', '.NET Framework (Workshop 3)'], ['ASP.NET Core (Atelier 4)', 'ASP.NET Core', 'ASP.NET Core (Workshop 4)']], [
      ['EntityFramework (EF6)', 'EF Core (4 packages)'], ['Web.config', 'appsettings.json'], ['Global.asax + App_Start', 'Program.cs'],
      [['Assistant .edmx / Code First', 'Assistant', 'Wizard'], 'Scaffold-DbContext'], [['Clic droit → Contrôleur (EF)', 'Clic droit', 'Right-click'], 'dotnet aspnet-codegenerator']
    ]),
    h(['3. Inscription et connexion (Atelier 5)', '3. Inscription w connexion', '3. Register and login (Workshop 5)']),
    steps(['Atelier 5', 'Atelier 5', 'Workshop 5'], [
      { t: ['Packages', 'Packages', 'Packages'], b: ['Version 10.0.0 de **Microsoft.AspNetCore.Identity.EntityFrameworkCore** et **Microsoft.AspNetCore.Identity.UI**.', 'Identity EF + UI.', 'Identity EF + UI.'] },
      { t: ['Scaffold Identity', 'Scaffold Identity', 'Scaffold Identity'], b: ['Clic droit sur le projet → Ajouter → **Nouvel élément généré automatiquement** → Identity → cocher **Remplacer tous les fichiers** → choisir le DbContext généré. Ajuster ensuite les versions des packages dans le .csproj et Regénérer.', 'Ajouter → Identity.', 'Add → Identity.'] },
      { t: ['Program.cs', 'Program.cs', 'Program.cs'], b: ['Même chaîne de connexion que le métier, et support des Razor Pages :', 'Razor Pages.', 'Razor Pages.'], code: 'builder.Services.AddRazorPages();   // avant Build()\n// ...\napp.MapRazorPages();                // après Build()' },
      { t: ['Migrations', 'Migrations', 'Migrations'], b: ['Console du Gestionnaire de package. Si add-migration échoue : installer NuGet.Packaging et NuGet.Protocol puis relancer.', 'add-migration, update-database.', 'add-migration, update-database.'], code: 'add-migration -context BdAeroportContext\nupdate-database -context BdAeroportContext' },
      { t: ['Vérifier', 'Vérifier', 'Check'], b: ['Dans SQL Server : tables **AspNetUsers**, **AspNetRoles**, AspNetUserRoles, AspNetUserClaims, AspNetUserLogins, AspNetUserTokens, AspNetRoleClaims, à côté de Pilote, Avion, Vol.', 'Tables AspNet*.', 'AspNet* tables.'] },
      { t: ['_LoginPartial', '_LoginPartial', '_LoginPartial'], b: ['Views/Shared/_LoginPartial.cshtml puis `<partial name="_LoginPartial" />` dans _Layout.cshtml. Regénérer, s\'inscrire, vérifier la ligne dans AspNetUsers.', 'Partial f _Layout.', 'Partial in _Layout.'] }
    ]),
    code('@using Microsoft.AspNetCore.Identity\n@inject SignInManager<ApplicationUser> SignInManager\n@inject UserManager<ApplicationUser> UserManager\n<ul class="navbar-nav">\n@if (SignInManager.IsSignedIn(User))\n{\n    <li class="nav-item">\n        <a class="nav-link text-dark" asp-area="Identity" asp-page="/Account/Manage/Index">Bonjour @UserManager.GetUserName(User) !</a>\n    </li>\n    <li class="nav-item">\n        <form asp-area="Identity" asp-page="/Account/Logout" method="post">\n            <button type="submit" class="nav-link btn btn-link text-dark">Déconnexion</button>\n        </form>\n    </li>\n}\nelse\n{\n    <li class="nav-item"><a class="nav-link text-dark" asp-area="Identity" asp-page="/Account/Register">Inscription</a></li>\n    <li class="nav-item"><a class="nav-link text-dark" asp-area="Identity" asp-page="/Account/Login">Connexion</a></li>\n}\n</ul>', 'xml', ['Views/Shared/_LoginPartial.cshtml', '_LoginPartial', '_LoginPartial']),
    tip(['La déconnexion est un **formulaire POST** (pas un lien GET) : une simple image ou un lien piégé ne peut pas déconnecter l\'utilisateur à son insu.', 'Logout = POST.', 'Logout is a POST.']),
    trap(['`asp-area="Identity"` est obligatoire : les pages Login/Register sont dans **Areas/Identity/Pages/Account**, pas dans Views.', 'asp-area="Identity" darouri.', 'asp-area="Identity" is required.']),
    quiz('dq-50', 'dq-51', 'dq-52', 'dq-53', 'dq-54', 'dq-55', 'dq-56', 'dq-57', 'dq-58', 'dq-59', 'dq-60')
  ], [
    ['EF Core : 4 packages, Scaffold-DbContext -O Models -f.', 'EF Core.', 'EF Core.'],
    ['Connexion dans appsettings.json, AddDbContext avant Build().', 'appsettings + AddDbContext.', 'appsettings + AddDbContext.'],
    ['codegenerator : -name, -m, -dc → contrôleur + 5 vues.', 'codegenerator.', 'codegenerator.'],
    ['Identity : AddRazorPages/MapRazorPages, add-migration + update-database, _LoginPartial dans _Layout.', 'Identity.', 'Identity.']
  ]);

setCtx('dotnet', 'd-ef');
const r4 = [ref('r-dq-5', 'public class Ctx : DbContext { public DbSet<Student> Students { get; set; } }', ['Contexte Entity Framework', 'DbContext', 'EF context'])];
setCtx('dotnet', 'd-core');
const r5 = [
  ref('r-dq-6', 'Scaffold-DbContext "Server=.;Database=BD;Trusted_Connection=True;TrustServerCertificate=True;" Microsoft.EntityFrameworkCore.SqlServer -O Models -f', ['Générer contexte et entités (EF Core)', 'Scaffold-DbContext', 'Scaffold context and entities']),
  ref('r-dq-7', 'builder.Services.AddDbContext<Ctx>(o => o.UseSqlServer(builder.Configuration.GetConnectionString("Nom")));', ['Enregistrer le contexte (Program.cs)', 'AddDbContext', 'Register the context']),
  ref('r-dq-8', 'dotnet aspnet-codegenerator controller -name XController -m X -dc Ctx --relativeFolderPath Controllers --useDefaultLayout', ['Générer un contrôleur CRUD', 'codegenerator', 'Generate a CRUD controller']),
  ref('r-dq-9', 'add-migration -context Ctx · update-database -context Ctx', ['Migrations EF Core', 'Migrations', 'EF Core migrations'])
];

export const efChapters = [c4, c5];
export const efQuestions = [...q4, ...q5];
export const efExercises = [...e4, ...e5];
export const efReference: RefEntry[] = [...r4, ...r5];
