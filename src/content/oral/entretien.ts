/**
 * Oral coach — « La communication lors d'un entretien d'embauche » (Communication professionnelle 3),
 * Fayssal's part only: Partie 4, étude de cas et conclusion (slides 16 → 21). Source: communication/script_fayssal.
 * Spoken language is French: `en` holds the text to say (French), `fr` holds an English gloss.
 */
import type { Slide, Sentence } from './rmrf';

const s = (say: string, dar: string, gloss: string, idea?: string): Sentence => ({ en: say, dar, fr: gloss, idea });

export const SLIDES: Slide[] = [
  {
    n: 16,
    title: '16 Partie 04 : étude de cas et conclusion',
    keywords: ['merci', 'Ismail', 'dernière', 'partie', 'étude', 'cas', 'conclusion'],
    cues: '« Merci Ismail… » → dernière partie : étude de cas + conclusion (≈ 5 s, avance d’un pas, souris)',
    sentences: [
      s('Merci Ismail.', 'Choukran Ismail.', 'Thank you, Ismail.', 'Remercier'),
      s('Je vais maintenant vous présenter la dernière partie : une étude de cas et la conclusion.', 'Daba ghadi n9ddem likom akhir partie : étude de cas w conclusion.', 'I will now present the last part: a case study and the conclusion.', 'Annoncer')
    ]
  },
  {
    n: 17,
    title: '17 Simulation d’un entretien',
    keywords: ['simulation', 'développeur', 'junior', 'pourquoi', 'choisir', 'stages', 'entreprise', 'motivation', 'concret'],
    cues: 'Dev web junior → « Pourquoi vous ? » → 2 stages + lien entreprise + motivation → court et concret (compte 1, 2, 3 sur les doigts)',
    sentences: [
      s('Après l’analyse, passons à la pratique avec une simulation d’entretien.', 'Mn ba3d l analyse, ndouzo l pratique b simulation dyal entretien.', 'After the analysis, let’s move on to practice with a mock interview.', 'Transition'),
      s('Un candidat postule comme développeur web junior.', 'Wa7d l candidat 7tt candidature ka développeur web junior.', 'A candidate applies for a junior web developer job.'),
      s('Le recruteur lui pose une question qu’on entend dans presque tous les entretiens : pourquoi devrions-nous vous choisir ?', 'Recruteur kaysowlou so2al kaytsme3 f ga3 les entretiens ta9riban : 3lach khassna nkhtarouk ?', 'The recruiter asks a question heard in almost every interview: why should we choose you?', '« Pourquoi vous ? »'),
      s('Voici sa réponse : j’ai fait deux stages en développement web et j’aime travailler en équipe.', 'Hahowa jwabou : dert jouj stages f développement web w kanbghi nkhdem f équipe.', 'Here is his answer: I did two internships in web development and I like teamwork.', 'Lire naturellement'),
      s('Votre entreprise crée des outils pour les PME : je veux y apporter mes compétences et continuer à progresser.', 'Charika dyalkom katsayb outils l PME : bghit nzid les compétences dyali w nb9a ntqddem.', 'Your company builds tools for SMEs: I want to bring my skills and keep growing.'),
      s('Cette réponse est bonne pour trois raisons.', 'Had jwab mzyan 3la 9bel 3 d l asbab.', 'This answer is good for three reasons.', '3 raisons'),
      s('Elle donne des compétences concrètes, les deux stages ; elle fait le lien avec l’entreprise ; et elle montre la motivation.', 'Kat3ti compétences concrètes (2 stages), katrbet m3a charika, w katbayyen motivation.', 'It gives concrete skills, the two internships; it links to the company; and it shows motivation.', 'Compétences + entreprise + motivation'),
      s('C’est court, concret et lié au poste.', '9sir, concret w mrbout b l poste.', 'Short, concrete and tied to the job.', 'Court et concret')
    ]
  },
  {
    n: 18,
    title: '18 Comparaison de deux candidats',
    keywords: ['comparons', 'même', 'diplôme', 'compétences', 'regard', 'vagues', 'refusée', 'STAR', 'écoute', 'retenu', 'communication', 'problématique'],
    cues: 'Mêmes compétences · A : regard fuyant, bras croisés, vague, coupe la parole → refusé · B : regard, sourire, STAR, écoute, questions → retenu · différence = communication',
    sentences: [
      s('Maintenant, comparons deux candidats qui ont le même diplôme et les mêmes compétences.', 'Daba, n9arno jouj candidats 3endhom nefs diplôme w nefs compétences.', 'Now let’s compare two candidates with the same degree and the same skills.', 'Mêmes compétences'),
      s('Le candidat A ne s’est pas préparé : il évite le regard, il croise les bras, ses réponses sont vagues et il coupe la parole au recruteur.', 'Candidat A ma wjjedch rasou : kayhreb b 3inih, kaykrwez ydih, ajwiba ghamda w kay9te3 l kalam 3la recruteur.', 'Candidate A did not prepare: he avoids eye contact, crosses his arms, gives vague answers and interrupts the recruiter.', 'A non préparé'),
      s('Résultat : sa candidature est refusée.', 'Natija : candidature dyalou trfdat.', 'Result: his application is rejected.', 'A refusé'),
      s('Le candidat B, lui, s’est préparé : il regarde le recruteur, il sourit, il structure ses réponses avec la méthode STAR, il écoute et il pose des questions pertinentes.', 'Candidat B wjjed rasou : kaychouf f recruteur, kaytbessem, kaynddem ajwiba b méthode STAR, kaysme3 w kaysowl as2ila f blasthom.', 'Candidate B prepared: he looks at the recruiter, smiles, structures answers with the STAR method, listens and asks relevant questions.', 'B préparé : STAR'),
      s('Résultat : il est retenu.', 'Natija : t9bel.', 'Result: he is hired.', 'B retenu'),
      s('La différence entre les deux ne vient donc pas des compétences, mais de la communication.', 'Donc l far9 binathom machi f compétences, walakin f communication.', 'So the difference does not come from skills but from communication.', 'Différence = communication'),
      s('C’est exactement la réponse à notre problématique de départ.', 'Hadi hiya bdebt jawab 3la problématique dyalna mn lowel.', 'That is exactly the answer to our initial question.')
    ]
  },
  {
    n: 19,
    title: '19 Trois recommandations',
    keywords: ['candidat', 'B', 'trois', 'recommandations', 'préparer', 'entreprise', 'STAR', 'non-verbal', 'regard', 'sourire', 'posture', 'voix', 'entraîner', 'filmer'],
    cues: '1. Se préparer (entreprise + 3 exemples STAR) · 2. Non-verbal (regard, sourire, posture, voix) · 3. S’entraîner (ami, se filmer) — lève 1, 2, 3 doigts',
    sentences: [
      s('Alors, comment devenir le candidat B ? Voici trois recommandations simples.', 'Iwa, kifach tweli candidat B ? Hahoma 3 nasa2i7 sahlin.', 'So how do you become candidate B? Here are three simple tips.', 'Transition'),
      s('Un : se préparer. Se renseigner sur l’entreprise et préparer trois exemples concrets avec la méthode STAR.', 'Wa7d : wjjed rasek. 3ref charika w wjjed 3 amthila b STAR.', 'One: prepare. Research the company and prepare three concrete STAR examples.', 'Se préparer'),
      s('Deux : soigner le non-verbal. Le regard, le sourire, une posture ouverte et une voix posée.', 'Jouj : 3tti ahammiya l non-verbal. Chouf, tbessem, posture m7loula w sout hadi.', 'Two: mind your body language. Eye contact, smile, open posture and a calm voice.', 'Non-verbal'),
      s('Trois : s’entraîner. Simuler l’entretien avec un ami, ou se filmer pour corriger ses erreurs.', 'Tlata : tdreb. Dir simulation m3a sa7bek wla sowwer rasek bach tsle7 l ghalat.', 'Three: practise. Rehearse with a friend, or film yourself to fix your mistakes.', 'S’entraîner')
    ]
  },
  {
    n: 20,
    title: '20 Conclusion et ouverture',
    keywords: ['conclure', 'clé', 'entretien', 'réussi', 'compétences', 'égales', 'écouter', 'convaincre', 'piliers', 'verbal', 'non-verbal', 'écoute', 'visioconférence', 'intelligence', 'artificielle', 'écran'],
    cues: 'Clé de la réussite · à compétences égales → se présenter, écouter, convaincre · 3 piliers : verbal, non-verbal, écoute · ouverture : visio + IA → convaincre à travers un écran ? (pause 2 s)',
    sentences: [
      s('Pour conclure : la communication est la clé d’un entretien réussi.', 'Bach nkhtmo : communication hiya sarout dyal entretien naje7.', 'To conclude: communication is the key to a successful interview.', 'Clé de la réussite'),
      s('À compétences égales, c’est le candidat qui sait se présenter, écouter et convaincre qui est retenu.', 'Ila kanet compétences kifkif, candidat li kay3ref y9ddem rasou, ysme3 w y9ne3 howa li kayt9bel.', 'With equal skills, the candidate who can present, listen and convince gets the job.'),
      s('Elle repose sur trois piliers : le verbal, le non-verbal et l’écoute active.', 'Katbna 3la 3 rkayez : verbal, non-verbal w écoute active.', 'It rests on three pillars: verbal, non-verbal and active listening.', '3 piliers'),
      s('Et pour ouvrir le sujet, une question.', 'W bach n7ello l mawdo3, so2al.', 'And to open the topic, a question.', 'Ouverture'),
      s('Aujourd’hui, de plus en plus d’entretiens se passent en visioconférence, et certaines entreprises utilisent même l’intelligence artificielle pour recruter.', 'Lyoum, bzaf d les entretiens kaywlliw b visio, w chi charikat kaysta3mlo 7ta l IA f recrutement.', 'Today more and more interviews happen by video call, and some companies even use AI to recruit.', 'Visio + IA'),
      s('Alors, comment adapter sa communication pour convaincre à travers un écran ?', 'Iwa, kifach t3addel communication dyalek bach t9ne3 mn wra écran ?', 'So how do you adapt your communication to convince through a screen?', 'Question → pause 2 s')
    ]
  },
  {
    n: 21,
    title: '21 Merci',
    keywords: ['merci', 'attention', 'prêts', 'questions'],
    cues: 'Merci + « prêts pour vos questions » — sourire, regarder le jury, rester en place',
    sentences: [
      s('Merci pour votre attention.', 'Choukran 3la ntibahkom.', 'Thank you for your attention.'),
      s('Nous sommes prêts à répondre à vos questions.', 'Ana w l groupe wajdin njawbo 3la as2ilatkom.', 'We are ready to answer your questions.')
    ]
  }
];

