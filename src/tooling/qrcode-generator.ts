import QRCode from "qrcode";
import { getTrailparkSpayd, qrCodeOptions } from "./spayd-generator";

require.extensions[".png"] = function () {};
// eslint-disable-next-line
import { data } from "../assets/data/data-new";

data
  .flatMap((district) => district.trailparks)
  .forEach((trailpark) => {
    const spayd = getTrailparkSpayd(trailpark);
    if (!spayd) return;

    const filename = `Id${trailpark.id}_${trailpark.bankAccountNumber!.replace(/[-/]/g, "_")}`;

    console.log(spayd);
    console.log(`import ${filename} from "./qr-codes-new/${filename}.png"`);

    QRCode.toFile(`./src/assets/data/qr-codes-new/${filename}.png`, spayd, qrCodeOptions);
  });
