import { a as MODE_BYTE, M as MODE_ALPHANUMERIC, d as MODE_NUMERIC } from '../modeBytes-DBceW99a.js';
import { decodeByte, decodeAlphanumeric, decodeNumeric } from '../modes.js';
import '../helpers-BfE60lmu.js';

const basicDecodeDataProfile = {
    modes: {
        [MODE_NUMERIC]: decodeNumeric,
        [MODE_ALPHANUMERIC]: decodeAlphanumeric,
        [MODE_BYTE]: decodeByte,
    },
};

export { basicDecodeDataProfile };
