import { describe, it, expect } from 'vitest';
import { getZodiacKey, getZodiac } from './engine';
import { ZODIAC_SIGNS } from './data';

describe('별자리 판정', () => {
  it('대표 날짜', () => {
    expect(getZodiacKey(4, 1)).toBe('aries');
    expect(getZodiacKey(7, 30)).toBe('leo');
    expect(getZodiacKey(11, 1)).toBe('scorpio');
  });

  it('경계일이 정확히 분기된다', () => {
    expect(getZodiacKey(4, 19)).toBe('aries');
    expect(getZodiacKey(4, 20)).toBe('taurus');
    expect(getZodiacKey(5, 20)).toBe('taurus');
    expect(getZodiacKey(5, 21)).toBe('gemini');
  });

  it('연말연시 걸침(염소자리)', () => {
    expect(getZodiacKey(12, 25)).toBe('capricorn');
    expect(getZodiacKey(1, 1)).toBe('capricorn');
    expect(getZodiacKey(1, 19)).toBe('capricorn');
    expect(getZodiacKey(1, 20)).toBe('aquarius');
  });

  it('1년 365일 모두 정확히 하나의 별자리에 매핑된다(빈틈/중복 없음)', () => {
    const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let count = 0;
    for (let m = 1; m <= 12; m++) {
      for (let d = 1; d <= daysInMonth[m - 1]; d++) {
        const k = getZodiacKey(m, d);
        expect(k).toBeTruthy();
        count++;
      }
    }
    expect(count).toBe(365);
  });

  it('12별자리 데이터 무결성', () => {
    expect(ZODIAC_SIGNS).toHaveLength(12);
    for (const s of ZODIAC_SIGNS) {
      expect(s.stars.length).toBeGreaterThanOrEqual(3);
      expect(s.description.length).toBeGreaterThan(10);
      expect(s.traits.length).toBeGreaterThanOrEqual(3);
      for (const [a, b] of s.lines) {
        expect(s.stars[a]).toBeDefined();
        expect(s.stars[b]).toBeDefined();
      }
    }
  });

  it('getZodiac는 전체 정보를 반환', () => {
    const z = getZodiac(8, 1);
    expect(z.nameKo).toBe('사자자리');
    expect(z.glyph).toBe('♌');
    expect(z.element).toBe('불');
  });
});
