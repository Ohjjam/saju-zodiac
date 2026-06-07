import { describe, it, expect } from 'vitest';
import { computeSaju } from './engine';
import type { BirthInput } from '../types';

const base: BirthInput = {
  year: 1990, month: 6, day: 15,
  calendar: 'solar', isLeapMonth: false,
  hour: 10, minute: 30,
  regionId: 'seoul', gender: 'male',
};

describe('사주 엔진 — 1990-06-15 10:30 서울 남성', () => {
  const r = computeSaju(base, { referenceYear: 2026 });

  it('사주팔자 4기둥이 정확하다', () => {
    expect(r.pillars.year.ganji).toBe('경오');
    expect(r.pillars.month.ganji).toBe('임오');
    expect(r.pillars.day.ganji).toBe('신해');
    expect(r.pillars.hour?.ganji).toBe('계사');
  });

  it('일간(나)은 신(금)', () => {
    expect(r.dayMaster).toBe('신');
    expect(r.dayMasterElement).toBe('금');
    expect(r.dayMasterPolarity).toBe('음');
  });

  it('오행: 표면 합 8, 목·토는 지장간에만 존재(진짜 부족 아님)', () => {
    const sum = Object.values(r.elementCount).reduce((a, b) => a + b, 0);
    expect(sum).toBe(8);
    // 표면(8글자)에는 목·토 없음
    expect(r.elementCount.목).toBe(0);
    expect(r.elementCount.토).toBe(0);
    // 지장간까지 보면 비어있는 오행은 없음 (목=亥속 甲, 토=巳속 戊 등)
    expect(r.lackingElements).toEqual([]);
    expect(r.hiddenOnlyElements.sort()).toEqual(['목', '토'].sort());
    const hsum = Object.values(r.elementCountHidden).reduce((a, b) => a + b, 0);
    expect(hsum).toBeGreaterThan(8);
  });

  it('대운은 순행(양간 남성), 첫 대운은 계미', () => {
    expect(r.luck.forward).toBe(true);
    expect(r.luck.pillars[0].ganji).toBe('계미');
    expect(r.luck.startAge).toBeGreaterThan(0);
  });

  it('공망에 인·묘 포함, 천을귀인 존재', () => {
    expect(r.voidBranches).toContain('인');
    expect(r.voidBranches).toContain('묘');
    expect(r.stars.some((s) => s.key === 'cheoneul')).toBe(true);
  });

  it('신강/신약을 산출한다 (午월 금일간 = 신강 아님)', () => {
    expect(['신강', '중화', '신약']).toContain(r.strength.type);
    expect(r.strength.supportRatio).toBeGreaterThan(0);
    expect(r.strength.supportRatio).toBeLessThan(1);
    expect(r.strength.type).not.toBe('신강');
  });

  it('지장간과 십성이 채워진다', () => {
    expect(r.pillars.day.hiddenStems.length).toBeGreaterThan(0);
    expect(r.pillars.day.stemTenGod).toBeNull(); // 일간은 본인
    expect(r.pillars.year.stemTenGod).not.toBeNull();
  });
});

describe('사주 엔진 — 변형 케이스', () => {
  it('여성은 역행, 첫 대운은 신사', () => {
    const r = computeSaju({ ...base, gender: 'female' }, { referenceYear: 2026 });
    expect(r.luck.forward).toBe(false);
    expect(r.luck.pillars[0].ganji).toBe('신사');
  });

  it('음력 1990-05-23 = 양력 1990-06-15 (일주 동일: 신해)', () => {
    const r = computeSaju(
      { ...base, year: 1990, month: 5, day: 23, calendar: 'lunar', hour: 12, minute: 0 },
      { referenceYear: 2026 },
    );
    expect(r.pillars.day.ganji).toBe('신해');
  });

  it('음력 변환은 KASI 기준 (农历과 어긋나는 엣지: 음력 1955-01-30 = 양력 1955-02-22)', () => {
    const r = computeSaju(
      { ...base, year: 1955, month: 1, day: 30, calendar: 'lunar', hour: 12, minute: 0 },
      { referenceYear: 2026 },
    );
    expect(r.meta.solarDate).toEqual({ year: 1955, month: 2, day: 22 });
  });

  it('시간 모름이면 시주는 null, 나머지는 산출', () => {
    const r = computeSaju({ ...base, hour: null, minute: null }, { referenceYear: 2026 });
    expect(r.pillars.hour).toBeNull();
    expect(r.pillars.day.ganji).toBe('신해');
    expect(r.meta.hasTime).toBe(false);
  });

  it('세운은 6개년이고 기준연도를 포함한다', () => {
    const r = computeSaju(base, { referenceYear: 2026 });
    expect(r.luck.annual).toHaveLength(6);
    expect(r.luck.annual.some((a) => a.year === 2026)).toBe(true);
  });
});
