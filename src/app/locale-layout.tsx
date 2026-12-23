import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";
import { useLocale } from "./use-locale";

/** Keeps texts in the language of the URL, also after the browser's back and forward buttons. */
export const LocaleLayout = () => {
  const { i18n } = useTranslation();
  const locale = useLocale();

  useEffect(() => {
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
    }
  }, [i18n, locale]);

  return <Outlet />;
};
