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

const setAttribute = (selector: string, attribute: string, value: string) =>
  document.querySelector(selector)?.setAttribute(attribute, value);

const setAlternateLink = (hreflang: string, href: string) => {
  let link = document.querySelector<HTMLLinkElement>(`link[hreflang="${hreflang}"]`);
  if (!link) {
    link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = hreflang;
    document.head.appendChild(link);
  }
  link.href = href;
};

/** Sets title, description, canonical URL and languages; react-snap saves them to static HTML. */
export const usePageMeta = (path: string, title: string, description?: string) => {
  const { t } = useTranslation();
  const locale = useLocale();
  const metaDescription = description || t("meta.description");

  useEffect(() => {
    const url = getPageUrl(locale, path);

    document.documentElement.lang = locale;
    document.title = title;
    setAttribute('meta[name="description"]', "content", metaDescription);
    setAttribute('link[rel="canonical"]', "href", url);
    setAttribute('meta[property="og:title"]', "content", title);
    setAttribute('meta[property="og:description"]', "content", metaDescription);
    setAttribute('meta[property="og:url"]', "content", url);

    supportedLocales.forEach((l) => setAlternateLink(l, getPageUrl(l, path)));
    setAlternateLink("x-default", getPageUrl(fallbackLocale, path));
  }, [locale, path, title, metaDescription]);
};
