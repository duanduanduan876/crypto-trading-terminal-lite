import type { ReactNode } from "react";

type PanelProps = {
  title?: string;
  children: ReactNode;
  className?: string;
};

export function Panel({ title, children, className = "" }: PanelProps) {
  return (
    <section className={`rounded-xl border border-slate-800 bg-[#0b111c] p-4 ${className}`}>
      {title ? (
        <h2 className="mb-4 text-sm font-semibold text-slate-300">{title}</h2>
      ) : null}
      {children}
    </section>
  );
}
