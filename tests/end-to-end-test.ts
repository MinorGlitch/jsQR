import { readFile, readdir } from "node:fs/promises";
import * as path from "node:path";
import jsQR from "../src";
import basic from "../src/basic";
import * as helpers from "./helpers";

describe("end to end", async () => {
  const tests = (await readdir(path.join("tests", "end-to-end"))).filter((n) => !n.includes("."));
  for (const t of tests) {
    it(t, async () => {
      const inputImage = await helpers.loadPng(path.join("tests", "end-to-end", t, "input.png"));
      const expectedOutput = JSON.parse(
        await readFile(path.join("tests", "end-to-end", t, "output.json"), "utf8"),
      );
      expect(jsQR(inputImage.data, inputImage.width, inputImage.height)).toEqual(expectedOutput);
      // Basic mode intentionally rejects ECI and Kanji. All other outcomes,
      // including unreadable photographs, must match the original full fixtures.
      const basicExpected = expectedOutput?.chunks.some(
        (chunk: { type: string }) => chunk.type === "eci" || chunk.type === "kanji",
      )
        ? null
        : expectedOutput;
      expect(basic(inputImage.data, inputImage.width, inputImage.height)).toEqual(basicExpected);
    });
  }
});
