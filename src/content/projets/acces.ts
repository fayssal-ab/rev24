/** Who sees which project pages. Used by the API (feature flag) and by the client (menu + routes). */
const TEAM = [
  { feature: 'projects:ilyass', words: ['ilyass', 'harrak'] },
  { feature: 'projects:aymane', words: ['aymane', 'rabi'] }
];

const wordsOf = (name: string) =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .split(/[^a-z]+/);

/** The principal admin gets "projects"; a team mate must be admin and is recognised by the display name. */
export function projectFeatures(u: { principal: boolean; admin: boolean; name: string }): string[] {
  if (u.principal) return ['projects'];
  if (!u.admin) return [];
  const words = wordsOf(u.name);
  return TEAM.filter((t) => t.words.every((w) => words.includes(w))).map((t) => t.feature);
}
