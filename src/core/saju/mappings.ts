// lunar-typescript(간체 한자) → 한글 매핑 + 오행/음양 정적 테이블
import type { Stem, Branch, Element, TenGod, Polarity } from './types';

export const ELEMENTS: Element[] = ['목', '화', '토', '금', '수'];

export const STEM_KO: Record<string, Stem> = {
  甲: '갑', 乙: '을', 丙: '병', 丁: '정', 戊: '무',
  己: '기', 庚: '경', 辛: '신', 壬: '임', 癸: '계',
};

export const BRANCH_KO: Record<string, Branch> = {
  子: '자', 丑: '축', 寅: '인', 卯: '묘', 辰: '진', 巳: '사',
  午: '오', 未: '미', 申: '신', 酉: '유', 戌: '술', 亥: '해',
};

export const ELEMENT_KO: Record<string, Element> = {
  木: '목', 火: '화', 土: '토', 金: '금', 水: '수',
};

export const TENGOD_KO: Record<string, TenGod> = {
  比肩: '비견', 劫财: '겁재', 食神: '식신', 伤官: '상관', 偏财: '편재',
  正财: '정재', 七杀: '편관', 偏官: '편관', 正官: '정관', 偏印: '편인',
  枭神: '편인', 正印: '정인',
};

export const STAGE_KO: Record<string, string> = {
  长生: '장생', 沐浴: '목욕', 冠带: '관대', 临官: '건록', 帝旺: '제왕',
  衰: '쇠', 病: '병', 死: '사', 墓: '묘', 绝: '절', 胎: '태', 养: '양',
};

// 30 납음오행 (간체 → 한글)
export const NAYIN_KO: Record<string, string> = {
  海中金: '해중금', 炉中火: '노중화', 大林木: '대림목', 路旁土: '노방토',
  剑锋金: '검봉금', 山头火: '산두화', 涧下水: '간하수', 城头土: '성두토',
  白蜡金: '백랍금', 杨柳木: '양류목', 泉中水: '천중수', 屋上土: '옥상토',
  霹雳火: '벽력화', 松柏木: '송백목', 长流水: '장류수', 沙中金: '사중금',
  山下火: '산하화', 平地木: '평지목', 壁上土: '벽상토', 金箔金: '금박금',
  覆灯火: '복등화', 天河水: '천하수', 大驿土: '대역토', 钗钏金: '채천금',
  桑柘木: '상자목', 大溪水: '대계수', 沙中土: '사중토', 天上火: '천상화',
  石榴木: '석류목', 大海水: '대해수',
};

export const STEM_ELEMENT: Record<Stem, Element> = {
  갑: '목', 을: '목', 병: '화', 정: '화', 무: '토',
  기: '토', 경: '금', 신: '금', 임: '수', 계: '수',
};

export const STEM_POLARITY: Record<Stem, Polarity> = {
  갑: '양', 을: '음', 병: '양', 정: '음', 무: '양',
  기: '음', 경: '양', 신: '음', 임: '양', 계: '음',
};

export const BRANCH_ELEMENT: Record<Branch, Element> = {
  자: '수', 축: '토', 인: '목', 묘: '목', 진: '토', 사: '화',
  오: '화', 미: '토', 신: '금', 유: '금', 술: '토', 해: '수',
};

export const BRANCH_POLARITY: Record<Branch, Polarity> = {
  자: '양', 축: '음', 인: '양', 묘: '음', 진: '양', 사: '음',
  오: '양', 미: '음', 신: '양', 유: '음', 술: '양', 해: '음',
};

export const STEM_HANJA: Record<Stem, string> = {
  갑: '甲', 을: '乙', 병: '丙', 정: '丁', 무: '戊',
  기: '己', 경: '庚', 신: '辛', 임: '壬', 계: '癸',
};

export const BRANCH_HANJA: Record<Branch, string> = {
  자: '子', 축: '丑', 인: '寅', 묘: '卯', 진: '辰', 사: '巳',
  오: '午', 미: '未', 신: '申', 유: '酉', 술: '戌', 해: '亥',
};

// 지지에 대응하는 띠(동물)
export const BRANCH_ANIMAL: Record<Branch, string> = {
  자: '쥐', 축: '소', 인: '호랑이', 묘: '토끼', 진: '용', 사: '뱀',
  오: '말', 미: '양', 신: '원숭이', 유: '닭', 술: '개', 해: '돼지',
};

export const ELEMENT_COLOR: Record<Element, string> = {
  목: '#6FCF97', // 초록
  화: '#FF8A80', // 붉은
  토: '#F2C94C', // 노랑
  금: '#C9CDD2', // 흰/금속
  수: '#56A8E0', // 파랑
};

export const ELEMENT_HANJA: Record<Element, string> = {
  목: '木', 화: '火', 토: '土', 금: '金', 수: '水',
};

/** 안전 매핑: 없으면 원본 반환 */
export function toStem(c: string): Stem {
  return STEM_KO[c] ?? (c as Stem);
}
export function toBranch(c: string): Branch {
  return BRANCH_KO[c] ?? (c as Branch);
}
export function toElement(c: string): Element {
  return ELEMENT_KO[c] ?? (c as Element);
}
export function toTenGod(c: string): TenGod | null {
  return TENGOD_KO[c] ?? null; // 日主 등은 null
}
export function toStage(c: string): string {
  return STAGE_KO[c] ?? c;
}
export function toNaYin(c: string): string {
  return NAYIN_KO[c] ?? c;
}
