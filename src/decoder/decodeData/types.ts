export const Mode = {
  Numeric: "numeric",
  Alphanumeric: "alphanumeric",
  Byte: "byte",
  Kanji: "kanji",
  ECI: "eci",
} as const;

export type Mode = (typeof Mode)[keyof typeof Mode];

export interface Chunk {
  type: Mode;
  text: string;
}

export interface ByteChunk extends Chunk {
  type: "byte" | "kanji";
  bytes: number[];
}

export interface ECIChunk {
  type: "eci";
  assignmentNumber: number;
}

export type Chunks = Array<Chunk | ByteChunk | ECIChunk>;

export interface DecodedQR {
  text: string;
  bytes: number[];
  chunks: Chunks;
  version: number;
}

export interface DecodedSegment {
  text: string;
  bytes: number[];
  chunks: Chunks;
}

export type DecodeData = (data: Uint8ClampedArray, version: number) => DecodedQR | undefined;
