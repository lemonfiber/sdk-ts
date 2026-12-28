/**
 * The digest of the vendored contract, which names what the client was generated
 * from: an app built on this client hands it on, and whoever serves the app can
 * hold it to the contract they serve.
 *
 * It is taken over every file under `contract/web-api/` but the examples, which
 * nothing is generated from: a line per file in path order, `<sha256>  <path>`,
 * and the sha256 of those lines.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { join, sep } from "node:path";
import { byCodePoint } from "./artefact.mjs";
import { CONTRACT, DIRECTORY, INDEX } from "./vendored.mjs";

/** Where the directory keeps an example of each kind. */
const EXAMPLES = "examples/";

/** What the digest reads as where the copy is not the directory lemonfiber publishes. */
export const UNDIGESTED = "unknown";

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");

/** The digest of the copy under `root`. */
export async function digestOf(root) {
  const directory = join(root, CONTRACT, DIRECTORY);
  if (!existsSync(join(directory, INDEX))) return UNDIGESTED;
  const entries = await readdir(directory, { recursive: true, withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name).slice(directory.length + 1).split(sep).join("/"))
    .filter((file) => !file.startsWith(EXAMPLES))
    .toSorted(byCodePoint);
  const lines = await Promise.all(files.map(async (file) => `${sha256(await readFile(join(directory, file)))}  ${file}\n`));
  return `sha256:${sha256(lines.join(""))}`;
}
