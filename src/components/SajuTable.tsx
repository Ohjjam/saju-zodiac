import type { SajuResult, Pillar } from '../core';
import { ELEMENT_COLOR, STEM_HANJA, BRANCH_HANJA, BRANCH_ANIMAL } from '../core';
import { cx } from '../lib/cx';
import { Card, SectionTitle } from './ui';

function GanjiCell({
  char, hanja, element, animal,
}: { char: string; hanja: string; element: string; animal?: string }) {
  const color = ELEMENT_COLOR[element as keyof typeof ELEMENT_COLOR];
  return (
    <div className="flex flex-col items-center">
      <div
        className="relative flex h-12 w-12 items-center justify-center rounded-2xl font-round text-2xl text-white shadow-soft sm:h-14 sm:w-14 sm:text-3xl"
        style={{ background: color }}
      >
        {char}
        <span className="absolute bottom-0.5 right-1 text-[9px] opacity-80">{hanja}</span>
      </div>
      <span className="mt-1 text-[10px] text-ink-soft">
        {element}
        {animal ? ` · ${animal}` : ''}
      </span>
    </div>
  );
}

function PillarColumn({ p }: { p: Pillar }) {
  const isDay = p.key === 'day';
  return (
    <div
      className={cx(
        'flex flex-col items-center gap-1.5 rounded-2xl px-1 py-3',
        isDay && 'bg-star-glow/70 ring-2 ring-star/70',
      )}
    >
      <div className="text-xs font-semibold text-night">
        {p.label}
        {isDay && <span className="ml-1 text-[10px] text-star">나</span>}
      </div>
      <div className="h-4 text-[11px] text-ink-soft">{p.stemTenGod ?? '일간'}</div>
      <GanjiCell char={p.stem} hanja={STEM_HANJA[p.stem]} element={p.stemElement} />
      <GanjiCell char={p.branch} hanja={BRANCH_HANJA[p.branch]} element={p.branchElement} animal={BRANCH_ANIMAL[p.branch]} />
      <div className="min-h-[16px] text-center text-[11px] text-ink-soft">
        {p.branchTenGods.length ? p.branchTenGods.join('·') : '—'}
      </div>
      <div className="flex flex-col items-center gap-0.5 text-[10px] text-ink-soft">
        <span>장간 {p.hiddenStems.map((h) => h.stem).join('')}</span>
        <span>{p.twelveStage} · {p.naYin}</span>
        {p.isVoid && <span className="font-medium text-blossom">공망</span>}
      </div>
    </div>
  );
}

function EmptyPillar() {
  return (
    <div className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-dashed border-night-mist px-1 py-3 text-center">
      <div className="text-xs font-semibold text-night">시주</div>
      <div className="text-2xl">🕐</div>
      <div className="text-[11px] text-ink-soft">시간 모름</div>
    </div>
  );
}

export function SajuTable({ saju }: { saju: SajuResult }) {
  const cols: Array<Pillar | null> = [
    saju.pillars.hour, saju.pillars.day, saju.pillars.month, saju.pillars.year,
  ];
  return (
    <Card className="p-5 sm:p-6">
      <SectionTitle emoji="🎴" sub="四柱八字">사주 원국</SectionTitle>
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
        {cols.map((p, i) => (p ? <PillarColumn key={p.key} p={p} /> : <EmptyPillar key={`e-${i}`} />))}
      </div>
      <p className="mt-4 text-center text-xs text-ink-soft">
        일간(나) = <b className="text-night">{saju.dayMaster}</b> · {saju.dayMasterElement}({saju.dayMasterPolarity}) ·
        공망 {saju.voidBranches.join('') || '없음'}
      </p>
    </Card>
  );
}
