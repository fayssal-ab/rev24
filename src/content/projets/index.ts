/** Projects shown in the private "Projets" menu. Add a line here for each new project (Java, ...). */
export type Projet = { id: string; title: string; icon: string };

export const PROJETS: Projet[] = [
  { id: 'restaurant', title: 'Gestion du restaurant', icon: 'food' },
  { id: 'dentagest', title: 'DentaGest — Cabinet dentaire', icon: 'file' },
  { id: 'ithelp', title: 'IT Help Community — NoSQL', icon: 'layers' },
  { id: 'oracle-tp', title: 'Oracle — TP2 et TP3 expliqués', icon: 'layers' },
  { id: 'ml-tp', title: 'Machine Learning — les 3 TP expliqués', icon: 'layers' },
  { id: 'hyperv', title: 'Virtualisation — Hyper-V et KVM', icon: 'layers' },
];
