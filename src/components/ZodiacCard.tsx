import type { ZodiacSign, AscendantResult } from '../core';
import { Card, SectionTitle, Chip } from './ui';
import { ZodiacArt } from './ZodiacArt';

const ELEMENT_WORD: Record<string, string> = { 불: '불의 별', 흙: '흙의 별', 공기: '바람의 별', 물: '물의 별' };

export function ZodiacCard({
  sign, ascendant,
}: { sign: ZodiacSign; ascendant?: AscendantResult | null }) {
  return (
    <Card className="p-5 sm:p-6">
      <SectionTitle emoji="⭐" sub="Western Zodiac">나의 별자리</SectionTitle>
      <div className="flex flex-col items-center text-center">
        <ZodiacArt sign={sign} size={184} className="animate-floaty" />
        <h3 className="mt-3 font-round text-2xl text-night">
          {sign.glyph} {sign.nameKo}
        </h3>
        <p className="text-sm text-ink-soft">☀️ 태양 별자리 · {sign.dateLabel}</p>
        <p className="mt-2 text-sm font-medium text-night">{sign.oneLiner}</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <Chip color={sign.accent} soft={false}>{ELEMENT_WORD[sign.element]}</Chip>
          <Chip>{sign.modality}형</Chip>
          <Chip>수호성 {sign.rulingPlanet}</Chip>
        </div>
      </div>

      {/* 상승궁 (어센던트) — 출생 시각·장소로 결정 */}
      <div className="mt-5 rounded-2xl border border-night-mist bg-night-mist/30 p-3.5">
        {ascendant ? (
          <div className="flex items-center gap-3">
            <ZodiacArt sign={ascendant.sign} size={62} className="shrink-0" />
            <div className="text-left">
              <div className="text-xs text-ink-soft">🌅 상승궁 (어센던트)</div>
              <div className="font-round text-lg text-night">
                {ascendant.sign.glyph} {ascendant.sign.nameKo}
                <span className="ml-1 text-xs font-normal text-ink-soft">{Math.floor(ascendant.degreeInSign)}°</span>
              </div>
              <div className="text-[11px] leading-snug text-ink-soft">
                태어난 시각·장소가 만든 동쪽 하늘 · {ascendant.sign.oneLiner}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center text-xs leading-relaxed text-ink-soft">
            🌅 <b className="text-night">상승궁(어센던트)</b>은 태어난 <b>시각·장소</b>에 따라 달라져요.
            <br />시간을 입력하면 함께 볼 수 있어요.
          </div>
        )}
      </div>
      <p className="mt-2 text-center text-[11px] text-ink-soft">
        ☀️ 태양 별자리 = 날짜 · 🌅 상승궁 = 태어난 시각·장소
      </p>
    </Card>
  );
}
