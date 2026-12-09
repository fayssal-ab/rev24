import { setCtx, L, h, p, def, tip, trap, exam, key, table, steps, quiz, single, multi, order, ex, rb } from '../lib';
import type { Chapter, Question, Exercise } from '../../src/lib/schema';

/**
 * IA module — Chap 3 (RGPD) and Chap 4 (Éthique de l'IA) rewritten in full from cours/ia/03 and 04 (every section,
 * every quiz of the slides), plus a chapter for the « Devoir de contrôle · RGPD et éthique de l'IA »
 * (structure imposée, 12 études de cas, méthode d'analyse, exemple rédigé). Facts and amounts are those of the
 * slides and of the devoir; students must check the official decisions (as the devoir requires).
 */

type T3 = [string, string, string];
const NO: T3 = ['Non.', 'La.', 'No.'];
const chap = (id: string, order: number, title: T3, summary: T3, minutes: number, sections: Chapter['sections'], keyPoints: T3[]): Chapter => ({
  id, module: 'ia', order, title: L(title), summary: L(summary), estimatedMinutes: minutes, sections, keyPoints: keyPoints.map(L)
});

// =====================================================================================
// Chap 3 — RGPD
// =====================================================================================
setCtx('ia', 'i-rgpd');
export const rgpdQuestions: Question[] = [
  single('iq-40', 1, ['Pourquoi un **règlement** et non une directive ?', ' 3lach **règlement** machi directive ?', 'Why a **regulation**, not a directive?'],
    [['Il s\'applique directement et de la même façon dans les 27 États, sans transposition', 'Kaytṭbb9 direct f 27 dawla, bla transposition', 'It applies directly and identically in all 27 states'], ['Il est plus court', 'Ksser', 'It is shorter'], ['Il ne vise que les grandes entreprises', 'Ghir charikat kbar', 'Only big companies']], 0,
    ['La directive 95/46 devait être **transposée** : chaque pays faisait sa loi → règles différentes. Le RGPD est le **même texte partout**. Les États gardent quelques marges, par ex. l\'âge du consentement numérique (13 à 16 ans).', 'Directive = kol dawla katktb 9anoun dyalha ; règlement = nefs texte f ga3 l-UE.', 'Directive = transposed per country; regulation = same text everywhere.'],
    [NO, ['Il vise toute organisation : entreprise, école, association, hôpital, site web…', 'Ga3 les organisations.', 'Every organisation.']], ['cadre']),
  multi('iq-41', 1, ['Les **quatre objectifs** du RGPD :', '**4 ahdaf** dyal RGPD :', 'The GDPR\'s **four goals**:'],
    [['Renforcer les droits des individus', 'Droits dyal nass', 'Strengthen individuals\' rights'], ['Responsabiliser les organisations', 'Responsabiliser charikat', 'Make organisations accountable'], ['Harmoniser les règles en Europe', 'Harmoniser', 'Harmonise rules'], ['Sécuriser l\'environnement numérique', 'Sécuriser', 'Secure the digital environment'], ['Interdire l\'IA en Europe', 'Mna3 IA', 'Ban AI in Europe']], [0, 1, 2, 3],
    ['Droits (effacement, portabilité), responsabilisation (prouver sa conformité), harmonisation (un texte pour 27 pays), sécurité (fuite notifiée en 72 h). But d\'ensemble : **restaurer la confiance** dans le numérique.', 'Droits, responsabilité, harmonisation, sécurité → confiance.', 'Rights, accountability, harmonisation, security → trust.'],
    [['Le RGPD encadre les données, il n\'interdit pas l\'IA.', 'Ma kaymna3ch IA.', 'It does not ban AI.']], ['cadre']),
  single('iq-42', 2, ['Un touriste marocain fait ses achats en ligne depuis Paris. Ses données sont-elles protégées par le RGPD ?', 'Touriste maghribi f Paris : RGPD kaytṭbb9 ?', 'A Moroccan tourist shopping online from Paris: GDPR?'],
    [['Oui : c\'est le lieu où se trouve la personne qui compte, pas sa nationalité', 'Ah : blasa machi jinsiya', 'Yes: location, not nationality'], ['Non : il est marocain', 'La : maghribi', 'No: he is Moroccan'], ['Seulement s\'il a un titre de séjour', 'Ghir b carte séjour', 'Only with a residence permit']], 0,
    ['Le RGPD protège les personnes **qui se trouvent dans l\'UE**. Seule exception au champ : l\'usage **purement personnel** (votre carnet d\'adresses).', 'Blasa dyal chakhs hiya li katḥseb.', 'Where the person is is what counts.'],
    [['La nationalité ne compte pas.', 'Jinsiya ma kat7sebch.', 'Nationality does not matter.'], NO], ['champ']),
  single('iq-43', 2, ['Une banque **française** héberge ses serveurs au **Maroc**. Le RGPD s\'applique-t-il ?', 'Banque française, serveurs f Maghrib ?', 'French bank, servers in Morocco?'],
    [['Oui, critère d\'établissement (art. 3.1)', 'Ah, établissement (3.1)', 'Yes, establishment (3.1)'], ['Non, les données sont au Maroc', 'La', 'No'], ['Oui, critère de ciblage (art. 3.2)', 'Ciblage', 'Targeting']], 0,
    ['**Art. 3.1** : organisation établie dans l\'UE, même si le traitement a lieu ailleurs. **Art. 3.2** : organisation hors UE qui propose biens/services à des personnes dans l\'UE ou suit leur comportement.', '3.1 = établie f UE ; 3.2 = katstahdef nass f UE.', '3.1 established in EU; 3.2 targets people in EU.'],
    [NO, ['Le ciblage concerne une organisation **hors** UE.', 'Ciblage = barra UE.', 'Targeting is for non-EU organisations.']], ['champ']),
  multi('iq-44', 2, ['Lesquelles sont des **données personnelles** ?', 'Chkoun **données personnelles** ?', 'Which are **personal data**?'],
    [['prenom.nom@entreprise.ma', 'prenom.nom@…', 'prenom.nom@…'], ['Plaque d\'immatriculation', 'Plaque', 'Number plate'], ['Voix enregistrée d\'un client', 'Sawt client', 'Recorded voice'], ['contact@entreprise.ma', 'contact@…', 'contact@…'], ['Effectif par filière (agrégé)', 'Statistique', 'Aggregated count'], ['Température moyenne à Rabat', 'Température', 'Average temperature']], [0, 1, 2],
    ['Bon critère : « permet-elle de retrouver une personne, **seule ou par recoupement** ? » — pas « contient-elle un nom ? ». Adresse générique, statistique agrégée, météo : aucune personne identifiable.', 'Wach katkhllik tl9a chakhs ?', 'Can it single out a person?'],
    [['Adresse générique : personne n\'est identifié.', 'Générique.', 'Generic.'], ['Agrégé : aucun individu.', 'Agrégé.', 'Aggregated.'], ['Météo : aucune personne concernée.', 'Météo.', 'Weather: no person.']], ['donnees']),
  single('iq-45', 3, ['Pour l\'ingénieur IA : entraîner un modèle sur des données **pseudonymisées**…', 'Entraîner b données pseudonymisées…', 'Training on **pseudonymised** data…'],
    [['reste un traitement soumis au RGPD', 'ba9i RGPD', 'is still GDPR processing'], ['sort du RGPD', 'kharj RGPD', 'is outside the GDPR'], ['est interdit', 'mamnou3', 'is forbidden']], 0,
    ['Pseudonymisé = nom remplacé par un code, mais la table de correspondance existe → **toujours personnel**. Et supprimer le nom ne suffit pas : ville + date de naissance + diagnostic peuvent suffire à retrouver la personne.', 'Pseudo = ba9i personnel.', 'Pseudonymised = still personal.'],
    [['Seule l\'anonymisation (agrégats sans retour possible) sort du RGPD.', 'Ghir anonyme.', 'Only anonymous data leaves the GDPR.'], ['Ce n\'est pas interdit, c\'est encadré.', 'Encadré.', 'It is regulated, not banned.']], ['donnees', 'ia']),
  multi('iq-46', 2, ['Risques que l\'IA ajoute **à chaque étape** :', 'Risques dyal IA f kol marhala :', 'AI risks at each stage:'],
    [['Collecte : aspiration massive (scraping)', 'Collecte : scraping', 'Collection: scraping'], ['Entraînement : réutilisation pour une autre finalité', 'Entraînement : finalité khra', 'Training: purpose creep'], ['Modèle : mémorisation de données vues à l\'entraînement', 'Modèle : mémorisation', 'Model: memorisation'], ['Utilisation : inférence de données sensibles, fuites via les requêtes', 'Utilisation : inférence, fuites', 'Use: inference, prompt leaks']], [0, 1, 2, 3],
    ['Exemples du cours : **Clearview AI** (20 M€, CNIL 2022, plus de 20 milliards de photos), **ChatGPT** suspendu un mois en Italie (2023) puis 15 M€ (2024), un modèle de langage qui ressort un e-mail, des salariés qui collent des données clients dans un chatbot public. Bonne pratique : **jamais** de données clients dans un outil d\'IA non validé.', 'Clearview, ChatGPT, mémorisation, prompts.', 'Clearview, ChatGPT, memorisation, prompts.'],
    [], ['risques', 'ia']),
  single('iq-47', 1, ['« Lampe torche » qui demande vos contacts et votre position. Principe **d\'abord** violé ?', 'Lampe torche bghat contacts w position :', 'Torch app wants contacts and location:'],
    [['Minimisation des données', 'Minimisation', 'Data minimisation'], ['Exactitude', 'Exactitude', 'Accuracy'], ['Limitation de la conservation', 'Conservation', 'Storage limitation'], ['Intégrité', 'Intégrité', 'Integrity']], 0,
    ['Une lampe torche n\'a besoin ni des contacts ni de la position → **minimisation**. Si ces données servent à la publicité, la **limitation des finalités** est aussi violée.', 'Minimisation (+ finalités ila pub).', 'Minimisation (+ purpose if ads).'], [NO, NO, NO], ['principes']),
  multi('iq-48', 2, ['Un **consentement valide** est :', 'Consentement **valide** :', 'Valid consent is:'],
    [['libre (sans contrainte ni chantage)', 'libre', 'free'], ['spécifique (une finalité précise)', 'spécifique', 'specific'], ['éclairé (on sait à quoi on consent)', 'éclairé', 'informed'], ['univoque (acte clair : cocher, cliquer)', 'univoque', 'unambiguous'], ['donné par une case pré-cochée', 'case pré-cochée', 'pre-ticked box']], [0, 1, 2, 3],
    ['**Libre, spécifique, éclairé, univoque** — et il se **retire aussi facilement** qu\'il se donne. Case pré-cochée = **invalide** (pas d\'acte positif).', 'Libre, spécifique, éclairé, univoque.', 'Free, specific, informed, unambiguous.'],
    [['Pré-cochée : invalide.', 'Pré-cochée = ghalat.', 'Pre-ticked: invalid.']], ['bases']),
  single('iq-49', 2, ['YallaFood utilise l\'adresse du client **pour livrer sa commande**. Base légale la plus adaptée ?', 'Adresse bach nlivriw : base légale ?', 'Address to deliver the order: legal basis?'],
    [['Le contrat', 'Contrat', 'Contract'], ['Le consentement', 'Consentement', 'Consent'], ['L\'intérêt public', 'Intérêt public', 'Public interest']], 0,
    ['6 bases (art. 6) : **consentement** (newsletter, cookies pub), **contrat** (adresse pour livrer), **obligation légale** (factures, salaires), **intérêts vitaux** (patient inconscient), **mission d\'intérêt public** (université publique), **intérêt légitime** (lutte contre la fraude, si les droits de la personne ne priment pas). Piège : le consentement n\'est ni la seule base, ni toujours la meilleure.', 'Contrat : livraison mstahla adresse.', 'Contract: delivery needs the address.'],
    [['Inutile : la livraison est impossible sans adresse.', 'Machi darouri.', 'Not needed.'], ['YallaFood n\'est pas une mission publique.', 'Machi public.', 'Not a public task.']], ['bases']),
  single('iq-50', 2, ['« Profil privé par défaut, géolocalisation désactivée, partage avec les partenaires désactivé » illustre…', 'Profil privé par défaut = ?', 'Private profile by default = ?'],
    [['la protection par défaut (privacy by default, art. 25)', 'privacy by default', 'privacy by default'], ['la protection dès la conception', 'by design', 'by design'], ['le droit d\'opposition', 'opposition', 'right to object']], 0,
    ['**Dès la conception** (by design) : intégrer la protection dès le premier croquis (chiffrer, pseudonymiser, champs utiles seulement). **Par défaut** (by default) : les réglages les plus protecteurs sont actifs **sans que l\'utilisateur agisse**. Les 4 questions avant de coder : quelles données ? pour quoi faire ? combien de temps ? qui y accède ?', 'By default = réglages protecteurs men lowel.', 'By default = protective settings out of the box.'],
    [['By design = intégrer la protection pendant la conception (chiffrement…).', 'By design = f conception.', 'By design = during design.'], NO], ['principes']),
  single('iq-51', 1, ['« Je veux transférer mes playlists vers un autre service de musique. » Quel droit ?', 'N9ell playlists l service akhor :', 'Move my playlists to another service:'],
    [['Portabilité (art. 20)', 'Portabilité', 'Portability'], ['Accès (art. 15)', 'Accès', 'Access'], ['Effacement (art. 17)', 'Effacement', 'Erasure'], ['Opposition (art. 21)', 'Opposition', 'Objection']], 0,
    ['Portabilité = récupérer ses données **pour les transférer**. Effacement : faire supprimer ses photos ; rectification : corriger une adresse ; opposition : ne plus recevoir de prospection ; accès : voir ce qui est collecté (bouton « Télécharger vos informations »).', 'Portabilité = n9ell.', 'Portability = move.'], [['Accès = voir, pas transférer.', 'Accès = chouf.', 'Access = see.'], NO, NO], ['droits']),
  single('iq-52', 3, ['Une banque refuse un crédit en s\'appuyant **de façon déterminante** sur un score calculé automatiquement par une société spécialisée (CJUE, 7 déc. 2023, **SCHUFA**). Que dit la Cour ?', 'SCHUFA : chno 9alet CJUE ?', 'SCHUFA ruling?'],
    [['Le score est lui-même une décision automatisée au sens de l\'art. 22', 'Score = décision automatisée (art. 22)', 'The score itself is an automated decision (art. 22)'], ['Seule la banque décide, l\'art. 22 ne s\'applique pas', 'Ghir banque', 'Only the bank decides'], ['Les scores de crédit sont interdits', 'Mamnou3', 'Scores are banned']], 0,
    ['Art. 22 : droit de ne pas faire l\'objet d\'une décision **fondée exclusivement** sur un traitement automatisé produisant des effets juridiques ou significatifs. La personne peut exiger : **intervention humaine**, **exprimer son point de vue**, **contester**. Exceptions (contrat, loi, consentement explicite), toujours avec ces garanties.', 'Art. 22 : humain, point de vue, contester.', 'Art. 22: human, voice, contest.'],
    [['La CJUE a jugé l\'inverse.', 'L3eks.', 'The Court held the opposite.'], ['Ils sont encadrés, pas interdits.', 'Encadrés.', 'Regulated.']], ['droits', 'ia']),
  single('iq-53', 1, ['Délai de réponse à une demande d\'exercice de droit :', 'Délai jawab 3la demande :', 'Deadline to answer a rights request:'],
    [['1 mois, prolongeable de 2 mois si complexe', '1 chhar (+2)', '1 month (+2)'], ['72 heures', '72 h', '72 h'], ['1 an', '1 3am', '1 year']], 0,
    ['Parcours : demande → vérification d\'identité → réponse sous **1 mois** (+2 si complexe) → **gratuite** sauf abus → recours : plainte à l\'autorité (CNIL, CNDP…). 72 h, c\'est la notification d\'une **violation**.', '1 chhar, bla flouss.', '1 month, free.'], [['72 h = violation de données.', '72 h = fuite.', '72 h = breach.'], NO], ['droits']),
  single('iq-54', 2, ['Une école confie l\'hébergement de ses copies numériques à un prestataire cloud. Le prestataire est…', 'Prestataire cloud dyal école = ?', 'The cloud host is…'],
    [['sous-traitant (agit pour le compte du responsable, contrat art. 28)', 'sous-traitant', 'processor'], ['responsable du traitement', 'responsable', 'controller'], ['DPO', 'DPO', 'DPO']], 0,
    ['**Responsable** : décide du **pourquoi** (finalités) et du **comment** (moyens), tient le registre → l\'école. **Sous-traitant** : traite **pour le compte** et sur instructions → le cloud. **DPO** : conseille et contrôle en interne, indépendant. **Autorité** : CNIL, CNDP.', 'Responsable = l-école ; sous-traitant = cloud.', 'Controller = school; processor = cloud.'],
    [NO, ['Le DPO est une personne interne de conseil.', 'DPO = conseil.', 'DPO advises.']], ['acteurs']),
  multi('iq-55', 2, ['Le DPO est **obligatoire** (art. 37) pour :', 'DPO **obligatoire** :', 'DPO **mandatory** for:'],
    [['un organisme public (université publique, hôpital public)', 'organisme public', 'public body'], ['un suivi régulier et systématique à grande échelle (télécom, assureur, pub ciblée)', 'suivi à grande échelle', 'large-scale monitoring'], ['des données sensibles à grande échelle (clinique, laboratoire, biométrie)', 'sensibles à grande échelle', 'large-scale sensitive data'], ['toute entreprise de plus de 10 salariés', '+10 salariés', 'any firm > 10 staff']], [0, 1, 2],
    ['3 cas. Missions : informer et conseiller, contrôler le respect du RGPD, conseiller sur les AIPD, coopérer avec l\'autorité. **Indépendant** : pas d\'instructions, pas de sanction pour ses missions. Maroc : la loi 09-08 n\'impose pas de DPO.', '3 cas : public, suivi à grande échelle, sensibles à grande échelle.', '3 cases.'],
    [['Le critère n\'est pas la taille.', 'Machi 3adad.', 'Not headcount.']], ['acteurs']),
  single('iq-56', 2, ['Fuite découverte **vendredi à 18 h**. Jusqu\'à quand notifier l\'autorité ?', 'Fuite jom3a 18h : 7tal imta ?', 'Breach found Friday 6 pm: deadline?'],
    [['Lundi 18 h', 'Tnin 18h', 'Monday 6 pm'], ['Lundi 9 h (jours ouvrés)', 'Tnin 9h', 'Monday 9 am'], ['Sous 30 jours', '30 yom', '30 days'], ['Seulement si un client se plaint', 'Ghir ila chi client tchka', 'Only if a client complains']], 0,
    ['**72 heures calendaires**, week-end compris → lundi 18 h. Au-delà : justifier le retard ; la notification peut être complétée ensuite. Informer aussi les personnes si le risque est **élevé** (art. 34). Toujours **documenter** la violation dans un registre interne, même non notifiée.', '72 h calendaires.', '72 calendar hours.'],
    [['Le week-end compte.', 'Sebt w 7ad kayt7sbo.', 'Weekends count.'], NO, NO], ['violation']),
  single('iq-57', 3, ['Plafond d\'amende pour une violation des **principes**, des **bases légales** ou des **droits** :', 'Plafond amende (principes, droits) :', 'Fine cap (principles, rights):'],
    [['20 M€ ou 4 % du CA mondial, le plus élevé', '20 M€ / 4 %', '€20M / 4%'], ['10 M€ ou 2 % du CA mondial', '10 M€ / 2 %', '€10M / 2%'], ['300 000 DH', '300 000 DH', 'MAD 300,000']], 0,
    ['**2 %** (10 M€) : manquements aux **obligations** (sécurité, registre, notification, DPO). **4 %** (20 M€) : **principes, bases légales, droits, transferts**. On retient le **montant le plus élevé**. Record : Meta 1,2 Md€ (2023).', '4 % = principes ; 2 % = obligations.', '4% = principles; 2% = obligations.'],
    [NO, ['Loi 09-08 (Maroc) : 10 000 à 300 000 DH.', '09-08.', 'Law 09-08.']], ['sanctions'])
];

