import { getIban, getTrailparkSpayd } from "./spayd-generator";

test("IBAN matches the example of the Czech National Bank", () => {
  expect(getIban("19-2000145399", "0800")).toBe("CZ6508000000192000145399");
});

test("payment contains the variable symbol only when there is one", () => {
  const bankAccountNumber = "19-2000145399/0800";
  const payment =
    "SPD*1.0*ACC:CZ6508000000192000145399*AM:100*CC:CZK*MSG:Pres www.prispevkynabezky.cz prispevek na upravu trati.";

  expect(getTrailparkSpayd({ bankAccountNumber, variableSymbol: null })).toBe(payment);
  expect(getTrailparkSpayd({ bankAccountNumber, variableSymbol: 123 })).toBe(`${payment}*X-VS:123`);
  expect(getTrailparkSpayd({ bankAccountNumber: null, variableSymbol: null })).toBeNull();
});
