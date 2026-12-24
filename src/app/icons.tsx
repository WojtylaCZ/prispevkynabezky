export const GlobeIcon = () => (
  <svg
    className="icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18" />
  </svg>
);

export const FacebookIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3z"
      fill="#3f51b5"
    />
    <path
      d="M17.2 12.5h-1.7V22H13v-9.5h-1.5v-2H13V9.3c0-1.8.7-2.8 2.8-2.8h1.7v2h-1.2c-.8 0-.8.3-.8.9v1.1h2z"
      fill="#ffffff"
    />
  </svg>
);

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export const CopyIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" strokeWidth="2" {...strokeProps}>
    <path d="M9 9h11v11H9zM5 15H4V4h11v1" />
  </svg>
);

export const CheckIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" strokeWidth="2" {...strokeProps}>
    <path d="M5 13l4 4L19 7" />
  </svg>
);

export const MenuIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" strokeWidth="2.2" {...strokeProps}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const ChevronIcon = () => (
  <svg className="chevron" viewBox="0 0 24 24" strokeWidth="3.5" {...strokeProps}>
    <path d="M5 9l7 7 7-7" />
  </svg>
);