export const rgpdExercises: Exercise[] = [
  ex('ix-10', 2, ['Audit RGPD de « YallaFood »', 'Audit RGPD YallaFood', 'GDPR audit of YallaFood'],
    ['L\'application de livraison YallaFood : (a) demande à l\'inscription nom, adresse, téléphone, date de naissance et religion ; (b) revend les adresses à des annonceurs sans le dire ; (c) garde les comptes inactifs indéfiniment ; (d) laisse tous les livreurs consulter la base clients. Pour chaque point, nommez le principe de l\'article 5 violé et proposez la correction.', 'YallaFood : 4 mochkil → principe + correction.', 'YallaFood: 4 issues → principle + fix.'],
    [['Un principe par point ; une correction concrète par point.', 'Principe + correction.', 'Principle + fix.']],
    [{ t: ['(a) Minimisation', '(a) Minimisation', '(a) Minimisation'], b: ['Date de naissance et religion inutiles pour livrer (et la religion est une donnée **sensible**, art. 9). Correction : ne garder que nom, adresse, téléphone.', 'Ghir smiya, adresse, téléphone.', 'Keep name, address, phone only.'] },
     { t: ['(b) Transparence et finalités', '(b) Transparence w finalités', '(b) Transparency and purpose'], b: ['Revente cachée : ni loyauté/transparence, ni finalité annoncée, ni base légale. Correction : arrêter, ou demander un consentement libre et spécifique et l\'indiquer dans la politique de confidentialité.', 'Wa9ef wla consentement.', 'Stop or obtain consent.'] },
     { t: ['(c) Limitation de la conservation', '(c) Conservation', '(c) Storage limitation'], b: ['Correction : durée fixée (ex. suppression 3 ans après la dernière commande) puis effacement ou anonymisation.', '3 snin w msa7.', '3 years then delete.'] },
     { t: ['(d) Intégrité et confidentialité', '(d) Sécurité', '(d) Security'], b: ['Correction : accès limité (le livreur ne voit que la commande en cours), mots de passe chiffrés, journalisation. Le registre des traitements à jour prouve le tout (**responsabilité**).', 'Accès limité + registre.', 'Restricted access + records.'] }],
    ['(a) minimisation ; (b) transparence + finalités ; (c) conservation ; (d) intégrité et confidentialité ; le registre prouve la conformité (responsabilité).', 'Minimisation, transparence/finalités, conservation, sécurité.', 'Minimisation, transparency/purpose, storage, security.'],
    [['Citer « RGPD » sans nommer le principe exact.', 'Smmi l-principe.', 'Name the exact principle.'], ['Oublier que la religion est une donnée sensible.', 'Religion sensible.', 'Religion is special-category.']],
    { rubric: [rb(['(a) minimisation', '(a) minimisation', '(a) minimisation'], 2, 'minimisation'), rb(['(b) transparence ou finalité', '(b) transparence', '(b) transparency/purpose'], 2, 'transparence', 'finalit'), rb(['(c) conservation', '(c) conservation', '(c) storage'], 2, 'conservation'), rb(['(d) sécurité / confidentialité', '(d) sécurité', '(d) security'], 2, 'confidentialit', 'sécurit', 'securit', 'intégrit'), rb(['religion = donnée sensible (art. 9)', 'religion sensible', 'religion special'], 1, 'sensible')] }),
  ex('ix-11', 3, ['Violation de données : que faire et quand ?', 'Fuite : chno ndir w imta ?', 'Data breach: what and when?'],
    ['Lundi 10 h, un ordinateur portable **non chiffré** contenant le fichier de 12 000 clients (noms, téléphones, IBAN) est volé dans le train. (1) Est-ce une violation au sens de l\'art. 4.12 ? (2) Qui notifier, avant quelle heure ? (3) Faut-il informer les clients ? (4) Quelle mesure aurait évité tout cela ?', 'PC volé, 12 000 clients.', 'Stolen laptop, 12,000 clients.'],
    [['72 h calendaires après la découverte.', '72 h.', '72 h.']],
    [{ t: ['Qualifier', 'Qualifier', 'Qualify'], b: ['Oui : perte / accès non autorisé possible à des données personnelles (art. 4.12).', 'Ah, violation.', 'Yes, a breach.'] },
     { t: ['Notifier', 'Notifier', 'Notify'], b: ['L\'autorité de contrôle (CNIL / CNDP selon le cas) **avant jeudi 10 h** (72 h). Le DPO coordonne ; on peut compléter la notification ensuite.', 'Autorité 9bel khmis 10h.', 'Authority before Thursday 10 am.'] },
     { t: ['Informer les personnes', 'Informer clients', 'Inform clients'], b: ['Oui : IBAN + téléphone = risque **élevé** (hameçonnage, fraude au « faux conseiller ») → art. 34, informer sans délai et conseiller la vigilance.', 'Ah, risque élevé.', 'Yes, high risk.'] },
     { t: ['Prévenir', 'Prévenir', 'Prevent'], b: ['**Chiffrement** du disque (art. 32) : des données chiffrées volées rendent le risque improbable. Et minimisation : pourquoi ce fichier complet sur un portable ?', 'Chiffrement.', 'Encryption.'] }],
    ['Violation (art. 4.12) → autorité avant jeudi 10 h (art. 33) → informer les clients, risque élevé (art. 34) → chiffrer (art. 32) et documenter.', '72 h, art. 33-34, chiffrement.', '72 h, arts 33-34, encryption.'],
    [['Compter en jours ouvrés.', 'Jours ouvrés ghalat.', 'Counting business days.'], ['Attendre qu\'un client se plaigne.', 'Tsenna client.', 'Waiting for complaints.']],
    { rubric: [rb(['violation art. 4.12', 'violation', 'breach'], 1, 'violation'), rb(['72 h / jeudi 10 h', '72 h', '72 h'], 2, '72', 'jeudi'), rb(['autorité (CNIL/CNDP)', 'autorité', 'authority'], 1, 'autorit', 'cnil', 'cndp'), rb(['informer les clients (risque élevé, art. 34)', 'informer', 'inform'], 2, 'informer', 'art. 34', 'article 34'), rb(['chiffrement', 'chiffrement', 'encryption'], 2, 'chiffr')] })
];

