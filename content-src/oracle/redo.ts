import { setCtx, L, h, p, def, tip, trap, exam, key, plain, table, code, steps, anim, quiz, single, multi, cmd, num, order, ex, ref } from '../lib';
import type { Chapter, Question, Exercise } from '../../src/lib/schema';

/**
 * Oracle DBA1 — Chapitre 4 « Fichiers de paramètres » (cours/oracle/05, course read before TP3) and
 * Chapitre 5 « Fichiers de journalisation » (cours/oracle/06). The TP4 announced on the last slide has no
 * statement on the Drive: the exercises of o-redo practise every command of the slides instead.
 */

// =============================== Chap 4 — cours ===============================
setCtx('oracle', 'o-params');
const qp: Question[] = [
  order('or-100', 1, ["Au STARTUP, dans quel ordre Oracle cherche-t-il le fichier de paramètres ?", "F STARTUP, b ach mn tertib Oracle kay9elleb 3la fichier de paramètres ?", 'At STARTUP, in which order does Oracle look for the parameter file?'],
    [['spfile<SID>.ora', 'spfile<SID>.ora', 'spfile<SID>.ora'], ['spfile.ora', 'spfile.ora', 'spfile.ora'], ['init<SID>.ora', 'init<SID>.ora', 'init<SID>.ora']],
    ["Le SPFILE est prioritaire ; le PFILE `init<SID>.ora` n'est utilisé que si aucun SPFILE n'est trouvé.", "SPFILE howa lowel ; PFILE ghir ila ma l9ach SPFILE.", 'The SPFILE comes first; the PFILE is used only when no SPFILE is found.'], ['spfile']),
  single('or-101', 1, ["Quel paramètre le fichier de paramètres doit-il contenir **au minimum** ?", "Chno howa paramètre li **darori** ykoun f fichier ?", 'Which parameter must the parameter file contain **at least**?'],
    [['DB_NAME', 'DB_NAME', 'DB_NAME'], ['SGA_TARGET', 'SGA_TARGET', 'SGA_TARGET'], ['OPEN_CURSORS', 'OPEN_CURSORS', 'OPEN_CURSORS']], 0,
    ["Seul **DB_NAME** est obligatoire : tous les autres paramètres ont une valeur par défaut.", "Ghir **DB_NAME** darori ; lakhrin 3andhom valeur par défaut.", 'Only **DB_NAME** is mandatory; the others have defaults.'],
    [["Il a une valeur par défaut.", "3ando valeur par défaut.", 'It has a default.'], ["Il a une valeur par défaut.", "3ando valeur par défaut.", 'It has a default.']], ['parametres']),
  single('or-102', 2, ["`ISSES_MODIFIABLE = 'TRUE'` signifie que le paramètre…", "`ISSES_MODIFIABLE = 'TRUE'` kat3ni…", "`ISSES_MODIFIABLE = 'TRUE'` means the parameter…"],
    [["peut être changé pour la session courante avec ALTER SESSION", "yt9der ytbeddel l session dyalek b ALTER SESSION", 'can be changed for the current session with ALTER SESSION'], ["ne peut être changé qu'après un redémarrage", "ghir mor restart", 'needs a restart'], ["est un paramètre de base", "paramètre de base", 'is a basic parameter']], 0,
    ["Le changement est immédiat, ne touche que **ta** session et disparaît quand elle se termine.", "Tbdil daba, ghir f session **dyalek**, w kaymchi mlli tsedd session.", 'The change is immediate, affects only **your** session and ends with it.'],
    [["Ça, c'est `ISSYS_MODIFIABLE = 'FALSE'`.", "Hadak `ISSYS_MODIFIABLE = 'FALSE'`.", "That is `ISSYS_MODIFIABLE = 'FALSE'`."], ["Ça, c'est `ISBASIC`.", "Hadak `ISBASIC`.", 'That is `ISBASIC`.']], ['v$parameter']),
  multi('or-103', 2, ["Quels paramètres sont **statiques** ?", "Chmen paramètres **statiques** ?", 'Which parameters are **static**?'],
    [['db_block_size', 'db_block_size', 'db_block_size'], ['processes', 'processes', 'processes'], ['open_cursors', 'open_cursors', 'open_cursors'], ['control_files', 'control_files', 'control_files']], [0, 1, 3],
    ["Statiques du cours : `db_name`, `db_block_size`, `control_files`, `processes`, `compatible`. Ils décrivent la structure de l'instance, lue **une seule fois** au NOMOUNT.", "Statiques : `db_name`, `db_block_size`, `control_files`, `processes`, `compatible`. Kayt9raw **merra wa7da** f NOMOUNT.", 'Static ones: `db_name`, `db_block_size`, `control_files`, `processes`, `compatible`. They are read **once**, at NOMOUNT.'],
    [["`open_cursors` est dynamique (IMMEDIATE).", "`open_cursors` dynamique.", '`open_cursors` is dynamic (IMMEDIATE).']], ['statique'])
];

