// 상승궁(어센던트) — 출생 시각·위치(위도/경도)로 동쪽 지평선에 떠오르는 별자리 계산
import type { ZodiacKey, ZodiacSign } from './types';
import { getZodiacByKey } from './engine';

const SIGN_ORDER: ZodiacKey[] = [
  'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
  'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces',
];

const OBLIQUITY = 23.4392911; // 황도경사 (deg)
const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
const norm360 = (x: number) => ((x % 360) + 360) % 360;

/** UTC Date → 율리우스일 */
export function julianDay(utc: Date): number {
  return utc.getTime() / 86400000 + 2440587.5;
}

/** 그리니치 평균 항성시 (deg). GMST(J2000)=280.46° */
export function gmstDeg(jd: number): number {
  const d = jd - 2451545.0;
  const T = d / 36525;
  return norm360(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T - (T * T * T) / 38710000);
}

/** 태양 황도경도(deg) 근사 (정확도 ~0.01°) */
export function sunEclipticLongitude(jd: number): number {
  const n = jd - 2451545.0;
  const L = norm360(280.460 + 0.9856474 * n);
  const g = D2R * norm360(357.528 + 0.9856003 * n);
  return norm360(L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
}

/** 어센던트 황도경도(deg). lst=지방항성시(deg), lat=위도(deg) */
export function ascendantLongitude(lstDeg: number, latDeg: number, eps = OBLIQUITY): number {
  const ramc = lstDeg * D2R;
  const e = eps * D2R;
  const phi = latDeg * D2R;
  const asc = Math.atan2(
    Math.cos(ramc),
    -(Math.sin(ramc) * Math.cos(e) + Math.tan(phi) * Math.sin(e)),
  ) * R2D;
  return norm360(asc);
}

export function signFromLongitude(lon: number): ZodiacKey {
  return SIGN_ORDER[Math.floor(norm360(lon) / 30) % 12];
}

export interface AscendantResult {
  key: ZodiacKey;
  sign: ZodiacSign;
  longitude: number; // 황도경도 0~360
  degreeInSign: number; // 0~30
}

/**
 * 어센던트 계산.
 * @param utc 출생 시각의 UT(세계시) instant
 * @param longitudeEast 출생지 경도(동경 +)
 * @param latitude 출생지 위도
 */
export function computeAscendant(utc: Date, longitudeEast: number, latitude: number): AscendantResult {
  const jd = julianDay(utc);
  const lst = norm360(gmstDeg(jd) + longitudeEast);
  const lon = ascendantLongitude(lst, latitude);
  const key = signFromLongitude(lon);
  return { key, sign: getZodiacByKey(key), longitude: lon, degreeInSign: lon % 30 };
}
