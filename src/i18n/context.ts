import { createContext, useContext } from "react";
import { ui, type Language } from "./translations";

export type I18nContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (typeof ui)[Language];
};

export const I18nContext = createContext<I18nContextValue | null>(null);

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return value;
}
