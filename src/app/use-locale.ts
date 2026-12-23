import { useLocation } from "react-router-dom";
import { fallbackLocale, supportedLocales } from "./i18n";

/** The URL is the only source of the current locale; a missing or unknown one means Czech. */
export const useLocale = () => {
  const [, segment] = useLocation().pathname.split("/");
  return supportedLocales.includes(segment) ? segment : fallbackLocale;
};
