import type { BitStream } from "../BitStream";
import type { DecodedSegment } from "../types";
import { characterCountSize } from "./helpers";

export function decodeByte(stream: BitStream, size: number): DecodedSegment {
  const bytes: number[] = [];
  let text = "";

  const length = stream.readBits(characterCountSize([8, 16, 16], size));
  for (let i = 0; i < length; i++) {
    bytes.push(stream.readBits(8));
  }

  try {
    text += decodeURIComponent(bytes.map((b) => `%${b.toString(16).padStart(2, "0")}`).join(""));
  } catch {
    // Keep the raw bytes even when the payload is not valid UTF-8.
  }

  return { bytes, text, chunks: [{ type: "byte", bytes, text }] };
}