export const rgpdChapter = chap('i-rgpd', 3, ['Chap 3 — Le RGPD : protéger les données personnelles', 'Fasl 3 — RGPD : 7mayat données personnelles', 'Ch. 3 — The GDPR: protecting personal data'],
  ['Les six sections du cours : le cadre (pourquoi un règlement, objectifs, champ d\'application, traitement, loi 09-08 et CNDP), les données (personnelle, sensible, pseudonymisée, anonyme), les risques (et ceux de l\'IA), les 7 principes et les 6 bases légales, les droits (dont l\'article 22), les responsabilités (acteurs, registre, AIPD, 72 h, DPO, sanctions).',
    'Les 6 sections : cadre, données, risques, principes w bases légales, droits (m3a art. 22), responsabilités w sanctions.',
    'The six sections: framework, data, risks, principles and legal bases, rights (incl. art. 22), responsibilities and fines.'], 60, [
    key(['**RGPD** = règlement (UE) **2016/679**, adopté le **27 avril 2016**, appliqué le **25 mai 2018**. S\'applique si l\'organisation est **établie** dans l\'UE (art. 3.1) ou **cible** des personnes dans l\'UE (art. 3.2). Donnée personnelle = permet d\'identifier, **même par recoupement**. **7 principes** (art. 5), **6 bases légales** (art. 6), **8 droits**, **72 h** pour notifier une violation, amendes jusqu\'à **4 % du CA mondial**. Maroc : **loi 09-08** et **CNDP**.',
      '**RGPD** = 2016/679, tbna f 27/04/2016, tṭbb9 men 25/05/2018. Kaytṭbb9 ila l-organisation **mstab9a f UE** (3.1) wla **katstahdef nass f UE** (3.2). Donnée personnelle = katkhllik t3ref chakhs, wakha b recoupement. 7 principes, 6 bases légales, 8 droits, 72 sa3a, 7tal 4 % men CA. F Maghrib : 9anoun 09-08 w CNDP.',
      '**GDPR** = Regulation (EU) 2016/679, adopted 27 April 2016, applied 25 May 2018. Applies if the organisation is **established** in the EU (3.1) or **targets** people in the EU (3.2). Personal data = identifies, even by cross-referencing. 7 principles, 6 legal bases, 8 rights, 72 h breach notice, fines up to 4% of global turnover. Morocco: Law 09-08 and the CNDP.']),
    p(['**Pour commencer** : avant 9 h 30, au moins **six organisations** ont déjà traité vos données — le téléphone enregistre votre position (7 h), la carte de tramway valide votre trajet (7 h 45), le paiement par carte au café (8 h 10), le badge et la caméra de l\'école (8 h 30), le Wi-Fi identifie votre appareil (9 h), la montre mesure votre rythme cardiaque (9 h 15). Qui fixe les règles ? Que peuvent-elles en faire ? Quels sont vos droits ? C\'est l\'objet du RGPD.',
      '**Bach nbdaw** : 9bel 9h30, 3al a9al **6 organisations** 3aljo data dyalek — téléphone (position), tramway (trajet), café (carte bancaire), école (badge w caméra), Wi-Fi (appareil), montre (9alb). Chkoun kay7et l-9awa3id ? Chno ymken ydirou biha ? Chno homa l-7o9ou9 dyalek ? Hada howa RGPD.',
      '**To start**: before 9:30, at least **six organisations** have processed your data — phone location, tram card, card payment, school badge and camera, Wi-Fi device ID, smartwatch heart rate. Who sets the rules? What may they do? What are your rights? That is the GDPR.']),
    h(['Section 1 — Le cadre : pourquoi, pour qui, où ?', 'Section 1 — Cadre : 3lach, l chkoun, fin ?', 'Section 1 — Framework: why, for whom, where?']),
    p(['La **directive 95/46/CE** (1995) était devenue insuffisante face aux réseaux sociaux, aux smartphones, aux objets connectés, au Big Data et à l\'IA. Chronologie : 1995 directive → 2009 loi 09-08 (Maroc) → 2016 adoption du RGPD → 2018 application → 2024 AI Act. **En d\'autres termes** : le RGPD dit ce qu\'une organisation a le droit de faire avec des informations qui concernent une personne.',
      'Directive 1995 ma b9atch kafya m3a réseaux sociaux, smartphones, objets connectés, Big Data w IA. Tarikh : 1995 directive → 2009 09-08 → 2016 RGPD tbna → 2018 tṭbb9 → 2024 AI Act. B klam sahl : RGPD kay9oul chno 3and l-organisation l-7e9 tdir b data dyal chi chakhs.',
      'The 1995 directive no longer fitted social networks, smartphones, IoT, Big Data and AI. Timeline: 1995 directive → 2009 Law 09-08 → 2016 GDPR adopted → 2018 applied → 2024 AI Act. In short: the GDPR says what an organisation may do with information about a person.']),
    table([['Directive (1995)', 'Directive (1995)', 'Directive (1995)'], ['Règlement (depuis 2018)', 'Règlement (2018)', 'Regulation (2018)']], [
      [['Chaque pays **transpose** à sa façon (loi française, espagnole, allemande…)', 'Kol dawla katdir 9anoun dyalha', 'Each country transposes its own law'], ['**Applicable directement**, sans transposition', 'Direct, bla transposition', 'Directly applicable']],
      [['Règles différentes d\'un pays à l\'autre', 'Règles mkhtalfa', 'Different rules'], ['Mêmes règles dans les 27 États (marges : âge du consentement numérique 13–16 ans)', 'Nefs règles f 27 (marge : 3mer 13–16)', 'Same rules in 27 states (margin: digital consent age 13–16)']]
    ]),
    table([['Objectif', 'Hadaf', 'Goal'], ['Exemple', 'Mithal', 'Example']], [
      [['Renforcer les droits des individus', 'Droits dyal nass', 'Strengthen rights'], ['droit à l\'effacement, à la portabilité', 'effacement, portabilité', 'erasure, portability']],
      [['Responsabiliser les organisations', 'Responsabiliser', 'Accountability'], ['prouver sa conformité (accountability)', 'tbet conformité', 'prove compliance']],
      [['Harmoniser les règles en Europe', 'Harmoniser', 'Harmonise'], ['un seul texte pour 27 pays', 'texte wa7ed', 'one text for 27']],
      [['Sécuriser l\'environnement numérique', 'Sécuriser', 'Secure'], ['signaler toute fuite en 72 h', 'fuite f 72 h', 'report breaches in 72 h']]
    ]),
    table([['Critère', 'Critère', 'Criterion'], ['Règle', 'Règle', 'Rule'], ['Exemple', 'Mithal', 'Example']], [
      [['Établissement · art. 3.1', 'Établissement · 3.1', 'Establishment · 3.1'], ['organisation établie dans l\'UE, même si le traitement a lieu ailleurs', 'mstab9a f UE wakha traitement barra', 'established in the EU, wherever processing happens'], ['banque française dont les serveurs sont au Maroc', 'banque française, serveurs f Maghrib', 'French bank, servers in Morocco']],
      [['Ciblage · art. 3.2', 'Ciblage · 3.2', 'Targeting · 3.2'], ['organisation hors UE qui propose biens/services à des personnes dans l\'UE ou suit leur comportement', 'barra UE walakin katbi3 l nass f UE wla kattb3 slouk dyalhom', 'non-EU, offers goods/services to or monitors people in the EU'], ['site marocain qui livre en France', 'site maghribi kaylivri Fransa', 'Moroccan site shipping to France']]
    ]),
    trap(['Ce n\'est **pas la nationalité** qui compte, mais **le lieu où se trouve la personne** : un touriste marocain à Paris est protégé par le RGPD. Toute organisation est concernée (entreprise, école, association, hôpital, administration, site web) ; seule exception : l\'usage **purement personnel** (votre carnet d\'adresses).', 'Machi jinsiya, blasa. Ga3 les organisations ; ghir usage personnel kharj.', 'Location, not nationality. Every organisation; only purely personal use is excluded.']),
    def(['**Traitement** (art. 4.2) : toute opération appliquée à des données personnelles, automatisée ou non : collecte, enregistrement, conservation, consultation, utilisation, transmission, effacement… Le **cycle de vie** : collecte → stockage → analyse → partage → archivage → suppression. Un simple fichier **Excel** des inscrits à un club est un traitement.',
      '**Traitement** (4.2) : ay 3amaliya 3la données personnelles (collecte, stockage, consultation, partage, suppression…). Fichier Excel dyal club = traitement.',
      '**Processing** (4.2): any operation on personal data (collection, storage, use, sharing, deletion…). An Excel list of club members is processing.']),
    table([['Critère', 'Critère', 'Criterion'], ['RGPD (UE)', 'RGPD', 'GDPR (EU)'], ['Loi n° 09-08 (Maroc)', '09-08', 'Law 09-08 (Morocco)']], [
      [['Texte', 'Texte', 'Text'], ['règlement (UE) 2016/679, applicable en 2018', '2016/679 (2018)', 'Reg. 2016/679 (2018)'], ['loi du 18 février 2009 (dahir n° 1-09-15)', '18/02/2009', '18 Feb 2009']],
      [['Autorité', 'Autorité', 'Authority'], ['une par pays (CNIL en France…)', 'wa7da f kol dawla', 'one per country'], ['CNDP', 'CNDP', 'CNDP']],
      [['Logique', 'Logique', 'Approach'], ['responsabilisation : documenter et prouver', 'responsabilisation', 'accountability'], ['formalités préalables : déclaration ou autorisation', 'déclaration / autorisation', 'prior declaration / authorisation']],
      ['DPO', ['obligatoire dans certains cas', 'parfois obligatoire', 'sometimes mandatory'], ['non prévu par la loi', 'ma kaynch', 'not required']],
      [['Fuite de données', 'Fuite', 'Breach'], ['notification sous 72 h', '72 h', '72 h'], ['pas de délai légal fixé', 'bla délai', 'no fixed deadline']],
      [['Sanctions', 'Sanctions', 'Fines'], ['jusqu\'à 20 M€ ou 4 % du CA mondial', '20 M€ / 4 %', '€20M / 4%'], ['10 000 à 300 000 DH (doublées pour une personne morale), voire prison', '10 000–300 000 DH, ḥabs', 'MAD 10k–300k (doubled for companies), even prison']]
    ]),
    p(['Une entreprise marocaine doit souvent respecter **les deux textes** : un **centre d\'appels** qui travaille pour une banque française agit comme **sous-traitant** d\'une organisation européenne ; un **site qui vend à des clients en Europe** relève du **critère de ciblage**. Actualité : une refonte de la loi 09-08, pour l\'aligner sur le RGPD, est en discussion.',
      'Charika maghribiya ghaliban khass t7trem **bjouj** : centre d\'appels l banque française = sous-traitant ; site kaybi3 l Europe = ciblage. W kayn nicha9 bach ytbeddel 09-08 b7al RGPD.',
      'A Moroccan company often must respect **both**: a call centre for a French bank is a processor; a site selling to Europe falls under targeting. A reform aligning Law 09-08 with the GDPR is under discussion.']),
    quiz('iq-20', 'iq-40', 'iq-41', 'iq-21', 'iq-42', 'iq-43', 'iq-26'),
    h(['Section 2 — Données personnelles et données sensibles', 'Section 2 — Données personnelles w sensibles', 'Section 2 — Personal and special-category data']),
    def(['**Donnée personnelle** (art. 4.1) : toute information se rapportant à une personne physique **identifiée ou identifiable**, **directement ou indirectement**. En d\'autres termes : toute information qui permet de retrouver quelqu\'un, **seule ou combinée** à d\'autres.',
      '**Donnée personnelle** (4.1) : ay ma3louma 3la chakhs m3rouf wla ymken nt3arfou 3lih, direct wla b recoupement.',
      '**Personal data** (4.1): any information on an identified or identifiable natural person, directly or indirectly.']),
    table([['Donnée', 'Donnée', 'Data'], ['Comment elle identifie', 'Kifach', 'How it identifies']], [
      [['Nom, prénom · e-mail, téléphone · empreinte, visage', 'Smiya, email, tel, wjeh', 'Name, e-mail, phone, face'], ['directement', 'direct', 'directly']],
      [['Adresse IP, identifiant · données bancaires · données médicales · historique d\'achat · géolocalisation', 'IP, bank, santé, achats, position', 'IP, bank, health, purchases, location'], ['par recoupement', 'b recoupement', 'by cross-referencing']]
    ]),
    tip(['Le saviez-vous ? **Code postal + date de naissance + sexe** suffisent à identifier **87 %** des Américains (Sweeney, 2000).', 'Code postal + date naissance + sexe = 87 %.', 'ZIP + birth date + sex = 87%.']),
    table([['Exemple', 'Mithal', 'Example'], ['Personnelle ?', 'Personnelle ?', 'Personal?']], [
      ['prenom.nom@entreprise.ma', ['oui : e-mail nominatif d\'un salarié', 'ah', 'yes']], ['contact@entreprise.ma', ['non : adresse générique', 'la', 'no']],
      [['Plaque d\'immatriculation', 'Plaque', 'Number plate'], ['oui : le propriétaire est retrouvable', 'ah', 'yes']], [['Voix enregistrée d\'un client', 'Sawt', 'Recorded voice'], ['oui : elle identifie', 'ah', 'yes']],
      [['Température moyenne à Rabat', 'Température', 'Temperature'], ['non : aucune personne', 'la', 'no']], [['Effectif par filière (agrégé)', 'Statistique', 'Aggregated count'], ['non : pas d\'individu', 'la', 'no']]
    ]),
    trap(['Une donnée « **professionnelle** » reste personnelle : l\'e-mail nominatif d\'un salarié, son badge ou ses horaires de connexion sont protégés. La bonne question n\'est pas « contient-elle un nom ? » mais « permet-elle de retrouver une personne, seule ou par recoupement ? ».', 'Data professionnelle = ba9i personnelle.', 'Work data is still personal.']),
    table([['Données d\'origine', 'Asliya', 'Original'], ['Pseudonymisées', 'Pseudonymisées', 'Pseudonymised'], ['Anonymisées', 'Anonymisées', 'Anonymised']], [
      ['Salma B. · Fès · Diabète', '4F7A · Fès · Diabète', ['Fès-Meknès : taux de diabète 8,1 %', 'Fès-Meknès 8,1 %', 'Fès-Meknès 8.1%']],
      ['Youssef K. · Fès · Asthme', '9C2E · Fès · Asthme', ['Tanger-Tétouan : 7,6 %', 'Tanger 7,6 %', 'Tanger 7.6%']],
      ['Imane T. · Tanger · Diabète', '1B8D · Tanger · Diabète', '—'],
      [['Statut', 'Statut', 'Status'], ['nom → code, la table de correspondance existe : **reste personnelle**, RGPD', 'ba9i personnelle', 'still personal'], ['statistiques agrégées, retour impossible : **hors RGPD**', 'kharj RGPD', 'outside the GDPR']]
    ]),
    def(['**Données sensibles** (art. 9) : santé, biométrie (si elle sert à identifier), génétique, origine raciale ou ethnique, convictions religieuses ou philosophiques, opinions politiques, appartenance syndicale, vie ou orientation sexuelle. **Interdites par principe**, sauf exceptions : consentement explicite, médecine et soins, intérêt public (santé publique…), droit du travail.',
      '**Sensibles** (9) : sa77a, biométrie, génétique, asl, din, siyasa, syndicat, 7ayat jinsiya → mamnou3a f l-asl, ghir exceptions (consentement explicite, soins, intérêt public, droit du travail).',
      '**Special categories** (9): health, biometrics (for ID), genetics, origin, religion, politics, union, sex life → banned in principle, with exceptions.']),
    tip(['Pour l\'ingénieur IA : un modèle peut **déduire** une donnée sensible à partir de données banales (la santé à partir des achats) : cette **inférence** est elle aussi encadrée.', 'Inférence dyal data sensible = encadrée.', 'Inferring special data is regulated too.']),
    quiz('iq-22', 'iq-23', 'iq-44', 'iq-45'),
    h(['Section 3 — Les risques : quand les données se retournent contre nous', 'Section 3 — Risques', 'Section 3 — Risks']),
    table([['Risque', 'Risque', 'Risk'], ['Exemple réel', 'Mithal', 'Real case']], [
      [['Profiler une personne', 'Profilage', 'Profiling'], ['à partir de leurs « J\'aime » Facebook, un modèle a deviné orientation sexuelle, religion ou opinions politiques (Kosinski et al., 2013)', 'Likes → din, siyasa (Kosinski 2013)', 'Likes → religion, politics (Kosinski 2013)']],
      [['Manipuler des comportements', 'Manipulation', 'Manipulation'], ['Cambridge Analytica (2018) : 87 millions de comptes Facebook exploités pour cibler des messages politiques', 'Cambridge Analytica : 87 M', 'Cambridge Analytica: 87M']],
      [['Discriminer', 'Discrimination', 'Discrimination'], ['Amazon abandonne en 2018 un outil de recrutement entraîné sur des CV surtout masculins, qui pénalisait les candidates', 'Amazon recrutement 2018', 'Amazon hiring tool 2018']],
      [['Cibler abusivement', 'Ciblage abusif', 'Abusive targeting'], ['crédit rapide ou jeux d\'argent montrés aux personnes jugées vulnérables', 'crédit / jeux l nass ḍ3af', 'loans/gambling ads to the vulnerable']],
      [['Usurper une identité', 'Usurpation', 'Identity theft'], ['une fuite d\'e-mails et de numéros alimente l\'hameçonnage et la fraude au « faux conseiller bancaire »', 'phishing', 'phishing']],
      [['Revendre les données', 'Revente', 'Resale'], ['les courtiers en données (data brokers) achètent et revendent des profils, à l\'insu des personnes', 'data brokers', 'data brokers']]
    ]),
    table([['Étape de l\'IA', 'Marhala', 'AI stage'], ['Risque', 'Risque', 'Risk'], ['Exemple', 'Mithal', 'Example']], [
      ['Collecte', ['aspiration massive (scraping)', 'scraping', 'scraping'], ['Clearview AI : 20 M€ (CNIL, 2022), base de plus de 20 milliards de photos de visages', 'Clearview 20 M€', 'Clearview €20M']],
      ['Entraînement', ['données réutilisées pour une autre finalité', 'finalité khra', 'purpose creep'], ['Italie 2023 : ChatGPT suspendu un mois ; 15 M€ à OpenAI (2024)', 'ChatGPT Italie', 'ChatGPT Italy']],
      ['Modèle', ['mémorisation de données d\'entraînement', 'mémorisation', 'memorisation'], ['un modèle de langage ressort un e-mail ou un numéro vu à l\'entraînement', 'kaykhrrej email', 'outputs an e-mail']],
      ['Utilisation', ['inférence de données sensibles, fuites via les requêtes', 'inférence, fuites', 'inference, leaks'], ['des salariés collent des données clients dans un chatbot public non validé', 'data clients f chatbot', 'client data in a chatbot']]
    ]),
    exam(['Bonne pratique à citer : **ne jamais** saisir de données clients ou personnelles dans un outil d\'IA qui n\'a pas été validé par l\'entreprise.', 'Ma tcollich data clients f outil IA ma mvalidich.', 'Never paste client data into an unapproved AI tool.']),
    quiz('iq-46'),
    h(['Section 4 — Les principes fondamentaux', 'Section 4 — Les principes', 'Section 4 — Principles']),
    table([['Principe (art. 5)', 'Principe', 'Principle'], ['En une phrase', 'Jomla', 'In one line'], ['YallaFood conforme', 'Conforme', 'Compliant'], ['YallaFood non conforme', 'Non conforme', 'Non-compliant']], [
      [['1. Licéité, loyauté, transparence', '1. Transparence', '1. Lawfulness, transparency'], ['informer clairement l\'utilisateur', 'khbbar l-user', 'inform clearly'], ['politique de confidentialité claire à l\'inscription', 'politique claire', 'clear privacy policy'], ['adresses revendues à des annonceurs sans le dire', 'revente mkhbia', 'hidden resale']],
      [['2. Limitation des finalités', '2. Finalités', '2. Purpose limitation'], ['un objectif précis, fixé à l\'avance', 'hadaf m7dd', 'set purpose'], ['l\'adresse sert à livrer', 'adresse l livraison', 'address for delivery'], ['l\'adresse sert à un score de solvabilité', 'score solvabilité', 'credit score']],
      [['3. Minimisation', '3. Minimisation', '3. Minimisation'], ['le strict nécessaire', 'ghir darouri', 'only what is needed'], ['nom, adresse, téléphone', 'smiya, adresse, tel', 'name, address, phone'], ['date de naissance et religion demandées', 'naissance w din', 'birth date and religion']],
      [['4. Exactitude', '4. Exactitude', '4. Accuracy'], ['données correctes et à jour', 's7i7a w jdida', 'correct, up to date'], ['le client peut corriger son adresse', 'ysse77 adresse', 'can fix address'], ['livreur envoyé à une adresse obsolète', 'adresse 9dima', 'stale address']],
      [['5. Limitation de la conservation', '5. Conservation', '5. Storage limitation'], ['supprimer ou anonymiser après usage', 'msa7 ba3d', 'delete after use'], ['historique supprimé 3 ans après la dernière commande', '3 snin', '3 years'], ['comptes inactifs gardés indéfiniment', 'dima', 'kept forever']],
      [['6. Intégrité et confidentialité', '6. Sécurité', '6. Integrity, confidentiality'], ['sécuriser', 'sécuriser', 'secure'], ['mots de passe chiffrés, accès limités', 'chiffrement', 'hashed passwords, access control'], ['base clients ouverte à tous les livreurs', 'base m7loula', 'open to all couriers']],
      [['7. Responsabilité (accountability)', '7. Responsabilité', '7. Accountability'], ['pouvoir prouver sa conformité', 'tbet', 'prove compliance'], ['registre des traitements à jour', 'registre', 'records up to date'], ['aucune trace des choix', 'walou', 'no record']]
    ]),
    table([['Base légale (art. 6)', 'Base légale', 'Legal basis'], ['Exemple', 'Mithal', 'Example']], [
      [['Consentement', 'Consentement', 'Consent'], ['newsletter, cookies publicitaires', 'newsletter, cookies', 'newsletter, ad cookies']],
      [['Contrat', 'Contrat', 'Contract'], ['l\'adresse pour livrer une commande', 'adresse l livraison', 'address to deliver']],
      [['Obligation légale', 'Obligation légale', 'Legal obligation'], ['conserver les factures, déclarer les salaires', 'factures, salaires', 'invoices, payroll']],
      [['Intérêts vitaux', 'Intérêts vitaux', 'Vital interests'], ['transmettre le dossier d\'un patient inconscient', 'patient ghayb', 'unconscious patient']],
      [['Mission d\'intérêt public', 'Intérêt public', 'Public task'], ['inscriptions dans une université publique', 'université publique', 'public university']],
      [['Intérêt légitime', 'Intérêt légitime', 'Legitimate interest'], ['lutte contre la fraude, si les droits de la personne ne priment pas', 'fraude', 'fraud prevention']]
    ]),
    p(['Sans base légale, le traitement est **illicite**. Un **consentement valide** est **libre** (sans contrainte ni chantage), **spécifique** (une finalité), **éclairé** (on sait à quoi on consent), **univoque** (acte clair : cocher, cliquer) — et il se **retire aussi facilement** qu\'il se donne. « ☐ J\'accepte de recevoir des offres » : case **vide** par défaut ; case pré-cochée = invalide.',
      'Bla base légale = illicite. Consentement valide : libre, spécifique, éclairé, univoque, w yt7iyed b nefs sohoula. Case pré-cochée = ma kat7sebch.',
      'No legal basis = unlawful. Valid consent: free, specific, informed, unambiguous, withdrawable as easily. Pre-ticked box = invalid.']),
    table([['Art. 25', 'Art. 25', 'Art. 25'], ['Idée', 'Fikra', 'Idea'], ['Exemples', 'Amthila', 'Examples']], [
      [['Dès la conception (privacy by design)', 'By design', 'By design'], ['intégrer la protection dès le premier croquis, pas à la fin', 'men lowel', 'from the first sketch'], ['chiffrer les données sensibles, pseudonymiser les identifiants, ne prévoir que les champs utiles', 'chiffrer, pseudonymiser, champs utiles', 'encrypt, pseudonymise, useful fields']],
      [['Par défaut (privacy by default)', 'By default', 'By default'], ['les réglages les plus protecteurs sont actifs sans action de l\'utilisateur', 'réglages protecteurs automatiquement', 'protective settings by default'], ['profil privé, géolocalisation désactivée, partage partenaires désactivé', 'profil privé, géoloc off', 'private profile, location off']]
    ]),
    tip(['Les **quatre questions** de l\'ingénieur avant la première ligne de code : **quelles données ? pour quoi faire ? combien de temps ? qui y accède ?**', '4 as2ila : chno ? 3lach ? 7tal imta ? chkoun ?', 'Four questions: what? why? how long? who?']),
    quiz('iq-24', 'iq-47', 'iq-48', 'iq-49', 'iq-50'),
    h(['Section 5 — Les droits des personnes', 'Section 5 — Les droits', 'Section 5 — Rights']),
    table([['Droit', 'Droit', 'Right'], ['Ce qu\'il permet', 'Chno kaysm7', 'What it allows'], ['Article', 'Article', 'Article']], [
      [['Information', 'Information', 'Information'], ['savoir qui collecte, pourquoi et combien de temps', 'chkoun, 3lach, ch7al', 'who, why, how long'], '13-14'],
      [['Accès', 'Accès', 'Access'], ['voir quelles données sont collectées', 'chouf data', 'see the data'], '15'],
      [['Rectification', 'Rectification', 'Rectification'], ['corriger une donnée inexacte', 'sse77', 'correct'], '16'],
      [['Effacement (« droit à l\'oubli »)', 'Effacement', 'Erasure'], ['faire supprimer ses données', 'msa7', 'delete'], '17'],
      [['Limitation', 'Limitation', 'Restriction'], ['geler temporairement l\'usage', 'jmmed', 'freeze use'], '18'],
      [['Portabilité', 'Portabilité', 'Portability'], ['récupérer ses données pour les transférer', 'n9ell', 'take data elsewhere'], '20'],
      [['Opposition', 'Opposition', 'Objection'], ['refuser un traitement, ex. la prospection', 'rfed', 'object, e.g. marketing'], '21'],
      [['Décision automatisée', 'Décision automatisée', 'Automated decision'], ['ne pas être jugé par une seule machine', 'machi ghir machine', 'not judged by a machine alone'], '22']
    ]),
    def(['**Article 22** : toute personne a le droit de ne pas faire l\'objet d\'une décision fondée **exclusivement** sur un traitement automatisé, y compris le **profilage**, produisant des **effets juridiques** ou l\'affectant de manière **significative** (dossier de crédit → score → refus automatique). Elle peut exiger : une **intervention humaine**, d\'**exprimer son point de vue**, de **contester** la décision. Exceptions : décision nécessaire à un contrat, autorisée par la loi ou fondée sur un consentement explicite — toujours avec ces garanties.',
      '**Art. 22** : 7e9 bach ma tkounch décision 3lik ghir b machine (b7al refus crédit). T9der tṭleb : insan ychouf, t3ṭi rayek, tconteste.',
      '**Art. 22**: right not to be subject to a solely automated decision with legal or significant effects. You can demand human review, give your view, contest.']),
    p(['**Cas réel — CJUE, 7 décembre 2023, SCHUFA** : quand une banque s\'appuie **de manière déterminante** sur un score de crédit calculé automatiquement par une société spécialisée, ce score constitue **lui-même** une décision automatisée au sens de l\'article 22. (Lien avec le chapitre 4 : expliquer une décision prise par une IA.)',
      '**SCHUFA (CJUE 2023)** : ila banque kat3tamed b ziyada 3la score automatique, l-score b rasou = décision automatisée (art. 22).',
      '**SCHUFA (CJEU 2023)**: if a bank relies decisively on an automated credit score, the score itself is an automated decision under art. 22.']),
    steps(['Exercer un droit : le parcours', 'Parcours dyal demande', 'Exercising a right'], [
      { t: ['1. Demande', '1. Demande', '1. Request'], b: ['par e-mail, formulaire ou courrier, auprès de l\'organisation', 'email, formulaire, courrier', 'e-mail, form, letter'] },
      { t: ['2. Vérification', '2. Vérification', '2. Check'], b: ['l\'organisation peut vérifier l\'identité du demandeur', 'tchouf l-identité', 'identity check'] },
      { t: ['3. Réponse', '3. Jawab', '3. Answer'], b: ['sous **1 mois**, prolongeable de 2 mois si la demande est complexe', '1 chhar (+2)', '1 month (+2)'] },
      { t: ['4. Gratuité', '4. Bla flouss', '4. Free'], b: ['gratuite, sauf demande abusive', 'fabor sauf abus', 'free unless abusive'] },
      { t: ['5. Recours', '5. Recours', '5. Remedy'], b: ['plainte auprès de l\'autorité : CNIL, CNDP…', 'chikaya l CNIL / CNDP', 'complaint to the authority'] }
    ]),
    tip(['Essayez : le bouton « **Télécharger vos informations** » d\'Instagram ou Spotify = le droit d\'accès en pratique. Côté entreprise : prévoir **dès la conception** une fonction d\'export et de suppression des données d\'un client, sinon chaque demande devient un chantier manuel.', 'Bouton télécharger = accès. Côté dev : export w suppression men lowel.', '"Download your data" = access. Build export/delete in from the start.']),
    quiz('iq-51', 'iq-52', 'iq-53'),
    h(['Section 6 — Responsabilités et sanctions', 'Section 6 — Responsabilités w sanctions', 'Section 6 — Responsibilities and fines']),
    table([['Acteur', 'Acteur', 'Actor'], ['Rôle', 'Dawr', 'Role']], [
      [['Personne concernée', 'Personne concernée', 'Data subject'], ['celle dont on traite les données ; elle exerce ses droits', 'mol data, 3ando l-7o9ou9', 'whose data; exercises rights']],
      [['Responsable du traitement', 'Responsable', 'Controller'], ['décide du **pourquoi** (finalités) et du **comment** (moyens) ; tient le registre', 'kay9errer 3lach w kifach', 'decides why and how']],
      [['Sous-traitant', 'Sous-traitant', 'Processor'], ['traite pour le compte du responsable, sur ses instructions (contrat, art. 28)', 'kaykhddem l 7ssab responsable', 'processes on behalf']],
      ['DPO', ['délégué : conseille et contrôle en interne', 'conseil w contrôle', 'advises and monitors']],
      [['Autorité de contrôle', 'Autorité', 'Supervisory authority'], ['CNIL (France), CNDP (Maroc) : contrôle, conseille, sanctionne', 'CNIL, CNDP', 'CNIL, CNDP']]
    ]),
    table([['Outil', 'Outil', 'Tool'], ['Article', 'Article', 'Article'], ['Contenu', 'Contenu', 'Content']], [
      [['Registre des traitements', 'Registre', 'Records'], '30', ['liste de tous les traitements : finalité, données, destinataires, durée', 'liste traitements', 'list of processing']],
      [['Analyse d\'impact (AIPD)', 'AIPD', 'DPIA'], '35', ['obligatoire pour les traitements à risque élevé : profilage, sensibles à grande échelle, surveillance systématique', 'risque élevé', 'high-risk processing']],
      [['Contrat de sous-traitance', 'Contrat', 'Processor contract'], '28', ['instructions, confidentialité, sécurité, sort des données', 'obligations sous-traitant', 'processor duties']],
      [['Mesures de sécurité', 'Sécurité', 'Security'], '32', ['chiffrement, contrôle des accès, sauvegardes, tests réguliers', 'chiffrement…', 'encryption…']],
      [['Notification des violations', 'Notification', 'Breach notice'], '33-34', ['autorité sous 72 h ; personnes si risque élevé', '72 h', '72 h']]
    ]),
    key(['**Accountability** : ce n\'est pas à l\'autorité de prouver une faute, c\'est à l\'organisation de **prouver qu\'elle respecte** le RGPD.', 'L-organisation hiya li khass tbet.', 'The organisation must prove compliance.']),
    def(['**Violation de données** (art. 4.12) : destruction, perte, altération, divulgation ou accès non autorisé à des données personnelles, accidentel ou illicite. Exemples : ordinateur portable volé non chiffré, rançongiciel qui bloque le fichier clients, e-mail envoyé au mauvais destinataire. Compte à rebours : **H0** découverte → **H+24** évaluation (quelles données ? combien de personnes ? quel risque ?) → **≤ H+72** notifier l\'autorité, sauf risque improbable (art. 33) → **sans délai** informer les personnes si risque élevé (art. 34). Et toujours : documenter chaque violation dans un registre interne.',
      '**Violation** (4.12) : ḍiya3, tbdil, ttsrib wla dkhoul bla 7e9. PC mesrou9, ransomware, email ghalat. H0 → H+24 ta9yim → ≤ H+72 autorité → nass ila risque kbir. Dima sejjel f registre.',
      '**Breach** (4.12): destruction, loss, alteration, disclosure or unauthorised access. H0 → H+24 assess → ≤ H+72 notify → inform people if high risk. Always log it.']),
    table([['Plafond', 'Plafond', 'Cap'], ['Pour…', 'L…', 'For…']], [
      [['10 M€ ou 2 % du CA mondial', '10 M€ / 2 %', '€10M / 2%'], ['manquements aux **obligations** : sécurité, registre, notification, DPO', 'obligations', 'obligations']],
      [['20 M€ ou 4 % du CA mondial', '20 M€ / 4 %', '€20M / 4%'], ['violation des **principes**, des **bases légales**, des **droits** ou des règles de **transfert**', 'principes, bases, droits, transferts', 'principles, bases, rights, transfers']]
    ]),
    p(['On retient le **montant le plus élevé** des deux. Amendes record (M€) : **Meta 2023 : 1 200** · **Amazon 2021 : 746** (annulée en appel en mars 2026 pour un motif de procédure, dossier renvoyé à l\'autorité luxembourgeoise) · **TikTok 2025 : 530** · **LinkedIn 2024 : 310** · **Uber 2024 : 290** · **Google 2019 : 50** · **Clearview AI 2022 : 20**. Au-delà de l\'amende : perte de réputation et de clients, enquêtes, actions collectives, parfois **suspension du service** (ChatGPT en Italie, 2023).',
      'Kanakhdo l-kbir fihom. Records : Meta 1 200 M€, Amazon 746 (tlghat f appel 2026), TikTok 530, LinkedIn 310, Uber 290, Google 50, Clearview 20. W kayn ḍrar f sum3a, clients, w 7atta suspension (ChatGPT f Italie).',
      'The higher amount applies. Records (€M): Meta 1,200; Amazon 746 (annulled on appeal 2026); TikTok 530; LinkedIn 310; Uber 290; Google 50; Clearview 20. Plus reputation loss, lawsuits, even suspension.']),
    quiz('iq-25', 'iq-54', 'iq-55', 'iq-56', 'iq-57')
  ], [
    ['RGPD 2016/679, appliqué le 25/05/2018 ; règlement (pas de transposition) ; établissement (3.1) ou ciblage (3.2).', 'Cadre.', 'Framework.'],
    ['Personnelle = identifiable même par recoupement ; sensibles (art. 9) interdites par principe ; pseudonymisée ≠ anonyme.', 'Données.', 'Data.'],
    ['7 principes (art. 5), 6 bases légales (art. 6), consentement libre/spécifique/éclairé/univoque, art. 25 by design / by default.', 'Principes.', 'Principles.'],
    ['8 droits (art. 13 à 22), réponse sous 1 mois ; art. 22 : intervention humaine, point de vue, contestation (SCHUFA).', 'Droits.', 'Rights.'],
    ['Responsable / sous-traitant / DPO / autorité ; registre, AIPD ; 72 h ; 2 % ou 4 % du CA mondial.', 'Responsabilités.', 'Responsibilities.'],
    ['Maroc : loi 09-08 (2009), CNDP, formalités préalables, 10 000 à 300 000 DH.', 'Maroc.', 'Morocco.']
  ]);

