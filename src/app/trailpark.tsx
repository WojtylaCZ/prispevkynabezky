import React, { MouseEvent, useCallback, useEffect, useState } from "react";
import { Col, Collapse, Container, Image, Row, Stack } from "react-bootstrap";
import { useParams } from "react-router-dom";

import { ChevronDownIcon } from "../assets/icons/chevronDown";
import { ChevronUpIcon } from "../assets/icons/chevronUp";
import FacebookIcon from "../assets/icons/facebook.svg";
import { useTranslation } from "react-i18next";
import { AnalyticsEvents, sendAnalyticsEvent } from "./analytics";
import { CopyLink } from "./copy-link";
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

export const TrailparkCard = ({
  trailpark,
  isFirst,
}: {
  trailpark: Trailpark;
  isFirst: boolean;
}) => {
  const { t } = useTranslation();

  const locale = useLocale();
  const { trailparkSlug } = useParams();
  const [isExpanded, setIsExpanded] = useState(
    trailparkSlug ? trailparkSlug === trailpark.slug : isFirst
  );
  const ref = React.useRef<HTMLInputElement>(null);

  const scrollToTarget = () => {
    if (ref && ref.current) {
      const position = ref.current.getBoundingClientRect();
      window.scrollTo({ top: position.top - 60, left: 0 });
    }
  };

  useEffect(() => {
    if (trailparkSlug === trailpark.slug) {
      setIsExpanded(true);
      scrollToTarget();
      return;
    }

    if (!trailparkSlug) {
      setIsExpanded(isFirst);
      // window.scrollTo(0, 0);
    }
  }, [trailparkSlug, trailpark.slug, setIsExpanded, isFirst]);

  const handleClick = useCallback(() => {
    if (!isExpanded) {
      sendAnalyticsEvent(AnalyticsEvents.TrailparkCardExpanded, { trailparkId: trailpark.id });
    } else {
      sendAnalyticsEvent(AnalyticsEvents.TrailparkCardCollapsed, { trailparkId: trailpark.id });
    }
    setIsExpanded(!isExpanded);
  }, [trailpark.id, isExpanded]);

  // Real link for search engines and opening in a new tab, a plain click only toggles the card.
  const handleLinkClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) {
      event.stopPropagation();
    } else {
      event.preventDefault();
    }
  };

  const detailId = `detail-${trailpark.slug}`;

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        border:
          isExpanded && trailparkSlug === trailpark.slug
            ? "3px solid #f7b500"
            : "0px solid #ffffff",
        borderRadius: "6px",
        boxShadow: "0 0 20px 0 rgba(29, 17, 86, 0.12)",
      }}
      aria-controls={detailId}
      aria-expanded={isExpanded}
      ref={ref}
    >
      <div className="trailparkHeader">
        <div
          style={{
            display: "flex",
            padding: "16px 16px 16px 16px ",
            alignItems: "center",
            cursor: "pointer",
            justifyContent: "space-between",
            alignContent: "center",
          }}
          onClick={handleClick}
        >
          <span>
            <h2 className="h3" style={{ marginBottom: "0px" }}>
              <a
                href={getPagePath(locale, `oblast/${trailpark.slug}`)}
                onClick={handleLinkClick}
                style={{ color: "inherit", textDecoration: "none" }}
              >
                {trailpark.name}
              </a>
            </h2>
          </span>

          <div
            className="detailDropdown"
            style={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <h6
              style={{
                fontSize: "smaller",
                paddingRight: "0.6em",
                marginBottom: "-0.2em",
                width: "95px",
                textAlign: "right",
              }}
            >
              {isExpanded ? t("trailpark.hideDetailsH6") : t("trailpark.showDetailsH6")}
            </h6>

            <div style={{ width: "10px" }}>
              {isExpanded ? <ChevronUpIcon /> : <ChevronDownIcon />}
            </div>
          </div>
        </div>
      </div>
      <Collapse in={isExpanded}>
        <div id={detailId}>
          <hr style={{ marginTop: "0px" }} />

          <Container>
            <Row>
              <Col sm style={{ marginBottom: "0.5em" }}>
                <h5 style={{ fontWeight: "bold", minWidth: "210px" }}>{t("trailpark.qrCodeH5")}</h5>

                <div style={{ margin: "auto", maxWidth: "250px" }}>
                  {trailpark.qrImage ? (
                    <Image
                      loading="lazy"
                      width={600}
                      height={600}
                      src={trailpark.qrImage}
                      alt={t("alt.qrCode", { name: trailpark.name })}
                      thumbnail
                    />
                  ) : (
                    "❌"
                  )}
                </div>
              </Col>
              {/* Twice as wide as the QR code column. */}
              <Col sm style={{ flexGrow: 2, marginBottom: "0.5em" }}>
                <div className="trailparkInfo">
                  <div className="trailparkAccount">
                    <div>
                      <h5 style={{ fontWeight: "bold" }}>{t("trailpark.accountNumberH5")}</h5>
                      <h6
                        style={{
                          fontSize: "large",
                          color: "#000000",
                          fontWeight: "bold",
                        }}
                      >
                        {trailpark.bankAccountNumber || "❌"}
                      </h6>
                    </div>

                    {trailpark.transparentBankAccountUrl && (
                      <div style={{ marginTop: "12px" }}>
                        <h6>
                          <a
                            href={trailpark.transparentBankAccountUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: "#000000" }}
                          >
                            {t("trailpark.publicAccountH6")}
                          </a>
                        </h6>
                      </div>
                    )}

                    {trailpark.variableSymbol && (
                      <div style={{ marginTop: "12px" }}>
                        <h5 style={{ fontWeight: "bold" }}>{t("trailpark.variableSymbolH5")}</h5>
                        <h6 style={{ fontSize: "large", color: "#000000", fontWeight: "bold" }}>
                          {trailpark.variableSymbol}
                        </h6>
                      </div>
                    )}
                  </div>

                  <CopyLink id={trailpark.id} slug={trailpark.slug} />

                  <Stack gap={3} className="trailparkOperator">
                    <div>
                      <h5 style={{ fontWeight: "bold" }}>{t("trailpark.operatorH5")}</h5>
                      <h6 style={{ color: "#000000" }}>{trailpark.operator}</h6>
                    </div>

                    {trailpark.url && (
                      <div>
                        <h5 style={{ fontWeight: "bold" }}>Web:</h5>
                        <h6 style={{}}>
                          <a
                            href={trailpark.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: "#000000" }}
                          >
                            {trailpark.name}
                            <span className="linkIcon" aria-hidden="true">
                              🌐
                            </span>
                          </a>
                        </h6>
                      </div>
                    )}
                  </Stack>

                  {trailpark.facebookPageUrl && (
                    <div className="trailparkFacebook">
                      <h5 style={{ fontWeight: "bold" }}>Facebook:</h5>
                      <h6>
                        <a
                          href={trailpark.facebookPageUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#000000" }}
                        >
                          {t("trailpark.open")}
                          <Image
                            src={FacebookIcon}
                            alt={t("alt.facebook", { name: trailpark.name })}
                            className="linkIcon"
                          />
                        </a>
                      </h6>
                    </div>
                  )}

                  <span className="trailparkUpdated">
                    {/* single text node, otherwise hydration of pre-rendered HTML fails */}
                    {t("trailpark.lastUpdatedAt") + trailpark.checkedAt}
                  </span>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </Collapse>
    </div>
  );
};
