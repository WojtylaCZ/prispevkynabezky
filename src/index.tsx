import React from "react";

import { createRoot, hydrateRoot } from "react-dom/client";

import "./index.css";
import "./app/i18n";
import { AppRouter } from "./app/app-router";

import { initAnalytics } from "./app/analytics";

initAnalytics();

const index = (
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);

const container = document.getElementById("app") as HTMLElement;

if (container.hasChildNodes()) {
  hydrateRoot(container, index);
} else {
  const root = createRoot(container!);
  root.render(index);
}
