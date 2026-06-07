// 공유 입력 타입
import type { CalendarType, Gender } from './saju/types';

export interface BirthInput {
  year: number;
  month: number;
  day: number;
  calendar: CalendarType;
  isLeapMonth: boolean; // 음력 윤달 여부
  hour: number | null; // null = 시간 모름 (0~23)
  minute: number | null;
  regionId: string;
  gender: Gender;
}

export interface ComputeOptions {
  referenceYear?: number; // 현재 대운/세운 판정 기준 (기본: 올해)
  sect?: number; // 야자시 유파 (기본 2)
  applyEquationOfTime?: boolean; // 균시차 적용 (기본 true)
}

// 해석 블록 (규칙 기반)
export type Tone = 'good' | 'neutral' | 'caution';

export interface InterpretationBlock {
  id: string;
  title: string;
  body: string;
  tone: Tone;
  emoji?: string;
}

export interface SajuInterpretation {
  headline: string; // 한 줄 요약
  blocks: InterpretationBlock[];
}

export interface ZodiacInterpretation {
  headline: string;
  blocks: InterpretationBlock[];
}