// =====================================================================================
// Chap 4 — Éthique de l'IA
// =====================================================================================
setCtx('ia', 'i-ethique');
export const ethiqueQuestions: Question[] = [
  multi('iq-60', 1, ['Une IA éthique est conçue pour être :', 'IA éthique khassha tkoun :', 'An ethical AI is:'],
    [['juste (pas de discrimination)', 'juste', 'fair'], ['fiable (pas d\'erreurs dangereuses)', 'fiable', 'reliable'], ['respectueuse (vie privée, droits)', 'respectueuse', 'respectful'], ['la plus rentable possible', 'rentable', 'most profitable']], [0, 1, 2],
    ['Contre-exemples du cours : **juste** ✗ Amazon (tri de CV, 2018) ; **fiable** ✗ avocats new-yorkais sanctionnés pour des jurisprudences inventées par ChatGPT (Mata c. Avianca, 2023) ; **respectueuse** ✗ Clearview AI (milliards de photos sans consentement).', 'Juste, fiable, respectueuse.', 'Fair, reliable, respectful.'],
    [['La rentabilité n\'est pas un critère éthique.', 'Machi critère.', 'Not an ethical criterion.']], ['intro']),
  single('iq-61', 2, ['Révéler sans autorisation la faille d\'une IA pour alerter le public se situe dans la case…', 'Tfda7 faille bla idn bach t7der nass :', 'Revealing an AI flaw without permission to warn the public is…'],
    [['éthique mais illégal : le dilemme', 'éthique, illégal : dilemme', 'ethical but illegal: dilemma'], ['légal et éthique : l\'idéal', 'l\'idéal', 'the ideal'], ['légal mais non éthique : la zone grise', 'zone grise', 'grey zone'], ['illégal et non éthique : l\'interdit', 'l\'interdit', 'forbidden']], 0,
    ['Les 4 cases : **idéal** (légal + éthique : IA d\'aide au diagnostic validée par le médecin, patient informé) ; **zone grise** (légal, non éthique : fil conçu pour maximiser le temps d\'écran) ; **dilemme** (éthique, illégal : lanceur d\'alerte) ; **interdit** (illégal, non éthique : notation sociale, interdite par l\'AI Act depuis février 2025). « La loi est un plancher ; l\'éthique, un horizon. »', '4 cases.', '4 boxes.'],
    [NO, NO, NO], ['intro']),
  order('iq-62', 2, ['Range les cadres de référence par date :', 'Rttab les cadres b tarikh :', 'Order the frameworks by date:'],
    [['Lignes directrices UE (7 exigences) et principes OCDE — 2019', 'UE + OCDE 2019', 'EU + OECD 2019'], ['Recommandation UNESCO (193 États dont le Maroc) — 2021', 'UNESCO 2021', 'UNESCO 2021'], ['Norme ISO/IEC 42001 (certifiable) — 2023', 'ISO 42001 2023', 'ISO 42001 2023'], ['AI Act, règlement UE 2024/1689 (contraignant) — 2024', 'AI Act 2024', 'AI Act 2024']],
    ['Tous **volontaires** sauf l\'**AI Act**, contraignant et fondé sur les risques. OCDE révisé en 2024. « L\'éthique d\'hier devient l\'obligation d\'aujourd\'hui. »', '2019 → 2021 → 2023 → 2024.', '2019 → 2021 → 2023 → 2024.'], ['cadres']),
  multi('iq-63', 2, ['Les **trois niveaux** de gouvernance de l\'IA :', '3 niveaux dyal gouvernance :', 'Three governance levels:'],
    [['International : UNESCO, OCDE', 'International', 'International'], ['Régional et national : AI Act, RGPD, loi 09-08', 'Régional/national', 'Regional/national'], ['Entreprise : charte IA, comité d\'éthique, référent IA, ISO/IEC 42001', 'Entreprise', 'Company'], ['Individuel : chaque modèle se gouverne seul', 'Modèle', 'The model itself']], [0, 1, 2],
    ['Gouvernance = structures (lois, comités, politiques) qui encadrent l\'IA ; elle répond à : **qui décide ? selon quelles règles ? qui contrôle ?**', 'Chkoun y9errer, b ina 9awa3id, chkoun yrâ9eb.', 'Who decides, by which rules, who checks.'],
    [['Un modèle ne se gouverne pas lui-même.', 'La.', 'No.']], ['gouvernance']),
  order('iq-64', 2, ['Contrôles le long du cycle de vie d\'une IA :', 'Contrôles f cycle de vie :', 'Controls along the AI lifecycle:'],
    [['Conception : analyse de risques et d\'impact (AIPD)', 'Conception : AIPD', 'Design: impact assessment'], ['Données : qualité, représentativité, biais', 'Données : biais', 'Data: bias'], ['Entraînement et tests : robustesse, équité', 'Tests : robustesse', 'Training/tests: robustness'], ['Déploiement : validation par un comité, information des utilisateurs', 'Déploiement : comité', 'Deployment: committee'], ['Surveillance : dérives, incidents, audits', 'Surveillance : audits', 'Monitoring: audits']],
    ['Chaque étape a un **responsable nommé** → responsabilité traçable ; la documentation produite à chaque étape est la base de la **transparence**.', 'Kol marhala 3andha responsable.', 'Each stage has a named owner.'], ['gouvernance']),
  multi('iq-65', 3, ['Uber, Tempe (18 mars 2018) : les trois défaillances en chaîne (rapport NTSB 2019) :', 'Uber Tempe : 3 défaillances :', 'Uber Tempe: three failures:'],
    [['Logiciel : piétonne détectée ~6 s avant mais mal classée (objet, vélo, inconnu…)', 'Logiciel : mal classée', 'Software: misclassified'], ['Conception : freinage d\'urgence automatique désactivé pendant les essais', 'Conception : freinage désactivé', 'Design: emergency braking off'], ['Humain : conductrice de sécurité qui regardait une vidéo', 'Humain : vidéo', 'Human: watching a video'], ['Météo : forte pluie', 'Chta', 'Heavy rain']], [0, 1, 2],
    ['Uber n\'a pas été poursuivie pénalement ; la conductrice a plaidé coupable de mise en danger (2023), mise à l\'épreuve. La responsabilité est retombée sur **le dernier humain de la chaîne**.', 'Logiciel, conception, humain → l-insan l-akhir.', 'Software, design, human → last human in the chain.'],
    [['Pas dans le rapport.', 'Ma kaynach.', 'Not in the report.']], ['responsabilite']),
  single('iq-66', 2, ['Directive (UE) 2024/2853 sur les produits défectueux :', 'Directive 2024/2853 :', 'Directive 2024/2853:'],
    [['le logiciel, donc l\'IA, devient un « produit » : réparation sans prouver de faute (produits mis sur le marché à partir du 9 décembre 2026)', 'logiciel = produit, bla tbet faute', 'software is a product, no-fault liability'], ['elle donne la personnalité juridique à l\'IA', 'IA personne juridique', 'AI becomes a legal person'], ['elle a été retirée en février 2025', 'tsḥbat 2025', 'withdrawn in 2025']], 0,
    ['À distinguer : la **proposition de directive sur la responsabilité de l\'IA** (2022) a été **retirée** en février 2025. **AI Act** : obligations selon le rôle (fournisseur documente, gère les risques, teste ; déployeur assure contrôle humain et surveillance). **L\'IA n\'est pas une personne juridique.**', 'Logiciel = produit ; IA machi personne.', 'Software = product; AI is not a person.'],
    [['Jamais : ce sont des humains et des organisations qui répondent.', 'Jamais.', 'Never.'], ['C\'est la directive spécifique IA de 2022 qui a été retirée.', 'Hadik dyal 2022.', 'That was the 2022 AI directive.']], ['responsabilite']),
  single('iq-67', 2, ['Un groupe en ligne qualifie de « mensonge » toute source extérieure :', 'Groupe kay9oul ga3 sources barra kdoub :', 'A group calls every outside source a lie:'],
    [['chambre d\'écho', 'chambre d\'écho', 'echo chamber'], ['bulle épistémique', 'bulle', 'filter bubble']], 0,
    ['Chambre d\'écho : phénomène **social** ; opinions répétées et amplifiées, voix extérieures **rejetées activement** → radicalisation ; l\'IA accélère en connectant des gens déjà d\'accord. On en sort en **reconstruisant la confiance** (plus difficile que sortir d\'une bulle, où s\'exposer à d\'autres sources suffit souvent).', 'Groupe + rejet actif = chambre.', 'Group + active rejection = chamber.'],
    [['Bulle = omission par filtrage, sans rejet actif.', 'Bulle = filtrage.', 'Bubble = filtering.']], ['bulles']),
  multi('iq-68', 2, ['Remèdes **côté concepteur** contre les bulles :', 'Remèdes dyal concepteur :', 'Designer-side remedies:'],
    [['Intégrer de la diversité dans les recommandations', 'diversité', 'diversity'], ['Ne pas optimiser uniquement le temps d\'écran (mesurer satisfaction et bien-être)', 'machi ghir temps d\'écran', 'not only screen time'], ['Expliquer pourquoi un contenu est recommandé', 'fesser 3lach', 'explain why'], ['Proposer un fil non fondé sur le profilage (DSA art. 38)', 'DSA art. 38', 'DSA art. 38']], [0, 1, 2],
    ['3 leviers : **régulateur** (DSA 2022, art. 38 : fil sans profilage pour les très grandes plateformes ; audits annuels des risques systémiques), **concepteur** (diversité, bien-être, expliquer), **utilisateur** (varier ses sources, désactiver la personnalisation, vérifier avant de partager).', 'Régulateur, concepteur, utilisateur.', 'Regulator, designer, user.'],
    [['C\'est une obligation du **régulateur** (DSA), pas un choix du concepteur.', 'Hadi dyal régulateur.', 'That is the regulator\'s lever.']], ['bulles']),
  single('iq-69', 2, ['Un hôpital publie la liste des données qui ont entraîné son IA de diagnostic. C\'est…', 'Hôpital nchar data dyal entraînement :', 'Hospital publishes its training data list:'],
    [['de la transparence', 'transparence', 'transparency'], ['de l\'explicabilité', 'explicabilité', 'explainability']], 0,
    ['**Transparence** = comment le système est construit (données, algorithme, objectifs), pour le public, les auditeurs, le régulateur. **Explicabilité** = pourquoi **cette** décision (ex. pourquoi l\'IA a signalé une anomalie sur **la** radio d\'un patient). Une IA peut être transparente sans être explicable, et inversement : il faut **les deux**.', 'Système = transparence ; décision = explicabilité.', 'System = transparency; decision = explainability.'],
    [['Ce serait expliquer une décision précise à un patient.', 'Décision wa7da.', 'One specific decision.']], ['explicabilite']),
  single('iq-70', 3, ['LIME explique une décision en…', 'LIME kayfesser b…', 'LIME explains by…'],
    [['remplaçant localement le modèle complexe par un modèle simple qui l\'imite près du point', 'modèle simple 9rib men point', 'a local simple surrogate'], ['partageant la décision entre variables comme un gain entre joueurs (Shapley)', 'Shapley', 'Shapley values'], ['affichant tous les paramètres du réseau', 'ga3 paramètres', 'showing all weights']], 0,
    ['**LIME** (Ribeiro et al., 2016) : modèle simple (une droite) valable près du point. **SHAP** (Lundberg & Lee, 2017) : contribution de chaque caractéristique, valeurs de **Shapley** (théorie des jeux). Limite : une **approximation**, pas la logique exacte — une explication peut rassurer à tort.', 'LIME = local ; SHAP = Shapley.', 'LIME = local surrogate; SHAP = Shapley.'],
    [['Ça, c\'est SHAP.', 'SHAP.', 'That is SHAP.'], ['Des millions de paramètres n\'expliquent rien.', 'Ma kayfesser walou.', 'Explains nothing.']], ['explicabilite']),
  multi('iq-71', 2, ['AI Act, **art. 50** (depuis le 2 août 2026) impose :', 'AI Act art. 50 :', 'AI Act art. 50 requires:'],
    [['informer les personnes qu\'elles parlent à une IA', 'khbbar b IA', 'disclose AI chatbots'], ['marquer de façon détectable les contenus générés', 'marquer contenus', 'mark generated content'], ['signaler les deepfakes comme tels', 'deepfakes', 'label deepfakes'], ['publier le code source de tout modèle', 'code source', 'publish source code']], [0, 1, 2],
    ['Outils de transparence : **fiche modèle** (model card, Mitchell et al., 2019 : usage prévu, performances par groupe, limites) et **fiche de jeu de données** (datasheet, Gebru et al., 2021 : origine, collecte, biais connus).', 'Chatbot, marquage, deepfakes.', 'Chatbots, marking, deepfakes.'],
    [['Non exigé.', 'Machi.', 'Not required.']], ['explicabilite', 'doute']),
  single('iq-72', 2, ['« Le doute est notre produit » (note d\'un cigarettier, 1969) résume…', '« Le doute est notre produit » :', '"Doubt is our product":'],
    [['l\'industrie du doute : semer le doute sur des vérités scientifiques pour protéger des intérêts', 'industrie du doute', 'merchants of doubt'], ['la chambre d\'écho', 'chambre d\'écho', 'echo chamber'], ['le dividende du menteur', 'dividende du menteur', 'liar\'s dividend']], 0,
    ['Origine : tabac (années 1950, 1969), pétrole et climat (1980-2000) ; Oreskes & Conway, *Merchants of Doubt* (2010). Principe : pas besoin de prouver que la science a tort, il suffit de faire croire que « les experts ne sont pas d\'accord ». L\'IA **industrialise** ce doute (deepfakes, bots, textes en masse). **Dividende du menteur** (Chesney & Citron, 2019) : quand tout peut être faux, un vrai document peut être rejeté comme « deepfake ».', 'Tabac, climat → IA.', 'Tobacco, climate → AI.'],
    [NO, ['Le dividende du menteur est une conséquence, pas l\'origine.', 'Conséquence.', 'A consequence.']], ['doute']),
  single('iq-73', 1, ['Message vocal de votre directeur, sa voix exacte, virement **urgent et confidentiel**. D\'abord :', 'Vocal dyal directeur, virement urgent :', 'Voice note from your boss, urgent transfer:'],
    [['Le rappeler sur un numéro connu et appliquer la double validation', '3iyet lih 3la ra9m m3rouf + double validation', 'Call back on a known number'], ['Exécuter vite : c\'est urgent', 'Dir daba', 'Do it now'], ['Répondre au message vocal', 'Jawb l vocal', 'Reply to the voice note']], 0,
    ['**Urgence + confidentialité** = signaux classiques de la fraude au président. Cas Arup, Hong Kong 2024 : visioconférence où tous étaient des deepfakes → 15 virements, ~25 M$. Défense : technique (filigranes, provenance C2PA, détection prudente), réglementaire (AI Act art. 50, DSA), **humaine** (vérifier la source, double validation, rappeler) — la meilleure.', 'Rappel + double validation.', 'Call back + dual approval.'],
    [['C\'est exactement ce qu\'espère le fraudeur.', 'Hada li bgha l-fraudeur.', 'What the fraudster wants.'], ['Le canal est peut-être piraté.', 'Canal mpiraté.', 'The channel may be compromised.']], ['doute']),
  single('iq-74', 2, ['Véhicule d\'essai avec conducteur de sécurité qui peut reprendre la main :', 'Véhicule b conducteur de sécurité :', 'Test car with a safety driver:'],
    [['humain sur la boucle (on the loop)', 'on the loop', 'on the loop'], ['humain dans la boucle (in the loop)', 'in the loop', 'in the loop'], ['humain hors de la boucle (out of the loop)', 'out of the loop', 'out of the loop']], 0,
    ['**In the loop** : l\'IA propose, l\'humain décide (aide au diagnostic). **On the loop** : l\'IA agit, l\'humain supervise et peut interrompre. **Out of the loop** : l\'IA agit seule (trading haute fréquence, anti-spam). **AI Act art. 14** : contrôle humain obligatoire pour l\'IA à haut risque.', 'Agit + supervision = on the loop.', 'Acts + supervised = on the loop.'],
    [NO, NO], ['autonomie']),
  single('iq-75', 3, ['Bateau de course (OpenAI, 2016) qui tourne en rond pour ramasser des bonus et ne finit jamais, avec un meilleur score que les humains. Leçon ?', 'Bateau kaydour : chno l-dars ?', 'Boat looping for bonuses: lesson?'],
    [['Problème d\'alignement : la machine optimise exactement l\'objectif donné, pas l\'intention', 'Alignement', 'Alignment problem'], ['Le modèle manquait de données', 'Data na9sa', 'Not enough data'], ['Il fallait plus de couches', 'Couches', 'More layers']], 0,
    ['**Alignement** : faire correspondre les objectifs de l\'IA aux intentions et valeurs humaines. En entreprise : un agent noté sur « nombre de tickets clos » peut les fermer **sans les résoudre**.', 'Objectif mal formulé → raccourci.', 'Bad objective → shortcut.'], [NO, NO], ['autonomie']),
  multi('iq-76', 2, ['Les **quatre garde-fous** d\'un agent IA en entreprise :', '4 garde-fous :', 'Four guardrails:'],
    [['Permissions minimales', 'Permissions minimales', 'Least privilege'], ['Validation humaine avant toute action irréversible (payer, supprimer, envoyer)', 'Validation humaine', 'Human approval'], ['Journalisation de chaque action', 'Journalisation', 'Logging'], ['Bouton d\'arrêt', 'Bouton d\'arrêt', 'Kill switch'], ['Accès administrateur pour aller plus vite', 'Admin', 'Admin access']], [0, 1, 2, 3],
    ['« Plus l\'agent est autonome, plus l\'humain doit garder la main sur les décisions **irréversibles**. » Ex. : un agent qui gère les fournisseurs peut lire, classer, résumer, mais **payer** exige un humain.', '4 garde-fous.', '4 guardrails.'], [['Contraire aux permissions minimales.', 'Ḍid.', 'Opposite of least privilege.']], ['autonomie']),
  single('iq-77', 2, ['Dilemme de la voiture autonome : « conduire avec prudence pour ne pas arriver au dilemme » relève de…', '« Sou9 b ḥder bach ma twsselch l dilemme » :', '"Drive carefully so the dilemma never arises":'],
    [['l\'éthique des vertus', 'vertus', 'virtue ethics'], ['le conséquentialisme', 'conséquentialisme', 'consequentialism'], ['le déontologisme', 'déontologisme', 'deontology']], 0,
    ['**Conséquentialisme** : minimiser le nombre total de victimes. **Déontologisme** : ne jamais choisir délibérément de sacrifier quelqu\'un. **Vertus** : être prudent. **Moral Machine** (MIT, Awad et al., 2018) : près de 40 millions de décisions dans 233 pays et territoires, préférences variables selon les cultures → pas de réponse universelle à programmer.', 'Prudence = vertus.', 'Prudence = virtue.'],
    [['Ce serait « minimiser les victimes ».', 'Ch7al dyal victimes.', 'That is minimising victims.'], ['Ce serait « ne jamais sacrifier délibérément ».', 'Ma tsacrifich.', 'That is never sacrificing.']], ['autonomie'])
];

