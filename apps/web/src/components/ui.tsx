import React from 'react';

export function Card({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-[#E2E8F0] bg-white shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'warm';
}) {
  const styles = {
    primary: 'bg-[#52796F] text-white hover:bg-[#43655C]',
    secondary: 'bg-[#A4C3B2]/30 text-[#1E293B] hover:bg-[#A4C3B2]/50',
    outline: 'border border-[#E2E8F0] bg-white text-[#1E293B] hover:bg-slate-50',
    warm: 'bg-[#F6BD60] text-[#1E293B] hover:bg-[#eab050]',
  }[variant];

  return (
    <button
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function Badge({
  children,
  active = false,
  className = '',
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const base = active
    ? 'bg-[#52796F] text-white border-[#52796F]'
    : 'bg-[#A4C3B2]/20 text-[#52796F] border-[#A4C3B2]/40 hover:bg-[#A4C3B2]/35';

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex cursor-pointer items-center rounded-full border px-3 py-1 text-xs font-medium transition ${base} ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${base} ${className}`}
    >
      {children}
    </span>
  );
}

export function Progress({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
      <div
        className="h-full rounded-full bg-[#6B9080] transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
