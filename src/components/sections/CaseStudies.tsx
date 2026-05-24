import { localize, caseStudies } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { Section } from "../ui/Section";

export function CaseStudies() {
  const { language, t } = useI18n();

  return (
    <Section
      id="cases"
      eyebrow={language === "vi" ? "Case study outbound" : "Outbound case studies"}
      title={language === "vi" ? "Tạo niềm tin cho đoàn công ty mà vẫn giữ cảm giác gần gũi" : "Build confidence for companies while staying approachable"}
      description={language === "vi" ? "Các chương trình outbound cần vừa vui, vừa đúng mục tiêu nội bộ, vừa dễ trình duyệt ngân sách trước ngày khởi hành." : "Company outbound trips should feel enjoyable, match internal goals and stay easy to approve before departure."}
      tone="dark"
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {caseStudies.map((item) => (
          <article key={localize(item.title, language)} className="grid overflow-hidden rounded-lg bg-white text-brand-ink shadow-soft md:grid-cols-[0.9fr_1.1fr]">
            <div className="aspect-[4/3] md:aspect-auto">
              <img src={item.image} alt={localize(item.alt, language)} className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="p-5 md:p-6">
              <p className="text-sm font-extrabold uppercase text-brand-orange">{localize(item.meta, language)}</p>
              <h3 className="mt-3 text-2xl font-extrabold">{localize(item.title, language)}</h3>
              <p className="mt-4 font-medium leading-7 text-slate-700">{localize(item.result, language)}</p>
              <p className="mt-5 rounded-lg bg-brand-sand p-3 text-xs font-bold leading-5 text-slate-700">{t.labels.placeholder} {localize(item.note, language)}</p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
