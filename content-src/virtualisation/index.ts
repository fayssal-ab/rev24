import { setCtx, L, h, p, def, plain, tip, trap, exam, key, table, code, steps, quiz, single, multi, cmd, num, order, ex, ref } from '../lib';
import type { Module, Chapter, Question, Exercise, RefEntry } from '../../src/lib/schema';

/**
 * Virtualisation / Cloud (4IIR, Lundi 10h15) — rewritten from the course PDFs in cours/virtualisation/:
 * Chap 1 (introduction), Chap 2 partie 1 (fondamentaux, hyperviseurs, modes réseau) and TP1 → TP4.
 */

type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
const chap = (id: string, order: number, title: T3, summary: T3, minutes: number, sections: Chapter['sections'], keyPoints: T3[]): Chapter => ({
  id,
  module: 'virtualisation',
  order,
  title: L(title),
  summary: L(summary),
  estimatedMinutes: minutes,
  sections,
  keyPoints: keyPoints.map(L)
});

// =====================================================================================
// Chapitre 1 — Introduction à la virtualisation
// =====================================================================================
setCtx('virtualisation', 'v-intro');
const q1: Question[] = [
  single('vt-01', 1, ['Quelle est la meilleure définition de la **virtualisation** ?', 'Chnou a7san ta3rif dyal **virtualisation** ?', 'What is the best definition of **virtualisation**?'],
    [['Créer une version virtuelle d\'un environnement physique (ordinateur, serveur, réseau, stockage)', 'Tsayb version virtuelle dyal environnement physique (PC, serveur, réseau, stockage)', 'Creating a virtual version of a physical environment (computer, server, network, storage)'],
     ['Remplacer tout le matériel par le cloud', 'Tbeddel ga3 l matériel b cloud', 'Replacing all hardware with the cloud'],
     ['Installer deux systèmes en dual boot', 'Tinstalli jouj systèmes f dual boot', 'Installing two systems in dual boot']], 0,
    ['La virtualisation **crée une version virtuelle** d\'une ressource physique et fournit une **couche d\'abstraction** qui isole les applications du matériel réel.', 'Virtualisation = version virtuelle + couche d\'abstraction bin applications w matériel.', 'Virtualisation **creates a virtual version** of a physical resource and adds an **abstraction layer** between apps and hardware.'],
    [['Le cloud reprend la virtualisation mais n\'est pas sa définition.', 'Cloud kaybni 3la virtualisation, machi howa ta3rif.', 'The cloud builds on virtualisation; it is not its definition.'], ['En dual boot, un seul système tourne à la fois : ce n\'est pas de la virtualisation.', 'Dual boot = système wa7ed f merra.', 'Dual boot runs one system at a time.']], ['definition']),
  single('vt-02', 1, ['Avant la virtualisation, un serveur dédié à une seule application utilise environ…', '9bel virtualisation, serveur khdam b application wa7da kaysta3mel ta9riban…', 'Before virtualisation, a server dedicated to one application uses about…'],
    [['30 % de ses ressources (5 à 15 % en moyenne selon le cours)', '30 % (5–15 % f l moyenne)', '30 % of its resources (5–15 % on average)'], ['90 % de ses ressources', '90 %', '90 %'], ['100 % de ses ressources', '100 %', '100 %']], 0,
    ['Le cours parle de **~30 %** pour l\'exemple des 3 serveurs, et de **5 à 15 %** en moyenne. Après consolidation, on monte vers **90 %**.', '~30 % (wla 5–15 %), w mor consolidation ~90 %.', '~30 % (5–15 % on average); ~90 % after consolidation.'],
    [['90 % c\'est **après** virtualisation.', '90 % = mor virtualisation.', '90 % is **after** virtualisation.'], NO], ['interet']),
  multi('vt-03', 2, ['Quels sont les **4 objectifs** de la virtualisation vus en cours ?', 'Chno homa **4 objectifs** dyal virtualisation ?', 'Which are the **4 goals** of virtualisation seen in class?'],
    [['Optimisation des ressources', 'Optimisation dyal ressources', 'Resource optimisation'], ['Réduction des coûts de gestion et de ressources', 'Réduction dyal coûts', 'Lower management and resource costs'], ['Amélioration de la flexibilité commerciale', 'Flexibilité commerciale', 'Better business flexibility'], ['Réduction des temps d\'arrêt', 'Réduction dyal temps d\'arrêt', 'Less downtime'], ['Supprimer le besoin d\'un système d\'exploitation', 'Bla système d\'exploitation', 'Removing the need for an OS']], [0, 1, 2, 3],
    ['Les 4 objectifs : **optimiser** les ressources, **réduire les coûts**, gagner en **flexibilité**, **réduire les temps d\'arrêt** (migration à chaud).', '4 objectifs : optimisation, coûts, flexibilité, temps d\'arrêt.', '4 goals: optimise, cut costs, flexibility, less downtime.'],
    [['Chaque VM a toujours son propre OS invité.', 'Kol VM 3endha OS invité.', 'Each VM still runs its own guest OS.']], ['objectifs']),
  single('vt-04', 2, ['Le principe de **cloisonnement** signifie que…', 'Principe dyal **cloisonnement** ma3nah…', 'The **isolation (cloisonnement)** principle means that…'],
    [['chaque système fonctionne indépendamment et ne peut pas interférer avec les autres', 'kol système khdam bou7do w ma y9derch ydakhal f lakhrin', 'each system runs independently and cannot interfere with the others'],
     ['le système invité ne voit aucune différence avec une machine réelle', 'invité ma kaychouf ta far9 m3a machine 7a9i9iya', 'the guest sees no difference from a real machine'],
     ['les VMs partagent le même système de fichiers', 'VMs kaypartagiw nefs système de fichiers', 'VMs share the same file system']], 0,
    ['**Cloisonnement** = isolation. La réponse b décrit la **transparence**, l\'autre principe.', 'Cloisonnement = isolation ; b = transparence.', '**Isolation**; option b is **transparency**.'],
    [['Ça, c\'est la **transparence**.', 'Hadi transparence.', 'That is **transparency**.'], ['Faux : chaque VM a son propre disque virtuel.', 'Ghalat : kol VM 3endha disque dyalha.', 'False: each VM has its own virtual disk.']], ['principes']),
  order('vt-05', 2, ['Remets l\'**historique** de la virtualisation dans l\'ordre.', 'Rtteb **tarikh** dyal virtualisation.', 'Put the **history** of virtualisation in order.'],
    [['1960 : IBM partitionne les mainframes en VMs', '1960 : IBM — mainframes', '1960: IBM partitions mainframes'], ['1999 : VMware virtualise les serveurs x86', '1999 : VMware x86', '1999: VMware on x86'], ['2003 : paravirtualisation avec Xen', '2003 : Xen', '2003: paravirtualisation (Xen)'], ['2005 : Intel et AMD ajoutent la virtualisation matérielle', '2005 : Intel/AMD VT', '2005: Intel/AMD hardware virtualisation'], ['2007 : KVM arrive dans Linux', '2007 : KVM', '2007: KVM in Linux'], ['2008 : Microsoft sort Hyper-V', '2008 : Hyper-V', '2008: Hyper-V']],
    ['1960 IBM → (1980-90 creux client-serveur) → 1999 VMware → 2003 Xen → 2005 VT-x/AMD-V → 2007 KVM → 2008 Hyper-V → 2009 virtualisation 3.0.', 'Retiens les dates clés.', 'Key dates to remember.'], ['historique']),
  single('vt-06', 2, ['En **paravirtualisation**, le système invité…', 'F **paravirtualisation**, système invité…', 'In **paravirtualisation**, the guest OS…'],
    [['est modifié et s\'adresse directement à l\'hyperviseur', 'mbeddel w kayhder direct m3a hyperviseur', 'is modified and talks directly to the hypervisor'],
     ['ignore l\'hyperviseur, qui intercepte et traduit ses accès', 'ma kay3refch hyperviseur, li kayintercepti', 'ignores the hypervisor, which intercepts and translates'],
     ['s\'exécute sans hyperviseur', 'bla hyperviseur', 'runs without a hypervisor']], 0,
    ['Paravirtualisation (Xen, 2003) : OS invité **modifié** qui « parle » à l\'hyperviseur → plus performant. En virtualisation **complète**, l\'hyperviseur **intercepte et traduit** (b).', 'Para = invité mbeddel kayhder m3a hyperviseur.', 'Para = modified guest that talks to the hypervisor.'],
    [['Ça décrit la virtualisation **complète**.', 'Hadi virtualisation complète.', 'That is **full** virtualisation.'], NO], ['historique', 'paravirt']),
  multi('vt-07', 1, ['Quels sont des **types de ressources virtualisées** cités dans le cours ?', 'Chno homa **anwa3 dyal ressources** li kaytvirtualisaw ?', 'Which **kinds of virtualised resources** are listed in class?'],
    [['Serveurs', 'Serveurs', 'Servers'], ['Stockage', 'Stockage', 'Storage'], ['Applications', 'Applications', 'Applications'], ['Postes de travail', 'Postes de travail', 'Desktops'], ['Données', 'Données', 'Data'], ['Réseaux', 'Réseaux', 'Networks']], [0, 1, 2, 3, 4, 5],
    ['Les **6 types** : serveurs, stockage, applications, postes de travail (VDI ou local), données, réseaux.', '6 anwa3 kamlin s7a7.', 'All **6** are correct.'], [], ['types']),
  single('vt-08', 2, ['La **virtualisation du stockage** consiste à…', '**Virtualisation dyal stockage** hiya…', '**Storage virtualisation** means…'],
    [['regrouper plusieurs périphériques physiques en une seule unité de stockage virtuelle', 'tjma3 bzaf dyal disques physiques f unité virtuelle wa7da', 'pooling several physical devices into one virtual storage unit'], ['donner à chaque utilisateur un accès direct aux disques', 'kol user kaydkhol direct l disques', 'giving each user direct disk access'], ['copier les fichiers dans le cloud', 'tcopier fichiers l cloud', 'copying files to the cloud']], 0,
    ['On **met en commun** des disques (même de fournisseurs différents) dans une grande unité virtuelle gérée par logiciel ; les utilisateurs n\'accèdent **pas** directement aux disques physiques.', 'Pool dyal disques ; user ma kaydkholch direct.', 'Pooling; users do **not** reach the physical disks.'],
    [['C\'est justement l\'inverse.', 'L3ks.', 'The opposite.'], ['Ce n\'est pas forcément du cloud.', 'Machi daroriyan cloud.', 'Not necessarily cloud.']], ['types']),
  multi('vt-09', 2, ['Quels **enjeux en entreprise** de la virtualisation le cours chiffre-t-il ?', 'Chno homa **enjeux** li l cours 3tahom ar9am ?', 'Which **business stakes** does the course give figures for?'],
    [['Réduction des coûts (−60 %)', 'Coûts (−60 %)', 'Costs (−60 %)'], ['Économie d\'énergie (−80 %)', 'Énergie (−80 %)', 'Energy (−80 %)'], ['Vitesse du processeur (+50 %)', 'CPU (+50 %)', 'CPU speed (+50 %)']], [0, 1],
    ['Le cours cite **−60 % de coûts** et **−80 % d\'énergie**, plus sécurité, tests d\'applications et disponibilité des services.', '−60 % coûts, −80 % énergie.', '−60 % costs, −80 % energy.'],
    [['La virtualisation n\'accélère pas le processeur.', 'Virtualisation ma katsra3ch CPU.', 'Virtualisation does not speed up the CPU.']], ['enjeux'])
];
const e1: Exercise[] = [
  ex('vt-x-1', 2, ['Convaincre un DSI', 'Te9na3 DSI', 'Convince an IT manager'],
    ['Une PME a 3 serveurs physiques (messagerie, web, applications internes), chacun utilisé à ~30 %. Explique en 5 lignes ce que la virtualisation change, avec les 4 objectifs du cours.', 'PME 3endha 3 serveurs (~30 % kol wa7ed). Charr7 f 5 stour chno katbeddel virtualisation b 4 objectifs.', 'An SME has 3 physical servers at ~30 % each. In 5 lines, explain what virtualisation changes using the 4 goals.'],
    [['Pense consolidation : 3 VMs sur 1 serveur.', 'Consolidation : 3 VMs f serveur wa7ed.', 'Think consolidation.'], ['N\'oublie pas la migration à chaud.', 'Migration à chaud.', 'Mention live migration.']],
    [{ t: ['Optimisation', 'Optimisation', 'Optimisation'], b: ['Les 3 serveurs deviennent 3 VMs sur un seul hôte : l\'utilisation passe de ~30 % à ~90 %.', '3 VMs f hôte wa7ed : 30 % → 90 %.', '3 VMs on one host: ~30 % → ~90 %.'] },
     { t: ['Coûts', 'Coûts', 'Costs'], b: ['Moins de machines : moins d\'espace, d\'électricité, de refroidissement et de maintenance.', 'Ma9al dyal machines = ma9al dyal coûts.', 'Fewer machines: less space, power, cooling, maintenance.'] },
     { t: ['Flexibilité', 'Flexibilité', 'Flexibility'], b: ['Un nouveau serveur = une nouvelle VM créée en quelques minutes, sans achat de matériel.', 'Serveur jdid = VM jdida f d9ay9.', 'A new server = a new VM in minutes.'] },
     { t: ['Temps d\'arrêt', 'Temps d\'arrêt', 'Downtime'], b: ['Les VMs sont isolées et peuvent être migrées (à chaud) vers un autre hôte en cas de panne.', 'VMs m3azlin w y9dro ytmigraw.', 'VMs are isolated and can be live-migrated.'] }],
    ['Consolidation 3 → 1 hôte, ~30 % → ~90 %, moins de coûts (−60 %) et d\'énergie (−80 %), déploiement rapide, haute disponibilité par migration.', '3 → 1, 30 → 90 %, coûts, flexibilité, disponibilité.', '3 → 1 host, 30 → 90 %, costs, flexibility, availability.'],
    [['Dire que la virtualisation rend chaque application plus rapide.', 'Tgoul virtualisation katsra3 l app.', 'Claiming it makes each app faster.']])
];
const c1 = chap('v-intro', 1, ['Chap 1 — Introduction à la virtualisation', 'Fasl 1 — Mo9addima l virtualisation', 'Ch. 1 — Introduction to virtualisation'],
  ['Définition, intérêt (30 % → 90 %), les 4 objectifs, cloisonnement et transparence, historique de 1960 à la virtualisation 3.0, les 6 types de ressources virtualisées et les enjeux en entreprise.', 'Ta3rif, intérêt, 4 objectifs, cloisonnement w transparence, tarikh, 6 anwa3 w enjeux.', 'Definition, benefits, the 4 goals, isolation and transparency, history, the 6 kinds of virtualised resources and business stakes.'], 35, [
    key(['**Virtualisation** = créer une version virtuelle d\'une ressource physique (machine, serveur, réseau, stockage) grâce à une **couche d\'abstraction**.\n**4 objectifs** : optimiser les ressources, réduire les coûts, gagner en flexibilité, réduire les temps d\'arrêt.\n**2 principes** : cloisonnement (isolation) et transparence (rien ne change pour l\'OS invité).', '**Virtualisation** = version virtuelle + couche d\'abstraction. **4 objectifs** w **2 principes** (cloisonnement, transparence).', '**Virtualisation** = virtual version of a physical resource via an **abstraction layer**. **4 goals**, **2 principles** (isolation, transparency).']),
    h(['1. Le problème : deux mondes', '1. L mochkil : jouj 3awalim', '1. The problem: two worlds']),
    p(['Le **matériel** vieillit, tombe en panne ou devient obsolète, alors que le **logiciel** dépend souvent d\'un matériel précis. La virtualisation « **transforme du matériel en logiciel** » : elle simule un système physique sur un système physique réel et permet par exemple d\'exécuter **plusieurs systèmes d\'exploitation sur la même machine**.', 'Matériel kaykhser w kayweli 9dim, w logiciel mrbout b matériel. Virtualisation katred matériel logiciel : bzaf d systèmes f machine wa7da.', 'Hardware ages and fails while software depends on it. Virtualisation "turns hardware into software": several OSes on one machine.']),
    def(['**Définition** : créer une **version virtuelle** d\'un environnement physique (ordinateur, serveur, réseau ou stockage).\n**But** : fournir une **couche d\'abstraction** qui isole les applications et les utilisateurs du matériel réel.\n**Cas le plus courant** : la virtualisation **matérielle**, où plusieurs OS partagent un même ordinateur tout en restant indépendants.', '**Ta3rif** : version virtuelle dyal environnement physique. **Hadaf** : couche d\'abstraction. **L akthar** : virtualisation matérielle.', '**Definition**: a **virtual version** of a physical environment. **Goal**: an **abstraction layer**. **Most common**: hardware virtualisation.']),
    h(['2. Intérêt : de 30 % à 90 %', '2. Intérêt : mn 30 % l 90 %', '2. Benefit: from 30 % to 90 %']),
    table([['Critère', 'Critère', 'Criterion'], ['Avant', '9bel', 'Before'], ['Avec virtualisation', 'B virtualisation', 'With virtualisation']], [
      [['Serveurs', 'Serveurs', 'Servers'], ['3 serveurs physiques : messagerie, web, applis internes', '3 serveurs physiques', '3 physical servers'], ['1 serveur physique qui héberge 3 VMs', '1 serveur, 3 VMs', '1 server, 3 VMs']],
      [['Utilisation', 'Utilisation', 'Usage'], ['~30 % chacun (5 à 15 % en moyenne), le reste est gaspillé', '~30 %', '~30 %'], ['jusqu\'à ~90 % du matériel', '~90 %', 'up to ~90 %']],
      [['Isolation', 'Isolation', 'Isolation'], ['séparés physiquement pour éviter les conflits', 'mfar9in physiquement', 'physically separated'], ['chaque VM isolée et sécurisée', 'kol VM m3azla', 'each VM isolated']]
    ]),
    plain(['Imagine 3 voitures qui roulent chacune avec un seul passager : beaucoup de dépenses pour peu de monde. La virtualisation, c\'est mettre les 3 passagers dans **une seule voiture** — chacun garde sa place (isolation), et on paie un seul plein.', '3 tomobilat kol wa7da b rakib wa7ed. Virtualisation = 3 rokkab f tomobil wa7da, kol wa7ed f blastou.', 'Three cars each with one passenger vs one car with three seats.']),
    h(['3. Les 4 objectifs', '3. 4 objectifs', '3. The 4 goals']),
    table([['Objectif', 'Objectif', 'Goal'], ['Problème sans virtualisation', 'Mochkil', 'Problem'], ['Apport', 'Chno katzid', 'Gain']], [
      [['1. Optimisation des ressources', '1. Optimisation', '1. Resource optimisation'], ['serveurs puissants mais sous-utilisés (5–15 %)', 'serveurs ma mesta3mlinch', 'under-used servers'], ['un serveur héberge plusieurs VMs', 'serveur wa7ed, bzaf d VMs', 'one server, many VMs']],
      [['2. Réduction des coûts', '2. Coûts', '2. Lower costs'], ['espace, énergie, refroidissement, achat et maintenance', 'blassa, kahraba, tbrid, maintenance', 'space, power, cooling, maintenance'], ['moins de machines, gestion centralisée', 'ma9al d machines', 'fewer machines, central management']],
      [['3. Flexibilité commerciale', '3. Flexibilité', '3. Flexibility'], ['acheter et installer un serveur est long et rigide', 'chra serveur twil', 'buying a server is slow'], ['VM créée en quelques minutes, sans matériel ni espace en plus', 'VM f d9ay9', 'VM in minutes']],
      [['4. Réduction des temps d\'arrêt', '4. Temps d\'arrêt', '4. Less downtime'], ['un serveur en panne = tous ses services coupés', 'serveur tay7 = services tay7in', 'one failure = all services down'], ['VMs isolées, migration (à chaud) vers un autre hôte', 'migration à chaud', 'live migration']]
    ]),
    h(['4. Deux principes fondamentaux', '4. Jouj principes', '4. Two core principles']),
    p(['- **Cloisonnement** : chaque système d\'exploitation fonctionne de manière **indépendante** et ne peut **interférer** avec les autres en aucune manière.\n- **Transparence** : fonctionner en mode virtualisé **ne change rien** au fonctionnement de l\'OS et des applications. La transparence implique la **compatibilité** : toute application peut tourner sur un système virtualisé sans modification.', '- **Cloisonnement** : kol OS bou7do.\n- **Transparence** : walou ma kaytbeddel l OS ; compatibilité.', '- **Isolation**: each OS is independent.\n- **Transparency**: nothing changes for the OS; implies compatibility.']),
    quiz('vt-04'),
    h(['5. Historique', '5. Tarikh', '5. History']),
    table([['Date', 'Date', 'Date'], ['Événement', 'Chno w9e3', 'Event']], [
      ['1960', ['IBM partitionne logiquement les **mainframes** en machines virtuelles (une tâche en panne n\'affecte pas les autres)', 'IBM w mainframes', 'IBM partitions mainframes']],
      ['1980–1990', ['Baisse d\'intérêt : l\'architecture **client-serveur** domine', 'Client-serveur', 'Client-server era']],
      ['1999', ['**VMware** virtualise les serveurs **x86**', 'VMware x86', 'VMware on x86']],
      ['2003', ['**Paravirtualisation** avec **Xen**', 'Xen', 'Xen paravirtualisation']],
      ['2005', ['**Intel et AMD** intègrent la virtualisation **matérielle** (VT-x, AMD-V)', 'Intel/AMD', 'Intel/AMD hardware support']],
      ['2007', ['**KVM** (Kernel-based Virtual Machine) intégré au noyau **Linux**', 'KVM', 'KVM in Linux']],
      ['2008', ['Microsoft sort **Hyper-V**', 'Hyper-V', 'Hyper-V']],
      ['2009', ['**Virtualisation 3.0** : automatisation, conteneurs, microservices, orientation **cloud**', 'Virtualisation 3.0', 'Virtualisation 3.0']]
    ]),
    steps(['Virtualisation complète vs paravirtualisation', 'Complète vs para', 'Full vs paravirtualisation'], [
      { t: ['Complète', 'Complète', 'Full'], b: ['L\'OS invité dit « écris A à l\'emplacement X ». L\'hyperviseur **intercepte et traduit** : en réalité c\'est l\'emplacement Y du vrai disque, puis il écrit en Y.', 'Invité ma 3arefch ; hyperviseur kayintercepti w kaytraduisi X → Y.', 'Guest unaware; hypervisor intercepts and maps X → Y.'] },
      { t: ['Paravirtualisation', 'Para', 'Para'], b: ['L\'OS invité **modifié** dit directement « hyperviseur, écris A à ton emplacement virtuel X » : moins de traduction, **plus performant** et plus administrable.', 'Invité mbeddel kayhder direct m3a hyperviseur → asra3.', 'Modified guest asks the hypervisor directly → faster.'] }
    ]),
    tip(['De la virtualisation **au cloud** : le cloud reprend les mêmes principes mais à **l\'échelle globale et automatisée**, avec des ressources **à la demande** accessibles via Internet.', 'Cloud = virtualisation 3la scale kbir w automatisé, à la demande.', 'Cloud = virtualisation at global, automated scale, on demand.']),
    h(['6. Les types de ressources virtualisées', '6. Anwa3 dyal ressources', '6. Kinds of virtualised resources']),
    table([['Type', 'Type', 'Type'], ['Idée', 'Fikra', 'Idea']], [
      [['Serveurs', 'Serveurs', 'Servers'], ['plusieurs serveurs virtuels autonomes et isolés dans un serveur physique', 'bzaf d serveurs virtuels f wa7ed physique', 'many isolated virtual servers in one physical server']],
      [['Stockage', 'Stockage', 'Storage'], ['regrouper des disques (même hétérogènes) en une grande unité virtuelle gérée par logiciel', 'pool dyal disques', 'pool disks into one virtual unit']],
      [['Applications', 'Applications', 'Applications'], ['exécuter une appli dans un environnement isolé, sans toucher à l\'OS, aux fichiers ni au registre (fin des conflits)', 'app m3azla bla ma tbeddel OS', 'isolated apps, no OS changes']],
      [['Postes de travail', 'Postes de travail', 'Desktops'], ['**VDI** (bureaux sur un serveur distant) ou virtualisation **locale** (hyperviseur sur le PC)', 'VDI wla local', 'VDI or local']],
      [['Données', 'Données', 'Data'], ['une couche unifiée : plusieurs sources vues comme une seule base cohérente', 'bzaf d sources = base wa7da', 'many sources seen as one']],
      [['Réseaux', 'Réseaux', 'Networks'], ['réseau logiciel : combiner des réseaux physiques ou en découper un en réseaux virtuels indépendants', 'réseau logiciel', 'software-defined networks']]
    ]),
    h(['7. Enjeux en entreprise', '7. Enjeux', '7. Business stakes']),
    p(['- **Réduction des coûts (−60 %)** : moins de matériel, d\'espace, d\'énergie, de câblage et de personnel.\n- **Sécurité** : cloisonnement, serveur physique invisible pour l\'utilisateur, continuité lors d\'un déplacement de VM, indépendance vis-à-vis de l\'hôte.\n- **Économie d\'énergie (−80 %)** : GreenIT, consolidation, gestion dynamique des ressources.\n- **Tests d\'applications** : environnements créés vite, isolés, reproductibles, restaurables.\n- **Disponibilité des services** : sauvegarde/restauration plus faciles, migration des VMs vers une autre machine en cas de panne.', '- Coûts −60 %\n- Sécurité\n- Énergie −80 %\n- Tests\n- Disponibilité', '- Costs −60 %\n- Security\n- Energy −80 %\n- Testing\n- Availability']),
    exam(['Question type : « Citez et expliquez les deux principes de la virtualisation » → **cloisonnement** + **transparence** (avec compatibilité). Et « citez les 4 objectifs » → optimisation, coûts, flexibilité, temps d\'arrêt.', 'So2al type : 2 principes w 4 objectifs.', 'Typical question: the 2 principles and the 4 goals.']),
    quiz('vt-01', 'vt-03', 'vt-05', 'vt-06')
  ], [
    ['Virtualisation = version virtuelle d\'une ressource physique via une couche d\'abstraction.', 'Virtualisation = version virtuelle + abstraction.', 'Virtualisation = virtual version via an abstraction layer.'],
    ['4 objectifs : optimisation, coûts, flexibilité, temps d\'arrêt.', '4 objectifs.', '4 goals.'],
    ['2 principes : cloisonnement et transparence.', '2 principes.', '2 principles.'],
    ['6 types : serveurs, stockage, applications, postes de travail, données, réseaux.', '6 anwa3.', '6 kinds.']
  ]);

