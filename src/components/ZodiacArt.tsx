import type { ZodiacSign } from '../core';
import { cx } from '../lib/cx';

// 배경 별 (고정 위치 — 결정적)
const BG_STARS = [
  { x: 10, y: 14, r: 0.7, o: 0.5 }, { x: 22, y: 8, r: 0.5, o: 0.4 }, { x: 88, y: 12, r: 0.8, o: 0.6 },
  { x: 92, y: 30, r: 0.6, o: 0.5 }, { x: 78, y: 20, r: 0.5, o: 0.4 }, { x: 14, y: 40, r: 0.6, o: 0.45 },
  { x: 8, y: 64, r: 0.7, o: 0.5 }, { x: 18, y: 84, r: 0.8, o: 0.55 }, { x: 40, y: 90, r: 0.5, o: 0.4 },
  { x: 62, y: 88, r: 0.7, o: 0.5 }, { x: 86, y: 80, r: 0.6, o: 0.45 }, { x: 94, y: 60, r: 0.7, o: 0.55 },
  { x: 50, y: 5, r: 0.6, o: 0.45 }, { x: 33, y: 28, r: 0.4, o: 0.35 }, { x: 72, y: 44, r: 0.4, o: 0.35 },
  { x: 60, y: 70, r: 0.5, o: 0.4 },
];

export function ZodiacArt({
  sign, size = 200, className,
}: { sign: ZodiacSign; size?: number; className?: string }) {
  const sky = `sky-${sign.key}`;
  const mw = `mw-${sign.key}`;
  const clip = `clip-${sign.key}`;
  const maxR = Math.max(...sign.stars.map((s) => s.r ?? 1.8));

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={cx('select-none', className)}
      role="img"
      aria-label={`${sign.nameKo} 별자리 밤하늘`}
    >
      <defs>
        <radialGradient id={sky} cx="50%" cy="38%" r="78%">
          <stop offset="0%" stopColor="#273266" />
          <stop offset="58%" stopColor="#141a40" />
          <stop offset="100%" stopColor="#080b20" />
        </radialGradient>
        <radialGradient id={mw} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={sign.accent} stopOpacity="0.28" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <clipPath id={clip}>
          <rect x="2" y="2" width="96" height="96" rx="26" />
        </clipPath>
      </defs>

      <rect x="2" y="2" width="96" height="96" rx="26" fill={`url(#${sky})`} />

      <g clipPath={`url(#${clip})`}>
        {/* 은하수 느낌의 띠 */}
        <ellipse cx="50" cy="50" rx="76" ry="19" fill={`url(#${mw})`} transform="rotate(-28 50 50)" />

        {/* 배경 별 */}
        {BG_STARS.map((s, i) => (
          <circle key={`b-${i}`} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={s.o} />
        ))}

        {/* 별자리 연결선 */}
        {sign.lines.map(([a, b], i) => (
          <line
            key={`l-${i}`}
            x1={sign.stars[a].x} y1={sign.stars[a].y}
            x2={sign.stars[b].x} y2={sign.stars[b].y}
            stroke="#dfe6ff" strokeOpacity="0.5" strokeWidth="0.7" strokeLinecap="round"
          />
        ))}

        {/* 별자리 별 (밝기별 크기) */}
        {sign.stars.map((s, i) => {
          const rr = s.r ?? 1.8;
          const bright = rr >= maxR - 0.01;
          return (
            <g key={`s-${i}`}>
              <circle cx={s.x} cy={s.y} r={rr + 2.6} fill={sign.accent} opacity="0.16" />
              <circle cx={s.x} cy={s.y} r={rr + 1.2} fill="#fff" opacity="0.26" />
              <circle
                cx={s.x} cy={s.y} r={rr} fill="#fff"
                className={bright ? 'animate-twinkle' : undefined}
                style={bright ? { animationDelay: `${i * 0.2}s`, transformOrigin: `${s.x}px ${s.y}px` } : undefined}
              />
            </g>
          );
        })}

        {/* 별자리 기호 (은은하게) */}
        <text x="85" y="93" textAnchor="middle" fontSize="12" fill={sign.accent} opacity="0.45" fontWeight={700}>
          {sign.glyph}
        </text>
      </g>
    </svg>
  );
}
