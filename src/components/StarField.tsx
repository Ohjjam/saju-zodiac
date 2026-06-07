// 배경 별 반짝임 레이어 (고정 위치 — 결정적)
const DOTS = [
  { x: 6, y: 12, s: 4, d: 0 }, { x: 18, y: 30, s: 3, d: 0.6 },
  { x: 12, y: 60, s: 5, d: 1.2 }, { x: 24, y: 80, s: 3, d: 0.3 },
  { x: 33, y: 18, s: 4, d: 1.5 }, { x: 44, y: 8, s: 3, d: 0.9 },
  { x: 52, y: 26, s: 5, d: 0.2 }, { x: 63, y: 14, s: 3, d: 1.1 },
  { x: 74, y: 22, s: 4, d: 0.5 }, { x: 86, y: 10, s: 3, d: 1.4 },
  { x: 92, y: 34, s: 5, d: 0.7 }, { x: 88, y: 58, s: 3, d: 0.1 },
  { x: 95, y: 78, s: 4, d: 1.3 }, { x: 80, y: 86, s: 3, d: 0.8 },
  { x: 68, y: 72, s: 4, d: 0.4 }, { x: 56, y: 90, s: 3, d: 1.0 },
  { x: 40, y: 68, s: 5, d: 0.6 }, { x: 30, y: 50, s: 3, d: 1.6 },
  { x: 50, y: 50, s: 3, d: 0.35 }, { x: 70, y: 44, s: 4, d: 1.25 },
];

export function StarField() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {DOTS.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-star animate-twinkle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.s,
            height: p.s,
            animationDelay: `${p.d}s`,
            boxShadow: '0 0 6px rgba(255,201,77,0.8)',
          }}
        />
      ))}
    </div>
  );
}
