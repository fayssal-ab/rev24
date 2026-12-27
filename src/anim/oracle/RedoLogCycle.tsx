import { useState } from 'react';
import { useL } from '../../hooks/useT';
import { AnimCard } from '../Stepper';
import { REDO_T } from '../../i18n/animStorageMl';

const GROUPS = [0, 1, 2];

/** Three groups of two members: sequence s is written in group (s − 1) mod 3. */
export default function RedoLogCycle() {
  const tl = useL();
  const [seq, setSeq] = useState(1);
  /** last sequence whose changes are already in the data files (checkpoint) */
  const [done, setDone] = useState(0);
  const cur = (seq - 1) % 3;
  const last = (g: number) => seq - ((((seq - 1 - g) % 3) + 3) % 3);
  // a group cannot be reused while ACTIVE: Oracle checkpoints it first
  const next = () => { setDone(Math.max(done, seq - 2)); setSeq(seq + 1); };
  const btn = 'rounded-full px-3 py-1 text-xs font-semibold transition';
  return (
    <AnimCard title={tl(REDO_T.title)}>
      <p className="mb-3 text-sm text-muted">{tl(REDO_T.hint)}</p>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {GROUPS.map((g) => {
          const s = last(g);
          const st = s < 1 ? 'UNUSED' : g === cur ? 'CURRENT' : s > done ? 'ACTIVE' : 'INACTIVE';
          return (
            <div key={g} className={`rounded-xl border-2 p-2 text-center transition ${st === 'CURRENT' ? 'border-accent bg-accent/10' : st === 'ACTIVE' ? 'border-warn bg-warn/10' : 'border-line bg-surface2'}`}>
              <div className="text-xs font-semibold">{tl(REDO_T.group)} {g + 1}</div>
              {['a', 'b'].map((m, i) => (
                <div key={m} className="mt-1.5 rounded bg-surface px-1 py-1.5 font-mono text-[11px] sm:text-xs">
                  redo{g + 1}{m}.log
                  <div className="font-sans text-[10px] text-muted">{tl(REDO_T.disk)} {i + 1}</div>
                </div>
              ))}
              <div className="mt-2 text-xs">{tl(REDO_T.seq)} <b>{s < 1 ? '–' : s}</b></div>
              <div className="font-mono text-[11px] font-bold sm:text-xs">{st}</div>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-sm" aria-live="polite">{tl(seq > 3 ? REDO_T.over : REDO_T.first)}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={next} className={`${btn} bg-accent text-white`}>{tl(REDO_T.sw)}</button>
        <button onClick={() => setDone(seq - 1)} className={`${btn} bg-surface2 hover:bg-accent/10`}>{tl(REDO_T.ck)}</button>
        <button onClick={() => { setSeq(1); setDone(0); }} className={`${btn} bg-surface2 hover:bg-accent/10`}>{tl(REDO_T.reset)}</button>
      </div>
    </AnimCard>
  );
}