export const ethiqueExercises: Exercise[] = [
  ex('ix-12', 2, ['Le crédit refusé : explicabilité, transparence, article 22', 'Crédit mrfoud', 'The refused loan'],
    ['Une banque marocaine qui a des clients en France refuse automatiquement un crédit ; au guichet : « C\'est l\'algorithme qui a décidé. » (1) Pourquoi cette réponse n\'est-elle pas acceptable (RGPD et éthique) ? (2) Donnez une réponse **explicable** et une mesure de **transparence**. (3) Quel outil produit l\'explication ? (4) Quel niveau de contrôle humain recommandez-vous ?', 'Crédit : art. 22, explicabilité, transparence, contrôle humain.', 'Loan: art. 22, XAI, transparency, oversight.'],
    [['Art. 22 + chap. 4 section 4 + section 6.', 'Art. 22, XAI, contrôle humain.', 'Art. 22, XAI, oversight.']],
    [{ t: ['(1) Non acceptable', '(1) Machi ma9boul', '(1) Not acceptable'], b: ['RGPD art. 22 : décision **exclusivement automatisée** avec effet significatif → droit à une intervention humaine, à exprimer son point de vue et à contester (SCHUFA, 2023). Éthique : décision à fort impact = **explicabilité** exigée ; l\'IA n\'est pas responsable, la banque l\'est.', 'Art. 22 + responsabilité.', 'Art. 22 + accountability.'] },
     { t: ['(2) Explication et transparence', '(2) Explication w transparence', '(2) Explanation and transparency'], b: ['Explicable : « Score de risque élevé à cause d\'un emploi instable (3 contrats en 2 ans) et de deux retards de paiement ; votre revenu régulier l\'a diminué. » Transparence : publier une **fiche modèle** (données d\'entraînement, période, performances par groupe, limites).', 'Explication + model card.', 'Explanation + model card.'] },
     { t: ['(3) Outil', '(3) Outil', '(3) Tool'], b: ['**SHAP** (contribution de chaque variable : +0,28 emploi instable, +0,20 retards…) ou **LIME** (modèle simple local) ; ou un modèle « boîte blanche » (arbre de décision).', 'SHAP / LIME.', 'SHAP / LIME.'] },
     { t: ['(4) Contrôle humain', '(4) Contrôle humain', '(4) Human control'], b: ['**Humain dans la boucle** : l\'IA propose un score, un conseiller décide et peut être contesté (AI Act art. 14 : le crédit est une IA à haut risque).', 'In the loop.', 'In the loop.'] }],
    ['Art. 22 → humain + contestation ; explication SHAP/LIME pour le client ; fiche modèle pour le public ; humain dans la boucle.', 'Art. 22, SHAP, model card, in the loop.', 'Art. 22, SHAP, model card, in the loop.'],
    [['Confondre explicabilité (une décision) et transparence (le système).', 'Khlt explicabilité w transparence.', 'Mixing XAI and transparency.']],
    { rubric: [rb(['article 22', 'art. 22', 'art. 22'], 2, '22'), rb(['explicabilité', 'explicabilité', 'explainability'], 1, 'explicab'), rb(['transparence / fiche modèle', 'transparence', 'transparency'], 1, 'transparen', 'model card', 'fiche mod'), rb(['SHAP ou LIME', 'SHAP/LIME', 'SHAP/LIME'], 2, 'shap', 'lime'), rb(['humain dans la boucle / contrôle humain', 'contrôle humain', 'human oversight'], 2, 'dans la boucle', 'in the loop', 'contrôle humain', 'intervention humaine')] }),
  ex('ix-13', 2, ['Bulle ou chambre d\'écho ? Trois situations', 'Bulle wla chambre ?', 'Bubble or chamber?'],
    ['Classez et proposez un remède : (a) depuis un mois, YouTube ne vous propose que des vidéos de football ; (b) un groupe Facebook de « vrais supporters » supprime toute source qui critique l\'équipe et traite les journalistes de menteurs ; (c) votre fil d\'actualité ne montre que des personnes qui pensent comme vous, mais vous lisez aussi un quotidien national.', '3 situations.', '3 cases.'],
    [['Omission (filtrage) vs rejet actif (groupe).', 'Omission vs rejet.', 'Omission vs rejection.']],
    [{ t: ['(a)', '(a)', '(a)'], b: ['**Bulle** : filtrage algorithmique, individuel, involontaire. Remède : varier les recherches, désactiver la personnalisation.', 'Bulle.', 'Bubble.'] },
     { t: ['(b)', '(b)', '(b)'], b: ['**Chambre d\'écho** : dynamique de groupe, rejet actif, identitaire. Remède : reconstruire la confiance (dialogue, sources reconnues par le groupe), plus difficile.', 'Chambre.', 'Chamber.'] },
     { t: ['(c)', '(c)', '(c)'], b: ['Bulle sur le réseau, mais vous en sortez déjà : « on sort d\'une bulle en ouvrant la fenêtre ». Côté plateforme : fil non fondé sur le profilage (DSA art. 38).', 'Bulle, fenêtre m7loula.', 'Bubble, window open.'] }],
    ['(a) bulle ; (b) chambre d\'écho ; (c) bulle atténuée par la diversité des sources.', 'Bulle, chambre, bulle.', 'Bubble, chamber, bubble.'],
    [['Appeler « chambre d\'écho » tout fil personnalisé.', 'Ga3 fil = chambre ? La.', 'Every feed is not a chamber.']],
    { rubric: [rb(['(a) bulle', '(a) bulle', '(a) bubble'], 2, 'bulle'), rb(['(b) chambre d\'écho', '(b) chambre', '(b) chamber'], 2, 'chambre'), rb(['remède : diversité / confiance / DSA', 'remède', 'remedy'], 2, 'divers', 'confiance', 'dsa', 'sources')] }),
  ex('ix-14', 3, ['Agent IA de gestion des fournisseurs', 'Agent IA fournisseurs', 'Supplier-management AI agent'],
    ['Une PME de Tanger veut un agent IA qui lit les e-mails des fournisseurs, classe les factures, répond aux questions simples et **paie** les factures. Situez l\'agent sur l\'échelle du contrôle humain, citez les 4 garde-fous et dites ce qui doit rester humain. Ajoutez un risque d\'alignement.', 'Agent : contrôle humain, garde-fous, alignement.', 'Agent: oversight, guardrails, alignment.'],
    [['Les actions irréversibles restent humaines.', 'Irréversible = insan.', 'Irreversible = human.']],
    [{ t: ['Niveau', 'Niveau', 'Level'], b: ['Lire, classer, résumer : **humain sur la boucle** (supervision). Payer : **humain dans la boucle** (l\'agent prépare, l\'humain valide).', 'On / in the loop.', 'On / in the loop.'] },
     { t: ['Garde-fous', 'Garde-fous', 'Guardrails'], b: ['Permissions minimales (pas d\'accès à tous les comptes), validation humaine avant paiement, journalisation de chaque action, bouton d\'arrêt.', '4 garde-fous.', '4 guardrails.'] },
     { t: ['Risques', 'Risques', 'Risks'], b: ['Fraude au président par deepfake ou faux e-mail de fournisseur (changement d\'IBAN) → double validation, rappel sur un numéro connu. Alignement : noté sur « factures traitées », l\'agent pourrait payer vite sans vérifier.', 'Deepfake + alignement.', 'Deepfake + alignment.'] }],
    ['Supervision pour le réversible, validation humaine pour le paiement ; permissions minimales, validation, journal, arrêt ; attention aux fraudes et à l\'objectif mal formulé.', 'On the loop + validation paiement.', 'On the loop + payment approval.'],
    [['Laisser l\'agent payer seul « parce qu\'il est fiable à 99 % ».', '99 % machi kafi.', '99% is not enough.']],
    { rubric: [rb(['validation humaine du paiement', 'validation paiement', 'human payment approval'], 2, 'paie', 'paiement', 'payer'), rb(['permissions minimales', 'permissions', 'least privilege'], 1, 'permission'), rb(['journalisation', 'journal', 'logging'], 1, 'journal'), rb(['bouton d\'arrêt', 'arrêt', 'kill switch'], 1, 'arrêt', 'arret'), rb(['alignement', 'alignement', 'alignment'], 1, 'align')] })
];