// =====================================================================================
// Chapitre 2 — Fondamentaux : hyperviseurs et modes réseau
// =====================================================================================
setCtx('virtualisation', 'v-fondamentaux');
const q2: Question[] = [
  single('vt-10', 1, ['Le **système invité** (guest) est…', '**Système invité** howa…', 'The **guest system** is…'],
    [['l\'OS installé à l\'intérieur d\'une machine virtuelle', 'OS li f l VM', 'the OS installed inside a VM'], ['l\'OS principal de l\'ordinateur physique', 'OS dyal machine physique', 'the main OS of the physical computer'], ['l\'hyperviseur', 'hyperviseur', 'the hypervisor']], 0,
    ['**Hôte** (host) = l\'OS de la machine physique ; **invité** (guest) = l\'OS **dans** la VM.', 'Host = physique ; guest = f VM.', 'Host = physical OS; guest = OS inside the VM.'],
    [['Ça, c\'est le système **hôte**.', 'Hadak host.', 'That is the **host**.'], ['L\'hyperviseur crée et gère les VMs.', 'Hyperviseur kaygéri VMs.', 'The hypervisor manages VMs.']], ['termes']),
  multi('vt-11', 1, ['Quelles sont les **4 ressources virtuelles indispensables** d\'une VM ?', 'Chno homa **4 ressources** dyal VM ?', 'Which are the **4 essential virtual resources** of a VM?'],
    [['CPU virtuel', 'CPU virtuel', 'virtual CPU'], ['RAM virtuelle', 'RAM virtuelle', 'virtual RAM'], ['Carte réseau virtuelle', 'Carte réseau virtuelle', 'virtual NIC'], ['Disque virtuel', 'Disque virtuel', 'virtual disk'], ['Carte graphique dédiée', 'Carte graphique', 'dedicated GPU']], [0, 1, 2, 3],
    ['Comme une machine physique : **CPU, RAM, carte réseau, disque** — tous virtuels, instanciés depuis les ressources de l\'hôte.', 'CPU, RAM, réseau, disque.', 'CPU, RAM, NIC, disk.'],
    [['Pas dans la liste des 4 indispensables.', 'Machi mn 4.', 'Not one of the 4.']], ['ressources']),
  multi('vt-12', 2, ['Quels sont les **2 rôles majeurs** d\'un hyperviseur (VMM) ?', 'Chno homa **2 rôles** dyal hyperviseur ?', 'Which are the **2 main roles** of a hypervisor (VMM)?'],
    [['Créer les ressources virtuelles propres à chaque VM', 'Tsayb ressources virtuelles l kol VM', 'Create each VM\'s virtual resources'], ['Répartir les ressources physiques entre les VMs', 'Tferre9 ressources physiques', 'Share physical resources among VMs'], ['Installer automatiquement l\'OS invité', 'Tinstalli OS invité', 'Install the guest OS automatically'], ['Remplacer le BIOS de l\'hôte', 'Tbeddel BIOS', 'Replace the host BIOS']], [0, 1],
    ['L\'hyperviseur **crée** le matériel émulé de chaque VM et joue le **chef d\'orchestre** qui **alloue** les ressources (dans des limites fixées). Il **agrège** les ressources dans un pool puis les **alloue**.', 'Tsayb + tferre9 (agrégation → allocation).', 'Create + allocate (aggregate then allocate).'],
    [['C\'est l\'utilisateur qui installe l\'OS invité.', 'User li kayinstalli OS.', 'The user installs the guest OS.'], NO], ['hyperviseur']),
  single('vt-13', 1, ['Un hyperviseur de **type 1** (bare-metal)…', 'Hyperviseur **type 1**…', 'A **type 1** (bare-metal) hypervisor…'],
    [['s\'exécute directement sur le matériel physique', 'kaykhdem direct 3la matériel', 'runs directly on the hardware'], ['s\'installe comme une application sur Windows ou Linux', 'kaytinstalla b7al application', 'installs like an app on an OS'], ['ne peut exécuter qu\'une seule VM', 'VM wa7da', 'runs a single VM only']], 0,
    ['Type 1 = **directement sur le matériel**, meilleures performances et isolation. Ex. : **ESXi, Hyper-V, KVM, Xen/Citrix, Proxmox, Nutanix AHV**.', 'Type 1 = direct 3la matériel.', 'Type 1 = on bare metal.'],
    [['Ça, c\'est le **type 2**.', 'Hadak type 2.', 'That is **type 2**.'], ['Il en exécute plusieurs.', 'Bzaf.', 'It runs many.']], ['types-hyp']),
  multi('vt-14', 2, ['Lesquels sont des hyperviseurs de **type 2** ?', 'Chkoun homa hyperviseurs **type 2** ?', 'Which are **type 2** hypervisors?'],
    [['Oracle VirtualBox', 'VirtualBox', 'VirtualBox'], ['VMware Workstation', 'VMware Workstation', 'VMware Workstation'], ['VMware ESXi', 'ESXi', 'ESXi'], ['Microsoft Hyper-V', 'Hyper-V', 'Hyper-V'], ['Parallels Desktop', 'Parallels', 'Parallels']], [0, 1, 4],
    ['Type 2 (hébergés) : **VirtualBox, VMware Workstation/Player/Fusion, Parallels, QEMU, Virtual PC**. ESXi et Hyper-V sont de **type 1**.', 'Type 2 : VirtualBox, Workstation, Parallels.', 'Type 2: VirtualBox, Workstation, Parallels.'],
    [['ESXi est de type 1 (bare-metal).', 'ESXi type 1.', 'ESXi is type 1.'], ['Hyper-V est de type 1.', 'Hyper-V type 1.', 'Hyper-V is type 1.']], ['types-hyp']),
  num('vt-15', 2, ['Un PC hôte a **16 Go** de RAM. L\'OS hôte garde **4 Go**, les autres applications **2 Go**, l\'hyperviseur de type 2 lui-même **1 Go**. Combien de Go reste-t-il **au maximum** pour toutes les VMs ?', 'Hôte 16 Go. OS 4, applis 2, hyperviseur 1. Ch7al ba9i l VMs ?', 'Host has 16 GB. OS 4, apps 2, hypervisor 1. How many GB at most for VMs?'],
    9, 0, ['16 − 4 (OS) − 2 (applis) − 1 (hyperviseur) = **9 Go**. Avec un type 2, les VMs n\'ont que ce que l\'OS **puis** l\'hyperviseur leur laissent.', '16 − 4 − 2 − 1 = 9.', '16 − 4 − 2 − 1 = 9 GB.'],
    { '11': ['Tu as oublié les autres applications.', 'Nsiti applis.', 'You forgot the other apps.'], '10': ['Tu as oublié la part de l\'hyperviseur.', 'Nsiti hyperviseur.', 'You forgot the hypervisor itself.'], '12': ['L\'OS hôte et l\'hyperviseur consomment aussi.', 'OS w hyperviseur kaykhdmo.', 'OS and hypervisor also consume.'] }, ['type2', 'ressources']),
  single('vt-16', 2, ['Mode réseau où la VM accède à Internet **via l\'IP de l\'hôte**, sans adresse sur le réseau local, avec un DHCP intégré à l\'hyperviseur (mode par défaut) :', 'Mode réseau fin VM katkhrej l Internet b IP dyal hôte, DHCP f hyperviseur (par défaut) :', 'Mode where the VM reaches the Internet **through the host IP**, with the hypervisor\'s DHCP (default):'],
    [['NAT', 'NAT', 'NAT'], ['Bridged (accès par pont)', 'Bridged', 'Bridged'], ['Host-only', 'Host-only', 'Host-only'], ['LAN Segment', 'LAN Segment', 'LAN Segment']], 0,
    ['**NAT** = mode par défaut : Internet oui, mais la VM n\'est pas visible sur le LAN.', 'NAT par défaut.', 'NAT is the default.'],
    [['En bridged, la VM obtient sa **propre IP** sur le LAN.', 'Bridged = IP dyalha f LAN.', 'Bridged gives its own LAN IP.'], ['Host-only : pas d\'Internet.', 'Host-only bla Internet.', 'Host-only: no Internet.'], ['LAN Segment : totalement isolé.', 'Isolé.', 'Fully isolated.']], ['reseau']),
  single('vt-17', 2, ['Quel mode réseau VMware crée un réseau **privé totalement isolé** : les VMs se parlent entre elles, mais **ni avec l\'hôte**, ni avec le LAN, ni Internet ?', 'Ach mn mode : VMs bin3athom ghir, bla hôte bla LAN bla Internet ?', 'Which VMware mode is **fully isolated** (VMs only, no host)?'],
    [['LAN Segment', 'LAN Segment', 'LAN Segment'], ['Host-only', 'Host-only', 'Host-only'], ['NAT', 'NAT', 'NAT']], 0,
    ['**LAN Segment** : VMs ↔ VMs seulement. **Host-only** permet en plus de joindre **l\'hôte**.', 'LAN Segment = VMs ghir.', 'LAN Segment = VMs only.'],
    [['Host-only laisse joindre l\'hôte.', 'Host-only fih hôte.', 'Host-only reaches the host.'], ['NAT donne Internet.', 'NAT fih Internet.', 'NAT gives Internet.']], ['reseau']),
  multi('vt-18', 2, ['**Exigences** pour créer une VM (cours) :', '**Chorot** bach tsayb VM :', '**Requirements** to create a VM:'],
    [['Un processeur qui supporte la virtualisation (Intel VT-x / AMD SVM)', 'CPU fih virtualisation', 'A CPU with virtualisation support'], ['Activer l\'option de virtualisation dans le BIOS', 'Tfa3el virtualisation f BIOS', 'Enable it in the BIOS'], ['2 Go de RAM minimum (4 Go et plus recommandés)', '2 Go min (4+ mzyan)', '2 GB min (4+ recommended)'], ['Une connexion Internet permanente', 'Internet dima', 'A permanent Internet link']], [0, 1, 2],
    ['Machine physique + OS, CPU compatible, option **activée dans le BIOS** (« Intel Virtualization Technology », SVM/VMX), RAM ≥ 2 Go, espace disque = hyperviseur + somme des disques des VMs.', 'CPU, BIOS, RAM, disque.', 'CPU, BIOS, RAM, disk.'],
    [['Internet n\'est pas nécessaire pour faire tourner une VM.', 'Internet machi daroori.', 'Internet is not required.']], ['exigences'])
];
const e2: Exercise[] = [
  ex('vt-x-2', 2, ['Choisir le bon mode réseau', 'Khtar mode réseau', 'Pick the right network mode'],
    ['Pour chaque besoin, donne le mode réseau VMware : a) VM qui doit seulement naviguer sur Internet ; b) serveur web VM accessible par tous les PC du LAN ; c) labo de 3 VMs qui ne doit **jamais** toucher l\'hôte ni le réseau ; d) VM qui doit parler à l\'hôte mais sans Internet.', 'a) Internet ghir ; b) serveur f LAN ; c) 3 VMs m3azlin ; d) hôte bla Internet.', 'a) Internet only; b) web server on the LAN; c) isolated lab; d) host only, no Internet.'],
    [['Qui donne une IP sur le LAN ?', 'Chkoun kay3ti IP f LAN ?', 'Which gives a LAN IP?']],
    [{ t: ['Réponses', 'Jawab', 'Answers'], b: ['a) **NAT** ; b) **Bridged** (la VM a sa propre IP sur le LAN) ; c) **LAN Segment** ; d) **Host-only**.', 'a) NAT ; b) Bridged ; c) LAN Segment ; d) Host-only.', 'a) NAT; b) Bridged; c) LAN Segment; d) Host-only.'] }],
    ['NAT / Bridged / LAN Segment / Host-only.', 'NAT / Bridged / LAN Segment / Host-only.', 'NAT / Bridged / LAN Segment / Host-only.'],
    [['Choisir NAT pour un serveur à rendre accessible au LAN.', 'NAT l serveur.', 'Using NAT for a LAN server.']]),
  ex('vt-x-3', 2, ['Type 1 ou type 2 ?', 'Type 1 wla 2 ?', 'Type 1 or type 2?'],
    ['Compare les hyperviseurs de type 1 et de type 2 (emplacement, performances, isolation, public, 2 exemples chacun).', '9aren type 1 w type 2.', 'Compare type 1 and type 2.'],
    [['Où s\'installe chacun ?', 'Fin kaytinstalla ?', 'Where does each install?']],
    [{ t: ['Type 1 (bare-metal)', 'Type 1', 'Type 1'], b: ['Directement sur le matériel ; meilleures performances et isolation ; datacenters. Ex. : VMware ESXi, Microsoft Hyper-V, KVM, Proxmox.', 'Direct 3la matériel ; datacenter.', 'On hardware; datacenters.'] },
     { t: ['Type 2 (hébergé)', 'Type 2', 'Type 2'], b: ['Sur un OS hôte, comme une application ; plus simple à installer ; performances et isolation moindres (l\'OS consomme aussi) ; usage personnel, tests. Ex. : VirtualBox, VMware Workstation.', 'F OS, b7al app ; tests.', 'On a host OS; personal use, tests.'] }],
    ['Type 1 = sur le matériel (ESXi, Hyper-V) ; type 2 = sur un OS (VirtualBox, Workstation).', 'Type 1 matériel, type 2 OS.', 'Type 1 hardware, type 2 OS.'],
    [['Classer Hyper-V en type 2 parce qu\'il s\'active depuis Windows.', 'Hyper-V machi type 2.', 'Hyper-V is not type 2.']])
];
const c2 = chap('v-fondamentaux', 2, ['Chap 2 — Fondamentaux : hyperviseurs et modes réseau', 'Fasl 2 — Hyperviseurs w modes réseau', 'Ch. 2 — Fundamentals: hypervisors and network modes'],
  ['Terminologie (hôte, invité, VM), les 4 ressources virtuelles, rôles et fonctionnement de l\'hyperviseur, type 1 vs type 2, répartition des ressources, exigences pour créer une VM et les modes réseau VMware (NAT, Bridged, Host-only, LAN Segment, Custom).', 'Termes, ressources, hyperviseur, type 1/2, exigences, modes réseau.', 'Terms, resources, hypervisor roles, type 1 vs 2, requirements, network modes.'], 40, [
    key(['**Hôte** = machine/OS physique ; **invité** = OS dans la VM. L\'**hyperviseur** (VMM) **crée** les ressources virtuelles et **répartit** les ressources physiques.\n**Type 1** : sur le matériel (ESXi, Hyper-V, KVM). **Type 2** : sur un OS (VirtualBox, VMware Workstation).', 'Host / guest, hyperviseur, type 1 vs type 2.', 'Host / guest, hypervisor, type 1 vs type 2.']),
    h(['1. Cas d\'usage', '1. Cas d\'usage', '1. Use cases']),
    p(['- **Consolidation** de serveurs obsolètes sur un seul matériel moderne ;\n- **Tests et développement** isolés, sans toucher la production ;\n- **Télétravail sécurisé** avec des postes virtuels ;\n- **Extensions temporaires** (événement) puis suppression ;\n- **Reprise après sinistre** : restauration immédiate d\'une VM depuis une sauvegarde.', '- Consolidation\n- Tests\n- Télétravail\n- Extensions\n- Reprise après sinistre', '- Consolidation\n- Testing\n- Remote work\n- Temporary scale-out\n- Disaster recovery']),
    h(['2. Terminologie', '2. Mots', '2. Terminology']),
    table([['Terme', 'Kelma', 'Term'], ['Sens', 'Ma3na', 'Meaning']], [
      [['Machine hôte', 'Machine hôte', 'Host machine'], ['machine physique qui héberge une ou plusieurs VMs', 'machine physique', 'physical machine']],
      [['Système hôte (host)', 'Host', 'Host OS'], ['OS principal de l\'ordinateur physique', 'OS dyal physique', 'main OS of the physical machine']],
      [['Machine virtuelle (VM)', 'VM', 'VM'], ['ordinateur virtuel déployé sur la machine physique', 'PC virtuel', 'virtual computer']],
      [['Système invité (guest)', 'Guest', 'Guest OS'], ['OS installé dans la VM', 'OS f VM', 'OS inside the VM']],
      [['Hyperviseur (VMM)', 'Hyperviseur', 'Hypervisor (VMM)'], ['plateforme qui crée et gère les VMs et leurs ressources', 'kaygéri VMs', 'creates and manages VMs']]
    ]),
    p(['Une machine physique a **4 ressources** : CPU, RAM, carte réseau, disque. Une VM a les **4 mêmes, en virtuel**, instanciées à partir des ressources de l\'hôte.', '4 ressources : CPU, RAM, réseau, disque — virtuels f VM.', '4 resources: CPU, RAM, NIC, disk — virtual in a VM.']),
    h(['3. L\'hyperviseur', '3. Hyperviseur', '3. The hypervisor']),
    steps(['Fonctionnement', 'Kifach kaykhdem', 'How it works'], [
      { t: ['Rôle 1 — Créer', 'Rôle 1 — Tsayb', 'Role 1 — Create'], b: ['Il émule pour chaque VM un CPU, de la mémoire, du stockage, une carte réseau… La VM **ne sait pas** qu\'elle est virtuelle : elle ne se sert pas directement chez l\'hôte.', 'Kaysayb matériel virtuel ; VM ma 3arfach.', 'Emulates hardware; the VM is unaware.'] },
      { t: ['Rôle 2 — Répartir', 'Rôle 2 — Tferre9', 'Role 2 — Allocate'], b: ['« Chef d\'orchestre » : il donne à chaque VM ce dont elle a besoin, au bon moment, dans les limites fixées.', 'Chef d\'orchestre.', 'Conductor within set limits.'] },
      { t: ['Agrégation → allocation', 'Agrégation → allocation', 'Aggregate → allocate'], b: ['Il **regroupe** RAM, cycles CPU, stockage et bande passante dans un **pool**, puis **alloue** une part définie à chaque VM selon sa configuration.', 'Pool, mn b3d kol VM 7a99ha.', 'Pool, then a defined share per VM.'] }
    ]),
    table([['Critère', 'Critère', 'Criterion'], ['Type 1 (bare-metal)', 'Type 1', 'Type 1'], ['Type 2 (hébergé)', 'Type 2', 'Type 2']], [
      [['Où ?', 'Fin ?', 'Where?'], ['directement sur le matériel', 'direct 3la matériel', 'on the hardware'], ['sur un OS hôte, comme une application', 'f OS b7al app', 'on a host OS']],
      [['Performances / isolation', 'Performances', 'Performance'], ['meilleures', 'a7san', 'better'], ['légèrement inférieures (l\'OS consomme aussi)', '9el', 'slightly lower']],
      [['Installation', 'Installation', 'Setup'], ['plus complexe', 'S3iba', 'harder'], ['facile ; plusieurs type 2 peuvent coexister', 'sahla', 'easy']],
      [['Exemples', 'Amthila', 'Examples'], ['ESXi, Hyper-V, KVM, Citrix Hypervisor (Xen), Oracle VM Server, Nutanix AHV, RHV, Proxmox', 'ESXi, Hyper-V, KVM, Proxmox', 'ESXi, Hyper-V, KVM, Proxmox'], ['VirtualBox, VMware Workstation / Player / Fusion, Parallels, QEMU, Virtual PC', 'VirtualBox, Workstation', 'VirtualBox, Workstation']]
    ]),
    trap(['**Hyper-V** s\'active depuis Windows mais c\'est bien un **type 1** : une fois le rôle installé, il passe **sous** Windows, directement sur le matériel.', 'Hyper-V = type 1 wakha kaytfa3el mn Windows.', 'Hyper-V is type 1 even though you enable it from Windows.']),
    h(['4. Type 2 : qui reçoit quoi ?', '4. Type 2 : chkoun kayakhod chno ?', '4. Type 2: who gets what?']),
    p(['L\'OS hôte se sert d\'abord ; le reste est partagé entre les applications, **dont** l\'hyperviseur. L\'hyperviseur garde une part pour lui et répartit le reste entre les VMs, qui **ne peuvent pas** dépasser ce qu\'on leur donne. Un type 2 n\'a **aucune priorité** sur les ressources : il peut se retrouver à court.', 'OS lowel, mn b3d applis w hyperviseur, mn b3d VMs.', 'Host OS first, then apps incl. the hypervisor, then VMs.']),
    quiz('vt-15'),
    h(['5. Exigences pour créer une VM', '5. Chorot', '5. Requirements']),
    p(['1. Une machine physique avec un OS ;\n2. un processeur qui supporte la virtualisation (Intel/AMD récent) ;\n3. l\'option **activée dans le BIOS** (« Intel Virtualization Technology », SVM ou VMX) ;\n4. **2 Go** de RAM minimum, **4 Go et +** recommandés ;\n5. un espace disque = hyperviseur + somme des disques des VMs.', '1. Machine + OS ; 2. CPU ; 3. BIOS ; 4. RAM ; 5. Disque.', '1. Machine + OS; 2. CPU; 3. BIOS; 4. RAM; 5. Disk.']),
    trap(['Message « **VT-x is disabled in the BIOS** » ? Redémarre, entre dans le BIOS → Configuration système → active **Virtualization Technology**.', 'VT-x disabled → BIOS → Virtualization Technology.', '"VT-x is disabled" → enable it in the BIOS.']),
    h(['6. Modes réseau (VMware Workstation)', '6. Modes réseau', '6. Network modes']),
    table([['Mode', 'Mode', 'Mode'], ['Internet', 'Internet', 'Internet'], ['LAN physique', 'LAN', 'LAN'], ['Hôte', 'Hôte', 'Host'], ['Entre VMs', 'Bin VMs', 'VM ↔ VM'], ['Idée', 'Fikra', 'Idea']], [
      [['**NAT** (défaut)', 'NAT', 'NAT'], '✅', '❌', '✅', '✅', ['via l\'IP de l\'hôte, DHCP de l\'hyperviseur', 'b IP dyal hôte', 'through host IP']],
      [['**Bridged**', 'Bridged', 'Bridged'], '✅', '✅', '✅', '✅', ['la VM est une machine du LAN, avec sa propre IP (DHCP du réseau)', 'IP dyalha f LAN', 'own LAN IP']],
      [['**Host-only**', 'Host-only', 'Host-only'], '❌', '❌', '✅', '✅', ['réseau privé VM ↔ hôte', 'VM ↔ hôte', 'VM ↔ host']],
      [['**LAN Segment**', 'LAN Segment', 'LAN Segment'], '❌', '❌', '❌', '✅', ['réseau totalement isolé', 'm3azel', 'fully isolated']],
      [['**Custom (VMnetX)**', 'Custom', 'Custom'], '—', '—', '—', '✅', ['réseau virtuel choisi ; chaque VMnet = un commutateur virtuel', 'VMnet = switch', 'each VMnet = a virtual switch']]
    ]),
    exam(['Question type : « Quel mode pour rendre un serveur web VM accessible depuis tout le LAN ? » → **Bridged** (accès par pont).', 'Serveur f LAN → Bridged.', 'Web server on the LAN → Bridged.']),
    quiz('vt-13', 'vt-14', 'vt-16', 'vt-17')
  ], [
    ['Hôte = physique ; invité = OS dans la VM ; hyperviseur = crée + répartit.', 'Host, guest, hyperviseur.', 'Host, guest, hypervisor.'],
    ['Type 1 sur le matériel (ESXi, Hyper-V, KVM) ; type 2 sur un OS (VirtualBox, Workstation).', 'Type 1 / type 2.', 'Type 1 / type 2.'],
    ['Activer VT-x / SVM dans le BIOS ; RAM ≥ 2 Go.', 'BIOS + RAM.', 'BIOS + RAM.'],
    ['NAT (défaut), Bridged (IP sur le LAN), Host-only (hôte), LAN Segment (isolé), Custom (VMnet).', 'Modes réseau.', 'Network modes.']
  ]);

