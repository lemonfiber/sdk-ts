import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parse } from "./envelope.js";

const CONTRACT_AT = new URL("../contract/web-api/", import.meta.url);

/**
A word no closed set of the contract lists.
*/
const NEWER = "a-word-from-a-newer-stack";

/**
The fewest closed sets the contract's examples have ever reached.
*/
const FEWEST_SETS = 100;

type Schema = Readonly<Record<string, unknown>>;
type Path = readonly (string | number)[];

/**
One value of a closed set in an answer: the set it is of, where it stands, and
whether it is the key a variant is held under rather than a value.
*/
interface Place {
  readonly set: string;
  readonly path: Path;
  readonly isKey: boolean;
}

const contractFile = (path: string): Schema =>
  JSON.parse(readFileSync(new URL(path, CONTRACT_AT), "utf8")) as Schema;

const defs = new Map(
  readdirSync(new URL("defs/", CONTRACT_AT))
    .filter((file) => file.endsWith(".json"))
    .map((file) => [file.slice(0, -".json".length), contractFile(`defs/${file}`)]),
);

const isRecord = (value: unknown): value is Schema =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const variantsOf = (schema: Schema): readonly Schema[] => {
  const variants = schema["oneOf"] ?? schema["anyOf"];
  return Array.isArray(variants) ? variants.filter(isRecord) : [];
};

const propertiesOf = (schema: Schema): Schema =>
  isRecord(schema["properties"]) ? schema["properties"] : {};

/**
The property telling this variant apart, with the one word it may hold.
*/
const tagOf = (variant: Schema): readonly [string, unknown] | undefined => {
  const tag = Object.entries(propertiesOf(variant)).find(
    ([, property]) => isRecord(property) && "const" in property,
  );
  return tag === undefined ? undefined : [tag[0], (tag[1] as Schema)["const"]];
};

/**
The places in `value` that hold a word of a closed set `schema` lists, and what
stands under each.
*/
function placesIn(schema: Schema, value: unknown, set: string, path: Path): Place[] {
  const reference = schema["$ref"];
  if (typeof reference === "string") {
    const name = reference.slice(reference.lastIndexOf("/") + 1, -".json".length);
    const declared = defs.get(name);
    return declared === undefined ? [] : placesIn(declared, value, name, path);
  }
  const variants = variantsOf(schema);
  if (typeof value === "string") {
    return variants.some((variant) => variant["const"] === value)
      ? [{ set, path, isKey: false }]
      : variants.flatMap((variant) =>
          "$ref" in variant ? placesIn(variant, value, set, path) : [],
        );
  }
  const within = variants.flatMap((variant) => {
    if ("$ref" in variant) return placesIn(variant, value, set, path);
    if (!isRecord(value) || !("properties" in variant)) return [];
    const tag = tagOf(variant);
    if (tag !== undefined) {
      const [property, word] = tag;
      if (value[property] !== word) return [];
      return [
        { set, path: [...path, property], isKey: false },
        ...placesIn(variant, value, set, path),
      ];
    }
    const [key, ...others] = Object.keys(value);
    const isHeldUnderIt =
      key !== undefined && others.length === 0 && Object.hasOwn(propertiesOf(variant), key);
    return isHeldUnderIt
      ? [{ set, path: [...path, key], isKey: true }, ...placesIn(variant, value, set, path)]
      : [];
  });
  return [...within, ...placesUnder(schema, value, path)];
}

/**
The places under each property and item `schema` declares of `value`.
*/
function placesUnder(schema: Schema, value: unknown, path: Path): Place[] {
  if (Array.isArray(value)) {
    const { items } = schema;
    return isRecord(items)
      ? value.flatMap((item, at) =>
          placesIn(items, item, [...path, "[]"].join("."), [...path, at]),
        )
      : [];
  }
  if (!isRecord(value)) return [];
  const declared = propertiesOf(schema);
  const others = schema["additionalProperties"];
  return Object.entries(value).flatMap(([property, held]) => {
    const one = declared[property] ?? others;
    const at = [...path, property];
    return isRecord(one) ? placesIn(one, held, at.join("."), at) : [];
  });
}

/**
`value` with the word at `path` one its set does not list, whether it is held
there or is the key something is held under.
*/
function renamed(value: unknown, path: Path, isKey: boolean): unknown {
  const [step, ...rest] = path;
  if (step === undefined) return NEWER;
  if (Array.isArray(value)) {
    return value.map(
      (item, at) => (at === step ? renamed(item, rest, isKey) : item) as unknown,
    );
  }
  const isNamed = isKey && rest.length === 0;
  return Object.fromEntries(
    Object.entries(value as Schema).map(([key, held]) => {
      if (key !== step) return [key, held];
      return isNamed ? [NEWER, held] : [key, renamed(held, rest, isKey)];
    }),
  );
}

const answers = readdirSync(new URL("examples/kinds/", CONTRACT_AT)).flatMap((file) => {
  const envelope = contractFile(`examples/kinds/${file}`);
  const data = propertiesOf(contractFile(`kinds/${file}`))["data"];
  return isRecord(data)
    ? placesIn(data, envelope["data"], file, []).map((place) => ({ file, envelope, place }))
    : [];
});

describe("a word of a closed set this package was not generated with", () => {
  it("is found in enough of the contract's own examples to speak for the rest", () => {
    expect(new Set(answers.map(({ place }) => place.set)).size).toBeGreaterThanOrEqual(
      FEWEST_SETS,
    );
  });

  it("is handed on as it came, with everything beside it, wherever an answer holds one", () => {
    for (const { file, envelope, place } of answers) {
      const newer = { ...envelope, data: renamed(envelope["data"], place.path, place.isKey) };
      const got = parse(JSON.stringify(newer));
      expect(got, `${file} at ${place.path.join(".")}`).toStrictEqual({
        ok: true,
        value: newer,
      });
    }
  });
});
