import { Dropdown } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { fallbackLocale, supportedLocales } from "./i18n";
import { sendAnalyticsEvent, AnalyticsEvents } from "./analytics";
import { useLocale } from "./use-locale";

export const SelectLocaleDropdown = () => {
  const navigate = useNavigate();

  const location = useLocation();
  const locale = useLocale();

  const handleSelectLocale = (locale: string | null) => {
    const newLocale = locale || fallbackLocale;

    sendAnalyticsEvent(AnalyticsEvents.LanguageChanged, { newLocale: newLocale });

    const urlSegments = location.pathname.split("/");

    if (supportedLocales.includes(urlSegments[1])) {
      urlSegments[1] = newLocale;
    } else {
      urlSegments.shift();
      urlSegments.unshift("", newLocale);
    }

    navigate(urlSegments.join("/"));
  };

  return (
    <Dropdown onSelect={handleSelectLocale}>
      <Dropdown.Toggle className="bg-transparent border-0" variant="secondary">
        CS/EN
      </Dropdown.Toggle>

      <Dropdown.Menu style={{ minWidth: "unset", alignContent: "baseline" }}>
        <Dropdown.Item eventKey="cs" active={"cs" === locale}>
          Česky
        </Dropdown.Item>
        <Dropdown.Item eventKey="en" active={"en" === locale}>
          English
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};
