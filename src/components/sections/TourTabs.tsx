import { ArrowRight } from "lucide-react";
import { useMemo, useState } from "react";
import { localize, tourCategories, tours, type TourCategoryId } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { trackEvent } from "../../lib/tracking";
import { ButtonLink } from "../ui/Button";
import { Section } from "../ui/Section";

export function TourTabs() {
  const { language, t } = useI18n();
  const [active, setActive] = useState<TourCategoryId>("southeast");
  const visibleTours = useMemo(() => tours.filter((tour) => tour.category === active), [active]);

  return (
    <Section
      id="tours"
      eyebrow={language === "vi" ? "Tour Châu Á nổi bật" : "Featured Asia tours"}
      title={language === "vi" ? "Tham khảo điểm đến và khoảng giá trước khi trao đổi chi tiết" : "Review destinations and reference pricing before detailed consultation"}
      description={language === "vi" ? "Giá dưới đây là giá tham khảo để định hình ngân sách. Báo giá chính thức phụ thuộc thời điểm, hãng bay, hạng khách sạn và số lượng khách." : "Prices below are references for budget framing. Official quotation depends on timing, airline, hotel class and group size."}
      tone="light"
    >
      <div className="mb-7 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label={language === "vi" ? "Nhóm điểm đến" : "Destination groups"}>
        {tourCategories.map((category) => {
          const selected = active === category.id;
          return (
            <button
              key={category.id}
              role="tab"
              aria-selected={selected}
              className={`min-h-12 shrink-0 cursor-pointer rounded-lg px-4 py-3 text-sm font-extrabold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 ${
                selected ? "bg-brand-blue text-white shadow-lift" : "bg-brand-sand text-brand-ink hover:bg-teal-100"
              }`}
              onClick={() => setActive(category.id)}
            >
              {localize(category.label, language)}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visibleTours.map((tour) => (
          <article key={localize(tour.title, language)} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lift">
            <div className="aspect-[4/3] overflow-hidden bg-slate-100">
              <img src={tour.image} alt={localize(tour.alt, language)} className="h-full w-full object-cover transition duration-300 hover:scale-[1.03]" loading="lazy" />
            </div>
            <div className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-xl font-extrabold text-brand-ink">{localize(tour.title, language)}</h3>
                <p className="rounded-lg bg-brand-yellow px-3 py-2 text-sm font-extrabold text-brand-ink">
                  {t.labels.from} {localize(tour.price, language)}
                </p>
              </div>
              <p className="mt-2 text-sm font-extrabold uppercase text-brand-teal">
                {t.labels.duration}: {localize(tour.duration, language)}
              </p>
              <ul className="mt-4 grid gap-2">
                {tour.highlights.map((highlight) => (
                  <li key={localize(highlight, language)} className="flex gap-3 text-sm font-medium leading-6 text-slate-700">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                    {localize(highlight, language)}
                  </li>
                ))}
              </ul>
              <ButtonLink href="#quote" className="mt-5 w-full" variant="secondary" onClick={() => trackEvent("ClickTourQuote", { tour: localize(tour.title, language) })}>
                {t.cta.tourQuote}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
