import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import "./index.css";
import { initAnalytics } from "./app/analytics";
import { AppRoutes } from "./app/routes";

initAnalytics();

window.addEventListener("load", () => {
  // After the other load handlers, which may still scroll.
  setTimeout(() => document.documentElement.classList.add("isLoaded"));
});

const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

const container = document.getElementById("app")!;

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
