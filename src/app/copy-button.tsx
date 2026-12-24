import { useTranslation } from "react-i18next";
import { useCopy } from "./use-copy";

export const CopyButton = ({ text, label }: { text: string; label: string }) => {
  const { t } = useTranslation();
  const { status, copy } = useCopy(text);

  const buttonText = status === "copied" ? t("trailpark.copied") : t("trailpark.copy");

  return (
    <button
      type="button"
      className="button copyButton"
      onClick={copy}
      aria-label={`${buttonText}: ${label}`}
    >
      <span aria-live="polite">{buttonText}</span>
    </button>
  );
};
