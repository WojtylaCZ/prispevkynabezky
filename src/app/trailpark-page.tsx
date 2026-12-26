import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router";
import { FooterBar } from "./footer-bar";
import { HeaderBar } from "./header-bar";
import { HeaderPhoto } from "./header-photo";
import { Hero } from "./hero";
import { ChevronIcon } from "./icons";
import { getPagePath, PageMeta } from "./page-meta";
import { RegionPills } from "./region-nav";
import { Region, regions } from "./regions";
import { ShirtBanner } from "./shirt-banner";
import { Trailpark, TrailparkCard, TrailparkDetail } from "./trailpark";
import { useLocale } from "./use-locale";
import { useValidPage } from "./use-valid-page";

/** Narrow screens only: the pills are collapsed, so that the QR code is visible right away. */
const RegionSelect = ({ region }: { region: Region }) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="regionSelect narrowOnly gutter">
      <HeaderPhoto />
      <div className="regionSelectContent">
        <button
          type="button"
          className="regionSelectButton"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
        >
          <span>{region.name}</span>
          <span className="visuallyHidden">{t("regions.chooseOther")}</span>
          <ChevronIcon />
        </button>
        {isOpen && <RegionPills currentId={region.id} />}
      </div>
    </div>
  );
};

const TrailparkContent = ({ trailpark, region }: { trailpark: Trailpark; region: Region }) => {
  const { t } = useTranslation();
  const locale = useLocale();

  const others = region.trailparks.filter(({ slug }) => slug !== trailpark.slug);

  return (
    <>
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
      <HeaderBar />
      <main>
        <Hero currentRegionId={region.id} />
        <RegionSelect region={region} />

        <div className="content gutter">
          <h1 className="trailparkTitle">{trailpark.name}</h1>
          <div className="card cardStandalone">
            <TrailparkDetail trailpark={trailpark} />
          </div>

          {others.length > 0 && (
            <section className="others">
              <h2>{t("titles.others", { region: region.name })}</h2>
              <div className="cards">
                {others.map((other) => (
                  <TrailparkCard key={other.slug} trailpark={other} />
                ))}
              </div>
            </section>
          )}

          <p className="arrowLinkRow">
            <a className="arrowLink" href={`${getPagePath(locale, "")}#oblasti`}>
              {t("regions.allTrailparks")}
            </a>
          </p>
          <ShirtBanner />
        </div>
      </main>
      <FooterBar />
    </>
  );
};

export const TrailparkPage = () => {
  const { trailparkSlug } = useParams();

  const region = regions.find(({ trailparks }) =>
    trailparks.some(({ slug }) => slug === trailparkSlug)
  );
  const trailpark = region?.trailparks.find(({ slug }) => slug === trailparkSlug);

  useValidPage(!!trailpark);

  if (!region || !trailpark) {
    return null;
  }

  return <TrailparkContent key={trailpark.slug} trailpark={trailpark} region={region} />;
};
