import { I18nextProvider } from "react-i18next";
import { Outlet } from "react-router";
import { ErrorBoundary } from "./error-boundary";
import { i18nByLocale } from "./i18n";
import { useLocale } from "./use-locale";

/** Keeps texts in the language of the URL. */
export const LocaleLayout = () => (
  <I18nextProvider i18n={i18nByLocale[useLocale()]}>
    <ErrorBoundary>
      <Outlet />
    </ErrorBoundary>
  </I18nextProvider>
);
