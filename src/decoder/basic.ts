import { createDecoder } from "./core";
import { decode as decodeData } from "./decodeData/basic";

export const decode = createDecoder(decodeData);
