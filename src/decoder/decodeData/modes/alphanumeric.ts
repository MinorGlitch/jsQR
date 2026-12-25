import type { BitStream } from "../BitStream";
import type { DecodedSegment } from "../types";
import { characterCountSize } from "./helpers";

const ALPHANUMERIC_CHARACTER_CODES = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";

export function decodeAlphanumeric(stream: BitStream, size: number): DecodedSegment {
  const bytes: number[] = [];
  let text = "";

  let length = stream.readBits(characterCountSize([9, 11, 13], size));
  while (length >= 2) {
    const v = stream.readBits(11);

    const a = Math.floor(v / 45);
    const b = v % 45;
    const aChar = ALPHANUMERIC_CHARACTER_CODES[a];
    const bChar = ALPHANUMERIC_CHARACTER_CODES[b];
    if (aChar === undefined || bChar === undefined) {
      throw new Error("Invalid alphanumeric value");
    }

    bytes.push(aChar.charCodeAt(0), bChar.charCodeAt(0));
    text += aChar + bChar;
    length -= 2;
  }

  if (length === 1) {
    const a = stream.readBits(6);
    const aChar = ALPHANUMERIC_CHARACTER_CODES[a];
    if (aChar === undefined) {
      throw new Error("Invalid alphanumeric value");
    }

    bytes.push(aChar.charCodeAt(0));
    text += aChar;
  }

  return { bytes, text, chunks: [{ type: "alphanumeric", text }] };
}