// =====================================================================================
// TP1 — VirtualBox
// =====================================================================================
setCtx('virtualisation', 'v-tp1');
const q3: Question[] = [
  single('vt-20', 1, ['Format **natif** des disques virtuels de VirtualBox :', 'Format **natif** dyal disques f VirtualBox :', 'VirtualBox **native** disk format:'],
    [['VDI', 'VDI', 'VDI'], ['VMDK', 'VMDK', 'VMDK'], ['VHDX', 'VHDX', 'VHDX']], 0,
    ['**VDI** = VirtualBox Disk Image. VMDK est le format VMware, VHD/VHDX celui de Hyper-V.', 'VDI = VirtualBox.', 'VDI = VirtualBox.'],
    [['VMDK = VMware.', 'VMDK = VMware.', 'VMDK = VMware.'], ['VHDX = Hyper-V.', 'VHDX = Hyper-V.', 'VHDX = Hyper-V.']], ['disque']),
  single('vt-21', 2, ['Un disque à **allocation dynamique**…', 'Disque **dynamique**…', 'A **dynamically allocated** disk…'],
    [['démarre petit et grossit au fur et à mesure jusqu\'à la taille maximale', 'kaybda sghir w kaykber', 'starts small and grows up to the max'], ['occupe tout de suite sa taille maximale', 'kayakhod kolchi mn lowel', 'takes its full size at once'], ['ne peut pas dépasser 10 Go', 'ma ifoutch 10 Go', 'cannot exceed 10 GB']], 0,
    ['Dynamique = grossit selon les données écrites. **Taille fixe** = toute la capacité réservée dès la création.', 'Dynamique kaykber ; fixe kolchi mn lowel.', 'Dynamic grows; fixed reserves all.'],
    [['Ça, c\'est la **taille fixe**.', 'Hadi fixe.', 'That is **fixed size**.'], NO], ['disque']),
  multi('vt-22', 2, ['À propos de l\'**export** d\'une VM VirtualBox :', 'Chno s7i7 3la **export** ?', 'About **exporting** a VM:'],
    [['Il produit un fichier standard OVF ou OVA', 'Kaykhrej OVF wla OVA', 'It produces a standard OVF/OVA file'], ['Le fichier peut être importé dans d\'autres plateformes de virtualisation', 'Y9der ytimporta f plateformes khrin', 'It can be imported into other platforms'], ['Il se fait VM allumée', 'VM ch3ela', 'It is done with the VM running'], ['Il crée un clone lié', 'Clone lié', 'It creates a linked clone']], [0, 1],
    ['Exporter (Fichier → Exporter un appareil virtuel), **VM éteinte** : OVF (Open Virtualization Format) / OVA (Open Virtual Appliance) → partage et transfert entre plateformes.', 'OVF/OVA, VM tafya.', 'OVF/OVA, VM powered off.'],
    [['On ferme la VM avant d\'exporter.', 'Sedd VM 9bel.', 'Power off first.'], ['Le clone lié vient du menu Cloner.', 'Clone lié = Cloner.', 'Linked clone is in Clone.']], ['export']),
  single('vt-23', 2, ['**Clonage lié** (linked clone) :', '**Clone lié** :', '**Linked clone**:'],
    [['la nouvelle VM partage les disques de la VM d\'origine', 'VM jdida katpartagi disques m3a l asliya', 'the new VM shares the original\'s disks'], ['tous les fichiers sont dupliqués de façon indépendante', 'kolchi mkopié bou7do', 'all files are duplicated independently'], ['c\'est un fichier OVA', 'OVA', 'it is an OVA file']], 0,
    ['**Complet** = tout dupliqué, indépendant. **Lié** = partage les disques de la VM d\'origine (rapide, léger, mais dépendant).', 'Complet indépendant ; lié partagé.', 'Full = independent; linked = shared disks.'],
    [['Ça, c\'est le clonage **complet**.', 'Hadak complet.', 'That is a **full** clone.'], ['OVA = export.', 'OVA = export.', 'OVA = export.']], ['clone']),
  cmd('vt-24', 2, ['Commande pour afficher l\'adresse **IP** et **MAC** de la VM Ubuntu :', 'Commande bach tchouf IP w MAC f Ubuntu :', 'Command to show the Ubuntu VM IP and MAC:'],
    ['ip address show', 'ip a', 'ip addr', 'ip addr show', 'ip address'],
    ['`ip address show` (raccourci `ip a`). Sur l\'hôte Windows : `ipconfig`.', 'ip a ; f Windows ipconfig.', '`ip a`; on Windows `ipconfig`.'],
    { 'ipconfig': ['`ipconfig` est la commande **Windows** (hôte).', 'ipconfig = Windows.', '`ipconfig` is Windows.'], 'ifconfig': ['Ancienne commande, pas celle du TP.', '9dima.', 'Legacy, not the lab command.'] }, ['reseau']),
  cmd('vt-25', 3, ['Monte le dossier partagé VirtualBox nommé `partage` sur `/home/Partage` (en root) :', 'Monti dossier partagé `partage` f `/home/Partage` :', 'Mount the shared folder `partage` on `/home/Partage`:'],
    ['mount -t vboxsf partage /home/Partage', 'sudo mount -t vboxsf partage /home/Partage'],
    ['`mount -t vboxsf NOM_PARTAGE POINT_MONTAGE`, après avoir installé les **additions invité** et créé le répertoire.', 'mount -t vboxsf nom point.', '`mount -t vboxsf NAME MOUNTPOINT`.'],
    { 'mount partage /home/Partage': ['Il faut préciser le type `-t vboxsf`.', 'Khass -t vboxsf.', 'Type `-t vboxsf` is required.'], 'mount -t vboxsf /home/Partage partage': ['Ordre : nom du partage **puis** point de montage.', 'Nom 9bel point.', 'Share name first.'] }, ['partage']),
  order('vt-26', 2, ['Installer et tester Apache dans la VM Ubuntu :', 'Installer Apache w test :', 'Install and test Apache:'],
    ['sudo apt update', 'sudo apt install apache2', 'sudo service apache2 status', 'Ouvrir http://127.0.0.1 dans la VM', 'Passer la carte en « Accès par pont » et ouvrir http://IP_de_la_VM depuis l\'hôte'],
    ['Mettre à jour, installer, vérifier le service, tester en local, puis rendre le serveur accessible sur le LAN avec le mode **pont (bridged)**.', 'update, install, status, 127.0.0.1, bridged.', 'update, install, status, localhost, bridged.'], ['apache']),
  single('vt-27', 2, ['Deux VMs clonées ont la **même adresse MAC** (conflit niveau 2). Solution du TP :', 'Jouj VMs b nefs MAC. 7al :', 'Two clones have the **same MAC**. Fix:'],
    [['VM éteinte : Configuration → Réseau → Avancé → générer une adresse MAC aléatoire', 'VM tafya : Réseau → Avancé → MAC aléatoire', 'Power off: Network → Advanced → random MAC'], ['Changer l\'adresse IP', 'Beddel IP', 'Change the IP'], ['Remplacer la carte réseau physique', 'Beddel carte physique', 'Replace the physical NIC']], 0,
    ['Le conflit est de **niveau 2** (MAC). VirtualBox permet de régénérer une MAC (changement logiciel ; la MAC physique, elle, est gravée).', 'MAC = niveau 2 ; régénérer.', 'Layer-2 conflict: regenerate the MAC.'],
    [['L\'IP est de niveau 3, le conflit reste.', 'IP niveau 3.', 'IP is layer 3.'], NO], ['reseau'])
];
const e3: Exercise[] = [
  ex('vt-x-4', 3, ['Hôte et VM sur le même réseau ?', 'Hôte w VM f nefs réseau ?', 'Same network?'],
    ['Hôte Windows : `192.168.1.25/24`. VM en NAT : `10.0.2.15/24`. a) Adresse réseau et broadcast de chacune. b) Sont-elles sur le même réseau ? c) Que faire pour que la VM soit sur le réseau de l\'hôte ?', 'Hôte 192.168.1.25/24, VM 10.0.2.15/24. Réseau, broadcast, nefs réseau ?', 'Host 192.168.1.25/24, VM 10.0.2.15/24. Network, broadcast, same network?'],
    [['/24 = masque 255.255.255.0 : on garde les 3 premiers octets.', '/24 = 3 octets.', '/24 keeps 3 bytes.']],
    [{ t: ['a) Calcul', 'a) 7sab', 'a) Compute'], b: ['Hôte : réseau **192.168.1.0**, broadcast **192.168.1.255**. VM : réseau **10.0.2.0**, broadcast **10.0.2.255**.', 'Hôte 192.168.1.0/255 ; VM 10.0.2.0/255.', 'Host 192.168.1.0/.255; VM 10.0.2.0/.255.'] },
     { t: ['b) Même réseau ?', 'b) Nefs réseau ?', 'b) Same?'], b: ['**Non** : adresses réseau différentes. En NAT, la VM est derrière l\'hôte (réseau privé de l\'hyperviseur) ; elle sort vers Internet mais n\'est pas joignable directement depuis le LAN.', 'La : NAT.', 'No: NAT.'] },
     { t: ['c) Solution', 'c) 7al', 'c) Fix'], b: ['Passer la carte en **Accès par pont (bridged)** : la VM obtient une IP en 192.168.1.x via le DHCP du réseau, et `ping` fonctionne dans les deux sens.', 'Bridged → 192.168.1.x.', 'Bridged → 192.168.1.x.'] }],
    ['Réseaux différents (192.168.1.0 vs 10.0.2.0) ; passer en bridged.', 'Mkhtalfin ; bridged.', 'Different; use bridged.'],
    [['Comparer seulement le dernier octet.', 'Tchouf ghir akhir octet.', 'Comparing only the last byte.']])
];
const c3 = chap('v-tp1', 3, ['TP1 — Hyperviseur de type 2 : VirtualBox', 'TP1 — VirtualBox', 'Lab 1 — Type 2 hypervisor: VirtualBox'],
  ['Créer la VM Lab1 (Ubuntu, 2 Go, VDI 10 Go), disque dynamique ou fixe, NAT vs pont, installation, export OVF/OVA, clone complet ou lié, adresses IP/MAC, dossier partagé (vboxsf) et serveur Apache accessible depuis le LAN.', 'Lab1, VDI, NAT/pont, export, clone, IP/MAC, partage, Apache.', 'Lab1, VDI, NAT/bridged, export, clone, IP/MAC, shared folder, Apache.'], 40, [
    key(['VDI = format VirtualBox. Dynamique = grossit ; fixe = réservé d\'avance.\n**Export** = OVF/OVA (VM éteinte) ; **clone** complet (indépendant) ou lié (disques partagés).\nNAT pour naviguer ; **pont** pour un serveur accessible du LAN.', 'VDI, export OVF/OVA, clone, NAT vs pont.', 'VDI, OVF/OVA, clones, NAT vs bridged.']),
    h(['Manip 1–2 — Créer et configurer la VM', 'Manip 1–2 — Tsayb VM', 'Steps 1–2 — Create and configure']),
    table([['Paramètre', 'Paramètre', 'Setting'], ['Valeur du TP', 'Valeur', 'Value']], [
      [['Nom', 'Smiya', 'Name'], 'Lab1'], [['Type / version', 'Type', 'Type'], 'Linux / Ubuntu (64-bit)'], ['RAM', ['≥ 2048 Mo (prise sur l\'hôte pendant l\'exécution)', '≥ 2048 Mo', '≥ 2048 MB']],
      [['Disque', 'Disque', 'Disk'], ['VDI, 10 Go, dynamique ou fixe', 'VDI 10 Go', 'VDI 10 GB']], [['Stockage', 'Stockage', 'Storage'], ['ISO ubuntu-20.10-desktop-amd64 dans le lecteur CD du contrôleur IDE', 'ISO f CD', 'ISO in the CD drive']],
      [['Réseau', 'Réseau', 'Network'], ['Carte 1 activée, NAT (pont pour un serveur)', 'NAT', 'NAT (bridged for a server)']]
    ]),
    h(['Manip 4 — Exporter, cloner, copier', 'Manip 4 — Export, clone, copie', 'Step 4 — Export, clone, copy']),
    table([['Méthode', 'Méthode', 'Method'], ['Résultat', 'Natija', 'Result'], ['Usage', 'Isti3mal', 'Use']], [
      [['Exporter', 'Exporter', 'Export'], ['fichier **OVF / OVA** standard (disques + configuration)', 'OVF/OVA', 'OVF/OVA'], ['partager, changer de plateforme', 'partage', 'share, move platforms']],
      [['Cloner — complet', 'Clone complet', 'Full clone'], ['copie indépendante de tous les fichiers', 'copie kamla', 'independent copy'], ['tests, développement', 'tests', 'tests']],
      [['Cloner — lié', 'Clone lié', 'Linked clone'], ['partage les disques de l\'original', 'disques mpartagin', 'shares disks'], ['rapide et léger', 'sri3', 'fast, light']],
      [['Copier / coller', 'Copier/coller', 'Copy/paste'], ['copie manuelle des fichiers', 'copie b yed', 'manual copy'], ['risqué : chemins à corriger', 'khater', 'error-prone']]
    ]),
    h(['Manip 5 — Réseau', 'Manip 5 — Réseau', 'Step 5 — Network']),
    code('ip address show        # dans la VM : MAC (link/ether), IP, masque\nipconfig               # sur l\'hôte Windows\nping 192.168.1.25      # tester la connectivité', 'bash'),
    quiz('vt-24', 'vt-27'),
    h(['Manip 6 — Dossier partagé', 'Manip 6 — Dossier partagé', 'Step 6 — Shared folder']),
    code('# 1) Configuration → Dossiers partagés → + (nom : partage)\n# 2) Périphériques → Insérer l\'image CD des additions invité\nsudo su\nmkdir -p /home/Partage\nmount -t vboxsf partage /home/Partage', 'bash'),
    h(['Manip 7 — Serveur web Apache', 'Manip 7 — Apache', 'Step 7 — Apache web server']),
    code('sudo apt update\nsudo apt install apache2\nsudo service apache2 status\n# navigateur de la VM : http://127.0.0.1\n# carte en « Accès par pont » (mode promiscuité autorisé, câble branché)\n# depuis l\'hôte : http://IP_DU_SERVEUR', 'bash'),
    trap(['Depuis une autre machine, on tape l\'**IP du serveur**, pas `127.0.0.1` ni `localhost` (qui désignent toujours la machine elle-même).', 'Mn machine khra : IP dyal serveur, machi 127.0.0.1.', 'From another machine use the server IP, not localhost.']),
    quiz('vt-20', 'vt-21', 'vt-22', 'vt-23', 'vt-25', 'vt-26')
  ], [
    ['VDI ; disque dynamique (grossit) ou fixe (réservé).', 'VDI.', 'VDI.'],
    ['Export = OVF/OVA ; clone complet ou lié.', 'Export, clone.', 'Export, clone.'],
    ['`ip a` dans la VM, `ipconfig` sur Windows ; MAC en double → MAC aléatoire.', 'ip a / ipconfig.', 'ip a / ipconfig.'],
    ['`mount -t vboxsf partage /home/Partage` ; Apache visible du LAN en mode pont.', 'vboxsf, pont.', 'vboxsf, bridged.']
  ]);

