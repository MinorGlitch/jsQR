import { decode } from "./decoder/decoder";
import { createScanner } from "./scanner";

export type { JsQR, Options, QRCode } from "./scanner";

const jsQR = createScanner(decode);

export default jsQR;
