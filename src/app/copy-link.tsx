import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnalyticsEvents, sendAnalyticsEvent } from "./analytics";
import { getPageUrl } from "./page-meta";
import { useLocale } from "./use-locale";

type Status = "idle" | "copied" | "failed";

export const CopyLink = ({ id, slug }: { id: number; slug: string }) => {
  const { t } = useTranslation();
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");

  const url = getPageUrl(locale, `oblast/${slug}`);

  useEffect(() => {
    if (status !== "copied") {
      return;
    }
    const timeout = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timeout);
  }, [status]);

  const handleClick = async () => {
    sendAnalyticsEvent(AnalyticsEvents.TrailparkCopyLinkClicked, { trailparkId: id });

    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="copyLink">
      <h5 style={{ fontWeight: "bold" }}>{t("trailpark.copyLinkH5")}</h5>
      <button type="button" className="copyLinkButton" onClick={handleClick}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {status === "copied" ? (
            <path d="M5 13l4 4L19 7" />
          ) : (
            <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
          )}
        </svg>
        <span aria-live="polite">
          {status === "copied" ? t("trailpark.linkCopied") : t("trailpark.copyLink")}
        </span>
      </button>
      {/* Copying is not available, let the user copy the link by hand. */}
      {status === "failed" && <div className="copyLinkUrl">{url}</div>}
    </div>
  );
};
