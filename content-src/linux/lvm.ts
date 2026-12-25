import { setCtx, L, h, p, key, code, table, trap, tip, exam, plain, anim, quiz, single, cmd, num, order, ex, rb, ref } from '../lib';
import type { Chapter } from '../../src/lib/schema';

/** TP7 — Gestionnaire de volumes logiques (cours/linux/08). L'énoncé s'intitule « TP n° 8 » mais le fichier est le TP7. */
setCtx('linux', 'lvm');

export const questions = [
  order('lv-01', 1, ['Remets les couches LVM dans l\'ordre, du disque au dossier :', 'Retteb les couches LVM, mn disque l dossier :', 'Order the LVM layers, from disk to folder:'],
    [['Disque (/dev/sda)', 'Disque', 'Disk (/dev/sda)'], ['Partition de type 8e (/dev/sda1)', 'Partition 8e', 'Type 8e partition'], ['Physical Volume (pvcreate)', 'PV', 'Physical Volume'], ['Volume Group (vgcreate)', 'VG', 'Volume Group'], ['Logical Volume (lvcreate)', 'LV', 'Logical Volume'], ['Système de fichiers monté (mkfs, mount)', 'FS monté', 'Mounted file system']],
    ['Disque → partition → **PV** → **VG** → **LV** → système de fichiers → montage.', '**PV → VG → LV** → mkfs → mount.', '**PV → VG → LV** → mkfs → mount.'], ['lvm']),
  cmd('lv-02', 1, ['Crée le groupe de volumes `datavg` avec `/dev/sda1` et `/dev/sdb1`.', 'Creer VG `datavg` b `/dev/sda1` w `/dev/sdb1`.', 'Create volume group `datavg` from `/dev/sda1` and `/dev/sdb1`.'],
    ['vgcreate datavg /dev/sda1 /dev/sdb1', 'vgcreate datavg /dev/sdb1 /dev/sda1'], ['`vgcreate NOM PV1 PV2` : le nom d\'abord, puis les PV.', '`vgcreate NOM PV…`.', '`vgcreate NAME PV…`.'], { 'vgcreate /dev/sda1 /dev/sdb1': ['Il manque le nom du groupe.', 'Na9es smiya.', 'The group name is missing.'] }, ['lvm', 'vg']),
  cmd('lv-03', 2, ['Crée dans `datavg` un volume logique `tp_lv1` de 500 Mo.', 'Creer LV `tp_lv1` 500M f `datavg`.', 'Create a 500 MB logical volume `tp_lv1` in `datavg`.'],
    ['lvcreate -n tp_lv1 -L 500M datavg', 'lvcreate -L 500M -n tp_lv1 datavg'], ['`-n` nom, `-L` taille absolue, puis le VG.', '`-n` smiya, `-L` taille.', '`-n` name, `-L` absolute size.'], { 'lvcreate -n tp_lv1 -l 500M datavg': ['`-l` minuscule attend des extents ou un %, pas des Mo.', '`-l` = extents wla %.', 'Lowercase `-l` takes extents or a %.'] }, ['lvm', 'lv']),
  single('lv-04', 2, ['Après `lvresize -L +200M /dev/datavg/tp_lv1` (ext4), `df -h` affiche toujours l\'ancienne taille. Pourquoi ?', 'Mor `lvresize -L +200M`, `df -h` ma tbeddelch. 3lach ?', 'After `lvresize -L +200M` (ext4), `df -h` still shows the old size. Why?'],
    [['Le système de fichiers n\'a pas été agrandi : il faut resize2fs', 'FS ma kberch : khass resize2fs', 'The file system was not grown: run resize2fs'], ['Il faut redémarrer', 'Khass reboot', 'A reboot is needed'], ['La commande a échoué', 'Commande fachla', 'The command failed']], 0,
    ['LV et FS sont deux couches. `resize2fs /dev/datavg/tp_lv1` agrandit ext4 à chaud ; ou directement `lvresize -r`.', 'LV ≠ FS. `resize2fs`, wla `lvresize -r`.', 'LV and FS are two layers. Use `resize2fs`, or `lvresize -r`.'], [['Tout se fait à chaud.', 'Kolchi à chaud.', 'It works online.'], ['`lvdisplay` montre bien la nouvelle taille.', '`lvdisplay` kaywerri jdid.', '`lvdisplay` shows the new size.']], ['lvm', 'resize']),
  order('lv-05', 3, ['Réduire un LV ext4 sans perdre de données :', 'N9es LV ext4 bla ma ydi3o data :', 'Shrink an ext4 LV without losing data:'],
    [['umount /mnt/tp1', 'umount /mnt/tp1', 'umount /mnt/tp1'], ['e2fsck -f /dev/datavg/tp_lv1', 'e2fsck -f …', 'e2fsck -f /dev/datavg/tp_lv1'], ['resize2fs /dev/datavg/tp_lv1 400M', 'resize2fs … 400M', 'resize2fs /dev/datavg/tp_lv1 400M'], ['lvresize -L 500M /dev/datavg/tp_lv1', 'lvresize -L 500M …', 'lvresize -L 500M /dev/datavg/tp_lv1'], ['resize2fs /dev/datavg/tp_lv1', 'resize2fs …', 'resize2fs /dev/datavg/tp_lv1'], ['mount /dev/datavg/tp_lv1 /mnt/tp1', 'mount …', 'mount /dev/datavg/tp_lv1 /mnt/tp1']],
    ['Démonter → vérifier → réduire le **FS** (sous la cible) → réduire le **LV** → réétendre le FS → remonter. Réduire le LV en premier **coupe** la fin du FS : corruption.', '**FS 9bel LV**, dima.', '**FS before LV**, always.'], ['lvm', 'reduction']),
  single('lv-06', 2, ['Peut-on réduire un système de fichiers XFS ?', 'Wach XFS yt9der yn9es ?', 'Can an XFS file system be shrunk this way?'],
    [['Non, XFS sait seulement s\'agrandir', 'La, XFS ghir kaykber', 'No, XFS can only grow'], ['Oui, avec resize2fs', 'Ah, b resize2fs', 'Yes, with resize2fs'], ['Oui, s\'il est démonté', 'Ah, ila démonté', 'Yes, once unmounted']], 0,
    ['C\'est pourquoi la manipulation 8 du TP se fait sur tp_lv1 (**ext4**). Pour XFS : sauvegarder, recréer plus petit, restaurer.', 'XFS : sauvegarde + recréer. Manip 8 3la **ext4**.', 'That is why step 8 uses the **ext4** volume. For XFS: back up, recreate, restore.'], [['resize2fs = ext2/3/4 seulement.', 'resize2fs = ext.', 'resize2fs is ext-only.'], ['Même démonté, ce n\'est pas l\'usage prévu.', 'Ta démonté la.', 'Unmounting does not help.']], ['lvm', 'xfs']),
  single('lv-07', 3, ['Que se passe-t-il si un snapshot de 100M se remplit complètement ?', 'Snapshot 100M 3mer kaml. Chno kaywe9e3 ?', 'What if a 100M snapshot fills up completely?'],
    [['Il devient invalide et inutilisable', 'Kaywelli invalide', 'It becomes invalid and unusable'], ['Il s\'agrandit tout seul par défaut', 'Kaykber bo7do', 'It grows by itself by default'], ['Le volume source est effacé', 'Source kaytmse7', 'The origin is erased']], 0,
    ['Le snapshot stocke les blocs **modifiés** de la source (copy-on-write). Plein, il ne peut plus garder l\'ancien état : il est perdu, mais la source reste intacte.', 'Snapshot kay7fed ghir les blocs li **tbeddlo**. 3mer → da3. Source mezyana.', 'It stores **changed** blocks (copy-on-write). When full it is lost; the origin is fine.'], [['Seulement si l\'extension automatique est configurée dans lvm.conf.', 'Ghir ila lvm.conf.', 'Only if auto-extend is configured in lvm.conf.'], ['La source n\'est jamais touchée.', 'Source safi.', 'The origin is untouched.']], ['lvm', 'snapshot']),
  num('lv-08', 2, ['Un VG a 510 extents de 4 Mio. `lvcreate -l 25%VG` donne combien de Mio ? (extents entiers, arrondi en dessous)', 'VG 510 extents × 4 Mio. `-l 25%VG` = ch7al Mio ?', 'A VG has 510 extents of 4 MiB. How many MiB does `-l 25%VG` give? (whole extents, rounded down)'], 508, 0,
    ['25 % de 510 = 127,5 → 127 extents × 4 = **508 Mio**.', '127 × 4 = **508**.', '127 × 4 = **508 MiB**.'], { '510': ['Un LV contient un nombre entier d\'extents.', 'Extents kamlin.', 'Whole extents only.'] }, ['lvm', 'extents'])
];