export const TRANSITIONS: [string, string][] = [
  ['15→16', 'Merci Ismail. Je vais maintenant vous présenter la dernière partie.'],
  ['16→17', 'Après l’analyse, passons à la pratique avec une simulation d’entretien.'],
  ['17→18', 'Maintenant, comparons deux candidats qui ont le même diplôme et les mêmes compétences.'],
  ['18→19', 'Alors, comment devenir le candidat B ? Voici trois recommandations simples.'],
  ['19→20', 'Pour conclure : la communication est la clé d’un entretien réussi.'],
  ['fin', 'Merci pour votre attention. Nous sommes prêts à répondre à vos questions.']
];

/** [term, darija, fr, en] */
export const TECH: [string, string, string, string][] = [
  ['STAR', 'Situation, Tâche, Action, Résultat : tjaweb b mithal concret w mnddem.', 'Situation, Tâche, Action, Résultat : une méthode pour répondre aux questions sur l’expérience avec un exemple concret et structuré.', 'Situation, Task, Action, Result: a way to answer experience questions with a concrete, structured example.'],
  ['Non-verbal', 'Chouf, tbessima, posture, gestes, sout.', 'Regard, sourire, posture, gestes, voix : tout ce qui communique sans les mots.', 'Eye contact, smile, posture, gestures, voice.'],
  ['Écoute active', 'Tsme3 mzyan, ma t9te3ch l kalam, t3awd tsowl ila ma fhmtich.', 'Écouter sans couper, reformuler, poser une question si on n’a pas compris.', 'Listen without interrupting, rephrase, ask when unsure.']
];

