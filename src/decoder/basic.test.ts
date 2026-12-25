import { loadBinarized } from "../../tests/helpers";
import { decode } from "./basic";

describe("basic profile decode", () => {
  it("decodes numeric, alphanumeric, and byte mode QR codes", async () => {
    const numeric = await loadBinarized("./src/decoder/test-data/numeric.png");
    const alphanumeric = await loadBinarized("./src/decoder/test-data/alphanumeric.png");
    const byte = await loadBinarized("./src/decoder/test-data/byte.png");

    expect(decode(numeric)?.text).toBe("123456789");
    expect(decode(alphanumeric)?.text).toBe("ABCD1234");
    expect(decode(byte)?.text).toBe("Test");
  });

  it("decodes a clean version 23 code at error correction level L", async () => {
    const data = await loadBinarized("./src/decoder/test-data/version-23-l.png");
    const result = decode(data);
    expect(result?.version).toBe(23);
    expect(result?.text).toBe("Version 23-L regression fixture. ".repeat(40).slice(0, 1091));
  });

  it("returns null for modes excluded from the basic profile", async () => {
    const kanji = await loadBinarized("./src/decoder/test-data/kanji.png");
    const eci = await loadBinarized("./src/decoder/test-data/eci.png");

    expect(decode(kanji)).toBeNull();
    expect(decode(eci)).toBeNull();
  });
});
