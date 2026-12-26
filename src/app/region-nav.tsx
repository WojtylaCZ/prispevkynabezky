import { useTranslation } from "react-i18next";
import { regions } from "./regions";

const getRegionLinks = (currentId?: string) =>
  regions.map(({ id, name }) => ({
    id,
    name,
    href: `#${id}`,
    "aria-current": id === currentId || undefined,
  }));

/** Wide screens only, see RegionPills for the narrow ones. */
export const Signpost = ({ currentId }: { currentId?: string }) => {
  const { t } = useTranslation();
  const links = getRegionLinks(currentId);

  return (
    <nav className="signpost wideOnly" aria-label={t("regions.label")}>
      {links.map(({ id, name, ...link }) => (
        <a key={id} className="plank" {...link}>
          {name}
        </a>
      ))}
    </nav>
  );
};

export const RegionPills = ({ currentId }: { currentId?: string }) => {
  const { t } = useTranslation();
  const links = getRegionLinks(currentId);

  return (
    <nav className="pills" aria-label={t("regions.label")}>
      <a className="pill" href="#oblasti" aria-current={!currentId || undefined}>
        {t("regions.all")}
      </a>
      {links.map(({ id, name, ...link }) => (
        <a key={id} className="pill" {...link}>
          {name}
        </a>
      ))}
    </nav>
  );
};
