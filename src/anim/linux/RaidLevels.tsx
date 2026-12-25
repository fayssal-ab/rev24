import { useState } from 'react';
import { useL } from '../../hooks/useT';
import { AnimCard } from '../Stepper';
import { RAID_T } from '../../i18n/animStorageMl';

/** blocks per disk, as laid out by each level; P = parity */
const LEVELS = [
  { name: 'RAID 0', disks: [['A1', 'A3', 'A5'], ['A2', 'A4', 'A6']], ok: 0, cap: '2 × 1 Go = 2 Go' },
  { name: 'RAID 1', disks: [['A1', 'A2', 'A3'], ['A1', 'A2', 'A3']], ok: 1, cap: '1 × 2 Go = 2 Go' },
  { name: 'RAID 5', disks: [['A1', 'B1', 'C1'], ['A2', 'B2', 'Pc'], ['A3', 'Pb', 'C2'], ['Pa', 'B3', 'C3']], ok: 1, cap: '(4 − 1) × 1 Go = 3 Go' }
];

export default function RaidLevels() {
  const tl = useL();
  const [lv, setLv] = useState(0);
  const [bad, setBad] = useState<number[]>([]);
  const r = LEVELS[lv];
  const state = !bad.length ? 'ok' : bad.length <= r.ok ? 'deg' : 'ko';
  return (
    <AnimCard title={tl(RAID_T.title)}>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {LEVELS.map((x, i) => (
          <button key={x.name} aria-pressed={i === lv} onClick={() => { setLv(i); setBad([]); }} className={`rounded-full px-3 py-1 text-xs font-semibold transition ${i === lv ? 'bg-accent text-white' : 'bg-surface2 hover:bg-accent/10'}`}>{x.name}</button>
        ))}
      </div>
      <p className="mb-3 text-sm text-muted">{tl(RAID_T.hint)}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {r.disks.map((d, i) => {
          const ko = bad.includes(i);
          return (
            <button key={i} aria-pressed={ko} aria-label={`disque ${i + 1}`} onClick={() => setBad(ko ? bad.filter((b) => b !== i) : [...bad, i])} className={`w-16 space-y-1.5 rounded-xl border-2 p-2 font-mono text-sm transition ${ko ? 'border-bad bg-bad/10 opacity-60' : 'border-line bg-surface2 hover:border-accent'}`}>
              {d.map((b) => <div key={b} className={`rounded py-1 ${ko ? 'line-through' : ''} ${b[0] === 'P' ? 'bg-warn/25 font-bold' : 'bg-accent/15'}`}>{b}</div>)}
            </button>
          );
        })}
      </div>
      <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2" aria-live="polite">
        <div className={`rounded-lg px-3 py-2 font-semibold ${state === 'ok' ? 'bg-ok/10 text-ok' : state === 'deg' ? 'bg-warn/15' : 'bg-bad/10 text-bad'}`}>{tl(RAID_T[state])}</div>
        <div className="rounded-lg bg-surface2 px-3 py-2">{tl(RAID_T.cap)} : <b>{r.cap}</b></div>
      </div>
      {lv === 2 && <p className="mt-2 text-xs text-muted">Pa, Pb, Pc = {tl(RAID_T.parity)}</p>}
    </AnimCard>
  );
}
