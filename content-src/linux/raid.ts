import { setCtx, L, h, p, key, code, table, trap, tip, exam, anim, steps, quiz, single, multi, cmd, num, ex, rb, ref } from '../lib';
import type { Chapter } from '../../src/lib/schema';

/** TP8 — RAID logiciel avec mdadm (cours/linux/09) : RAID 0, RAID 1 (panne, remplacement, spare), RAID 5. */
setCtx('linux', 'raid');

export const questions = [
  single('rd-01', 1, ['Quel niveau n\'offre **aucune** tolérance de panne ?', 'Ina niveau **ma fih ta** tolérance ?', 'Which level has **no** fault tolerance?'],
    [['RAID 0', 'RAID 0', 'RAID 0'], ['RAID 1', 'RAID 1', 'RAID 1'], ['RAID 5', 'RAID 5', 'RAID 5']], 0,
    ['RAID 0 répartit les données (stripping) sans copie ni parité : un disque perdu = **tout** est perdu.', 'RAID 0 : disque mcha = **kolchi** mcha.', 'RAID 0 stripes data with no copy or parity: lose one disk, lose **everything**.'], [['RAID 1 garde une copie complète.', 'Copie.', 'It mirrors.'], ['RAID 5 garde une parité.', 'Parité.', 'It keeps parity.']], ['raid']),
  num('rd-02', 1, ['RAID 5 avec 4 disques de 1 Go : capacité utile (en Go) ?', 'RAID 5, 4 × 1 Go : capacité (Go) ?', 'RAID 5 with four 1 GB disks: usable capacity (GB)?'], 3, 0,
    ['(n − 1) × taille = (4 − 1) × 1 = **3 Go** : l\'équivalent d\'un disque sert à la parité.', '(4 − 1) × 1 = **3**.', '(4 − 1) × 1 = **3 GB**.'], { '4': ['C\'est la capacité d\'un RAID 0.', 'Hadi RAID 0.', 'That is RAID 0.'], '2': ['La parité coûte un seul disque.', 'Parité = 1 disque.', 'Parity costs one disk only.'] }, ['raid', 'capacite']),
  cmd('rd-03', 2, ['Crée `/dev/md1` en RAID 1 avec `/dev/sdd` et `/dev/sde`.', 'Creer `/dev/md1` RAID 1 b `/dev/sdd` w `/dev/sde`.', 'Create `/dev/md1` as RAID 1 from `/dev/sdd` and `/dev/sde`.'],
    ['mdadm -C /dev/md1 -n 2 -l raid1 /dev/sdd /dev/sde', 'mdadm -C /dev/md1 -n 2 -l 1 /dev/sdd /dev/sde', 'mdadm -C /dev/md1 -l raid1 -n 2 /dev/sdd /dev/sde', 'mdadm -C /dev/md1 -l 1 -n 2 /dev/sdd /dev/sde', 'mdadm --create /dev/md1 --level=1 --raid-devices=2 /dev/sdd /dev/sde'],
    ['`-C` créer, `-n` nombre de disques, `-l` niveau, puis les disques.', '`-C` creer, `-n` 3adad, `-l` niveau.', '`-C` create, `-n` devices, `-l` level.'], {}, ['raid', 'mdadm']),
  single('rd-04', 2, ['Dans /proc/mdstat, un RAID 1 affiche `[2/1] [_U]`. Cela signifie :', '/proc/mdstat : `[2/1] [_U]` ma3naha :', '/proc/mdstat shows `[2/1] [_U]` for a RAID 1. Meaning:'],
    [['2 disques prévus, 1 seul actif : volume dégradé', '2 m7tajin, 1 khdam : dégradé', '2 expected, 1 active: degraded'], ['Tout fonctionne', 'Kolchi mezyan', 'All good'], ['2 disques en panne', '2 disques khasrin', '2 failed disks']], 0,
    ['`U` = up, `_` = absent. Le volume **reste accessible**, mais sans filet : il faut remplacer le disque.', '`U` khdam, `_` ghayeb. Data ba9a, walakin beddel disque.', '`U` = up, `_` = missing. Data is still **available**, but replace the disk.'], [['Ce serait [2/2] [UU].', '[UU].', 'That would be [UU].'], ['Un U est encore présent.', 'Ba9i U.', 'One U remains.']], ['raid', 'mdstat']),
  single('rd-05', 2, ['Que fait un disque **spare** ?', 'Chno kaydir disque **spare** ?', 'What does a **spare** disk do?'],
    [['Il attend, et remplace automatiquement un disque défaillant', 'Kaytsenna, w kay3awed disque khaser automatique', 'It waits and automatically replaces a failed disk'], ['Il augmente la capacité', 'Kayzid capacité', 'It adds capacity'], ['Il accélère les lectures', 'Kaysserre3', 'It speeds up reads']], 0,
    ['C\'est la roue de secours : quand sdf est déclaré faulty, la reconstruction démarre seule sur sdg.', 'Roue de secours : sdf khser → sdg kaybda reconstruction.', 'The spare wheel: when sdf fails, rebuilding starts on sdg.'], [['La taille ne change pas.', 'Taille nefsha.', 'Size is unchanged.'], ['Il ne travaille pas tant qu\'il est spare.', 'Ma kaykhdemch.', 'It is idle while spare.']], ['raid', 'spare']),
  single('rd-06', 2, ['Le RAID remplace-t-il une sauvegarde ?', 'Wach RAID kay3awed sauvegarde ?', 'Does RAID replace backups?'],
    [['Non : un fichier supprimé l\'est sur tous les disques', 'La : fichier mmsou7 kaytmse7 f kolchi', 'No: a deleted file is deleted on every disk'], ['Oui avec RAID 1', 'Ah m3a RAID 1', 'Yes with RAID 1'], ['Oui avec RAID 5', 'Ah m3a RAID 5', 'Yes with RAID 5']], 0,
    ['Le RAID protège d\'une **panne de disque**, pas d\'une erreur humaine, d\'un virus ou d\'un incendie.', 'RAID : ghir **panne disque**.', 'RAID protects from **disk failure**, not from mistakes or malware.'], [['Le miroir copie aussi la suppression.', 'Miroir kaymse7 ta howa.', 'The mirror copies the deletion.'], ['La parité suit aussi la suppression.', 'Nefs l7aja.', 'Parity follows the deletion too.']], ['raid']),
  multi('rd-07', 2, ['Que faire pour qu\'un RAID soit remonté automatiquement au démarrage ?', 'Chno khass bach RAID ytmonta f démarrage ?', 'What makes a RAID mount automatically at boot?'],
    [['Écrire mdadm --detail --scan dans /etc/mdadm.conf', 'mdadm --detail --scan f /etc/mdadm.conf', 'Write mdadm --detail --scan to /etc/mdadm.conf'], ['Régénérer l\'initramfs avec dracut', 'dracut', 'Rebuild the initramfs with dracut'], ['Ajouter la ligne dans /etc/fstab', 'Ligne f /etc/fstab', 'Add the line to /etc/fstab'], ['Reformater le volume à chaque démarrage', 'mkfs koll démarrage', 'Reformat at each boot']], [0, 1, 2],
    ['mdadm.conf donne un nom stable à la grappe, l\'initramfs le connaît tôt, fstab la monte.', 'mdadm.conf + dracut + fstab.', 'mdadm.conf + dracut + fstab.'], [['mkfs efface tout.', 'mkfs kaymse7 kolchi.', 'mkfs erases everything.']], ['raid', 'demarrage'])
];

