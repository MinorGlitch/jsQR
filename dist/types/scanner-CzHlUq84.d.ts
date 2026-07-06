import { b as DecodedQR, D as DecodeData, a as Chunks } from './types-B-_KRPnj.js';

declare class BitMatrix {
    static createEmpty(width: number, height: number): BitMatrix;
    width: number;
    height: number;
    private data;
    constructor(data: Uint8ClampedArray, width: number);
    get(x: number, y: number): boolean;
    set(x: number, y: number, v: boolean): void;
    setRegion(left: number, top: number, width: number, height: number, v: boolean): void;
}

type MatrixDecoder = (matrix: BitMatrix | null) => DecodedQR | null;
declare function createDecoder(decodeData: DecodeData): MatrixDecoder;

interface Point {
    x: number;
    y: number;
}

interface QRCode {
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
interface Options {
    inversionAttempts?: "dontInvert" | "onlyInvert" | "attemptBoth" | "invertFirst";
}
type JsQR = (data: Uint8ClampedArray, width: number, height: number, providedOptions?: Options) => QRCode | null;
declare function createScanner(decode: MatrixDecoder): JsQR;

export { createScanner as a, createDecoder as c };
export type { JsQR as J, MatrixDecoder as M, Options as O, QRCode as Q };
