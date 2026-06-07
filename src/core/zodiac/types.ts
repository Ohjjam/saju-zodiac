// 서양 별자리(태양 별자리) 타입
export type ZodiacKey =
  | 'aries' | 'taurus' | 'gemini' | 'cancer' | 'leo' | 'virgo'
  | 'libra' | 'scorpio' | 'sagittarius' | 'capricorn' | 'aquarius' | 'pisces';

export type ZodiacElement = '불' | '흙' | '공기' | '물';
export type Modality = '활동' | '고정' | '변통';

export interface StarPoint {
  x: number; // 0~100 viewBox
  y: number;
  r?: number; // 별 크기 가중 (기본 2)
}

export interface ZodiacSign {
  key: ZodiacKey;
  nameKo: string; // 양자리
  nameEn: string; // Aries
  glyph: string; // ♈
  symbolKo: string; // 숫양
  from: { month: number; day: number };
  to: { month: number; day: number };
  dateLabel: string; // "3.21 ~ 4.19"
  element: ZodiacElement;
  modality: Modality;
  rulingPlanet: string;
  oneLiner: string;
  traits: string[];
  strengths: string[];
  cautions: string[];
  description: string;
  loveStyle: string;
  bestMatches: ZodiacKey[];
  stars: StarPoint[]; // 별자리 모양
  lines: [number, number][]; // 별 연결선
  accent: string; // 대표 색
}
