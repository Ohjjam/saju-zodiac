import type { SajuResult } from '../core';
import { ELEMENT_COLOR } from '../core';
import { cx } from '../lib/cx';
import { Card, SectionTitle } from './ui';

function MiniGanji({ stem, branch, stemEl, branchEl, light }: {
  stem: string; branch: string; stemEl: string; branchEl: string; light?: boolean;
}) {
  return (
    <div className="my-1 flex flex-col items-center font-round text-lg leading-tight">
      <span style={{ color: light ? '#fff' : ELEMENT_COLOR[stemEl as keyof typeof ELEMENT_COLOR] }}>{stem}</span>
      <span style={{ color: light ? '#fff' : ELEMENT_COLOR[branchEl as keyof typeof ELEMENT_COLOR] }}>{branch}</span>
    </div>
  );
}

export function LuckTimeline({ saju }: { saju: SajuResult }) {
  const { pillars, annual, forward, startAge } = saju.luck;
  return (
    <Card className="p-5 sm:p-6">
      <SectionTitle emoji="🌙" sub={`${forward ? '순행' : '역행'} · 대운수 ${startAge}`}>대운 · 세운</SectionTitle>

      <div className="overflow-x-auto pb-1">
        <div className="flex min-w-max gap-2">
          {pillars.map((lp) => (
            <div
              key={lp.index}
              className={cx(
                'flex w-[58px] shrink-0 flex-col items-center rounded-2xl px-1 py-2 transition',
                lp.isCurrent ? 'bg-night text-white shadow-soft' : 'bg-night-mist/70 text-night',
              )}
            >
              <span className="text-[10px] opacity-80">{lp.startAge}세</span>
              <MiniGanji
                stem={lp.stem} branch={lp.branch}
                stemEl={lp.stemElement} branchEl={lp.branchElement}
                light={lp.isCurrent}
              />
              <span className="text-[9px] opacity-70">{lp.startYear}~</span>
              {lp.isCurrent && <span className="mt-0.5 text-[9px] text-star">지금</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 text-xs text-ink-soft">세운 (한 해 운)</div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {annual.map((a) => (
            <div
              key={a.year}
              className={cx(
                'flex shrink-0 flex-col items-center rounded-xl px-3 py-1.5 text-center',
                a.year === new Date().getFullYear() ? 'bg-star-glow ring-1 ring-star' : 'bg-night-mist/60',
              )}
            >
              <span className="text-[11px] text-ink-soft">{a.year}</span>
              <span className="font-round text-sm text-night">{a.ganji}</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
