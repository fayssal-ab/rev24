import { L } from '../lib';
import type { Module } from '../../src/lib/schema';
import * as intro from './intro';
import * as installfhs from './installfhs';
import * as demarrage from './demarrage';
import * as ccblanc from './ccblanc';
import * as ccexams from './ccexams';
import * as tp1 from './tp1';
import * as grub from './grub';
import * as systemd from './systemd';
import * as paquets from './paquets';
import * as users from './users';
import * as disques from './disques';
import * as lvm from './lvm';
import * as raid from './raid';
import * as reseau from './reseau';
import { missions as allMissions } from './missions';

void [ccblanc, ccexams]; // CC terminé : tous les chapitres sont rouverts, examens blancs retirés
const parts = [intro, tp1, installfhs, demarrage, grub, systemd, paquets, users, disques, lvm, raid, reseau];
export const missions = allMissions;

export const module: Module = {
  id: 'linux',
  title: L(['Administration Unix / Linux RHEL 9', 'Administration Unix / Linux RHEL 9', 'Unix / Linux administration (RHEL 9)']),
  subtitle: L(['Pr Zbakh — installation, FHS, shell, démarrage (GRUB, systemd), paquets, utilisateurs et droits, disques, LVM, RAID', 'Pr Zbakh — installation, FHS, shell, démarrage, paquets, users w droits, disques, LVM, RAID', 'Pr Zbakh — installation, FHS, shell, boot (GRUB, systemd), packages, users and permissions, disks, LVM, RAID']),
  color: '#2d6a3e',
  icon: 'terminal',
  theme: 'terminal',
  chapters: parts.map((p) => p.chapter.id),
  upcoming: [],
  annales: [],
  weights: { demarrage: 6, 'install-fhs': 5, grub: 5, systemd: 5, intro: 3, tp1: 3, paquets: 3, users: 4, disques: 5, lvm: 5, raid: 5, reseau: 2 }
};

export const chapters = parts.map((p) => p.chapter);
export const questions = parts.flatMap((p) => p.questions);
export const exercises = parts.flatMap((p) => p.exercises);
export const flashcards = parts.flatMap((p) => p.flashcards);
export const reference = parts.flatMap((p) => p.reference);