// =====================================================================================
// TP2 — VMware Workstation
// =====================================================================================
setCtx('virtualisation', 'v-tp2');
const q4: Question[] = [
  single('vt-30', 1, ['Extension des disques virtuels **VMware** :', 'Extension dyal disques **VMware** :', '**VMware** virtual disk extension:'],
    [['.vmdk (Virtual Machine DisK)', '.vmdk', '.vmdk'], ['.vdi', '.vdi', '.vdi'], ['.iso', '.iso', '.iso']], 0,
    ['**VMDK** = Virtual Machine DisK. `.vdi` = VirtualBox ; `.iso` = image d\'installation.', 'VMDK = VMware.', 'VMDK = VMware.'],
    [['.vdi = VirtualBox.', 'VirtualBox.', 'VirtualBox.'], ['.iso = image CD/DVD.', 'ISO = CD.', 'ISO = CD image.']], ['disque']),
  single('vt-31', 2, ['Un **snapshot** capture…', '**Snapshot** kayched…', 'A **snapshot** captures…'],
    [['l\'état complet de la VM : mémoire, paramètres et disques virtuels', 'état kaml : mémoire, paramètres, disques', 'the full state: memory, settings and disks'], ['seulement les fichiers de l\'utilisateur', 'ghir fichiers', 'user files only'], ['une copie OVF exportable', 'OVF', 'an OVF copy']], 0,
    ['Un snapshot = **point de restauration** : à partir de là, les changements vont dans un **fichier séparé**, l\'état initial est préservé. On peut revenir (**Go To**), consolider ou supprimer.', 'Point de restauration.', 'A restore point.'],
    [['Il prend tout l\'état de la VM.', 'Kolchi.', 'Whole VM state.'], ['Ça, c\'est l\'export.', 'Hadak export.', 'That is export.']], ['snapshot']),
  order('vt-32', 2, ['Tester un snapshot comme dans le TP :', 'Test snapshot b7al TP :', 'Test a snapshot like in the lab:'],
    ['Créer un dossier sur le bureau', 'Snapshot Manager → Take Snapshot', 'Supprimer le dossier', 'Sélectionner le snapshot → Go To', 'Constater que le dossier est revenu'],
    ['État mémorisé **avant** la suppression → « Go To » ramène la VM à cet état : le dossier réapparaît.', 'Snapshot 9bel, Go To mn b3d.', 'Snapshot before, Go To after.'], ['snapshot']),
  single('vt-33', 2, ['« Allocate all disk space now » signifie…', '« Allocate all disk space now » ma3nah…', '"Allocate all disk space now" means…'],
    [['réserver tout de suite les 20 Go sur l\'hôte', 'tréservi 20 Go daba', 'reserve all 20 GB now'], ['découper le disque en plusieurs fichiers', 'tfer9 disque', 'split the disk'], ['utiliser un disque physique', 'disque physique', 'use a physical disk']], 0,
    ['Sinon l\'espace est alloué **au fur et à mesure** jusqu\'à 20 Go. « Split into multiple files » est une autre option (stockage en plusieurs fichiers).', 'Kolchi daba wla chwiya b chwiya.', 'All now vs on demand.'],
    [['Ça, c\'est « Split virtual disk into multiple files ».', 'Split.', 'That is split.'], ['Ça, c\'est « Use a physical disk ».', 'Physical disk.', 'That is physical disk.']], ['disque']),
  multi('vt-34', 2, ['Dans l\'assistant **Custom**, VMware propose comme types de disque virtuel :', 'Types dyal disque f Custom :', 'Virtual disk types offered in Custom:'],
    [['IDE', 'IDE', 'IDE'], ['SCSI', 'SCSI', 'SCSI'], ['SATA', 'SATA', 'SATA'], ['NVMe', 'NVMe', 'NVMe'], ['VDI', 'VDI', 'VDI']], [0, 1, 2, 3],
    ['IDE, SCSI, SATA, NVMe = types de **connectique**. Contrôleurs SCSI : BusLogic, LSI Logic (meilleures perfs), LSI Logic SAS (série).', 'IDE, SCSI, SATA, NVMe.', 'IDE, SCSI, SATA, NVMe.'],
    [['VDI est un **format de fichier** VirtualBox.', 'VDI = format VirtualBox.', 'VDI is a VirtualBox file format.']], ['disque']),
  single('vt-35', 1, ['Le TP2 crée la VM **Lab2** avec…', 'TP2 Lab2 b…', 'Lab 2 VM settings:'],
    [['Ubuntu 64-bit, 4 Go de RAM, disque de 20 Go, réseau bridged', 'Ubuntu, 4 Go, 20 Go, bridged', 'Ubuntu, 4 GB, 20 GB, bridged'], ['Ubuntu, 2 Go, 10 Go, NAT', '2 Go, 10 Go, NAT', '2 GB, 10 GB, NAT'], ['Windows, 1 Go, 10 Go, host-only', 'Windows, 1 Go', 'Windows, 1 GB']], 0,
    ['Lab2 : Linux/Ubuntu 64-bit, **4 Go** de RAM, **20 Go** (minimum recommandé par VMware pour Ubuntu), réseau **bridged**.', '4 Go, 20 Go, bridged.', '4 GB, 20 GB, bridged.'],
    [['Ça ressemble au TP1 (VirtualBox).', 'Hadak TP1.', 'That is lab 1.'], NO], ['config'])
];
const c4 = chap('v-tp2', 4, ['TP2 — Hyperviseur de type 2 : VMware Workstation', 'TP2 — VMware Workstation', 'Lab 2 — Type 2 hypervisor: VMware Workstation'],
  ['Installation, assistant Custom (compatibilité matérielle, ISO, Lab2 4 Go / 20 Go), modes réseau, contrôleurs SCSI et types de disque, fichiers .vmdk, allocation et découpage, clonage et snapshots.', 'Installation, Custom, réseau, SCSI, VMDK, clone, snapshots.', 'Install, Custom wizard, network, SCSI, VMDK, clone, snapshots.'], 35, [
    key(['VMware Workstation Pro = type 2. Disques **.vmdk**. Snapshot = point de restauration (mémoire + paramètres + disques). Clone : VM → Manage → Clone.', 'Workstation, VMDK, snapshot, clone.', 'Workstation, VMDK, snapshot, clone.']),
    h(['Assistant « Custom » pas à pas', 'Assistant Custom', 'Custom wizard']),
    steps(null, [
      { t: ['Compatibilité matérielle', 'Compatibilité', 'Hardware compatibility'], b: ['Détermine le matériel virtuel disponible : BIOS/EFI, emplacements PCI, nombre max de processeurs, mémoire max…', 'Matériel virtuel disponible.', 'Which virtual hardware is available.'] },
      { t: ['Système à installer', 'OS', 'Guest OS'], b: ['Disque physique, **fichier ISO**, ou « I will install the operating system later ».', 'Disc, ISO wla later.', 'Disc, ISO, or later.'] },
      { t: ['Lab2', 'Lab2', 'Lab2'], b: ['Linux / Ubuntu 64-bit, **4 Go** RAM, **20 Go** disque. Ne pas dépasser les capacités de l\'hôte (VMware prévient).', 'Ubuntu, 4 Go, 20 Go.', 'Ubuntu, 4 GB, 20 GB.'] },
      { t: ['Réseau', 'Réseau', 'Network'], b: ['Bridged (sa propre IP sur le réseau externe), NAT (IP de l\'hôte), Host-only (réseau privé avec l\'hôte), ou pas de réseau. TP : **bridged**.', 'Bridged f TP.', 'Bridged in the lab.'] },
      { t: ['Contrôleur SCSI', 'SCSI', 'SCSI'], b: ['BusLogic (parallèle), **LSI Logic** (parallèle, meilleures performances et compatibilité), LSI Logic SAS (série).', 'LSI Logic a7san.', 'LSI Logic performs best.'] },
      { t: ['Type et disque', 'Disque', 'Disk'], b: ['IDE / SCSI / SATA / NVMe ; créer un nouveau disque, réutiliser un existant ou un disque physique ; tout allouer maintenant ou au fur et à mesure ; un seul fichier ou découpé.', 'Type, nouveau, allocation, split.', 'Type, new disk, allocation, split.'] },
      { t: ['Récapitulatif', 'Résumé', 'Summary'], b: ['« Customize Hardware… » pour corriger ; plus tard : VM → Settings (certains changements exigent la VM éteinte).', 'Customize Hardware.', 'Customize Hardware.'] }
    ]),
    h(['Snapshots', 'Snapshots', 'Snapshots']),
    p(['Le snapshot enregistre **mémoire + paramètres + état des .vmdk**. Ensuite, tout ce qui change est écrit dans un **autre fichier**. Utile avant une opération risquée : si tout va bien on **consolide**, sinon on **supprime** et on revient. Plusieurs snapshots peuvent s\'enchaîner ; le **Snapshot Manager** permet de les garder, cloner ou supprimer.', 'Snapshot = point de retour ; consolider wla supprimer.', 'Snapshot = return point; consolidate or delete.']),
    tip(['Snapshot ≠ sauvegarde : il dépend des disques de la VM. Pour une vraie copie indépendante, on **clone** ou on **exporte**.', 'Snapshot machi backup.', 'A snapshot is not a backup.']),
    quiz('vt-30', 'vt-31', 'vt-32', 'vt-33', 'vt-34', 'vt-35')
  ], [
    ['Disques .vmdk ; LSI Logic = meilleur contrôleur SCSI.', 'VMDK, LSI Logic.', 'VMDK, LSI Logic.'],
    ['Lab2 : Ubuntu 64-bit, 4 Go, 20 Go, bridged.', 'Lab2.', 'Lab2.'],
    ['Snapshot = mémoire + paramètres + disques ; Go To pour revenir.', 'Snapshot.', 'Snapshot.']
  ]);

