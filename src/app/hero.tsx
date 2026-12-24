import { Trans, useTranslation } from "react-i18next";
import { ExternalLink } from "./external-link";
import { HeaderPhoto } from "./header-photo";
import { Skier } from "./page-header";
import { RegionPills, Signpost } from "./region-nav";

/** On locality pages only on wide screens and without h1, which belongs to the locality. */
export const Hero = ({
  currentRegionId,
  isHomepage = false,
}: {
  currentRegionId?: string;
  isHomepage?: boolean;
}) => {
  const { t } = useTranslation();
  const Title = isHomepage ? "h1" : "p";

  return (
    <div className={`hero gutter${isHomepage ? "" : " wideOnly"}`}>
      <HeaderPhoto />
      <div className="heroContent">
        <div className="heroText">
          <Skier />
          <Title className="heroTitle">{t("titles.mainH1")}</Title>
          <p>{t("text.intro")}</p>
          <p>
            <Trans
              i18nKey="text.introKZS"
              components={{ a: <ExternalLink href="https://www.kamzasnehem.cz" /> }}
            />
          </p>
          {isHomepage && (
            <div className="narrowOnly">
              <p className="heroPillsTitle">{t("regions.choose")}</p>
              <RegionPills currentId={currentRegionId} />
            </div>
          )}
        </div>
        <Signpost currentId={currentRegionId} />
      </div>
    </div>
  );
};
