// 통합 분석 오케스트레이터
import type { BirthInput, ComputeOptions, SajuInterpretation, ZodiacInterpretation } from './types';
import type { SajuResult } from './saju/types';
import type { ZodiacSign } from './zodiac/types';
import { computeSaju } from './saju/engine';
import { interpretSaju } from './saju/interpret';
import { getZodiac } from './zodiac/engine';
import { interpretZodiac } from './zodiac/interpret';
import { computeAscendant, type AscendantResult } from './zodiac/ascendant';
import { getRegion } from './regions';

export interface AnalysisReport {
  input: BirthInput;
  saju: SajuResult;
  sajuInterpretation: SajuInterpretation;
  zodiac: ZodiacSign;
  zodiacInterpretation: ZodiacInterpretation;
  ascendant: AscendantResult | null; // 상승궁 (시간 알 때만)
}

/** 생년월일 입력 → 사주 + 별자리 통합 분석 */
export function analyze(input: BirthInput, options?: ComputeOptions): AnalysisReport {
  const saju = computeSaju(input, options);
  const { year, month, day } = saju.meta.solarDate; // 별자리는 항상 양력 기준
  const zodiac = getZodiac(month, day);

  // 상승궁(어센던트) — 출생 위치(위도/경도)+시간 기반. 시간 모르면 계산 불가.
  let ascendant: AscendantResult | null = null;
  if (saju.meta.hasTime && input.hour !== null) {
    const region = getRegion(input.regionId);
    const tzOffsetHours = region.meridian / 15;
    const utcMs = Date.UTC(year, month - 1, day, input.hour, input.minute ?? 0)
      - tzOffsetHours * 3600000;
    ascendant = computeAscendant(new Date(utcMs), region.longitude, region.latitude);
  }

  return {
    input,
    saju,
    sajuInterpretation: interpretSaju(saju),
    zodiac,
    zodiacInterpretation: interpretZodiac(zodiac),
    ascendant,
  };
}

export { computeSaju } from './saju/engine';
export { getZodiac, getZodiacKey, getZodiacByKey } from './zodiac/engine';
export { computeAscendant } from './zodiac/ascendant';
export type { AscendantResult } from './zodiac/ascendant';
export { ZODIAC_SIGNS, ZODIAC_MAP, ZODIAC_ELEMENT_COLOR } from './zodiac/data';
export {
  ELEMENT_COLOR, ELEMENT_HANJA, STEM_HANJA, BRANCH_HANJA, BRANCH_ANIMAL, ELEMENTS,
} from './saju/mappings';
export { REGIONS, REGION_GROUPS, DEFAULT_REGION_ID, getRegion } from './regions';
export { formatOffset } from './saju/solarTime';
export * from './types';
export * from './saju/types';
export * from './zodiac/types';