const cParams: Chapter = {
  id: 'o-params', module: 'oracle', order: 3.8,
  title: L(['Chap 4 — Paramètres et fichiers de paramètres', 'Fasl 4 — Paramètres w fichiers de paramètres', 'Ch. 4 — Parameters and parameter files']),
  summary: L(["Le cours à lire avant le TP3 : SPFILE et PFILE, ordre de priorité, paramètres basiques et avancés, statique ou dynamique, niveaux session / système / PDB, clause SCOPE.", "L-cours li khassek t9rah 9bel TP3 : SPFILE w PFILE, tertib, paramètres basiques w avancés, statique wla dynamique, session / système / PDB, SCOPE.", 'The lesson to read before Lab 3: SPFILE and PFILE, lookup order, basic and advanced parameters, static or dynamic, session / system / PDB level, SCOPE clause.']),
  estimatedMinutes: 25,
  sections: [
    key(["Au démarrage (**NOMOUNT**), l'instance lit un **fichier de paramètres** : taille mémoire, nombre de processus, emplacement des fichiers. Deux formats : **SPFILE** (binaire, modifié par `ALTER SYSTEM`) et **PFILE** (texte, modifié à la main).", "F démarrage (**NOMOUNT**), instance kat9ra **fichier de paramètres** : ch7al mémoire, ch7al processus, fin les fichiers. Jouj formats : **SPFILE** (binaire, b `ALTER SYSTEM`) w **PFILE** (texte, b yeddik).", 'At startup (**NOMOUNT**) the instance reads a **parameter file**: memory size, number of processes, file locations. Two formats: **SPFILE** (binary, changed with `ALTER SYSTEM`) and **PFILE** (text, edited by hand).']),
    h(['1. SPFILE et PFILE', '1. SPFILE w PFILE', '1. SPFILE and PFILE']),
    table([['Critère', 'Critère', 'Criterion'], 'SPFILE', 'PFILE'], [
      [['Format', 'Format', 'Format'], ['**binaire**', '**binaire**', '**binary**'], ['**texte**', '**texte**', '**text**']],
      [['Accès par la base', 'Chno kaddir fih base', 'Database access'], ['lecture et écriture', 'kat9ra w katkteb', 'read and write'], ['lecture seule', 'kat9ra ghir', 'read only']],
      [['Comment le modifier', 'Kifach tbeddlo', 'How to change it'], ['`ALTER SYSTEM`, jamais à la main', '`ALTER SYSTEM`, 3emmrek b yeddik', '`ALTER SYSTEM`, never by hand'], ['éditeur de texte, puis redémarrage', 'éditeur de texte, w restart', 'text editor, then restart']],
      [['Création', 'Chkoun kaysawbo', 'Creation'], ['par DBCA avec la base', 'DBCA m3a base', 'by DBCA with the database'], ['`CREATE PFILE FROM SPFILE;`', '`CREATE PFILE FROM SPFILE;`', '`CREATE PFILE FROM SPFILE;`']],
      [['Nom par défaut', 'Smiya', 'Default name'], '`spfile<SID>.ora`', '`init<SID>.ora`']
    ]),
    code(`spfile<SID>.ora   →   spfile.ora   →   init<SID>.ora
   (1er choix)         (2e choix)       (PFILE, dernier recours)`, 'text', ["Ordre de recherche au démarrage", "Tertib dyal ta9lib f démarrage", 'Lookup order at startup']),
    code(`db_name=sample
control_files=/disk1/oradata/sample_cf.dbf
db_block_size=8192
open_cursors=52
undo_management=auto
shared_pool_size=280M
pga_aggregate_target=29M`, 'ini', ["Exemple de PFILE (diapo 6)", "Mital dyal PFILE (diapo 6)", 'Sample PFILE (slide 6)']),
    plain(["Le PFILE est une **feuille de réglages** écrite au stylo : tu la corriges, puis tu relances la machine. Le SPFILE est le **menu Réglages** de la machine : tu changes depuis l'intérieur, et elle s'en souvient.", "PFILE b7al **wer9a** dyal réglages : tsell7ha b stylo w t3awed tch3el l-machine. SPFILE b7al **menu Réglages** : katbeddel mn dakhel w hiya kat3qel.", 'The PFILE is a handwritten **settings sheet**: fix it, then restart the machine. The SPFILE is the **Settings menu**: change it from inside and it remembers.']),
    h(['2. À quoi servent les paramètres', '2. 3lach les paramètres', '2. What parameters are for']),
    table([['Type', 'Type', 'Type'], ['Combien', 'Ch7al', 'How many'], ['Rôle', 'Dor', 'Role']], [
      [['**Basiques**', '**Basiques**', '**Basic**'], ['une trentaine', '~30', 'about 30'], ['suffisent pour des performances raisonnables', 'kafyin bach base tkhdem mezyan', 'enough for reasonable performance']],
      [['**Avancés**', '**Avancés**', '**Advanced**'], ['environ 300', '~300', 'about 300'], ['facultatifs, rarement nécessaires : réglage fin', 'facultatifs, 9lil fach t7taj lihom', 'optional, rarely needed: fine tuning']]
    ]),
    p(["Ils fixent des **limites** (processus, mémoire), des **emplacements** (fichiers de contrôle) et les **performances**. Seul `DB_NAME` est obligatoire.", "Kay7eddo **limites** (processus, mémoire), **blayes** (fichiers de contrôle) w **performances**. Ghir `DB_NAME` li darori.", 'They set **limits** (processes, memory), **locations** (control files) and **performance**. Only `DB_NAME` is mandatory.']),
    h(['3. Statique ou dynamique', '3. Statique wla dynamique', '3. Static or dynamic']),
    table([['Critère', 'Critère', 'Criterion'], ['Statique', 'Statique', 'Static'], ['Dynamique', 'Dynamique', 'Dynamic']], [
      [['Prise en compte', 'Imta kaykhdem', 'Takes effect'], ['au prochain redémarrage', 'mor restart', 'at the next restart'], ['base ouverte, sans redémarrer', 'w base ma7loula', 'while the database is open']],
      ['`ISSYS_MODIFIABLE`', '`FALSE`', ['`IMMEDIATE` ou `DEFERRED`', '`IMMEDIATE` wla `DEFERRED`', '`IMMEDIATE` or `DEFERRED`']],
      [['SCOPE autorisé', 'SCOPE li mesmou7', 'Allowed SCOPE'], ['`SPFILE` uniquement', '`SPFILE` ghir', '`SPFILE` only'], '`MEMORY`, `SPFILE`, `BOTH`'],
      [['Exemples', 'Amtila', 'Examples'], '`db_name`, `db_block_size`, `control_files`, `processes`, `compatible`', '`open_cursors`, `undo_retention`, `memory_target`, `sort_area_size`']
    ]),
    def(["**IMMEDIATE** : toutes les sessions en cours sont touchées tout de suite. **DEFERRED** : seulement les sessions ouvertes **après** la commande (ex. `sort_area_size`).", "**IMMEDIATE** : ga3 sessions li ma7loulin daba. **DEFERRED** : ghir sessions li ghadi yt7ello **mn b3d** (b7al `sort_area_size`).", '**IMMEDIATE**: every running session is affected at once. **DEFERRED**: only sessions opened **after** the command (e.g. `sort_area_size`).']),
    h(['4. Où changer : session, système, PDB', '4. Fin tbeddel : session, système, PDB', '4. Where to change: session, system, PDB']),
    table([['Colonne de `v$parameter`', 'Colonne dyal `v$parameter`', '`v$parameter` column'], ['Question à laquelle elle répond', 'So2al li katjaweb 3lih', 'Question it answers']], [
      ['`ISSES_MODIFIABLE`', ["Puis-je le changer pour **ma session** (`ALTER SESSION`) ?", "N9der nbeddlo f **session dyali** (`ALTER SESSION`) ?", 'Can I change it for **my session** (`ALTER SESSION`)?']],
      ['`ISSYS_MODIFIABLE`', ["**Quand** le changement système s'applique-t-il (`ALTER SYSTEM`) ?", "**Imta** kaykhdem tbdil système (`ALTER SYSTEM`) ?", '**When** does a system change apply (`ALTER SYSTEM`)?']],
      ['`ISPDB_MODIFIABLE`', ["Puis-je le changer dans **une PDB** seulement ?", "N9der nbeddlo f **PDB** wa7da ?", 'Can I change it inside **one PDB**?']]
    ]),
    code(`SHOW PARAMETER                      -- tous les paramètres
SHOW PARAMETER open_cursors         -- un seul (type et valeur actuelle)
SELECT name, value, isses_modifiable, issys_modifiable, ispdb_modifiable
FROM v$parameter WHERE name = 'open_cursors';

ALTER SESSION SET nls_date_format = 'DD/MM/YYYY';       -- ma session
ALTER SYSTEM  SET open_cursors = 400 SCOPE = BOTH;      -- tout le monde, maintenant et après
ALTER SYSTEM  SET processes = 300 SCOPE = SPFILE;       -- statique : après redémarrage`, 'text', ["Afficher et modifier", "Werri w beddel", 'Show and change']),
    trap(["Deux points des diapos à corriger : la commande s'écrit `ALTER SYSTEM SET …` (la diapo 12 a oublié **SYSTEM**), et `SCOPE=SPFILE` n'est **pas** immédiat : le fichier est écrit tout de suite, mais la valeur ne s'applique qu'au redémarrage.", "Jouj 7wayej khasshom tes7i7 f diapos : l-commande hiya `ALTER SYSTEM SET …` (diapo 12 nsat **SYSTEM**), w `SCOPE=SPFILE` **machi** immédiat : l-fichier kaytkteb daba, walakin l-valeur kheddama ghir mor restart.", 'Two slide points to correct: the command is `ALTER SYSTEM SET …` (slide 12 dropped **SYSTEM**), and `SCOPE=SPFILE` is **not** immediate: the file is written now but the value applies only after a restart.']),
    exam(["Méthode en 2 étapes : 1) lis `ISSYS_MODIFIABLE` ; 2) FALSE → `SCOPE=SPFILE` + redémarrage, sinon `SCOPE=BOTH`. La pratique complète est dans le **TP3**, juste après.", "Tari9a f 2 marahil : 1) 9ra `ISSYS_MODIFIABLE` ; 2) FALSE → `SCOPE=SPFILE` + restart, sinon `SCOPE=BOTH`. T-tatbi9 kaml f **TP3**, mora had l-fasl.", 'Two steps: 1) read `ISSYS_MODIFIABLE`; 2) FALSE → `SCOPE=SPFILE` + restart, otherwise `SCOPE=BOTH`. Full practice is in **Lab 3**, next.']),
    quiz('or-100', 'or-101', 'or-102', 'or-103')
  ],
  keyPoints: [
    L(['SPFILE = binaire, ALTER SYSTEM ; PFILE = texte, à la main.', 'SPFILE binaire ; PFILE texte.', 'SPFILE = binary, ALTER SYSTEM; PFILE = text, by hand.']),
    L(['Ordre : spfile<SID>.ora → spfile.ora → init<SID>.ora.', 'Tertib : spfile<SID>.ora → spfile.ora → init<SID>.ora.', 'Order: spfile<SID>.ora → spfile.ora → init<SID>.ora.']),
    L(['Statique (FALSE) : SCOPE=SPFILE puis redémarrage. Dynamique : IMMEDIATE ou DEFERRED.', 'Statique : SPFILE + restart. Dynamique : IMMEDIATE wla DEFERRED.', 'Static (FALSE): SCOPE=SPFILE then restart. Dynamic: IMMEDIATE or DEFERRED.'])
  ]
};