export const chapter: Chapter = {
  id: 'lvm', module: 'linux', order: 9,
  title: L(['TP7 — Volumes logiques (LVM)', 'TP7 — Volumes logiques (LVM)', 'TP7 — Logical volumes (LVM)']),
  summary: L(['PV, VG, LV, extents, ext4 et XFS, montage permanent, agrandir et réduire un volume, snapshots.', 'PV, VG, LV, ext4 w XFS, fstab, kebber w n9es, snapshots.', 'PV, VG, LV, extents, ext4 and XFS, permanent mount, growing and shrinking, snapshots.']),
  estimatedMinutes: 45,
  sections: [
    key(['LVM met plusieurs disques dans **un seul réservoir** : **PV** (disque préparé) → **VG** (réservoir) → **LV** (part du réservoir, qu\'on formate et qu\'on monte). Avantage : on **agrandit à chaud**.', 'LVM : **PV** (disque) → **VG** (khzan) → **LV** (tarf mn khzan). Kat9der **tkebber à chaud**.', 'LVM pools disks: **PV** → **VG** (pool) → **LV** (slice you format and mount). You can **grow it online**.']),
    anim('LvmLayers'),
    table([['Couche', 'Couche', 'Layer'], ['Créer', 'Creer', 'Create'], ['Voir', 'Chouf', 'View'], ['Supprimer', 'Mse7', 'Remove']], [
      ['PV', '`pvcreate /dev/sda1`', '`pvs` · `pvdisplay`', '`pvremove`'], ['VG', '`vgcreate datavg …`', '`vgs` · `vgdisplay`', '`vgremove`'], ['LV', '`lvcreate -n … -L … datavg`', '`lvs` · `lvdisplay`', '`lvremove`']
    ]),
    trap(['Avant tout `fdisk`, vérifie avec `lsblk` quel est le disque **système**. L\'énoncé utilise /dev/sda et /dev/sdb comme disques vides ; chez toi le système est souvent sur sda (ou nvme0n1) : adapte les noms.', '`lsblk` 9bel `fdisk` ! F l\'énoncé sda w sdb khawyin ; 3andek sda y9der ykoun **système**.', 'Run `lsblk` before `fdisk`: the lab assumes sda and sdb are empty, but sda is often your **system** disk.']),
    h(['1. Partitions, PV, VG', '1. Partitions, PV, VG', '1. Partitions, PV, VG']),
    code(`lsblk                       # repérer les disques vides
rpm -q lvm2                 # LVM est installé ?
fdisk /dev/sda              # n, p, 1, Entrée, Entrée, t, 8e, w
fdisk /dev/sdb              # pareil
pvcreate /dev/sda1 /dev/sdb1
pvs
vgcreate datavg /dev/sda1 /dev/sdb1
vgdisplay datavg | grep "PE Size"     # taille d'un extent (4 MiB par défaut)
vgdisplay datavg | grep "Free"        # espace libre`),
    table([['Touche fdisk', 'Touche fdisk', 'fdisk key'], ['Effet', 'Effet', 'Effect']], [
      ['`n`', ['nouvelle partition', 'partition jdida', 'new partition']], ['`p` `1`', ['primaire, numéro 1', 'primaire, 1', 'primary, number 1']], [['Entrée × 2', 'Entrée × 2', 'Enter × 2'], ['tout le disque', 'disque kaml', 'whole disk']], ['`t` `8e`', ['type « Linux LVM »', 'type Linux LVM', 'type "Linux LVM"']], ['`w`', ['écrire et quitter', 'kteb w khrej', 'write and quit']]
    ]),
    h(['2. LV, format, montage', '2. LV, format, montage', '2. LV, format, mount']),
    code(`lvcreate -n tp_lv1 -L 500M datavg      # -L : taille fixe
lvcreate -n tp_lv2 -l 25%VG datavg     # -l : pourcentage ou nombre d'extents
mkfs.ext4 /dev/datavg/tp_lv1
mkfs.xfs  /dev/datavg/tp_lv2
mkdir /mnt/tp1 /mnt/tp2
mount /dev/datavg/tp_lv1 /mnt/tp1      # temporaire : perdu au redémarrage
mount /dev/datavg/tp_lv2 /mnt/tp2
echo "/dev/datavg/tp_lv1 /mnt/tp1 ext4 defaults 0 0" >> /etc/fstab
echo "/dev/datavg/tp_lv2 /mnt/tp2 xfs defaults 0 0"  >> /etc/fstab
mount -a                               # teste fstab sans redémarrer
df -h | grep tp`),
    trap(['`25%VG` = 25 % de la taille **totale** du groupe (l\'énoncé parle d\'espace libre : pour ça c\'est `25%FREE`). Et la figure écrit « 25 Go » pour tp_lv2 : avec deux disques de 1 Go, on obtient environ **508 Mio**.', '`25%VG` = 25 % mn **total** ; espace libre = `%FREE`. « 25 Go » f l\'énoncé ghalta : ~**508 Mio**.', '`25%VG` is 25% of the **total** VG size (`%FREE` is for free space). The "25 GB" in the lab text should be about **508 MiB**.']),
    h(['3. Agrandir', '3. Kebber', '3. Growing']),
    code(`lvresize -L +200M /dev/datavg/tp_lv1     # le LV grandit, pas le FS
resize2fs /dev/datavg/tp_lv1             # ext4 : prend toute la place, à chaud
lvresize -L +200M -r /dev/datavg/tp_lv2  # -r : LV + FS en une commande (ext4 et XFS)
df -h /mnt/tp1 /mnt/tp2`),
    tip(['`+200M` **ajoute** 200 Mo ; `200M` sans le + **fixe** la taille à 200 Mo (donc réduit !).', '`+200M` = zid ; `200M` = **rje3** l 200 Mo !', '`+200M` **adds**; `200M` **sets** the size (and may shrink it).']),
    h(['4. Réduire (dangereux)', '4. N9es (khatar)', '4. Shrinking (dangerous)']),
    code(`umount /mnt/tp1
e2fsck -f /dev/datavg/tp_lv1          # obligatoire
resize2fs /dev/datavg/tp_lv1 400M     # 1) FS plus petit que la cible
lvresize -L 500M /dev/datavg/tp_lv1   # 2) puis le LV
resize2fs /dev/datavg/tp_lv1          # 3) le FS reprend les 500 Mo
mount /dev/datavg/tp_lv1 /mnt/tp1`),
    plain(['Le FS est un tapis posé dans une pièce (le LV). Pour agrandir : on pousse le mur, puis on déroule le tapis. Pour réduire : on replie **d\'abord** le tapis, sinon le mur le coupe.', 'FS = zerbiya, LV = bit. Tkebber : 7eyyed l-7it 3ad fresh zerbiya. Tn9es : twi zerbiya **lwla**, wla l-7it y9et3ha.', 'The FS is a carpet, the LV is the room. To shrink, fold the carpet **first**, or the wall cuts it.']),
    exam(['Agrandir : **LV puis FS**. Réduire : **FS puis LV**. XFS ne se réduit pas.', 'Kebber : **LV → FS**. N9es : **FS → LV**. XFS ma kayn9esch.', 'Grow: **LV then FS**. Shrink: **FS then LV**. XFS cannot shrink.']),
    h(['5. Snapshot', '5. Snapshot', '5. Snapshot']),
    code(`lvcreate -n snap_source -L 300M datavg
mkfs.ext4 /dev/datavg/snap_source
mkdir /mnt/snap_source /mnt/snap1
mount /dev/datavg/snap_source /mnt/snap_source
dd if=/dev/urandom of=/mnt/snap_source/datafile bs=1M count=100
lvcreate -s -n snap1 -L 100M /dev/datavg/snap_source   # -s = snapshot
mount -o ro /dev/datavg/snap1 /mnt/snap1               # lecture seule
diff -r /mnt/snap_source /mnt/snap1                    # rien affiché = identiques`),
    p(['Un snapshot est une **photo** du volume : il ne garde que les blocs modifiés depuis. Usages : sauvegarde cohérente, test, retour arrière avant une mise à jour. `lvs` (colonne Data%) montre son remplissage.', 'Snapshot = **teswira** : kay7fed ghir li tbeddel. `lvs` → Data%.', 'A snapshot is a **photo**: it stores only the blocks changed since. `lvs` (Data%) shows how full it is.']),
    h(['6. Nettoyer', '6. N99i', '6. Cleaning up']),
    code(`umount /mnt/tp1 /mnt/tp2
sed -i '/tp[12]/d' /etc/fstab          # sinon erreur au prochain démarrage
lvremove /dev/datavg/tp_lv1 /dev/datavg/tp_lv2`),
    quiz('lv-01', 'lv-02', 'lv-03', 'lv-04', 'lv-05', 'lv-06', 'lv-07', 'lv-08')
  ],
  keyPoints: [
    ['PV → VG → LV → mkfs → mount → fstab.', 'PV → VG → LV → mkfs → mount → fstab.', 'PV → VG → LV → mkfs → mount → fstab.'],
    ['Agrandir : LV puis FS (ou -r). Réduire : FS puis LV, démonté.', 'Kebber LV → FS ; n9es FS → LV.', 'Grow LV then FS; shrink FS then LV, unmounted.'],
    ['-L = taille, -l = extents ou %.', '-L taille, -l %.', '-L size, -l extents or %.'],
    ['Snapshot = copie des blocs modifiés ; plein = invalide.', 'Snapshot 3mer = da3.', 'A full snapshot becomes invalid.']
  ].map((k) => L(k as [string, string, string]))
};

