import { useState } from 'react';
import { useL } from '../../hooks/useT';
import { AnimCard } from '../Stepper';
import { SVM_T } from '../../i18n/animStorageMl';

const PTS: [string, number, number, 1 | -1][] = [['P1', 3, 2, 1], ['P2', 2, 3, 1], ['P3', 4, 3, 1], ['P4', 4, 4, 1], ['P5', 2, 1, -1], ['P6', 1, 2, -1], ['P7', 0, 1, -1], ['P8', 1, 0, -1]];
const X = (v: number) => 40 + v * 58;
const Y = (v: number) => 300 - v * 58;
const sign = (v: number) => (v > 0 ? `+${v}` : `${v}`.replace('-', '−'));

/** Exercise 5 of the TD: boundary x1 + x2 = 4 and the two margin lines. */
export default function SvmMargin() {
  const tl = useL();
  const [sel, setSel] = useState(0);
  const [n, a, b, y] = PTS[sel];
  const f = a + b - 4;
  const line = (c: number) => ({ x1: X(c - 4.7), y1: Y(4.7), x2: X(4.7), y2: Y(c - 4.7) });
  return (
    <AnimCard title={tl(SVM_T.title)}>
      <p className="mb-3 text-sm text-muted">{tl(SVM_T.p)}</p>
      <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <svg viewBox="0 0 340 330" className="mx-auto w-full max-w-md" role="img" aria-label="SVM">
          <clipPath id="svm-clip"><rect x={40} y={20} width={285} height={280} /></clipPath>
          <g clipPath="url(#svm-clip)">
            <polygon points={`${X(0.3)},${Y(4.7)} ${X(4.7)},${Y(0.3)} ${X(4.7)},${Y(-1.7)} ${X(-1.7)},${Y(4.7)}`} fill="rgb(var(--accent) / 0.12)" />
            <line {...line(5)} stroke="rgb(var(--ok))" strokeDasharray="5 4" />
            <line {...line(4)} stroke="rgb(var(--accent))" strokeWidth={2.5} />
            <line {...line(3)} stroke="rgb(var(--bad))" strokeDasharray="5 4" />
          </g>
          <line x1={40} x2={325} y1={300} y2={300} stroke="rgb(var(--line))" />
          <line x1={40} x2={40} y1={20} y2={300} stroke="rgb(var(--line))" />
          {PTS.map(([name, px, py, c], i) => (
            <g key={name} role="button" tabIndex={0} aria-label={name} className="cursor-pointer" onClick={() => setSel(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(i); } }}>
              <circle cx={X(px)} cy={Y(py)} r={18} fill="transparent" />
              {c * (px + py - 4) === 1 && <circle cx={X(px)} cy={Y(py)} r={12} fill="none" stroke="rgb(var(--warn))" strokeWidth={2} />}
              {c === 1 ? <circle cx={X(px)} cy={Y(py)} r={7} fill="rgb(var(--ok))" /> : <rect x={X(px) - 6} y={Y(py) - 6} width={12} height={12} fill="rgb(var(--bad))" />}
              <text x={X(px) + 13} y={Y(py) - 9} fontSize="12" fontWeight={i === sel ? 800 : 500} fill="rgb(var(--fg))">{name}</text>
            </g>
          ))}
        </svg>
        <div className="space-y-2 font-mono text-sm">
          <div className="rounded-lg bg-surface2 px-3 py-2">{n}({a} ; {b}) · y = {sign(y)}</div>
          <div className="rounded-lg bg-surface2 px-3 py-2">f = {a} + {b} − 4 = {sign(f)}</div>
          <div className="rounded-lg bg-accent/10 px-3 py-2 font-bold">y·f = {y * f}</div>
          <div className="px-1 font-sans">{tl(y * f === 1 ? SVM_T.sv : SVM_T.far)}</div>
        </div>
      </div>
    </AnimCard>
  );
}