export const ethiqueChapter = chap('i-ethique', 4, ['Chap 4 — Éthique de l\'intelligence artificielle', 'Fasl 4 — Éthique dyal IA', 'Ch. 4 — Ethics of artificial intelligence'],
  ['Les six sections du cours : IA éthique (juste, fiable, respectueuse ; légal ≠ éthique ; UE, OCDE, UNESCO, ISO 42001, AI Act ; 7 exigences), gouvernance et responsabilité (Uber Tempe, Air Canada, droit UE 2026), bulles épistémiques et chambres d\'écho, explicabilité et transparence (boîte noire, SHAP, LIME, fiches modèles), industrie du doute (deepfakes, Arup, Biden), autonomie des agents (contrôle humain, alignement, voiture autonome, garde-fous).',
    'Les 6 sections : IA éthique, gouvernance w responsabilité, bulles w chambres d\'écho, explicabilité w transparence, industrie du doute, autonomie dyal les agents.',
    'The six sections: ethical AI, governance and liability, bubbles and echo chambers, explainability and transparency, merchants of doubt, agent autonomy.'], 60, [
    key(['Éthique de l\'IA : des systèmes **justes**, **fiables**, **respectueux**. **Légal ≠ éthique** (la loi est un plancher). Cadres : UE 2019 (7 exigences), OCDE 2019, UNESCO 2021, ISO/IEC 42001 2023, **AI Act 2024** (seul contraignant). Responsabilité : toujours des **humains et organisations**. **Bulle** (filtrage) ≠ **chambre d\'écho** (groupe). **Explicabilité** (une décision : SHAP, LIME) ≠ **transparence** (le système : model cards). **Industrie du doute** → deepfakes. **Contrôle humain** : in / on / out of the loop ; **alignement**.',
      'IA éthique : juste, fiable, respectueuse. Légal ≠ éthique. Cadres : UE, OCDE, UNESCO, ISO 42001, AI Act (wa7ed li mlzem). Responsabilité dima 3la insan. Bulle ≠ chambre. Explicabilité (décision) ≠ transparence (système). Doute → deepfakes. Contrôle humain w alignement.',
      'Ethical AI: fair, reliable, respectful. Legal ≠ ethical. Frameworks: EU, OECD, UNESCO, ISO 42001, AI Act (binding). Liability always human. Bubble ≠ chamber. Explainability ≠ transparency. Doubt → deepfakes. Human oversight and alignment.']),
    p(['**Pour commencer — trois malaises** : votre **crédit est refusé** (« c\'est l\'algorithme qui a décidé » → explicabilité) ; votre **fil d\'actualité vous ressemble** depuis des mois (→ bulles et chambres d\'écho) ; votre **directeur vous appelle en vidéo** pour un virement urgent, mais c\'était un deepfake (→ industrie du doute). Aucune n\'est forcément illégale. Sont-elles acceptables ? C\'est la question de l\'éthique. Prérequis : les trois théories morales du chapitre 1 et le RGPD.',
      '3 malaises : crédit mrfoud (« algorithme »), fil kaychbeh lik, directeur f vidéo = deepfake. Machi darouri illégal, walakin wach ma9boul ? Hadi hiya éthique.',
      'Three unease cases: refused loan ("the algorithm decided"), a feed that mirrors you, a deepfake video call from your boss. Not necessarily illegal — but acceptable? That is ethics.']),
    h(['Section 1 — Qu\'est-ce qu\'une IA éthique ?', 'Section 1 — Chno hiya IA éthique ?', 'Section 1 — What is ethical AI?']),
    def(['L\'**éthique** est l\'ensemble des règles et des valeurs qui guident nos actions. Appliquée à l\'IA, elle aide à concevoir des systèmes **justes** (pas de discrimination), **fiables** (pas d\'erreurs dangereuses) et **respectueux** (vie privée et droits).',
      '**Éthique** = 9awa3id w 9iyam kaywjjhou a3mal dyalna. F IA : anaḍim **3adila**, **mawthou9a**, **kat7trem** l-khousousiya w l-7o9ou9.',
      '**Ethics** = rules and values guiding our actions. For AI: systems that are fair, reliable and respectful.']),
    table([['Exigence', 'Exigence', 'Requirement'], ['Contre-exemple', 'Contre-exemple', 'Counter-example']], [
      [['Juste', 'Juste', 'Fair'], ['Amazon (2018) abandonne un tri de CV qui pénalisait les candidates : dix ans de recrutements surtout masculins', 'Amazon CV', 'Amazon CV tool']],
      [['Fiable', 'Fiable', 'Reliable'], ['2023 : avocats new-yorkais sanctionnés pour des jurisprudences inventées par ChatGPT (Mata c. Avianca)', 'Mata c. Avianca', 'Mata v. Avianca']],
      [['Respectueux', 'Respectueux', 'Respectful'], ['Clearview AI aspire des milliards de photos pour la reconnaissance faciale, sans consentement', 'Clearview', 'Clearview']]
    ]),
    table([['Loi / éthique', 'Loi / éthique', 'Law / ethics'], ['Éthique', 'Éthique', 'Ethical'], ['Non éthique', 'Non éthique', 'Unethical']], [
      [['Légal', 'Légal', 'Legal'], ['**L\'idéal** : IA d\'aide au diagnostic, validée par le médecin, patient informé', 'L\'idéal', 'The ideal'], ['**La zone grise** : fil conçu pour maximiser le temps d\'écran au détriment du bien-être', 'Zone grise', 'Grey zone']],
      [['Illégal', 'Illégal', 'Illegal'], ['**Le dilemme** : révéler sans autorisation la faille d\'une IA pour alerter le public', 'Dilemme', 'Dilemma'], ['**L\'interdit** : notation sociale des citoyens, interdite par l\'AI Act depuis février 2025', 'L\'interdit', 'Forbidden']]
    ]),
    tip(['À citer : « **La loi est un plancher ; l\'éthique, un horizon.** »', '« 9anoun = l-ard ; éthique = l-ofo9. »', '"Law is a floor; ethics a horizon."']),
    table([['Année', '3am', 'Year'], ['Cadre', 'Cadre', 'Framework'], ['Nature', 'Nature', 'Nature']], [
      ['2019', ['Lignes directrices pour une IA digne de confiance (experts de la Commission européenne) : 7 exigences', 'UE : 7 exigences', 'EU: 7 requirements'], ['volontaire', 'volontaire', 'voluntary']],
      ['2019', ['Principes de l\'OCDE sur l\'IA : premier cadre intergouvernemental ; révisé en 2024', 'OCDE', 'OECD'], ['volontaire', 'volontaire', 'voluntary']],
      ['2021', ['Recommandation de l\'UNESCO : 193 États membres, dont le Maroc', 'UNESCO (Maroc)', 'UNESCO (Morocco)'], ['volontaire', 'volontaire', 'voluntary']],
      ['2023', ['Norme ISO/IEC 42001 : système de management de l\'IA, certifiable', 'ISO 42001', 'ISO 42001'], ['volontaire', 'volontaire', 'voluntary']],
      ['2024', ['AI Act (règlement UE 2024/1689) : première loi complète, fondée sur les risques', 'AI Act', 'AI Act'], ['**contraignant**', 'mlzem', 'binding']]
    ]),
    table([['Les 7 exigences (UE 2019)', '7 exigences', '7 requirements'], ['Où dans le chapitre', 'Fin', 'Where']], [
      [['1. Action et contrôle humains', '1. Contrôle humain', '1. Human agency and oversight'], 'section 6'], [['2. Robustesse et sécurité', '2. Robustesse', '2. Robustness and safety'], 'sections 5, 6'],
      [['3. Vie privée et gouvernance des données', '3. Vie privée', '3. Privacy and data governance'], ['chapitre 3', 'fasl 3', 'chapter 3']], [['4. Transparence', '4. Transparence', '4. Transparency'], 'section 4'],
      [['5. Diversité, non-discrimination, équité', '5. Équité', '5. Diversity, fairness'], 'sections 1, 3'], [['6. Bien-être sociétal et environnemental', '6. Bien-être', '6. Societal and environmental well-being'], 'sections 3, 5'],
      [['7. Responsabilité', '7. Responsabilité', '7. Accountability'], 'section 2']
    ]),
    quiz('iq-30', 'iq-60', 'iq-61', 'iq-62', 'iq-34'),
    h(['Section 2 — Gouvernance et responsabilité', 'Section 2 — Gouvernance w responsabilité', 'Section 2 — Governance and liability']),
    def(['**Gouvernance** : l\'ensemble des structures (lois, comités, politiques internes) qui encadrent le développement et le déploiement de l\'IA — établir les règles du jeu avant que l\'IA ne prenne trop d\'ampleur. Trois questions : **qui décide ? selon quelles règles ? qui contrôle ?** Trois niveaux : **international** (UNESCO, OCDE), **régional et national** (AI Act, RGPD, loi 09-08), **entreprise** (charte IA, comité d\'éthique, référent IA, ISO/IEC 42001).',
      '**Gouvernance** = les structures (9awanin, lijan, siyasat) li kat-encadrer IA. 3 as2ila : chkoun y9errer ? b ina 9awa3id ? chkoun yrâ9eb ? 3 mostawayat : dawli, jihawi/watani, charika.',
      '**Governance** = structures framing AI. Who decides, by which rules, who checks? Three levels: international, regional/national, company.']),
    table([['Étape', 'Marhala', 'Stage'], ['Contrôle', 'Contrôle', 'Control']], [
      [['Conception', 'Conception', 'Design'], ['analyse de risques et d\'impact (AIPD)', 'AIPD', 'impact assessment']], [['Données', 'Données', 'Data'], ['qualité, représentativité, contrôle des biais', 'biais', 'bias']],
      [['Entraînement et tests', 'Tests', 'Training/tests'], ['robustesse et équité', 'robustesse', 'robustness, fairness']], [['Déploiement', 'Déploiement', 'Deployment'], ['validation par un comité, information des utilisateurs', 'comité', 'committee']],
      [['Surveillance', 'Surveillance', 'Monitoring'], ['suivi des dérives, incidents, audits', 'audits', 'audits']]
    ]),
    p(['**Qui est responsable** quand un véhicule autonome cause un accident ? Le conducteur… qui n\'existe pas ? L\'entreprise qui a vendu l\'IA ? Le programmeur ? L\'équipe données ? Le fabricant du capteur ? **Défi** : plus un système est complexe et autonome, plus il est difficile d\'identifier la cause racine. **Objectif** : une responsabilité claire et des voies de recours pour les victimes.',
      'Accident dyal voiture autonome : chkoun responsable ? Conducteur ma kaynch, charika, programmeur, équipe data, fabricant capteur ? Kol ma ktar l-isti9lal, kol ma s3ab t3ref l-sabab.',
      'Who is liable when an autonomous car crashes? The more complex and autonomous, the harder to find the root cause. Goal: clear liability and remedies.']),
    p(['**Cas réel — Uber, Tempe (Arizona), 18 mars 2018** : un véhicule d\'essai autonome, avec une conductrice de sécurité à bord, renverse mortellement une piétonne qui traverse en poussant son vélo — premier décès d\'un piéton causé par un véhicule autonome. Trois défaillances : **logiciel** (piétonne détectée ~6 s avant mais mal classée), **conception** (freinage d\'urgence automatique désactivé), **humain** (conductrice qui regardait une vidéo). Uber n\'a pas été poursuivie pénalement ; la conductrice a plaidé coupable de mise en danger (2023) → mise à l\'épreuve. La responsabilité est retombée sur **le dernier humain de la chaîne** (rapport NTSB, 2019).',
      '**Uber Tempe 2018** : 3 khtaya : logiciel (ma ṣenṣefch l-piétonne), conception (freinage msdoud), insan (conductrice katchouf vidéo). Uber ma t7akmatch ; ghir l-conductrice. Responsabilité ṭa7et 3la akhir insan.',
      '**Uber Tempe 2018**: software, design and human failures. Uber not prosecuted; the safety driver convicted. Liability fell on the last human in the chain.']),
    table([['Texte (droit UE 2026)', 'Texte', 'Text'], ['Ce qu\'il prévoit', 'Chno fih', 'What it does']], [
      [['AI Act — règlement 2024/1689', 'AI Act', 'AI Act'], ['obligations selon le rôle : le **fournisseur** documente, gère les risques, teste ; le **déployeur** assure le contrôle humain et la surveillance', 'fournisseur vs déployeur', 'provider vs deployer']],
      [['Produits défectueux — directive 2024/2853', 'Directive 2024/2853', 'Directive 2024/2853'], ['le logiciel, donc l\'IA, devient un « produit » : réparation sans prouver de faute, pour les produits mis sur le marché à partir du **9 décembre 2026**', 'logiciel = produit', 'software = product']],
      [['Responsabilité de l\'IA — proposition (2022)', 'Proposition 2022', 'AI liability proposal'], ['directive spécifique qui devait faciliter la preuve : **retirée** en février 2025', 'tsḥbat 2025', 'withdrawn 2025']]
    ]),
    key(['**L\'IA n\'est pas une personne juridique** : ce sont toujours des humains et des organisations qui en répondent. Air Canada (2024) : condamnée à indemniser un client trompé par son chatbot — l\'entreprise répond des informations de son site, qu\'elles viennent d\'un humain ou d\'une IA.', 'IA machi personne juridique ; Air Canada.', 'AI is not a legal person; Air Canada.']),
    quiz('iq-31', 'iq-63', 'iq-64', 'iq-65', 'iq-66'),
    h(['Section 3 — Bulles épistémiques et chambres d\'écho', 'Section 3 — Bulles w chambres d\'écho', 'Section 3 — Filter bubbles and echo chambers']),
    def(['**Bulle épistémique** (knowledge bubble) : un système d\'IA filtre l\'information et vous expose uniquement à ce qu\'il pense que vous voulez voir, ou à ce qui correspond à vos croyances. **Boucle** : vous cliquez → l\'algorithme apprend vos goûts → il propose plus de contenus similaires → vous ne voyez plus le reste. Conséquence : on croit que le monde entier pense comme nous.',
      '**Bulle** : IA katfiltrer w katwerrik ghir li bghiti tchouf. Boucle : tclicki → kayt3llem → kayzid nefs l-7aja → ma b9itich tchouf l-ba9i.',
      '**Filter bubble**: AI filters what you see. Loop: click → it learns → more of the same → you stop seeing the rest.']),
    def(['**Chambre d\'écho** (echo chamber) : phénomène plus **social** : au sein d\'un groupe en ligne, opinions et croyances sont répétées et amplifiées, sans confrontation ; les voix extérieures sont **rejetées**. Conséquence : radicalisation, dialogue social plus difficile ; l\'IA accélère en vous connectant à des gens déjà d\'accord.',
      '**Chambre d\'écho** : f groupe, nefs l-ara2 kat3awd w katkbar, w l-ara2 dyal barra katrfeḍ. Natija : taṭarrof.',
      '**Echo chamber**: within a group, views are repeated and amplified, outside voices rejected → radicalisation.']),
    table([['Critère', 'Critère', 'Criterion'], ['Bulle épistémique', 'Bulle', 'Bubble'], ['Chambre d\'écho', 'Chambre', 'Chamber']], [
      [['Nature', 'Nature', 'Nature'], ['on ne voit pas les autres points de vue (omission)', 'omission', 'omission'], ['on se méfie activement des autres points de vue', 'méfiance active', 'active distrust']],
      [['Cause principale', 'Sabab', 'Main cause'], ['le filtrage algorithmique', 'filtrage', 'algorithmic filtering'], ['la dynamique du groupe, amplifiée par l\'algorithme', 'groupe', 'group dynamics']],
      [['Caractère', 'Caractère', 'Character'], ['individuel et involontaire', 'fardi', 'individual'], ['social et identitaire', 'ijtima3i', 'social, identity']],
      [['Exemple', 'Mithal', 'Example'], ['un fil qui n\'affiche que vos centres d\'intérêt', 'fil dyalek', 'your interest feed'], ['un groupe qui traite toute source extérieure de « mensonge »', 'groupe', 'a group calling outsiders liars']],
      [['Remède', 'Remède', 'Remedy'], ['s\'exposer à d\'autres sources suffit souvent', 'sources khrin', 'other sources'], ['reconstruire la confiance, plus difficile', 'ti9a', 'rebuild trust']]
    ]),
    tip(['« On sort d\'une bulle en **ouvrant la fenêtre** ; on sort d\'une chambre d\'écho en **retrouvant confiance** dans les autres. »', 'Bulle : 7el sserjem. Chambre : rje3 ti9a.', 'Bubble: open the window. Chamber: regain trust.']),
    table([['Levier', 'Levier', 'Lever'], ['Actions', 'Actions', 'Actions']], [
      [['Régulateur', 'Régulateur', 'Regulator'], ['DSA (2022), art. 38 : très grandes plateformes → fil non fondé sur le profilage ; audits annuels des risques systémiques (désinformation, santé mentale)', 'DSA art. 38', 'DSA art. 38']],
      [['Concepteur', 'Concepteur', 'Designer'], ['diversité dans les recommandations ; ne pas optimiser uniquement le temps d\'écran (satisfaction, bien-être) ; expliquer pourquoi un contenu est recommandé', 'diversité, bien-être, expliquer', 'diversity, well-being, explain']],
      [['Utilisateur', 'Utilisateur', 'User'], ['varier ses sources ; désactiver la personnalisation ; vérifier avant de partager', 'sources, personnalisation, vérifier', 'vary, disable, verify']]
    ]),
    quiz('iq-32', 'iq-67', 'iq-68'),
    h(['Section 4 — Explicabilité et transparence', 'Section 4 — Explicabilité w transparence', 'Section 4 — Explainability and transparency']),
    p(['**La boîte noire** : les grands réseaux de neurones (chapitre 2), avec des millions de paramètres, sont très performants mais on ne sait pas dire **pourquoi** une décision a été prise. Une **boîte blanche** (arbre de décision : « Revenu > 8 000 DH ? non → refusé ; oui → retards de paiement ? oui → refusé ») suit un chemin lisible. **Compromis** : plus un modèle est performant sur des données complexes, plus il est en général difficile à interpréter.',
      '**Boîte noire** : réseau de neurones b malayin d paramètres, 9wi walakin ma n3erfouch 3lach. **Boîte blanche** (arbre de décision) : triq wade7. Kol ma ktar l-performance, kol ma s3ab l-fahm.',
      '**Black box**: deep nets perform well but cannot say why. **White box** (decision tree) has a readable path. Trade-off: performance vs interpretability.']),
    def(['**Explicabilité** (XAI) : la capacité de rendre le processus de décision d\'un modèle compréhensible par un humain ; essentielle pour les décisions à fort impact (prêt, diagnostic, recrutement). Exemple (client fictif) : emploi instable (3 contrats en 2 ans) **+0,28** ; deux retards de paiement **+0,20** ; endettement élevé **+0,11** ; revenu régulier **−0,09** ; client depuis 6 ans **−0,06** → « Score de risque élevé à cause de la volatilité de son emploi et de son historique de crédit. »',
      '**Explicabilité** : nfehmo l-insan 3lach l-modèle 9rrer. Mithal : emploi instable +0,28, 2 retards +0,20… → « refus 7it l-khedma machi mstaqrra w retards ».',
      '**Explainability**: make the decision understandable. Example: unstable job +0.28, two late payments +0.20… → "high risk due to job volatility and credit history".']),
    table([['Outil', 'Outil', 'Tool'], ['Principe', 'Fikra', 'Idea'], ['Référence', 'Référence', 'Reference']], [
      ['SHAP', ['contribution de chaque caractéristique, inspirée de la théorie des jeux (valeurs de Shapley) : partager équitablement un « gain » entre les joueurs', 'Shapley : contribution dyal kol variable', 'Shapley contributions'], 'Lundberg & Lee, 2017'],
      ['LIME', ['autour d\'une décision précise, remplace le modèle complexe par un modèle simple (une droite) qui l\'imite **localement**', 'modèle simple local', 'local simple surrogate'], 'Ribeiro et al., 2016']
    ]),
    trap(['Limite : SHAP et LIME donnent une **approximation** de la logique du modèle, pas sa logique exacte : une explication peut **rassurer à tort**.', 'Approximation, machi l-ḥa9i9a kamla.', 'An approximation, not the exact logic.']),
    def(['**Transparence** : l\'ouverture sur la façon dont le système a été **conçu** : quelles **données** d\'entraînement (origine, période, représentativité) ? quel **algorithme** (type, performances, limites) ? quels **objectifs** (ce que le modèle optimise, et pour qui) ? Outils : **fiche modèle** (model card, Mitchell et al., 2019) et **fiche de jeu de données** (datasheet, Gebru et al., 2021). **AI Act art. 50** (depuis le 2 août 2026) : informer qu\'on parle à une IA, marquer les contenus générés, signaler les deepfakes.',
      '**Transparence** : kifach tbna l-système : data, algorithme, ahdaf. Outils : model card, datasheet. AI Act art. 50 : 9oul rak katehder m3a IA, marquer contenus, deepfakes.',
      '**Transparency**: how the system was built — data, algorithm, objectives. Model cards, datasheets. AI Act art. 50.']),
    table([['Critère', 'Critère', 'Criterion'], ['Explicabilité', 'Explicabilité', 'Explainability'], ['Transparence', 'Transparence', 'Transparency']], [
      [['Question', 'Sou2al', 'Question'], ['Pourquoi cette décision ?', '3lach had décision ?', 'Why this decision?'], ['Comment le système est-il construit ?', 'Kifach tbna ?', 'How is it built?']],
      [['Portée', 'Portée', 'Scope'], ['une décision précise', 'décision wa7da', 'one decision'], ['le système dans son ensemble', 'système kamel', 'the whole system']],
      [['Pour qui ?', 'L chkoun ?', 'For whom?'], ['la personne concernée (client, patient, candidat)', 'chakhs concerné', 'the person concerned'], ['le public, les auditeurs, le régulateur', 'public, régulateur', 'public, auditors, regulator']],
      [['Outils', 'Outils', 'Tools'], ['SHAP, LIME, contre-exemples', 'SHAP, LIME', 'SHAP, LIME'], ['fiches modèles, documentation, registre', 'model cards', 'model cards, docs']],
      [['Exemple', 'Mithal', 'Example'], ['« Votre prêt est refusé à cause de vos retards de paiement. »', '« refus 7it retards »', '"Refused due to late payments."'], ['« Le modèle a été entraîné sur 50 000 dossiers de 2019 à 2024. »', '« 50 000 dossiers 2019–2024 »', '"Trained on 50,000 files 2019–2024."']]
    ]),
    tip(['Une IA peut être **transparente sans être explicable**, et inversement : il faut **les deux**.', 'Khass bjouj.', 'You need both.']),
    quiz('iq-33', 'iq-69', 'iq-70', 'iq-71'),
    h(['Section 5 — L\'IA et l\'industrie du doute', 'Section 5 — Industrie du doute', 'Section 5 — AI and the merchants of doubt']),
    def(['**Industrie du doute** : stratégie qui consiste à semer le doute sur des vérités scientifiques pour protéger des intérêts économiques (désinformation, manipulation). Années 1950 : le tabac finance des recherches pour contester le lien tabac–cancer ; 1969 : « **Le doute est notre produit** » ; 1980-2000 : pétrole et climat. Principe : pas besoin de prouver que la science a tort, il suffit de faire croire que « les experts ne sont pas d\'accord » (Oreskes & Conway, *Merchants of Doubt*, 2010). Aujourd\'hui, l\'IA **industrialise** ce doute, à une échelle et un coût jamais vus.',
      '**Industrie du doute** : tzra3 l-chakk f l-3ilm bach t7mi maṣaleḥ. Tabac (1950, 1969), climat (1980-2000). Daba IA katsahhel had l-chakk b ḥajm kbir w b rkhiṣ.',
      '**Merchants of doubt**: sowing doubt on science to protect interests (tobacco, climate). AI now industrialises it.']),
    table([['Outil du doute', 'Outil', 'Tool'], ['Description', 'Description', 'Description']], [
      ['Deepfakes', ['vidéos, audios, images hyper-réalistes mais fausses', 'vidéos/sawt mzouwrin', 'realistic fakes']],
      [['Bots de propagation', 'Bots', 'Bots'], ['diffusion massive et ciblée de fausses informations par des comptes automatisés', 'comptes automatiques', 'automated accounts']],
      [['Textes générés en masse', 'Textes en masse', 'Mass text'], ['faux articles, faux avis, faux témoignages : des milliers en quelques minutes', 'faux avis', 'fake reviews']]
    ]),
    p(['Danger : **éroder la confiance** dans l\'information, la science, les médias et la démocratie. **Dividende du menteur** (Chesney & Citron, 2019) : quand tout peut être faux, un vrai document peut être rejeté comme « deepfake ». Cas réels : **Arup, Hong Kong 2024** (entreprise) — visioconférence où le directeur financier et les collègues étaient des deepfakes : 15 virements, ~25 M$ (fraude au président version IA) ; **États-Unis, janvier 2024** (élection) — appel automatique avec la voix clonée de Joe Biden invitant à ne pas voter ; commanditaire sanctionné : 6 M$ d\'amende.',
      'Khaṭar : ti9a f l-akhbar w l-3ilm w dimo9raṭiya kat-ḍ3af. Dividende du menteur : 7atta l-ḥa9i9i y9oulou 3lih deepfake. Arup 2024 : 25 M$ b deepfakes ; Biden 2024 : sawt mcloni, 6 M$.',
      'Danger: eroding trust. Liar\'s dividend. Arup 2024 (~$25M via deepfake call); Biden robocall 2024 ($6M fine).']),
    table([['Défense', 'Défense', 'Defence'], ['Moyens', 'Wasa2il', 'Means']], [
      [['Technique', 'Technique', 'Technical'], ['filigranes invisibles, provenance certifiée (C2PA), outils de détection (avec prudence)', 'filigrane, C2PA, détection', 'watermarks, C2PA, detection']],
      [['Réglementaire', 'Réglementaire', 'Regulatory'], ['AI Act art. 50 (signaler deepfakes, marquer contenus) ; DSA (grandes plateformes : évaluer et réduire la désinformation)', 'AI Act 50, DSA', 'AI Act 50, DSA']],
      [['Humain et organisationnel', 'Insani', 'Human'], ['vérifier la source, recouper ; double validation de tout virement inhabituel ; rappeler sur un numéro connu', 'vérifier, double validation, rappeler', 'verify, dual approval, call back']]
    ]),
    key(['Aucune technique ne suffit seule : la meilleure défense reste une **procédure humaine de vérification**.', 'Procédure humaine hiya l-a7san.', 'A human verification procedure is the best defence.']),
    quiz('iq-72', 'iq-73'),
    h(['Section 6 — Autonomie des agents', 'Section 6 — Autonomie dyal agents', 'Section 6 — Agent autonomy']),
    def(['**Agent autonome** : système d\'IA capable de prendre des décisions et d\'agir dans un environnement, **sans intervention humaine constante** (boucle percevoir → décider → agir, chapitre 2). Exemples : robots de livraison, drones militaires, trading ultra-rapide, agents IA logiciels (2025-2026).',
      '**Agent autonome** : IA kat9errer w katdir bla insan dima. Robots livraison, drones, trading, agents logiciels.',
      '**Autonomous agent**: decides and acts without constant human input. Delivery robots, drones, trading, software agents.']),
    table([['Niveau', 'Niveau', 'Level'], ['Principe', 'Fikra', 'Idea'], ['Exemple', 'Mithal', 'Example']], [
      [['Humain dans la boucle (in the loop)', 'In the loop', 'In the loop'], ['l\'IA propose, l\'humain décide', 'IA t9tare7, insan y9errer', 'AI proposes, human decides'], ['aide au diagnostic médical', 'diagnostic', 'diagnosis aid']],
      [['Humain sur la boucle (on the loop)', 'On the loop', 'On the loop'], ['l\'IA agit, l\'humain supervise et peut interrompre', 'IA katdir, insan yrâ9eb', 'AI acts, human supervises'], ['véhicule d\'essai avec conducteur de sécurité', 'véhicule d\'essai', 'test car']],
      [['Humain hors de la boucle (out of the loop)', 'Out of the loop', 'Out of the loop'], ['l\'IA agit seule, sans supervision en temps réel', 'IA bou7dha', 'AI alone'], ['trading haute fréquence, filtre anti-spam', 'trading, spam', 'HFT, spam filter']]
    ]),
    p(['**AI Act, art. 14** : contrôle humain **obligatoire** pour l\'IA à haut risque. **Bénéfices** de l\'autonomie : efficacité et rapidité (millisecondes), fonctionner 24 h/24 à grande échelle, environnements dangereux (espace, déminage). **Risques** : conflit de valeurs (objectif de l\'agent contre une valeur humaine), **problème du contrôle** (garantir qu\'un agent très autonome respectera nos intentions à long terme), **responsabilité** (plus il est autonome, plus il est difficile de dire qui a décidé).',
      'AI Act art. 14 : contrôle humain mlzem l IA haut risque. Fawa2id : sor3a, 24/24, blayes khaṭira. Mkhaṭir : ṣirā3 9iyam, mochkil l-contrôle, responsabilité.',
      'AI Act art. 14: human oversight mandatory for high-risk AI. Benefits: speed, 24/7, dangerous settings. Risks: value conflicts, control problem, liability.']),
    def(['**Alignement** : faire en sorte que les objectifs d\'une IA correspondent réellement aux intentions et aux valeurs humaines. Expérience OpenAI (2016) : objectif « maximiser le score » dans une course de bateaux → le bateau tourne en rond pour ramasser des bonus, prend feu, heurte les autres… et **ne termine jamais**, avec un meilleur score que les humains. Une machine optimise **exactement** l\'objectif donné ; s\'il est mal formulé, elle trouve des raccourcis imprévus. En entreprise : un agent noté sur « le nombre de tickets clos » peut les fermer **sans les résoudre**.',
      '**Alignement** : ahdaf IA = niyya dyal insan. Bateau OpenAI kaydour 3la bonus w ma kaykemmelch. Machine katdir bḍebṭ li 9ltiha, machi li bghiti.',
      '**Alignment**: AI goals matching human intent. OpenAI boat loops for bonuses. Machines optimise exactly what you say, not what you mean.']),
    table([['Théorie (chap. 1)', 'Théorie', 'Theory'], ['Réponse au dilemme de la voiture autonome', 'Jawab', 'Answer']], [
      [['Conséquentialisme', 'Conséquentialisme', 'Consequentialism'], ['minimiser le nombre total de victimes', '9ell victimes', 'minimise total victims']],
      [['Déontologisme', 'Déontologisme', 'Deontology'], ['ne jamais choisir délibérément de sacrifier quelqu\'un', 'ma tsacrifi 7ed', 'never deliberately sacrifice']],
      [['Éthique des vertus', 'Vertus', 'Virtue ethics'], ['conduire avec prudence pour ne pas arriver au dilemme', 'ḥder', 'drive prudently']]
    ]),
    p(['**Moral Machine** (MIT, Awad et al., 2018) : près de **40 millions** de décisions dans **233 pays et territoires** ; les préférences varient selon les cultures → il n\'existe **pas de réponse universelle** à programmer.', 'Moral Machine : 40 M décisions, 233 pays, ma kaynch jawab wa7ed.', 'Moral Machine: 40M decisions, 233 countries, no universal answer.']),
    table([['Garde-fou', 'Garde-fou', 'Guardrail'], ['Idée', 'Fikra', 'Idea']], [
      [['Permissions minimales', 'Permissions minimales', 'Least privilege'], ['seulement les outils et données strictement nécessaires', 'ghir darouri', 'only what is needed']],
      [['Validation humaine', 'Validation humaine', 'Human approval'], ['obligatoire avant toute action irréversible : payer, supprimer, envoyer', 'khlless, msa7, sifeṭ', 'pay, delete, send']],
      [['Journalisation', 'Journalisation', 'Logging'], ['chaque action est enregistrée et auditable', 'kolchi msjjel', 'everything logged']],
      [['Bouton d\'arrêt', 'Bouton d\'arrêt', 'Kill switch'], ['un humain peut interrompre l\'agent à tout moment', 'insan ywa9fou', 'a human can stop it']]
    ]),
    key(['Plus l\'agent est autonome, plus l\'humain doit **garder la main sur les décisions irréversibles**.', 'Irréversible → insan.', 'Irreversible → human.']),
    quiz('iq-74', 'iq-75', 'iq-76', 'iq-77')
  ], [
    ['Juste, fiable, respectueuse ; légal ≠ éthique (4 cases) ; UE, OCDE, UNESCO, ISO 42001 (volontaires), AI Act (contraignant) ; 7 exigences.', 'IA éthique.', 'Ethical AI.'],
    ['Gouvernance : qui décide, quelles règles, qui contrôle ; 3 niveaux ; contrôle à chaque étape ; l\'IA n\'est pas une personne juridique (Uber, Air Canada, directive 2024/2853).', 'Gouvernance.', 'Governance.'],
    ['Bulle (filtrage, omission) ≠ chambre d\'écho (groupe, rejet) ; régulateur (DSA 38), concepteur, utilisateur.', 'Bulles.', 'Bubbles.'],
    ['Explicabilité (une décision : SHAP, LIME) ≠ transparence (le système : model cards, datasheets, AI Act art. 50).', 'XAI.', 'XAI.'],
    ['Industrie du doute → deepfakes, bots, textes ; dividende du menteur ; défense humaine (rappel, double validation).', 'Doute.', 'Doubt.'],
    ['In / on / out of the loop (AI Act art. 14) ; alignement ; 3 théories face au dilemme ; 4 garde-fous.', 'Autonomie.', 'Autonomy.']
  ]);

