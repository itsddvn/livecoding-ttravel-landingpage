import { useMemo, useState, type ReactNode } from "react";
import { I18nContext } from "./context";
import { ui, type Language } from "./translations";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("vi");
  const value = useMemo(() => ({ language, setLanguage, t: ui[language] }), [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
