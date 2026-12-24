import { useTranslation } from "react-i18next";
import { AnalyticsEvents, sendAnalyticsEvent } from "./analytics";
import { CheckIcon, CopyIcon } from "./icons";
import { getPageUrl } from "./page-meta";
import { useCopy } from "./use-copy";
import { useLocale } from "./use-locale";

export const CopyLink = ({ id, slug }: { id: number; slug: string }) => {
  const { t } = useTranslation();
  const locale = useLocale();

  const url = getPageUrl(locale, `oblast/${slug}`);
  const { status, copy } = useCopy(url);

  const handleClick = () => {
    sendAnalyticsEvent(AnalyticsEvents.TrailparkCopyLinkClicked, { trailparkId: id });
    copy();
  };

  return (
    <>
      <button
        type="button"
        className="copyLink"
        onClick={handleClick}
        title={url}
        aria-label={t("trailpark.copyLink")}
      >
        <span className="copyLinkUrl">
          {status === "copied" ? t("trailpark.linkCopied") : url.replace(/^https:\/\/|\/$/g, "")}
        </span>
        <span className="copyLinkIcon">{status === "copied" ? <CheckIcon /> : <CopyIcon />}</span>
      </button>
      <span className="visuallyHidden" role="status">
        {status === "copied" ? t("trailpark.linkCopied") : ""}
      </span>
      {/* Copying is not available, let the user copy the link by hand. */}
      {status === "failed" && <p className="copyLinkFallback">{url}</p>}
    </>
  );
};
