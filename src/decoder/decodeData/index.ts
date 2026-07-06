import { createDecodeData } from "./core";
import { fullDecodeDataProfile } from "./profiles/full";

export { Mode } from "./types";
export type {
  ByteChunk,
  Chunk,
  Chunks,
  DecodedQR,
  DecodedSegment,
  DecodeData,
  ECIChunk,
  Mode as ModeName,
} from "./types";

export const decode = createDecodeData(fullDecodeDataProfile);
