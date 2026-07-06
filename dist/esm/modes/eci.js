export { b as MODE_ECI } from '../modeBytes-DBceW99a.js';

function decodeECI(stream) {
    if (stream.readBits(1) === 0) {
        return {
            text: "",
            bytes: [],
            chunks: [{ type: "eci", assignmentNumber: stream.readBits(7) }],
        };
    }
    if (stream.readBits(1) === 0) {
        return {
            text: "",
            bytes: [],
            chunks: [{ type: "eci", assignmentNumber: stream.readBits(14) }],
        };
    }
    if (stream.readBits(1) === 0) {
        return {
            text: "",
            bytes: [],
            chunks: [{ type: "eci", assignmentNumber: stream.readBits(21) }],
        };
    }
    return {
        text: "",
        bytes: [],
        chunks: [{ type: "eci", assignmentNumber: -1 }],
    };
}

export { decodeECI };
