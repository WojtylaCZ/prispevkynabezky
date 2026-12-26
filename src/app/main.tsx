import { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { useLocation, useParams } from "react-router";
import Mapycz from "../assets/img/example-mapycz.webp";
import { ExternalLink } from "./external-link";
import { FooterBar } from "./footer-bar";
import { HeaderBar } from "./header-bar";
import { Hero } from "./hero";
import { PageMeta } from "./page-meta";
import { regions } from "./regions";
import { ShirtBanner } from "./shirt-banner";
import { Trailpark, TrailparkCard } from "./trailpark";
import { useLocale } from "./use-locale";
import { useValidPage } from "./use-valid-page";

/** Region from the URL hash. Known only after the first render, which must match the static HTML. */
const useHashRegionId = () => {
  const { hash } = useLocation();
  const [regionId, setRegionId] = useState<string>();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- must not happen in the first render
    setRegionId(regions.find(({ id }) => `#${id}` === hash)?.id);
  }, [hash]);

  return regionId;
};

const TrailparkMeta = ({ trailpark }: { trailpark: Trailpark }) => {
  const { t } = useTranslation();

  return (
    <PageMeta
      path={`oblast/${trailpark.slug}`}
      title={t("meta.trailparkTitle", { name: trailpark.name })}
      description={t(
        trailpark.bankAccountNumber ? "meta.trailparkDescription" : "meta.trailparkNoAccount",
        {
          name: trailpark.name,
          operator: trailpark.operator,
          account: trailpark.bankAccountNumber,
        }
      )}
    />
  );
};

/** List of all localities. The address of a locality opens the same list at its card. */
export const Main = () => {
  const { t } = useTranslation();
  const locale = useLocale();
  const { trailparkSlug } = useParams();
  const hashRegionId = useHashRegionId();
  const mapyUrl = locale === "en" ? "https://mapy.com/en" : "https://mapy.cz/s/bukabaruru";

  const linkedRegion = regions.find(({ trailparks }) =>
    trailparks.some(({ slug }) => slug === trailparkSlug)
  );
  const linkedTrailpark = linkedRegion?.trailparks.find(({ slug }) => slug === trailparkSlug);

  useValidPage(!trailparkSlug || !!linkedTrailpark);

  if (trailparkSlug && !linkedTrailpark) {
    return null;
  }

  const openSlug = trailparkSlug ?? regions[0].trailparks[0].slug;
  const bannerRegion = linkedRegion ?? regions[0];

  return (
    <>
      {linkedTrailpark ? (
        <TrailparkMeta trailpark={linkedTrailpark} />
      ) : (
        <PageMeta path="" title={t("meta.title")} />
      )}
      <HeaderBar />
      <main>
        <Hero currentRegionId={hashRegionId ?? linkedRegion?.id} isHomepage={!linkedTrailpark} />

        <div id="oblasti" className="content contentHome gutter">
          {regions.map((region) => (
            <section key={region.id} id={region.id} className="region">
              <h2>{region.name}</h2>
              <div className="cards">
                {region.trailparks.map((trailpark) => (
                  <TrailparkCard
                    key={trailpark.slug}
                    trailpark={trailpark}
                    isInitiallyExpanded={trailpark.slug === openSlug}
                    isLinked={trailpark === linkedTrailpark}
                  />
                ))}
              </div>
              {region === bannerRegion && <ShirtBanner />}
            </section>
          ))}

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
