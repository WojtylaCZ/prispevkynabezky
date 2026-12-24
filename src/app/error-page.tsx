import { useTranslation } from "react-i18next";
import { FooterBar } from "./footer-bar";
import { HeaderBar } from "./header-bar";
import { PageHeader } from "./page-header";
import { getPagePath } from "./page-meta";
import { useLocale } from "./use-locale";

export const ErrorPage = () => {
  const { t } = useTranslation();
  const locale = useLocale();

  return (
    <>
      <HeaderBar isErrorPage />
      <main>
        <PageHeader title={t("titles.error")} isGray>
          <p>{t("text.error")}</p>
          <a className="arrowLink" href={getPagePath(locale, "")}>
            {t("titles.jumpHome")}
          </a>
        </PageHeader>
      </main>
      <FooterBar />
    </>
  );
};