// =============================== Chap 5 — redo logs ===============================
setCtx('oracle', 'o-redo');
const qr: Question[] = [
  single('or-110', 1, ["Que contiennent les fichiers de journalisation en ligne ?", "Chno kayn f fichiers de journalisation en ligne ?", 'What do the online redo log files contain?'],
    [["toutes les modifications apportées à la base", "ga3 tbdilat li tdaro f base", 'every change made to the database'], ["une copie complète des tables", "copie kamla dyal tables", 'a full copy of the tables'], ["les requêtes SELECT", "requêtes SELECT", 'the SELECT queries']], 0,
    ["INSERT, UPDATE, DELETE, DDL… : tout ce qui **modifie**. Après un arrêt brutal, Oracle rejoue ces modifications.", "INSERT, UPDATE, DELETE, DDL… : ay 7aja **katbeddel**. Mor arrêt brutal, Oracle kay3awed ydirhom.", 'INSERT, UPDATE, DELETE, DDL…: anything that **changes** data. After a crash Oracle replays them.'],
    [["C'est une sauvegarde, pas un journal.", "Hadi sauvegarde, machi journal.", 'That is a backup, not a log.'], ["Un SELECT ne modifie rien.", "SELECT ma kaybeddel walou.", 'A SELECT changes nothing.']], ['redo']),
  single('or-111', 1, ["Quel processus écrit le Redo Log Buffer dans les fichiers de journalisation ?", "Chmen processus kaykteb Redo Log Buffer f fichiers ?", 'Which process writes the Redo Log Buffer to the redo log files?'],
    [['LGWR', 'LGWR', 'LGWR'], ['DBW0', 'DBW0', 'DBW0'], ['ARC0', 'ARC0', 'ARC0']], 0,
    ["**LGWR** (Log Writer) écrit **en même temps** dans tous les membres du groupe courant.", "**LGWR** kaykteb **f nefs lwe9t** f ga3 membres dyal groupe courant.", '**LGWR** (Log Writer) writes **simultaneously** to all members of the current group.'],
    [["DBW0 écrit les blocs dans les fichiers de données.", "DBW0 = fichiers de données.", 'DBW0 writes blocks to the data files.'], ["ARC0 copie les journaux pleins dans les archives.", "ARC0 = archives.", 'ARC0 copies full logs to the archives.']], ['lgwr']),
  single('or-112', 2, ["Les membres d'un même groupe sont…", "Les membres dyal nefs groupe homa…", 'The members of one group are…'],
    [["des copies miroir : même contenu, même séquence, même taille", "copies miroir : nefs contenu, séquence, taille", 'mirror copies: same content, sequence and size'], ["remplis l'un après l'autre", "kay3emro wa7ed mor wa7ed", 'filled one after another'], ["les archives du groupe", "archives dyal groupe", 'the archives of the group']], 0,
    ["On les place sur des **disques différents** : si un disque casse, l'autre membre suffit.", "Kan7ettohom f **disques mkhtalfin** : ila disque khser, membre lakhor kafi.", 'Put them on **different disks**: if one fails, the other member is enough.'],
    [["Ce sont les **groupes** qui se remplissent l'un après l'autre.", "Hadouk **les groupes**.", 'It is the **groups** that fill one after another.'], ["L'archive est une copie à part (chapitre 6).", "Archive 7aja khra (fasl 6).", 'The archive is a separate copy (chapter 6).']], ['groupe']),
  num('or-113', 2, ["3 groupes, la séquence 1 est écrite dans le groupe 1. Dans quel groupe est écrite la séquence **11** ?", "3 groupes, séquence 1 f groupe 1. Séquence **11** f chmen groupe ?", '3 groups, sequence 1 goes to group 1. Which group receives sequence **11**?'], 2, 0,
    ["Groupe 1 : 1, 4, 7, 10. Groupe 2 : 2, 5, 8, **11**. Calcul : (11 − 1) mod 3 + 1 = **2**.", "Groupe 1 : 1, 4, 7, 10. Groupe 2 : 2, 5, 8, **11**. (11 − 1) mod 3 + 1 = **2**.", 'Group 1: 1, 4, 7, 10. Group 2: 2, 5, 8, **11**. (11 − 1) mod 3 + 1 = **2**.'],
    { '3': ["11 mod 3 = 2, pas 3.", "11 mod 3 = 2.", '11 mod 3 = 2, not 3.'] }, ['sequence']),
  num('or-114', 2, ["3 groupes de 2 membres, taille 50 Mo. Quel espace disque total (en Mo) ?", "3 groupes, 2 membres, 50 Mo. Ch7al f disque (Mo) ?", '3 groups of 2 members, 50 MB each. Total disk space (MB)?'], 300, 0,
    ["3 × 2 × 50 = **300 Mo**, mais seulement 150 Mo de journal utile : le reste est du miroir.", "3 × 2 × 50 = **300 Mo**, walakin 150 Mo ghir li mofida : lba9i miroir.", '3 × 2 × 50 = **300 MB**, but only 150 MB of distinct log: the rest is mirroring.'],
    { '150': ["Il manque les membres miroir.", "Nsiti les membres miroir.", 'You forgot the mirror members.'] }, ['groupe']),
  cmd('or-115', 1, ["Force le passage au groupe suivant (log switch).", "Dir log switch b yeddik.", 'Force a switch to the next group (log switch).'],
    ['ALTER SYSTEM SWITCH LOGFILE;', 'alter system switch logfile;'],
    ["Le groupe CURRENT devient ACTIVE, et le suivant devient CURRENT avec une nouvelle séquence.", "Groupe CURRENT kaywelli ACTIVE, w li morah CURRENT b séquence jdida.", 'The CURRENT group becomes ACTIVE and the next one becomes CURRENT with a new sequence.'],
    { 'ALTER DATABASE SWITCH LOGFILE;': ["C'est ALTER **SYSTEM** (on agit sur l'instance).", "ALTER **SYSTEM**.", 'It is ALTER **SYSTEM**.'] }, ['switch']),
  cmd('or-116', 2, ["Supprime le groupe 3 (il est INACTIVE).", "Mse7 groupe 3 (INACTIVE).", 'Drop group 3 (it is INACTIVE).'],
    ['ALTER DATABASE DROP LOGFILE GROUP 3;', 'alter database drop logfile group 3;'],
    ["Le groupe disparaît du fichier de contrôle ; les fichiers restent sur le disque : on les supprime à la main.", "Groupe kaymchi mn fichier de contrôle ; les fichiers kayb9aw f disque : mse7hom b yeddik.", 'The group leaves the control file; the OS files stay on disk and must be deleted by hand.'],
    { 'ALTER SYSTEM DROP LOGFILE GROUP 3;': ["La structure de la base se modifie avec ALTER **DATABASE**.", "ALTER **DATABASE**.", 'Structure changes use ALTER **DATABASE**.'] }, ['drop']),
  multi('or-117', 3, ["Quand la suppression d'un **groupe** est-elle refusée ?", "Imta Oracle kayrfed ymse7 **groupe** ?", 'When is dropping a **group** refused?'],
    [["le groupe est CURRENT", "groupe CURRENT", 'the group is CURRENT'], ["il ne resterait qu'un seul groupe", "ghadi yb9a groupe wa7ed", 'only one group would remain'], ["le groupe a deux membres", "groupe fih jouj membres", 'the group has two members'], ["le groupe est ACTIVE", "groupe ACTIVE", 'the group is ACTIVE']], [0, 1, 3],
    ["CURRENT → ORA-01623 ; moins de 2 groupes → ORA-01567 ; ACTIVE (encore utile à la récupération) → ORA-01624. Solution : `ALTER SYSTEM SWITCH LOGFILE;` puis `ALTER SYSTEM CHECKPOINT;` jusqu'à INACTIVE.", "CURRENT → ORA-01623 ; 9ell mn 2 groupes → ORA-01567 ; ACTIVE → ORA-01624. L-7ell : `SWITCH LOGFILE` w `CHECKPOINT` 7ta ywelli INACTIVE.", 'CURRENT → ORA-01623; fewer than 2 groups → ORA-01567; ACTIVE (still needed for recovery) → ORA-01624. Fix: `ALTER SYSTEM SWITCH LOGFILE;` then `ALTER SYSTEM CHECKPOINT;` until INACTIVE.'],
    [["Le nombre de membres ne bloque pas la suppression du groupe.", "3adad membres ma kaymne3ch.", 'The number of members does not block it.']], ['drop', 'erreurs']),
  single('or-118', 2, ["Quelle vue donne le **chemin** de chaque membre ?", "Chmen vue kat3ti **chemin** dyal kol membre ?", 'Which view gives the **path** of each member?'],
    [['V$LOGFILE', 'V$LOGFILE', 'V$LOGFILE'], ['V$LOG', 'V$LOG', 'V$LOG'], ['V$THREAD', 'V$THREAD', 'V$THREAD']], 0,
    ["`V$LOG` = une ligne par **groupe** (séquence, taille, statut) ; `V$LOGFILE` = une ligne par **membre** (chemin).", "`V$LOG` = ster l kol **groupe** ; `V$LOGFILE` = ster l kol **membre** (chemin).", '`V$LOG` = one row per **group** (sequence, size, status); `V$LOGFILE` = one row per **member** (path).'],
    [["`V$LOG` n'a pas le chemin, seulement le nombre de membres.", "`V$LOG` ma fihach chemin.", '`V$LOG` has no path, only the member count.'], ["`V$THREAD` donne la séquence en cours.", "`V$THREAD` = séquence li daba.", '`V$THREAD` gives the current sequence.']], ['vues']),
  order('or-119', 3, ["Passer tous les groupes de 50 Mo à 100 Mo :", "Rje3 les groupes mn 50 Mo l 100 Mo :", 'Move all groups from 50 MB to 100 MB:'],
    [["Ajouter de nouveaux groupes de 100 Mo", "Zid groupes jdad 100 Mo", 'Add new 100 MB groups'], ["SWITCH LOGFILE jusqu'à écrire dans un nouveau groupe", "SWITCH LOGFILE 7ta tkteb f groupe jdid", 'SWITCH LOGFILE until a new group is current'], ["CHECKPOINT : les anciens passent INACTIVE", "CHECKPOINT : l9dam INACTIVE", 'CHECKPOINT: old groups become INACTIVE'], ["DROP LOGFILE GROUP des anciens", "DROP l9dam", 'DROP the old groups'], ["Supprimer les anciens fichiers du disque", "Mse7 fichiers l9dam mn disque", 'Delete the old files from disk']],
    ["On ne redimensionne pas un groupe : on **ajoute** puis on **supprime**.", "Groupe ma kaytbeddelch taille dyalo : **zid** w mn b3d **mse7**.", 'A group cannot be resized: **add**, then **drop**.'], ['taille'])
];

