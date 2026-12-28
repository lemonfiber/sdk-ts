/**
 * The digest naming the contract the client was generated from: the one a
 * release computes over the same files, whatever the examples say.
 */
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { UNDIGESTED, digestOf } from "./digest.mjs";
import { artefact, kind, laidOut, removed, tree, written } from "./fixtures.mjs";
import { run } from "./index.mjs";

const roots = [];
afterEach(async () => {
  vi.restoreAllMocks();
  await Promise.all(roots.splice(0).map(removed));
});

const PULL = artefact({ pull: kind({ type: "string" }) });

const held = async (layout) => {
  const root = await tree(PULL, { layout });
  roots.push(root);
  return root;
};

const hex = (text) => createHash("sha256").update(text).digest("hex");

describe("the digest of the vendored contract", () => {
  it("is taken over each file's own digest and path, in path order", async () => {
    const root = await held("single");
    await laidOut(root, new Map([["index.json", { a: 1 }], ["defs/B.json", 2], ["defs/a.json", 3]]));
    const lines = [
      `${hex("2")}  defs/B.json\n`,
      `${hex("3")}  defs/a.json\n`,
      `${hex('{"a":1}')}  index.json\n`,
    ];
    expect(await digestOf(root)).toBe(`sha256:${hex(lines.join(""))}`);
  });

  it("moves with a file of the contract and not with an example", async () => {
    const root = await held("directory");
    const first = await digestOf(root);
    await mkdir(join(root, "contract", "web-api", "examples", "kinds"), { recursive: true });
    await writeFile(join(root, "contract", "web-api", "examples", "kinds", "pull.json"), "{}");
    expect(await digestOf(root)).toBe(first);
    await writeFile(join(root, "contract", "web-api", "index.json"), "{}");
    expect(await digestOf(root)).not.toBe(first);
  });

  it("is written beside the types, and says it is unknown for a copy that is one file", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    const directory = await held("directory");
    expect(await run(directory)).toBe(0);
    expect(await written(directory, "contract-digest.ts")).toContain(
      `export const CONTRACT_DIGEST: string = "${await digestOf(directory)}";`,
    );
    const single = await held("single");
    expect(await digestOf(single)).toBe(UNDIGESTED);
  });
});
