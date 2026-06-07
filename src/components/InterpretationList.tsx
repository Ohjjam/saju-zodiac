import type { InterpretationBlock, Tone } from '../core';
import { cx } from '../lib/cx';
import { Card, SectionTitle } from './ui';

const TONE_STYLE: Record<Tone, string> = {
  good: 'border-mint/60 bg-mint-soft/40',
  neutral: 'border-night-mist bg-white/70',
  caution: 'border-blossom/50 bg-blossom-soft/40',
};

export function InterpretationList({
  title, emoji, headline, blocks,
}: { title: string; emoji: string; headline: string; blocks: InterpretationBlock[] }) {
  return (
    <Card className="p-5 sm:p-6">
      <SectionTitle emoji={emoji} sub={headline}>{title}</SectionTitle>
      <div className="space-y-3">
        {blocks.map((b) => (
          <div key={b.id} className={cx('rounded-2xl border p-4', TONE_STYLE[b.tone])}>
            <div className="mb-1.5 flex items-center gap-2 font-round text-[15px] text-night">
              {b.emoji && <span>{b.emoji}</span>}
              <span>{b.title}</span>
            </div>
            <p className="whitespace-pre-line text-sm leading-relaxed text-ink">{b.body}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
