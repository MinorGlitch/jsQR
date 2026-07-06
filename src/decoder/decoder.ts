import { createDecoder } from "./core";
import { decode as decodeData } from "./decodeData";

export const decode = createDecoder(decodeData);
