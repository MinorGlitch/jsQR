import type { DecodeDataProfile } from "../core";
import { MODE_ALPHANUMERIC, MODE_BYTE, MODE_ECI, MODE_KANJI, MODE_NUMERIC } from "../modeBytes";
import { decodeAlphanumeric } from "../modes/alphanumeric";
import { decodeByte } from "../modes/byte";
import { decodeECI } from "../modes/eci";
import { decodeKanji } from "../modes/kanji";
import { decodeNumeric } from "../modes/numeric";

export const fullDecodeDataProfile: DecodeDataProfile = {
  modes: {
    [MODE_ECI]: decodeECI,
    [MODE_NUMERIC]: decodeNumeric,
    [MODE_ALPHANUMERIC]: decodeAlphanumeric,
    [MODE_BYTE]: decodeByte,
    [MODE_KANJI]: decodeKanji,
  },
};
