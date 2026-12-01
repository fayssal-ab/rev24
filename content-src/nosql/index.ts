import { setCtx, L, h, p, def, tip, trap, exam, key, table, code, steps, quiz, single, multi, cmd, order, ex, ref } from '../lib';
import type { Module, Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';

/**
 * NoSQL (Pr. A. Moumen) — rewritten from cours/nosql/: introduction (SQL vs NoSQL, familles, CAP, cohérence
 * éventuelle, scalabilité), Partie 1 (documentaire, graphe, colonnes, clé-valeur) and TP1 → TP4.
 */

type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
const chap = (id: string, order: number, title: T3, summary: T3, minutes: number, sections: Chapter['sections'], keyPoints: T3[]): Chapter => ({
  id, module: 'nosql', order, title: L(title), summary: L(summary), estimatedMinutes: minutes, sections, keyPoints: keyPoints.map(L)
});

// =====================================================================================
// 1. Introduction : SQL vs NoSQL, familles, CAP
// =====================================================================================
setCtx('nosql', 'n-intro');
const q1: Question[] = [
  single('nq-01', 1, ['Que signifie **NoSQL** ?', 'Chno ma3na **NoSQL** ?', 'What does **NoSQL** stand for?'],
    [['Not Only SQL', 'Not Only SQL', 'Not Only SQL'], ['No SQL at all', 'Bla SQL nihā2iyan', 'No SQL at all'], ['New Object SQL', 'New Object SQL', 'New Object SQL']], 0,
    ['**Not Only SQL** : des SGBD qui ne reposent pas sur le modèle relationnel, avec un schéma flexible et une scalabilité horizontale.', 'Not Only SQL.', 'Not Only SQL.'],
    [['NoSQL ne rejette pas SQL : on combine souvent les deux (polyglot persistence).', 'Kanjem3o binathom.', 'They are often combined.'], NO], ['definition']),
  single('nq-02', 1, ['La **scalabilité horizontale** consiste à…', '**Scalabilité horizontale** hiya…', '**Horizontal scaling** means…'],
    [['ajouter des serveurs (nœuds) et répartir la charge', 'tzid serveurs w tferre9 charge', 'adding nodes and spreading the load'], ['renforcer une seule machine (CPU, RAM)', 'tkebbar machine wa7da', 'upgrading one machine'], ['passer à un schéma fixe', 'schéma fixe', 'moving to a fixed schema']], 0,
    ['Horizontale = **plus de machines** (modèle NoSQL). Verticale = **une machine plus grosse** (limitée et chère).', 'Horizontale = machines kter ; verticale = machine kbira.', 'Horizontal = more machines; vertical = bigger machine.'],
    [['Ça, c\'est la scalabilité **verticale**.', 'Hadi verticale.', 'That is **vertical** scaling.'], NO], ['scalabilite']),
  multi('nq-03', 2, ['Les **4 familles** NoSQL :', '**4 familles** dyal NoSQL :', 'The **4 NoSQL families**:'],
    [['Clé-valeur', 'Clé-valeur', 'Key-value'], ['Documentaire', 'Documentaire', 'Document'], ['Orientée colonnes', 'Colonnes', 'Column-family'], ['Orientée graphes', 'Graphes', 'Graph'], ['Relationnelle', 'Relationnelle', 'Relational']], [0, 1, 2, 3],
    ['Clé-valeur (Redis), documentaire (MongoDB), colonnes (Cassandra, HBase), graphes (Neo4j).', 'Redis, MongoDB, Cassandra/HBase, Neo4j.', 'Redis, MongoDB, Cassandra/HBase, Neo4j.'],
    [['Le relationnel, c\'est justement SQL.', 'Relationnel = SQL.', 'Relational is SQL.']], ['familles']),
  single('nq-04', 2, ['Théorème **CAP** : en cas de partition réseau, un système distribué doit choisir entre…', '**CAP** : f partition, khass tkhtar bin…', '**CAP**: during a partition you must choose between…'],
    [['Cohérence (C) et Disponibilité (A)', 'C w A', 'Consistency and Availability'], ['Cohérence et Partition', 'C w P', 'C and P'], ['Disponibilité et Performance', 'A w performance', 'A and performance']], 0,
    ['Les partitions arrivent dans le monde réel : tout système sérieux accepte **P**. Pendant une partition on choisit **C** (CP : HBase, ZooKeeper) ou **A** (AP : Cassandra, Dynamo, Riak). Formulé par **Eric Brewer**.', 'P daroori, donc C wla A.', 'P is unavoidable, so C or A.'],
    [['P n\'est pas un choix : on le subit.', 'P ma katkhtarouch.', 'P is not optional.'], NO], ['cap']),
  single('nq-05', 2, ['Cassandra est classée…', 'Cassandra hiya…', 'Cassandra is…'],
    [['AP (cohérence ajustable par quorums)', 'AP (cohérence réglable)', 'AP (tunable consistency)'], ['CP', 'CP', 'CP'], ['CA', 'CA', 'CA']], 0,
    ['**Cassandra = AP**, mais « tunable » : on peut augmenter la cohérence avec des quorums, au prix de la latence. **HBase = CP**. MongoDB dépend de la configuration (write/read concern).', 'Cassandra AP, HBase CP.', 'Cassandra AP, HBase CP.'],
    [['HBase est CP.', 'HBase CP.', 'HBase is CP.'], ['CA n\'existe pas dès qu\'on est distribué.', 'CA ma kaynach f distribué.', 'No CA when distributed.']], ['cap']),
  single('nq-06', 2, ['Après une écriture sur le nœud A, un client lit l\'**ancienne** valeur sur la réplique B. C\'est…', 'Ktbna f A, w client 9ra l9dima f B. Hadi…', 'After writing on A, a client reads the **old** value on B. This is…'],
    [['la cohérence éventuelle', 'cohérence éventuelle', 'eventual consistency'], ['une transaction ACID', 'ACID', 'an ACID transaction'], ['une jointure', 'jointure', 'a join']], 0,
    ['**Cohérence éventuelle** : les répliques convergent avec le temps. Avantage : disponibilité, faible latence. Inconvénient : lectures obsolètes, conflits. Exemple hors BD : la propagation **DNS** (TTL).', 'Répliques kayt3adlo m3a l wa9t.', 'Replicas converge over time.'],
    [NO, NO], ['coherence']),
  multi('nq-07', 2, ['Mécanismes de la scalabilité NoSQL :', 'Mécanismes dyal scalabilité :', 'NoSQL scaling mechanisms:'],
    [['Réplication (copies sur plusieurs nœuds)', 'Réplication', 'Replication'], ['Sharding (partition par clé)', 'Sharding', 'Sharding'], ['Rebalancing quand on ajoute/retire des nœuds', 'Rebalancing', 'Rebalancing'], ['Normalisation en 3FN', '3FN', '3NF normalisation']], [0, 1, 2],
    ['Réplication (HA), **sharding** par clé (ex. user_id, souvent hachage cohérent), **rebalancing**, et éviter les **hotspots** (bien choisir la clé).', 'Réplication, sharding, rebalancing.', 'Replication, sharding, rebalancing.'],
    [['La normalisation est un concept relationnel.', 'Normalisation = SQL.', 'Normalisation is relational.']], ['scalabilite']),
  order('nq-08', 2, ['Historique du NoSQL :', 'Tarikh NoSQL :', 'NoSQL history:'],
    [['1998 : Carlo Strozzi utilise le terme « NoSQL »', '1998 : Strozzi', '1998: Strozzi'], ['2004 : Google Bigtable', '2004 : Bigtable', '2004: Bigtable'], ['2008 : CouchDB et Cassandra (Facebook) en open source', '2008 : CouchDB, Cassandra', '2008: CouchDB, Cassandra'], ['2009 : meetup « NoSQL » (Johan Oskarsson), MongoDB et Redis', '2009 : MongoDB, Redis', '2009: MongoDB, Redis'], ['2015+ : maturité et polyglot persistence', '2015+ : polyglot', '2015+: polyglot persistence']],
    ['Strozzi → Bigtable → CouchDB/Cassandra → MongoDB/Redis → polyglot persistence (SQL + NoSQL selon le besoin).', 'Dates clés.', 'Key dates.'], ['historique'])
];
const e1: Exercise[] = [
  ex('nx-1', 2, ['Banque et cohérence éventuelle', 'Banque w cohérence éventuelle', 'Bank and eventual consistency'],
    ['TP1, exercice 2 : nœud A (primaire) et B (réplique). Un client incrémente un solde sur A ; avant la fin de la réplication, un autre lit sur B. a) Qu\'observe-t-on ? b) Nom du phénomène ? c) Une banque doit-elle l\'accepter ?', 'A primaire, B réplique. Chno kaybane ? Smiyto ? Banque t9bel ?', 'Primary A, replica B. What is observed? Name? Should a bank accept it?'],
    [['Pense CAP : C ou A ?', 'C wla A ?', 'C or A?']],
    [{ t: ['a) Observation', 'a) Chno kaybane', 'a) Observation'], b: ['Le second client lit l\'**ancien solde** : les deux nœuds ne sont pas encore identiques.', 'Kay9ra solde l9dim.', 'He reads the old balance.'] },
     { t: ['b) Phénomène', 'b) Smiya', 'b) Name'], b: ['**Cohérence éventuelle** : les répliques finiront par converger.', 'Cohérence éventuelle.', 'Eventual consistency.'] },
     { t: ['c) Banque ?', 'c) Banque ?', 'c) Bank?'], b: ['Non pour les **soldes** : il faut une cohérence forte (CP, lecture sur le primaire, write concern « majority »). Acceptable pour des likes, vues, recommandations, sessions.', 'La l soldes ; ah l likes w vues.', 'No for balances; fine for likes/views.'] }],
    ['Lecture obsolète = cohérence éventuelle ; une banque veut C (CP) pour les soldes.', 'Banque = C.', 'Bank = C.'],
    [['Dire que la donnée est perdue : elle arrivera sur B.', 'Data ma da3tch.', 'The data is not lost.']])
];
const c1 = chap('n-intro', 1, ['Introduction : SQL vs NoSQL, familles et CAP', 'Mo9addima : SQL vs NoSQL w CAP', 'Introduction: SQL vs NoSQL, families and CAP'],
  ['Données structurées ou non, SGBD, historique, principes du NoSQL (scalabilité horizontale, schema-less), outils (MongoDB, Redis, Cassandra, Neo4j, HBase), les 4 familles, théorème CAP, cohérence éventuelle et scalabilité.', 'Principes, outils, 4 familles, CAP, cohérence éventuelle.', 'Principles, tools, 4 families, CAP, eventual consistency.'], 35, [
    key(['**NoSQL = Not Only SQL** : pas de modèle relationnel, **schéma flexible**, **scalabilité horizontale**.\n**4 familles** : clé-valeur, documentaire, colonnes, graphes.\n**CAP** : en cas de partition, choisir **C** ou **A**.', 'Not Only SQL, 4 familles, CAP.', 'Not Only SQL, 4 families, CAP.']),
    h(['1. Données et SGBD', '1. Données w SGBD', '1. Data and DBMS']),
    p(['- **Donnée structurée** : format prédéfini (date, montant, nom). **Non structurée** : textes, sons, vidéos, images, big data.\n- **SGBD** : logiciel qui manipule (lire, écrire, modifier, supprimer) la base et contrôle l\'accès (droits, règles).\n- Histoire : IMS hiérarchique (IBM, années 60) → modèle relationnel de **Codd (1970)** → SQL et DB2 → bases objet (90) → XML, data warehouse, **NoSQL (2000)**.', '- Structurée / non structurée\n- SGBD\n- Codd 1970', '- Structured / unstructured\n- DBMS\n- Codd 1970']),
    h(['2. SQL vs NoSQL', '2. SQL vs NoSQL', '2. SQL vs NoSQL']),
    table([['Critère', 'Critère', 'Criterion'], ['SQL (relationnel)', 'SQL', 'SQL'], ['NoSQL', 'NoSQL', 'NoSQL']], [
      [['Modèle', 'Modèle', 'Model'], ['tables, lignes, relations', 'tables', 'tables'], ['clé-valeur, documents JSON, colonnes, graphes', 'clé-valeur, documents…', 'key-value, documents…']],
      [['Schéma', 'Schéma', 'Schema'], ['fixe', 'fixe', 'fixed'], ['flexible (schema-less)', 'flexible', 'flexible']],
      [['Montée en charge', 'Scalabilité', 'Scaling'], ['verticale', 'verticale', 'vertical'], ['horizontale (sharding, réplication)', 'horizontale', 'horizontal']],
      [['Cohérence', 'Cohérence', 'Consistency'], ['ACID, forte', 'ACID', 'ACID'], ['souvent éventuelle (BASE)', 'éventuelle', 'often eventual']],
      [['Langage', 'Langage', 'Language'], ['SQL standard', 'SQL', 'SQL'], ['API propre : MQL, Cypher, CQL…', 'MQL, Cypher, CQL', 'MQL, Cypher, CQL']]
    ]),
    p(['**Applications** : réseaux sociaux (Neo4j, Cassandra), e-commerce (DynamoDB, MongoDB), streaming (Cassandra, Redis : préférences, cache, sessions, recommandations).', 'Réseaux sociaux, e-commerce, streaming.', 'Social networks, e-commerce, streaming.']),
    h(['3. Outils et familles', '3. Outils w familles', '3. Tools and families']),
    table([['Famille', 'Famille', 'Family'], ['Principe', 'Fikra', 'Idea'], ['Usages', 'Isti3mal', 'Use cases'], ['Outils', 'Outils', 'Tools']], [
      [['Clé-valeur', 'Clé-valeur', 'Key-value'], ['dictionnaire / table de hachage : clé unique → valeur', 'clé → valeur', 'key → value'], ['sessions, cache, configuration', 'sessions, cache', 'sessions, cache'], 'Redis, DynamoDB, Riak, Memcached'],
      [['Documentaire', 'Documentaire', 'Document'], ['documents JSON/BSON autonomes, collections', 'documents JSON', 'JSON documents'], ['catalogues produits, profils, CMS', 'produits, profils', 'catalogues, profiles'], 'MongoDB, CouchDB, Firestore'],
      [['Colonnes', 'Colonnes', 'Column'], ['stockage par colonnes, familles de colonnes (Bigtable)', 'par colonnes', 'by column'], ['logs, IoT, séries temporelles, finance', 'IoT, logs', 'IoT, logs'], 'Cassandra, HBase, ScyllaDB'],
      [['Graphes', 'Graphes', 'Graph'], ['nœuds + relations (+ propriétés)', 'nœuds + relations', 'nodes + edges'], ['réseaux sociaux, recommandation, fraude', 'réseaux, fraude', 'social, fraud'], 'Neo4j, Neptune, OrientDB']
    ]),
    h(['4. Théorème CAP', '4. CAP', '4. CAP theorem']),
    def(['**C** (Consistency) : chaque lecture renvoie la dernière écriture.\n**A** (Availability) : chaque requête reçoit une réponse non erronée.\n**P** (Partition tolerance) : le système fonctionne malgré des liens réseau coupés.\nEn cas de partition : **CP** (on bloque côté isolé : HBase, ZooKeeper, etcd) ou **AP** (on répond des deux côtés puis on réconcilie : Cassandra, Dynamo, Riak).', 'C, A, P ; CP wla AP.', 'C, A, P; CP or AP.']),
    trap(['On ne « choisit » pas 2 propriétés sur 3 librement : **P est imposé** par la réalité des réseaux ; le vrai choix se fait entre C et A **pendant** la partition.', 'P mafrouda.', 'P is forced.']),
    h(['5. Cohérence éventuelle et scalabilité', '5. Cohérence éventuelle', '5. Eventual consistency and scaling']),
    p(['- **Cohérence éventuelle** : après une écriture, les répliques peuvent différer un moment puis **convergent** (ex. DNS). + disponibilité, faible latence ; − lectures obsolètes, conflits.\n- **Scalabilité** : verticale (grossir la machine) vs horizontale (ajouter des nœuds) avec **réplication**, **sharding**, **rebalancing**, en évitant les **hotspots**.', '- Converge\n- Réplication, sharding', '- Converges\n- Replication, sharding']),
    exam(['Question type (TP1) : « Définir : théorème CAP, scalabilité, cohérence éventuelle » et « citez trois cas d\'application du NoSQL ».', 'CAP, scalabilité, cohérence.', 'CAP, scaling, consistency.']),
    quiz('nq-01', 'nq-02', 'nq-03', 'nq-04', 'nq-05', 'nq-06', 'nq-07', 'nq-08')
  ], [
    ['Not Only SQL : schéma flexible, scalabilité horizontale.', 'Not Only SQL.', 'Not Only SQL.'],
    ['4 familles : clé-valeur, documentaire, colonnes, graphes.', '4 familles.', '4 families.'],
    ['CAP : P imposé, choix C (CP) ou A (AP).', 'CAP.', 'CAP.'],
    ['Cohérence éventuelle : répliques qui convergent.', 'Cohérence éventuelle.', 'Eventual consistency.']
  ]);

// =====================================================================================
// 2. MongoDB (documentaire) — TP1
// =====================================================================================
setCtx('nosql', 'n-mongodb');
const q2: Question[] = [
  order('nq-10', 1, ['Hiérarchie MongoDB, du plus grand au plus petit :', 'Tartib MongoDB :', 'MongoDB hierarchy:'],
    [['Base de données', 'Base', 'Database'], ['Collection', 'Collection', 'Collection'], ['Document', 'Document', 'Document'], ['Paire clé-valeur (champ)', 'Champ', 'Field']],
    ['Base → collections → documents (format **BSON**) → champs clé-valeur. Le **document** est l\'équivalent d\'une ligne SQL.', 'Base → collection → document → champ.', 'DB → collection → document → field.'], ['modele']),
  single('nq-11', 1, ['Format de stockage interne de MongoDB :', 'Format dyal stockage f MongoDB :', 'MongoDB internal format:'],
    [['BSON (Binary JSON)', 'BSON', 'BSON'], ['XML', 'XML', 'XML'], ['CSV', 'CSV', 'CSV']], 0,
    ['MongoDB stocke en **BSON**, une version binaire de JSON.', 'BSON.', 'BSON.'], [NO, NO], ['modele']),
  single('nq-12', 2, ['On préfère **l\'imbrication (embedding)** quand…', '**Embedding** mli…', 'Prefer **embedding** when…'],
    [['la relation est 1→N avec un petit N, lue très souvent ensemble', '1→N sghir, kayt9ra m3a ba3d', '1→few, read together'], ['les données sont partagées N→N en très grand volume', 'N→N kbir', 'large shared N→N'], ['on veut des jointures SQL', 'jointures', 'SQL joins']], 0,
    ['**Embedding** : une lecture = un document (profil + adresses, commande + lignes). **Referencing** : collections séparées reliées par identifiants, `$lookup` (N→N, gros volumes, likes massifs).', 'Embedding petit N ; referencing gros volumes.', 'Embed small N; reference large volumes.'],
    [['Ça, c\'est le cas du **referencing**.', 'Hadak referencing.', 'That is referencing.'], NO], ['modelisation']),
  cmd('nq-13', 2, ['Afficher les étudiants de la collection `test` dont la `filiere` vaut `"Informatique"` :', 'Affichi étudiants dyal Informatique f `test` :', 'Find students of `test` whose filiere is "Informatique":'],
    ['db.test.find({ filiere: "Informatique" })', 'db.test.find({filiere: "Informatique"})', 'db.test.find({ "filiere": "Informatique" })', 'db.test.find({"filiere": "Informatique"})', "db.test.find({ filiere: 'Informatique' })"],
    ['`find(filtre, projection)` : le filtre est un document JSON.', 'find(filtre).', '`find(filter)`.'],
    { 'db.test.find()': ['Sans filtre, tu affiches tout.', 'Bla filtre = kolchi.', 'No filter = everything.'] }, ['crud']),
  single('nq-14', 2, ['Que fait `db.etudiants.find({ note: { $gte: 15 } }).sort({ note: -1 })` ?', 'Chno katdir had requête ?', 'What does this query do?'],
    [['Étudiants avec note ≥ 15, triés par note décroissante', 'note ≥ 15, tri décroissant', 'note ≥ 15, descending'], ['Note > 15, tri croissant', '> 15, croissant', '> 15, ascending'], ['Supprime les notes < 15', 'Kayms7', 'Deletes']], 0,
    ['`$gte` = **≥** ; `sort({note: -1})` = **décroissant** (1 = croissant).', '$gte = ≥ ; -1 = décroissant.', '$gte = ≥; -1 = desc.'],
    [['$gt serait strict ; -1 est décroissant.', '$gt strict.', '$gt is strict.'], ['find ne supprime rien.', 'find ma kayms7ch.', 'find deletes nothing.']], ['crud']),
  single('nq-15', 2, ['Incrémenter de 0,5 la note de **tous** les étudiants en Informatique :', 'Zid 0.5 l ga3 Informatique :', 'Add 0.5 to **all** Informatique students:'],
    [['db.test.updateMany({ filiere: "Informatique" }, { $inc: { note: 0.5 } })', 'updateMany + $inc', 'updateMany + $inc'], ['db.test.updateOne({ filiere: "Informatique" }, { $set: { note: 0.5 } })', 'updateOne + $set', 'updateOne + $set'], ['db.test.replaceOne({ filiere: "Informatique" }, { note: 0.5 })', 'replaceOne', 'replaceOne']], 0,
    ['`updateMany` (tous) + `$inc` (ajoute). `$set` remplace la valeur ; `replaceOne` remplace **tout le document**.', 'updateMany + $inc.', 'updateMany + $inc.'],
    [['updateOne ne touche que le premier, et $set écrase la note.', 'updateOne = wa7ed.', 'updateOne = first only.'], ['replaceOne efface les autres champs.', 'replaceOne kayms7 champs.', 'replaceOne drops fields.']], ['crud']),
  multi('nq-16', 2, ['Commandes de **suppression** MongoDB :', 'Commandes dyal **suppression** :', 'MongoDB **delete** commands:'],
    [['deleteOne(filtre)', 'deleteOne', 'deleteOne'], ['deleteMany(filtre)', 'deleteMany', 'deleteMany'], ['drop() (collection entière)', 'drop()', 'drop()'], ['removeAll()', 'removeAll', 'removeAll']], [0, 1, 2],
    ['`deleteOne`, `deleteMany`, et `drop()` pour supprimer toute la collection.', 'deleteOne, deleteMany, drop.', 'deleteOne, deleteMany, drop.'],
    [['N\'existe pas.', 'Ma kaynach.', 'Does not exist.']], ['crud']),
  single('nq-17', 2, ['Afficher seulement `nom` et `note`, **sans** `_id` :', 'Ghir nom w note bla _id :', 'Only nom and note, **without** _id:'],
    [['db.test.find({}, { nom: 1, note: 1, _id: 0 })', 'projection _id: 0', 'projection _id: 0'], ['db.test.find({ nom: 1, note: 1 })', 'filtre', 'as filter'], ['db.test.select(nom, note)', 'select', 'select']], 0,
    ['Le 2ᵉ argument de `find` est la **projection** : 1 = afficher, 0 = masquer ; `_id` est affiché par défaut.', 'Projection.', 'Projection.'],
    [['Là, c\'est un filtre (nom = 1 ?).', 'Hada filtre.', 'That is a filter.'], ['`select` n\'existe pas en MongoDB.', 'Ma kaynach.', 'No select.']], ['crud'])
];
const e2: Exercise[] = [
  ex('nx-2', 2, ['Modules et moyenne par filière', 'Modules w moyenne', 'Modules and average'],
    ['TP1, exercice 7 : a) ajouter à Youssef un tableau `modules` [{nom: "Python", note: 16}, {nom: "IA", note: 18}] ; b) afficher les étudiants ayant un module IA ; c) retirer le module Big Data d\'Etudiant 10 ; d) moyenne des notes par filière.', 'Modules, IA, pull, moyenne.', 'Modules, IA, pull, average.'],
    [['$push / $pull pour les tableaux ; $group pour l\'agrégation.', '$push, $pull, $group.', '$push, $pull, $group.']],
    [{ t: ['a) Ajouter', 'a) Zid', 'a) Add'], b: ['Un `$set` (ou `$push` avec `$each`) sur le document de Youssef.', '$set modules.', '$set modules.'], code: 'db.test.updateOne({ nom: "Youssef" },\n  { $set: { modules: [ { nom: "Python", note: 16 }, { nom: "IA", note: 18 } ] } })' },
     { t: ['b) Filtrer', 'b) Filtrer', 'b) Filter'], b: ['Notation pointée dans un tableau de sous-documents.', 'modules.nom.', 'Dot notation.'], code: 'db.test.find({ "modules.nom": "IA" })' },
     { t: ['c) Retirer', 'c) 7ayed', 'c) Remove'], b: ['`$pull` retire les éléments qui correspondent.', '$pull.', '$pull.'], code: 'db.test.updateOne({ nom: "Etudiant 10" }, { $pull: { modules: { nom: "Big Data" } } })' },
     { t: ['d) Agrégation', 'd) Agrégation', 'd) Aggregation'], b: ['Grouper par filière et calculer la moyenne.', '$group + $avg.', '$group + $avg.'], code: 'db.test.aggregate([ { $group: { _id: "$filiere", moyenne: { $avg: "$note" } } } ])' }],
    ['$set / "modules.nom" / $pull / $group + $avg.', '$set, $pull, $avg.', '$set, $pull, $avg.'],
    [['Oublier les guillemets autour de "modules.nom".', 'Guillemets.', 'Missing quotes.'], ['Écrire `$filiere` sans le `$` dans $group.', '$ f $filiere.', 'Missing $ in field path.']])
];
const c2 = chap('n-mongodb', 2, ['Base documentaire : MongoDB', 'Base documentaire : MongoDB', 'Document store: MongoDB'],
  ['Documents JSON/BSON, collections, cas d\'usage, modélisation (embedding vs referencing), opérations CRUD (insert, find, update, delete), projections, tri, opérateurs et agrégation — TP1.', 'Documents, embedding/referencing, CRUD, agrégation.', 'Documents, embedding/referencing, CRUD, aggregation.'], 35, [
    key(['MongoDB : **base → collections → documents BSON**. Schéma flexible : deux documents d\'une même collection peuvent avoir des champs différents.\nModéliser selon les **accès** : **embedding** (petit N, lu ensemble) ou **referencing** (N→N, gros volumes).', 'Base → collection → document.', 'DB → collection → document.']),
    code('use etudiant                         // crée/choisit la base\ndb.test.insertOne({ nom: "Anas", filiere: "Informatique", age: 23, note: 17.5 })\ndb.test.insertMany([ {...}, {...} ])\ndb.test.find()                       // tout\ndb.test.find({ filiere: "Informatique" })\ndb.test.find().sort({ note: -1 })    // décroissant\ndb.test.find({}, { nom: 1, note: 1, _id: 0 })\ndb.test.countDocuments()', 'text', ['Create / Read (TP1, ex. 4 et 6)', 'Create / Read', 'Create / Read']),
    code('db.test.updateOne({ nom: "Etudiant 1" }, { $set: { note: 15.0 } })\ndb.test.updateMany({ filiere: "Informatique" }, { $inc: { note: 0.5 } })\ndb.test.replaceOne({ nom: "X" }, { nom: "X", note: 12 })\ndb.test.deleteOne({ nom: "Etudiant 2" })\ndb.test.deleteMany({ note: { $lt: 10 } })\ndb.test.drop()', 'text', ['Update / Delete', 'Update / Delete', 'Update / Delete']),
    table([['Opérateur', 'Opérateur', 'Operator'], ['Sens', 'Ma3na', 'Meaning']], [
      ['$gt / $gte', '> / ≥'], ['$lt / $lte', '< / ≤'], ['$ne / $in', ['≠ / dans une liste', '≠ / f liste', '≠ / in list']],
      ['$set', ['donner une valeur', '3ti valeur', 'set a value']], ['$inc', ['ajouter à un nombre', 'zid', 'increment']], ['$push / $pull', ['ajouter / retirer d\'un tableau', 'zid / 7ayed f tableau', 'add / remove in array']], ['$unset', ['supprimer un champ', '7ayed champ', 'remove a field']]
    ]),
    h(['Embedding vs referencing (TP1, ex. 8 : réseau social)', 'Embedding vs referencing', 'Embedding vs referencing']),
    table([['Critère', 'Critère', 'Criterion'], 'Embedding', 'Referencing'], [
      [['Stockage', 'Stockage', 'Storage'], ['likes/commentaires dans la publication', 'f publication', 'inside the post'], ['collection `interactions` avec `post_id`', 'collection séparée', 'separate collection']],
      [['Lecture', 'Lecture', 'Read'], ['un seul document', 'document wa7ed', 'one document'], ['plusieurs requêtes ou `$lookup`', '$lookup', '$lookup']],
      [['Fort trafic', 'Trafic kbir', 'Heavy traffic'], ['document qui grossit sans fin (limite 16 Mo), conflits', 'kaykber bzaf', 'unbounded growth'], ['**adapté** : écritures indépendantes, millions d\'événements', 'a7san', 'better fit']]
    ]),
    tip(['Pour une appli très fréquentée : **referencing** pour les interactions (+ compteurs dénormalisés `likes` dans la publication avec `$inc`).', 'Referencing + compteur.', 'Referencing + counter.']),
    quiz('nq-10', 'nq-11', 'nq-12', 'nq-13', 'nq-14', 'nq-15', 'nq-16', 'nq-17')
  ], [
    ['Base → collection → document (BSON) → champ.', 'Hiérarchie.', 'Hierarchy.'],
    ['CRUD : insertOne/Many, find, updateOne/Many, deleteOne/Many, drop.', 'CRUD.', 'CRUD.'],
    ['Projection : 1 afficher, 0 masquer ; sort 1 / -1.', 'Projection.', 'Projection.'],
    ['Embedding (petit N) vs referencing (gros volumes, N→N).', 'Embedding / referencing.', 'Embedding / referencing.']
  ]);

// =====================================================================================
// 3. Neo4j (graphe) — TP2
// =====================================================================================
setCtx('nosql', 'n-neo4j');
const q3: Question[] = [
  multi('nq-20', 1, ['Composants d\'un graphe Neo4j (property graph) :', 'Mkawinat graphe Neo4j :', 'Neo4j property graph components:'],
    [['Nœuds', 'Nœuds', 'Nodes'], ['Relations (arêtes)', 'Relations', 'Relationships'], ['Propriétés', 'Propriétés', 'Properties'], ['Tables', 'Tables', 'Tables']], [0, 1, 2],
    ['**Nœuds** (entités, avec labels), **relations** orientées et typées, **propriétés** clé-valeur sur les deux. Neo4j : moteur natif, Java, **Cypher**, transactions **ACID**.', 'Nœuds, relations, propriétés.', 'Nodes, relationships, properties.'],
    [['Pas de tables dans un graphe.', 'Bla tables.', 'No tables.']], ['graphe']),
  single('nq-21', 1, ['Langage de requête de Neo4j :', 'Langage dyal Neo4j :', 'Neo4j query language:'],
    [['Cypher', 'Cypher', 'Cypher'], ['CQL', 'CQL', 'CQL'], ['MQL', 'MQL', 'MQL']], 0,
    ['**Cypher** (déclaratif, visuel). CQL = Cassandra, MQL = MongoDB.', 'Cypher.', 'Cypher.'], [['CQL = Cassandra.', 'Cassandra.', 'Cassandra.'], ['MQL = MongoDB.', 'MongoDB.', 'MongoDB.']], ['cypher']),
  cmd('nq-22', 2, ['Retourner **tous les nœuds** de label `Personne` :', 'Ga3 nœuds `Personne` :', 'Return all `Personne` nodes:'],
    ['MATCH (p:Personne) RETURN p', 'match (p:Personne) return p', 'MATCH (n:Personne) RETURN n'],
    ['`MATCH` = motif à chercher, `RETURN` = ce qu\'on renvoie.', 'MATCH … RETURN.', 'MATCH … RETURN.'],
    { 'SELECT * FROM Personne': ['Ça, c\'est du SQL.', 'Hadi SQL.', 'That is SQL.'] }, ['cypher']),
  single('nq-23', 2, ['Pourquoi `MATCH` avant `CREATE` pour créer une relation entre deux nœuds existants ?', '3lach MATCH 9bel CREATE ?', 'Why MATCH before CREATE?'],
    [['Pour retrouver les nœuds existants au lieu d\'en créer des doublons', 'Bach nl9aw nœuds li kaynin', 'To find existing nodes instead of duplicating'], ['Parce que CREATE est interdit seul', 'CREATE mamnou3', 'CREATE alone is forbidden'], ['Pour supprimer les anciens nœuds', 'Bach nms7o', 'To delete old ones']], 0,
    ['Sans `MATCH`, `CREATE (a:Acteur {nom:"…"})` crée un **nouveau** nœud à chaque exécution → doublons. `MERGE` crée seulement s\'il n\'existe pas.', 'MATCH = l9a ; MERGE = bla doublons.', 'MATCH finds; MERGE avoids duplicates.'],
    [NO, NO], ['cypher']),
  single('nq-24', 2, ['Dans `[:TRAVAILLE_AVEC*2]`, `*2` signifie…', '`*2` ma3nah…', '`*2` means…'],
    [['exactement 2 relations (collègue du collègue)', 'jouj relations bdebt', 'exactly 2 hops'], ['jusqu\'à 2 relations', 'ḥtta 2', 'up to 2'], ['2 nœuds au maximum', '2 nœuds', '2 nodes max']], 0,
    ['`*2` = **exactement** 2 sauts ; `*..2` (ou `*1..2`) = **jusqu\'à** 2 → directs + indirects. On limite la profondeur pour la performance (et les boucles). `DISTINCT` évite les doublons.', '*2 bdebt ; *..2 ḥtta.', '*2 exact; *..2 up to.'],
    [['Ça, c\'est `*..2`.', 'Hadi *..2.', 'That is *..2.'], NO], ['parcours']),
  single('nq-25', 2, ['Chemin le plus court entre Youssef et Anas :', 'A9sar triq bin Youssef w Anas :', 'Shortest path between Youssef and Anas:'],
    [['MATCH p = shortestPath((a:Personne {nom:"Youssef"})-[:TRAVAILLE_AVEC*]-(b:Personne {nom:"Anas"})) RETURN p', 'shortestPath', 'shortestPath'], ['MATCH (a)-[*]->(b) ORDER BY length LIMIT 1', 'ORDER BY', 'ORDER BY'], ['SHORTEST (Youssef, Anas)', 'SHORTEST', 'SHORTEST']], 0,
    ['`shortestPath()` renvoie **un** plus court chemin ; `allShortestPaths()` les renvoie **tous** (même longueur).', 'shortestPath vs allShortestPaths.', 'shortestPath vs allShortestPaths.'],
    [NO, ['N\'existe pas.', 'Ma kaynach.', 'Does not exist.']], ['parcours']),
  cmd('nq-26', 3, ['Supprimer **tout** le graphe (nœuds et relations) :', 'Ms7 graphe kaml :', 'Delete the whole graph:'],
    ['MATCH (n) DETACH DELETE n', 'match (n) detach delete n'],
    ['`DETACH DELETE` supprime le nœud **et** ses relations ; `DELETE` seul échoue si le nœud a encore des relations.', 'DETACH DELETE.', 'DETACH DELETE.'],
    { 'MATCH (n) DELETE n': ['Échoue s\'il reste des relations : ajoute DETACH.', 'Khass DETACH.', 'Needs DETACH.'] }, ['cypher'])
];
const e3: Exercise[] = [
  ex('nx-3', 2, ['Acteurs et films', 'Acteurs w films', 'Actors and films'],
    ['TP2, exercice 3 : créer Leonardo DiCaprio (Acteur) et Inception (Film, 2010), les relier par A_JOUE_DANS, puis afficher les films de DiCaprio.', 'DiCaprio, Inception, A_JOUE_DANS.', 'DiCaprio, Inception, A_JOUE_DANS.'],
    [['Labels avec `:`, propriétés entre accolades.', ':Label {prop}.', ':Label {prop}.']],
    [{ t: ['Nœuds', 'Nœuds', 'Nodes'], b: ['Deux labels : Acteur et Film.', 'Acteur, Film.', 'Acteur, Film.'], code: 'CREATE (:Acteur {nom: "Leonardo DiCaprio"})\nCREATE (:Film {titre: "Inception", annee: 2010})' },
     { t: ['Relation', 'Relation', 'Relationship'], b: ['MATCH les deux nœuds, puis CREATE la relation orientée acteur → film.', 'MATCH 9bel CREATE.', 'MATCH then CREATE.'], code: 'MATCH (a:Acteur {nom: "Leonardo DiCaprio"}), (f:Film {titre: "Inception"})\nCREATE (a)-[:A_JOUE_DANS]->(f)' },
     { t: ['Vérifier', 'Vérifier', 'Check'], b: ['Afficher ses films.', 'Affichi.', 'Show.'], code: 'MATCH (a:Acteur {nom: "Leonardo DiCaprio"})-[:A_JOUE_DANS]->(f:Film)\nRETURN f.titre' }],
    ['CREATE des nœuds, MATCH + CREATE de la relation, MATCH … RETURN pour vérifier.', 'CREATE, MATCH, RETURN.', 'CREATE, MATCH, RETURN.'],
    [['Relancer CREATE plusieurs fois → doublons (utiliser MERGE).', 'Doublons.', 'Duplicates.']])
];
const c3 = chap('n-neo4j', 3, ['Base orientée graphe : Neo4j et Cypher', 'Graphe : Neo4j w Cypher', 'Graph database: Neo4j and Cypher'],
  ['Nœuds, relations, propriétés, intérêt (réseaux sociaux, recommandation, fraude), Neo4j et Cypher : CREATE, MATCH, WHERE, SET, DELETE, parcours à profondeur variable, shortestPath, modélisation — TP2.', 'Nœuds, relations, Cypher, parcours, shortestPath.', 'Nodes, edges, Cypher, traversals, shortestPath.'], 30, [
    key(['Graphe = **nœuds** (labels) + **relations** orientées typées + **propriétés**. Neo4j : natif, ACID, langage **Cypher** : `(nœud)-[:RELATION]->(nœud)`.', 'Nœuds + relations + propriétés ; Cypher.', 'Nodes + edges + properties; Cypher.']),
    code('CREATE (a:Personne {nom: \'Youssef\', age: 25})\nCREATE (f:Film {titre: \'Inception\', annee: 2010})\nCREATE (a)-[:A_REGARDE {date: date(\'2025-10-29\')}]->(f)\n\nMATCH (p:Personne {nom:\'Youssef\'})-[:A_REGARDE]->(f:Film) RETURN f.titre\nMATCH (f:Film) WHERE f.annee >= 2010 RETURN f.titre ORDER BY f.annee DESC\nMATCH (:Personne {nom:\'Youssef\'})-[:A_REGARDE]->(f) RETURN count(f) AS nb_films\n\nMATCH (p:Personne {nom:\'Ghita\'}) SET p.ville = \'Rabat\'\nMATCH (a)-[r:EST_AMI_AVEC]->(b) WHERE a.nom=\'Youssef\' AND b.nom=\'Ghita\' DELETE r\nMATCH (n) DETACH DELETE n          // vider tout le graphe', 'text', ['Cypher : créer, lire, filtrer, modifier, supprimer', 'Cypher', 'Cypher']),
    code('// amis de mes amis\nMATCH (a:Personne {nom:\'Youssef\'})-[:EST_AMI_AVEC]->(:Personne)-[:EST_AMI_AVEC]->(autres)\nRETURN DISTINCT autres.nom\n// collaborateurs directs ET indirects\nMATCH (:Personne {nom:"Youssef"})-[:TRAVAILLE_AVEC*1..2]->(c) RETURN DISTINCT c.nom\n// plus court chemin\nMATCH p = shortestPath((a:Personne {nom:\'Youssef\'})-[:EST_AMI_AVEC*]-(b:Personne {nom:\'Maryam\'})) RETURN p', 'text', ['Parcours (TP2, ex. 4)', 'Parcours', 'Traversals']),
    steps(['Modéliser un graphe', 'Modéliser', 'Modelling'], [
      { t: ['1', '1', '1'], b: ['Entités principales → **nœuds**.', 'Entités → nœuds.', 'Entities → nodes.'] },
      { t: ['2', '2', '2'], b: ['Liens logiques → **relations** (verbes en majuscules : A_JOUE_DANS).', 'Liens → relations.', 'Links → relationships.'] },
      { t: ['3', '3', '3'], b: ['**Propriétés** pertinentes des nœuds et relations.', 'Propriétés.', 'Properties.'] },
      { t: ['4–5', '4–5', '4–5'], b: ['Indexer les propriétés les plus utilisées ; **labels** pour distinguer les types.', 'Index, labels.', 'Indexes, labels.'] }
    ]),
    trap(['Neo4j stocke chaque relation **avec un sens**, mais on peut l\'interroger sans sens avec `--` ; pour une relation réciproque, pas besoin de créer deux arêtes.', '-- bla sens.', 'Query with -- to ignore direction.']),
    quiz('nq-20', 'nq-21', 'nq-22', 'nq-23', 'nq-24', 'nq-25', 'nq-26')
  ], [
    ['Nœuds + relations orientées + propriétés.', 'Graphe.', 'Graph.'],
    ['Cypher : CREATE, MATCH … RETURN, WHERE, SET, DELETE / DETACH DELETE.', 'Cypher.', 'Cypher.'],
    ['*2 exact, *..2 jusqu\'à 2 ; DISTINCT ; shortestPath.', 'Parcours.', 'Traversals.']
  ]);

// =====================================================================================
// 4. Colonnes : Cassandra et HBase — TP3
// =====================================================================================
setCtx('nosql', 'n-colonnes');
const q4: Question[] = [
  single('nq-30', 1, ['Dans Cassandra, l\'équivalent d\'une **base de données** est…', 'F Cassandra, équivalent dyal **base** :', 'In Cassandra a **database** is a…'],
    [['un keyspace', 'keyspace', 'keyspace'], ['une column family', 'column family', 'column family'], ['une row key', 'row key', 'row key']], 0,
    ['Trois niveaux : **keyspace** (base) → **column family / table** → **row** identifiée par une clé.', 'Keyspace → table → row.', 'Keyspace → table → row.'], [NO, NO], ['modele']),
  single('nq-31', 2, ['Pourquoi une base orientée colonnes est-elle efficace pour l\'analytique ?', '3lach colonnes mzyana l analytique ?', 'Why are column stores good for analytics?'],
    [['On lit seulement les colonnes utiles, stockées de façon contiguë et bien compressées', 'Kan9raw ghir colonnes li khassin', 'Only the needed columns are read'], ['Parce qu\'elles font des jointures rapides', 'Jointures', 'Fast joins'], ['Parce qu\'elles n\'ont pas de clé', 'Bla clé', 'No key']], 0,
    ['Stockage **par colonne** : lecture ciblée, agrégations et compression. Les **jointures** sont déconseillées : on modélise par requête (dénormalisation).', 'Lecture ciblée ; bla jointures.', 'Targeted reads; no joins.'],
    [['Les jointures sont justement déconseillées.', 'Jointures la.', 'Joins are discouraged.'], NO], ['principe']),
  order('nq-32', 2, ['Chemin d\'une **écriture** dans Cassandra/HBase :', 'Triq dyal **écriture** :', 'Write path:'],
    [['Écriture en mémoire (MemTable)', 'MemTable', 'MemTable'], ['Flush vers des fichiers immuables (SSTables)', 'SSTables', 'SSTables'], ['Lecture : fusion MemTable + SSTables pour la vue la plus récente', 'Fusion', 'Merge on read']],
    ['Écriture en **MemTable** puis **SSTables** immuables ; la lecture combine les deux.', 'MemTable → SSTables.', 'MemTable → SSTables.'], ['principe']),
  cmd('nq-33', 3, ['Créer le keyspace `smartcity` (SimpleStrategy, réplication 1) :', 'Créer keyspace smartcity :', 'Create keyspace smartcity:'],
    ["CREATE KEYSPACE smartcity WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1};", "CREATE KEYSPACE smartcity WITH replication = {'class': 'SimpleStrategy', 'replication_factor': 1}", "CREATE KEYSPACE smartcity WITH replication = {'class':'SimpleStrategy','replication_factor':1};", "create keyspace smartcity with replication = {'class': 'SimpleStrategy', 'replication_factor': 1};"],
    ['CQL ressemble à SQL mais le keyspace porte la **stratégie de réplication**.', 'Keyspace + réplication.', 'Keyspace + replication.'],
    { 'CREATE DATABASE smartcity;': ['Pas de DATABASE en CQL : KEYSPACE.', 'KEYSPACE machi DATABASE.', 'Use KEYSPACE.'] }, ['cql']),
  single('nq-34', 2, ['Table `capteurs` avec `PRIMARY KEY (id_capteur, date_mesure)` : `id_capteur` est…', '`id_capteur` howa…', '`id_capteur` is the…'],
    [['la clé de partition ; date_mesure est la clé de clustering (tri dans la partition)', 'partition ; date_mesure = clustering', 'partition key; date_mesure = clustering'], ['une colonne ordinaire', 'colonne 3adiya', 'a normal column'], ['l\'index secondaire', 'index', 'a secondary index']], 0,
    ['Clé **composite** : le 1ᵉʳ élément choisit le **nœud** (partition), les suivants **trient** les lignes. Requête efficace : `WHERE id_capteur = ...`. Filtrer sur une colonne hors clé est refusé (sauf `ALLOW FILTERING`).', 'Partition + clustering.', 'Partition + clustering.'],
    [NO, NO], ['cql']),
  multi('nq-35', 2, ['Modèle de données **HBase** :', 'Modèle **HBase** :', '**HBase** data model:'],
    [['Row key (identifiant unique, partitionne les données)', 'Row key', 'Row key'], ['Column family (déclarée à la création)', 'Column family', 'Column family'], ['Qualifier (colonne dans une famille, ajoutée librement)', 'Qualifier', 'Qualifier'], ['Timestamp (versions)', 'Timestamp', 'Timestamp'], ['Clé étrangère', 'Clé étrangère', 'Foreign key']], [0, 1, 2, 3],
    ['Row key, **familles** déclarées d\'avance, **qualifiers** ajoutés sans changer le schéma, **timestamp** pour le multiversioning. HBase : écosystème **Hadoop**, souvent sur **HDFS**, modèle Bigtable, **CP**.', 'Row key, family, qualifier, timestamp.', 'Row key, family, qualifier, timestamp.'],
    [['Pas de clé étrangère en NoSQL colonnes.', 'Bla FK.', 'No foreign keys.']], ['hbase']),
  cmd('nq-36', 2, ['HBase shell : créer la table `capteurs` avec les familles `info` et `mesures` :', 'Créer capteurs b info w mesures :', 'Create capteurs with families info and mesures:'],
    ["create 'capteurs', 'info', 'mesures'", 'create "capteurs", "info", "mesures"', "create 'capteurs','info','mesures'"],
    ['`create \'table\', \'famille1\', \'famille2\'` ; puis `put \'capteurs\', \'c1\', \'mesures:temperature\', \'22\'`.', 'create + familles.', 'create + families.'],
    { "create table capteurs": ['Syntaxe HBase : noms entre quotes, séparés par des virgules.', 'Quotes w virgules.', 'Quoted, comma-separated.'] }, ['hbase'])
];
const e4: Exercise[] = [
  ex('nx-4', 3, ['Capteurs IoT : Cassandra et HBase', 'Capteurs IoT', 'IoT sensors'],
    ['TP3, ex. 3 à 5 : modéliser des mesures (température, humidité, date) par capteur, puis les écrire en CQL et en HBase shell.', 'Modéliser w ktb CQL w HBase.', 'Model, then write CQL and HBase.'],
    [['Row key = identifiant du capteur ; regrouper les mesures dans une famille.', 'Row key = capteur.', 'Row key = sensor.']],
    [{ t: ['Conception', 'Conception', 'Design'], b: ['Entité : **mesure de capteur**. Clé : `id_capteur` (+ date). Familles : `info` (id, emplacement) et `mesures` (temperature, humidite). Adapté aux colonnes : écritures massives, séries temporelles, lecture par capteur.', 'Clé capteur, 2 familles.', 'Sensor key, 2 families.'] },
     { t: ['Cassandra (CQL)', 'Cassandra', 'Cassandra'], b: ['Accès : `docker exec -it <conteneur> cqlsh`.', 'cqlsh.', 'cqlsh.'], code: "CREATE KEYSPACE smartcity WITH replication = {'class':'SimpleStrategy','replication_factor':1};\nUSE smartcity;\nCREATE TABLE capteurs (id_capteur text, date_mesure timestamp, temperature float, humidite float,\n  PRIMARY KEY (id_capteur, date_mesure));\nINSERT INTO capteurs (id_capteur, date_mesure, temperature, humidite) VALUES ('C1', '2026-01-10 10:00', 21.5, 40);\nSELECT * FROM capteurs WHERE id_capteur = 'C1';" },
     { t: ['HBase shell', 'HBase', 'HBase'], b: ['Accès : `hbase shell`.', 'hbase shell.', 'hbase shell.'], code: "create 'capteurs', 'info', 'mesures'\nput 'capteurs', 'C1', 'info:id_capteur', 'C1'\nput 'capteurs', 'C1', 'mesures:temperature', '21.5'\nput 'capteurs', 'C1', 'mesures:humidite', '40'\nget 'capteurs', 'C1'\nget 'capteurs', 'C1', 'mesures:temperature'\nscan 'capteurs'" }],
    ['Clé = capteur ; CQL avec clé composite ; HBase avec familles info/mesures et get par row key.', 'Clé capteur.', 'Sensor key.'],
    [['Faire `SELECT * FROM capteurs WHERE temperature > 30` sans clé : refusé par Cassandra.', 'WHERE bla clé = refus.', 'Non-key WHERE is refused.']])
];
const c4 = chap('n-colonnes', 4, ['Bases orientées colonnes : Cassandra et HBase', 'Colonnes : Cassandra w HBase', 'Column stores: Cassandra and HBase'],
  ['Stockage par colonnes, keyspace / column family / row, MemTable et SSTables, Cassandra (CQL, clé de partition et de clustering, AP) et HBase (Hadoop/HDFS, row key, familles, qualifiers, timestamp, CP) — TP3 capteurs IoT.', 'Colonnes, CQL, HBase shell, IoT.', 'Columns, CQL, HBase shell, IoT.'], 30, [
    key(['Stockage **par colonnes**, regroupées en **familles**. Cassandra : keyspace → table, **CQL**, AP, haute disponibilité. HBase : Hadoop/HDFS, row key + familles déclarées + qualifiers + timestamp, CP. Toujours interroger **par clé**.', 'Colonnes, Cassandra AP, HBase CP.', 'Columns, Cassandra AP, HBase CP.']),
    table([['Critère', 'Critère', 'Criterion'], 'Cassandra', 'HBase'], [
      [['Origine', 'Asl', 'Origin'], ['Facebook (Dynamo + Bigtable), open source 2008', 'Facebook', 'Facebook'], ['Apache Hadoop, inspiré de Bigtable', 'Hadoop', 'Hadoop']],
      [['Architecture', 'Architecture', 'Architecture'], ['pair-à-pair, pas de point de défaillance unique', 'peer-to-peer', 'peer-to-peer'], ['maître (HMaster) + RegionServers, sur HDFS', 'HMaster + RegionServers', 'HMaster + RegionServers']],
      [['CAP', 'CAP', 'CAP'], ['AP (cohérence réglable)', 'AP', 'AP'], ['CP (cohérence forte)', 'CP', 'CP']],
      [['Langage', 'Langage', 'Language'], ['CQL (proche de SQL)', 'CQL', 'CQL'], ['HBase shell, API Java/Python', 'shell, API', 'shell, API']],
      [['Accès', 'Accès', 'Access'], ['`cqlsh`', '`cqlsh`', '`cqlsh`'], ['`hbase shell`', '`hbase shell`', '`hbase shell`']]
    ]),
    code("# TP3 : lancer via Docker Desktop puis\ndocker exec -it cassandra cqlsh\ndocker exec -it hbase hbase shell\n\n# HBase shell\nlist                       # tables\ndescribe 'capteurs'\nscan 'capteurs'\ndelete 'capteurs', 'C1', 'mesures:humidite'\ndisable 'capteurs'; drop 'capteurs'", 'bash'),
    trap(['En CQL, pas de jointures ni de `WHERE` libre : on conçoit **une table par requête** et on filtre sur la **clé de partition**.', 'Table l kol requête.', 'One table per query.']),
    quiz('nq-30', 'nq-31', 'nq-32', 'nq-33', 'nq-34', 'nq-35', 'nq-36')
  ], [
    ['Keyspace → table / column family → row (clé).', 'Keyspace.', 'Keyspace.'],
    ['Écriture : MemTable → SSTables immuables.', 'MemTable.', 'MemTable.'],
    ['Cassandra AP + CQL ; HBase CP + Hadoop.', 'Cassandra / HBase.', 'Cassandra / HBase.'],
    ['Clé composite : partition + clustering ; requêtes par clé.', 'Clé composite.', 'Composite key.']
  ]);

// =====================================================================================
// 5. Redis (clé-valeur) — TP4
// =====================================================================================
setCtx('nosql', 'n-redis');
const q5: Question[] = [
  single('nq-40', 1, ['Redis est rapide surtout parce que…', 'Redis sri3 7it…', 'Redis is fast mainly because…'],
    [['les données sont en mémoire (RAM)', 'data f RAM', 'data lives in RAM'], ['il utilise SQL', 'SQL', 'it uses SQL'], ['il compresse tout sur disque', 'compression', 'disk compression']], 0,
    ['Redis (**RE**mote **DI**ctionary **S**erver, Salvatore Sanfilippo, 2009) est **en mémoire** ; la **persistance** (snapshots RDB, journal AOF) sert à ne pas tout perdre au redémarrage.', 'En mémoire ; persistance RDB/AOF.', 'In memory; RDB/AOF persistence.'],
    [NO, NO], ['redis']),
  multi('nq-41', 2, ['Cas d\'usage typiques de Redis :', 'Isti3malat Redis :', 'Typical Redis uses:'],
    [['Cache', 'Cache', 'Cache'], ['Sessions utilisateurs', 'Sessions', 'Sessions'], ['Compteurs et classements', 'Compteurs w classements', 'Counters and leaderboards'], ['Pub/Sub (messages)', 'Pub/Sub', 'Pub/Sub'], ['Jointures complexes entre tables', 'Jointures', 'Complex joins']], [0, 1, 2, 3],
    ['Cache, sessions, compteurs, classements, broker pub/sub. Il ne remplace pas une base relationnelle : pas de requêtes riches ni de relations.', 'Cache, sessions, compteurs, pub/sub.', 'Cache, sessions, counters, pub/sub.'],
    [['Redis n\'a pas de jointures.', 'Bla jointures.', 'No joins.']], ['redis']),
  single('nq-42', 2, ['Structure Redis la plus adaptée pour une **session** (id_utilisateur, date, rôle) :', 'Structure l **session** :', 'Best structure for a **session**:'],
    [['Hash', 'Hash', 'Hash'], ['String', 'String', 'String'], ['Sorted Set', 'Sorted Set', 'Sorted Set']], 0,
    ['Un **Hash** regroupe plusieurs champs sous une clé (`session:abc`) : on lit/modifie un champ seul (`HGET`, `HSET`) au lieu de réécrire toute une chaîne.', 'Hash : champs.', 'Hash: fields.'],
    [['Une String obligerait à tout sérialiser.', 'String = kolchi.', 'String = everything serialised.'], ['Sorted Set = classement.', 'Classement.', 'Leaderboard.']], ['structures']),
  cmd('nq-43', 1, ['Vérifier que le serveur Redis répond :', 'Tchouf Redis khddam :', 'Check that Redis answers:'],
    ['PING', 'ping'],
    ['`PING` → `PONG`. Accès au shell : `redis-cli` (ex. `docker exec -it redis redis-cli`).', 'PING → PONG.', 'PING → PONG.'],
    { 'STATUS': ['N\'existe pas.', 'Ma kaynach.', 'Does not exist.'] }, ['commandes']),
  cmd('nq-44', 2, ['Incrémenter le compteur `visites_site` de 1 :', 'Zid 1 l `visites_site` :', 'Increment `visites_site`:'],
    ['INCR visites_site', 'incr visites_site'],
    ['`INCR` est **atomique** : idéal sous forte charge (pas de conflit lecture-modification-écriture comme en SQL).', 'INCR atomique.', 'INCR is atomic.'],
    { 'SET visites_site visites_site+1': ['Redis ne calcule pas d\'expression : INCR.', 'INCR.', 'Use INCR.'] }, ['commandes']),
  single('nq-45', 2, ['Afficher le classement du **meilleur au moins bon** (Sorted Set `classement`) :', 'Classement mn a7san :', 'Leaderboard best first:'],
    [['ZREVRANGE classement 0 -1 WITHSCORES', 'ZREVRANGE', 'ZREVRANGE'], ['ZRANGE classement 0 -1', 'ZRANGE', 'ZRANGE'], ['HGETALL classement', 'HGETALL', 'HGETALL']], 0,
    ['`ZADD classement 15 Anas` ajoute ; `ZRANGE` trie **croissant**, `ZREVRANGE` **décroissant**.', 'ZREVRANGE décroissant.', 'ZREVRANGE is descending.'],
    [['ZRANGE donne du plus petit au plus grand.', 'ZRANGE croissant.', 'ZRANGE ascending.'], ['HGETALL = Hash.', 'Hash.', 'Hash.']], ['structures']),
  single('nq-46', 1, ['`GET` sur une clé qui n\'existe pas renvoie…', 'GET 3la clé ma kaynach :', 'GET on a missing key returns…'],
    [['(nil)', '(nil)', '(nil)'], ['une erreur', 'erreur', 'an error'], ['0', '0', '0']], 0,
    ['`(nil)`. `EXISTS cle` renvoie 0 ou 1. Redis n\'impose **aucun schéma** ; un `SET` sur une clé existante **écrase** la valeur.', '(nil).', '(nil).'],
    [NO, NO], ['commandes'])
];
const e5: Exercise[] = [
  ex('nx-5', 2, ['Sessions, compteur et classement', 'Sessions, compteur, classement', 'Sessions, counter, leaderboard'],
    ['TP4 : a) String nom_etudiant (créer, lire, modifier, supprimer, vérifier) ; b) session en Hash (lire et modifier le rôle, supprimer) ; c) compteur visites_site ; d) classement en Sorted Set.', 'String, Hash, compteur, Sorted Set.', 'String, Hash, counter, Sorted Set.'],
    [['SET/GET/DEL/EXISTS, HSET/HGET, INCR, ZADD/ZREVRANGE.', 'Commandes.', 'Commands.']],
    [{ t: ['a) String', 'a) String', 'a) String'], b: ['Cycle de vie d\'une clé.', 'Clé.', 'Key lifecycle.'], code: 'SET nom_etudiant "Fayssal"\nGET nom_etudiant\nSET nom_etudiant "Fayssal A."\nDEL nom_etudiant\nEXISTS nom_etudiant      # 0' },
     { t: ['b) Hash', 'b) Hash', 'b) Hash'], b: ['Une session = une clé + plusieurs champs ; `EXPIRE` pour la durée de vie.', 'Hash + EXPIRE.', 'Hash + EXPIRE.'], code: 'HSET session:abc123 id_utilisateur 42 date_connexion "2026-01-10" role etudiant\nHGET session:abc123 role\nHSET session:abc123 role admin\nEXPIRE session:abc123 3600\nDEL session:abc123' },
     { t: ['c) Compteur', 'c) Compteur', 'c) Counter'], b: ['Atomique.', 'Atomique.', 'Atomic.'], code: 'SET visites_site 0\nINCR visites_site\nINCRBY visites_site 5\nGET visites_site' },
     { t: ['d) Classement', 'd) Classement', 'd) Leaderboard'], b: ['Trié automatiquement par score.', 'Trié b score.', 'Sorted by score.'], code: 'ZADD classement 15 Anas 18 Ghita 12 Youssef\nZREVRANGE classement 0 -1 WITHSCORES' }],
    ['String, Hash, INCR, Sorted Set : chaque structure a son usage.', 'Kol structure l isti3mal.', 'One structure per use.'],
    [['Oublier que Redis est en mémoire : sans persistance, une panne fait perdre les sessions.', 'Panne = sessions mchaw.', 'Crash loses sessions.']])
];
const c5 = chap('n-redis', 5, ['Base clé-valeur : Redis', 'Clé-valeur : Redis', 'Key-value store: Redis'],
  ['Principe clé → valeur (table de hachage), Redis en mémoire, persistance, structures (String, Hash, List, Set, Sorted Set), commandes fondamentales, sessions, compteurs, classements — TP4 et mini-projet.', 'Redis, structures, commandes, sessions, compteurs.', 'Redis, structures, commands, sessions, counters.'], 25, [
    key(['Clé-valeur = le modèle **le plus simple** : clé unique → valeur, comme une **table de hachage** → accès très rapide. Redis : **en mémoire**, structures riches, cache, sessions, compteurs, pub/sub.', 'Clé → valeur ; Redis en mémoire.', 'Key → value; Redis in memory.']),
    table([['Structure', 'Structure', 'Structure'], ['Commandes', 'Commandes', 'Commands'], ['Usage', 'Isti3mal', 'Use']], [
      ['String', '`SET`, `GET`, `DEL`, `INCR`, `EXPIRE`', ['valeur simple, compteur, cache', 'valeur, compteur', 'value, counter']],
      ['Hash', '`HSET`, `HGET`, `HGETALL`, `HDEL`', ['objet à champs (session, profil)', 'session', 'session, profile']],
      ['List', '`LPUSH`, `RPUSH`, `LPOP`, `LRANGE`', ['file d\'attente, historique', 'queue', 'queue, history']],
      ['Set', '`SADD`, `SMEMBERS`, `SISMEMBER`', ['ensemble sans doublon (tags)', 'tags', 'unique tags']],
      ['Sorted Set', '`ZADD`, `ZRANGE`, `ZREVRANGE`', ['classement par score', 'classement', 'leaderboard']]
    ]),
    tip(['Redis vs cache classique (Memcached) : Redis offre des **structures**, la **persistance** et la réplication, pas seulement des chaînes en mémoire.', 'Redis > cache simple.', 'Redis > plain cache.']),
    h(['Mini-projet (binôme, présentation et rapport en anglais)', 'Mini-projet', 'Mini-project']),
    p(['Mettre en place une base NoSQL pour un cas au choix (e-commerce, e-learning, gestion des utilisateurs…) : suivre la démarche des TP, **justifier NoSQL vs SQL**, **justifier la famille** choisie, faire une **démonstration** avec des cas de test précis. Évaluation : examen individuel (QCM + TP + résumé de séance) + mini-projet.', 'Justifier NoSQL w famille, démo.', 'Justify NoSQL and family, demo.']),
    quiz('nq-40', 'nq-41', 'nq-42', 'nq-43', 'nq-44', 'nq-45', 'nq-46')
  ], [
    ['Clé unique → valeur ; Redis en mémoire, persistance RDB/AOF.', 'Redis.', 'Redis.'],
    ['String, Hash, List, Set, Sorted Set.', 'Structures.', 'Structures.'],
    ['Sessions en Hash, compteurs avec INCR, classements avec ZADD/ZREVRANGE.', 'Usages.', 'Uses.']
  ]);

// =====================================================================================
export const module: Module = {
  id: 'nosql',
  title: L(['NoSQL', 'NoSQL', 'NoSQL']),
  subtitle: L(['SQL vs NoSQL, CAP · MongoDB, Neo4j, Cassandra et HBase, Redis (TP1 → TP4)', 'SQL vs NoSQL, CAP · MongoDB, Neo4j, Cassandra/HBase, Redis', 'SQL vs NoSQL, CAP · MongoDB, Neo4j, Cassandra/HBase, Redis']),
  color: '#2f7d4f',
  icon: 'database',
  theme: 'terminal',
  chapters: ['n-intro', 'n-mongodb', 'n-neo4j', 'n-colonnes', 'n-redis'],
  upcoming: [],
  annales: [],
  weights: { 'n-intro': 5, 'n-mongodb': 5, 'n-neo4j': 4, 'n-colonnes': 4, 'n-redis': 4 }
};
export const chapters = [c1, c2, c3, c4, c5];
export const questions = [...q1, ...q2, ...q3, ...q4, ...q5];
export const exercises = [...e1, ...e2, ...e3, ...e4, ...e5];
export const flashcards = [];
setCtx('nosql', 'n-mongodb');
const r1 = [ref('r-nq-1', 'db.coll.find(filtre, projection).sort({champ: -1}).limit(n)', ['Lire des documents MongoDB', 'Lire', 'Read documents']), ref('r-nq-2', 'db.coll.updateMany(filtre, { $set | $inc | $push | $pull : {...} })', ['Modifier des documents', 'Modifier', 'Update documents'])];
setCtx('nosql', 'n-neo4j');
const r2 = [ref('r-nq-3', 'MATCH (a:Label {prop: v})-[:REL]->(b) RETURN b', ['Motif Cypher', 'Cypher', 'Cypher pattern'])];
setCtx('nosql', 'n-colonnes');
const r3 = [ref('r-nq-4', "create 'table', 'fam1' · put 'table', 'row', 'fam:col', 'v' · get · scan", ['HBase shell', 'HBase shell', 'HBase shell'])];
setCtx('nosql', 'n-redis');
const r4 = [ref('r-nq-5', 'SET/GET/DEL/INCR · HSET/HGET · ZADD/ZREVRANGE', ['Commandes Redis', 'Redis', 'Redis commands'])];
export const reference: RefEntry[] = [...r1, ...r2, ...r3, ...r4];
export const missions = [];
