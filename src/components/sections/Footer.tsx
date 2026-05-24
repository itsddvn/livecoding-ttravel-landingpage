import { Facebook, Phone } from "lucide-react";
import { brand } from "../../content/landing";
import { useI18n } from "../../i18n/context";
import { getPublicConfig } from "../../lib/lead";
import { ButtonLink } from "../ui/Button";

export function Footer() {
  const { language, t } = useI18n();
  const { facebookUrl, zaloUrl, phone } = getPublicConfig();

  return (
    <footer className="bg-slate-950 px-4 py-10 pb-28 text-white sm:px-6 md:pb-10 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-yellow font-sans text-xl font-extrabold text-brand-ink">T</span>
            <span className="font-display text-xl font-extrabold">{brand.name}</span>
          </div>
          <p className="mt-4 max-w-2xl text-sm font-medium leading-6 text-white/70">
            {language === "vi"
              ? "Ttravel tư vấn tour Châu Á cho gia đình, cặp đôi và doanh nghiệp. Thông tin pháp lý, giấy phép lữ hành và ảnh đoàn thực tế cần được bổ sung trước khi chạy quảng cáo quy mô lớn."
              : "Ttravel consults Asia tours for families, couples and companies. Legal details, travel license information and real group photos should be added before major ad campaigns."}
          </p>
          <p className="mt-4 text-sm font-medium text-white/60">© 2026 {brand.name}. {brand.domain}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <ButtonLink href={facebookUrl} target="_blank" rel="noopener noreferrer" variant="secondary">
            <Facebook className="h-4 w-4" aria-hidden="true" />
            {t.cta.facebook}
          </ButtonLink>
          <ButtonLink href={zaloUrl} target="_blank" rel="noopener noreferrer" variant="primary">
            {t.cta.zalo}
          </ButtonLink>
          <ButtonLink href={`tel:${phone}`} variant="secondary">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t.cta.call}
          </ButtonLink>
        </div>
      </div>
    </footer>
  );
}
