import { setCtx, L, h, p, key, code, table, trap, tip, exam, plain, steps, quiz, single, multi, cmd, num, order, ex, rb, ref } from '../lib';
import type { Chapter } from '../../src/lib/schema';

/** TP6 — Disques, partitions, systèmes de fichiers, /etc/fstab. The 25 questions of the lab, preceded by the course. */
setCtx('linux', 'disques');

export const questions = [
  order('dk-01', 1, ["D'un disque neuf à un dossier utilisable :", "Mn disque jdid l dossier khdam :", 'From a new disk to a usable folder:'],
    [["Repérer le disque (lsblk)", "L9a disque (lsblk)", 'Find the disk (lsblk)'], ["Partitionner (fdisk)", "Partitionni (fdisk)", 'Partition it (fdisk)'], ["Formater (mkfs.ext4)", "Formati (mkfs.ext4)", 'Format it (mkfs.ext4)'], ["Créer le point de montage (mkdir)", "Saweb point de montage (mkdir)", 'Create the mount point (mkdir)'], ["Monter (mount)", "Monti (mount)", 'Mount it (mount)'], ["Rendre permanent (/etc/fstab)", "Khellih permanent (/etc/fstab)", 'Make it permanent (/etc/fstab)']],
    ["Repérer → partitionner → formater → mkdir → mount → fstab.", "L9a → partitionni → formati → mkdir → mount → fstab.", 'Find → partition → format → mkdir → mount → fstab.'], ['disque']),
  single('dk-02', 1, ["`lsblk` affiche `sda` (2G, sans partition) et `nvme0n1` (20G, avec /boot et /). Quel disque faut-il partitionner ?", "`lsblk` kaywerri `sda` (2G, bla partition) w `nvme0n1` (20G, fih /boot w /). Chmen disque npartitionniw ?", '`lsblk` shows `sda` (2G, no partition) and `nvme0n1` (20G, with /boot and /). Which one do you partition?'],
    [['/dev/sda', '/dev/sda', '/dev/sda'], ['/dev/nvme0n1', '/dev/nvme0n1', '/dev/nvme0n1'], ['/dev/sda1', '/dev/sda1', '/dev/sda1']], 0,
    ["Le disque ajouté est vide et fait 2 Go. `nvme0n1` porte le **système** : y toucher rend la machine inutilisable.", "Disque li zedna khawi w fih 2 Go. `nvme0n1` fih **système** : ila 9isstih machine kat7bess.", 'The added disk is empty and 2 GB. `nvme0n1` holds the **system**: touching it breaks the machine.'],
    [["C'est le disque système !", "Hada disque système !", 'That is the system disk!'], ["sda1 est une partition, elle n'existe pas encore.", "sda1 partition, mazal ma kaynach.", 'sda1 is a partition and does not exist yet.']], ['lsblk']),
  cmd('dk-03', 1, ["Formate `/dev/sda1` en ext4.", "Formati `/dev/sda1` b ext4.", 'Format `/dev/sda1` as ext4.'],
    ['mkfs.ext4 /dev/sda1', 'sudo mkfs.ext4 /dev/sda1', 'mkfs -t ext4 /dev/sda1', 'sudo mkfs -t ext4 /dev/sda1'],
    ["On formate la **partition** (sda1), pas le disque (sda). Tout son contenu est effacé.", "Kanformatiw **partition** (sda1), machi disque (sda). Kolchi li fiha kaytmse7.", 'Format the **partition** (sda1), not the disk (sda). Its content is erased.'],
    { 'mkfs.ext4 /dev/sda': ["Ça écrase la table des partitions du disque entier.", "Hadi katmse7 table dyal partitions.", 'That overwrites the whole disk partition table.'] }, ['mkfs']),
  cmd('dk-04', 1, ["Monte `/dev/sda1` sur `/media/dd2`.", "Monti `/dev/sda1` f `/media/dd2`.", 'Mount `/dev/sda1` on `/media/dd2`.'],
    ['mount /dev/sda1 /media/dd2', 'sudo mount /dev/sda1 /media/dd2'],
    ["`mount PÉRIPHÉRIQUE DOSSIER`. Le dossier doit déjà exister.", "`mount PÉRIPHÉRIQUE DOSSIER`. Dossier khasso ykoun kayn.", '`mount DEVICE FOLDER`. The folder must already exist.'],
    { 'mount /media/dd2 /dev/sda1': ["Ordre inversé : le périphérique d'abord.", "Tertib m9loub : périphérique lowel.", 'Wrong order: device first.'] }, ['mount']),
  single('dk-05', 2, ["`umount /dev/sda1` répond « la cible est active » (target is busy). Pourquoi ?", "`umount /dev/sda1` kaygoul « la cible est active ». 3lach ?", '`umount /dev/sda1` says "target is busy". Why?'],
    [["un terminal ou un programme se trouve encore dans le dossier monté", "terminal wla programme mazal f dossier monté", 'a terminal or program is still inside the mounted folder'], ["la partition n'est pas formatée", "partition ma formatiach", 'the partition is not formatted'], ["il faut redémarrer", "khass reboot", 'a reboot is needed']], 0,
    ["Fais `cd /` puis recommence. Pour trouver le coupable : `lsof +f -- /media/dd2` ou `fuser -vm /media/dd2`.", "Dir `cd /` w 3awed. Bach tl9a chkoun : `fuser -vm /media/dd2`.", 'Run `cd /` and retry. To find the culprit: `fuser -vm /media/dd2`.'],
    [["Elle est montée, donc formatée.", "Montée, donc formatée.", 'It is mounted, so it is formatted.'], ["Quitter le dossier suffit.", "Khrej mn dossier w safi.", 'Leaving the folder is enough.']], ['umount']),
  single('dk-06', 2, ["On crée `nopartages` dans /media/dd2 (sda1 montée), on démonte, puis on monte sda1 sur /media/dd_partages. Où est `nopartages` ?", "Sawbna `nopartages` f /media/dd2 (sda1 montée), demontina, w montina sda1 f /media/dd_partages. Fin `nopartages` ?", 'We create `nopartages` in /media/dd2 (sda1 mounted), unmount, then mount sda1 on /media/dd_partages. Where is `nopartages`?'],
    [['dans /media/dd_partages', 'f /media/dd_partages', 'in /media/dd_partages'], ['dans /media/dd2', 'f /media/dd2', 'in /media/dd2'], ['il est perdu', 'da3', 'it is lost']], 0,
    ["Les données appartiennent à la **partition**, pas au point de montage. /media/dd2 redevient un simple dossier vide.", "Data dyal **partition**, machi dyal point de montage. /media/dd2 kayrje3 dossier khawi.", 'Data belongs to the **partition**, not to the mount point. /media/dd2 is an empty folder again.'],
    [["La partition n'y est plus.", "Partition ma b9atch tmma.", 'The partition is no longer there.'], ["Démonter n'efface rien.", "Démontage ma kaymse7 walou.", 'Unmounting erases nothing.']], ['mount']),
  multi('dk-07', 2, ["Quelles affirmations sont vraies pour **GPT** ?", "Chno s7i7 3la **GPT** ?", 'Which statements are true for **GPT**?'],
    [["jusqu'à 128 partitions par défaut", "7ta l 128 partitions", 'up to 128 partitions by default'], ["copie de secours de la table en fin de disque", "copie de secours f lekher dyal disque", 'backup table at the end of the disk'], ["limité à 4 partitions primaires", "ghir 4 primaires", 'limited to 4 primary partitions'], ["dépasse les 2 To", "kayfout 2 To", 'goes beyond 2 TB']], [0, 1, 3],
    ["La limite de 4 primaires et de 2 To est celle de **MBR**.", "4 primaires w 2 To homa limites dyal **MBR**.", 'The limits of 4 primaries and 2 TB belong to **MBR**.'],
    [["C'est MBR.", "Hada MBR.", 'That is MBR.']], ['gpt']),
  num('dk-08', 2, ["Avec MBR, 3 partitions primaires et 1 étendue contenant 5 logiques : combien de partitions peuvent recevoir des données ?", "MBR : 3 primaires w 1 étendue fiha 5 logiques : ch7al mn partition t9der t7et fiha data ?", 'With MBR, 3 primary partitions and 1 extended holding 5 logical ones: how many can store data?'], 8, 0,
    ["3 + 5 = **8** : l'étendue est seulement une boîte qui contient les logiques.", "3 + 5 = **8** : étendue ghir sendou9 dyal logiques.", '3 + 5 = **8**: the extended one is only a container.'],
    { '9': ["L'étendue ne stocke pas de fichiers.", "Étendue ma fihach fichiers.", 'The extended one stores no files.'] }, ['mbr']),
  single('dk-09', 2, ["Pourquoi utiliser l'**UUID** plutôt que /dev/sda3 dans fstab ?", "3lach **UUID** 7sen mn /dev/sda3 f fstab ?", 'Why use the **UUID** rather than /dev/sda3 in fstab?'],
    [["le nom /dev/sdX peut changer au démarrage, pas l'UUID", "smiya /dev/sdX t9der ttbeddel, UUID la", 'the /dev/sdX name may change at boot, the UUID does not'], ["le montage est plus rapide", "montage asra3", 'mounting is faster'], ["ext4 l'exige", "ext4 kaytelbo", 'ext4 requires it']], 0,
    ["Si on ajoute un disque, sda peut devenir sdb. L'UUID est écrit dans le système de fichiers. Attention : **reformater change l'UUID**.", "Ila zedti disque, sda y9der ywelli sdb. UUID mktoub f système de fichiers. Redd balek : **format jdid = UUID jdid**.", 'Add a disk and sda may become sdb. The UUID is stored in the file system. Note: **reformatting changes the UUID**.'],
    [["La vitesse est la même.", "Nefs vitesse.", 'Speed is the same.'], ["Le nom fonctionne aussi.", "Smiya khdama 7ta hiya.", 'The name works too.']], ['uuid', 'fstab']),
  cmd('dk-10', 2, ["Après avoir modifié /etc/fstab, teste tous les montages **sans redémarrer**.", "Mor ma beddelti /etc/fstab, tester ga3 montages **bla reboot**.", 'After editing /etc/fstab, test every mount **without rebooting**.'],
    ['mount -a', 'sudo mount -a'],
    ["Une erreur ici se corrige tranquillement ; la même erreur au démarrage bloque la machine en **mode urgence**.", "Erreur hna sahla ; nefs erreur f démarrage kat7bess machine f **emergency mode**.", 'An error here is easy to fix; the same error at boot drops the machine into **emergency mode**.'],
    { 'reboot': ["Risqué : si fstab est faux, la machine ne démarre pas.", "Khatar : ila fstab ghalet, machine ma katnodch.", 'Risky: a wrong fstab blocks the boot.'] }, ['fstab'])
];

