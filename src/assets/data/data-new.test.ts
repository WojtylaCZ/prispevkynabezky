/** @jest-environment node */
import fs from "fs";
import path from "path";
import Jimp from "jimp";
import QRCode from "qrcode";
import { getTrailparkSpayd, qrCodeOptions } from "../../tooling/spayd-generator";
import { data } from "./data-new";

const qrDir = path.join(__dirname, "qr-codes-new");
const trailparks = data.flatMap((district) => district.trailparks);
const withAccount = trailparks.filter(({ bankAccountNumber }) => bankAccountNumber);

/** Black and white squares of a QR code image, row by row. */
const readSquares = async (file: string, size: number) => {
  const { bitmap } = await Jimp.read(path.join(qrDir, file));
  const squareWidth = bitmap.width / (size + 2 * qrCodeOptions.margin);
  const getPixel = (square: number) =>
    Math.floor((square + qrCodeOptions.margin + 0.5) * squareWidth);

  return Array.from({ length: size * size }, (_, i) => {
    const x = getPixel(i % size);
    const y = getPixel(Math.floor(i / size));
    return bitmap.data[(y * bitmap.width + x) * 4] < 128 ? 1 : 0;
  });
};

test("ids and slugs are unique", () => {
  expect(new Set(trailparks.map(({ id }) => id)).size).toBe(trailparks.length);
  expect(new Set(trailparks.map(({ slug }) => slug)).size).toBe(trailparks.length);
});

test("slugs, accounts and dates have the right format", () => {
  trailparks.forEach(({ slug, bankAccountNumber, checkedAt }) => {
    expect(slug).toMatch(/^[a-z0-9-]+$/);
    expect(bankAccountNumber ?? "1/0100").toMatch(/^(\d{1,6}-)?\d{1,10}\/\d{4}$/);
    expect(checkedAt).toMatch(/^\d{1,2}\.\d{1,2}\.\d{4}$/);
  });
});

test("every account has a QR code and there are no unused ones", () => {
  // Jest replaces an imported image with its file name.
  const used = trailparks.flatMap(({ qrImage }) => qrImage ?? []);

  expect(used).toHaveLength(withAccount.length);
  expect([...used].sort()).toEqual(fs.readdirSync(qrDir).sort());
});

// The most important test: donations must go to the right account. If it fails, run `yarn qr:generate`.
test.each(withAccount.map((trailpark) => [trailpark.name, trailpark] as const))(
  "QR code pays to the account of %s",
  async (_, trailpark) => {
    const { modules } = QRCode.create(getTrailparkSpayd(trailpark)!, qrCodeOptions);

    const squares = await readSquares(trailpark.qrImage!, modules.size);
    expect(squares.join("")).toBe(Array.from(modules.data).join(""));
  }
);
