// 오행(五行) 해석
import type { Element } from '../types';

export interface ElementInfo {
  keyword: string;
  trait: string; // 균형 시 의미
  excess: string; // 과다
  lack: string; // 부족
}

export const ELEMENT_INFO: Record<Element, ElementInfo> = {
  목: {
    keyword: '성장·인정',
    trait: '의욕적으로 뻗어나가고 인정받고 싶어 하는 추진의 기운',
    excess: '욕심과 고집이 앞서고 일을 벌이기만 할 수 있어요.',
    lack: '추진력과 자신감, 새 출발의 의욕이 약해질 수 있어요.',
  },
  화: {
    keyword: '열정·표현',
    trait: '밝게 드러내고 활발히 표현하는 정열의 기운',
    excess: '감정이 격해지고 쉽게 달아올랐다 식을 수 있어요.',
    lack: '표현력과 활력, 자기 PR이 부족해질 수 있어요.',
  },
  토: {
    keyword: '안정·신뢰',
    trait: '중심을 잡고 믿음을 주는 포용과 안정의 기운',
    excess: '변화를 거부하고 답답하게 고집부릴 수 있어요.',
    lack: '안정감과 끈기, 마무리하는 힘이 약해질 수 있어요.',
  },
  금: {
    keyword: '결단·원칙',
    trait: '분명히 끊고 원칙을 지키는 의리와 결단의 기운',
    excess: '지나치게 날카롭고 융통성이 없어질 수 있어요.',
    lack: '결단력과 마무리, 단호함이 부족해질 수 있어요.',
  },
  수: {
    keyword: '지혜·유연',
    trait: '깊이 생각하고 부드럽게 흐르는 지혜와 소통의 기운',
    excess: '생각이 너무 많아지고 우유부단해질 수 있어요.',
    lack: '융통성과 사고력, 임기응변이 약해질 수 있어요.',
  },
};

export const ELEMENT_RELATION = {
  생: { 목: '화', 화: '토', 토: '금', 금: '수', 수: '목' } as Record<Element, Element>,
  극: { 목: '토', 화: '금', 토: '수', 금: '목', 수: '화' } as Record<Element, Element>,
};
