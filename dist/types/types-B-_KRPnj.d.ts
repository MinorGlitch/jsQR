declare const Mode: {
    readonly Numeric: "numeric";
    readonly Alphanumeric: "alphanumeric";
    readonly Byte: "byte";
    readonly Kanji: "kanji";
    readonly ECI: "eci";
};
type Mode = (typeof Mode)[keyof typeof Mode];
interface Chunk {
    type: Mode;
    text: string;
}
interface ByteChunk extends Chunk {
    type: "byte" | "kanji";
    bytes: number[];
}
interface ECIChunk {
    type: "eci";
    assignmentNumber: number;
}
type Chunks = Array<Chunk | ByteChunk | ECIChunk>;
interface DecodedQR {
    text: string;
    bytes: number[];
    chunks: Chunks;
    version: number;
}
interface DecodedSegment {
    text: string;
    bytes: number[];
    chunks: Chunks;
}
type DecodeData = (data: Uint8ClampedArray, version: number) => DecodedQR | undefined;

export { Mode as M };
export type { ByteChunk as B, Chunk as C, DecodeData as D, ECIChunk as E, Chunks as a, DecodedQR as b, DecodedSegment as c };