/** [question, model answer (to say), darija explanation, expected keywords] */
export const QA: [string, string, string, string[]][] = [
  ['Que veut dire STAR ?', 'Situation, Tâche, Action, Résultat. C’est une méthode pour répondre aux questions sur l’expérience avec un exemple concret et structuré.', 'S-T-A-R : t7ki mithal b tartib.', ['situation', 'tâche', 'action', 'résultat']],
  ['Pourquoi le candidat A a échoué alors qu’il avait les mêmes compétences ?', 'Parce que le recruteur ne juge pas seulement les compétences, mais aussi la façon de les présenter. Un mauvais non-verbal et des réponses vagues donnent une impression de manque de motivation ou de confiance.', 'Recruteur kaychouf 7ta kifach kat9ddem rasek, machi ghir compétences.', ['présenter', 'non-verbal', 'motivation', 'confiance']],
  ['Quel est le conseil le plus important ?', 'La préparation, parce qu’elle réduit le stress et permet d’avoir des exemples prêts. Les autres conseils en découlent.', 'Préparation : kat9ell stress w kat3tik amthila wajdin.', ['préparation', 'stress', 'exemples']],
  ['Comment gérer le stress pendant l’entretien ?', 'Bien se préparer, respirer lentement avant d’entrer, prendre quelques secondes pour réfléchir avant de répondre. On peut aussi demander de reformuler une question.', 'Wjjed, tneffes b chwiya, khod chi thawani 9bel ma tjaweb.', ['préparer', 'respirer', 'réfléchir', 'reformuler']],
  ['Et en visioconférence, qu’est-ce qui change ?', 'Regarder la caméra et non l’écran pour donner l’impression de regarder le recruteur, soigner la lumière et le son, avoir un fond neutre, et tester la connexion avant.', 'Chouf f caméra, dow w sout mzyanin, fond neutre, testi connexion.', ['caméra', 'lumière', 'son', 'connexion']],
  ['Que faire si on ne connaît pas la réponse à une question technique ?', 'Être honnête, expliquer comment on chercherait la solution et montrer sa capacité d’apprentissage. Il ne faut jamais inventer.', 'Koun sadi9, gol kifach ghadi t9lleb, w ma tkhtar3ch.', ['honnête', 'chercher', 'apprentissage', 'inventer']]
];