export const chapter: Chapter = {
  id: 'disques', module: 'linux', order: 8.5,
  title: L(['TP6 — Disques, partitions et /etc/fstab', 'TP6 — Disques, partitions w /etc/fstab', 'TP6 — Disks, partitions and /etc/fstab']),
  summary: L(["Le cours puis les 25 questions du TP : lsblk, MBR et GPT, fdisk, mkfs, mount et umount, fstab, UUID, déplacer /home sur sa propre partition.", "L-cours w mn b3d 25 so2al dyal TP : lsblk, MBR w GPT, fdisk, mkfs, mount w umount, fstab, UUID, /home f partition dyalo.", 'The lesson, then the 25 lab questions: lsblk, MBR and GPT, fdisk, mkfs, mount and umount, fstab, UUID, moving /home to its own partition.']),
  estimatedMinutes: 45,
  sections: [
    key(["Un disque neuf ne sert à rien tel quel. Il faut le **découper** (partition), le **formater** (système de fichiers), puis l'**accrocher** à un dossier (montage). `/etc/fstab` refait l'accrochage à chaque démarrage.", "Disque jdid bo7do ma kaysle7 l walou. Khassek t**9et3o** (partition), t**formatih** (système de fichiers), w t**3el9o** f dossier (montage). `/etc/fstab` kay3awed l-montage f kol démarrage.", 'A new disk is useless as is. **Slice** it (partition), **format** it (file system), then **attach** it to a folder (mount). `/etc/fstab` redoes the mount at every boot.']),
    plain(["Le disque est un **terrain**. Partitionner = poser les clôtures. Formater = construire les étagères. Monter = ouvrir une porte depuis ta maison (`/`) vers cette pièce.", "Disque = **ard**. Partitionner = dir l-7dada. Formater = rekkeb l-étagères. Monter = 7ell bab mn darek (`/`) l dik l-bit.", 'The disk is a **plot of land**. Partitioning = fences. Formatting = shelves. Mounting = opening a door from your house (`/`) into that room.']),
    h(['1. Reconnaître les noms', '1. 3ref les noms', '1. Reading device names']),
    table([['Nom', 'Smiya', 'Name'], ['Ce que c\'est', 'Chno hiya', 'What it is']], [
      ['`/dev/sda`', ['1er disque SATA/SCSI, **entier**', 'disque lowel SATA/SCSI, **kaml**', 'first SATA/SCSI disk, **whole**']],
      ['`/dev/sda1`', ['1re partition de sda', 'partition 1 dyal sda', 'first partition of sda']],
      ['`/dev/nvme0n1`', ['disque NVMe entier', 'disque NVMe kaml', 'whole NVMe disk']],
      ['`/dev/nvme0n1p1`', ['sa 1re partition (avec un **p**)', 'partition 1 dyalo (b **p**)', 'its first partition (with a **p**)']]
    ]),
    code(`lsblk                    # arbre des disques et partitions
lsblk -f                 # + système de fichiers, UUID, point de montage
fdisk -l /dev/sda        # table des partitions d'un disque
df -h                    # espace utilisé des systèmes montés
blkid /dev/sda1          # UUID et type
findmnt /home            # qui est monté ici ?`),
    h(['2. MBR ou GPT', '2. MBR wla GPT', '2. MBR or GPT']),
    table([['Critère', 'Critère', 'Criterion'], 'MBR', 'GPT'], [
      [['Taille max du disque', 'Taille max', 'Max disk size'], ['2 To', '2 To', '2 TB'], ['très au-delà', 'ktar bzaf', 'far beyond']],
      [['Partitions', 'Partitions', 'Partitions'], ['4 primaires, ou 3 primaires + 1 étendue (logiques dedans)', '4 primaires, wla 3 + 1 étendue (logiques f west)', '4 primary, or 3 primary + 1 extended (holding logical ones)'], ['128 par défaut', '128', '128 by default']],
      [['Sécurité', 'Sécurité', 'Safety'], ['une seule table, 1er secteur', 'table wa7da, secteur lowel', 'one table, first sector'], ['copie en fin de disque + contrôle CRC', 'copie f lekher + CRC', 'copy at disk end + CRC check']],
      [['Démarrage', 'Démarrage', 'Boot'], 'BIOS', 'UEFI']
    ]),
    h(['3. Partitionner avec fdisk (Q1 à Q8)', '3. Partitionner b fdisk (Q1 → Q8)', '3. Partitioning with fdisk (Q1 to Q8)']),
    trap(["Vérifie **deux fois** le nom avec `lsblk`. Dans le TP le système est sur `nvme0n1` et le disque ajouté est `sda` ; sur une autre VM, `sda` peut être le **système**.", "Vérifi **jouj merrat** smiya b `lsblk`. F TP système f `nvme0n1` w disque jdid howa `sda` ; f VM khra, `sda` y9der ykoun **système**.", 'Check the name **twice** with `lsblk`. In the lab the system is on `nvme0n1` and the added disk is `sda`; on another VM `sda` may be the **system**.']),
    code(`sudo fdisk /dev/sda
n  p  1  Entrée  +700M      # partition 1
n  p  2  Entrée  +300M      # partition 2
n  p  3  Entrée  Entrée     # partition 3 : tout le reste (environ 1 Go)
p                           # relire avant d'écrire
w                           # écrire et quitter   (q = quitter sans rien écrire)

sudo fdisk -l /dev/sda      # vérifier : sda1, sda2, sda3`),
    tip(["Tant que tu n'as pas tapé `w`, rien n'est modifié : `q` annule tout.", "7ta tkteb `w` walou ma tbeddel : `q` kat annuler kolchi.", 'Nothing changes until you type `w`: `q` cancels everything.']),
    h(['4. Formater et monter (Q9 à Q18)', '4. Formater w monter (Q9 → Q18)', '4. Formatting and mounting (Q9 to Q18)']),
    code(`sudo mkfs.ext4 /dev/sda1
lsblk -f                              # sda1 : ext4 + UUID
sudo mkdir -p /media/dd2
sudo mount /dev/sda1 /media/dd2
cd /media/dd2
sudo mkdir nopartages
sudo umount /dev/sda1                 # ERREUR : la cible est active
cd /                                  # on sort du dossier
sudo umount /dev/sda1                 # OK

sudo mkdir -p /media/dd_partages
sudo mount /dev/sda1 /media/dd_partages
ls -la /media/dd2                     # vide : simple dossier
ls -la /media/dd_partages             # lost+found  nopartages`),
    p(["`lost+found` est créé par mkfs.ext4 : `fsck` y range les fichiers retrouvés après une réparation. Ne le supprime pas.", "`lost+found` kaysawbo mkfs.ext4 : `fsck` kay7et fih fichiers li l9a mor réparation. Ma tmse7och.", '`lost+found` is created by mkfs.ext4: `fsck` puts recovered files there. Leave it.']),
    trap(["Monter une partition sur un dossier qui contient déjà des fichiers les **cache** (sans les effacer) : ils réapparaissent après `umount`.", "Ila montiti partition f dossier fih deja fichiers, kay**tkhebbaw** (ma kaytmes7ouch) : kayrej3o mor `umount`.", 'Mounting over a folder that already has files **hides** them (nothing is erased): they return after `umount`.']),
    h(['5. /etc/fstab : montage automatique (Q19 à Q24)', '5. /etc/fstab : montage automatique (Q19 → Q24)', '5. /etc/fstab: automatic mounting (Q19 to Q24)']),
    code(`# périphérique   point de montage     type  options   dump  fsck
/dev/sda1        /media/dd_partages   ext4  defaults  0     0
/dev/sda2        /mnt/home            ext4  defaults  0     0`, 'ini', ['Les 6 colonnes', '6 colonnes', 'The 6 columns']),
    table([['Colonne', 'Colonne', 'Column'], ['Rôle', 'Dor', 'Role']], [
      ['1', ['quoi monter : `/dev/sda1` ou `UUID=…`', 'chno tmonti : `/dev/sda1` wla `UUID=…`', 'what to mount: `/dev/sda1` or `UUID=…`']],
      ['2', ['où (le dossier doit exister)', 'fin (dossier khasso ykoun kayn)', 'where (the folder must exist)']],
      ['3', ['type : ext4, xfs, swap…', 'type : ext4, xfs, swap…', 'type: ext4, xfs, swap…']],
      ['4', ['options : `defaults`, `ro`, `noexec`, `nofail`…', 'options : `defaults`, `ro`, `noexec`, `nofail`…', 'options: `defaults`, `ro`, `noexec`, `nofail`…']],
      ['5', ['dump : sauvegarde ancienne, toujours 0', 'dump : 9dim, dima 0', 'dump: legacy backup, always 0']],
      ['6', ['ordre de vérification fsck : 0 = jamais, 1 = `/`, 2 = les autres', 'fsck : 0 = la, 1 = `/`, 2 = lakhrin', 'fsck order: 0 = never, 1 = `/`, 2 = others']]
    ]),
    code(`sudo mkfs.ext4 /dev/sda2
sudo mkdir -p /mnt/home
sudo nano /etc/fstab            # ajouter la ligne de sda2
sudo systemctl daemon-reload    # systemd relit fstab
sudo mount /mnt/home            # le reste est lu dans fstab
findmnt /mnt/home ; df -h`),
    trap(["Une ligne fausse dans fstab bloque le démarrage (**emergency mode**). Toujours tester avec `mount -a` avant de redémarrer, et ajouter `nofail` pour un disque amovible.", "Ster ghalet f fstab kay7bess démarrage (**emergency mode**). Dima tester b `mount -a` 9bel reboot, w zid `nofail` l disque amovible.", 'A wrong fstab line blocks the boot (**emergency mode**). Always test with `mount -a` before rebooting, and add `nofail` for a removable disk.']),
    h(['6. /home sur sa propre partition, par UUID (Q25)', '6. /home f partition dyalo, b UUID (Q25)', '6. /home on its own partition, by UUID (Q25)']),
    steps(null, [
      { t: ['Formater', 'Formati', 'Format'], b: ['La 3e partition reçoit un système de fichiers.', 'Partition 3 b ext4.', 'Give partition 3 a file system.'], code: 'sudo mkfs.ext4 /dev/sda3' },
      { t: ["Lire l'UUID", '9ra UUID', 'Read the UUID'], b: ['À copier exactement.', 'Copieh b7al ma howa.', 'Copy it exactly.'], code: 'sudo blkid /dev/sda3' },
      { t: ['Copier les données', 'Copi data', 'Copy the data'], b: ['Montage temporaire, puis copie avec droits (`-a`), ACL (`-A`) et attributs SELinux (`-X`).', 'Montage temporaire, w copie b droits (`-a`), ACL (`-A`) w SELinux (`-X`).', 'Temporary mount, then copy with permissions (`-a`), ACLs (`-A`) and SELinux attributes (`-X`).'], code: 'sudo mkdir -p /mnt/newhome\nsudo mount /dev/sda3 /mnt/newhome\nsudo rsync -aAX /home/ /mnt/newhome/' },
      { t: ['fstab', 'fstab', 'fstab'], b: ["L'UUID remplace le nom du périphérique, **sans guillemets**.", "UUID f blasset smiya, **bla guillemets**.", 'The UUID replaces the device name, **no quotes**.'], code: 'UUID=<uuid de sda3>  /home  ext4  defaults  0 0' },
      { t: ['Basculer et vérifier', 'Bascule w vérifi', 'Switch and check'], b: ['Tester, redémarrer, contrôler.', 'Tester, reboot, vérifi.', 'Test, reboot, check.'], code: 'sudo umount /mnt/newhome\nsudo mount -a\nsudo reboot\nfindmnt /home      # /dev/sda3 ext4' }
    ]),
    tip(["Le `/` à la fin de `/home/` compte pour rsync : il copie le **contenu** de /home. Sans lui, tu obtiendrais /mnt/newhome/home.", "`/` f lekher dyal `/home/` mohim f rsync : kaycopi **li f west**. Blah ghadi tl9a /mnt/newhome/home.", 'The trailing `/` in `/home/` matters to rsync: it copies the **content**. Without it you get /mnt/newhome/home.']),
    exam(["Questions classiques : différence MBR / GPT, pourquoi « cible active », où passent les fichiers après `umount`, les 6 colonnes de fstab, pourquoi l'UUID.", "As2ila ma3roufin : MBR / GPT, 3lach « cible active », fin kaymchiw fichiers mor `umount`, 6 colonnes dyal fstab, 3lach UUID.", 'Typical questions: MBR vs GPT, why "target is busy", where files go after `umount`, the 6 fstab columns, why the UUID.']),
    quiz('dk-01', 'dk-02', 'dk-03', 'dk-04', 'dk-05', 'dk-06', 'dk-07', 'dk-08', 'dk-09', 'dk-10')
  ],
  keyPoints: [
    L(['lsblk → fdisk → mkfs → mkdir → mount → fstab.', 'lsblk → fdisk → mkfs → mkdir → mount → fstab.', 'lsblk → fdisk → mkfs → mkdir → mount → fstab.']),
    L(['Les données sont dans la partition, pas dans le point de montage.', 'Data f partition, machi f point de montage.', 'Data lives in the partition, not in the mount point.']),
    L(['« Cible active » : sortir du dossier (cd /) puis umount.', '« Cible active » : cd / w umount.', '"Target is busy": cd / then umount.']),
    L(['fstab : tester avec mount -a avant de redémarrer ; préférer l\'UUID.', 'fstab : mount -a 9bel reboot ; UUID 7sen.', 'fstab: test with mount -a before rebooting; prefer the UUID.'])
  ]
};

