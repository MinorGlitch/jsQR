import { createHash } from "node:crypto";
import { VERSIONS } from "./version";

it("preserves every version and error-correction table entry", () => {
  // Frozen from the complete object table at fa8d4f3 before compacting its storage.
  // Covers all 40 versions, alignment centers, information bits, and all four EC levels.
  const digest = createHash("sha256").update(JSON.stringify(VERSIONS)).digest("hex");
  expect(digest).toBe("41d8ff326036e395a421f2c672f7f2feb9037871e1fc0dea6299b0d92832ac2c");
});
