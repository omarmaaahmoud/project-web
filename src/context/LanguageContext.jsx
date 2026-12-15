import { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS } from "../data/translations";

const LANG_KEY = "fixed_society_lang";
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === "en" || saved === "ar" ? saved : "ar";
  });

  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title =
      lang === "ar"
        ? "FIXED Society | بوابة المجتمع الطلابي"
        : "FIXED Society | University Club Portal";
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  const t = (key) => {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.ar;
    return dict[key] ?? TRANSLATIONS.en[key] ?? key;
  };

  const pick = (item, field) => {
    if (!item) return "";
    if (lang === "ar" && item[`${field}Ar`] !== undefined) {
      return item[`${field}Ar`];
    }
    return item[field];
  };

  return (
    <LanguageContext.Provider
      value={{ lang, isAr: lang === "ar", setLang, toggleLanguage, t, pick }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
