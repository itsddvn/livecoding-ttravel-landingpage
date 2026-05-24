import { localize, processSteps } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { Icon } from "../ui/Icon";
import { Section } from "../ui/Section";

export function Process() {
  const { language } = useI18n();

  return (
    <Section
      eyebrow={language === "vi" ? "Quy trình tư vấn" : "Consultation process"}
      title={language === "vi" ? "Từ nhu cầu ban đầu đến ngày khởi hành" : "From first request to departure day"}
      description={language === "vi" ? "Quy trình gọn để khách lẻ dễ hiểu và doanh nghiệp dễ trình duyệt nội bộ." : "A simple process for private travelers to understand and companies to approve internally."}
      tone="sand"
    >
      <div className="grid gap-4 md:grid-cols-5">
        {processSteps.map((step, index) => (
          <article key={localize(step.title, language)} className="relative rounded-lg border border-teal-100 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-yellow text-sm font-extrabold text-brand-ink">{index + 1}</span>
              <Icon name={step.icon} className="h-5 w-5 text-brand-blue" />
            </div>
            <h3 className="mt-4 text-base font-extrabold text-brand-ink">{localize(step.title, language)}</h3>
            <p className="mt-2 text-sm font-medium leading-6 text-slate-700">{localize(step.text, language)}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
