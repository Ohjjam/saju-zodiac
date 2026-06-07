// 진태양시(眞太陽時) 보정
// 시계시각(표준시) → 출생지 진태양시
//   보정 = 경도차 보정 + 균시차(EoT)
//   경도차 보정(분) = (경도 - 표준자오선) × 4
//   진태양시 = 지방평균시 + 균시차

export interface SolarTimeResult {
  corrected: Date;
  offsetMinutes: number; // 총 보정(분)
  longitudeOffsetMin: number;
  equationOfTimeMin: number;
}

/** 1년 중 며칠째인지(1~366) */
function dayOfYear(d: Date): number {
  const start = Date.UTC(d.getUTCFullYear(), 0, 0);
  const diff = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - start;
  return Math.floor(diff / 86400000);
}

/**
 * 균시차(Equation of Time) 근사값(분).
 * 표준 근사식: B = 360°(N-81)/364
 *   EoT = 9.87 sin(2B) − 7.53 cos(B) − 1.5 sin(B)
 * 양수면 진태양시가 평균시보다 빠름.
 */
export function equationOfTime(date: Date): number {
  const n = dayOfYear(date);
  const b = (2 * Math.PI * (n - 81)) / 364;
  return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
}

/**
 * 진태양시 보정.
 * @param clock 시계 시각 (출생지 표준시)
 * @param longitude 출생지 경도(동경 +)
 * @param meridian 표준시 자오선 (한국 135)
 * @param applyEquationOfTime 균시차 적용 여부(기본 true)
 */
export function correctSolarTime(
  clock: Date,
  longitude: number,
  meridian = 135,
  applyEquationOfTime = true,
): SolarTimeResult {
  const longitudeOffsetMin = (longitude - meridian) * 4;
  const equationOfTimeMin = applyEquationOfTime ? equationOfTime(clock) : 0;
  const offsetMinutes = longitudeOffsetMin + equationOfTimeMin;
  const corrected = new Date(clock.getTime() + offsetMinutes * 60000);
  return {
    corrected,
    offsetMinutes,
    longitudeOffsetMin,
    equationOfTimeMin,
  };
}

/** 분을 "+12분 / −32분" 형태로 */
export function formatOffset(min: number): string {
  const rounded = Math.round(min);
  const sign = rounded > 0 ? '+' : rounded < 0 ? '−' : '';
  return `${sign}${Math.abs(rounded)}분`;
}