// =====================================================================================
// TP3 — VMware vSphere ESXi
// =====================================================================================
setCtx('virtualisation', 'v-tp3');
const q5: Question[] = [
  single('vt-40', 1, ['RAM **minimum** pour installer ESXi :', 'RAM **minimum** l ESXi :', '**Minimum** RAM for ESXi:'],
    [['4 096 Mo (4 Go)', '4 Go', '4 GB'], ['1 Go', '1 Go', '1 GB'], ['16 Go', '16 Go', '16 GB']], 0,
    ['Impossible d\'installer ESXi avec moins de **4 096 Mo**. En production, souvent une centaine de Go.', '4 Go min.', '4 GB min.'],
    [['Trop peu.', 'Ghir chwiya.', 'Too little.'], ['Recommandé pour la prod, pas le minimum.', 'Machi minimum.', 'Not the minimum.']], ['prerequis']),
  single('vt-41', 2, ['Pourquoi installe-t-on ESXi **dans une VM** (Workstation/VirtualBox) au TP ?', '3lach ESXi f VM f TP ?', 'Why install ESXi **inside a VM** in the lab?'],
    [['Parce qu\'ESXi efface tout le disque sur lequel il s\'installe', 'ESXi kaymsse7 disque kaml', 'ESXi wipes the target disk'], ['Parce qu\'ESXi est un hyperviseur de type 2', 'ESXi type 2', 'ESXi is type 2'], ['Parce qu\'ESXi ne fonctionne que dans une VM', 'Ghir f VM', 'It only runs in a VM']], 0,
    ['ESXi (type 1) **écrase tout le disque**, même partitionné. On le teste donc dans une VM (type ESX, « VMware ESXi 7 or later », 4 Go).', 'Kaymsse7 disque.', 'It wipes the disk.'],
    [['ESXi est de type 1.', 'Type 1.', 'Type 1.'], ['Il tourne normalement sur un serveur physique.', 'Serveur physique.', 'Normally on bare metal.']], ['installation']),
  single('vt-42', 2, ['Sur la console ESXi, quelle touche ouvre la configuration (IP statique…) ?', 'Ach mn touche kat7el configuration f ESXi ?', 'Which key opens configuration on the ESXi console?'],
    [['F2', 'F2', 'F2'], ['F12', 'F12', 'F12'], ['Ctrl+Alt+Suppr', 'Ctrl+Alt+Suppr', 'Ctrl+Alt+Del']], 0,
    ['**F2** → login root → Configure Management Network → IPv4 Configuration → Set static IPv4 address.', 'F2.', 'F2.'],
    [NO, NO], ['reseau']),
  single('vt-43', 2, ['Comment administre-t-on ESXi pour créer des VMs ?', 'Kifach katgéri ESXi ?', 'How do you manage ESXi to create VMs?'],
    [['Depuis une autre machine, avec un navigateur : https://IP_de_l_ESXi', 'Mn machine khra b navigateur https://IP', 'From another machine: https://ESXi_IP'], ['Directement sur l\'écran de l\'hôte ESXi', 'Direct f écran ESXi', 'On the ESXi screen itself'], ['Avec VirtualBox', 'B VirtualBox', 'With VirtualBox']], 0,
    ['On ne crée **pas** de VMs sur l\'hôte ESXi lui-même : on passe par le **client web** (avertissement certificat SSL à accepter, c\'est ton serveur), ou vSphere Client / vCenter.', 'Client web.', 'Web client.'],
    [['La console ESXi sert seulement à la config de base.', 'Console ghir config.', 'Console is basic config only.'], NO], ['client']),
  order('vt-44', 2, ['Créer une VM Tiny Core sur ESXi (client web) :', 'Tsayb VM f ESXi :', 'Create a Tiny Core VM on ESXi:'],
    ['Stockage → datastore1 → Explorateur → Upload de l\'ISO', 'Machines virtuelles → Créer/Enregistrer une VM', 'Nom et OS invité', 'Choisir la banque de données (datastore1)', 'Matériel : CD/DVD 1 → fichier ISO du datastore', 'Prêt à terminer → Terminer', 'Mettre sous tension et installer'],
    ['On **uploade** d\'abord l\'ISO dans le datastore, puis on crée la VM et on monte l\'ISO.', 'ISO lowel, mn b3d VM.', 'Upload the ISO first.'], ['vm']),
  multi('vt-45', 2, ['À propos de la suite **vSphere** :', '3la **vSphere** :', 'About **vSphere**:'],
    [['vSphere Hypervisor = ESXi seul, pilotable par client web (gratuit / essai)', 'ESXi bou7do', 'ESXi alone via web client'], ['vCenter pilote plusieurs ESXi', 'vCenter = bzaf d ESXi', 'vCenter manages several ESXi hosts'], ['vMotion et DRS sont des fonctionnalités multi-ESXi', 'vMotion, DRS', 'vMotion and DRS are multi-host features'], ['vCenter est obligatoire pour créer une seule VM', 'vCenter daroori', 'vCenter is mandatory for one VM']], [0, 1, 2],
    ['ESXi seul suffit pour une VM (client web). vCenter + vMotion/DRS servent aux architectures **multi-ESXi**.', 'vCenter = multi-ESXi.', 'vCenter = multi-host.'],
    [['Le client web d\'un ESXi suffit.', 'Client web kafi.', 'The ESXi web client is enough.']], ['vsphere'])
];
const c5 = chap('v-tp3', 5, ['TP3 — Hyperviseur de type 1 : VMware vSphere ESXi', 'TP3 — ESXi', 'Lab 3 — Type 1 hypervisor: VMware ESXi'],
  ['Vocabulaire vSphere (ESXi, vSphere Client, vCenter, vMotion, DRS), prérequis (4 Go), installation dans une VM, IP statique (F2), accès par client web HTTPS, upload d\'ISO dans le datastore et création d\'une VM Tiny Core.', 'vSphere, 4 Go, F2, client web, datastore, VM.', 'vSphere, 4 GB, F2, web client, datastore, VM.'], 30, [
    key(['ESXi = type 1, **≥ 4 Go**, efface le disque cible. Config de base en console (**F2**), tout le reste depuis un **navigateur** : `https://IP_ESXi`. ISO → **datastore1**, puis Créer une VM.', 'ESXi : 4 Go, F2, https, datastore.', 'ESXi: 4 GB, F2, https, datastore.']),
    table([['Nom commercial', 'Smiya', 'Product'], ['Contenu', 'Fih', 'Contents'], ['Prix', 'Taman', 'Cost']], [
      ['vSphere Hypervisor', ['ESXi seul, piloté par client web', 'ESXi bou7do', 'ESXi alone'], ['gratuit (essai 60 jours)', 'Fabor', 'free / trial']],
      ['vSphere', ['ESXi + vSphere Client + **vCenter** (plusieurs ESXi) + vMotion, DRS…', 'ESXi + vCenter…', 'ESXi + vCenter…'], ['payant', 'Bflous', 'paid']]
    ]),
    steps(['Déroulé du TP', 'Marahil', 'Lab flow'], [
      { t: ['Prérequis', 'Prérequis', 'Prerequisites'], b: ['Machine ESXi : ≥ 4 Go RAM + carte Ethernet. Machine cliente : carte réseau + navigateur, sur le même réseau.', '4 Go + client.', '4 GB + a client machine.'] },
      { t: ['Installer', 'Installer', 'Install'], b: ['VM_ESXi : type VMware ESX, « ESXi 7 or later », 4 Go, disque recommandé ; booter sur l\'ISO, accepter, choisir le disque, retirer le support, redémarrer.', 'VM_ESXi, 4 Go.', 'VM_ESXi, 4 GB.'] },
      { t: ['Réseau', 'Réseau', 'Network'], b: ['IP via DHCP par défaut (ex. 192.168.73.128). Sinon **F2** → root → Configure Management Network → IPv4 → Set static IPv4 address (même réseau que le client).', 'F2 → IP statique.', 'F2 → static IP.'] },
      { t: ['Client web', 'Client web', 'Web client'], b: ['`https://192.168.73.128` → avertissement SSL (certificat inconnu) → Avancé / Continuer → authentification root. Tableau de bord : CPU, mémoire, stockage, matériel, interfaces.', 'https://IP.', 'https://IP.'] },
      { t: ['Créer la VM', 'VM', 'Create the VM'], b: ['Upload de l\'ISO Tiny Core dans datastore1 (dossier ISO), puis Créer/Enregistrer une VM → nom/OS → datastore → CD/DVD 1 = ISO → Terminer → Mettre sous tension.', 'Upload ISO → VM.', 'Upload ISO → VM.'] }
    ]),
    trap(['L\'alerte SSL est normale ici : c\'est **ton** serveur avec un certificat auto-signé. Sur Internet, une telle alerte doit être prise au sérieux.', 'SSL normal hna.', 'The SSL warning is expected here.']),
    quiz('vt-40', 'vt-41', 'vt-42', 'vt-43', 'vt-44', 'vt-45')
  ], [
    ['ESXi ≥ 4 Go, efface le disque → test dans une VM.', '4 Go.', '4 GB.'],
    ['F2 pour l\'IP statique ; gestion par https://IP.', 'F2, https.', 'F2, https.'],
    ['ISO dans datastore1, puis Créer une VM ; vCenter pour plusieurs ESXi.', 'datastore, vCenter.', 'datastore, vCenter.']
  ]);

