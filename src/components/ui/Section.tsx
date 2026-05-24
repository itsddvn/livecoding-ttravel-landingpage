import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  tone = "light",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: ReactNode;
  tone?: "light" | "sand" | "dark";
}) {
  const toneClass =
    tone === "dark"
      ? "bg-brand-ink text-white"
      : tone === "sand"
        ? "bg-brand-sand"
        : "bg-white";
  return (
    <section id={id} className={`${toneClass} section-py scroll-mt-24`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || description) && (
          <div className="mb-10 max-w-3xl">
            {eyebrow && <p className="text-sm font-extrabold uppercase text-brand-orange">{eyebrow}</p>}
            {title && <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-current md:text-5xl">{title}</h2>}
            {description && <p className="mt-4 text-base font-medium leading-7 text-current/72 md:text-lg">{description}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
