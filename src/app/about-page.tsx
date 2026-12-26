import { Trans, useTranslation } from "react-i18next";
import LogoCCcz from "../assets/img/logo-cccz-cropped.png";
import LogoKZScz from "../assets/img/logo-kzscz.png";
import { ExternalLink } from "./external-link";
import { authorUrl, FooterBar } from "./footer-bar";
import { HeaderBar } from "./header-bar";
import { PageHeader } from "./page-header";
import { PageMeta } from "./page-meta";
import { ShirtBanner } from "./shirt-banner";
import { useValidPage } from "./use-valid-page";

export const AboutPage = () => {
  const { t } = useTranslation();

  useValidPage();

  return (
    <>
      <PageMeta path="o-webu" title={`${t("titles.about")} | PříspěvkyNaBěžky.cz`} />
      <HeaderBar />
      <main>
        <PageHeader title={t("titles.about")}>
          <p>{t("about.intro")}</p>
        </PageHeader>

        <div className="content about gutter">
          <p className="aboutMotto">{t("about.motto")}</p>
          <p className="lead">{t("about.why")}</p>
          <p className="lead">{t("about.what")}</p>

          <ShirtBanner />

          <section>
            <h2>{t("titles.author")}</h2>
            <p className="lead">
              <Trans i18nKey="about.author" components={{ a: <ExternalLink href={authorUrl} /> }} />
            </p>
            <p className="lead">
              <Trans
                i18nKey="about.improbox"
                components={{ a: <ExternalLink href="https://www.improbox.cz" /> }}
              />
            </p>
            <p className="lead">
              <Trans
                i18nKey="about.contact"
                components={{ a: <ExternalLink href={authorUrl} /> }}
              />
            </p>
          </section>

          <section>
            <h2>{t("titles.press")}</h2>
            <div className="press">
              <ExternalLink
                href="https://www.kamzasnehem.cz/clanky/jak-jednoduse-prispet-na-upravu-stop"
                className="pressLink pressLinkBlue"
              >
                <img src={LogoKZScz} alt="KamZaSněhem.cz" width={600} height={180} />
              </ExternalLink>
              <ExternalLink
                href="https://cc.cz/udrzba-bile-stopy-neco-stoji-prispevku-od-bezkaru-vsak-mnoho-nechodi-novy-projekt-to-chce-zmenit/"
                className="pressLink"
              >
                <img src={LogoCCcz} alt="CzechCrunch" width={479} height={60} />
              </ExternalLink>
            </div>
          </section>
        </div>
      </main>
      <FooterBar />
    </>
  );
};
