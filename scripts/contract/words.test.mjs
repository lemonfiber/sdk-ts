/**
 * A closed set of words an answer carries, written as the words it lists and a
 * word it does not.
 */
import { describe, expect, it } from "vitest";
import { artefact, kind, sources } from "./fixtures.mjs";

const STATE = { description: "Where it stands.", type: "string", enum: ["ready", "waiting"] };

const written = (definitions) => sources(artefact({ word: kind({ $ref: "#/$defs/Held" }, definitions) })).get("kinds/word.ts");

describe("a closed set of words", () => {
  it("writes the word it does not list once, as a string no listed word or plain string is", () => {
    const files = sources(artefact({ word: kind({ $ref: "#/$defs/State" }, { State: STATE }) }));
    expect(files.get("unlisted.ts")).toContain("declare const unlisted: unique symbol;");
    expect(files.get("unlisted.ts")).toContain("export type Unlisted = string & { readonly [unlisted]: true };");
    expect(files.get("index.ts")).toContain('export * from "./unlisted.js";');
  });

  it("admits a word it does not list beside an enum of words, importing it", () => {
    const source = sources(artefact({ word: kind({ $ref: "#/$defs/State" }, { State: STATE }) })).get("kinds/word.ts");
    expect(source).toContain('import type { Unlisted } from "../unlisted.js";');
    expect(source).toContain('export type State = "ready" | "waiting" | Unlisted;');
  });

  it("admits one beside a set of words written as constants, and beside the only word a set lists", () => {
    const source = written({
      Held: {
        type: "object",
        properties: {
          side: { oneOf: [{ type: "string", const: "left" }, { const: "right" }] },
          only: { type: "string", enum: ["alone"] },
        },
        required: ["side", "only"],
      },
    });
    expect(source).toContain('  side: "left" | "right" | Unlisted;');
    expect(source).toContain('  only: "alone" | Unlisted;');
  });

  it("leaves a set that is not of words, and a lone constant, as they are", () => {
    const source = written({
      Held: {
        type: "object",
        properties: {
          level: { type: "integer", enum: [1, 2] },
          on: { oneOf: [{ const: true }, { const: false }] },
          tag: { type: "string", const: "fixed" },
        },
        required: ["level", "on", "tag"],
      },
    });
    expect(source).toContain("  level: 1 | 2;");
    expect(source).toContain("  on: true | false;");
    expect(source).toContain('  tag: "fixed";');
    expect(source).not.toContain("Unlisted");
  });

  it("leaves the tag that picks a variant a constant, so the tag still tells the variants apart", () => {
    const variant = (tag, field) => ({
      type: "object",
      properties: { type: { type: "string", const: tag }, [field]: { type: "string" } },
      required: ["type", field],
    });
    const source = written({ Held: { oneOf: [variant("seen", "when"), variant("lost", "why")] } });
    expect(source).toContain('  type: "seen";');
    expect(source).toContain('  type: "lost";');
    expect(source).toContain("export type Held = HeldSeen | HeldLost;");
    expect(source).not.toContain("Unlisted");
  });
});
