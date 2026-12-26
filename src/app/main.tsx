import { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { useLocation } from "react-router";
import Mapycz from "../assets/img/example-mapycz.webp";
import { ExternalLink } from "./external-link";
import { FooterBar } from "./footer-bar";
import { HeaderBar } from "./header-bar";
import { Hero } from "./hero";
import { getPagePath, PageMeta } from "./page-meta";
import { regions } from "./regions";
import { ShirtBanner } from "./shirt-banner";
import { TrailparkCard } from "./trailpark";
import { useLocale } from "./use-locale";
import { useValidPage } from "./use-valid-page";

/** Region from the URL hash. Known only after the first render, which must match the static HTML. */
const useSelectedRegionId = () => {
  const { hash } = useLocation();
  const [selectedId, setSelectedId] = useState<string>();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- must not happen in the first render
    setSelectedId(regions.find(({ id }) => `#${id}` === hash)?.id);
  }, [hash]);

  // Hiding the other regions moves the selected one, so the browser's own scroll is not enough.
  useEffect(() => {
    if (selectedId) {
      document.getElementById(selectedId)?.scrollIntoView();
    }
  }, [selectedId]);

  return selectedId;
};

export const Main = () => {
  const { t } = useTranslation();
  const locale = useLocale();
  const selectedId = useSelectedRegionId();
  const mapyUrl = locale === "en" ? "https://mapy.com/en" : "https://mapy.cz/s/bukabaruru";

  useValidPage();

  const bannerRegionId = selectedId || regions[0].id;

  return (
    <>
      <PageMeta path="" title={t("meta.title")} />
      <HeaderBar />
      <main>
        <Hero currentRegionId={selectedId} isHomepage />

        <div id="oblasti" className="content contentHome gutter">
          {regions.map((region, index) => (
            <section
              key={region.id}
              id={region.id}
              className="region"
              hidden={!!selectedId && selectedId !== region.id}
            >
              <h2>{region.name}</h2>
              <div className="cards">
                {region.trailparks.map((trailpark, trailparkIndex) => (
                  <TrailparkCard
                    key={trailpark.slug}
                    trailpark={trailpark}
                    isInitiallyExpanded={index === 0 && trailparkIndex === 0}
                  />
                ))}
              </div>
              {region.id === bannerRegionId && <ShirtBanner />}
            </section>
          ))}

          {selectedId && (
            <a className="button showAll" href={`${getPagePath(locale, "")}#oblasti`}>
              {t("regions.showAll")}
            </a>
          )}

          <section className="mapy">
            <div>
              <h2>{t("titles.mapycz")}</h2>
              <p>
                <Trans
                  i18nKey="text.mapycz"
                  components={{ a: <ExternalLink href={mapyUrl} /> }}
                />
              </p>
            </div>
            <ExternalLink href={mapyUrl}>
              <img loading="lazy" width={1200} height={1225} src={Mapycz} alt={t("alt.mapycz")} />
            </ExternalLink>
          </section>
        </div>

        <section className="howTo gutter">
          <div className="howToContent">
            <h2>{t("titles.donate")}</h2>
            <p>{t("text.howToQr")}</p>
            <p>{t("text.howToAccount")}</p>
          </div>
        </section>
      </main>
      <FooterBar withShirts />
    </>
  );
};
