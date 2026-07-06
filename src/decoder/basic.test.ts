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

  it("returns null for modes excluded from the basic profile", async () => {
    const kanji = await loadBinarized("./src/decoder/test-data/kanji.png");
    const eci = await loadBinarized("./src/decoder/test-data/eci.png");

    expect(decode(kanji)).toBeNull();
    expect(decode(eci)).toBeNull();
  });
});
