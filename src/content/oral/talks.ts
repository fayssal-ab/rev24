/** Talks available in the oral coach (profile → Présentation orale, only for accounts with the `oral` feature). */
import * as rmrf from './rmrf';
import * as entretien from './entretien';
import * as simulation from './simulation';
import type { Slide } from './rmrf';

type T3 = [string, string, string];
export interface Talk {
  id: string;
  /** short label for the switcher */
  label: string;
  title: string;
  sub: T3;
  /** speech synthesis / recognition locale variants */
  voices: [string, string][];
  /** label of the gloss line (the `fr` field of a sentence) */
  glossLabel: string;
  slides: Slide[];
  total: number;
  targetMs: number;
  /** target seconds per slide [min, max] */
  perSlide: [number, number];
  transitions: [string, string][];
  tech: [string, string, string, string][];
  facts: string[];
  lexicon: [string, string, string, string][];
  qa: [string, string, string, string[]][];
  quiz: [string, string[], number][];
  checklist: string[];
  warmup: string[];
  /** slide image (falls back to the drawn preview) */
  image?: (n: number) => string;
  hasPrudent: boolean;
  voiceTest: string;
}

export const TALKS: Talk[] = [
  {
    id: 'rmrf',
    label: 'rm -rf /',
    title: 'Coach oral · rm -rf /',
    sub: ['Slides 9 → 12 · environ 4 minutes · en anglais', 'Slides 9 → 12 · ta9riban 4 d9aye9 · b l anglais', 'Slides 9 → 12 · about 4 minutes · in English'],
    voices: [['en-US', 'English (US)'], ['en-GB', 'English (UK)']],
    glossLabel: 'FR',
    slides: rmrf.SLIDES,
    total: 12,
    targetMs: 240000,
    perSlide: [45, 60],
    transitions: rmrf.TRANSITIONS.map((t, k) => [['8→9', '9→10', '10→11', '11→12', 'fin'][k], t]),
    tech: rmrf.TECH,
    facts: rmrf.FACTS,
    lexicon: rmrf.LEXICON,
    qa: rmrf.QA,
    quiz: rmrf.QUIZ,
    checklist: rmrf.CHECKLIST,
    warmup: rmrf.WARMUP,
    hasPrudent: true,
    voiceTest: 'Linux does exactly what you tell it.'
  },
  {
    id: 'entretien',
    label: 'Entretien d’embauche',
    title: 'Coach oral · Entretien d’embauche',
    sub: ['Partie 4 (Fayssal) · slides 16 → 21 · environ 3 minutes · en français', 'Partie 4 (Fayssal) · slides 16 → 21 · ta9riban 3 d9aye9 · b l français', 'Part 4 (Fayssal) · slides 16 → 21 · about 3 minutes · in French'],
    voices: [['fr-FR', 'Français (France)'], ['fr-CA', 'Français (Canada)']],
    glossLabel: 'EN',
    slides: entretien.SLIDES,
    total: 21,
    targetMs: 180000,
    perSlide: [25, 50],
    transitions: entretien.TRANSITIONS,
    tech: entretien.TECH,
    facts: [],
    lexicon: [],
    qa: entretien.QA,
    quiz: entretien.QUIZ,
    checklist: entretien.CHECKLIST,
    warmup: entretien.WARMUP,
    image: (n) => `/oral/entretien/slide${n}.png`,
    hasPrudent: false,
    voiceTest: 'La communication est la clé d’un entretien réussi.'
  },
  {
    id: 'simulation',
    label: 'Simulation (recruteur)',
    title: 'Coach oral · Simulation d’entretien',
    sub: ['Jeu de rôle · tu es le recruteur : seulement tes questions, les 2 candidats répondent · ≈ 2 minutes · en français', 'Jeu de rôle · nta recruteur : ghir les questions dyalek, 2 candidats kayjawbo · ≈ 2 d9aye9', 'Role-play · you are the recruiter: only your questions, 2 candidates answer · ≈ 2 min · in French'],
    voices: [['fr-FR', 'Français (France)'], ['fr-CA', 'Français (Canada)']],
    glossLabel: 'EN',
    slides: simulation.SLIDES,
    total: 3,
    targetMs: 120000,
    perSlide: [15, 60],
    transitions: simulation.TRANSITIONS,
    tech: [],
    facts: [],
    lexicon: [],
    qa: [],
    quiz: [],
    checklist: simulation.CHECKLIST,
    warmup: simulation.WARMUP,
    hasPrudent: false,
    voiceTest: 'Bonjour, installez-vous. Pouvez-vous vous présenter ?'
  }
];
