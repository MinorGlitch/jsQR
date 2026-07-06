import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";
import dts from "rollup-plugin-dts";

const input = {
  index: "src/index.ts",
  basic: "src/basic.ts",
  core: "src/core.ts",
  modes: "src/modes.ts",
  "modes/eci": "src/modes/eci.ts",
  "modes/kanji": "src/modes/kanji.ts",
  "profiles/basic": "src/profiles/basic.ts",
  "profiles/full": "src/profiles/full.ts",
};

const jsPlugins = [
  typescript({
    tsconfig: "./tsconfig.json",
    declaration: false,
    declarationMap: false,
    noForceEmit: true,
  }),
];

const treeshake = {
  moduleSideEffects: false,
};

const browserPlugins = [
  ...jsPlugins,
  terser({
    format: {
      comments: false,
    },
  }),
];

export default [
  {
    input,
    output: [
      {
        dir: "dist/esm",
        entryFileNames: "[name].js",
        format: "esm",
      },
      {
        dir: "dist/cjs",
        chunkFileNames: "[name]-[hash].cjs",
        entryFileNames: "[name].cjs",
        exports: "auto",
        format: "cjs",
      },
    ],
    plugins: jsPlugins,
    treeshake,
  },
  {
    input: "src/index.ts",
    output: {
      file: "dist/jsQR.js",
      format: "umd",
      exports: "default",
      name: "jsQR",
    },
    plugins: browserPlugins,
    treeshake,
  },
  {
    input: "src/basic.ts",
    output: {
      file: "dist/jsQR.basic.js",
      format: "umd",
      exports: "default",
      name: "jsQR",
    },
    plugins: browserPlugins,
    treeshake,
  },
  {
    input,
    output: {
      dir: "dist/types",
      entryFileNames: "[name].d.ts",
      format: "esm",
    },
    plugins: [dts()],
  },
];