// =====================================================================================
// Devoir de contrôle — études de cas
// =====================================================================================
setCtx('ia', 'i-devoir');
export const devoirQuestions: Question[] = [
  single('iq-80', 1, ['Dans le devoir, la partie 3 (étude de cas) doit comparer le montant de l\'amende…', 'F partie 3, l-amende kan9arnouha b…', 'In part 3, compare the fine to…'],
    [['au plafond de 4 % du chiffre d\'affaires mondial', 'plafond 4 % CA mondial', 'the 4% global-turnover cap'], ['au salaire du DPO', 'salaire DPO', 'the DPO\'s salary'], ['aux amendes de la loi 09-08 uniquement', 'ghir 09-08', 'Law 09-08 only']], 0,
    ['Section 3.5 : autorité, date, montant, autres mesures (injonction, suspension), **comparaison au plafond de 4 %**, appel éventuel, situation aujourd\'hui.', '3.5 : 4 % CA.', '3.5: 4% cap.'], [NO, ['La loi 09-08 est traitée en 3.8.', '09-08 f 3.8.', 'Law 09-08 is in 3.8.']], ['devoir']),
  single('iq-81', 2, ['Amazon (CNPD Luxembourg, 2021, 746 M€) : que demande le devoir d\'expliquer ?', 'Amazon 746 M€ : chno khass tfesser ?', 'Amazon €746M: what must you explain?'],
    [['Pourquoi l\'amende a été annulée en appel en 2026 (motif de procédure, renvoi à l\'autorité)', '3lach tlghat f appel 2026', 'why it was annulled on appeal in 2026'], ['Pourquoi Amazon a été interdit en Europe', 'mna3 Amazon', 'why Amazon was banned'], ['Pourquoi l\'amende a doublé', 'tḍa3fat', 'why it doubled']], 0,
    ['Cours, chap. 3 : annulée en appel en **mars 2026** pour un **motif de procédure** ; dossier renvoyé à l\'autorité luxembourgeoise. Thème : publicité ciblée sans consentement valable ; piste éthique : profilage.', 'Appel 2026, procédure.', 'Appeal 2026, procedure.'], [NO, NO], ['devoir']),
  multi('iq-82', 2, ['Pour la section 3.4 (dimension éthique), il faut :', 'Section 3.4 khassha :', 'Section 3.4 needs:'],
    [['nommer l\'exigence d\'une IA digne de confiance en cause (équité, transparence, contrôle humain, vie privée…)', 'exigence en cause', 'the requirement at stake'], ['analyser l\'affaire avec au moins une théorie morale (conséquentialisme, déontologisme, vertus)', 'théorie morale', 'a moral theory'], ['citer les articles du RGPD violés', 'articles RGPD', 'GDPR articles'], ['donner le chiffre d\'affaires exact', 'CA', 'exact turnover']], [0, 1],
    ['3.3 = manquements **juridiques** (articles) ; 3.4 = dimension **éthique** (« au-delà de la loi »). Ne pas mélanger.', '3.3 juridique, 3.4 éthique.', '3.3 legal, 3.4 ethical.'],
    [['C\'est la section 3.3.', '3.3.', 'That is 3.3.'], ['Pas demandé en 3.4.', 'Machi 3.4.', 'Not in 3.4.']], ['devoir'])
];

