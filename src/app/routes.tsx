import { Route, Routes } from "react-router";

import { ErrorPage } from "./error-page";
import { Main } from "./main";
import { AboutPage } from "./about-page";
import { DonatePage } from "./donate-page";
import { LocaleLayout } from "./locale-layout";
import { TrailparkPage } from "./trailpark-page";

export const AppRoutes = () => (
  <Routes>
    <Route element={<LocaleLayout />}>
      <Route path="/:locale?" element={<Main />} />
      <Route path="/:locale?/oblast/:trailparkSlug" element={<TrailparkPage />} />
      <Route path="/:locale?/jak-prispet" element={<DonatePage />} />
      <Route path="/:locale?/o-webu" element={<AboutPage />} />
      <Route path="*" element={<ErrorPage />} />
    </Route>
  </Routes>
);
