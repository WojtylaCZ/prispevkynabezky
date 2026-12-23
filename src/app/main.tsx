import { useEffect } from "react";
import { Image, Stack } from "react-bootstrap";
import { DistrictSection } from "./district";
import Skier from "../assets/img/skier2.png";
import Mapycz from "../assets/img/example-mapycz.webp";

import { data } from "../assets/data/data-new";
import { useNavigate, useParams } from "react-router-dom";

import { useTranslation, Trans } from "react-i18next";
import { HeaderBar } from "./header-bar";
import { supportedLocales } from "./i18n";
import { FooterBar } from "./footer-bar";
import { PageContent } from "./page-content";
import { PageHeaderImage } from "./page-header-image";
import { LineSeparator } from "./line-separator";
import { usePageMeta } from "./page-meta";

export const Main = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { trailparkSlug, locale } = useParams();

  const trailpark = data
    .flatMap((district) => district.trailparks)
    .find((t) => t.slug === trailparkSlug);

  usePageMeta(
    trailpark ? `oblast/${trailpark.slug}` : "",
    trailpark ? t("meta.trailparkTitle", { name: trailpark.name }) : t("meta.title"),
    trailpark &&
      t(trailpark.bankAccountNumber ? "meta.trailparkDescription" : "meta.trailparkNoAccount", {
        name: trailpark.name,
        operator: trailpark.operator,
        account: trailpark.bankAccountNumber,
      })
  );

  useEffect(() => {
    if (locale && !supportedLocales.includes(locale)) {
      navigate("/", { replace: true });
    }
    const slugs = data.flatMap((district) => district.trailparks).map((t) => t.slug);
    if (trailparkSlug && !slugs.includes(trailparkSlug)) {
      navigate("/", { replace: true });
    }
  }, [navigate, trailparkSlug, locale]);

  const districtsList = data.map((district, id) => (
    <DistrictSection
      key={id}
      name={district.name}
      trailparks={district.trailparks}
      isFirst={id === 0}
    />
  ));

  return (
    <>
      <HeaderBar />
      <PageHeaderImage />

      <PageContent>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <span>{t("text.introLinePNB")}</span>

          <LineSeparator />
          <span>
            <Trans i18nKey="text.introLineKosile">
              before
              <a href={"https://www.kosileoduhlire.cz"} target="_blank" rel="noopener noreferrer">
                wwww.kosileoduhlire.cz
              </a>
              after
            </Trans>
          </span>
          <hr
            style={{
              width: "100px",
              color: "#f7b500",
              border: 0,
              borderTop: "1px solid",
              opacity: "90%",
            }}
          />
          <span>
            <Trans i18nKey="text.introLineKZS">
              before
              <a href={"https://www.kamzasnehem.cz"} target="_blank" rel="noopener noreferrer">
                wwww.kamzasnehem.cz
              </a>
              after
            </Trans>
          </span>
        </div>
        <Stack
          id="oblasti"
          gap={5}
          style={{
            marginTop: "25px",
          }}
        >
          {districtsList}
        </Stack>
        <LineSeparator />
        <span>
          <Trans i18nKey="text.introLineMapycz">
            before
            <a href={"https://mapy.cz/s/bukabaruru"} target="_blank" rel="noopener noreferrer">
              wwww.mapy.cz
            </a>
            after
          </Trans>
        </span>
        <a href={"https://mapy.cz/s/bukabaruru"} target="_blank" rel="noopener noreferrer">
          <Image
            loading="lazy"
            width={1200}
            height={1225}
            src={Mapycz}
            alt={t("alt.mapycz")}
            style={{
              maxWidth: "600px",
              width: "100%",
              height: "auto",
            }}
          />
        </a>
        <Image
          src={Skier}
          alt=""
          style={{
            maxWidth: "300px",
            width: "100%",
          }}
        />
      </PageContent>
      <FooterBar />
    </>
  );
};
