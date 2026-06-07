// 사주(四柱) 도메인 타입 정의

export type CalendarType = 'solar' | 'lunar';
export type Gender = 'male' | 'female';

export type Stem = '갑' | '을' | '병' | '정' | '무' | '기' | '경' | '신' | '임' | '계';
export type Branch =
  | '자' | '축' | '인' | '묘' | '진' | '사' | '오' | '미' | '신' | '유' | '술' | '해';
export type Element = '목' | '화' | '토' | '금' | '수';
export type TenGod =
  | '비견' | '겁재' | '식신' | '상관' | '편재' | '정재' | '편관' | '정관' | '편인' | '정인';
export type Polarity = '양' | '음';
export type PillarKey = 'year' | 'month' | 'day' | 'hour';

export interface HiddenStem {
  stem: Stem;
  tenGod: TenGod | null;
}

export interface Pillar {
  key: PillarKey;
  label: string; // 년주 / 월주 / 일주 / 시주
  stem: Stem;
  branch: Branch;
  ganji: string; // "경오"
  stemElement: Element;
  branchElement: Element;
  stemPolarity: Polarity;
  stemTenGod: TenGod | null; // 일간(본인)은 null
  branchTenGods: TenGod[]; // 지장간 십성
  hiddenStems: HiddenStem[];
  naYin: string; // 납음오행 (한글)
  twelveStage: string; // 십이운성 (한글)
  isVoid: boolean; // 공망 여부
}

export interface LuckPillar {
  index: number;
  startAge: number;
  startYear: number;
  stem: Stem;
  branch: Branch;
  ganji: string;
  stemElement: Element;
  branchElement: Element;
  isCurrent: boolean;
}

export interface AnnualLuck {
  year: number;
  age: number;
  stem: Stem;
  branch: Branch;
  ganji: string;
}

export interface ShinSal {
  key: string;
  name: string; // 도화살
  hanja: string; // 桃花
  pillars: PillarKey[]; // 등장 위치
  meaning: string;
}

export interface ElementStat {
  element: Element;
  count: number;
  percent: number;
}

export interface SajuResult {
  pillars: {
    year: Pillar;
    month: Pillar;
    day: Pillar;
    hour: Pillar | null;
  };
  dayMaster: Stem; // 일간 (나)
  dayMasterElement: Element;
  dayMasterPolarity: Polarity;

  elementStats: ElementStat[]; // 표면(8글자: 천간+지지본기) 분포
  elementCount: Record<Element, number>;
  elementStatsHidden: ElementStat[]; // 지장간 포함(전체 기운) 분포
  elementCountHidden: Record<Element, number>;
  dominantElement: Element; // 표면 기준 가장 많은 오행
  weakestElement: Element; // 표면 기준 가장 적은 오행
  lackingElements: Element[]; // 지장간까지 봐도 0개 (진짜 없는 오행)
  hiddenOnlyElements: Element[]; // 표면엔 없지만 지장간에 숨은 오행
  strength: { type: '신강' | '중화' | '신약'; supportRatio: number }; // 일간 강약

  tenGodCount: Record<TenGod, number>;
  voidBranches: Branch[]; // 공망 지지

  luck: {
    forward: boolean; // 순행 여부
    startAge: number; // 대운수(起運)
    startYear: number;
    pillars: LuckPillar[];
    currentIndex: number;
    annual: AnnualLuck[]; // 최근/현재 세운
  };

  stars: ShinSal[];

  trueSolarTime: {
    inputISO: string;
    correctedISO: string;
    offsetMinutes: number; // 총 보정(분)
    longitudeOffsetMin: number;
    equationOfTimeMin: number;
    longitude: number;
    regionName: string;
  };

  meta: {
    calendar: CalendarType;
    lunarText: string; // 음력 표기
    solarText: string; // 양력 표기
    solarDate: { year: number; month: number; day: number }; // 양력 날짜(별자리용)
    hasTime: boolean;
    gender: Gender;
    sect: number;
  };
}