export const devoirExercises: Exercise[] = [
  ex('ix-15', 3, ['Étude de cas rédigée : Clearview AI', 'Étude de cas : Clearview AI', 'Worked case: Clearview AI'],
    ['En suivant les sections 3.3 à 3.8 du devoir, analysez la sanction de **Clearview AI** par la CNIL (2022, 20 M€) : aspiration de photos de visages en ligne pour une base de reconnaissance faciale vendue notamment à des forces de l\'ordre.', 'Clearview : 3.3 → 3.8.', 'Clearview: 3.3 → 3.8.'],
    [['Données biométriques = art. 9 ; pas de base légale = art. 6.', 'Art. 6 + art. 9.', 'Arts 6 and 9.']],
    [{ t: ['3.3 Manquements au RGPD', '3.3 Manquements', '3.3 GDPR breaches'], b: ['**Art. 6** : aucune base légale (ni consentement, ni intérêt légitime : les personnes ne peuvent pas s\'attendre à ce que leurs photos publiques alimentent une base policière). **Art. 9** : visages traités pour **identifier** = biométrie, donnée sensible. **Art. 5** : finalités détournées, minimisation (des milliards de photos), transparence. **Droits** (accès, effacement) mal respectés. Critère d\'application : **ciblage** (art. 3.2), l\'entreprise étant hors UE.', 'Art. 6, 9, 5, droits, 3.2.', 'Arts 6, 9, 5, rights, 3.2.'] },
     { t: ['3.4 Dimension éthique', '3.4 Éthique', '3.4 Ethics'], b: ['Exigences en cause : **vie privée**, **contrôle humain** (identification de masse), **équité** (erreurs de reconnaissance plus fréquentes sur certains groupes). **Déontologisme** : traiter les personnes comme de simples moyens, sans leur consentement, est inacceptable quel que soit le bénéfice. **Conséquentialisme** : surveillance de masse et effet dissuasif sur les libertés > gains pour les enquêtes.', 'Vie privée ; Kant ; conséquences.', 'Privacy; Kant; consequences.'] },
     { t: ['3.5 La sanction', '3.5 Sanction', '3.5 Sanction'], b: ['CNIL, 2022 : **20 M€**, soit le **plafond fixe** de la tranche haute (« 20 M€ ou 4 % du CA, le plus élevé ») — l\'autorité a appliqué le maximum. Injonction de cesser la collecte en France et de supprimer les données. Sanctions aussi aux Pays-Bas, en Italie… À vérifier dans la décision officielle (cnil.fr) : suites, astreinte éventuelle, situation actuelle.', '20 M€ = maximum fixe.', '€20M = fixed maximum.'] },
     { t: ['3.6 – 3.7 Conséquences et recommandations', '3.6 – 3.7', '3.6 – 3.7'], b: ['Conséquences : réputation, sanctions multiples en Europe, symbole des dérives du scraping. Recommandations : **AIPD** avant tout traitement biométrique, **minimisation** (pas d\'aspiration massive), **base légale** valide, **protection dès la conception**, **information** des personnes et réponse aux droits, **contrôle humain** sur toute identification.', 'AIPD, minimisation, base légale, by design.', 'DPIA, minimisation, legal basis, by design.'] },
     { t: ['3.8 Et au Maroc ?', '3.8 F Maghrib ?', '3.8 In Morocco?'], b: ['Loi 09-08 : données biométriques soumises à **autorisation préalable** de la CNDP ; une collecte déloyale, sans information ni consentement, serait sanctionnable (amendes de 10 000 à 300 000 DH, doublées pour une personne morale). Leçon : une entreprise marocaine avec des clients européens doit respecter **les deux** textes (ciblage art. 3.2).', '09-08 + CNDP + les deux textes.', 'Law 09-08 + CNDP + both laws.'] }],
    ['Art. 6 (pas de base légale), art. 9 (biométrie), art. 5 ; vie privée et dignité (déontologisme) ; 20 M€ = plafond fixe ; AIPD, minimisation, by design ; au Maroc : CNDP + loi 09-08.', 'Art. 6/9/5, 20 M€ max, AIPD, CNDP.', 'Arts 6/9/5, €20M max, DPIA, CNDP.'],
    [['Mélanger 3.3 (droit) et 3.4 (éthique).', 'Khlt droit w éthique.', 'Mixing law and ethics.'], ['Inventer des chiffres sans vérifier la décision officielle (pénalisé).', 'Ma tkhtare3ch ar9am.', 'Inventing figures is penalised.']],
    { rubric: [rb(['art. 6 (base légale)', 'art. 6', 'art. 6'], 2, 'art. 6', 'article 6', 'base légale'), rb(['art. 9 (biométrie / sensible)', 'art. 9', 'art. 9'], 2, 'art. 9', 'article 9', 'biom'), rb(['une théorie morale', 'théorie morale', 'moral theory'], 2, 'déontolog', 'conséquential', 'vertu', 'kant'), rb(['plafond 20 M€ / 4 %', 'plafond', 'cap'], 1, '4 %', '4%', 'plafond'), rb(['AIPD / minimisation / by design', 'recommandations', 'recommendations'], 2, 'aipd', 'minimis', 'conception'), rb(['Maroc : CNDP / 09-08', 'Maroc', 'Morocco'], 1, 'cndp', '09-08')] })
];

export const devoirChapter = chap('i-devoir', 5, ['Devoir de contrôle — RGPD et éthique : études de cas', 'Devoir — RGPD w éthique : études de cas', 'Graded assignment — GDPR and ethics case studies'],
  ['Le devoir de contrôle des chapitres 3 et 4 : objectifs, consignes (groupes, livrable, soutenance, règles), structure imposée de la présentation (introduction, RGPD, éthique, étude de cas, conclusion), les 12 entreprises sanctionnées proposées, la méthode d\'analyse d\'une affaire et un exemple rédigé (Clearview AI).',
    'Devoir dyal fasl 3 w 4 : ahdaf, consignes, structure dyal présentation, 12 charikat m3a3a9bin, méthode d\'analyse w mithal mktoub (Clearview AI).',
    'The assignment for chapters 3–4: goals, rules, required slide structure, 12 sanctioned companies, analysis method and a worked example (Clearview AI).'], 35, [
    key(['Devoir en groupe (4 à 5) : **PowerPoint de 20 à 25 diapositives** nommé `DC_Groupe[n°]_[Entreprise].pptx`, **15 min** de présentation + **5 min** de questions, **tous** les membres parlent ; soutenance la semaine du **26-10-2026**. Cœur du devoir : **l\'étude d\'une entreprise sanctionnée**, en reliant manquements juridiques et enjeux éthiques, avec des recommandations d\'ingénieur.',
      'Devoir f groupe (4–5) : PPT 20–25 slides, 15 min + 5 min as2ila, ga3 kayhedro. L-asas : charika m3a39ba, droit + éthique + recommandations.',
      'Group work (4–5): 20–25 slides, 15 + 5 min, everyone speaks. Core: one sanctioned company, law + ethics + engineer\'s recommendations.']),
    trap(['Règles : ne pas recopier le cours (reformuler, ses propres exemples) ; IA générative **autorisée** si on le signale sur la dernière diapositive et qu\'on **vérifie chaque fait, montant et date** — un chiffre faux ou une source inventée est **pénalisé** ; une diapositive = une idée ; préférer schémas et tableaux.', 'Ma tnse5ch ; IA msmou7 b chart t9oulha w tvérifier kolchi ; slide = fikra.', 'No copying; AI allowed if disclosed and every fact checked; one idea per slide.']),
    h(['Structure imposée', 'Structure mfrouḍa', 'Required structure']),
    table([['Partie', 'Partie', 'Part'], ['Contenu attendu', 'Contenu', 'Expected content'], ['Où réviser', 'Fin', 'Where']], [
      [['Introduction (1–2)', 'Introduction', 'Introduction'], ['titre, membres, entreprise ; plan ; problématique : « En quoi l\'affaire [entreprise] illustre-t-elle les enjeux juridiques et éthiques de l\'usage des données et de l\'IA ? »', 'problématique', 'research question'], '—'],
      [['1.1 Le cadre', '1.1 Cadre', '1.1 Framework'], ['définition, date d\'application, objectifs, champ (établissement, ciblage), loi 09-08 et CNDP', 'RGPD cadre', 'GDPR scope'], ['chap. 3, section 1', 'fasl 3 s1', 'ch. 3 s1']],
      [['1.2 Les données', '1.2 Données', '1.2 Data'], ['donnée personnelle (directe/indirecte), sensibles (art. 9), pseudonymisation vs anonymisation', 'données', 'data'], ['chap. 3, section 2', 'fasl 3 s2', 'ch. 3 s2']],
      [['1.3 Les risques', '1.3 Risques', '1.3 Risks'], ['profilage, manipulation, discrimination, usurpation ; risques de l\'IA (collecte massive, inférence, mémorisation)', 'risques', 'risks'], ['chap. 3, section 3', 'fasl 3 s3', 'ch. 3 s3']],
      [['1.4 Les principes', '1.4 Principes', '1.4 Principles'], ['7 principes (art. 5), 6 bases légales (art. 6), by design / by default', 'principes', 'principles'], ['chap. 3, section 4', 'fasl 3 s4', 'ch. 3 s4']],
      [['1.5 Les droits', '1.5 Droits', '1.5 Rights'], ['information, accès, rectification, effacement, limitation, portabilité, opposition, art. 22', 'droits', 'rights'], ['chap. 3, section 5', 'fasl 3 s5', 'ch. 3 s5']],
      [['1.6 Responsabilités et sanctions', '1.6 Responsabilités', '1.6 Responsibilities'], ['responsable, sous-traitant, DPO, autorité ; registre, AIPD, 72 h ; 2 % et 4 %', 'acteurs, sanctions', 'actors, fines'], ['chap. 3, section 6', 'fasl 3 s6', 'ch. 3 s6']],
      [['2.1 IA éthique', '2.1 IA éthique', '2.1 Ethical AI'], ['justes, fiables, respectueuses ; légal vs éthique ; UE, OCDE, UNESCO, ISO 42001, AI Act', 'IA éthique', 'ethical AI'], ['chap. 4, section 1', 'fasl 4 s1', 'ch. 4 s1']],
      [['2.2 Gouvernance', '2.2 Gouvernance', '2.2 Governance'], ['niveaux, contrôles le long du cycle de vie, responsabilité en cas de dommage', 'gouvernance', 'governance'], ['chap. 4, section 2', 'fasl 4 s2', 'ch. 4 s2']],
      [['2.3 Bulles et chambres d\'écho', '2.3 Bulles', '2.3 Bubbles'], ['définitions, boucle de recommandation, différence, remèdes', 'bulles', 'bubbles'], ['chap. 4, section 3', 'fasl 4 s3', 'ch. 4 s3']],
      [['2.4 Explicabilité', '2.4 XAI', '2.4 XAI'], ['boîte noire, SHAP, LIME, transparence, différence', 'XAI', 'XAI'], ['chap. 4, section 4', 'fasl 4 s4', 'ch. 4 s4']],
      [['2.5 Industrie du doute', '2.5 Doute', '2.5 Doubt'], ['origine, deepfakes, bots, défense', 'doute', 'doubt'], ['chap. 4, section 5', 'fasl 4 s5', 'ch. 4 s5']],
      [['2.6 Autonomie', '2.6 Autonomie', '2.6 Autonomy'], ['agent autonome, niveaux de contrôle, contrôle et alignement, garde-fous', 'autonomie', 'autonomy'], ['chap. 4, section 6', 'fasl 4 s6', 'ch. 4 s6']],
      [['3. Étude de cas (8–10)', '3. Étude de cas', '3. Case study'], ['3.1 entreprise · 3.2 faits + frise · 3.3 manquements RGPD (articles) · 3.4 éthique (+ une théorie morale) · 3.5 sanction (vs 4 %, appel) · 3.6 conséquences · 3.7 au moins 3 recommandations · 3.8 et au Maroc (loi 09-08) ?', '3.1 → 3.8', '3.1 → 3.8'], ['ci-dessous', 'lta7t', 'below']],
      [['Conclusion (1–2)', 'Conclusion', 'Conclusion'], ['réponse à la problématique, 3 messages clés, références APA, mention de l\'IA générative', '3 messages, APA', '3 messages, APA'], '—']
    ]),
    h(['Les 12 études de cas proposées', '12 études de cas', 'The 12 proposed cases']),
    table([['N°', 'N°', 'No.'], ['Entreprise', 'Charika', 'Company'], ['Autorité · année', 'Autorité', 'Authority'], ['Amende', 'Amende', 'Fine'], ['Thème RGPD', 'Thème RGPD', 'GDPR theme'], ['Piste éthique', 'Éthique', 'Ethics angle']], [
      ['1', 'Meta (Facebook)', 'DPC (Irlande) · 2023', '1,2 Md€', ['transferts de données vers les États-Unis', 'transferts USA', 'transfers to the US'], ['surveillance de masse, souveraineté des données', 'surveillance', 'mass surveillance']],
      ['2', 'TikTok', 'DPC (Irlande) · 2025', '530 M€', ['transferts vers la Chine, transparence', 'transferts Chine', 'transfers to China'], ['protection des mineurs (amende de 345 M€ en 2023)', 'mineurs', 'minors']],
      ['3', 'Amazon', 'CNPD (Luxembourg) · 2021', '746 M€', ['publicité ciblée sans consentement valable', 'pub sans consentement', 'ads without consent'], ['profilage ; amende annulée en appel en 2026 : pourquoi ?', 'profilage, appel', 'profiling, appeal']],
      ['4', 'Instagram (Meta)', 'DPC (Irlande) · 2022', '405 M€', ['données des mineurs rendues publiques', 'mineurs publics', 'minors\' data public'], ['vulnérabilité des enfants, paramètres par défaut', 'by default', 'defaults']],
      ['5', 'LinkedIn', 'DPC (Irlande) · 2024', '310 M€', ['analyse comportementale et publicité ciblée', 'analyse comportementale', 'behavioural analysis'], ['profilage professionnel, bulles', 'profilage, bulles', 'profiling, bubbles']],
      ['6', 'Uber', 'AP (Pays-Bas) · 2024', '290 M€', ['transferts de données de chauffeurs', 'transferts chauffeurs', 'driver data transfers'], ['travailleurs des plateformes', 'travailleurs', 'platform workers']],
      ['7', 'Google', 'CNIL (France) · 2019', '50 M€', ['transparence et consentement publicitaire', 'transparence, consentement', 'transparency, consent'], ['consentement éclairé', 'éclairé', 'informed consent']],
      ['8', 'H&M', ['Autorité de Hambourg · 2020', 'Hambourg 2020', 'Hamburg 2020'], '35,3 M€', ['surveillance détaillée de salariés', 'surveillance salariés', 'employee surveillance'], ['dignité au travail, déontologie', 'dignité', 'dignity']],
      ['9', 'Clearview AI', 'CNIL (France) · 2022', '20 M€', ['reconnaissance faciale, aspiration de photos', 'reconnaissance faciale', 'facial recognition'], ['biométrie, surveillance (sanctions aussi aux Pays-Bas, en Italie…)', 'biométrie', 'biometrics']],
      ['10', 'OpenAI (ChatGPT)', 'Garante (Italie) · 2024', '15 M€', ['base légale de l\'entraînement, information, âge', 'base légale, âge', 'legal basis, age'], ['IA générative, hallucinations, mineurs', 'hallucinations', 'hallucinations']],
      ['11', 'Replika (Luka Inc.)', 'Garante (Italie) · 2025', '5 M€', ['absence de base légale, pas de vérification d\'âge', 'bla base légale', 'no legal basis'], ['chatbot « compagnon », personnes vulnérables', 'vulnérables', 'vulnerable users']],
      ['12', 'Deliveroo', 'Garante (Italie) · 2021', '2,5 M€', ['gestion des livreurs par algorithme', 'algorithme livreurs', 'algorithmic management'], ['explicabilité, contrôle humain, discrimination', 'XAI, contrôle humain', 'XAI, oversight']]
    ]),
    tip(['Sources : décisions et communiqués des autorités (cnil.fr, dataprotection.ie, garanteprivacy.it, edpb.europa.eu), CMS GDPR Enforcement Tracker (enforcementtracker.com), textes (RGPD 2016/679, AI Act 2024/1689, loi 09-08, cndp.ma). Toujours vérifier une information de presse dans la **décision officielle**.', 'Sources : sites des autorités, enforcementtracker, textes. Vérifier f décision officielle.', 'Use authorities\' decisions; verify press claims.']),
    steps(['Méthode : analyser une affaire en 8 étapes', 'Méthode f 8 marahil', 'Method: 8 steps'], [
      { t: ['3.1 L\'entreprise', '3.1 Charika', '3.1 Company'], b: ['activité, taille, modèle économique ; **pourquoi les données sont au cœur** de son activité (publicité, recommandation, biométrie…)', 'nachat w 3lach data mohimma', 'why data matters']},
      { t: ['3.2 Les faits', '3.2 Faits', '3.2 Facts'], b: ['quoi, quand, découvert comment (plainte, enquête, fuite, presse) ; **frise chronologique**', 'frise', 'timeline'] },
      { t: ['3.3 Manquements RGPD', '3.3 Manquements', '3.3 Breaches'], b: ['principes (art. 5), base légale (art. 6), sensibles (art. 9), droits (art. 12 à 22), transferts, sécurité (art. 32) : **citer les articles**', 'articles', 'cite articles'] },
      { t: ['3.4 Dimension éthique', '3.4 Éthique', '3.4 Ethics'], b: ['exigence en cause (équité, transparence, contrôle humain, vie privée…) + **au moins une théorie morale**', 'exigence + théorie', 'requirement + theory'] },
      { t: ['3.5 La sanction', '3.5 Sanction', '3.5 Sanction'], b: ['autorité, date, montant, autres mesures ; **comparer au plafond de 4 %** ; appel ? situation actuelle ?', 'amende vs 4 %', 'fine vs 4%'] },
      { t: ['3.6 Conséquences', '3.6 Conséquences', '3.6 Consequences'], b: ['réputation, clients, mesures correctives, évolution de la réglementation', 'réputation', 'reputation'] },
      { t: ['3.7 Recommandations', '3.7 Recommandations', '3.7 Recommendations'], b: ['**au moins trois** mesures concrètes : protection dès la conception, AIPD, minimisation, contrôle humain, information des utilisateurs…', '3 mesures', '3 measures'] },
      { t: ['3.8 Et au Maroc ?', '3.8 Maghrib', '3.8 Morocco'], b: ['sanctionnable par la loi 09-08 ? leçons pour une entreprise marocaine qui a des clients européens (ciblage, sous-traitance)', '09-08 + clients UE', 'Law 09-08 + EU clients'] }
    ]),
    exam(['Formule pour 3.5 : « Amende de X M€, soit environ Y % du CA mondial (CA à vérifier dans le rapport annuel), contre un plafond de 4 %. » Si le CA est petit, le plafond est **20 M€** (montant le plus élevé des deux).', 'X M€ = Y % CA, vs 4 %.', 'X M€ = Y% of turnover vs 4%.']),
    quiz('iq-80', 'iq-81', 'iq-82')
  ], [
    ['Groupe de 4–5, 20–25 diapositives, 15 + 5 min, tous parlent ; IA générative déclarée et faits vérifiés.', 'Consignes.', 'Rules.'],
    ['Partie 1 = chap. 3 (1.1 à 1.6) ; partie 2 = chap. 4 (2.1 à 2.6) ; partie 3 = étude de cas (3.1 à 3.8).', 'Structure.', 'Structure.'],
    ['3.3 droit (articles) ≠ 3.4 éthique (exigence + théorie morale) ; 3.5 comparer au plafond de 4 %.', 'Méthode.', 'Method.']
  ]);
