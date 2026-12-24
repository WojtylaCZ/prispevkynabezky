import { Trans, useTranslation } from "react-i18next";
import Shirts from "../assets/img/shirts.webp";
import { ExternalLink } from "./external-link";
import { shirtsUrl } from "./shirt-banner";

export const authorUrl = "https://www.linkedin.com/in/vojtechuhlir/";

export const FooterBar = ({ withShirts = false }: { withShirts?: boolean }) => {
  const { t } = useTranslation();

  return (
    <footer className="footer gutter">
      <div className="footerContent">
        {withShirts && (
          <div className="footerShirts">
            <img loading="lazy" src={Shirts} alt="" width={760} height={507} />
            <div>
              <p className="footerShirtsTitle">{t("footer.shirtsTitle")}</p>
              <p>{t("footer.shirtsText")}</p>
              <ExternalLink href={shirtsUrl} className="button buttonLight">
                {t("footer.shirtsLink")}
              </ExternalLink>
            </div>
          </div>
        )}
        <div className="footerText">
          <p>
            {withShirts ? (
              t("footer.madeBy")
            ) : (
              <Trans
                i18nKey="footer.madeByWithShirts"
                components={{ a: <ExternalLink href={shirtsUrl} /> }}
              />
            )}
          </p>
          <p>
            <Trans i18nKey="footer.contact" components={{ a: <ExternalLink href={authorUrl} /> }} />
          </p>
          <p>
            <Trans
              i18nKey="footer.credits"
              components={{
                kzs: <ExternalLink href="https://www.kamzasnehem.cz" />,
                license: <ExternalLink href="https://creativecommons.org/licenses/by-sa/4.0" />,
              }}
            />
          </p>
        </div>
      </div>
    </footer>
  );
};
