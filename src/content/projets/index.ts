/** Projects shown in the private "Projets" menu. `for` lists the features (see acces.ts) that show the page. */
export type Projet = { id: string; title: string; icon: string; for: string[] };

const FAYSSAL = 'projects';
const ILYASS = 'projects:ilyass';
const AYMANE = 'projects:aymane';

export const PROJETS: Projet[] = [
  { id: 'restaurant', title: '.NET — Gestion du restaurant', icon: 'food', for: [FAYSSAL] },
  { id: 'dentagest', title: 'Java — DentaGest, cabinet dentaire', icon: 'file', for: [FAYSSAL] },
  { id: 'ithelp', title: 'NoSQL — IT Help Community', icon: 'layers', for: [FAYSSAL] },
  { id: 'restaurant-ilyass', title: '.NET — Restaurant, réservations et tables', icon: 'food', for: [ILYASS] },
  { id: 'ithelp-ilyass', title: 'NoSQL — IT Help, problèmes et recherche', icon: 'layers', for: [ILYASS] },
  { id: 'dentagest-ilyass', title: 'Java — DentaGest, utilisateurs et accueil', icon: 'file', for: [ILYASS] },
  { id: 'restaurant-aymane', title: '.NET — Restaurant, ma partie', icon: 'food', for: [AYMANE] },
  { id: 'ithelp-aymane', title: 'NoSQL — IT Help, réponses et administration', icon: 'layers', for: [AYMANE] },
  { id: 'hyperv', title: 'Virtualisation — Hyper-V et KVM', icon: 'layers', for: [FAYSSAL, ILYASS, AYMANE] }
];

/** Menu of a signed-in account. */
export const projectsFor = (features: string[]) => PROJETS.filter((p) => p.for.some((f) => features.includes(f)));
/** The principal admin can also open the team mates' pages from their address, to check them. */
export const canOpenProject = (features: string[], id: string) =>
  features.includes(FAYSSAL) ? PROJETS.some((p) => p.id === id) : projectsFor(features).some((p) => p.id === id);
