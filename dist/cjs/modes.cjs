'use strict';

var modeBytes = require('./modeBytes-BoF2x-KP.cjs');
var helpers = require('./helpers-BW6_HPWA.cjs');

const ALPHANUMERIC_CHARACTER_CODES = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    " ",
    "$",
    "%",
    "*",
    "+",
    "-",
    ".",
    "/",
    ":",
];
function decodeAlphanumeric(stream, size) {
    const bytes = [];
    let text = "";
    let length = stream.readBits(helpers.characterCountSize([9, 11, 13], size));
    while (length >= 2) {
        const v = stream.readBits(11);
        const a = Math.floor(v / 45);
        const b = v % 45;
        const aChar = ALPHANUMERIC_CHARACTER_CODES[a];
        const bChar = ALPHANUMERIC_CHARACTER_CODES[b];
        if (aChar === undefined || bChar === undefined) {
            throw new Error("Invalid alphanumeric value");
        }
        bytes.push(aChar.charCodeAt(0), bChar.charCodeAt(0));
        text += aChar + bChar;
        length -= 2;
    }
    if (length === 1) {
        const a = stream.readBits(6);
        const aChar = ALPHANUMERIC_CHARACTER_CODES[a];
        if (aChar === undefined) {
            throw new Error("Invalid alphanumeric value");
        }
        bytes.push(aChar.charCodeAt(0));
        text += aChar;
    }
    return { bytes, text, chunks: [{ type: "alphanumeric", text }] };
}

function decodeByte(stream, size) {
    const bytes = [];
    let text = "";
    const length = stream.readBits(helpers.characterCountSize([8, 16, 16], size));
    for (let i = 0; i < length; i++) {
        bytes.push(stream.readBits(8));
    }
    try {
        text += decodeURIComponent(bytes.map((b) => `%${b.toString(16).padStart(2, "0")}`).join(""));
    }
    catch {
        // Keep the raw bytes even when the payload is not valid UTF-8.
    }
    return { bytes, text, chunks: [{ type: "byte", bytes, text }] };
}

function decodeNumeric(stream, size) {
    const bytes = [];
    let text = "";
    let length = stream.readBits(helpers.characterCountSize([10, 12, 14], size));
    while (length >= 3) {
        const num = stream.readBits(10);
        if (num >= 1000) {
            throw new Error("Invalid numeric value above 999");
        }
        const a = Math.floor(num / 100);
        const b = Math.floor(num / 10) % 10;
        const c = num % 10;
        bytes.push(48 + a, 48 + b, 48 + c);
        text += a.toString() + b.toString() + c.toString();
        length -= 3;
    }
    if (length === 2) {
        const num = stream.readBits(7);
        if (num >= 100) {
            throw new Error("Invalid numeric value above 99");
        }
        const a = Math.floor(num / 10);
        const b = num % 10;
        bytes.push(48 + a, 48 + b);
        text += a.toString() + b.toString();
    }
    else if (length === 1) {
        const num = stream.readBits(4);
        if (num >= 10) {
            throw new Error("Invalid numeric value above 9");
        }
        bytes.push(48 + num);
        text += num.toString();
    }
    return { bytes, text, chunks: [{ type: "numeric", text }] };
}

exports.MODE_ALPHANUMERIC = modeBytes.MODE_ALPHANUMERIC;
exports.MODE_BYTE = modeBytes.MODE_BYTE;
exports.MODE_NUMERIC = modeBytes.MODE_NUMERIC;
exports.decodeAlphanumeric = decodeAlphanumeric;
exports.decodeByte = decodeByte;
exports.decodeNumeric = decodeNumeric;
