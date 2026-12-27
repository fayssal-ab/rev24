import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { projectFeatures } from './acces';
import { PROJETS, canOpenProject, projectsFor } from './index';

const f = (name: string, admin = true, principal = false) => projectFeatures({ name, admin, principal });
const ids = (features: string[]) => projectsFor(features).map((p) => p.id);

describe('project pages access', () => {
  it('shows each admin only their own part', () => {
    expect(ids(f('Fayssal', true, true))).toEqual(['restaurant', 'dentagest', 'oracle-tp', 'hyperv']);
    expect(ids(f('EL HARRAK Ilyass'))).toEqual(['restaurant-ilyass', 'ithelp-ilyass', 'dentagest-ilyass', 'hyperv']);
    expect(ids(f('aymane rabi'))).toEqual(['restaurant-aymane', 'ithelp-aymane', 'hyperv']);
  });
  it('gives nothing to members, unknown admins or partial names', () => {
    expect(f('EL HARRAK Ilyass', false)).toEqual([]);
    expect(f('Someone Else')).toEqual([]);
    expect(f('Ilyass')).toEqual([]);
  });
  it('blocks the pages of the others by address', () => {
    const ilyass = f('EL HARRAK Ilyass');
    for (const id of ['restaurant', 'dentagest', 'oracle-tp', 'ithelp-aymane', 'ithelp', 'ml-tp']) expect(canOpenProject(ilyass, id)).toBe(false);
    expect(canOpenProject(f('aymane rabi'), 'dentagest-ilyass')).toBe(false);
    expect(canOpenProject(['projects'], 'ithelp-aymane')).toBe(true);
    expect(canOpenProject([], 'hyperv')).toBe(false);
  });
  it('has a page for every project', () => {
    for (const p of PROJETS) expect(existsSync(new URL(`./${p.id}.html`, import.meta.url)), p.id).toBe(true);
  });
});
