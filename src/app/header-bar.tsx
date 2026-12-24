import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import { AnalyticsEvents, sendAnalyticsEvent } from "./analytics";
import { supportedLocales } from "./i18n";
import { MenuIcon } from "./icons";
import { getPagePath } from "./page-meta";
import { useLocale } from "./use-locale";

/** The same page in the other language. */
const useOtherLocale = (isErrorPage: boolean) => {
  const locale = useLocale();
  const segments = useLocation().pathname.split("/").filter(Boolean);
  if (supportedLocales.includes(segments[0])) {
    segments.shift();
  }

  const newLocale = locale === "cs" ? "en" : "cs";
  return { newLocale, path: getPagePath(newLocale, isErrorPage ? "" : segments.join("/")) };
};

export const HeaderBar = ({ isErrorPage = false }: { isErrorPage?: boolean }) => {
  const { t } = useTranslation();
  const locale = useLocale();
  const { newLocale, path: otherLocalePath } = useOtherLocale(isErrorPage);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const links = (
    <>
      <a
        href={`${getPagePath(locale, "")}#oblasti`}
        onClick={() => {
          sendAnalyticsEvent(AnalyticsEvents.MenuTrailparksClicked, {});
          closeMenu();
        }}
      >
        {t("menu.districts")}
      </a>
      <a
        href={getPagePath(locale, "jak-prispet")}
        onClick={() => sendAnalyticsEvent(AnalyticsEvents.MenuDonateClicked, {})}
      >
        {t("menu.donate")}
      </a>
      <a
        href={getPagePath(locale, "o-webu")}
        onClick={() => sendAnalyticsEvent(AnalyticsEvents.MenuAboutClicked, {})}
      >
        {t("menu.about")}
      </a>
      <a
        href={otherLocalePath}
        lang={newLocale}
        hrefLang={newLocale}
        onClick={() => sendAnalyticsEvent(AnalyticsEvents.LanguageChanged, { newLocale })}
      >
        {newLocale === "en" ? "English" : "Česky"}
      </a>
    </>
  );

  return (
    <header className="headerBar gutter">
      <div className="headerBarContent">
        <a
          className="brand"
          href={getPagePath(locale, "")}
          onClick={() => sendAnalyticsEvent(AnalyticsEvents.MenuBrandClicked, {})}
        >
          PříspěvkyNaBěžky.cz
        </a>
        <nav className="menu" aria-label={t("menu.label")}>
          {links}
        </nav>
        <button
          type="button"
          className="menuButton"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
        >
          Menu
          <MenuIcon />
        </button>
      </div>
      {isMenuOpen && (
        <nav className="mobileMenu" aria-label={t("menu.label")}>
          {links}
        </nav>
      )}
    </header>
  );
};
