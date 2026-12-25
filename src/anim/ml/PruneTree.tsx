import { useState } from 'react';
import { useL } from '../../hooks/useT';
import { AnimCard } from '../Stepper';
import { PRUNE_T } from '../../i18n/animStorageMl';

const N: Record<string, [number, number, string?]> = { N1: [170, 28], N2: [85, 98], N3: [255, 98], F1: [45, 168, '2'], F2: [125, 168, '1'], F3: [205, 168, '1'], N4: [300, 168], F4: [262, 238, '3'], F5: [338, 238, '1'] };
const E: [string, string][] = [['N1', 'N2'], ['N1', 'N3'], ['N2', 'F1'], ['N2', 'F2'], ['N3', 'F3'], ['N3', 'N4'], ['N4', 'F4'], ['N4', 'F5']];
const ORDER = ['N4', 'N2', 'N3', 'N1'];

/** Exercise 4 of the TD: validation errors shown in each leaf, pruning bottom-up. */
export default function PruneTree() {
  const tl = useL();
  const [s, setS] = useState(0);
  const gone = new Set([...(s >= 1 ? ['F4', 'F5'] : []), ...(s >= 2 ? ['F1', 'F2'] : [])]);
  const leafNow = (n: string) => n[0] === 'F' || (n === 'N4' && s >= 1) || (n === 'N2' && s >= 2);
  return (
    <AnimCard title={tl(PRUNE_T.title)}>
      <svg viewBox="0 0 380 265" className="mx-auto w-full max-w-md" role="img" aria-label="arbre">
        {E.filter(([, b]) => !gone.has(b)).map(([a, b]) => <line key={a + b} x1={N[a][0]} y1={N[a][1]} x2={N[b][0]} y2={N[b][1]} stroke="rgb(var(--fg) / 0.5)" />)}
        {Object.entries(N).filter(([n]) => !gone.has(n)).map(([n, [x, y, e]]) => (
          <g key={n}>
            <rect x={x - 27} y={y - 17} width={54} height={34} rx={8} fill="rgb(var(--surface))" />
            <rect x={x - 27} y={y - 17} width={54} height={34} rx={8} fill={leafNow(n) ? 'rgb(var(--ok) / 0.18)' : 'rgb(var(--surface2))'} stroke={s > 0 && ORDER[s - 1] === n ? 'rgb(var(--warn))' : 'rgb(var(--line))'} strokeWidth={s > 0 && ORDER[s - 1] === n ? 3 : 1} />
            <text x={x} y={y + 5} textAnchor="middle" fontSize="13" fontWeight={700} fill="rgb(var(--fg))">{n}{leafNow(n) ? ` : ${e ?? 3}` : ''}</text>
          </g>
        ))}
      </svg>
      <p className="my-3 min-h-10 text-sm" aria-live="polite">{tl(s === 0 ? PRUNE_T.start : PRUNE_T.steps[s - 1])}</p>
      <button className="btn-primary btn-sm" onClick={() => setS(s === 4 ? 0 : s + 1)}>{tl(s === 4 ? PRUNE_T.reset : PRUNE_T.next)}</button>
    </AnimCard>
  );
}