const cRedo: Chapter = {
  id: 'o-redo', module: 'oracle', order: 5,
  title: L(['Chap 5 — Fichiers de journalisation (redo logs)', 'Fasl 5 — Fichiers de journalisation (redo logs)', 'Ch. 5 — Redo log files']),
  summary: L(["Rôle des redo logs, groupes et membres, log switch, numéro de séquence et SCN, vues V$, ajouter, supprimer, agrandir et déplacer.", "Dor dyal redo logs, groupes w membres, log switch, séquence w SCN, vues V$, zid, mse7, kebber w 7erek.", 'What redo logs do, groups and members, log switch, sequence number and SCN, V$ views, adding, dropping, resizing and moving.']),
  estimatedMinutes: 40,
  sections: [
    key(["Chaque modification est d'abord notée dans un **journal** (redo log). Les journaux sont rangés en **groupes** utilisés à tour de rôle ; chaque groupe a des **membres** identiques sur des disques différents. Après une panne, Oracle **rejoue** le journal.", "Kol tbdil kaytkteb lowel f **journal** (redo log). Les journaux f **groupes** kaykhedmo b nouba ; kol groupe fih **membres** b7al b7al f disques mkhtalfin. Mor panne, Oracle **kay3awed** l-journal.", 'Every change is first written to a **log** (redo log). Logs are arranged in **groups** used in turn; each group has identical **members** on different disks. After a crash Oracle **replays** the log.']),
    plain(["C'est le **cahier du caissier** : il note chaque opération avant de ranger l'argent. Si le courant coupe, on relit le cahier et on sait exactement où on en était. Trois cahiers qui tournent = trois groupes ; une photocopie de chaque = deux membres.", "B7al **kennach dyal l-caissier** : kaykteb kol 3amaliya 9bel ma yrettab l-flous. Ila t9te3 dow, kan9raw l-kennach w kan3erfo fin wselna. 3 knanech b nouba = 3 groupes ; photocopie l kol wa7ed = 2 membres.", "It is the **cashier's notebook**: each operation is noted before the money is put away. After a power cut you read it back. Three notebooks in rotation = three groups; one photocopy of each = two members."]),
    h(['1. Groupes, membres, log switch', '1. Groupes, membres, log switch', '1. Groups, members, log switch']),
    anim('RedoLogCycle'),
    table([['Mot', 'Kelma', 'Word'], ['Sens', 'Ma3na', 'Meaning']], [
      [['Groupe', 'Groupe', 'Group'], ["ensemble de fichiers écrits ensemble ; il en faut **au moins 2**", "majmo3a dyal fichiers li kaytktebo m3a b3d ; khass **3la l-a9ell 2**", 'files written together; **at least 2** groups are required']],
      [['Membre', 'Membre', 'Member'], ["copie miroir dans un groupe : même contenu, même séquence, même taille", "copie miroir : nefs contenu, séquence, taille", 'mirror copy in a group: same content, sequence and size']],
      ['Log switch', ["groupe plein → LGWR passe au suivant", "groupe 3mer → LGWR kaydouz l li morah", 'group full → LGWR moves to the next']],
      [['Séquence', 'Séquence', 'Sequence'], ["numéro unique donné à **chaque utilisation** d'un groupe (1, 2, 3…)", "ra9m wa7id l **kol isti3mal** dyal groupe", 'unique number given to **each use** of a group']],
      ['SCN', ["*System Change Number* : numéro de chaque changement validé, il augmente toujours", "*System Change Number* : ra9m dyal kol tbdil, dima kaytla3", '*System Change Number*: numbers each change, always increasing']]
    ]),
    trap(["Quand le tour est fini, le groupe 1 est **écrasé**. Sans archivage (chapitre 6), les anciennes modifications sont perdues : on peut réparer un arrêt brutal, mais pas restaurer une vieille sauvegarde jusqu'à aujourd'hui.", "Mlli tkmel dora, groupe 1 **kaytmse7**. Bla archivage (fasl 6), tbdilat l9dam kaydi3o : t9der tsell7 arrêt brutal, walakin ma t9derch trejje3 sauvegarde 9dima 7ta l lyoum.", 'After a full round, group 1 is **overwritten**. Without archiving (chapter 6) older changes are gone: a crash can be recovered, but an old backup cannot be rolled forward to today.']),
    h(['2. Du COMMIT au disque', '2. Mn COMMIT l disque', '2. From COMMIT to disk']),
    steps(null, [
      { t: ['UPDATE', 'UPDATE', 'UPDATE'], b: ["Le processus serveur note le changement dans le **Redo Log Buffer** (SGA).", "Processus serveur kaykteb tbdil f **Redo Log Buffer** (SGA).", 'The server process records the change in the **Redo Log Buffer** (SGA).'] },
      { t: ['COMMIT', 'COMMIT', 'COMMIT'], b: ["**LGWR** écrit le buffer dans **tous les membres** du groupe CURRENT, puis Oracle répond « validé ».", "**LGWR** kaykteb f **ga3 membres** dyal groupe CURRENT, 3ad Oracle kaygoul « validé ».", '**LGWR** writes the buffer to **every member** of the CURRENT group, then Oracle answers "committed".'] },
      { t: ['Plus tard', 'Mn b3d', 'Later'], b: ["**DBW0** écrit les blocs dans les fichiers de données (checkpoint).", "**DBW0** kaykteb les blocs f fichiers de données (checkpoint).", '**DBW0** writes the blocks to the data files (checkpoint).'], why: ["Écrire un petit journal à la suite est beaucoup plus rapide que mettre à jour des blocs partout sur le disque.", "Ktaba f journal b tertib asra3 bzaf mn tbdil blocs f kol blassa.", 'Appending to a small log is much faster than updating blocks all over the disk.'] },
      { t: ['Panne', 'Panne', 'Crash'], b: ["Au STARTUP, **SMON** compare le SCN des fichiers de données aux plages de SCN des journaux et rejoue les séquences utiles, dans l'ordre.", "F STARTUP, **SMON** kay9aren SCN dyal fichiers de données m3a les journaux w kay3awed les séquences b tertib.", 'At STARTUP **SMON** compares the data files SCN with the logs SCN ranges and replays the needed sequences in order.'] }
    ]),
    h(['3. Les 4 vues à connaître', '3. 4 vues li khassek t3ref', '3. The 4 views to know']),
    code(`SELECT thread#, status, groups, sequence# FROM v$thread;
-- 1  OPEN  3  14              → 3 groupes, séquence en cours : 14

SELECT group#, sequence#, bytes, members, status FROM v$log;
-- 1  13  52428800  1  INACTIVE
-- 2  14  52428800  1  CURRENT   → LGWR écrit ici (52428800 octets = 50 Mo)
-- 3  12  52428800  1  INACTIVE

SELECT group#, type, member FROM v$logfile ORDER BY group#;   -- chemins
SELECT sequence#, first_change#, next_change# FROM v$log_history;
SELECT current_scn FROM v$database;`, 'text', ["Résultats des diapos 10 et 11", "Résultats dyal diapos 10 w 11", 'Results from slides 10 and 11']),
    table([['STATUS de `V$LOG`', 'STATUS f `V$LOG`', '`V$LOG` STATUS'], ['Sens', 'Ma3na', 'Meaning'], ['Supprimable ?', 'Yt9der ytmse7 ?', 'Droppable?']], [
      ['`CURRENT`', ["LGWR écrit dedans maintenant", "LGWR kaykteb fih daba", 'LGWR is writing to it now'], ['non', 'la', 'no']],
      ['`ACTIVE`', ["plus écrit, mais encore utile pour une récupération", "ma b9ach kaytkteb, walakin mazal lazem l récupération", 'no longer written, still needed for recovery'], ['non', 'la', 'no']],
      ['`INACTIVE`', ["plus nécessaire à la récupération de l'instance", "ma b9ach lazem", 'no longer needed for instance recovery'], ['oui', 'ah', 'yes']],
      ['`UNUSED`', ["jamais utilisé (vient d'être créé)", "3emmro ma tkhdem (yallah tsaweb)", 'never used (just created)'], ['oui', 'ah', 'yes']]
    ]),
    h(['4. Ajouter', '4. Zid', '4. Adding']),
    code(`-- un groupe de 2 membres, sur 2 disques
ALTER DATABASE ADD LOGFILE GROUP 3
  ('/u01/oradata/Disk1/redo3a.log',
   '/u01/oradata/Disk2/redo3b.log') SIZE 10M;

-- un membre de plus dans les groupes 1 et 2 (pas de SIZE !)
ALTER DATABASE ADD LOGFILE MEMBER
  '/u01/oradata/Disk3/redo1c.log' TO GROUP 1,
  '/u01/oradata/Disk3/redo2c.log' TO GROUP 2;`, 'text'),
    tip(["Un nouveau **membre** n'a pas de `SIZE` : il prend la taille de son groupe. Il apparaît `INVALID` dans `V$LOGFILE` jusqu'à sa première écriture : fais un `ALTER SYSTEM SWITCH LOGFILE;` par groupe.", "**Membre** jdid ma 3andoch `SIZE` : kayakhod taille dyal groupe. Kayban `INVALID` f `V$LOGFILE` 7ta ytkteb fih : dir `ALTER SYSTEM SWITCH LOGFILE;`.", 'A new **member** takes no `SIZE`: it uses its group size. It shows `INVALID` in `V$LOGFILE` until first written: run `ALTER SYSTEM SWITCH LOGFILE;` for each group.']),
    h(['5. Supprimer', '5. Mse7', '5. Dropping']),
    code(`ALTER SYSTEM SWITCH LOGFILE;      -- si le groupe est CURRENT
ALTER SYSTEM CHECKPOINT;          -- ACTIVE → INACTIVE
ALTER DATABASE DROP LOGFILE GROUP 3;
ALTER DATABASE DROP LOGFILE MEMBER '/u01/oradata/Disk3/redo1c.log';`, 'text'),
    table([['Refus', 'Rafd', 'Refusal'], ['Erreur', 'Erreur', 'Error'], ['Que faire', 'Chno tdir', 'What to do']], [
      [["groupe CURRENT", "groupe CURRENT", 'CURRENT group'], 'ORA-01623', '`SWITCH LOGFILE`'],
      [["groupe ACTIVE", "groupe ACTIVE", 'ACTIVE group'], 'ORA-01624', '`CHECKPOINT`'],
      [["il resterait moins de 2 groupes", "ghadi yb9a 9ell mn 2 groupes", 'fewer than 2 groups left'], 'ORA-01567', ["ajouter un groupe d'abord", "zid groupe lowel", 'add a group first']],
      [["dernier membre du groupe", "akhir membre f groupe", 'last member of the group'], 'ORA-00361', ["supprimer le groupe entier", "mse7 groupe kaml", 'drop the whole group']],
      [["membre du groupe CURRENT", "membre dyal groupe CURRENT", 'member of the CURRENT group'], 'ORA-01609', '`SWITCH LOGFILE`']
    ]),
    trap(["`DROP LOGFILE` n'efface **pas** les fichiers du disque : il les retire seulement du fichier de contrôle. En mode ARCHIVELOG, un groupe pas encore archivé est aussi refusé.", "`DROP LOGFILE` **ma kaymse7ch** les fichiers mn disque : ghir kay7eyyedhom mn fichier de contrôle. F ARCHIVELOG, groupe li mazal ma tarchiva kaytrfed 7ta howa.", '`DROP LOGFILE` does **not** delete the files from disk: it only removes them from the control file. In ARCHIVELOG mode, a group not archived yet is refused too.']),
    h(['6. Changer la taille, déplacer', '6. Beddel taille, 7erek', '6. Resizing and moving']),
    p(["**Taille** : impossible de redimensionner. On ajoute un groupe à la bonne taille, on bascule, puis on supprime l'ancien.", "**Taille** : ma ymkench tbeddelha. Zid groupe b taille li bghiti, dir switch, w mse7 l9dim.", '**Size**: a group cannot be resized. Add one with the right size, switch, then drop the old one.']),
    code(`SHUTDOWN IMMEDIATE
HOST move C:\\oradata\\Disk4\\redo2a.log C:\\oradata\\Disk5\\redo2a.log
STARTUP MOUNT
ALTER DATABASE RENAME FILE 'C:\\oradata\\Disk4\\redo2a.log'
                        TO 'C:\\oradata\\Disk5\\redo2a.log';
ALTER DATABASE OPEN;`, 'text', ["Déplacer un membre", "7erek membre", 'Moving a member']),
    trap(["`RENAME FILE` change seulement le **pointeur** dans le fichier de contrôle. Le nouveau fichier doit **déjà exister** : on le copie d'abord avec le système.", "`RENAME FILE` kaybeddel ghir **pointeur** f fichier de contrôle. Fichier jdid khasso ykoun **deja kayn** : copieh lowel.", '`RENAME FILE` only changes the **pointer** in the control file. The new file must **already exist**: copy it first with the OS.']),
    exam(["À savoir par cœur : schéma groupes/membres/disques, minimum 2 groupes, rôle de LGWR, les 4 statuts, les commandes ADD et DROP (GROUP et MEMBER), SWITCH LOGFILE.", "7fed : schéma groupes/membres/disques, 2 groupes 3la l-a9ell, LGWR, 4 statuts, ADD w DROP (GROUP w MEMBER), SWITCH LOGFILE.", 'Know by heart: groups/members/disks diagram, minimum 2 groups, LGWR, the 4 statuses, ADD and DROP (GROUP and MEMBER), SWITCH LOGFILE.']),
    quiz('or-110', 'or-111', 'or-112', 'or-113', 'or-114', 'or-115', 'or-116', 'or-117', 'or-118', 'or-119')
  ],
  keyPoints: [
    L(['Redo log = journal des modifications, écrit par LGWR, rejoué après une panne.', 'Redo log = journal, LGWR kaykteb, kayt3awed mor panne.', 'Redo log = change journal, written by LGWR, replayed after a crash.']),
    L(['Au moins 2 groupes ; les membres sont des miroirs sur des disques différents.', '2 groupes 3la l-a9ell ; membres = miroir.', 'At least 2 groups; members are mirrors on different disks.']),
    L(['`V$LOG` = groupes ; `V$LOGFILE` = membres (chemins).', '`V$LOG` groupes ; `V$LOGFILE` membres.', '`V$LOG` = groups; `V$LOGFILE` = members (paths).']),
    L(['On ne supprime qu\'un groupe INACTIVE ou UNUSED ; les fichiers restent sur le disque.', 'Mse7 ghir INACTIVE wla UNUSED ; fichiers kayb9aw.', 'Only INACTIVE or UNUSED groups can be dropped; files stay on disk.'])
  ]
};

