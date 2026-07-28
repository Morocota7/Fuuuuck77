import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

export function LegalPage({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-background">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <Link to="/" className="text-sm text-ink-faint hover:text-mint transition-colors">
          ← Volver al inicio
        </Link>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-ink">{title}</h1>
        {subtitle ? <p className="mt-3 text-base text-ink-dim">{subtitle}</p> : null}
        <p className="mt-2 text-xs uppercase tracking-[0.18em] text-ink-faint">
          Última actualización: julio 2026
        </p>
        <div className="mt-12 space-y-10">{children}</div>
      </div>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink-dim [&_li]:leading-relaxed [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