export const chapter: Chapter = {
  id: 'raid', module: 'linux', order: 10,
  title: L(['TP8 — RAID logiciel (mdadm)', 'TP8 — RAID logiciel (mdadm)', 'TP8 — Software RAID (mdadm)']),
  summary: L(['RAID 0, 1 et 5 : principe, capacité, création avec mdadm, montage au démarrage, panne simulée, remplacement, disque de secours.', 'RAID 0, 1, 5 : capacité, mdadm, panne, remplacement, spare.', 'RAID 0, 1 and 5: principle, capacity, mdadm, boot mount, simulated failure, replacement, spare.']),
  estimatedMinutes: 45,
  sections: [
    key(['**RAID 0** : vitesse, **aucune** sécurité. **RAID 1** : miroir, copie sur chaque disque. **RAID 5** : données + **parité** réparties, survit à **une** panne. Outil : `mdadm`, état : `cat /proc/mdstat`.', '**RAID 0** : sor3a, bla sécurité. **RAID 1** : miroir. **RAID 5** : parité, kayste7mel panne **wa7da**. `mdadm` w `/proc/mdstat`.', '**RAID 0**: speed, no safety. **RAID 1**: mirror. **RAID 5**: striped data + **parity**, survives **one** failure. Tool: `mdadm`.']),
    anim('RaidLevels'),
    table([['Niveau', 'Niveau', 'Level'], ['Disques min', 'Min disques', 'Min disks'], ['Capacité utile', 'Capacité', 'Usable capacity'], ['Pannes supportées', 'Pannes', 'Failures survived'], ['Dans le TP', 'F TP', 'In the lab']], [
      ['RAID 0', '2', 'n × taille', '0', '2 × 1 Go → **2 Go**'], ['RAID 1', '2', '1 × taille', 'n − 1', '2 × 2 Go → **2 Go**'], ['RAID 5', '3', '(n − 1) × taille', '1', '4 × 1 Go → **3 Go**']
    ]),
    h(['1. Créer un volume (même recette pour 0, 1, 5)', '1. Creer volume (nefs recette)', '1. Creating a volume (same recipe for 0, 1, 5)']),
    steps(['Recette', 'Recette', 'Recipe'], [
      { t: ['Installer et repérer', 'Installer w chouf', 'Install and identify'], b: ['L\'énoncé cite apt-get, mais sur RHEL c\'est **dnf**.', 'F RHEL : **dnf**, machi apt-get.', 'On RHEL use **dnf**, not apt-get.'], code: 'dnf install mdadm\nlsblk' },
      { t: ['Créer', 'Creer', 'Create'], b: ['-C créer, -n nombre de disques, -l niveau.', '-C, -n, -l.', '-C create, -n devices, -l level.'], code: 'mdadm -C /dev/md0 -n 2 -l raid0 /dev/sdb1 /dev/sdc1\nmdadm -C /dev/md1 -n 2 -l raid1 /dev/sdd /dev/sde' },
      { t: ['Vérifier', 'Vérifier', 'Check'], b: ['Résumé, puis détails.', 'Résumé w détails.', 'Summary, then details.'], code: 'cat /proc/mdstat\nmdadm --detail /dev/md1' },
      { t: ['Formater et monter', 'Formater w monter', 'Format and mount'], b: ['Le volume md se traite comme un disque normal.', 'Bhal disque 3adi.', 'Treat md like a normal disk.'], code: 'mkfs -t ext4 /dev/md1\nmkdir /mnt/md1\nmount /dev/md1 /mnt/md1' },
      { t: ['Rendre permanent', 'Permanent', 'Make it permanent'], b: ['fstab + mdadm.conf + initramfs.', 'fstab + mdadm.conf + dracut.', 'fstab + mdadm.conf + initramfs.'], code: 'echo "/dev/md1 /mnt/md1 ext4 defaults,nofail,discard 0 0" >> /etc/fstab\nmdadm --detail --scan > /etc/mdadm.conf\ndracut -H -f /boot/initramfs-$(uname -r).img $(uname -r)' }
    ]),
    tip(['`nofail` : la machine démarre même si le RAID manque. Sans `mdadm.conf`, la grappe peut revenir sous un autre nom (/dev/md127).', '`nofail` : kaydémarrer ta bla RAID. Bla `mdadm.conf` → /dev/md127.', '`nofail`: boot even if the array is missing. Without `mdadm.conf` it may come back as /dev/md127.']),
    h(['2. RAID 0 : la panne', '2. RAID 0 : panne', '2. RAID 0: failure']),
    p(['On retire sdb de la VM : la moitié des morceaux de chaque fichier manque, le volume est **indisponible**. Avec un disque neuf, il faut **tout recréer** : les données sont perdues.', 'N7iydo sdb → ness d les morceaux mcha → volume **mcha**. Khass n3awdo **kolchi**, data da3et.', 'Remove sdb: half the chunks are gone, the volume is **unavailable**. You must **recreate** it; the data is lost.']),
    h(['3. RAID 1 : panne et remède', '3. RAID 1 : panne w dwa', '3. RAID 1: failure and fix']),
    code(`mdadm /dev/md1 --fail /dev/sdd          # déclarer sdd défaillant
cat /proc/mdstat                         # (F) et [_U] : dégradé, mais les fichiers sont là
mdadm --remove /dev/md1 /dev/sdd         # le retirer
# éteindre, remplacer le disque, rallumer, lsblk
mdadm --add /dev/md1 /dev/sdf            # ajouter le neuf
cat /proc/mdstat                         # recovery = ... % : reconstruction`),
    table(['/proc/mdstat', ['Sens', 'Ma3na', 'Meaning']], [
      ['`[2/2] [UU]`', ['2 disques prévus, 2 actifs', 'kolchi khdam', '2 expected, 2 up']], ['`[2/1] [_U]`', ['dégradé : le premier manque', 'dégradé', 'degraded: first one missing']], ['`(F)`', ['faulty, disque en panne', 'faulty', 'faulty']], ['`(S)`', ['spare, disque de secours', 'spare', 'spare']], ['`recovery`', ['reconstruction en cours', 'reconstruction', 'rebuilding']]
    ]),
    h(['4. Disque de secours (spare)', '4. Spare', '4. Spare disk']),
    code(`mdadm --add /dev/md1 /dev/sdg     # les 2 places sont prises → sdg devient (S)
mdadm /dev/md1 -f /dev/sdf        # panne de sdf
cat /proc/mdstat                  # la reconstruction démarre seule sur sdg`),
    h(['5. RAID 5', '5. RAID 5', '5. RAID 5']),
    code(`umount /mnt/md0 /mnt/md1
mdadm -S /dev/md0                 # -S : stopper une grappe
mdadm -S /dev/md1
mdadm -C /dev/md5 -n 4 -l raid5 /dev/sdb /dev/sdc /dev/sde /dev/sdf
cat /proc/mdstat                  # synchronisation initiale de la parité
mkfs -t ext4 /dev/md5
mkdir /mnt/md5 && mount /dev/md5 /mnt/md5
mdadm --detail /dev/md5           # Array Size : environ 3 Go`),
    p(['Pour chaque bande, un disque garde la **parité** (un XOR des autres). Si un disque tombe, on recalcule son contenu : données A = 5 (101), B = 3 (011) → parité 101 ⊕ 011 = 110 ; B perdu = 101 ⊕ 110 = 011.', '**Parité** = XOR. A = 101, B = 011 → P = 110. B da3 → 101 ⊕ 110 = 011.', '**Parity** is an XOR: A = 101, B = 011 → P = 110. Lose B → 101 ⊕ 110 = 011.']),
    trap(['Après la panne, réinsérer le disque **ne suffit pas toujours** : s\'il apparaît `removed` dans `mdadm --detail`, le remettre avec `mdadm --add /dev/md5 /dev/sdX`, puis suivre la reconstruction. Une 2ᵉ panne pendant ce temps = données perdues.', 'Disque rje3 walakin `removed` ? → `mdadm --add /dev/md5 /dev/sdX`. Panne 2 f reconstruction = kolchi da3.', 'A reinserted disk may still show as `removed`: run `mdadm --add /dev/md5 /dev/sdX`. A second failure while rebuilding loses the data.']),
    exam(['Le schéma de l\'énoncé écrit « Volume RAID0 » au-dessus de /dev/md5 : c\'est une coquille, c\'est bien du **RAID 5**. Et retiens : RAID ≠ sauvegarde.', 'F schéma « RAID0 » 3la md5 = ghalta, howa **RAID 5**. RAID ≠ sauvegarde.', 'The figure labels /dev/md5 "RAID0": a typo, it is **RAID 5**. RAID is not a backup.']),
    quiz('rd-01', 'rd-02', 'rd-03', 'rd-04', 'rd-05', 'rd-06', 'rd-07')
  ],
  keyPoints: [
    ['Capacité : RAID 0 = n, RAID 1 = 1, RAID 5 = n − 1 disques.', 'n · 1 · n − 1.', 'n · 1 · n − 1 disks.'],
    ['mdadm -C (créer), --fail, --remove, --add, -S (stopper), --detail.', '-C, --fail, --remove, --add, -S.', '-C, --fail, --remove, --add, -S.'],
    ['fstab + mdadm.conf + dracut pour le redémarrage.', 'fstab + mdadm.conf + dracut.', 'fstab + mdadm.conf + dracut.']
  ].map((k) => L(k as [string, string, string]))
};

