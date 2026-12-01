/**
 * Oral coach — role-play « Simulation d'un entretien » (Communication professionnelle 3).
 * Fayssal plays the RECRUITER: only his lines (the questions) are here; the two candidates answer
 * on their own, so their answers are deliberately not part of the script.
 * Spoken language is French: `en` holds the text to say (French), `fr` holds an English gloss.
 */
import type { Slide, Sentence } from './rmrf';

const s = (say: string, dar: string, gloss: string, idea?: string): Sentence => ({ en: say, dar, fr: gloss, idea });

export const SLIDES: Slide[] = [
  {
    n: 1,
    title: 'S1 Scène 1 : candidat 1 (mal préparé)',
    keywords: ['bonjour', 'installez-vous', 'présenter', 'pourquoi', 'choisir', 'merci', 'contacterons'],
    cues: 'Accueil → « Pouvez-vous vous présenter ? » (il répond) → « Pourquoi devrions-nous vous choisir ? » (il répond) → « Merci pour votre temps »',
    sentences: [
      s('Bonjour, installez-vous. Pouvez-vous vous présenter ?', 'Salam, glss. Wach t9der t9ddem rasek ?', 'Hello, have a seat. Could you introduce yourself?', 'Puis laisse le candidat 1 répondre'),
      s('Pourquoi devrions-nous vous choisir ?', '3lach khassna nkhtarouk ?', 'Why should we choose you?', 'Attends sa réponse (il hésite)'),
      s('D’accord. Merci pour votre temps. Nous vous contacterons.', 'Wakha. Choukran 3la l wa9t dyalek. Ghadi ntasslo bik.', 'All right. Thank you for your time. We will contact you.', 'Ton neutre, un peu froid')
    ]
  },
  {
    n: 2,
    title: 'S2 Scène 2 : candidat 2 (bien préparé)',
    keywords: ['bonjour', 'installez-vous', 'présenter', 'pourquoi', 'choisir', 'exemple', 'projet', 'réalisé', 'merci', 'bientôt'],
    cues: 'Mêmes 2 questions → + « Un exemple de projet ? » → « Très bien, merci… bientôt » (ton plus chaleureux)',
    sentences: [
      s('Bonjour, installez-vous. Pouvez-vous vous présenter ?', 'Salam, glss. Wach t9der t9ddem rasek ?', 'Hello, have a seat. Could you introduce yourself?', 'Puis laisse le candidat 2 répondre'),
      s('Pourquoi devrions-nous vous choisir ?', '3lach khassna nkhtarouk ?', 'Why should we choose you?', 'Attends sa réponse'),
      s('Pouvez-vous nous donner un exemple d’un projet que vous avez réalisé ?', 'Wach t9der t3tina mithal 3la chi projet dertih ?', 'Can you give us an example of a project you completed?', 'Question en plus : il est préparé'),
      s('Très bien, merci pour vos réponses. Nous vous contacterons bientôt.', 'Mzyan bzaf, choukran 3la ajwiba dyalek. Ghadi ntasslo bik 9rib.', 'Very good, thank you for your answers. We will contact you soon.', 'Sourire : ton plus chaleureux qu’en scène 1')
    ]
  },
  {
    n: 3,
    title: 'S3 Scène 3 : question au public',
    keywords: ['deux', 'candidats', 'poste', 'meilleure', 'impression', 'pourquoi'],
    cues: '« Deux candidats, même poste » → « Lequel a fait la meilleure impression ? Pourquoi ? » → laisser répondre',
    sentences: [
      s('Maintenant, nous avons vu deux candidats pour le même poste.', 'Daba chefna jouj candidats l nefs l poste.', 'We have now seen two candidates for the same job.', 'Tourne-toi vers le public'),
      s('Selon vous, quel candidat a fait la meilleure impression ? Pourquoi ?', '3la 7sabkom, ach mn candidat 3ta a7san impression ? 3lach ?', 'In your opinion, which candidate made the better impression? Why?', 'Laisse quelques secondes au public')
    ]
  }
];

export const TRANSITIONS: [string, string][] = [
  ['début', 'Bonjour, installez-vous. Pouvez-vous vous présenter ?'],
  ['1→2', 'Bonjour, installez-vous. Pouvez-vous vous présenter ?'],
  ['2→3', 'Maintenant, nous avons vu deux candidats pour le même poste.']
];

export const CHECKLIST = [
  'Rôle : recruteur · seulement les questions, les 2 candidats répondent eux-mêmes',
  'Ordre de passage : candidat 1 (mal préparé), puis candidat 2 (bien préparé)',
  'Laisser chaque candidat finir avant la question suivante',
  'Scène 1 : ton neutre · scène 2 : ton chaleureux, question « exemple de projet » en plus',
  'Scène 3 : se tourner vers le public et attendre les réponses'
];
export const WARMUP = ['installez-vous', 'devrions-nous', 'contacterons', 'réalisé', 'impression'];
