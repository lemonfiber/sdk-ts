/**
 * Reading the contract's secret mark: where it is read, where it is refused, and
 * the table saying where each marked value is held.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { SECRET } from "./artefact.mjs";
import { artefact, imported, kind, refusal, removed, sources } from "./fixtures.mjs";
import { holdingSecrets } from "./secrets.mjs";

const roots = [];
afterEach(async () => {
  vi.restoreAllMocks();
  await Promise.all(roots.splice(0).map((root) => removed(root)));
});

const TEXT = { type: "string" };
const MARKED = { type: "string", [SECRET]: true };

/** An object holding these fields, as the core writes one. */
const object = (properties) => ({ type: "object", properties });

/** The table generated from `whole`. */
async function tableOf(whole) {
  vi.spyOn(console, "log").mockImplementation(() => {});
  const { root, generated } = await imported(whole);
  roots.push(root);
  return generated.SECRETS;
}

/** The table's entry for the payload `data`, alone in its artefact with `definitions`. */
const heldIn = async (data, definitions) => (await tableOf(artefact({ door: kind(data, definitions) }))).shapes;

/** An action taking one argument of this schema. */
const taking = (type, definitions) => ({
  sign: { action: "sign", rehearsal: false, consent: [], arguments: [{ name: "given", type }], ...(definitions && { $defs: definitions }) },
});

describe("where a value marked secret is held", () => {
  it("is nowhere in a contract marking none, or marking only what is not one", async () => {
    const empty = { kinds: {}, bodies: {}, shapes: {} };
    expect(await tableOf(artefact({ door: kind(TEXT) }))).toStrictEqual(empty);
    expect(await tableOf(artefact({ door: kind(object({ token: { type: "string", [SECRET]: false } })) }))).toStrictEqual(empty);
  });

  it("is written for each kind, body and action holding one, and for no other", async () => {
    const Admitted = object({ token: MARKED, until: TEXT });
    const table = await tableOf(
      artefact(
        { admission: kind({ $ref: "#/$defs/Admitted" }, { Admitted }), door: kind(TEXT) },
        { bodies: { "/api/session": object({ name: TEXT, password: MARKED }), "/api/other": object({ name: TEXT }) }, actions: taking(MARKED) },
      ),
    );
    expect(table).toStrictEqual({
      kinds: { admission: ["AdmissionEnvelope"] },
      bodies: { "/api/actions/sign": ["ActionsSignBody"], "/api/session": ["SessionBody"] },
      shapes: {
        ActionsSignBody: [{ fields: { given: true } }],
        AdmissionEnvelope: [{ fields: { data: ["Admitted"] } }],
        Admitted: [{ fields: { token: true } }],
        SessionBody: [{ fields: { password: true } }],
      },
    });
  });

  it("is a field whatever its type is, a reference included", async () => {
    const shapes = await heldIn(
      object({
        by_name: { type: "object", additionalProperties: TEXT, [SECRET]: true },
        listed: { type: "array", items: TEXT, [SECRET]: true },
        maybe: { type: ["string", "null"], [SECRET]: true },
        referred: { description: "The key.", $ref: "#/$defs/Key", [SECRET]: true },
      }),
      { Key: TEXT },
    );
    expect(shapes.DoorData).toStrictEqual([{ fields: { by_name: true, listed: true, maybe: true, referred: true } }]);
  });

  it("is reached through a list, a tuple, a map, an inline object and a union", async () => {
    const Held = object({ key: MARKED });
    const held = { $ref: "#/$defs/Held" };
    const shapes = await heldIn(
      object({
        either: { oneOf: [held, { type: "null" }] },
        inline: object({ key: MARKED }),
        listed: { type: "array", items: held },
        mapped: { type: "object", additionalProperties: held },
        none: { type: "array", items: TEXT },
        pair: { type: "array", prefixItems: [TEXT, held], minItems: 2, maxItems: 2 },
      }),
      { Held },
    );
    expect(shapes.DoorData).toStrictEqual([
      { fields: { either: ["Held"], inline: ["DoorDataInline"], listed: [{ each: ["Held"] }], mapped: [{ each: ["Held"] }], pair: [{ each: ["Held"] }] } },
    ]);
    expect(shapes.DoorDataInline).toStrictEqual([{ fields: { key: true } }]);
  });

  it("is reached in a variant's own fields and in the fields beside a union", async () => {
    const variant = (tag, rest) => ({ ...object({ state: { const: tag }, ...rest }), required: ["state"] });
    const shapes = await heldIn({
      ...object({ shared: MARKED }),
      oneOf: [variant("open", { key: MARKED }), variant("shut", {})],
    });
    expect(shapes.DoorEnvelope).toStrictEqual([{ fields: { data: ["DoorDataOpen", "DoorDataShut"] } }]);
    expect(shapes.DoorDataOpen).toStrictEqual([{ fields: { key: true, shared: true } }]);
    expect(shapes.DoorDataShut).toStrictEqual([{ fields: { shared: true } }]);
  });

  it("is found in shapes that hold each other, and not in those that hold none", () => {
    const written = new Map([
      ["A", [{ fields: { b: ["B"], c: ["C"] } }]],
      ["B", ["A", { fields: { key: true } }]],
      ["C", [{ each: ["C"] }]],
    ]);
    expect(Object.fromEntries(holdingSecrets(written))).toStrictEqual({
      A: [{ fields: { b: ["B"] } }],
      B: ["A", { fields: { key: true } }],
    });
  });

  it("is read from a shape two kinds carry, whichever is written first", async () => {
    const carrying = () => kind({ $ref: "#/$defs/Held" }, { Held: object({ key: MARKED }) });
    const table = await tableOf(artefact({ one: carrying(), two: carrying() }));
    expect(table.kinds).toStrictEqual({ one: ["OneEnvelope"], two: ["TwoEnvelope"] });
  });
});

