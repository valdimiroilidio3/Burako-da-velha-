import type { ReactNode } from "react";

type Tone = "neutral" | "ember" | "warning" | "danger" | "info";

const tones: Record<Tone, string> = {
  neutral: "border-warmwhite/15 text-warmwhite/65 bg-warmwhite/5",
  ember: "border-ember/40 text-ember bg-ember/10",
  warning: "border-ember-300/40 text-ember-200 bg-ember-500/10",
  danger: "border-darkred-300/50 text-darkred-300 bg-darkred/15",
  info: "border-deepblue-300/40 text-deepblue-300 bg-deepblue/20",
};

export function Tag({
  children,
  tone = "neutral",
  className = "",
  icon,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6rem] font-medium uppercase tracking-[0.14em] ${tones[tone]} ${className}`}
    >
      {icon}
      {children}
    </span>
  );
}
