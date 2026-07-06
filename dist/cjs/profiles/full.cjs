'use strict';

var modeBytes = require('../modeBytes-BoF2x-KP.cjs');
var modes = require('../modes.cjs');
var modes_eci = require('../modes/eci.cjs');
var modes_kanji = require('../modes/kanji.cjs');
require('../helpers-BW6_HPWA.cjs');

const fullDecodeDataProfile = {
    modes: {
        [modeBytes.MODE_ECI]: modes_eci.decodeECI,
        [modeBytes.MODE_NUMERIC]: modes.decodeNumeric,
        [modeBytes.MODE_ALPHANUMERIC]: modes.decodeAlphanumeric,
        [modeBytes.MODE_BYTE]: modes.decodeByte,
        [modeBytes.MODE_KANJI]: modes_kanji.decodeKanji,
    },
};

exports.fullDecodeDataProfile = fullDecodeDataProfile;
