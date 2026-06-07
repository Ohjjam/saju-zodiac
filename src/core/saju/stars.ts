// 신살(神煞) — 표준 세트 계산
import type { Branch, Stem, PillarKey, ShinSal } from './types';

export interface StarPillar {
  key: PillarKey;
  stem: Stem;
  branch: Branch;
  ganji: string;
}

// 삼합 그룹
type Trio = '인오술' | '신자진' | '사유축' | '해묘미';
const TRIO: Record<Branch, Trio> = {
  인: '인오술', 오: '인오술', 술: '인오술',
  신: '신자진', 자: '신자진', 진: '신자진',
  사: '사유축', 유: '사유축', 축: '사유축',
  해: '해묘미', 묘: '해묘미', 미: '해묘미',
};
const DOHWA: Record<Trio, Branch> = { 인오술: '묘', 신자진: '유', 사유축: '오', 해묘미: '자' };
const YEOKMA: Record<Trio, Branch> = { 인오술: '신', 신자진: '인', 사유축: '해', 해묘미: '사' };
const HWAGAE: Record<Trio, Branch> = { 인오술: '술', 신자진: '진', 사유축: '축', 해묘미: '미' };

// 천을귀인 (일간 기준)
const CHEONEUL: Record<Stem, Branch[]> = {
  갑: ['축', '미'], 무: ['축', '미'], 경: ['축', '미'],
  을: ['자', '신'], 기: ['자', '신'],
  병: ['해', '유'], 정: ['해', '유'],
  신: ['인', '오'],
  임: ['묘', '사'], 계: ['묘', '사'],
};

// 양인 (양간)
const YANGIN: Partial<Record<Stem, Branch>> = { 갑: '묘', 병: '오', 무: '오', 경: '유', 임: '자' };

// 괴강 (일주)
const GOEGANG = new Set(['경진', '경술', '임진', '무술']);
// 백호 (각 주)
const BAEKHO = new Set(['갑진', '을미', '병술', '정축', '무진', '임술', '계축']);

function findByBranch(pillars: StarPillar[], targets: Branch[]): PillarKey[] {
  return pillars.filter((p) => targets.includes(p.branch)).map((p) => p.key);
}

export interface ShinSalArgs {
  pillars: StarPillar[]; // 시간 모름이면 시주 제외
  dayStem: Stem;
  dayBranch: Branch;
  yearBranch: Branch;
  voidBranches: Branch[];
}

export function computeShinSal(args: ShinSalArgs): ShinSal[] {
  const { pillars, dayStem, dayBranch, yearBranch, voidBranches } = args;
  const out: ShinSal[] = [];

  // 도화/역마/화개 — 일지 + 년지 기준(중복 제거)
  const anchors: Trio[] = [TRIO[dayBranch], TRIO[yearBranch]];
  const uniq = <T,>(a: T[]) => Array.from(new Set(a));

  const dohwaTargets = uniq(anchors.map((t) => DOHWA[t]));
  const yeokmaTargets = uniq(anchors.map((t) => YEOKMA[t]));
  const hwagaeTargets = uniq(anchors.map((t) => HWAGAE[t]));

  const push = (key: string, name: string, hanja: string, where: PillarKey[], meaning: string) => {
    if (where.length) out.push({ key, name, hanja, pillars: uniq(where), meaning });
  };

  push('dohwa', '도화살', '桃花', findByBranch(pillars, dohwaTargets),
    '매력과 인기, 예술적 끼와 이성운. 사람을 끄는 힘이 강합니다.');
  push('yeokma', '역마살', '驛馬', findByBranch(pillars, yeokmaTargets),
    '이동·변화·여행·해외의 기운. 활동적이고 역동적인 삶.');
  push('hwagae', '화개살', '華蓋', findByBranch(pillars, hwagaeTargets),
    '예술·학문·종교적 재능과 깊이. 총명하지만 고독을 즐깁니다.');
  push('cheoneul', '천을귀인', '天乙貴人', findByBranch(pillars, CHEONEUL[dayStem]),
    '최고의 길신. 어려울 때 귀인의 도움을 받고 위기를 넘깁니다.');

  const yangin = YANGIN[dayStem];
  if (yangin) {
    push('yangin', '양인살', '羊刃', findByBranch(pillars, [yangin]),
      '강한 추진력과 승부욕. 결단력이 뛰어나나 과하면 극단으로 흐를 수 있습니다.');
  }

  // 괴강 — 일주
  const dayGanji = `${dayStem}${dayBranch}`;
  if (GOEGANG.has(dayGanji)) {
    push('goegang', '괴강살', '魁罡', ['day'],
      '강렬한 카리스마와 리더십. 길흉이 분명하고 기세가 강합니다.');
  }

  // 백호 — 각 주
  const baekho = pillars.filter((p) => BAEKHO.has(p.ganji)).map((p) => p.key);
  push('baekho', '백호살', '白虎', baekho,
    '폭발적인 에너지와 추진력. 현대에는 강한 활동성·전문성으로 해석합니다.');

  // 공망 — 일주 기준 공망 지지가 있는 주
  push('gongmang', '공망', '空亡', findByBranch(pillars, voidBranches),
    '비어 있는 자리. 해당 기둥의 작용이 약화되거나 정신적·이상적 가치로 향합니다.');

  return out;
}
