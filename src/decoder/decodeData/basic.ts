import { createDecodeData } from "./core";
import { basicDecodeDataProfile } from "./profiles/basic";

export type {
  ByteChunk,
  Chunk,
  Chunks,
  DecodedQR,
  DecodedSegment,
  DecodeData,
  ECIChunk,
  Mode,
} from "./types";

export const decode = createDecodeData(basicDecodeDataProfile);
