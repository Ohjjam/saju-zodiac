import type { SajuResult } from '../core';
import { Card, SectionTitle } from './ui';

export function StarsPanel({ saju }: { saju: SajuResult }) {
  return (
    <Card className="p-5 sm:p-6">
      <SectionTitle emoji="🔮" sub="神煞">타고난 기운 (신살)</SectionTitle>
      {saju.stars.length === 0 ? (
        <p className="text-sm text-ink-soft">두드러지는 신살이 없는 담백한 구성이에요.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {saju.stars.map((s) => (
            <span
              key={s.key}
              title={s.meaning}
              className="inline-flex items-center gap-1 rounded-2xl bg-blossom-soft/70 px-3 py-1.5 text-sm font-medium text-night"
            >
              {s.name}
              <span className="text-xs text-ink-soft">{s.hanja}</span>
              {s.pillars.length > 0 && (
                <span className="text-[10px] text-ink-soft">
                  ({s.pillars.map((p) => ({ year: '년', month: '월', day: '일', hour: '시' }[p])).join('')})
                </span>
              )}
            </span>
          ))}
        </div>
      )}
    </Card>
  );
}
