import { useTranslation } from "react-i18next";
import Shirts from "../assets/img/shirts.webp";
import { ExternalLink } from "./external-link";

export const shirtsUrl = "https://www.kosileoduhlire.cz";

export const ShirtBanner = ({ variant = "default" }: { variant?: "default" | "donate" }) => {
  const { t } = useTranslation();

  return (
    <aside className="banner" aria-label={t("banner.label")}>
      <img loading="lazy" src={Shirts} alt={t("alt.shirts")} width={760} height={507} />
      <div className="bannerText">
        <p className="bannerTitle">{t(`banner.${variant}.title`)}</p>
        <p>{t(`banner.${variant}.text`)}</p>
        <ExternalLink href={shirtsUrl} className="bannerLink">
          {t("banner.link")}
        </ExternalLink>
      </div>
    </aside>
  );
};
