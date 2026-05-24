import { useEffect } from "react";
import { AudiencePaths } from "../components/sections/AudiencePaths";
import { CaseStudies } from "../components/sections/CaseStudies";
import { Faq } from "../components/sections/Faq";
import { Footer } from "../components/sections/Footer";
import { Header } from "../components/sections/Header";
import { Hero } from "../components/sections/Hero";
import { Process } from "../components/sections/Process";
import { QuoteFormSection } from "../components/sections/QuoteFormSection";
import { TourTabs } from "../components/sections/TourTabs";
import { WhyTtravel } from "../components/sections/WhyTtravel";
import { I18nProvider } from "../i18n";
import { useI18n } from "../i18n/context";
import { getPublicConfig } from "../lib/lead";
import { initMetaPixel } from "../lib/tracking";

export function App() {
  useEffect(() => {
    initMetaPixel(getPublicConfig().metaPixelId);
  }, []);

  return (
    <I18nProvider>
      <DocumentLanguage />
      <Header />
      <main>
        <Hero />
        <AudiencePaths />
        <TourTabs />
        <WhyTtravel />
        <CaseStudies />
        <Process />
        <Faq />
        <QuoteFormSection />
      </main>
      <Footer />
      <MobileCta />
    </I18nProvider>
  );
}

function DocumentLanguage() {
  const { language } = useI18n();
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return null;
}

function MobileCta() {
  const { t } = useI18n();
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
      <a href="#quote" className="flex min-h-12 items-center justify-center rounded-lg bg-brand-orange px-4 py-3 text-sm font-extrabold text-white shadow-lift">
        {t.cta.quote}
      </a>
    </div>
  );
}
