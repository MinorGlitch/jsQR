'use strict';

var modeBytes = require('../modeBytes-BoF2x-KP.cjs');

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

exports.MODE_ECI = modeBytes.MODE_ECI;
exports.decodeECI = decodeECI;