export const exercises = [
  ex('rd-x1', 3, ['RAID 5 : créer, casser, réparer', 'RAID 5 : creer, khesser, selle7', 'RAID 5: create, break, repair'],
    ['Quatre disques de 1 Go (/dev/sdb, sdc, sde, sdf). 1) Créer /dev/md5 en RAID 5 et le monter en ext4 sur /mnt/md5. 2) Quelle capacité, pourquoi ? 3) sdc tombe en panne : les fichiers sont-ils lisibles, que montre /proc/mdstat ? 4) Remplacer sdc par sdh. 5) Rendre la configuration permanente.',
     '4 disques 1 Go (sdb, sdc, sde, sdf). 1) /dev/md5 RAID 5, ext4, /mnt/md5. 2) Capacité, 3lach ? 3) sdc khser : wach fichiers kayt9raw ? mdstat ? 4) Beddel sdc b sdh. 5) Permanent.',
     'Four 1 GB disks (sdb, sdc, sde, sdf). 1) Create /dev/md5 as RAID 5, mount as ext4 on /mnt/md5. 2) Capacity and why? 3) sdc fails: are files readable, what does /proc/mdstat show? 4) Replace sdc with sdh. 5) Make it permanent.'],
    [['La parité occupe l\'équivalent d\'un disque.', 'Parité = 1 disque.', 'Parity takes one disk\'s worth.']],
    [
      { t: ['1. Création', '1. Création', '1. Create'], b: ['', '', ''], code: 'mdadm -C /dev/md5 -n 4 -l raid5 /dev/sdb /dev/sdc /dev/sde /dev/sdf\nmkfs -t ext4 /dev/md5\nmkdir /mnt/md5\nmount /dev/md5 /mnt/md5' },
      { t: ['2. Capacité', '2. Capacité', '2. Capacity'], b: ['(4 − 1) × 1 Go = **3 Go** : un disque sur quatre, réparti, sert à la parité.', '**3 Go**.', '(4 − 1) × 1 GB = **3 GB**.'] },
      { t: ['3. Panne', '3. Panne', '3. Failure'], b: ['Oui, **lisibles** : le contenu de sdc est recalculé par la parité. mdstat affiche `[4/3] [U_UU]`, volume dégradé.', 'Ah, **kayt9raw** (parité). `[4/3] [U_UU]`.', 'Yes, **readable** through parity. `[4/3] [U_UU]`, degraded.'] },
      { t: ['4. Remplacement', '4. Remplacement', '4. Replacement'], b: ['Puis suivre la reconstruction.', 'Tebbe3 reconstruction.', 'Then watch the rebuild.'], code: 'mdadm /dev/md5 --fail /dev/sdc\nmdadm --remove /dev/md5 /dev/sdc\nmdadm --add /dev/md5 /dev/sdh\ncat /proc/mdstat' },
      { t: ['5. Permanent', '5. Permanent', '5. Permanent'], b: ['', '', ''], code: 'echo "/dev/md5 /mnt/md5 ext4 defaults,nofail,discard 0 0" >> /etc/fstab\nmdadm --detail --scan > /etc/mdadm.conf\ndracut -H -f /boot/initramfs-$(uname -r).img $(uname -r)' }
    ],
    ['3 Go utiles ; [U_UU] après la panne, données lisibles ; --fail, --remove, --add ; fstab + mdadm.conf + dracut.', '3 Go ; [U_UU] ; --fail, --remove, --add.', '3 GB; [U_UU], data readable; --fail, --remove, --add.'],
    [['Relancer mdadm -C sur une grappe dégradée : on risque d\'écraser les données. On répare avec --add.', '-C 3la grappe khassra kaymse7 ! Khdem b --add.', 'Never re-run -C on a degraded array; repair with --add.']],
    { rubric: [rb('mdadm -C … raid5', 2, 'mdadm && -n 4 && raid5', 'mdadm && -n 4 && -l 5', 'mdadm && --level=5'), rb(['3 Go', '3 Go', '3 GB'], 1, '3 go', '3go', '3 gb'), rb('--fail / --remove', 1, '--remove', '-r /dev/sdc'), rb('--add /dev/sdh', 2, '--add && sdh', '-a && sdh'), rb('mdadm.conf', 1, 'mdadm.conf')] })
];
export const flashcards = [];
export const reference = [
  ref('r-raid-1', 'mdadm -C /dev/mdX -n N -l raid0|raid1|raid5 DISQUES', ['Créer un RAID', 'Creer RAID', 'Create a RAID']),
  ref('r-raid-2', 'cat /proc/mdstat · mdadm --detail /dev/mdX', ['État du RAID', 'État', 'RAID status']),
  ref('r-raid-3', 'mdadm /dev/mdX --fail D · --remove D · --add D', ['Panne, retrait, ajout (ou spare)', 'Panne, 7iyed, zid', 'Fail, remove, add (or spare)']),
  ref('r-raid-4', 'mdadm --detail --scan > /etc/mdadm.conf', ['Enregistrer la configuration', 'mdadm.conf', 'Save the configuration']),
  ref('r-raid-5', 'mdadm -S /dev/mdX', ['Stopper une grappe', 'Stop', 'Stop an array'])
];
