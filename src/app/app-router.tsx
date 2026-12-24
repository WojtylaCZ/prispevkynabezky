import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import { ErrorPage } from "./error-page";
import { Main } from "./main";
import { AboutPage } from "./about-page";
import { DonatePage } from "./donate-page";
import { LocaleLayout } from "./locale-layout";
import { TrailparkPage } from "./trailpark-page";

export const routes = createRoutesFromElements(
  <Route element={<LocaleLayout />}>
    <Route path="/:locale?" element={<Main />} errorElement={<ErrorPage />} />
    <Route
      path="/:locale?/oblast/:trailparkSlug"
      element={<TrailparkPage />}
      errorElement={<ErrorPage />}
    />
    <Route path="/:locale?/jak-prispet" element={<DonatePage />} errorElement={<ErrorPage />} />
    <Route path="/:locale?/o-webu" element={<AboutPage />} errorElement={<ErrorPage />} />
    <Route path="*" element={<ErrorPage />} errorElement={<ErrorPage />} />
  </Route>
);

const router = createBrowserRouter(routes);

export const AppRouter = () => {
  return <RouterProvider router={router} />;
};