export const redoExercises: Exercise[] = [
  ex('or-x-11', 2, ["Sécuriser les redo logs d'une base", "Sécuriser redo logs dyal base", 'Securing the redo logs of a database'],
    ["Une base a 3 groupes d'un seul membre (redo01, redo02, redo03 dans `/u01/oradata/ORCL`). Affiche l'état, ajoute un 2e membre à chaque groupe dans `/u02/oradata/ORCL`, ajoute un groupe 4 de 2 membres de 50 Mo, puis vérifie.", "Base fiha 3 groupes b membre wa7ed (redo01, redo02, redo03 f `/u01/oradata/ORCL`). Werri l'état, zid membre tani l kol groupe f `/u02/oradata/ORCL`, zid groupe 4 b 2 membres 50 Mo, w vérifi.", 'A database has 3 single-member groups (redo01, redo02, redo03 in `/u01/oradata/ORCL`). Show the state, add a second member to each group in `/u02/oradata/ORCL`, add a group 4 with 2 members of 50 MB, then check.'],
    [["ADD LOGFILE MEMBER … TO GROUP n, sans SIZE.", "ADD LOGFILE MEMBER … TO GROUP n, bla SIZE.", 'ADD LOGFILE MEMBER … TO GROUP n, no SIZE.']],
    [
      { t: ["État de départ", "L'état f lowel", 'Initial state'], b: ["`V$LOG` pour les groupes, `V$LOGFILE` pour les chemins.", "`V$LOG` groupes, `V$LOGFILE` chemins.", '`V$LOG` for groups, `V$LOGFILE` for paths.'], code: 'SELECT group#, sequence#, bytes/1024/1024 AS mo, members, status FROM v$log;\nSELECT group#, status, member FROM v$logfile ORDER BY group#;' },
      { t: ["Multiplexer", "Multiplexer", 'Multiplex'], b: ["Un membre par groupe, sur le second disque.", "Membre l kol groupe, f disque tani.", 'One member per group on the second disk.'], code: "ALTER DATABASE ADD LOGFILE MEMBER\n  '/u02/oradata/ORCL/redo01b.log' TO GROUP 1,\n  '/u02/oradata/ORCL/redo02b.log' TO GROUP 2,\n  '/u02/oradata/ORCL/redo03b.log' TO GROUP 3;" },
      { t: ["Ajouter le groupe 4", "Zid groupe 4", 'Add group 4'], b: ["Ici SIZE est obligatoire.", "Hna SIZE darori.", 'SIZE is needed here.'], code: "ALTER DATABASE ADD LOGFILE GROUP 4\n  ('/u01/oradata/ORCL/redo04a.log',\n   '/u02/oradata/ORCL/redo04b.log') SIZE 50M;" },
      { t: ["Vérifier", "Vérifi", 'Check'], b: ["4 log switches : chaque groupe est écrit une fois et les membres ne sont plus INVALID.", "4 switches : kol groupe tkteb merra, w membres ma b9awch INVALID.", '4 log switches: every group is written once and members are no longer INVALID.'], code: 'ALTER SYSTEM SWITCH LOGFILE;   -- 4 fois\nSELECT group#, members, status FROM v$log;\nSELECT group#, status, member FROM v$logfile ORDER BY group#;' }
    ],
    ["4 groupes de 2 membres, chaque membre sur un disque différent.", "4 groupes, 2 membres, kol wa7ed f disque.", '4 groups of 2 members, each member on a different disk.'],
    [["Mettre les deux membres sur le même disque : le miroir ne protège plus de rien.", "Jouj membres f nefs disque : miroir bla fayda.", 'Both members on the same disk: the mirror protects nothing.'], ["Écrire SIZE avec ADD LOGFILE MEMBER.", "SIZE m3a ADD LOGFILE MEMBER.", 'Using SIZE with ADD LOGFILE MEMBER.']]),
  ex('or-x-12', 3, ["Agrandir les redo logs à 100 Mo", "Kebber redo logs l 100 Mo", 'Growing the redo logs to 100 MB'],
    ["`V$LOG` affiche : groupe 1 INACTIVE, groupe 2 CURRENT, groupe 3 INACTIVE, tous à 50 Mo. Remplace-les par trois groupes de 100 Mo (4, 5, 6) sans arrêter la base.", "`V$LOG` : groupe 1 INACTIVE, groupe 2 CURRENT, groupe 3 INACTIVE, 50 Mo. Beddelhom b 3 groupes 100 Mo (4, 5, 6) bla ma tsedd base.", '`V$LOG` shows group 1 INACTIVE, group 2 CURRENT, group 3 INACTIVE, all 50 MB. Replace them with three 100 MB groups (4, 5, 6) without stopping the database.'],
    [["Le groupe 2 ne peut pas partir en premier.", "Groupe 2 ma y9derch ymchi lowel.", 'Group 2 cannot go first.']],
    [
      { t: ["Ajouter", "Zid", 'Add'], b: ["On crée avant de supprimer : il faut toujours au moins 2 groupes.", "Kansaybo 9bel ma nmes7o : dima 2 groupes 3la l-a9ell.", 'Create before dropping: at least 2 groups must always remain.'], code: "ALTER DATABASE ADD LOGFILE GROUP 4 ('/u01/oradata/ORCL/redo04.log') SIZE 100M;\nALTER DATABASE ADD LOGFILE GROUP 5 ('/u01/oradata/ORCL/redo05.log') SIZE 100M;\nALTER DATABASE ADD LOGFILE GROUP 6 ('/u01/oradata/ORCL/redo06.log') SIZE 100M;" },
      { t: ["Supprimer 1 et 3", "Mse7 1 w 3", 'Drop 1 and 3'], b: ["Ils sont INACTIVE.", "INACTIVE.", 'They are INACTIVE.'], code: 'ALTER DATABASE DROP LOGFILE GROUP 1;\nALTER DATABASE DROP LOGFILE GROUP 3;' },
      { t: ["Libérer le groupe 2", "7errer groupe 2", 'Free group 2'], b: ["SWITCH : CURRENT → ACTIVE. CHECKPOINT : ACTIVE → INACTIVE.", "SWITCH : CURRENT → ACTIVE. CHECKPOINT : ACTIVE → INACTIVE.", 'SWITCH: CURRENT → ACTIVE. CHECKPOINT: ACTIVE → INACTIVE.'], code: 'ALTER SYSTEM SWITCH LOGFILE;\nALTER SYSTEM CHECKPOINT;\nSELECT group#, status FROM v$log;\nALTER DATABASE DROP LOGFILE GROUP 2;' },
      { t: ["Nettoyer", "N99i", 'Clean up'], b: ["Supprimer à la main redo01, redo02 et redo03, après avoir vérifié `V$LOGFILE`.", "Mse7 b yeddik redo01, redo02, redo03, mor ma tchouf `V$LOGFILE`.", 'Delete redo01, redo02 and redo03 by hand after checking `V$LOGFILE`.'] }
    ],
    ["Groupes 4, 5, 6 de 100 Mo ; base restée ouverte.", "Groupes 4, 5, 6 b 100 Mo ; base b9at ma7loula.", 'Groups 4, 5, 6 at 100 MB; database stayed open.'],
    [["Supprimer le groupe CURRENT : ORA-01623.", "Tmse7 CURRENT : ORA-01623.", 'Dropping the CURRENT group: ORA-01623.'], ["Effacer les fichiers du disque **avant** le DROP.", "Tmse7 fichiers mn disque **9bel** DROP.", 'Deleting the files **before** the DROP.']])
];

export const redoChapters = [cParams, cRedo];
export const redoQuestions = [...qp, ...qr];
export const redoReference = [
  ref('r-or-14', 'SELECT group#, sequence#, members, status FROM v$log; · SELECT group#, member FROM v$logfile;', ['État des redo logs', "L'état dyal redo logs", 'Redo log state']),
  ref('r-or-15', "ALTER DATABASE ADD LOGFILE GROUP n ('a','b') SIZE 50M; · ADD LOGFILE MEMBER 'c' TO GROUP n;", ['Ajouter un groupe / un membre', 'Zid groupe / membre', 'Add a group / member']),
  ref('r-or-16', "ALTER DATABASE DROP LOGFILE GROUP n; · DROP LOGFILE MEMBER 'c';", ['Supprimer un groupe / un membre', 'Mse7 groupe / membre', 'Drop a group / member']),
  ref('r-or-17', 'ALTER SYSTEM SWITCH LOGFILE; · ALTER SYSTEM CHECKPOINT;', ['Changer de groupe · passer en INACTIVE', 'Switch · INACTIVE', 'Switch group · make INACTIVE'])
];
