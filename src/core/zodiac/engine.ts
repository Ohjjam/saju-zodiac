import type { ZodiacKey, ZodiacSign } from './types';
import { ZODIAC_SIGNS, ZODIAC_MAP } from './data';

interface Range {
  key: ZodiacKey;
  fromM: number; fromD: number;
  toM: number; toD: number;
}

const RANGES: Range[] = ZODIAC_SIGNS.map((s) => ({
  key: s.key,
  fromM: s.from.month, fromD: s.from.day,
  toM: s.to.month, toD: s.to.day,
}));

function inRange(month: number, day: number, r: Range): boolean {
  const afterStart = month > r.fromM || (month === r.fromM && day >= r.fromD);
  const beforeEnd = month < r.toM || (month === r.toM && day <= r.toD);
  if (r.fromM <= r.toM) return afterStart && beforeEnd; // 일반
  return afterStart || beforeEnd; // 연말연시 걸침(염소자리)
}

/** 양력 월/일 → 별자리 key */
export function getZodiacKey(month: number, day: number): ZodiacKey {
  const found = RANGES.find((r) => inRange(month, day, r));
  return found ? found.key : 'capricorn';
}

/** 양력 월/일 → 별자리 전체 정보 */
export function getZodiac(month: number, day: number): ZodiacSign {
  return ZODIAC_MAP.get(getZodiacKey(month, day))!;
}

export function getZodiacByKey(key: ZodiacKey): ZodiacSign {
  return ZODIAC_MAP.get(key)!;
}