// =====================================================================================
// TP4 — Hyper-V
// =====================================================================================
setCtx('virtualisation', 'v-tp4');
const q6: Question[] = [
  cmd('vt-50', 2, ['Commande PowerShell pour installer le rôle **Hyper-V** (avec les outils de gestion) sur Windows Server :', 'Commande PowerShell bach tinstalli **Hyper-V** :', 'PowerShell command to install the **Hyper-V** role:'],
    ['Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart', 'Install-WindowsFeature Hyper-V -IncludeManagementTools -Restart', 'Install-WindowsFeature -Name Hyper-V -IncludeManagementTools', 'Install-WindowsFeature Hyper-V -IncludeManagementTools'],
    ['Cmdlet `Install-WindowsFeature` (le TP la cite) ; `-IncludeManagementTools` ajoute le Gestionnaire Hyper-V, `-Restart` redémarre si besoin.', 'Install-WindowsFeature.', '`Install-WindowsFeature`.'],
    { 'Enable-WindowsOptionalFeature -Online -FeatureName Microsoft-Hyper-V': ['Ça, c\'est pour Windows 10/11 client, pas Windows Server.', 'Hadi Windows client.', 'That is for Windows client.'] }, ['role']),
  multi('vt-51', 2, ['Pour la **migration à chaud** entre hôtes Hyper-V, il faut :', 'Bach migration à chaud :', 'Live migration between Hyper-V hosts needs:'],
    [['des processeurs de même génération (voire identiques)', 'CPU nefs génération', 'same CPU generation'], ['des hôtes membres du même domaine Active Directory', 'nefs domaine AD', 'same AD domain'], ['des VMs éteintes', 'VMs tafyin', 'powered-off VMs']], [0, 1],
    ['Elle déplace une VM **allumée** : même génération de CPU + même domaine **AD**.', 'CPU + AD.', 'CPU + AD.'],
    [['Justement non : la VM reste allumée.', 'La, VM ch3ela.', 'No: the VM stays on.']], ['migration']),
  single('vt-52', 1, ['Paramètres de **VM1_Tinny** dans le TP :', 'Paramètres dyal **VM1_Tinny** :', '**VM1_Tinny** settings:'],
    [['Génération 1, 1 Go RAM, réseau non connecté, disque 10 Go, ISO Tiny Core', 'Gen 1, 1 Go, non connecté, 10 Go', 'Gen 1, 1 GB, not connected, 10 GB'], ['Génération 2, 4 Go, vSwitch1, 20 Go', 'Gen 2, 4 Go', 'Gen 2, 4 GB'], ['Génération 1, 2 Go, NAT, 20 Go', 'Gen 1, 2 Go, NAT', 'Gen 1, 2 GB, NAT']], 0,
    ['VM1_Tinny : **Génération 1**, **1 Go**, **Non connecté** (le réseau vient après avec les commutateurs), **10 Go**, installation depuis l\'ISO.', 'Gen 1, 1 Go, 10 Go.', 'Gen 1, 1 GB, 10 GB.'],
    [NO, ['Hyper-V n\'a pas de mode « NAT » dans cet assistant.', 'Ma kaynch NAT hna.', 'No NAT option here.']], ['vm']),
  single('vt-53', 2, ['À l\'import, pourquoi choisir « **Copier l\'ordinateur virtuel (créer un ID unique)** » ?', '3lach « Copier (ID unique) » f import ?', 'Why pick "**Copy the VM (create a new unique ID)**"?'],
    [['Pour obtenir une deuxième VM distincte de l\'originale', 'Bach tkoun VM jdida mkhtalfa', 'to get a second VM distinct from the original'], ['Pour remplacer la VM d\'origine', 'Tbeddel l asliya', 'to replace the original'], ['Pour exporter au format OVA', 'OVA', 'to export as OVA']], 0,
    ['Copier + **nouvel ID** = vraie nouvelle VM (VM2). Ensuite on la **renomme** pour éviter deux VMs du même nom.', 'ID jdid + renommer.', 'New ID, then rename.'],
    [['On garde VM1 et on ajoute VM2.', 'VM1 tab9a.', 'VM1 stays.'], ['Hyper-V exporte dans son propre format de dossier.', 'Hyper-V format dyalou.', 'Hyper-V uses its own export folder.']], ['export']),
  single('vt-54', 2, ['Commutateur Hyper-V : VMs ↔ VMs **et** VMs ↔ hôte, **sans** réseau physique :', 'Switch : VMs w hôte, bla réseau physique :', 'Switch: VMs and host, no physical network:'],
    [['Interne', 'Interne', 'Internal'], ['Externe', 'Externe', 'External'], ['Privé', 'Privé', 'Private']], 0,
    ['**Externe** = lié à une carte physique (tout le réseau) ; **Interne** = VMs + hôte ; **Privé** = VMs entre elles seulement.', 'Externe / Interne / Privé.', 'External / Internal / Private.'],
    [['Externe donne accès au réseau physique.', 'Externe = réseau physique.', 'External reaches the physical network.'], ['Privé exclut l\'hôte.', 'Privé bla hôte.', 'Private excludes the host.']], ['switch']),
  single('vt-55', 2, ['Après création de **vSwitch3 (privé)**, l\'adaptateur virtuel apparaît-il dans « Connexions réseau » de l\'hôte ?', 'vSwitch3 privé : kayban adaptateur f hôte ?', 'Does a **private** switch show an adapter on the host?'],
    [['Non : l\'hôte n\'est pas relié à un commutateur privé', 'La : hôte machi mrbout', 'No: the host is not attached'], ['Oui, comme pour l\'interne', 'Ah', 'Yes'], ['Oui, et il reçoit l\'IP de la carte physique', 'Ah b IP', 'Yes, with the physical IP']], 0,
    ['Externe et interne créent un adaptateur **vEthernet** sur l\'hôte ; le **privé non**, d\'où l\'échec du ping VM → hôte.', 'Privé bla adaptateur.', 'Private: no host adapter.'],
    [['Seuls externe/interne en créent un.', 'Ghir externe/interne.', 'Only external/internal.'], NO], ['switch']),
  order('vt-56', 2, ['Créer et tester **vSwitch1 (externe)** :', 'Tsayb w test vSwitch1 :', 'Create and test **vSwitch1 (external)**:'],
    ['Gestionnaire de commutateur virtuel → Nouveau → Externe → Créer', 'Nommer vSwitch1 et choisir la carte physique → Appliquer (accepter l\'alerte)', 'Paramètres de VM1 et VM2 → Carte réseau → vSwitch1', 'Vérifier l\'adaptateur vSwitch1 dans Connexions réseau', 'Relever les IP et tester ping VM ↔ VM et VM ↔ hôte'],
    ['Créer le commutateur, le lier à la carte physique, y brancher les VMs, puis tester avec ping.', 'Switch → VMs → ping.', 'Switch → VMs → ping.'], ['switch'])
];
const e6: Exercise[] = [
  ex('vt-x-5', 3, ['Résultats de ping attendus', 'Natija dyal ping', 'Expected ping results'],
    ['VM1 et VM2 sont branchées sur le même commutateur Hyper-V. Pour chaque type (externe, interne, privé), indique si ces ping réussissent : VM1 → VM2, VM → hôte, VM → autre PC du LAN. Pour l\'interne et le privé, que faut-il configurer à la main ?', 'VM1, VM2 f nefs switch. Ping f kol type ?', 'VM1, VM2 on the same switch. Which pings succeed per type?'],
    [['Qui a un adaptateur sur l\'hôte ?', 'Chkoun 3endou adaptateur ?', 'Who has a host adapter?']],
    [{ t: ['Externe (vSwitch1)', 'Externe', 'External'], b: ['VM1 → VM2 ✅, VM → hôte ✅, VM → LAN ✅ (IP du réseau physique, souvent DHCP).', 'Kolchi ✅.', 'All ✅.'] },
     { t: ['Interne (vSwitch2)', 'Interne', 'Internal'], b: ['VM1 → VM2 ✅, VM → hôte ✅, VM → LAN ❌. Il faut donner une IP à l\'adaptateur **vSwitch2** de l\'hôte et des IP du même réseau aux VMs (ex. 192.168.100.1 / .11 / .12).', 'LAN ❌ ; IP b yed.', 'LAN ❌; set IPs manually.'] },
     { t: ['Privé (vSwitch3)', 'Privé', 'Private'], b: ['VM1 → VM2 ✅, VM → hôte ❌, VM → LAN ❌. Pas d\'adaptateur sur l\'hôte ; IP à fixer sur les VMs.', 'Ghir VM ↔ VM.', 'VM ↔ VM only.'] }],
    ['Externe : tout ; interne : VMs + hôte ; privé : VMs seulement.', 'Externe / interne / privé.', 'External / internal / private.'],
    [['Croire que l\'interne donne accès au LAN.', 'Interne = LAN ? La.', 'Thinking internal reaches the LAN.']])
];
const c6 = chap('v-tp4', 6, ['TP4 — Hyperviseur de type 1 : Hyper-V', 'TP4 — Hyper-V', 'Lab 4 — Type 1 hypervisor: Hyper-V'],
  ['Installer le rôle Hyper-V sur Windows Server 2016 (Gestionnaire de serveur ou Install-WindowsFeature), créer VM1_Tinny, exporter/importer pour obtenir VM2, et créer les commutateurs virtuels externe, interne et privé avec tests ping.', 'Rôle Hyper-V, VM1, export/import, commutateurs externe/interne/privé.', 'Hyper-V role, VM1, export/import, external/internal/private switches.'], 35, [
    key(['Hyper-V = **type 1** (rôle Windows Server). VM1_Tinny : Gen 1, 1 Go, 10 Go. Export/Import « copier (ID unique) » → VM2.\nCommutateurs : **Externe** (réseau physique), **Interne** (VMs + hôte), **Privé** (VMs seulement).', 'Hyper-V, VM1, export/import, 3 switches.', 'Hyper-V, VM1, export/import, 3 switches.']),
    h(['Manip 1 — Installer le rôle', 'Manip 1 — Rôle', 'Step 1 — Install the role']),
    p(['Gestionnaire de serveur → **Gérer → Ajouter des rôles et fonctionnalités** → Installation basée sur un rôle → serveur de destination → cocher **Hyper-V** (+ Ajouter des fonctionnalités) → **ne pas** créer de commutateur maintenant → migration (même génération de CPU, même domaine AD) → emplacements par défaut → « Redémarrer automatiquement » → Installer.', 'Gestionnaire de serveur → Ajouter des rôles → Hyper-V.', 'Server Manager → Add roles → Hyper-V.']),
    code('Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart\nGet-WindowsFeature Hyper-V      # vérifier : [X] Hyper-V', 'text', ['Équivalent PowerShell', 'B PowerShell', 'PowerShell equivalent']),
    h(['Manip 2 — Créer VM1_Tinny', 'Manip 2 — VM1_Tinny', 'Step 2 — Create VM1_Tinny']),
    table([['Page de l\'assistant', 'Page', 'Wizard page'], ['Valeur', 'Valeur', 'Value']], [
      [['Nom', 'Smiya', 'Name'], 'VM1_Tinny'], [['Génération', 'Génération', 'Generation'], ['Génération 1', 'Gen 1', 'Gen 1']], [['Mémoire', 'Mémoire', 'Memory'], '1 Go'],
      [['Réseau', 'Réseau', 'Network'], ['Non connecté', 'Non connecté', 'Not connected']], [['Disque', 'Disque', 'Disk'], '10 Go'], [['Installation', 'Installation', 'Install'], ['CD de démarrage : ISO CorePure64-15.0', 'ISO Tiny Core', 'Tiny Core ISO']]
    ]),
    p(['Puis clic droit → **Se connecter** → Action → **Démarrer**.', 'Se connecter → Démarrer.', 'Connect → Start.']),
    h(['Manip 3 — Exporter puis importer (VM2)', 'Manip 3 — Export/Import', 'Step 3 — Export then import']),
    steps(null, [
      { t: ['Exporter', 'Exporter', 'Export'], b: ['Actions de VM1_Tinny → Exporter → choisir le dossier → Exporter.', 'Exporter → dossier.', 'Export → folder.'] },
      { t: ['Importer', 'Importer', 'Import'], b: ['Importer un ordinateur virtuel → Localiser le dossier → sélectionner VM1_Tinny → **Copier l\'ordinateur virtuel (créer un ID unique)** → dossiers → Terminer.', 'Copier (ID unique).', 'Copy (new unique ID).'] },
      { t: ['Renommer', 'Renommer', 'Rename'], b: ['Renommer la copie en **VM2_Tinny** pour ne pas avoir deux VMs du même nom.', 'VM2_Tinny.', 'VM2_Tinny.'] }
    ]),
    h(['Manip 4 — Commutateurs virtuels', 'Manip 4 — Switches', 'Step 4 — Virtual switches']),
    table([['Type', 'Type', 'Type'], ['VM ↔ VM', 'VM ↔ VM', 'VM ↔ VM'], ['VM ↔ hôte', 'VM ↔ hôte', 'VM ↔ host'], ['VM ↔ réseau physique', 'VM ↔ réseau', 'VM ↔ physical'], ['Adaptateur sur l\'hôte', 'Adaptateur', 'Host adapter']], [
      [['**Externe** (vSwitch1)', 'Externe', 'External'], '✅', '✅', '✅', ['oui (lié à la carte physique)', 'ah', 'yes']],
      [['**Interne** (vSwitch2)', 'Interne', 'Internal'], '✅', '✅', '❌', ['oui (IP à fixer)', 'ah', 'yes (set an IP)']],
      [['**Privé** (vSwitch3)', 'Privé', 'Private'], '✅', '❌', '❌', ['non', 'la', 'no']]
    ]),
    tip(['Équivalents VMware : externe ≈ **bridged**, interne ≈ **host-only**, privé ≈ **LAN Segment**.', 'Externe ≈ bridged, interne ≈ host-only, privé ≈ LAN Segment.', 'External ≈ bridged, internal ≈ host-only, private ≈ LAN Segment.']),
    exam(['Question type : « Quel commutateur pour un labo isolé qui ne doit pas joindre l\'hôte ? » → **Privé**.', 'Labo m3azel → Privé.', 'Isolated lab → Private.']),
    quiz('vt-50', 'vt-51', 'vt-52', 'vt-53', 'vt-54', 'vt-55', 'vt-56')
  ], [
    ['Hyper-V = type 1 ; rôle via Gestionnaire de serveur ou Install-WindowsFeature.', 'Rôle Hyper-V.', 'Hyper-V role.'],
    ['VM1_Tinny : Gen 1, 1 Go, non connecté, 10 Go.', 'VM1_Tinny.', 'VM1_Tinny.'],
    ['Import « copier (ID unique) » puis renommer.', 'ID unique.', 'Unique ID.'],
    ['Externe = tout ; interne = VMs + hôte ; privé = VMs seulement.', '3 switches.', '3 switches.']
  ]);

