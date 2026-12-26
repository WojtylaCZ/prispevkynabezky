import { createInstance } from "i18next";
import cs from "../assets/locales/cs/translation.json";
import en from "../assets/locales/en/translation.json";

export const fallbackLocale = "cs";
export const supportedLocales = ["cs", "en"];

const createI18n = (locale: string, translation: object) => {
  const i18n = createInstance();
  i18n.init({
    lng: locale,
    initAsync: false, // texts are bundled, so they are ready for the first render
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    },
    resources: { [locale]: { translation } },
  });
  return i18n;
};

/** One instance per language, LocaleLayout picks one by the URL. */
export const i18nByLocale: Record<string, ReturnType<typeof createI18n>> = {
  cs: createI18n("cs", cs),
  en: createI18n("en", en),
};
