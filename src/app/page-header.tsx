import { ReactNode } from "react";
import SkierImage from "../assets/img/skier.png";
import { HeaderPhoto } from "./header-photo";

export const Skier = () => (
  <img className="skier" src={SkierImage} alt="" width={497} height={316} />
);

/** Header with a photo for all pages except the homepage and localities. */
export const PageHeader = ({
  title,
  children,
  isGray = false,
}: {
  title: string;
  children: ReactNode;
  isGray?: boolean;
}) => (
  <div className="pageHeader gutter">
    <HeaderPhoto className={isGray ? "headerPhotoGray" : ""} />
    <div className="pageHeaderContent">
      <Skier />
      <div>
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  </div>
);