// =====================================================================================
const T = (fr: string, dar: string, en: string): T3 => [fr, dar, en];
export const module: Module = {
  id: 'virtualisation',
  title: L(['Virtualisation et Cloud', 'Virtualisation w Cloud', 'Virtualisation and cloud']),
  subtitle: L(['Chap 1 et 2 (introduction, hyperviseurs, modes réseau) · TP VirtualBox, VMware Workstation, ESXi et Hyper-V', 'Fasl 1 w 2 · TP VirtualBox, Workstation, ESXi, Hyper-V', 'Ch. 1–2 (introduction, hypervisors, network modes) · labs VirtualBox, Workstation, ESXi, Hyper-V']),
  color: '#3d5a80',
  icon: 'layers',
  theme: 'amber',
  chapters: ['v-intro', 'v-fondamentaux', 'v-tp1', 'v-tp2', 'v-tp3', 'v-tp4'],
  upcoming: [
    { id: 'v-ressources', order: 7, title: L(T('Chap 3 — Gestion des ressources et stockage', 'Fasl 3 — Ressources w stockage', 'Ch. 3 — Resources and storage')) },
    { id: 'v-migration', order: 8, title: L(T('Chap 4 — Réseaux et migration', 'Fasl 4 — Réseaux w migration', 'Ch. 4 — Networks and migration')) },
    { id: 'v-projet', order: 9, title: L(T('Chap 5 — Bonnes pratiques d\'un projet de virtualisation', 'Fasl 5 — Bonnes pratiques', 'Ch. 5 — Virtualisation project best practices')) },
    { id: 'v-cloud', order: 10, title: L(T('Chap 6 — Fondamentaux du cloud computing', 'Fasl 6 — Cloud', 'Ch. 6 — Cloud computing fundamentals')) },
    { id: 'v-azure-vm', order: 11, title: L(T('Chap 7 — Machines virtuelles dans Azure', 'Fasl 7 — VMs f Azure', 'Ch. 7 — Virtual machines in Azure')) },
    { id: 'v-azure-net', order: 12, title: L(T('Chap 8 — Réseaux virtuels Azure', 'Fasl 8 — Réseaux Azure', 'Ch. 8 — Azure virtual networks')) }
  ],
  annales: [],
  weights: { 'v-intro': 4, 'v-fondamentaux': 5, 'v-tp1': 3, 'v-tp2': 3, 'v-tp3': 3, 'v-tp4': 4 }
};