export const exercises = [
  ex('dk-x1', 2, ['Un disque de sauvegarde monté au démarrage', 'Disque dyal sauvegarde monté f démarrage', 'A backup disk mounted at boot'],
    ["Un disque vide /dev/sdb de 5 Go est ajouté. Crée une seule partition, formate-la en ext4, monte-la de façon permanente sur /srv/backup par UUID, sans bloquer le démarrage si le disque est absent.", "Disque khawi /dev/sdb 5 Go. Dir partition wa7da, ext4, montage permanent f /srv/backup b UUID, bla ma y7bess démarrage ila disque ma kaynch.", 'An empty 5 GB disk /dev/sdb is added. Create one partition, format it as ext4, mount it permanently on /srv/backup by UUID, without blocking the boot if the disk is missing.'],
    [["L'option fstab qui tolère un disque absent est nofail.", "Option : nofail.", 'The fstab option for a missing disk is nofail.']],
    [
      { t: ['Partition', 'Partition', 'Partition'], b: ['n, p, 1, Entrée, Entrée, w.', 'n, p, 1, Entrée, Entrée, w.', 'n, p, 1, Enter, Enter, w.'], code: 'lsblk\nsudo fdisk /dev/sdb' },
      { t: ['Format et UUID', 'Format w UUID', 'Format and UUID'], b: ["On formate avant de lire l'UUID.", "Formati 9bel ma t9ra UUID.", 'Format before reading the UUID.'], code: 'sudo mkfs.ext4 /dev/sdb1\nsudo blkid /dev/sdb1' },
      { t: ['fstab', 'fstab', 'fstab'], b: ['Une ligne, 6 colonnes.', 'Ster wa7ed, 6 colonnes.', 'One line, 6 columns.'], code: 'sudo mkdir -p /srv/backup\nUUID=<uuid>  /srv/backup  ext4  defaults,nofail  0 2' },
      { t: ['Test', 'Test', 'Test'], b: ['Avant tout redémarrage.', '9bel ay reboot.', 'Before any reboot.'], code: 'sudo mount -a\nfindmnt /srv/backup' }
    ],
    ['fdisk → mkfs.ext4 → blkid → fstab (UUID, nofail) → mount -a.', 'fdisk → mkfs.ext4 → blkid → fstab → mount -a.', 'fdisk → mkfs.ext4 → blkid → fstab (UUID, nofail) → mount -a.'],
    [["Formater après avoir copié l'UUID : il change.", "Tformati mor ma copiti UUID : kaytbeddel.", 'Formatting after copying the UUID: it changes.'], ["Mettre des guillemets autour de l'UUID dans fstab.", "Guillemets f UUID.", 'Putting quotes around the UUID in fstab.']],
    { rubric: [rb('fdisk', 1, 'fdisk /dev/sdb'), rb('mkfs.ext4 /dev/sdb1', 1, 'mkfs.ext4 /dev/sdb1', 'mkfs -t ext4 /dev/sdb1'), rb('blkid', 1, 'blkid', 'lsblk -f'), rb('UUID + /srv/backup', 2, 'uuid= && /srv/backup'), rb('nofail', 1, 'nofail'), rb('mount -a', 1, 'mount -a')] })
];
export const flashcards = [];
export const reference = [
  ref('r-dk-1', 'lsblk -f · fdisk -l /dev/sdX · blkid · df -h · findmnt', ['Inspecter les disques', 'Chouf les disques', 'Inspect disks']),
  ref('r-dk-2', 'fdisk /dev/sdX : n p 1 … +700M · p · w (q = annuler)', ['Partitionner', 'Partitionner', 'Partition']),
  ref('r-dk-3', 'mkfs.ext4 /dev/sdX1 · mount /dev/sdX1 /dossier · umount /dossier', ['Formater, monter, démonter', 'Format, mount, umount', 'Format, mount, unmount']),
  ref('r-dk-4', 'UUID=… /dossier ext4 defaults 0 0 · mount -a', ['Ligne fstab et test', 'Ster fstab w test', 'fstab line and test'])
];