export const exercises = [
  ex('lv-x1', 2, ['De deux disques vides à un volume monté', 'Mn jouj disques l volume monté', 'From two empty disks to a mounted volume'],
    ['Deux disques vides /dev/sdb et /dev/sdc portent chacun une partition de type 8e. Écrire les commandes pour créer le VG `appvg`, un LV `weblv` de 800 Mo en XFS, monté de façon permanente sur /srv/web, puis l\'agrandir de 300 Mo en une seule commande.', 'sdb1 w sdc1 (8e) wajdin. Creer VG `appvg`, LV `weblv` 800M XFS, monté permanent f /srv/web, mn ba3d zidou 300M b commande wa7da.', 'Partitions /dev/sdb1 and /dev/sdc1 (type 8e) are ready. Create VG `appvg`, an 800 MB XFS LV `weblv`, mount it permanently on /srv/web, then grow it by 300 MB with one command.'],
    [['-r redimensionne aussi le système de fichiers.', '-r kaykebber FS.', '-r also resizes the file system.']],
    [
      { t: ['PV et VG', 'PV w VG', 'PV and VG'], b: ['Préparer puis regrouper.', 'Wejjed w jme3.', 'Prepare then pool.'], code: 'pvcreate /dev/sdb1 /dev/sdc1\nvgcreate appvg /dev/sdb1 /dev/sdc1' },
      { t: ['LV et format', 'LV w format', 'LV and format'], b: ['Taille fixe → -L.', '-L.', 'Fixed size → -L.'], code: 'lvcreate -n weblv -L 800M appvg\nmkfs.xfs /dev/appvg/weblv' },
      { t: ['Montage permanent', 'Montage permanent', 'Permanent mount'], b: ['fstab puis mount -a pour tester.', 'fstab w mount -a.', 'fstab, then mount -a to test.'], code: 'mkdir -p /srv/web\necho "/dev/appvg/weblv /srv/web xfs defaults 0 0" >> /etc/fstab\nmount -a' },
      { t: ['Agrandir', 'Kebber', 'Grow'], b: ['À chaud, LV et FS ensemble.', 'À chaud.', 'Online, both layers.'], code: 'lvresize -r -L +300M /dev/appvg/weblv\ndf -h /srv/web' }
    ],
    ['pvcreate → vgcreate → lvcreate -L 800M → mkfs.xfs → fstab → lvresize -r -L +300M.', 'pvcreate → vgcreate → lvcreate → mkfs.xfs → fstab → lvresize -r.', 'pvcreate → vgcreate → lvcreate → mkfs.xfs → fstab → lvresize -r.'],
    [['Utiliser resize2fs sur XFS : c\'est xfs_growfs (ou -r).', 'XFS : xfs_growfs, machi resize2fs.', 'resize2fs does not work on XFS: use xfs_growfs or -r.'], ['Écrire > au lieu de >> : fstab est écrasé et la machine ne démarre plus correctement.', '> kaymse7 fstab !', 'Using > overwrites fstab.']],
    { rubric: [rb('pvcreate', 1, 'pvcreate'), rb('vgcreate appvg', 1, 'vgcreate appvg'), rb('lvcreate -L 800M', 2, 'lvcreate && 800m'), rb('mkfs.xfs', 1, 'mkfs.xfs', 'mkfs -t xfs'), rb('/etc/fstab', 1, '/etc/fstab'), rb('lvresize -r +300M', 2, 'lvresize && -r && +300m', 'lvextend && -r && +300m')] })
];
export const flashcards = [];
export const reference = [
  ref('r-lvm-1', 'pvcreate /dev/sdX1 · vgcreate VG PV… · lvcreate -n LV -L 500M VG', ['Créer PV, VG, LV', 'Creer PV, VG, LV', 'Create PV, VG, LV']),
  ref('r-lvm-2', 'lvcreate -n LV -l 25%VG VG', ['LV en % du groupe (%FREE : de l\'espace libre)', 'LV b %', 'LV as % of the VG (%FREE: of free space)']),
  ref('r-lvm-3', 'lvresize -r -L +200M /dev/VG/LV', ['Agrandir LV et FS à chaud', 'Kebber LV w FS', 'Grow LV and FS online']),
  ref('r-lvm-4', 'umount · e2fsck -f · resize2fs LV 400M · lvresize -L 500M LV · resize2fs LV', ['Réduire un LV ext4', 'N9es LV ext4', 'Shrink an ext4 LV']),
  ref('r-lvm-5', 'lvcreate -s -n snap1 -L 100M /dev/VG/LV', ['Créer un snapshot', 'Snapshot', 'Create a snapshot']),
  ref('r-lvm-6', 'pvs · vgs · lvs', ['État résumé', 'État', 'Summary'])
];
