import { localize, valueProps } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { Icon } from "../ui/Icon";
import { Section } from "../ui/Section";

export function WhyTtravel() {
  const { language } = useI18n();

  return (
    <Section
      id="why"
      eyebrow={language === "vi" ? "Vì sao chọn Ttravel" : "Why choose Ttravel"}
      title={language === "vi" ? "Ấm áp như tư vấn người quen, rõ ràng như làm việc với đối tác" : "Warm like a trusted advisor, clear like a business partner"}
      description={language === "vi" ? "Bạn nhận được tư vấn gần gũi, lịch trình có nhịp nghỉ hợp lý và cách điều phối rõ ràng cho từng kiểu đoàn." : "You get friendly consultation, comfortable pacing and clear coordination for every group style."}
      tone="sand"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {valueProps.map((item) => (
          <article key={localize(item.title, language)} className="rounded-lg border border-teal-100 bg-white p-5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-teal text-white">
              <Icon name={item.icon} className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-brand-ink">{localize(item.title, language)}</h3>
            <p className="mt-3 text-sm font-medium leading-6 text-slate-700">{localize(item.text, language)}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
