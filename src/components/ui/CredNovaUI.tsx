import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

export function Card({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`bg-white border border-[#E6E2DD] rounded-[24px] p-6 transition-transform duration-150 hover:-translate-y-0.5 ${className}`}
      style={{ boxShadow: "var(--cn-shadow)", ...style }}
    >
      {children}
    </div>
  );
}

export function GlassCard({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`cn-glass-card p-6 ${className}`} style={style}>
      {children}
    </div>
  );
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-full text-[14px] font-medium transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#14110F]/40";
  const variants = {
    primary: "bg-[#14110F] text-white border-none hover:-translate-y-0.5",
    secondary: "bg-white text-[#14110F] border border-[#E6E2DD] hover:bg-[#EFEDEA]/60",
    ghost: "bg-transparent text-[#14110F] border-none hover:bg-black/5",
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

export function Pill({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "positive" | "negative" | "peach";
  className?: string;
}) {
  const tones = {
    neutral: "bg-[#EFEDEA] text-[#14110F]",
    positive: "bg-[#16A34A]/15 text-[#15803D]",
    negative: "bg-[#DC2626]/15 text-[#DC2626]",
    peach: "bg-[#FFC4A3]/40 text-[#9A3412]",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[12px] font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}

export function StatTile({
  label,
  value,
  className = "",
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`p-3.5 rounded-2xl bg-[#EFEDEA]/60 border border-[#E6E2DD] ${className}`}>
      <div className="text-[11px] text-[#7A7570]">{label}</div>
      <div className="cn-display text-2xl font-bold text-[#14110F] tabular-nums mt-0.5">{value}</div>
    </div>
  );
}

export function ListRow({
  label,
  value,
  onClick,
}: {
  label: string;
  value: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 border-b border-[#E6E2DD] last:border-0 text-[14px]">
      <span className="text-[#7A7570] truncate">{label}</span>
      <div className="flex items-center gap-2 shrink-0">
        <span className="font-medium text-[#14110F] tabular-nums">{value}</span>
        {onClick && (
          <button
            type="button"
            onClick={onClick}
            aria-label={`Open ${label}`}
            className="w-7 h-7 rounded-full border border-[#E6E2DD] bg-white flex items-center justify-center text-[#14110F] hover:bg-[#EFEDEA] cursor-pointer"
          >
            <ArrowUpRight size={13} />
          </button>
        )}
      </div>
    </div>
  );
}

export function GiantScore({
  score,
  band,
  onNewApplication,
}: {
  score: number;
  band: string;
  onNewApplication: () => void;
}) {
  const pct = Math.max(0, Math.min(100, ((score - 300) / 600) * 100));
  const tone = band.startsWith("A") ? "positive" : band === "B" ? "peach" : "negative";

  return (
    <Card>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[#7A7570]">Model credit score</span>
        <Pill tone={tone}>Band {band}</Pill>
      </div>
      <div
        className="cn-display font-medium leading-none mt-2 tabular-nums text-[#14110F]"
        style={{ fontSize: "clamp(96px, 10vw, 160px)" }}
      >
        {score}
      </div>
      <div className="mt-4">
        <div className="relative h-[6px] rounded-full bg-[#E6E2DD]">
          <div className="h-full rounded-full bg-[#14110F]" style={{ width: `${pct}%` }} />
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#14110F] border-2 border-white shadow"
            style={{ left: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between text-[11px] text-[#7A7570] mt-1.5">
          <span>300</span>
          <span>900</span>
        </div>
      </div>
      <Button variant="primary" className="w-full mt-6" onClick={onNewApplication}>
        <Sparkles size={15} />
        Start new application
      </Button>
    </Card>
  );
}

export function ChartCard({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <div className="flex items-baseline justify-between gap-2 mb-4">
        <h3 className="text-[16px] font-semibold text-[#14110F] m-0">{title}</h3>
        {subtitle && <span className="text-xs text-[#7A7570]">{subtitle}</span>}
      </div>
      {children}
    </Card>
  );
}