export const chapters = [c1, c2, c3, c4, c5, c6];
export const questions = [...q1, ...q2, ...q3, ...q4, ...q5, ...q6];
export const exercises = [...e1, ...e2, ...e3, ...e6];
export const flashcards = [];
setCtx('virtualisation', 'v-tp1');
const r1 = [
  ref('r-vt-1', 'ip address show  (ip a)', ['IP, masque et MAC dans la VM Linux', 'IP w MAC f VM', 'IP and MAC in the Linux VM']),
  ref('r-vt-2', 'ipconfig', ['IP de l\'hôte Windows', 'IP dyal hôte Windows', 'Windows host IP']),
  ref('r-vt-3', 'mount -t vboxsf partage /home/Partage', ['Monter un dossier partagé VirtualBox', 'Monter dossier partagé', 'Mount a VirtualBox shared folder']),
  ref('r-vt-4', 'sudo apt install apache2 ; sudo service apache2 status', ['Installer et vérifier Apache', 'Apache', 'Install and check Apache'])
];
setCtx('virtualisation', 'v-tp4');
const r2 = [ref('r-vt-5', 'Install-WindowsFeature -Name Hyper-V -IncludeManagementTools -Restart', ['Installer le rôle Hyper-V (Windows Server)', 'Rôle Hyper-V', 'Install the Hyper-V role'])];
export const reference: RefEntry[] = [...r1, ...r2];
export const missions = [];
