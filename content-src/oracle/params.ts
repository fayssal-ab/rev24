import { setCtx, L, h, p, def, tip, trap, exam, key, table, code, steps, quiz, single, multi, cmd, order, ex, fc, ref } from '../lib';
import type { Chapter, Question, Exercise } from '../../src/lib/schema';

/** Oracle DBA1 — TP3 « Fichier de paramètres » (paramètres d'initialisation, PFILE / SPFILE, SCOPE), from cours/oracle/08. */

setCtx('oracle', 'tp3');
export const paramQuestions: Question[] = [
  single('or-80', 1, ['Le **SPFILE** est…', '**SPFILE** howa…', 'The **SPFILE** is…'],
    [['le fichier de paramètres serveur, binaire, modifié par ALTER SYSTEM', 'fichier binaire, kaytbeddel b ALTER SYSTEM', 'the binary server parameter file, changed by ALTER SYSTEM'], ['un fichier texte qu\'on édite avec le Bloc-notes', 'fichier texte', 'a text file edited by hand'], ['un fichier de la base, comme un datafile', 'fichier dyal base', 'a database file like a datafile']], 0,
    ['**SPFILE** (spfileorcl.ora) : binaire, lu au démarrage, mis à jour par `ALTER SYSTEM … SCOPE=SPFILE|BOTH`. **PFILE** (initorcl.ora) : texte, modifiable à la main, Oracle ne l\'écrit jamais lui-même.', 'SPFILE binaire ; PFILE texte.', 'SPFILE binary; PFILE text.'],
    [['Ça, c\'est le PFILE (init<SID>.ora).', 'Hadak PFILE.', 'That is the PFILE.'], ['C\'est un fichier **associé**, pas un fichier de la base.', 'Fichier associé.', 'An associated file.']], ['spfile']),
  single('or-81', 2, ['`ALTER SYSTEM SET memory_target=600M SCOPE=MEMORY;` puis redémarrage : la valeur après STARTUP est…', 'SCOPE=MEMORY w restart ?', 'SCOPE=MEMORY then restart: the value is…'],
    [['l\'ancienne valeur : SCOPE=MEMORY ne touche que l\'instance en cours', 'l9dima', 'the old one'], ['600M', '600M', '600M'], ['0', '0', '0']], 0,
    ['**MEMORY** : immédiat, perdu au redémarrage. **SPFILE** : écrit dans le spfile, pris en compte au prochain démarrage. **BOTH** (défaut si l\'instance a démarré avec un spfile) : les deux.', 'MEMORY = daba ghir ; SPFILE = restart ; BOTH = bjouj.', 'MEMORY = now only; SPFILE = next start; BOTH = both.'],
    [['Il aurait fallu SCOPE=SPFILE ou BOTH.', 'Khass SPFILE wla BOTH.', 'Needs SPFILE or BOTH.'], NO3()], ['scope']),
  single('or-82', 2, ['`ALTER SYSTEM SET memory_target=600M SCOPE=SPFILE;` : `SHOW PARAMETER memory` **juste après** affiche…', 'SCOPE=SPFILE : SHOW PARAMETER daba ?', 'SCOPE=SPFILE: SHOW PARAMETER right after shows…'],
    [['l\'ancienne valeur ; 600M n\'apparaît qu\'après le redémarrage', 'l9dima ; 600M ghir ba3d restart', 'the old value; 600M only after restart'], ['600M immédiatement', '600M daba', '600M at once'], ['une erreur', 'erreur', 'an error']], 0,
    ['`SHOW PARAMETER` lit **v$parameter** = valeurs de l\'instance en cours. Le spfile est relu au prochain `STARTUP` (`v$spparameter` montre déjà la nouvelle valeur).', 'v$parameter = instance ; spfile = restart.', 'v$parameter = running instance.'],
    [['Ce serait le cas avec MEMORY ou BOTH.', 'MEMORY wla BOTH.', 'With MEMORY or BOTH.'], NO3()], ['scope']),
  single('or-83', 2, ['Un paramètre **statique** (ex. `processes`) se modifie avec…', 'Paramètre statique ?', 'A **static** parameter is changed with…'],
    [['SCOPE=SPFILE puis redémarrage', 'SCOPE=SPFILE + restart', 'SCOPE=SPFILE then restart'], ['SCOPE=MEMORY', 'SCOPE=MEMORY', 'SCOPE=MEMORY'], ['ALTER SESSION', 'ALTER SESSION', 'ALTER SESSION']], 0,
    ['Statique = `ISSYS_MODIFIABLE = \'FALSE\'` dans v$parameter : seulement SCOPE=SPFILE. Avec MEMORY ou BOTH → **ORA-02095: specified initialization parameter cannot be modified**.', 'Statique → SPFILE + restart.', 'Static → SPFILE + restart.'],
    [['ORA-02095 pour un paramètre statique.', 'ORA-02095.', 'ORA-02095.'], ['ALTER SESSION ne concerne que les paramètres ISSES_MODIFIABLE = TRUE.', 'Session ghir.', 'Session-level only.']], ['statique']),
  cmd('or-84', 1, ['Crée un PFILE à partir du SPFILE (emplacement par défaut).', 'Dir PFILE mn SPFILE.', 'Create a PFILE from the SPFILE.'],
    ['CREATE PFILE FROM SPFILE;', 'create pfile from spfile;'],
    ['Écrit init<SID>.ora (ici initorcl.ora) dans le dossier par défaut. Avec un chemin : `CREATE PFILE=\'C:\\…\\initorcl.ora\' FROM SPFILE;`.', 'initorcl.ora.', 'Writes initorcl.ora.'],
    { 'CREATE SPFILE FROM PFILE;': ['C\'est le sens inverse.', 'L3eks.', 'That is the reverse.'] }, ['spfile']),
  cmd('or-85', 1, ['Affiche l\'emplacement du SPFILE utilisé.', 'Fin SPFILE ?', 'Show the SPFILE location.'],
    ['SHOW PARAMETER spfile', 'show parameter spfile', 'SHOW PARAMETER SPFILE'],
    ['VALUE vide → l\'instance a démarré avec un **PFILE**.', 'Khawi = PFILE.', 'Empty → started with a PFILE.'], {}, ['spfile']),
  single('or-86', 3, ['`ALTER SYSTEM SET memory_target=500 SCOPE=SPFILE;` puis `STARTUP` : que se passe-t-il ?', 'memory_target=500 bla M ?', 'memory_target=500 without M?'],
    [['L\'instance ne démarre pas : 500 = 500 **octets**, valeur trop petite (ORA-00838, avec ORA-01078)', 'Ma katnodch : 500 octets', 'The instance fails: 500 bytes is too small'], ['Rien : Oracle comprend 500 Mo', 'Oracle kayfhem 500M', 'Nothing, Oracle reads 500M'], ['L\'instance démarre en MOUNT seulement', 'MOUNT ghir', 'Starts in MOUNT only']], 0,
    ['Sans unité, la valeur est en **octets**. Au STARTUP, Oracle lit le spfile, refuse MEMORY_TARGET (**ORA-00838: Specified value of MEMORY_TARGET is too small**) et ne peut même pas aller en NOMOUNT (**ORA-01078: failure in processing system parameters**). Comme l\'instance est arrêtée, `ALTER SYSTEM` est impossible : on corrige via un **PFILE**.', 'Octets → ORA-00838 → PFILE.', 'Bytes → ORA-00838 → fix with a PFILE.'],
    [['Sans K/M/G, Oracle compte en octets.', 'Octets.', 'Bytes.'], ['L\'erreur arrive à la lecture des paramètres, avant NOMOUNT.', '9bel NOMOUNT.', 'Before NOMOUNT.']], ['memoire', 'erreurs']),
  order('or-87', 3, ['Réparer l\'instance après le mauvais memory_target :', 'Rttab l\'réparation :', 'Repair the instance:'],
    [['Corriger *.memory_target dans initorcl.ora (ex. 990000000)', 'Sla7 initorcl.ora', 'Fix initorcl.ora'], ['STARTUP PFILE=%ORACLE_HOME%\\dbs\\initorcl.ora', 'STARTUP PFILE=…', 'STARTUP PFILE=…'], ['CREATE SPFILE=\'…\\spfileorcl.ora\' FROM PFILE=\'…\\initorcl.ora\';', 'CREATE SPFILE FROM PFILE', 'CREATE SPFILE FROM PFILE'], ['SHUTDOWN IMMEDIATE', 'SHUTDOWN IMMEDIATE', 'SHUTDOWN IMMEDIATE'], ['STARTUP (avec le spfile réparé)', 'STARTUP', 'STARTUP']],
    ['Éditer le PFILE (texte) → démarrer avec → régénérer le SPFILE → redémarrer normalement. C\'est pour ça qu\'on crée un PFILE de secours **avant** de modifier.', 'PFILE → start → SPFILE → restart.', 'PFILE → start → SPFILE → restart.'], ['spfile', 'erreurs']),
  multi('or-88', 2, ['Paramètres **dynamiques** dans v$parameter :', 'Paramètres dynamiques ?', 'Dynamic parameters:'],
    [['ISSYS_MODIFIABLE = \'IMMEDIATE\'', 'IMMEDIATE', 'IMMEDIATE'], ['ISSYS_MODIFIABLE = \'DEFERRED\'', 'DEFERRED', 'DEFERRED'], ['ISSYS_MODIFIABLE = \'FALSE\'', 'FALSE', 'FALSE']], [0, 1],
    ['**IMMEDIATE** : effet immédiat pour toutes les sessions. **DEFERRED** : sans redémarrage, mais seulement pour les **nouvelles** sessions (`SCOPE=… DEFERRED`). **FALSE** : statique, redémarrage obligatoire.', 'IMMEDIATE/DEFERRED = dynamiques ; FALSE = statique.', 'IMMEDIATE/DEFERRED dynamic; FALSE static.'],
    [['FALSE = statique.', 'FALSE = statique.', 'FALSE = static.']], ['statique']),
  cmd('or-89', 2, ['Passe `processes` à 300 (paramètre statique).', 'processes = 300.', 'Set processes to 300.'],
    ['ALTER SYSTEM SET processes=300 SCOPE=SPFILE;', 'alter system set processes=300 scope=spfile;', 'ALTER SYSTEM SET PROCESSES=300 SCOPE=SPFILE;'],
    ['Visible dans v$parameter après `SHUTDOWN IMMEDIATE` + `STARTUP`.', 'Ba3d restart.', 'After restart.'],
    { 'ALTER SYSTEM SET processes=300;': ['SCOPE=BOTH par défaut → ORA-02095 (statique).', 'ORA-02095.', 'ORA-02095.'], 'ALTER SYSTEM SET processes=300 SCOPE=MEMORY;': ['Statique : ORA-02095.', 'ORA-02095.', 'ORA-02095.'] }, ['statique']),
  cmd('or-90', 2, ['Liste les processus d\'arrière-plan **démarrés** (nom et description).', 'Processus démarrés ?', 'List the **running** background processes.'],
    ["SELECT paddr, name, description FROM v$bgprocess WHERE paddr <> HEXTORAW('00');", "select paddr, name, description from v$bgprocess where paddr <> hextoraw('00');", "SELECT name, description FROM v$bgprocess WHERE paddr <> HEXTORAW('00');"],
    ['v$bgprocess liste tous les processus possibles ; PADDR = 00 → non démarré. On voit PMON, SMON, DBW0, LGWR, CKPT, MMON…', 'PADDR <> 00 = khddam.', 'PADDR <> 00 = running.'], {}, ['processus'])
];
function NO3(): [string, string, string] { return ['Non.', 'La.', 'No.']; }

