import type { ZodiacSign } from './types';
import type { ZodiacInterpretation, InterpretationBlock } from '../types';
import { getZodiacByKey } from './engine';

export function interpretZodiac(z: ZodiacSign): ZodiacInterpretation {
  const blocks: InterpretationBlock[] = [
    {
      id: 'about', emoji: z.glyph, title: `${z.nameKo} — ${z.oneLiner}`,
      body: z.description, tone: 'neutral',
    },
    {
      id: 'keywords', emoji: '🏷️', title: '핵심 키워드',
      body: z.traits.join(' · '), tone: 'neutral',
    },
    {
      id: 'strength', emoji: '💪', title: '강점',
      body: z.strengths.join(' · '), tone: 'good',
    },
    {
      id: 'caution', emoji: '🌧️', title: '주의할 점',
      body: z.cautions.join(' · '), tone: 'caution',
    },
    {
      id: 'love', emoji: '💕', title: '연애 스타일',
      body: z.loveStyle, tone: 'neutral',
    },
    {
      id: 'match', emoji: '🤝', title: '잘 맞는 별자리',
      body: z.bestMatches.map((k) => `${getZodiacByKey(k).glyph} ${getZodiacByKey(k).nameKo}`).join('   '),
      tone: 'good',
    },
  ];
  const headline = `${z.element}의 기운을 가진 ${z.modality}형 ${z.symbolKo}`;
  return { headline, blocks };
}
