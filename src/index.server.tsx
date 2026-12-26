import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { regions } from "./app/regions";
import { AppRoutes } from "./app/routes";

/** Pages without the locale prefix, used by src/tooling/prerender.mts. */
export const pagePaths = [
  "/",
  "/jak-prispet/",
  "/o-webu/",
  ...regions.flatMap(({ trailparks }) => trailparks.map(({ slug }) => `/oblast/${slug}/`)),
];

export const render = (pagePath: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={pagePath}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>
  );
