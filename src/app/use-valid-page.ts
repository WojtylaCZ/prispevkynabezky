import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supportedLocales } from "./i18n";

/** Redirects unknown addresses to the homepage. */
export const useValidPage = (isKnown = true) => {
  const navigate = useNavigate();
  const { locale } = useParams();

  const isValid = isKnown && (!locale || supportedLocales.includes(locale));

  useEffect(() => {
    if (!isValid) {
      navigate("/", { replace: true });
    }
  }, [navigate, isValid]);
};
