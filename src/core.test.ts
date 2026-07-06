import { loadBinarized } from "../tests/helpers";
import { createDecodeData, createDecoder } from "./core";
import { decodeNumeric, MODE_NUMERIC } from "./modes";

describe("composable decoder", () => {
  it("only includes modes that the caller adds to its profile", async () => {
    const decodeData = createDecodeData({
      modes: {
        [MODE_NUMERIC]: decodeNumeric,
      },
    });
    const decode = createDecoder(decodeData);

    const numeric = await loadBinarized("./src/decoder/test-data/numeric.png");
    const byte = await loadBinarized("./src/decoder/test-data/byte.png");

    expect(decode(numeric)?.text).toBe("123456789");
    expect(decode(byte)).toBeNull();
  });
});
