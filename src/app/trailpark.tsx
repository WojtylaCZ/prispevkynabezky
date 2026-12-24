import { MouseEvent, ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnalyticsEvents, sendAnalyticsEvent } from "./analytics";
import { CopyButton } from "./copy-button";
import { CopyLink } from "./copy-link";
import { ExternalLink } from "./external-link";
import { FacebookIcon, GlobeIcon } from "./icons";
import { getPagePath } from "./page-meta";
import { useLocale } from "./use-locale";

export type Trailpark = {
  id: number;
  name: string;
  slug: string;
  qrImage: string | null;
  bankAccountNumber: string | null;
  transparentBankAccountUrl: string | null;
  variableSymbol: number | null;
  url: string | null;
  facebookPageUrl: string | null;
  operator: string;
  checkedAt: string;
};

const DetailItem = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <dt>{label}</dt>
    <dd>{children}</dd>
  </div>
);

export const TrailparkDetail = ({ trailpark }: { trailpark: Trailpark }) => {
  const { t } = useTranslation();

  return (
    <div className="detail">
      {trailpark.qrImage && (
        <div className="detailQr">
          <p className="detailLabel">{t("trailpark.qrCode")}</p>
          <img
            loading="lazy"
            width={600}
            height={600}
            src={trailpark.qrImage}
            alt={t("alt.qrCode", { name: trailpark.name })}
          />
          <p className="detailNote">{t("trailpark.amountNote")}</p>
        </div>
      )}

      <dl className="detailAccount">
        <DetailItem label={t("trailpark.accountNumber")}>
          {trailpark.bankAccountNumber ? (
            <>
              <span className="detailNumber">{trailpark.bankAccountNumber}</span>
              <CopyButton
                text={trailpark.bankAccountNumber}
                label={t("trailpark.accountNumber")}
              />
            </>
          ) : (
            <span className="detailValue">{t("trailpark.accountUnknown")}</span>
          )}
        </DetailItem>

        {trailpark.variableSymbol && (
          <DetailItem label={t("trailpark.variableSymbol")}>
            <span className="detailNumber">{trailpark.variableSymbol}</span>
            <CopyButton
              text={String(trailpark.variableSymbol)}
              label={t("trailpark.variableSymbol")}
            />
          </DetailItem>
        )}

        {trailpark.transparentBankAccountUrl && (
          <DetailItem label={t("trailpark.publicAccount")}>
            <ExternalLink href={trailpark.transparentBankAccountUrl} className="detailLink">
              {t("trailpark.publicAccountLink")}
              <GlobeIcon />
            </ExternalLink>
          </DetailItem>
        )}

        <DetailItem label={t("trailpark.operator")}>
          <span className="detailValue">{trailpark.operator}</span>
        </DetailItem>
      </dl>

      <div className="detailLinks">
        <dl>
          {trailpark.url && (
            <DetailItem label={t("trailpark.website")}>
              <ExternalLink href={trailpark.url} className="detailLink">
                {trailpark.name}
                <GlobeIcon />
              </ExternalLink>
            </DetailItem>
          )}

          {trailpark.facebookPageUrl && (
            <DetailItem label="Facebook">
              <ExternalLink href={trailpark.facebookPageUrl} className="detailLink">
                {t("trailpark.open")}
                <FacebookIcon />
              </ExternalLink>
            </DetailItem>
          )}

          <DetailItem label={t("trailpark.link")}>
            <CopyLink id={trailpark.id} slug={trailpark.slug} />
          </DetailItem>
        </dl>
        {/* single text node, otherwise hydration of pre-rendered HTML fails */}
        <p className="detailChecked">{`${t("trailpark.checkedAt")} ${trailpark.checkedAt}`}</p>
      </div>
    </div>
  );
};

export const TrailparkCard = ({
  trailpark,
  isInitiallyExpanded = false,
}: {
  trailpark: Trailpark;
  isInitiallyExpanded?: boolean;
}) => {
  const { t } = useTranslation();
  const locale = useLocale();
  const [isExpanded, setIsExpanded] = useState(isInitiallyExpanded);

  // Real link for search engines and opening in a new tab, a plain click only toggles the card.
  const handleClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    sendAnalyticsEvent(
      isExpanded ? AnalyticsEvents.TrailparkCardCollapsed : AnalyticsEvents.TrailparkCardExpanded,
      { trailparkId: trailpark.id }
    );
    setIsExpanded(!isExpanded);
  };

  const detailId = `detail-${trailpark.slug}`;

  return (
    <article className="card">
      {/* The link covers the whole header, see .cardLink::after. */}
      <div className="cardHeader">
        <div>
          <h3 className="cardName">
            <a
              className="cardLink"
              href={getPagePath(locale, `oblast/${trailpark.slug}`)}
              onClick={handleClick}
              aria-expanded={isExpanded}
              aria-controls={detailId}
            >
              {trailpark.name}
            </a>
          </h3>
          {!isExpanded && <p className="cardOperator">{trailpark.operator}</p>}
        </div>

        {isExpanded ? (
          <span className="arrowClose" aria-hidden="true">
            <svg viewBox="0 0 104 40">
              <path d="M102.5 3A1.5 1.5 0 0 0 101 1.5L19.17 1.5A1.5 1.5 0 0 0 18.05 2L2.89 19A1.5 1.5 0 0 0 2.89 21L18.05 38A1.5 1.5 0 0 0 19.17 38.5L101 38.5A1.5 1.5 0 0 0 102.5 37z" />
            </svg>
            <span>{t("trailpark.close")}</span>
          </span>
        ) : (
          <span className="arrow" aria-hidden="true">
            {trailpark.bankAccountNumber ? t("trailpark.donate") : t("trailpark.show")}
          </span>
        )}
      </div>

      {/* Stays in HTML also when closed, for search engines. */}
      <div id={detailId} hidden={!isExpanded}>
        <TrailparkDetail trailpark={trailpark} />
      </div>
    </article>
  );
};
