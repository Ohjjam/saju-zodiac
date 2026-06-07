// 규칙 기반 사주 해석 조립
import type { SajuResult, Element, TenGod } from '../types';
import type { SajuInterpretation, InterpretationBlock } from '../../types';
import { ILGAN } from './ilgan';
import { ELEMENT_INFO } from './elements';
import { TENGOD_GROUP, GROUP_INFO, type TenGodGroup } from './tenGods';

const ELEMENT_EMOJI: Record<Element, string> = {
  목: '🌳', 화: '🔥', 토: '⛰️', 금: '⚔️', 수: '🌊',
};

function buildLuckBlock(r: SajuResult): InterpretationBlock {
  const { currentIndex, pillars, startAge } = r.luck;
  if (currentIndex < 0 || !pillars[currentIndex]) {
    return {
      id: 'luck', emoji: '🌙', title: '대운 흐름',
      body: `아직 첫 대운(${startAge}세)에 들어서기 전이에요. 타고난 사주 원국의 기운이 비교적 그대로 드러나는 시기입니다.`,
      tone: 'neutral',
    };
  }
  const cur = pillars[currentIndex];
  const el = ELEMENT_INFO[cur.stemElement];
  return {
    id: 'luck', emoji: '🌙', title: `현재 대운 — ${cur.ganji} (${cur.startAge}세~)`,
    body: `지금은 ${cur.ganji} 대운을 지나는 중이에요. ${cur.stemElement}(${el.keyword})의 기운이 들어와 ${el.trait}이 강조되는 흐름입니다.`,
    tone: 'good',
  };
}

export function interpretSaju(r: SajuResult): SajuInterpretation {
  const blocks: InterpretationBlock[] = [];
  const ilgan = ILGAN[r.dayMaster];

  // 1) 일간 = 나
  blocks.push({
    id: 'ilgan',
    emoji: ELEMENT_EMOJI[r.dayMasterElement],
    title: `일간 ${r.dayMaster} · ${ilgan.symbol} — ${ilgan.keyword}`,
    body: `${ilgan.personality}\n\n💪 강점: ${ilgan.strength}\n🌧️ 주의: ${ilgan.caution}`,
    tone: 'neutral',
  });

  // 1.5) 신강/신약 (일간 강약)
  const st = r.strength;
  const stBody =
    st.type === '신강'
      ? '일간(나)의 기운이 강한 편이에요(신강). 주관이 뚜렷하고 자기 주도적이라, 기운을 밖으로 써주는 일(표현·재물·성취)에서 빛납니다.'
      : st.type === '신약'
        ? '일간(나)의 기운이 여린 편이에요(신약). 혼자 밀어붙이기보다 사람·배움의 도움을 잘 활용할 때 안정되고 오래갑니다.'
        : '일간(나)의 기운이 균형을 이뤘어요(중화). 한쪽으로 치우치지 않아 상황 적응력이 좋은 편입니다.';
  blocks.push({
    id: 'strength', emoji: '💪', title: `일간의 강약 — ${st.type}`,
    body: stBody, tone: 'neutral',
  });

  // 2) 오행 균형 (지장간까지 반영)
  const dom = r.dominantElement;
  const domInfo = ELEMENT_INFO[dom];
  let elBody = `오행 중 '${dom}(${domInfo.keyword})' 기운이 가장 강해, ${domInfo.trait}이 두드러져요. `;
  const lack = r.lackingElements; // 지장간까지 봐도 진짜 없음
  const hiddenOnly = r.hiddenOnlyElements; // 표면엔 없지만 지장간에 숨음
  if (lack.length) {
    elBody += `반면 ${lack.join('·')} 기운이 사주에 전혀 없어, ${ELEMENT_INFO[lack[0]].lack} 생활 속에서 ${lack.join('·')}의 기운을 채워주면 균형이 좋아집니다. `;
  }
  if (hiddenOnly.length) {
    elBody += `${hiddenOnly.join('·')} 기운은 겉으론 안 보여도 지지(지장간) 속에 숨어 있으니, 완전히 없는 건 아니에요. `;
  }
  if (!lack.length && !hiddenOnly.length) {
    elBody += '다섯 기운이 비교적 고르게 분포해 균형이 안정적인 편이에요.';
  }
  blocks.push({
    id: 'elements', emoji: '⚖️', title: '오행의 균형',
    body: elBody.trim(), tone: lack.length ? 'caution' : 'good',
  });

  // 3) 십성 — 가장 강한 기운
  const groupCount: Record<TenGodGroup, number> = { 비겁: 0, 식상: 0, 재성: 0, 관성: 0, 인성: 0 };
  (Object.keys(r.tenGodCount) as TenGod[]).forEach((tg) => {
    groupCount[TENGOD_GROUP[tg]] += r.tenGodCount[tg];
  });
  const topGroup = (Object.keys(groupCount) as TenGodGroup[])
    .sort((a, b) => groupCount[b] - groupCount[a])[0];
  const gi = GROUP_INFO[topGroup];
  blocks.push({
    id: 'tengod', emoji: '✨', title: `가장 강한 기운 — ${topGroup} (${gi.keyword})`,
    body: gi.strong, tone: 'neutral',
  });

  // 4) 대운
  blocks.push(buildLuckBlock(r));

  // 5) 신살 요약
  if (r.stars.length) {
    blocks.push({
      id: 'stars', emoji: '🔮', title: `타고난 특별한 기운 — 신살 ${r.stars.length}개`,
      body: r.stars.map((s) => `· ${s.name}(${s.hanja}): ${s.meaning}`).join('\n'),
      tone: 'neutral',
    });
  }

  const headline = `${ilgan.symbol}을 닮은, ${ilgan.keyword}`;
  return { headline, blocks };
}
