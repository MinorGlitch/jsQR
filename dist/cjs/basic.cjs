'use strict';

var scanner = require('./scanner-DTlzO7-w.cjs');
var profiles_basic = require('./profiles/basic.cjs');
require('./modeBytes-BoF2x-KP.cjs');
require('./modes.cjs');
require('./helpers-BW6_HPWA.cjs');

const decode$1 = scanner.createDecodeData(profiles_basic.basicDecodeDataProfile);

const decode = scanner.createDecoder(decode$1);

const jsQR = scanner.createScanner(decode);

module.exports = jsQR;