/** Quiz: [question, options, correct index] */
export const QUIZ: [string, string[], number][] = [
  ['Ma partie commence à quelle slide ?', ['12', '14', '16', '18'], 2],
  ['Je parle juste après…', ['Ismail', 'personne', 'la conclusion', 'le jury'], 0],
  ['Poste du candidat dans la simulation ?', ['Data analyst', 'Développeur web junior', 'Chef de projet', 'Commercial'], 1],
  ['Question du recruteur ?', ['Quel est votre défaut ?', 'Pourquoi devrions-nous vous choisir ?', 'Où vous voyez-vous dans 5 ans ?', 'Quel salaire ?'], 1],
  ['Combien de stages dans la réponse ?', ['1', '2', '3', 'aucun'], 1],
  ['Les 3 raisons d’une bonne réponse ?', ['Diplôme, âge, salaire', 'Compétences, lien avec l’entreprise, motivation', 'Humour, rapidité, longueur', 'Stages, loisirs, famille'], 1],
  ['Le candidat A…', ['est retenu', 'est refusé', 'est en attente', 'n’est pas comparé'], 1],
  ['Méthode utilisée par le candidat B ?', ['SMART', 'STAR', 'SWOT', 'PDCA'], 1],
  ['La différence entre A et B vient…', ['du diplôme', 'des compétences', 'de la communication', 'de l’âge'], 2],
  ['Recommandation n°2 ?', ['Se préparer', 'Soigner le non-verbal', 'S’entraîner', 'Négocier le salaire'], 1],
  ['Les 3 piliers de la conclusion ?', ['Verbal, non-verbal, écoute active', 'CV, lettre, entretien', 'Stage, diplôme, projet', 'Regard, sourire, voix'], 0],
  ['Sujet de l’ouverture ?', ['Le télétravail', 'Visio et IA dans le recrutement', 'Les réseaux sociaux', 'Le salaire'], 1],
  ['Après la question d’ouverture, je…', ['passe vite à Merci', 'marque une pause de 2 secondes', 'lis la slide', 'regarde l’écran'], 1],
  ['Durée visée pour ma partie ?', ['≈ 1 min', '≈ 3 min', '≈ 6 min', '≈ 10 min'], 1]
];

export const CHECKLIST = [
  'Slides 16 → 21 qui s’affichent, et savoir qui avance les slides',
  'Debout et prêt pendant qu’Ismail parle (pas de téléphone)',
  'Pieds stables, mains visibles, bras non croisés',
  'Regarder le public et le jury, pas l’écran · chouf f nas',
  'Parler lentement et fort, pause après chaque idée',
  'Compter sur les doigts : 3 raisons (17), 3 conseils (19)',
  'Pause de 2 s après la question d’ouverture (20)',
  'Sourire · appliquer ce que tu présentes'
];
export const WARMUP = ['candidature', 'recruteur', 'pertinentes', 'visioconférence', 'intelligence artificielle'];
