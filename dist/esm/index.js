import { c as createDecodeData, a as createDecoder, b as createScanner } from './scanner-BMd3pz4j.js';
import { fullDecodeDataProfile } from './profiles/full.js';
import './modeBytes-DBceW99a.js';
import './modes.js';
import './helpers-BfE60lmu.js';
import './modes/eci.js';
import './modes/kanji.js';

const decode$1 = createDecodeData(fullDecodeDataProfile);

const decode = createDecoder(decode$1);

const jsQR = createScanner(decode);

export { jsQR as default };
