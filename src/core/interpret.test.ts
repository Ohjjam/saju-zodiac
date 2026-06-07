import { describe, it, expect } from 'vitest';
import { analyze } from './index';
import { ILGAN } from './saju/interpret/ilgan';
import { ELEMENT_INFO } from './saju/interpret/elements';
import { ZODIAC_SIGNS } from './zodiac/data';
import type { BirthInput } from './types';
import type { Stem, Element } from './saju/types';

const STEMS: Stem[] = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const ELS: Element[] = ['목', '화', '토', '금', '수'];

describe('해석 콘텐츠 커버리지', () => {
  it('일간 10종 모두 내용이 있다', () => {
    for (const s of STEMS) {
      expect(ILGAN[s]).toBeDefined();
      expect(ILGAN[s].personality.length).toBeGreaterThan(20);
    }
  });

  it('오행 5종 모두 내용이 있다', () => {
    for (const e of ELS) {
      expect(ELEMENT_INFO[e].excess.length).toBeGreaterThan(5);
      expect(ELEMENT_INFO[e].lack.length).toBeGreaterThan(5);
    }
  });

  it('별자리 12종 해석 필드가 비어있지 않다', () => {
    for (const z of ZODIAC_SIGNS) {
      expect(z.loveStyle.length).toBeGreaterThan(5);
      expect(z.bestMatches.length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('analyze() 통합', () => {
  const input: BirthInput = {
    year: 1995, month: 8, day: 15, calendar: 'solar', isLeapMonth: false,
    hour: 6, minute: 0, regionId: 'busan', gender: 'female',
  };
  const report = analyze(input, { referenceYear: 2026 });

  it('사주·별자리·해석을 모두 반환한다', () => {
    expect(report.saju.pillars.day.ganji).toBeTruthy();
    expect(report.zodiac.nameKo).toBe('사자자리'); // 8/15
    expect(report.sajuInterpretation.blocks.length).toBeGreaterThanOrEqual(4);
    expect(report.zodiacInterpretation.blocks.length).toBeGreaterThanOrEqual(4);
  });

  it('모든 해석 블록은 제목과 본문이 있다', () => {
    const all = [...report.sajuInterpretation.blocks, ...report.zodiacInterpretation.blocks];
    for (const b of all) {
      expect(b.title.length).toBeGreaterThan(0);
      expect(b.body.length).toBeGreaterThan(0);
    }
  });

  it('시간을 알면 상승궁(어센던트) 산출, 모르면 null', () => {
    expect(report.ascendant).not.toBeNull();
    expect(report.ascendant?.sign.nameKo).toMatch(/자리$/);
    expect(report.ascendant!.longitude).toBeGreaterThanOrEqual(0);
    expect(report.ascendant!.longitude).toBeLessThan(360);
    const noTime = analyze({ ...input, hour: null, minute: null }, { referenceYear: 2026 });
    expect(noTime.ascendant).toBeNull();
  });

  it('출생 위치가 다르면 상승궁이 달라질 수 있다', () => {
    const seoul = analyze({ ...input, regionId: 'seoul', hour: 6, minute: 0 }, { referenceYear: 2026 });
    const sydney = analyze({ ...input, regionId: 'sydney', hour: 6, minute: 0 }, { referenceYear: 2026 });
    // 위도 차가 큰 두 지역 — 어센던트 경도가 다르다
    expect(seoul.ascendant!.longitude).not.toBeCloseTo(sydney.ascendant!.longitude, 0);
  });
});
