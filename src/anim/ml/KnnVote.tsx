import { useState } from 'react';
import { motion } from 'framer-motion';
import { useL } from '../../hooks/useT';
import { AnimCard } from '../Stepper';
import { KNN_T } from '../../i18n/animStorageMl';

const FRUITS: [string, number, number, boolean][] = [['A', 2, 4, true], ['B', 3, 7, false], ['C', 5, 3, true], ['D', 6, 7, false], ['E', 4, 5, false], ['F', 7, 4, false], ['G', 1, 6, false], ['H', 8, 1, true]];
const Z = [4, 4];
const RANKED = FRUITS.map((f) => ({ f, d: Math.hypot(f[1] - Z[0], f[2] - Z[1]) })).sort((a, b) => a.d - b.d);
const X = (v: number) => 30 + v * 36;
const Y = (v: number) => 295 - v * 36;

/** Exercise 1 of the TD: the circle grows with K, the neighbours inside vote. */
export default function KnnVote() {
  const tl = useL();
  const [k, setK] = useState(3);
  const near = RANKED.slice(0, k);
  const ripe = near.filter((n) => n.f[3]).length;
  const inside = new Set(near.map((n) => n.f[0]));
  return (
    <AnimCard title={tl(KNN_T.title)}>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {[1, 3, 5, 7].map((v) => (
          <button key={v} aria-pressed={v === k} onClick={() => setK(v)} className={`rounded-full px-3 py-1 text-xs font-semibold transition ${v === k ? 'bg-accent text-white' : 'bg-surface2 hover:bg-accent/10'}`}>K = {v}</button>
        ))}
      </div>
      <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <svg viewBox="0 0 350 320" className="mx-auto w-full max-w-md" role="img" aria-label={`KNN K = ${k}`}>
          <line x1={30} x2={335} y1={295} y2={295} stroke="rgb(var(--line))" />
          <line x1={30} x2={30} y1={15} y2={295} stroke="rgb(var(--line))" />
          <text x={330} y={312} fontSize="11" fill="rgb(var(--fg))">x₁</text>
          <text x={10} y={22} fontSize="11" fill="rgb(var(--fg))">x₂</text>
          <motion.circle cx={X(4)} cy={Y(4)} initial={false} animate={{ r: near[k - 1].d * 36 + 9 }} fill="rgb(var(--accent) / 0.10)" stroke="rgb(var(--accent))" strokeDasharray="5 4" />
          {near.map((n) => <line key={n.f[0]} x1={X(4)} y1={Y(4)} x2={X(n.f[1])} y2={Y(n.f[2])} stroke="rgb(var(--accent) / 0.6)" />)}
          {FRUITS.map(([n, a, b, m]) => (
            <g key={n} opacity={inside.has(n) ? 1 : 0.45}>
              {m ? <circle cx={X(a)} cy={Y(b)} r={7} fill="rgb(var(--ok))" /> : <rect x={X(a) - 6} y={Y(b) - 6} width={12} height={12} fill="rgb(var(--bad))" />}
              <text x={X(a) + 10} y={Y(b) - 7} fontSize="12" fontWeight={700} fill="rgb(var(--fg))">{n}</text>
            </g>
          ))}
          <path d={`M${X(4)} ${Y(4) - 9}l9 9-9 9-9-9z`} fill="rgb(var(--warn))" stroke="white" />
          <text x={X(4) - 22} y={Y(4) + 5} fontSize="12" fontWeight={700} fill="rgb(var(--fg))">Z</text>
        </svg>
        <div className="space-y-2 text-sm">
          <div className="rounded-lg bg-surface2 px-3 py-2 font-mono">{near.map((n) => n.f[0]).join(', ')}</div>
          <div className="rounded-lg bg-ok/10 px-3 py-2 text-ok">● {tl(KNN_T.ripe)} : <b>{ripe}</b></div>
          <div className="rounded-lg bg-bad/10 px-3 py-2 text-bad">■ {tl(KNN_T.unripe)} : <b>{k - ripe}</b></div>
          <div className="rounded-lg bg-accent/10 px-3 py-2">{tl(KNN_T.result)} : <b>{tl(ripe > k - ripe ? KNN_T.ripe : KNN_T.unripe)}</b></div>
        </div>
      </div>
    </AnimCard>
  );
}
