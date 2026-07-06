import type { BitStream } from "../BitStream";
import { shiftJISTable } from "../shiftJISTable";
import type { DecodedSegment } from "../types";
import { characterCountSize } from "./helpers";

export function decodeKanji(stream: BitStream, size: number): DecodedSegment {
  const bytes: number[] = [];
  let text = "";

  const length = stream.readBits(characterCountSize([8, 10, 12], size));
  for (let i = 0; i < length; i++) {
    const k = stream.readBits(13);

    let c = (Math.floor(k / 0xc0) << 8) | (k % 0xc0);
    if (c < 0x1f00) {
      c += 0x8140;
    } else {
      c += 0xc140;
    }

    bytes.push(c >> 8, c & 0xff);
    text += String.fromCharCode(shiftJISTable[c]);
  }

  return { bytes, text, chunks: [{ type: "kanji", bytes, text }] };
}
