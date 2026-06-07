import type { SajuResult, SajuInterpretation } from '../core';
import { ELEMENT_COLOR, STEM_HANJA } from '../core';
import { Card, SectionTitle, Chip } from './ui';

export function DayMasterCard({
  saju, interp,
}: { saju: SajuResult; interp: SajuInterpretation }) {
  const color = ELEMENT_COLOR[saju.dayMasterElement];
  return (
    <Card className="p-5 sm:p-6">
      <SectionTitle emoji="🀄" sub="日干 · 나">사주 핵심</SectionTitle>
      <div className="flex flex-col items-center text-center">
        <div
          className="flex h-24 w-24 flex-col items-center justify-center rounded-blob font-round text-5xl text-white shadow-card animate-floaty"
          style={{ background: color }}
        >
          {saju.dayMaster}
          <span className="text-xs font-normal opacity-85">{STEM_HANJA[saju.dayMaster]}</span>
        </div>
        <h3 className="mt-4 font-round text-xl text-night">{interp.headline}</h3>
        <p className="mt-1 text-sm text-ink-soft">
          일간 {saju.dayMaster} · {saju.dayMasterElement}({saju.dayMasterPolarity})
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <Chip color={color} soft={false}>{saju.strength.type}</Chip>
          <Chip>{saju.meta.solarText}</Chip>
          {saju.meta.calendar === 'lunar' && <Chip>{saju.meta.lunarText}</Chip>}
          <Chip>{saju.meta.gender === 'male' ? '남성' : '여성'}</Chip>
        </div>
      </div>
    </Card>
  );
}
