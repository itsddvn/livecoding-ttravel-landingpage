import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { brand } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { languages, type Language } from "../../i18n/translations";
import { getPublicConfig } from "../../lib/lead";
import { trackEvent } from "../../lib/tracking";
import { ButtonLink } from "../ui/Button";

const navKeys = ["paths", "tours", "why", "cases", "faq"] as const;

export function Header() {
  const { t, language, setLanguage } = useI18n();
  const [open, setOpen] = useState(false);
  const { phone } = getPublicConfig();

  const nav = navKeys.map((key) => ({ href: `#${key}`, label: t.nav[key] }));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex min-h-11 items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/25">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-blue font-sans text-xl font-extrabold text-white shadow-lift">T</span>
          <span className="font-display text-xl font-extrabold text-brand-ink">{brand.name}</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="rounded-lg px-3 py-2 text-sm font-bold text-slate-700 transition hover:bg-brand-cloud hover:text-brand-blue focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <ButtonLink href={`tel:${phone}`} variant="secondary" onClick={() => trackEvent("ClickCallHeader")} aria-label={t.cta.call}>
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t.cta.call}
          </ButtonLink>
          <ButtonLink href="#quote">{t.nav.quote}</ButtonLink>
        </div>

        <button
          className="grid min-h-11 min-w-11 place-items-center rounded-lg text-brand-ink transition hover:bg-brand-cloud focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? t.labels.closeMenu : t.labels.openMenu}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 md:hidden">
          <nav className="grid gap-1 py-3" aria-label="Mobile navigation">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-bold text-slate-700 hover:bg-brand-cloud">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-2">
            <LanguageToggle language={language} setLanguage={setLanguage} />
            <ButtonLink href="#quote" className="flex-1" onClick={() => setOpen(false)}>
              {t.nav.quote}
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}

function LanguageToggle({ language, setLanguage }: { language: Language; setLanguage: (language: Language) => void }) {
  return (
    <div className="flex rounded-lg border border-slate-200 bg-white p-1" aria-label="Language switcher">
      {(Object.keys(languages) as Language[]).map((item) => (
        <button
          key={item}
          className={`min-h-9 min-w-11 rounded-md px-3 text-sm font-extrabold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 ${
            language === item ? "bg-brand-blue text-white" : "text-slate-600 hover:bg-brand-cloud"
          }`}
          onClick={() => setLanguage(item)}
        >
          {languages[item]}
        </button>
      ))}
    </div>
  );
}
