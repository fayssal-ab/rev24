import type { ReactNode } from 'react';
import { useL } from '../../hooks/useT';
import { AnimCard } from '../Stepper';
import { LVM_T } from '../../i18n/animStorageMl';

const box = 'rounded-lg border border-line px-2 py-2 text-center';
/** The architecture of the lab: two disks, one pool, two volumes. */
export default function LvmLayers() {
  const tl = useL();
  const rows: [string, ReactNode][] = [
    [tl(LVM_T.fs), <div key="m" className="grid grid-cols-[1fr_1fr_1.6fr] gap-2"><div className={`${box} bg-ok/10`}>/mnt/tp1<br />ext4</div><div className={`${box} bg-ok/10`}>/mnt/tp2<br />XFS</div><div /></div>],
    ['LV', <div key="l" className="grid grid-cols-[1fr_1fr_1.6fr] gap-2"><div className={`${box} bg-accent/15 font-bold`}>tp_lv1<br />500M</div><div className={`${box} bg-accent/15 font-bold`}>tp_lv2<br />25%VG</div><div className={`${box} border-dashed text-muted`}>{tl(LVM_T.free)}</div></div>],
    ['VG', <div key="v" className={`${box} bg-warn/15 font-bold`}>datavg</div>],
    ['PV', <div key="p" className="grid grid-cols-2 gap-2"><div className={`${box} bg-surface2`}>/dev/sda1</div><div className={`${box} bg-surface2`}>/dev/sdb1</div></div>],
    [tl(LVM_T.disk), <div key="d" className="grid grid-cols-2 gap-2"><div className={box}>/dev/sda<br />1 Go</div><div className={box}>/dev/sdb<br />1 Go</div></div>]
  ];
  return (
    <AnimCard title={tl(LVM_T.title)}>
      <div className="space-y-2 text-xs sm:text-sm">
        {rows.map(([name, el]) => (
          <div key={name} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-2">
            <span className="font-semibold">{name}</span>
            <div className="font-mono">{el}</div>
          </div>
        ))}
      </div>
    </AnimCard>
  );
}
