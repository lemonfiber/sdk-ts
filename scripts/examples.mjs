#!/usr/bin/env node
/**
 * Writes `dist/examples.mjs`: every example answer of the vendored contract, for
 * a surface to be tested against, with where a newer stack may answer a word
 * the contract does not name. Run by the build, after the client's own modules.
 */
import { copyFile, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { examplesIn } from "./contract/closed.mjs";

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

const newer = await readFile(at("scripts/contract/newer.mjs"), "utf8");
const examples = JSON.stringify(JSON.stringify(examplesIn(at("contract/web-api"))));

await writeFile(
  at("dist/examples.mjs"),
  `${newer}\nexport const EXAMPLES = JSON.parse(${examples});\n`,
);
await copyFile(at("scripts/contract/examples.d.mts"), at("dist/examples.d.mts"));
