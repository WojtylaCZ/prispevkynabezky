import Track from "../assets/img/header-track.webp";
import TrackSmall from "../assets/img/header-track-small.webp";

// "Tiia Monto, CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0, via Wikimedia Commons",
// lightened. The author is credited in the footer.
export const HeaderPhoto = ({ className = "" }: { className?: string }) => (
  <picture>
    <source media="(max-width: 820px)" srcSet={TrackSmall} />
    <img className={`headerPhoto ${className}`.trim()} src={Track} alt="" />
  </picture>
);