describe("a mark this generator does not read", () => {
  const inData = (data, definitions) => artefact({ door: kind(data, definitions) });
  const enveloped = (key) => {
    const whole = inData(TEXT);
    whole.kinds.door.properties[key] = { ...whole.kinds.door.properties[key], [SECRET]: true };
    return whole;
  };

  it.each([
    ["an envelope", { ...artefact({ door: { ...kind(TEXT), [SECRET]: true } }) }, "kinds/door"],
    ["an envelope's data", enveloped("data"), "property `data`"],
    ["an envelope's kind", enveloped("kind"), "kinds/door/properties/kind"],
    ["an envelope's host", enveloped("host"), "property `host`"],
    ["a definition", inData({ $ref: "#/$defs/Key" }, { Key: MARKED }), "`Key`"],
    ["a list's items", inData(object({ keys: { type: "array", items: MARKED } })), "property `keys` items"],
    ["a map's values", inData(object({ keys: { type: "object", additionalProperties: MARKED } })), "property `keys` values"],
    ["a tuple's place", inData(object({ pair: { type: "array", prefixItems: [MARKED], minItems: 1, maxItems: 1 } })), "place 1"],
    ["a union's branch", inData(object({ either: { oneOf: [MARKED, { type: "null" }] } })), "oneOf/0"],
    ["a body", artefact({ door: kind(TEXT) }, { bodies: { "/api/session": { ...object({ name: TEXT }), [SECRET]: true } } }), "SessionBody"],
    ["an action", artefact({ door: kind(TEXT) }, { actions: { sign: { ...taking(TEXT).sign, [SECRET]: true } } }), "actions/sign"],
    [
      "an argument beside its type",
      artefact({ door: kind(TEXT) }, { actions: { sign: { ...taking(TEXT).sign, arguments: [{ name: "given", type: TEXT, [SECRET]: true }] } } }),
      "actions/sign/arguments/0",
    ],
    ["a keyword its type does not read", inData(object({ key: { type: "string", items: MARKED } })), "properties/key/items"],
    [
      "a field every variant writes again without it",
      inData({ ...object({ key: MARKED }), oneOf: [{ ...object({ key: { const: "a" } }), required: ["key"] }] }),
      "properties/data/properties/key",
    ],
  ])("refuses it on %s, naming where", (_what, whole, where) => {
    const said = refusal(whole);
    expect(said).toContain(SECRET);
    expect(said).toContain(where);
  });

  it.each([["true"], [1], [null], [{}]])("refuses it saying %j, which is not true or false", (mark) => {
    const said = refusal(inData(object({ key: { type: "string", [SECRET]: mark } })));
    expect(said).toContain("property `key`");
    expect(said).toContain("is not true or false");
  });

  it("refuses it saying false where no property stands", () => {
    expect(refusal(inData(object({ keys: { type: "array", items: { type: "string", [SECRET]: false } } })))).toContain("items");
  });
});

it("writes the types a marked contract's fields had without the mark", () => {
  const types = (token) => sources(artefact({ door: kind(object({ token })) })).get("kinds/door.ts");
  expect(types(MARKED)).toBe(types(TEXT));
});
