'use strict';

var modeBytes = require('../modeBytes-BoF2x-KP.cjs');
var modes = require('../modes.cjs');
require('../helpers-BW6_HPWA.cjs');

const basicDecodeDataProfile = {
    modes: {
        [modeBytes.MODE_NUMERIC]: modes.decodeNumeric,
        [modeBytes.MODE_ALPHANUMERIC]: modes.decodeAlphanumeric,
        [modeBytes.MODE_BYTE]: modes.decodeByte,
    },
};

exports.basicDecodeDataProfile = basicDecodeDataProfile;