export const paramExercises: Exercise[] = [
  ex('or-x-9', 2, ['TP3, exercice 2 : interroger v$parameter', 'TP3 ex. 2 : v$parameter', 'Lab 3 ex. 2: query v$parameter'],
    ['Écris les requêtes des questions 8 à 12 : paramètres statiques, statiques contenant sga/pga/memory, dynamiques, dynamiques contenant sga/pga/memory, puis les tailles SGA, PGA, SGA max, MEMORY et MEMORY max.', 'Requêtes 8 → 12.', 'Queries 8 to 12.'],
    [['La colonne clé est ISSYS_MODIFIABLE.', 'ISSYS_MODIFIABLE.', 'Use ISSYS_MODIFIABLE.']],
    [{ t: ['Statiques (Q8, Q9)', 'Statiques', 'Static'], b: ['FALSE = redémarrage nécessaire.', 'FALSE.', 'FALSE.'], code: "SELECT name, value FROM v$parameter WHERE issys_modifiable = 'FALSE';\n\nSELECT name, value FROM v$parameter\nWHERE issys_modifiable = 'FALSE'\n  AND (name LIKE '%sga%' OR name LIKE '%pga%' OR name LIKE '%memory%');" },
     { t: ['Dynamiques (Q10, Q11)', 'Dynamiques', 'Dynamic'], b: ['IMMEDIATE ou DEFERRED.', 'IMMEDIATE/DEFERRED.', 'IMMEDIATE/DEFERRED.'], code: "SELECT name, value, issys_modifiable FROM v$parameter WHERE issys_modifiable <> 'FALSE';\n\nSELECT name, value FROM v$parameter\nWHERE issys_modifiable <> 'FALSE'\n  AND (name LIKE '%sga%' OR name LIKE '%pga%' OR name LIKE '%memory%');" },
     { t: ['Tailles (Q12)', 'Tailles', 'Sizes'], b: ['SHOW PARAMETER fait une recherche par sous-chaîne.', 'SHOW PARAMETER.', 'SHOW PARAMETER.'], code: 'SHOW PARAMETER sga_target\nSHOW PARAMETER sga_max_size\nSHOW PARAMETER pga_aggregate_target\nSHOW PARAMETER memory_target\nSHOW PARAMETER memory_max_target\nSHOW SGA' }],
    ['Statique : ISSYS_MODIFIABLE = \'FALSE\' ; dynamique : <> \'FALSE\' ; tailles avec SHOW PARAMETER / SHOW SGA.', 'FALSE vs <> FALSE.', 'FALSE vs <> FALSE.'],
    [['Écrire `= \'TRUE\'` : ISSYS_MODIFIABLE vaut IMMEDIATE, DEFERRED ou FALSE, jamais TRUE.', 'Ma kaynch TRUE.', 'Never TRUE.'], ['Oublier les parenthèses autour des OR.', 'Parenthèses.', 'Missing parentheses.']]),
  ex('or-x-10', 3, ['TP3, exercice 3 : SCOPE et panne de démarrage', 'TP3 ex. 3 : SCOPE w panne', 'Lab 3 ex. 3: SCOPE and startup failure'],
    ['Montre la différence entre SCOPE=MEMORY et SCOPE=SPFILE sur memory_target=600M, puis explique et répare la panne provoquée par memory_target=500 (sans M).', 'MEMORY vs SPFILE + panne 500.', 'MEMORY vs SPFILE + the 500 failure.'],
    [['Fais d\'abord une copie de secours : CREATE PFILE FROM SPFILE.', 'PFILE de secours.', 'Backup PFILE first.']],
    [{ t: ['SCOPE=MEMORY', 'SCOPE=MEMORY', 'SCOPE=MEMORY'], b: ['600M tout de suite, **perdu** après redémarrage.', 'Daba w kaymchi.', 'Now, lost on restart.'], code: 'SHOW PARAMETER memory\nALTER SYSTEM SET memory_target=600m SCOPE=MEMORY;\nSHOW PARAMETER memory          -- 600M\nSHUTDOWN IMMEDIATE\nSTARTUP\nSHOW PARAMETER memory          -- ancienne valeur' },
     { t: ['SCOPE=SPFILE', 'SCOPE=SPFILE', 'SCOPE=SPFILE'], b: ['Rien ne change avant le redémarrage, puis 600M.', 'Ba3d restart.', 'After restart.'], code: 'ALTER SYSTEM SET memory_target=600m SCOPE=SPFILE;\nSHOW PARAMETER memory          -- ancienne valeur\nSHUTDOWN IMMEDIATE\nSTARTUP\nSHOW PARAMETER memory          -- 600M' },
     { t: ['La panne', 'Panne', 'The failure'], b: ['500 sans unité = 500 **octets**. Au STARTUP : ORA-01078 (échec du traitement des paramètres) + ORA-00838 (MEMORY_TARGET trop petit). L\'instance ne démarre pas, même en NOMOUNT.', '500 octets → ORA-00838.', '500 bytes → ORA-00838.'], code: 'ALTER SYSTEM SET memory_target=500 SCOPE=SPFILE;\nSHUTDOWN IMMEDIATE\nSTARTUP\n-- ORA-01078: failure in processing system parameters\n-- ORA-00838: Specified value of MEMORY_TARGET is too small' },
     { t: ['Réparation', 'Réparation', 'Repair'], b: ['Dans initorcl.ora : `*.memory_target=990000000`, puis :', 'Sla7 PFILE w :', 'Fix the PFILE, then:'], code: "STARTUP PFILE=%ORACLE_HOME%\\dbs\\initorcl.ora\nCREATE SPFILE='%ORACLE_HOME%\\database\\spfileorcl.ora' FROM PFILE='%ORACLE_HOME%\\dbs\\initorcl.ora';\nSHUTDOWN IMMEDIATE\nSTARTUP" }],
    ['MEMORY = instance courante ; SPFILE = prochain démarrage ; spfile invalide → démarrer sur un PFILE corrigé et recréer le SPFILE.', 'MEMORY, SPFILE, réparation b PFILE.', 'MEMORY, SPFILE, repair with a PFILE.'],
    [['Croire qu\'on peut corriger avec ALTER SYSTEM alors que l\'instance est arrêtée.', 'ALTER SYSTEM ma ymknch.', 'ALTER SYSTEM is impossible while down.'], ['Recréer le SPFILE sans avoir démarré sur le PFILE (ORA-32002 si le spfile est en cours d\'utilisation).', 'ORA-32002.', 'ORA-32002.']])
];

