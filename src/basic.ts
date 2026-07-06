import { decode } from "./decoder/basic";
import { createScanner } from "./scanner";

export type { JsQR, Options, QRCode } from "./scanner";

const jsQR = createScanner(decode);

export default jsQR;
