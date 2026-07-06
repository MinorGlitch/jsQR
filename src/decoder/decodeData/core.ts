import { BitStream } from "./BitStream";
import { MODE_TERMINATOR } from "./modeBytes";
import type { DecodeData, DecodedSegment, DecodedQR } from "./types";

export type ModeDecoder = (stream: BitStream, size: number) => DecodedSegment;

export interface DecodeDataProfile {
  modes: Readonly<Record<number, ModeDecoder | undefined>>;
}

export function createDecodeData(profile: DecodeDataProfile): DecodeData {
  return (data: Uint8ClampedArray, version: number): DecodedQR | undefined => {
    const stream = new BitStream(data);

    // There are 3 sizes based on the version: 1-9, 10-26, and 27-40.
    const size = version <= 9 ? 0 : version <= 26 ? 1 : 2;

    const result: DecodedQR = {
      text: "",
      bytes: [],
      chunks: [],
      version,
    };

    while (stream.available() >= 4) {
      const mode = stream.readBits(4);
      if (mode === MODE_TERMINATOR) {
        return result;
      }

      const decodeMode = profile.modes[mode];
      if (!decodeMode) {
        throw new Error(`Unsupported QR data mode: ${mode.toString(16)}`);
      }

      const decoded = decodeMode(stream, size);
      result.text += decoded.text;
      result.bytes.push(...decoded.bytes);
      result.chunks.push(...decoded.chunks);
    }

    // If there is no data left, or the remaining bits are all 0, that counts as termination.
    if (stream.available() === 0 || stream.readBits(stream.available()) === 0) {
      return result;
    }

    return undefined;
  };
}
