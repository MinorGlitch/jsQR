import type { BitStream } from "../BitStream";
import type { DecodedSegment } from "../types";

export function decodeECI(stream: BitStream): DecodedSegment {
  if (stream.readBits(1) === 0) {
    return {
      text: "",
      bytes: [],
      chunks: [{ type: "eci", assignmentNumber: stream.readBits(7) }],
    };
  }

  if (stream.readBits(1) === 0) {
    return {
      text: "",
      bytes: [],
      chunks: [{ type: "eci", assignmentNumber: stream.readBits(14) }],
    };
  }

  if (stream.readBits(1) === 0) {
    return {
      text: "",
      bytes: [],
      chunks: [{ type: "eci", assignmentNumber: stream.readBits(21) }],
    };
  }

  return {
    text: "",
    bytes: [],
    chunks: [{ type: "eci", assignmentNumber: -1 }],
  };
}
