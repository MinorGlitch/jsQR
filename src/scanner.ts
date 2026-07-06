import { binarize } from "./binarizer";
import type { BitMatrix } from "./BitMatrix";
import type { MatrixDecoder } from "./decoder/core";
import type { Chunks } from "./decoder/decodeData/types";
import { extract } from "./extractor";
import { locate, type Point } from "./locator";

export interface QRCode {
  binaryData: number[];
  data: string;
  chunks: Chunks;
  version: number;
  location: {
    topRightCorner: Point;
    topLeftCorner: Point;
    bottomRightCorner: Point;
    bottomLeftCorner: Point;

    topRightFinderPattern: Point;
    topLeftFinderPattern: Point;
    bottomLeftFinderPattern: Point;

    bottomRightAlignmentPattern?: Point;
  };
}

function scan(matrix: BitMatrix, decode: MatrixDecoder): QRCode | null {
  const locations = locate(matrix);
  if (!locations) {
    return null;
  }

  for (const location of locations) {
    const extracted = extract(matrix, location);
    const decoded = decode(extracted.matrix);
    if (decoded) {
      return {
        binaryData: decoded.bytes,
        data: decoded.text,
        chunks: decoded.chunks,
        version: decoded.version,
        location: {
          topRightCorner: extracted.mappingFunction(location.dimension, 0),
          topLeftCorner: extracted.mappingFunction(0, 0),
          bottomRightCorner: extracted.mappingFunction(location.dimension, location.dimension),
          bottomLeftCorner: extracted.mappingFunction(0, location.dimension),

          topRightFinderPattern: location.topRight,
          topLeftFinderPattern: location.topLeft,
          bottomLeftFinderPattern: location.bottomLeft,

          bottomRightAlignmentPattern: location.alignmentPattern,
        },
      };
    }
  }
  return null;
}

export interface Options {
  inversionAttempts?: "dontInvert" | "onlyInvert" | "attemptBoth" | "invertFirst";
}

const defaultOptions: Options = {
  inversionAttempts: "attemptBoth",
};

export type JsQR = (
  data: Uint8ClampedArray,
  width: number,
  height: number,
  providedOptions?: Options,
) => QRCode | null;

export function createScanner(decode: MatrixDecoder): JsQR {
  const jsQR: JsQR = (
    data: Uint8ClampedArray,
    width: number,
    height: number,
    providedOptions: Options = {},
  ): QRCode | null => {
    const options = { ...defaultOptions, ...providedOptions };

    const shouldInvert = options.inversionAttempts !== "dontInvert";
    const tryInvertedFirst =
      options.inversionAttempts === "onlyInvert" || options.inversionAttempts === "invertFirst";
    const { binarized, inverted } = binarize(data, width, height, shouldInvert);
    let result = scan(tryInvertedFirst ? inverted : binarized, decode);
    if (
      !result &&
      (options.inversionAttempts === "attemptBoth" || options.inversionAttempts === "invertFirst")
    ) {
      result = scan(tryInvertedFirst ? binarized : inverted, decode);
    }
    return result;
  };

  (jsQR as JsQR & { default: JsQR }).default = jsQR;
  return jsQR;
}
