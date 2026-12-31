/**
 * Each word of a closed set the contract's example answers hold, and what this
 * package makes of an answer holding one it was not generated with.
 */
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { parse } from "../../src/envelope.ts";
import { examplesIn } from "./closed.mjs";
import { NEWER, withNewer } from "./newer.mjs";

const examples = examplesIn(fileURLToPath(new URL("../../contract/web-api", import.meta.url)));

/** The fewest closed sets the contract's examples have ever reached. */
const FEWEST_SETS = 100;

const places = Object.entries(examples).flatMap(([kind, { answer, closed }]) =>
  closed.map((place) => ({ kind, answer, place })),
);

describe("the words of a closed set in the contract's example answers", () => {
  it("are found in enough of them to speak for the rest", () => {
    expect(new Set(places.map(({ place }) => place.of)).size).toBeGreaterThanOrEqual(FEWEST_SETS);
  });

  it("are handed on as they came where this package was not generated with them, with everything beside them", () => {
    for (const { kind, answer, place } of places) {
      const newer = { ...answer, data: withNewer(answer.data, place) };
      expect(JSON.stringify(newer)).toContain(NEWER);
      expect(parse(JSON.stringify(newer)), `${kind} at ${place.at.join(".")}`).toStrictEqual({
        ok: true,
        value: newer,
      });
    }
  });
});
