import { c as MODE_KANJI, a as MODE_BYTE, M as MODE_ALPHANUMERIC, d as MODE_NUMERIC, b as MODE_ECI } from '../modeBytes-DBceW99a.js';
import { decodeByte, decodeAlphanumeric, decodeNumeric } from '../modes.js';
import { decodeECI } from '../modes/eci.js';
import { decodeKanji } from '../modes/kanji.js';
import '../helpers-BfE60lmu.js';

const fullDecodeDataProfile = {
    modes: {
        [MODE_ECI]: decodeECI,
        [MODE_NUMERIC]: decodeNumeric,
        [MODE_ALPHANUMERIC]: decodeAlphanumeric,
        [MODE_BYTE]: decodeByte,
        [MODE_KANJI]: decodeKanji,
    },
};

export { fullDecodeDataProfile };
