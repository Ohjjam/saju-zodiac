import { describe, it, expect } from 'vitest';
import {
  gmstDeg, julianDay, sunEclipticLongitude, computeAscendant, signFromLongitude,
} from './ascendant';

const D2R = Math.PI / 180;
const EPS = 23.4392911;
const ORDER = [
  'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo',
  'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces',
];
function signDist(a: string, b: string): number {
  const d = Math.abs(ORDER.indexOf(a) - ORDER.indexOf(b));
  return Math.min(d, 12 - d);
}

// 태양 고도(rad) — 주어진 UTC, 위치
function sunAltitude(utcMs: number, lon: number, lat: number): number {
  const jd = julianDay(new Date(utcMs));
  const lam = sunEclipticLongitude(jd) * D2R;
  const ra = Math.atan2(Math.cos(EPS * D2R) * Math.sin(lam), Math.cos(lam));
  const dec = Math.asin(Math.sin(EPS * D2R) * Math.sin(lam));
  const lst = (gmstDeg(jd) + lon) * D2R;
  const H = lst - ra;
  return Math.asin(Math.sin(lat * D2R) * Math.sin(dec) + Math.cos(lat * D2R) * Math.cos(dec) * Math.cos(H));
}

describe('어센던트 천문 계산', () => {
  it('GMST(J2000) ≈ 280.46°', () => {
    expect(gmstDeg(2451545.0)).toBeCloseTo(280.46, 1);
  });

  it('해뜰 때 태어나면 어센던트 ≈ 태양 별자리 (태양이 동쪽 지평선에 뜸)', () => {
    const lon = 126.978, lat = 37.566;
    // 1990-06-15 서울 새벽(UT 기준 전날 18시 ≈ KST 03시)부터 일출 탐색
    const start = Date.UTC(1990, 5, 14, 17, 0);
    let sunrise: number | null = null;
    let prev = sunAltitude(start, lon, lat);
    for (let m = 1; m <= 720; m++) {
      const t = start + m * 60000;
      const a = sunAltitude(t, lon, lat);
      if (prev < 0 && a >= 0) { sunrise = t; break; }
      prev = a;
    }
    expect(sunrise).not.toBeNull();
    const sunSign = signFromLongitude(sunEclipticLongitude(julianDay(new Date(sunrise!))));
    expect(sunSign).toBe('gemini'); // 6/15
    const asc = computeAscendant(new Date(sunrise!), lon, lat);
    // 일출엔 태양이 어센던트 근처 → 같은/인접 별자리
    expect(signDist(asc.key, sunSign)).toBeLessThanOrEqual(1);
  });

  it('정오에 태어나면 어센던트는 태양보다 대략 앞선 별자리 (동쪽)', () => {
    // 정오엔 태양이 남중(MC) → 어센던트는 태양보다 황도상 앞(약 +90° 부근)
    const lon = 126.978, lat = 37.566;
    const utc = new Date(Date.UTC(1990, 5, 15, 3, 0)); // KST 12:00
    const asc = computeAscendant(utc, lon, lat);
    const sun = signFromLongitude(sunEclipticLongitude(julianDay(utc)));
    // 같은 별자리는 아니어야(정오엔 태양이 떠있으니 어센던트가 아님)
    expect(asc.key).not.toBe(sun);
  });

  it('하루 24시간 동안 어센던트가 거의 모든 별자리를 지난다', () => {
    const lon = 126.978, lat = 37.566;
    const signs = new Set<string>();
    const start = Date.UTC(2000, 0, 1, 0, 0);
    for (let h = 0; h < 24; h++) {
      signs.add(computeAscendant(new Date(start + h * 3600000), lon, lat).key);
    }
    expect(signs.size).toBeGreaterThanOrEqual(10);
  });
});
