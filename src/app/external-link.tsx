import { ReactNode } from "react";

export const ExternalLink = ({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children?: ReactNode;
}) => (
  <a href={href} className={className} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);
