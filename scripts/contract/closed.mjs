/**
 * Every example answer the contract gives, with each place in it that holds a
 * word of a closed set.
 *
 * A closed set lists words, or tells the variants of an object apart by the one
 * word a property may hold, or by the one key they are held under.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const read = (at) => JSON.parse(readFileSync(at, "utf8"));

const isRecord = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const namesIn = (directory) =>
  readdirSync(directory)
    .filter((file) => file.endsWith(".json"))
    .map((file) => file.slice(0, -".json".length))
    .sort();

const variantsOf = (schema) => (schema.oneOf ?? schema.anyOf ?? []).filter(isRecord);

const propertiesOf = (schema) => schema.properties ?? {};

/** The property telling this variant apart, with the one word it may hold. */
const tagOf = (variant) => {
  const tag = Object.entries(propertiesOf(variant)).find(
    ([, property]) => isRecord(property) && "const" in property,
  );
  return tag === undefined ? undefined : [tag[0], tag[1].const];
};

/** The definition a schema refers to, by its file's name. */
const referredTo = (schema) =>
  schema.$ref.slice(schema.$ref.lastIndexOf("/") + 1, -".json".length);

/** The places in `value` that hold a word of a closed set `schema` lists, and what stands under each. */
function placesIn(defs, schema, value, of, at) {
  if (typeof schema.$ref === "string") {
    const name = referredTo(schema);
    return placesIn(defs, defs.get(name), value, name, at);
  }
  return [
    ...variantsOf(schema).flatMap((variant) => pickedBy(defs, variant, value, of, at)),
    ...placesUnder(defs, schema, value, at),
  ];
}

/** The word that says `value` is this variant, where it is, and what stands under it. */
function pickedBy(defs, variant, value, of, at) {
  if ("$ref" in variant) return placesIn(defs, variant, value, of, at);
  if (typeof value === "string") {
    return variant.const === value ? [{ of, at, isKey: false }] : [];
  }
  if (!isRecord(value) || !("properties" in variant)) return [];
  const tag = tagOf(variant);
  if (tag !== undefined) {
    const [property, word] = tag;
    return value[property] === word
      ? [
          { of, at: [...at, property], isKey: false },
          ...placesIn(defs, variant, value, of, at),
        ]
      : [];
  }
  const [key, ...others] = Object.keys(value);
  const isHeldUnderIt =
    key !== undefined && others.length === 0 && Object.hasOwn(propertiesOf(variant), key);
  return isHeldUnderIt
    ? [{ of, at: [...at, key], isKey: true }, ...placesIn(defs, variant, value, of, at)]
    : [];
}

/** The places under each property and item `schema` declares of `value`. */
function placesUnder(defs, schema, value, at) {
  if (Array.isArray(value)) {
    return isRecord(schema.items)
      ? value.flatMap((item, index) =>
          placesIn(defs, schema.items, item, [...at, "[]"].join("."), [...at, index]),
        )
      : [];
  }
  if (!isRecord(value)) return [];
  const declared = propertiesOf(schema);
  return Object.entries(value).flatMap(([property, held]) => {
    const one = declared[property] ?? schema.additionalProperties;
    const under = [...at, property];
    return isRecord(one) ? placesIn(defs, one, held, under.join("."), under) : [];
  });
}

/** Each kind's example answer in the contract at `root`, with its places, by kind. */
export function examplesIn(root) {
  const defs = new Map(
    namesIn(join(root, "defs")).map((name) => [name, read(join(root, "defs", `${name}.json`))]),
  );
  return Object.fromEntries(
    namesIn(join(root, "examples", "kinds")).map((kind) => {
      const answer = read(join(root, "examples", "kinds", `${kind}.json`));
      const { data } = propertiesOf(read(join(root, "kinds", `${kind}.json`)));
      const closed = isRecord(data) ? placesIn(defs, data, answer.data, kind, []) : [];
      return [kind, { answer, closed }];
    }),
  );
}
