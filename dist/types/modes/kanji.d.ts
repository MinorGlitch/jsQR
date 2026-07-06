export { c as MODE_KANJI } from '../modeBytes-DingUpFO.js';
import { B as BitStream } from '../BitStream-DLaExMgw.js';
import { c as DecodedSegment } from '../types-B-_KRPnj.js';

declare function decodeKanji(stream: BitStream, size: number): DecodedSegment;

export { decodeKanji };
