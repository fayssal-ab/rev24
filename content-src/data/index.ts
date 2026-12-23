import { L } from '../lib';
import type { Module } from '../../src/lib/schema';
import * as intro from './intro';
import * as rappel from './rappel';
import * as pandas from './pandas';
import * as nettoyage from './nettoyage';
import * as visu from './visu';
import * as tests from './tests';
import * as demos from './demos';
import * as blanc from './blanc';
import * as acp from './acp';

/** Every chapter of the course is open again (the test is over); the proofs and the mock test stay. */
void blanc; // contrôle terminé : examen blanc retiré
const parts = [intro, rappel, pandas, nettoyage, visu, tests, demos, acp];

export const module: Module = {
  id: 'data',
  title: L(['Analyse de données', 'Analyse de données', 'Data analysis']),
  subtitle: L(['Pr. A. Kadiri — statistiques, pandas, nettoyage, visualisation, tests d\'hypothèses et démonstrations', 'Pr. A. Kadiri — statistiques, pandas, nettoyage, visualisation, tests w démonstrations', 'Pr. A. Kadiri — statistics, pandas, cleaning, visualisation, hypothesis tests and proofs']),
  color: '#00844e',
  icon: 'chart',
  theme: 'violet',
  chapters: parts.map((p) => p.chapter.id),
  upcoming: [{ id: 'chap3', order: 4.5, title: L(['Chap 3 — (pas encore sur le Drive)', 'Fasl 3 — (mazal ma kaynch f Drive)', 'Ch. 3 — (not on the Drive yet)']) }],
  annales: [],
  weights: { tests: 5, pandas: 4, demos: 3, acp: 3, nettoyage: 3, rappel: 3, visu: 2, 'd-intro': 1 }
};

export const chapters = parts.map((p) => p.chapter);
export const questions = parts.flatMap((p) => p.questions);
export const exercises = parts.flatMap((p) => p.exercises);
export const flashcards = parts.flatMap((p) => p.flashcards);
export const reference = parts.flatMap((p) => p.reference);
export const missions = [];
