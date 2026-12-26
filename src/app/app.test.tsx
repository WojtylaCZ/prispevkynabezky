import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, MemoryRouter, RouterProvider } from "react-router";
import ReactGA from "react-ga4";
import { I18nextProvider } from "react-i18next";
import cs from "../assets/locales/cs/translation.json";
import en from "../assets/locales/en/translation.json";
import { ErrorBoundary } from "./error-boundary";
import { i18nByLocale } from "./i18n";
import { regions } from "./regions";
import { AppRoutes } from "./routes";

vi.mock("react-ga4");

const trailparks = regions.flatMap((region) => region.trailparks);

const renderPage = async (url: string) => {
  const router = createMemoryRouter([{ path: "*", element: <AppRoutes /> }], {
    initialEntries: [url],
  });
  render(<RouterProvider router={router} />);
  return { router };
};

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn();
});

test("homepage links to all localities", async () => {
  await renderPage("/");

  const hrefs = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
  expect(hrefs).toEqual(expect.arrayContaining(trailparks.map(({ slug }) => `/oblast/${slug}/`)));
});

test("region in the URL hides the other regions", async () => {
  await renderPage("/#krkonose");

  expect(screen.getByRole("heading", { name: "Krkonoše" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Jizerské hory" })).not.toBeInTheDocument();
});

test("card opens and closes", async () => {
  await renderPage("/");
  const queryQrCode = () => screen.queryByRole("img", { name: /Harrachov/ });
  const card = screen.getByRole("link", { name: "Harrachov" });
  expect(queryQrCode()).not.toBeInTheDocument();

  fireEvent.click(card);
  expect(queryQrCode()).toBeInTheDocument();

  fireEvent.click(card);
  expect(queryQrCode()).not.toBeInTheDocument();
});

test("Ctrl/Cmd + click on a card leaves the link to the browser", async () => {
  await renderPage("/");
  const card = screen.getByRole("link", { name: "Harrachov" });
  // jsdom cannot open a page, so it must not get the click.
  const stopNavigation = vi.fn((event: Event) => event.preventDefault());
  window.addEventListener("click", stopNavigation, { once: true });
  fireEvent.click(card, { metaKey: true });

  expect(stopNavigation).toHaveBeenCalled();
  expect(card).toHaveAttribute("aria-expanded", "false");
});

test("the first card is open and only accounts say Donate", async () => {
  await renderPage("/");

  expect(screen.getAllByRole("link", { expanded: true })).toHaveLength(1);
  expect(screen.getAllByText("Přispět")).toHaveLength(
    trailparks.filter(({ bankAccountNumber }) => bankAccountNumber).length - 1
  );
  expect(screen.getAllByText("Zobrazit")).toHaveLength(
    trailparks.filter(({ bankAccountNumber }) => !bankAccountNumber).length
  );
});

test("region changes with the URL and can be cancelled", async () => {
  const { router } = await renderPage("/#krkonose");
  const showAll = screen.getByRole("link", { name: "Zobrazit všechny lokality" });
  expect(showAll).toHaveAttribute("href", "/#oblasti");

  // The router needs Request for navigation, jsdom does not have it.
  Object.assign(globalThis, { Request: globalThis.Request ?? class {} });
  await act(() => router.navigate("/#sumava"));
  expect(screen.getByRole("heading", { name: "Šumava" })).toBeInTheDocument();
  expect(screen.queryByRole("heading", { name: "Krkonoše" })).not.toBeInTheDocument();

  await act(() => router.navigate("/#oblasti"));
  expect(screen.getByRole("heading", { name: "Krkonoše" })).toBeInTheDocument();
});

test.each(["/oblast/neexistuje/", "/en/oblast/neexistuje/", "/xx/"])(
  "unknown address %s redirects to the homepage",
  async (url) => {
    Object.assign(globalThis, { Request: globalThis.Request ?? class {} });
    const { router } = await renderPage(url);

    await waitFor(() => expect(router.state.location.pathname).toBe("/"));
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(cs.titles.mainH1);
  }
);

test.each([
  ["/", "English", "/en/"],
  ["/en/", "Česky", "/"],
  ["/oblast/korenov/", "English", "/en/oblast/korenov/"],
  ["/en/o-webu/", "Česky", "/o-webu/"],
  ["/nic/tu/neni/", "English", "/en/"],
])("page %s links to its other language", async (url, name, href) => {
  await renderPage(url);

  expect(screen.getByRole("link", { name })).toHaveAttribute("href", href);
});

test("mobile menu opens and closes", async () => {
  await renderPage("/");
  const button = screen.getByRole("button", { name: "Menu" });
  expect(screen.getAllByRole("navigation", { name: "Hlavní menu" })).toHaveLength(1);

  fireEvent.click(button);
  const [, mobileMenu] = screen.getAllByRole("navigation", { name: "Hlavní menu" });
  expect(within(mobileMenu).getAllByRole("link")).toHaveLength(4);

  fireEvent.click(button);
  expect(screen.getAllByRole("navigation", { name: "Hlavní menu" })).toHaveLength(1);
});

test("other regions unfold on the locality page", async () => {
  await renderPage("/oblast/spindleruvmlyn/");
  expect(screen.getAllByRole("navigation", { name: "Pohoří" })).toHaveLength(1);

  fireEvent.click(screen.getByRole("button", { name: /^Krkonoše/ }));

  expect(screen.getAllByRole("navigation", { name: "Pohoří" })).toHaveLength(2);
});

test("link to the locality is copied and measured", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.assign(navigator, { clipboard: { writeText } });
  await renderPage("/en/oblast/korenov/");

  fireEvent.click(screen.getAllByRole("button", { name: "Copy link" })[0]);

  await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Link copied"));
  expect(writeText).toHaveBeenCalledWith("https://prispevkynabezky.cz/en/oblast/korenov/");
  expect(ReactGA.event).toHaveBeenCalledWith("TrailparkCopyLinkClicked", { trailparkId: 12 });
});

test("opening and closing a card is measured", async () => {
  await renderPage("/");
  const card = screen.getByRole("link", { name: "Kořenov, Paseky nad Jizerou" });

  fireEvent.click(card);
  expect(ReactGA.event).toHaveBeenLastCalledWith("TrailparkCardExpanded", { trailparkId: 12 });
  fireEvent.click(card);
  expect(ReactGA.event).toHaveBeenLastCalledWith("TrailparkCardCollapsed", { trailparkId: 12 });
});

test("account number is copied", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.assign(navigator, { clipboard: { writeText } });
  await renderPage("/oblast/korenov/");

  fireEvent.click(screen.getByRole("button", { name: "Kopírovat: Číslo účtu" }));

  expect(await screen.findByText("Zkopírováno")).toBeInTheDocument();
  expect(writeText).toHaveBeenCalledWith("123-4434000217/0100");
});

test.each(trailparks.map((trailpark) => [trailpark.slug, trailpark] as const))(
  "locality page %s shows its name and account",
  async (slug, { name, bankAccountNumber }) => {
    await renderPage(`/oblast/${slug}/`);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(name);
    expect(document.title).toContain(name);
    // The locality itself goes first, the closed cards of the others follow.
    expect(screen.getAllByText(bankAccountNumber ?? cs.trailpark.accountUnknown)[0]).toBeVisible();
  }
);

test.each([
  ["/", cs.titles.mainH1],
  ["/en/", en.titles.mainH1],
  ["/jak-prispet/", cs.titles.donate],
  ["/en/jak-prispet/", en.titles.donate],
  ["/o-webu/", cs.titles.about],
  ["/en/o-webu/", en.titles.about],
  ["/nic/tu/neni/", cs.titles.error],
])("page %s has the right heading", async (url, heading) => {
  await renderPage(url);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(heading);
});

test("page has tags for search engines and sharing", async () => {
  await renderPage("/en/oblast/korenov/");
  const getTag = (selector: string) => {
    const tags = document.head.querySelectorAll(selector);
    expect(tags).toHaveLength(1);
    return tags[0].getAttribute("content") ?? tags[0].getAttribute("href");
  };
  const csUrl = "https://prispevkynabezky.cz/oblast/korenov/";
  const enUrl = "https://prispevkynabezky.cz/en/oblast/korenov/";

  expect(document.documentElement.lang).toBe("en");
  expect(getTag('link[rel="canonical"]')).toBe(enUrl);
  expect(getTag('link[hreflang="cs"]')).toBe(csUrl);
  expect(getTag('link[hreflang="en"]')).toBe(enUrl);
  expect(getTag('link[hreflang="x-default"]')).toBe(csUrl);
  expect(getTag('meta[property="og:url"]')).toBe(enUrl);
  expect(getTag('meta[property="og:title"]')).toBe(document.title);
  expect(getTag('meta[name="description"]')).toContain("123-4434000217/0100");
  expect(getTag('meta[property="og:description"]')).toContain("123-4434000217/0100");
});

test("crash of a page shows the error page", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const Crash = () => {
    throw new Error("crash");
  };
  render(
    <MemoryRouter>
      <I18nextProvider i18n={i18nByLocale.cs}>
        <ErrorBoundary>
          <Crash />
        </ErrorBoundary>
      </I18nextProvider>
    </MemoryRouter>
  );

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(cs.titles.error);
});

test("both languages have the same texts", () => {
  const getKeys = (texts: object, prefix = ""): string[] =>
    Object.entries(texts).flatMap(([key, value]) =>
      typeof value === "string" ? prefix + key : getKeys(value, `${prefix}${key}.`)
    );

  expect(getKeys(en)).toEqual(getKeys(cs));
});
