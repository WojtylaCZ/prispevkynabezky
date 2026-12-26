import { Trans, useTranslation } from "react-i18next";
import { ExternalLink } from "./external-link";
import { HeaderPhoto } from "./header-photo";
import { Skier } from "./page-header";
import { RegionPills, Signpost } from "./region-nav";

export const Hero = ({
  currentRegionId,
  isHomepage,
}: {
  currentRegionId?: string;
  isHomepage: boolean;
}) => {
  const { t } = useTranslation();
  // On the address of a locality h1 belongs to its card.
  const Title = isHomepage ? "h1" : "p";

  return (
    <div className="hero gutter">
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
          <div className="narrowOnly">
            <p className="heroPillsTitle">{t("regions.choose")}</p>
            <RegionPills currentId={currentRegionId} />
          </div>
        </div>
        <Signpost currentId={currentRegionId} />
      </div>
    </div>
  );
};
