import type { ReactNode, CSSProperties } from 'react';
import { cx } from '../lib/cx';

export function Card({
  className, children, style,
}: { className?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      className={cx(
        'rounded-3xl border border-white/70 bg-white/85 shadow-card backdrop-blur-sm',
        className,
      )}
      style={style}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  emoji, children, sub,
}: { emoji?: string; children: ReactNode; sub?: string }) {
  return (
    <div className="mb-4 flex items-baseline gap-2">
      {emoji && <span className="text-xl leading-none">{emoji}</span>}
      <h2 className="font-round text-lg text-night">{children}</h2>
      {sub && <span className="text-xs text-ink-soft">{sub}</span>}
    </div>
  );
}

export function Chip({
  children, color, className, soft = true,
}: { children: ReactNode; color?: string; className?: string; soft?: boolean }) {
  const style: CSSProperties | undefined = color
    ? soft
      ? { backgroundColor: `${color}22`, color }
      : { backgroundColor: color, color: '#fff' }
    : undefined;
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium',
        !color && 'bg-night-mist text-night',
        className,
      )}
      style={style}
    >
      {children}
    </span>
  );
}

interface SegOption<T extends string> {
  value: T;
  label: ReactNode;
}

export function Segmented<T extends string>({
  options, value, onChange, ariaLabel,
}: {
  options: SegOption<T>[];
  value: T;
  onChange: (v: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className="inline-flex rounded-2xl bg-night-mist p-1"
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cx(
              'rounded-xl px-4 py-2 text-sm font-medium transition-all',
              active
                ? 'bg-white text-night shadow-soft'
                : 'text-ink-soft hover:text-night',
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Field({
  label, children, hint,
}: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-ink-soft">{label}</span>
      {children}
      {hint && <span className="text-xs text-ink-soft/80">{hint}</span>}
    </label>
  );
}

export function Select({
  value, onChange, children, className, ariaLabel,
}: {
  value: string | number;
  onChange: (v: string) => void;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <select
      aria-label={ariaLabel}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cx(
        'rounded-2xl border border-night-mist bg-white px-3 py-2.5 text-sm text-ink',
        'outline-none transition focus:border-night-soft focus:ring-2 focus:ring-night-soft/30',
        className,
      )}
    >
      {children}
    </select>
  );
}

export function PrimaryButton({
  children, onClick, type = 'button', className,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={cx(
        'rounded-2xl bg-gradient-to-r from-night to-night-soft px-6 py-3 font-round text-base text-white',
        'shadow-soft transition hover:brightness-110 active:scale-[0.98]',
        className,
      )}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children, onClick, className,
}: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cx(
        'rounded-2xl border border-night-mist bg-white px-5 py-3 text-sm font-medium text-night',
        'transition hover:bg-night-mist/50 active:scale-[0.98]',
        className,
      )}
    >
      {children}
    </button>
  );
}
