import type { AnalysisReport } from '../core';
import { ELEMENT_COLOR } from '../core';
import { Card } from './ui';

export function SummaryBanner({ report }: { report: AnalysisReport }) {
  const { saju, zodiac, ascendant, sajuInterpretation } = report;
  const color = ELEMENT_COLOR[saju.dayMasterElement];
  return (
    <Card className="p-5 text-center sm:p-6">
      <div className="text-3xl">{saju.meta.gender === 'male' ? '🌟' : '🌸'}</div>
      <h2 className="mt-1 font-round text-xl text-night sm:text-2xl">
        {sajuInterpretation.headline}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        일간{' '}
        <b style={{ color }}>{saju.dayMaster}</b>
        <span className="text-ink-soft">({saju.dayMasterElement})</span> · {saju.strength.type} · 오행{' '}
        <b className="text-night">{saju.dominantElement}</b> 강함
        <br className="sm:hidden" />
        <span className="mx-1 hidden sm:inline">·</span>
        {zodiac.glyph} {zodiac.nameKo}
        {ascendant && (
          <>
            {' '}· 🌅 {ascendant.sign.glyph} {ascendant.sign.nameKo}(상승궁)
          </>
        )}
      </p>
    </Card>
  );
}
