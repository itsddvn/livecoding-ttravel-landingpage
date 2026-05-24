import { ArrowRight } from "lucide-react";
import { audiencePaths, localize } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { ButtonLink } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Section } from "../ui/Section";

export function AudiencePaths() {
  const { language, t } = useI18n();

  return (
    <Section
      id="paths"
      eyebrow={language === "vi" ? "Hai hướng tư vấn" : "Two consultation paths"}
      title={language === "vi" ? "Đi đúng nhu cầu ngay từ tin nhắn đầu tiên" : "Match the right travel need from the first message"}
      description={language === "vi" ? "Ttravel tách rõ gia đình/cặp đôi và doanh nghiệp để lịch trình, ngân sách và cách phục vụ không bị lẫn." : "Ttravel separates family/couple and company travel needs so itinerary, budget and service style stay clear."}
      tone="light"
    >
      <div className="grid gap-5 md:grid-cols-2">
        {audiencePaths.map((path) => (
          <article key={path.id} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lift md:p-7">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${path.id === "business" ? "bg-brand-blue text-white" : "bg-brand-yellow text-brand-ink"}`}>
              <Icon name={path.icon} className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-2xl font-extrabold text-brand-ink">{localize(path.title, language)}</h3>
            <p className="mt-3 font-medium leading-7 text-slate-700">{localize(path.description, language)}</p>
            <ul className="mt-5 grid gap-3">
              {path.bullets.map((bullet) => (
                <li key={localize(bullet, language)} className="flex gap-3 text-sm font-bold leading-6 text-slate-700">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-teal" />
                  {localize(bullet, language)}
                </li>
              ))}
            </ul>
            <ButtonLink href="#quote" className="mt-6" variant={path.id === "business" ? "dark" : "primary"}>
              {t.cta.quote}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </article>
        ))}
      </div>
    </Section>
  );
}
