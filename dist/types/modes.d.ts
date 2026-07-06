export { M as MODE_ALPHANUMERIC, a as MODE_BYTE, d as MODE_NUMERIC } from './modeBytes-DingUpFO.js';
import { B as BitStream } from './BitStream-DLaExMgw.js';
import { c as DecodedSegment } from './types-B-_KRPnj.js';

declare function decodeAlphanumeric(stream: BitStream, size: number): DecodedSegment;

declare function decodeByte(stream: BitStream, size: number): DecodedSegment;

declare function decodeNumeric(stream: BitStream, size: number): DecodedSegment;

export { decodeAlphanumeric, decodeByte, decodeNumeric };
