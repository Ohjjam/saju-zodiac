import type { SajuResult } from '../core';
import { ELEMENT_COLOR, ELEMENT_HANJA } from '../core';
import { Card, SectionTitle } from './ui';

const ELEMENT_EMOJI: Record<string, string> = { 목: '🌳', 화: '🔥', 토: '⛰️', 금: '⚔️', 수: '🌊' };

export function ElementChart({ saju }: { saju: SajuResult }) {
  const stats = saju.elementStats; // 표면(8글자)
  const total = stats.reduce((a, s) => a + s.count, 0) || 1;
  const r = 42;
  const circ = 2 * Math.PI * r;
  let acc = 0;

  return (
    <Card className="p-5 sm:p-6">
      <SectionTitle emoji="⚖️" sub="五行">오행 밸런스</SectionTitle>
      <div className="flex items-center gap-5">
        <div className="relative shrink-0">
          <svg viewBox="0 0 100 100" className="h-32 w-32 -rotate-90">
            <circle cx="50" cy="50" r={r} fill="none" stroke="#EFEAF6" strokeWidth="13" />
            {stats.map((s) => {
              if (!s.count) return null;
              const len = (s.count / total) * circ;
              const seg = (
                <circle
                  key={s.element}
                  cx="50" cy="50" r={r} fill="none"
                  stroke={ELEMENT_COLOR[s.element]} strokeWidth="13"
                  strokeDasharray={`${len} ${circ - len}`}
                  strokeDashoffset={-acc}
                />
              );
              acc += len;
              return seg;
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl">{ELEMENT_EMOJI[saju.dominantElement]}</span>
            <span className="font-round text-sm text-night">{saju.dominantElement} 강함</span>
          </div>
        </div>

        <ul className="flex-1 space-y-1.5">
          {stats.map((s) => {
            const lacking = saju.lackingElements.includes(s.element);
            const hidden = saju.hiddenOnlyElements.includes(s.element);
            return (
              <li key={s.element} className="flex items-center gap-2 text-sm">
                <span className="inline-block h-3 w-3 rounded-full" style={{ background: ELEMENT_COLOR[s.element] }} />
                <span className="w-12 text-ink">{s.element}({ELEMENT_HANJA[s.element]})</span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-night-mist">
                  <div className="h-full rounded-full" style={{ width: `${s.percent}%`, background: ELEMENT_COLOR[s.element] }} />
                </div>
                <span className="w-5 text-right text-ink-soft">{s.count}</span>
                {lacking && <span className="w-12 text-xs text-blossom">없음</span>}
                {!lacking && hidden && <span className="w-12 text-xs text-mint">지장간</span>}
                {!lacking && !hidden && <span className="w-12" />}
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-3 border-t border-night-mist/60 pt-2 text-center text-xs text-ink-soft">
        지장간까지 포함한 전체 기운 ·{' '}
        {saju.elementStatsHidden.map((s) => (
          <span key={s.element} style={{ color: ELEMENT_COLOR[s.element] }} className="font-medium">
            {s.element}{s.count}{' '}
          </span>
        ))}
      </p>
    </Card>
  );
}
