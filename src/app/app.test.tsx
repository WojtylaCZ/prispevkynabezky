import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import cs from "../assets/locales/cs/translation.json";
import en from "../assets/locales/en/translation.json";
import { routes } from "./app-router";
import i18n from "./i18n";
import { regions } from "./regions";

jest.mock("react-ga4");

const trailparks = regions.flatMap((region) => region.trailparks);

const renderPage = async (url: string) => {
  await i18n.changeLanguage(url.startsWith("/en/") ? "en" : "cs");
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
};

beforeEach(() => {
  Element.prototype.scrollIntoView = jest.fn();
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

test("account number is copied", async () => {
  const writeText = jest.fn().mockResolvedValue(undefined);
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

test("both languages have the same texts", () => {
  const getKeys = (texts: object, prefix = ""): string[] =>
    Object.entries(texts).flatMap(([key, value]) =>
      typeof value === "string" ? prefix + key : getKeys(value, `${prefix}${key}.`)
    );

  expect(getKeys(en)).toEqual(getKeys(cs));
});
