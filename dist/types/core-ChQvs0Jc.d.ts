import { B as BitStream } from './BitStream-DLaExMgw.js';
import { c as DecodedSegment, D as DecodeData } from './types-B-_KRPnj.js';

type ModeDecoder = (stream: BitStream, size: number) => DecodedSegment;
interface DecodeDataProfile {
    modes: Readonly<Record<number, ModeDecoder | undefined>>;
}
declare function createDecodeData(profile: DecodeDataProfile): DecodeData;

export { createDecodeData as c };
export type { DecodeDataProfile as D, ModeDecoder as M };
