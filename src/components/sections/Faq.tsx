import { faq, localize } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { Accordion } from "../ui/Accordion";
import { Section } from "../ui/Section";

export function Faq() {
  const { language } = useI18n();

  return (
    <Section
      id="faq"
      eyebrow={language === "vi" ? "Câu hỏi thường gặp" : "Frequently asked questions"}
      title={language === "vi" ? "Giảm băn khoăn trước khi gửi yêu cầu tư vấn" : "Answer key questions before sending a request"}
      description={language === "vi" ? "Nếu bạn cần thông tin sâu hơn về visa, lịch thanh toán hoặc điều kiện đổi hủy, hãy gửi yêu cầu để Ttravel tư vấn theo điểm đến cụ thể." : "For deeper details on visas, payment schedule or cancellation terms, send a request and Ttravel will advise by destination."}
    >
      <Accordion items={faq.map((item) => ({ question: localize(item.q, language), answer: localize(item.a, language) }))} />
    </Section>
  );
}