export const paramFlashcards = [
  fc('fc-or-p1', ['SCOPE=MEMORY / SPFILE / BOTH ?', 'SCOPE ?', 'SCOPE?'], ['MEMORY : maintenant, perdu au redémarrage. SPFILE : au prochain démarrage. BOTH : les deux (défaut avec spfile).', 'MEMORY daba, SPFILE restart, BOTH bjouj.', 'MEMORY now, SPFILE next start, BOTH both.']),
  fc('fc-or-p2', ['Statique ou dynamique ?', 'Statique/dynamique ?', 'Static or dynamic?'], ['v$parameter.ISSYS_MODIFIABLE : FALSE = statique (SCOPE=SPFILE + redémarrage) ; IMMEDIATE / DEFERRED = dynamique.', 'FALSE = statique.', 'FALSE = static.'])
];

export const c5: Chapter = {
  id: 'tp3',
  module: 'oracle',
  order: 4,
  title: L(['TP3 — Paramètres d\'initialisation : PFILE, SPFILE et SCOPE (corrigé)', 'TP3 — Paramètres : PFILE, SPFILE w SCOPE (corrigé)', 'Lab 3 — Initialization parameters: PFILE, SPFILE and SCOPE (solved)']),
  summary: L([
    'Processus d\'arrière-plan (v$bgprocess), lecture des paramètres (SHOW PARAMETER, v$parameter), PFILE et SPFILE, paramètres statiques et dynamiques, ALTER SYSTEM avec SCOPE=MEMORY / SPFILE / BOTH, et réparation d\'une instance qui ne démarre plus.',
    'Processus d\'arrière-plan, SHOW PARAMETER w v$parameter, PFILE w SPFILE, statique w dynamique, ALTER SYSTEM b SCOPE, w kifach nsel7o instance li ma bghatch tnod.',
    'Background processes (v$bgprocess), reading parameters (SHOW PARAMETER, v$parameter), PFILE and SPFILE, static vs dynamic parameters, ALTER SYSTEM with SCOPE=MEMORY / SPFILE / BOTH, and repairing an instance that no longer starts.'
  ]),
  estimatedMinutes: 40,
  sections: [
    key([
      'Au démarrage (NOMOUNT), Oracle lit un **fichier de paramètres** : d\'abord **spfile<SID>.ora** (binaire), sinon **init<SID>.ora** (PFILE, texte). On modifie avec `ALTER SYSTEM SET param=valeur SCOPE=MEMORY|SPFILE|BOTH`. Paramètre **statique** (ISSYS_MODIFIABLE = FALSE) → SCOPE=SPFILE + redémarrage.',
      'F NOMOUNT, Oracle kayqra **fichier de paramètres** : spfile<SID>.ora (binaire) wla init<SID>.ora (texte). Kanbeddlo b `ALTER SYSTEM SET … SCOPE=MEMORY|SPFILE|BOTH`. Statique → SCOPE=SPFILE + restart.',
      'At NOMOUNT, Oracle reads a **parameter file**: spfile<SID>.ora (binary), else init<SID>.ora (text PFILE). Change values with `ALTER SYSTEM SET … SCOPE=MEMORY|SPFILE|BOTH`. **Static** parameters → SCOPE=SPFILE + restart.'
    ]),
    p(['Prérequis : `sqlplus / as sysdba`, puis `SET LINESIZE 200` et `SET PAGESIZE 1000` pour des résultats lisibles ; `COLUMN name FORMAT A35` et `COLUMN value FORMAT A45` élargissent les colonnes.', 'sqlplus / as sysdba + SET LINESIZE / PAGESIZE / COLUMN.', 'sqlplus / as sysdba + SET LINESIZE / PAGESIZE / COLUMN.']),
    h(['Exercice 1 — Processus d\'arrière-plan', 'Exercice 1 — Processus', 'Exercise 1 — Background processes']),
    code("SELECT paddr, name, description\nFROM v$bgprocess\nWHERE paddr <> HEXTORAW('00');", 'text', ['Processus démarrés', 'Processus khddamin', 'Running processes']),
    p(['**v$bgprocess** contient tous les processus possibles ; ceux qui tournent ont une adresse (PADDR) différente de 00. On retrouve ceux du cours : **PMON**, **SMON**, **DBW0**, **LGWR**, **CKPT**, **MMON**, **RECO**…', 'PADDR <> 00 = khddam : PMON, SMON, DBW0, LGWR, CKPT…', 'PADDR <> 00 = running: PMON, SMON, DBW0, LGWR, CKPT…']),
    h(['Exercice 2 — Lire les paramètres', 'Exercice 2 — Qra paramètres', 'Exercise 2 — Reading parameters']),
    table([['Question', 'Sou2al', 'Question'], ['Commande', 'Commande', 'Command']], [
      [['Tous les paramètres', 'Ga3 paramètres', 'All parameters'], '`SHOW PARAMETERS`'],
      [['Description de la vue', 'Description', 'View description'], '`DESC v$parameter`'],
      [['Paramètres de base', 'Paramètres de base', 'Basic parameters'], "`SELECT num, name, type, value, isdefault, isses_modifiable, issys_modifiable, isinstance_modifiable, isbasic FROM v$parameter WHERE isbasic = 'TRUE';`"],
      [['control_files, db_block_size, db_cache_size, shared_pool_size, memory, log_buffer, processes', 'Paramètres demandés', 'Requested parameters'], ['`SHOW PARAMETER control_files` (une commande par paramètre ; `SHOW PARAMETER memory` affiche memory_target et memory_max_target)', '`SHOW PARAMETER x`', '`SHOW PARAMETER x`']],
      [['Emplacement du SPFILE', 'Fin SPFILE', 'SPFILE location'], '`SHOW PARAMETER spfile`'],
      [['PFILE à partir du SPFILE', 'PFILE mn SPFILE', 'PFILE from SPFILE'], '`CREATE PFILE FROM SPFILE;`']
    ]),
    table([['Colonne de v$parameter', 'Colonne', 'v$parameter column'], ['Sens', 'Ma3na', 'Meaning']], [
      ['ISDEFAULT', ['TRUE = valeur par défaut, jamais modifiée', 'TRUE = par défaut', 'TRUE = default value']],
      ['ISSES_MODIFIABLE', ['TRUE = modifiable par `ALTER SESSION`', 'ALTER SESSION', 'ALTER SESSION allowed']],
      ['ISSYS_MODIFIABLE', ['**IMMEDIATE** (dynamique, effet immédiat), **DEFERRED** (dynamique, nouvelles sessions), **FALSE** (statique, redémarrage)', 'IMMEDIATE / DEFERRED / FALSE', 'IMMEDIATE / DEFERRED / FALSE']],
      ['ISBASIC', ['TRUE = l\'un des ~30 paramètres de base qu\'un DBA règle', 'Paramètre de base', 'Basic parameter']]
    ]),
    code("-- Q8 : statiques\nSELECT name, value FROM v$parameter WHERE issys_modifiable = 'FALSE';\n-- Q9 : statiques sga / pga / memory\nSELECT name, value FROM v$parameter\nWHERE issys_modifiable = 'FALSE' AND (name LIKE '%sga%' OR name LIKE '%pga%' OR name LIKE '%memory%');\n-- Q10 : dynamiques\nSELECT name, value FROM v$parameter WHERE issys_modifiable <> 'FALSE';\n-- Q11 : dynamiques sga / pga / memory\nSELECT name, value FROM v$parameter\nWHERE issys_modifiable <> 'FALSE' AND (name LIKE '%sga%' OR name LIKE '%pga%' OR name LIKE '%memory%');\n-- Q12 : tailles\nSHOW PARAMETER sga_target\nSHOW PARAMETER sga_max_size\nSHOW PARAMETER pga_aggregate_target\nSHOW PARAMETER memory_target\nSHOW PARAMETER memory_max_target", 'text', ['Questions 8 à 12', 'Q8 → Q12', 'Questions 8 to 12']),
    def(['**PFILE** (`init<SID>.ora`) : fichier **texte**, on l\'édite à la main, Oracle ne le modifie jamais. **SPFILE** (`spfile<SID>.ora`) : fichier **binaire** côté serveur, modifié par `ALTER SYSTEM`. Ordre de recherche au STARTUP : spfile<SID>.ora → spfile.ora → init<SID>.ora.', 'PFILE texte ; SPFILE binaire ; STARTUP kaychouf spfile lowel.', 'PFILE text; SPFILE binary; STARTUP looks for the spfile first.']),
    h(['Exercice 3 — Modifier les paramètres', 'Exercice 3 — Beddel paramètres', 'Exercise 3 — Changing parameters']),
    table([['SCOPE', 'SCOPE', 'SCOPE'], ['Instance en cours', 'Daba', 'Running instance'], ['Après redémarrage', 'Ba3d restart', 'After restart'], ['Statique ?', 'Statique ?', 'Static?']], [
      ['MEMORY', ['oui, tout de suite', 'ah', 'yes, at once'], ['non, perdu', 'la, kaymchi', 'no, lost'], ['refusé (ORA-02095)', 'ORA-02095', 'refused (ORA-02095)']],
      ['SPFILE', ['non', 'la', 'no'], ['oui', 'ah', 'yes'], ['**seul choix possible**', 'ghir hada', '**only option**']],
      [['BOTH (défaut avec spfile)', 'BOTH', 'BOTH (default with spfile)'], ['oui', 'ah', 'yes'], ['oui', 'ah', 'yes'], ['refusé (ORA-02095)', 'ORA-02095', 'refused (ORA-02095)']]
    ]),
    steps(['Questions 1 à 3', 'Q1 → Q3', 'Questions 1 to 3'], [
      { t: ['Afficher', 'Werri', 'Show'], b: ['`SHOW PARAMETER pga_aggregate_target` et `SHOW PARAMETER sga_target`.', 'SHOW PARAMETER.', 'SHOW PARAMETER.'] },
      { t: ['Mettre à zéro', 'Dir 0', 'Set to zero'], b: ['Avec la gestion automatique de la mémoire (**AMM**, memory_target ≠ 0), sga_target et pga_aggregate_target sont des **minimums** ; à 0, Oracle répartit librement memory_target entre SGA et PGA.', 'AMM kayparta2 memory_target.', 'AMM splits memory_target freely.'], code: 'ALTER SYSTEM SET pga_aggregate_target=0 SCOPE=SPFILE;\nALTER SYSTEM SET sga_target=0 SCOPE=SPFILE;' },
      { t: ['Redémarrer', 'Restart', 'Restart'], b: ['`STARTUP FORCE` (l\'énoncé écrit « froce ») = SHUTDOWN ABORT + STARTUP.', 'STARTUP FORCE = ABORT + STARTUP.', 'STARTUP FORCE = ABORT + STARTUP.'] }
    ]),
    code('-- Q4 : SCOPE=MEMORY\nSHOW PARAMETER memory\nALTER SYSTEM SET memory_target=600m SCOPE=MEMORY;\nSHOW PARAMETER memory          -- 600M tout de suite\nSHUTDOWN IMMEDIATE\nSTARTUP\nSHOW PARAMETER memory          -- revenu à l\'ancienne valeur\n\n-- Q5 : SCOPE=SPFILE\nALTER SYSTEM SET memory_target=600m SCOPE=SPFILE;\nSHOW PARAMETER memory          -- encore l\'ancienne valeur\nSHUTDOWN IMMEDIATE\nSTARTUP\nSHOW PARAMETER memory          -- 600M', 'text', ['Questions 4 et 5', 'Q4 w Q5', 'Questions 4 and 5']),
    trap(['Question 6 : `memory_target=500` **sans M** = 500 **octets**. Le spfile est accepté, mais au STARTUP l\'instance refuse de démarrer : **ORA-01078: failure in processing system parameters** et **ORA-00838: Specified value of MEMORY_TARGET is too small**. L\'instance n\'existe pas encore, donc impossible d\'utiliser ALTER SYSTEM : il faut un PFILE.', '500 bla M = 500 octets → ORA-01078 + ORA-00838.', '500 without M = 500 bytes → ORA-01078 + ORA-00838.']),
    steps(['Question 8 — réparer avec le PFILE', 'Q8 — sla7 b PFILE', 'Question 8 — repair with the PFILE'], [
      { t: ['Corriger le PFILE', 'Sla7 PFILE', 'Fix the PFILE'], b: ['Dans initorcl.ora (créé à l\'exercice 2), mettre `*.memory_target=990000000`.', '*.memory_target=990000000.', '*.memory_target=990000000.'] },
      { t: ['Démarrer sur le PFILE', 'Nod b PFILE', 'Start on the PFILE'], b: ['`SHUTDOWN IMMEDIATE` puis :', 'STARTUP PFILE.', 'STARTUP PFILE.'], code: 'STARTUP PFILE=%ORACLE_HOME%\\dbs\\initorcl.ora' },
      { t: ['Recréer le SPFILE', 'Dir SPFILE', 'Recreate the SPFILE'], b: ['Remplacer le spfile cassé par le contenu du PFILE :', 'SPFILE mn PFILE.', 'SPFILE from PFILE.'], code: "CREATE SPFILE='%ORACLE_HOME%\\database\\spfileorcl.ora' FROM PFILE='%ORACLE_HOME%\\dbs\\initorcl.ora';" },
      { t: ['Redémarrer normalement', 'Restart 3adi', 'Restart normally'], b: ['`SHUTDOWN IMMEDIATE` puis `STARTUP` : Oracle relit le spfile réparé.', 'STARTUP.', 'STARTUP.'] }
    ]),
    code("CONNECT / AS SYSDBA\nSELECT name, value FROM v$parameter WHERE name = 'processes';\nALTER SYSTEM SET processes=300 SCOPE=SPFILE;\nSELECT name, value FROM v$parameter WHERE name = 'processes';   -- ancienne valeur\nSHUTDOWN IMMEDIATE\nSTARTUP\nSELECT name, value FROM v$parameter WHERE name = 'processes';   -- 300", 'text', ['Question 9 : processes (statique)', 'Q9 : processes', 'Question 9: processes (static)']),
    tip(['Réflexe de DBA : `CREATE PFILE FROM SPFILE;` **avant** toute modification risquée ; c\'est la copie de secours qui permet de redémarrer.', 'PFILE de secours 9bel ay modification.', 'Make a backup PFILE before risky changes.']),
    exam(['À savoir écrire sans aide : la différence PFILE / SPFILE, les 3 SCOPE, comment reconnaître un paramètre statique (ISSYS_MODIFIABLE = FALSE) et la procédure de réparation (PFILE → STARTUP PFILE= → CREATE SPFILE FROM PFILE → STARTUP).', 'PFILE/SPFILE, SCOPE, statique, réparation.', 'PFILE/SPFILE, SCOPE, static, repair.']),
    quiz('or-80', 'or-81', 'or-82', 'or-83', 'or-84', 'or-85', 'or-86', 'or-87', 'or-88', 'or-89', 'or-90')
  ],
  keyPoints: [
    L(['SPFILE binaire (ALTER SYSTEM) ; PFILE texte (à la main) ; CREATE PFILE FROM SPFILE et l\'inverse.', 'SPFILE binaire, PFILE texte.', 'SPFILE binary, PFILE text.']),
    L(['SCOPE=MEMORY : maintenant ; SPFILE : au redémarrage ; BOTH : les deux.', 'MEMORY, SPFILE, BOTH.', 'MEMORY, SPFILE, BOTH.']),
    L(['Statique = ISSYS_MODIFIABLE FALSE → SCOPE=SPFILE + redémarrage (sinon ORA-02095).', 'Statique → SPFILE.', 'Static → SPFILE.']),
    L(['Valeur sans unité = octets ; spfile cassé → STARTUP PFILE=… puis CREATE SPFILE FROM PFILE.', 'Octets ; réparation b PFILE.', 'Bytes; repair with a PFILE.'])
  ]
};

export const paramReference = [
  ref('r-or-10', 'ALTER SYSTEM SET param=valeur SCOPE=MEMORY|SPFILE|BOTH;', ['Modifier un paramètre', 'Beddel paramètre', 'Change a parameter']),
  ref('r-or-11', 'CREATE PFILE FROM SPFILE; · CREATE SPFILE FROM PFILE=\'…\';', ['PFILE ↔ SPFILE', 'PFILE ↔ SPFILE', 'PFILE ↔ SPFILE']),
  ref('r-or-12', 'STARTUP PFILE=%ORACLE_HOME%\\dbs\\initorcl.ora', ['Démarrer sur un PFILE', 'Nod b PFILE', 'Start on a PFILE']),
  ref('r-or-13', "SELECT name, value FROM v$parameter WHERE issys_modifiable = 'FALSE';", ['Paramètres statiques', 'Statiques', 'Static parameters'])
];
