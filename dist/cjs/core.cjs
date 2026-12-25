'use strict';

var scanner = require('./scanner-By0xeIJr.cjs');
var modeBytes = require('./modeBytes-BoF2x-KP.cjs');

const Mode = {
    Numeric: "numeric",
    Alphanumeric: "alphanumeric",
    Byte: "byte",
    Kanji: "kanji",
    ECI: "eci",
};

exports.createDecodeData = scanner.createDecodeData;
exports.createDecoder = scanner.createDecoder;
exports.createScanner = scanner.createScanner;
exports.MODE_ALPHANUMERIC = modeBytes.MODE_ALPHANUMERIC;
exports.MODE_BYTE = modeBytes.MODE_BYTE;
exports.MODE_ECI = modeBytes.MODE_ECI;
exports.MODE_KANJI = modeBytes.MODE_KANJI;
exports.MODE_NUMERIC = modeBytes.MODE_NUMERIC;
exports.MODE_TERMINATOR = modeBytes.MODE_TERMINATOR;
exports.Mode = Mode;
