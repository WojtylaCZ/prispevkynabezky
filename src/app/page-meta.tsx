import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { fallbackLocale, supportedLocales } from "./i18n";
import { useLocale } from "./use-locale";

const siteUrl = "https://prispevkynabezky.cz";

// GitHub Pages serve pre-rendered pages from directories, so the final URL ends with a slash.
// Czech is the default, its canonical URL has no locale prefix.
export const getPagePath = (locale: string, path: string) =>
  ["", locale === fallbackLocale ? "" : locale, path]
    .filter((segment, index) => index === 0 || segment)
    .join("/") + "/";

export const getPageUrl = (locale: string, path: string) => siteUrl + getPagePath(locale, path);

/** Title, description, canonical URL and languages. React moves the tags to <head>. */
export const PageMeta = ({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description?: string;
}) => {
  const { t } = useTranslation();
  const locale = useLocale();
  const metaDescription = description || t("meta.description");
  const url = getPageUrl(locale, path);

  useEffect(() => {
    document.documentElement.lang = locale;
    // Only in the app shell, pre-rendered pages do not have them.
    document.querySelectorAll("[data-default]").forEach((tag) => tag.remove());
  }, [locale]);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={url} />
      {supportedLocales.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={getPageUrl(l, path)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={getPageUrl(fallbackLocale, path)} />
    </>
  );
};
