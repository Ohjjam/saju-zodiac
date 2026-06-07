import { describe, it, expect } from 'vitest';
import { correctSolarTime, equationOfTime, formatOffset } from './solarTime';

describe('진태양시 보정', () => {
  const clock = new Date(Date.UTC(1990, 5, 15, 10, 30));

  it('서울 경도 보정은 약 -32분', () => {
    const r = correctSolarTime(clock, 126.978, 135, false);
    expect(Math.round(r.longitudeOffsetMin)).toBe(-32);
    expect(Math.round(r.offsetMinutes)).toBe(-32); // 균시차 off
  });

  it('부산(동쪽)은 서울보다 보정량(음수)이 작다', () => {
    const seoul = correctSolarTime(clock, 126.978, 135, false).longitudeOffsetMin;
    const busan = correctSolarTime(clock, 129.075, 135, false).longitudeOffsetMin;
    expect(busan).toBeGreaterThan(seoul);
    expect(Math.round(busan)).toBe(-24);
  });

  it('균시차는 1년 내내 ±20분 이내', () => {
    for (let m = 0; m < 12; m++) {
      const e = equationOfTime(new Date(Date.UTC(2000, m, 15)));
      expect(Math.abs(e)).toBeLessThan(20);
    }
  });

  it('보정 시각이 분 단위로 이동한다', () => {
    const r = correctSolarTime(clock, 126.978, 135, false);
    expect(r.corrected.getTime()).toBe(clock.getTime() - 32 * 60000 - Math.round((32.088 - 32) * 60000));
  });

  it('formatOffset 표기', () => {
    expect(formatOffset(-32)).toBe('−32분');
    expect(formatOffset(12)).toBe('+12분');
    expect(formatOffset(0)).toBe('0분');
  });
});
