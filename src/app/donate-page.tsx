import { useTranslation } from "react-i18next";
import { FooterBar } from "./footer-bar";
import { HeaderBar } from "./header-bar";
import { PageHeader } from "./page-header";
import { getPagePath, PageMeta } from "./page-meta";
import { regions } from "./regions";
import { ShirtBanner } from "./shirt-banner";
import { TrailparkDetail } from "./trailpark";
import { useLocale } from "./use-locale";
import { useValidPage } from "./use-valid-page";

// A card with a transparent bank account, which the page mentions.
const example = regions[0].trailparks.find(({ slug }) => slug === "korenov")!;

const tips = ["app", "noApp", "recipient", "check"];

export const DonatePage = () => {
  const { t } = useTranslation();
  const locale = useLocale();

  useValidPage();

  return (
    <>
      <PageMeta path="jak-prispet" title={t("meta.donateTitle")} />
      <HeaderBar />
      <main>
        <PageHeader title={t("titles.donate")}>
          <p>{t("donate.intro")}</p>
        </PageHeader>

        <div className="content gutter">
          <h2>{t("donate.title")}</h2>
          <p className="lead">{t("donate.example", { name: example.name })}</p>
          <div className="card cardStandalone">
            <TrailparkDetail trailpark={example} />
          </div>

          <div className="tips">
            {tips.map((tip) => (
              <section key={tip}>
                <h3>{t(`donate.${tip}.title`)}</h3>
                <p>{t(`donate.${tip}.text`)}</p>
              </section>
            ))}
          </div>

          <p className="arrowLinkRow">
            <a className="arrowLink" href={`${getPagePath(locale, "")}#oblasti`}>
              {t("donate.chooseTrailpark")}
            </a>
          </p>

          <section className="support">
            <h2>{t("titles.support")}</h2>
            <ShirtBanner variant="donate" />
          </section>
        </div>
      </main>
      <FooterBar />
    </>
  );
};
