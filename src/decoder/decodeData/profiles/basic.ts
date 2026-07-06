import type { DecodeDataProfile } from "../core";
import { MODE_ALPHANUMERIC, MODE_BYTE, MODE_NUMERIC } from "../modeBytes";
import { decodeAlphanumeric } from "../modes/alphanumeric";
import { decodeByte } from "../modes/byte";
import { decodeNumeric } from "../modes/numeric";

export const basicDecodeDataProfile: DecodeDataProfile = {
  modes: {
    [MODE_NUMERIC]: decodeNumeric,
    [MODE_ALPHANUMERIC]: decodeAlphanumeric,
    [MODE_BYTE]: decodeByte,
  },
};
