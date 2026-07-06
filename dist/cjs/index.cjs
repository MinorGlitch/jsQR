'use strict';

var scanner = require('./scanner-ywk5aJtc.cjs');
var profiles_full = require('./profiles/full.cjs');
require('./modeBytes-BoF2x-KP.cjs');
require('./modes.cjs');
require('./helpers-BW6_HPWA.cjs');
require('./modes/eci.cjs');
require('./modes/kanji.cjs');

const decode$1 = scanner.createDecodeData(profiles_full.fullDecodeDataProfile);

const decode = scanner.createDecoder(decode$1);

const jsQR = scanner.createScanner(decode);

module.exports = jsQR;
