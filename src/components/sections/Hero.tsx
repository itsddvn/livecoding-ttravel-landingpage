import { ArrowRight, MessageCircle } from "lucide-react";
import { hero, localize } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { getPublicConfig } from "../../lib/lead";
import { trackEvent } from "../../lib/tracking";
import { ButtonLink } from "../ui/Button";

export function Hero() {
  const { language, t } = useI18n();
  const { facebookUrl } = getPublicConfig();

  return (
    <section className="relative overflow-hidden bg-brand-cloud">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" aria-hidden="true" />
      <div className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-14">
        <div className="relative z-10">
          <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-extrabold uppercase text-brand-blue shadow-sm ring-1 ring-slate-200">
            {localize(hero.eyebrow, language)}
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-tight text-brand-ink md:text-6xl">
            {localize(hero.title, language)}
          </h1>
          <p className="mt-5 max-w-2xl text-lg font-medium leading-8 text-slate-700">{localize(hero.description, language)}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#quote" onClick={() => trackEvent("ClickHeroQuote")}>
              {t.cta.quote}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href={facebookUrl} target="_blank" rel="noopener noreferrer" variant="secondary" onClick={() => trackEvent("ClickHeroFacebook")}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {t.cta.facebook}
            </ButtonLink>
          </div>
          <dl className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            {hero.stats.map((stat) => (
              <div key={stat.value} className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
                <dt className="text-2xl font-extrabold text-brand-blue">{stat.value}</dt>
                <dd className="mt-1 text-xs font-bold leading-5 text-slate-600">{localize(stat.label, language)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative h-[420px] overflow-hidden rounded-lg shadow-soft lg:h-[600px]">
          <img src={hero.image.src} alt={localize(hero.image.alt, language)} className="h-full w-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />
          <div className="absolute left-4 top-4 rounded-lg bg-brand-yellow px-4 py-3 text-sm font-extrabold text-brand-ink shadow-lg">
            {language === "vi" ? "Năng lượng mới cho mỗi chuyến đi" : "Fresh energy for every trip"}
          </div>
          <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-white/95 p-4 backdrop-blur">
            <p className="text-sm font-extrabold uppercase text-brand-orange">Asia outbound</p>
            <p className="mt-2 text-lg font-extrabold text-brand-ink">{language === "vi" ? "Lịch trình có cảm xúc, báo giá có cơ sở." : "Memorable routes, grounded quotations."}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
