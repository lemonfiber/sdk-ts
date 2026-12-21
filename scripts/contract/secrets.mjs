/**
 * Every value the contract marks secret: the marks an artefact carries, and the
 * module saying where each marked value is held.
 */
import { SECRET, bodyName, byCodePoint, isRecord } from "./artefact.mjs";
import { refuse } from "./refused.mjs";
import { pascal } from "./spelling.mjs";

/** Every object under `node` carrying the secret mark, whatever it says, with the path it is at. */
export function* marksIn(node, path = "") {
  if (typeof node !== "object" || node === null) return;
  if (isRecord(node) && Object.hasOwn(node, SECRET)) yield [path, node];
  for (const [key, value] of Object.entries(node)) yield* marksIn(value, `${path}/${key}`);
}

/** Refuses an artefact holding a mark generating did not read, so none is dropped in silence. */
export function everyMarkRead(artefact, read) {
  const unread = [...marksIn(artefact)].filter(([, marked]) => !read.has(marked)).map(([path]) => path);
  if (unread.length > 0) {
    refuse(`The vendored contract carries ${SECRET} where this generator does not read it:\n  ` + unread.join("\n  "));
  }
}

/**
 * Every declaration that holds a secret, by name, each with only the reaches that
 * lead to one.
 *
 * `written` is where each declaration the writer wrote may hold a secret: a reach
 * is a declaration's name, `{ each }` for every item or value of a list or a map,
 * or `{ fields }` for an object, each field marked secret (`true`) or reaching
 * further.
 */
export function holdingSecrets(written) {
  const holding = new Set();
  const holds = (reach) => {
    if (typeof reach === "string") return holding.has(reach);
    if ("each" in reach) return reach.each.some(holds);
    return Object.values(reach.fields).some((inside) => inside === true || inside.some(holds));
  };
  let grew = true;
  while (grew) {
    grew = false;
    for (const [name, reaches] of written) {
      if (holding.has(name) || !reaches.some(holds)) continue;
      holding.add(name);
      grew = true;
    }
  }
  const kept = (reaches) => {
    const leading = [];
    for (const reach of reaches.filter(holds)) leading.push(typeof reach === "string" ? reach : pruned(reach));
    return leading;
  };
  const pruned = (reach) => {
    if ("each" in reach) return { each: kept(reach.each) };
    const fields = Object.entries(reach.fields)
      .filter(([, inside]) => inside === true || inside.some(holds))
      .toSorted(([a], [b]) => byCodePoint(a, b))
      .map(([key, inside]) => [key, inside === true ? true : kept(inside)]);
    return { fields: Object.fromEntries(fields) };
  };
  return new Map([...holding].toSorted(byCodePoint).map((name) => [name, kept(written.get(name))]));
}

/** One entry of the table, keyed by `key`. */
const entry = (key, reaches) => `    ${JSON.stringify(key)}: ${JSON.stringify(reaches)},`;

/** One part of the table: its entries, or none. */
const part = (name, entries) => (entries.length === 0 ? [`  ${name}: {},`] : [`  ${name}: {`, ...entries, "  },"]);

/** The module of every value the contract marks secret, by each kind and body route holding one and every declaration that does. */
export function secretsModule(written, kinds, routes) {
  const held = holdingSecrets(written);
  const carried = (carriers, nameOf) =>
    carriers.filter((carrier) => held.has(nameOf(carrier))).map((carrier) => entry(carrier, [nameOf(carrier)]));
  return {
    path: ["secrets"],
    summary: "Every value the contract marks secret, by where it is held.",
    imports: new Map(),
    body: [
      "/**",
      " * Where a value may hold one the contract marks secret: the declaration it is, by name;",
      " * each item or value of a list or a map; or an object's fields, each secret or reaching one.",
      " */",
      "export type SecretReach =",
      "  | string",
      "  | { readonly each: readonly SecretReach[] }",
      "  | { readonly fields: { readonly [key: string]: true | readonly SecretReach[] } };",
      "",
      "/** Where every kind's envelope, every route's body and every declaration holds a value the contract marks secret. */",
      "export interface Secrets {",
      "  readonly kinds: { readonly [kind: string]: readonly SecretReach[] };",
      "  readonly bodies: { readonly [route: string]: readonly SecretReach[] };",
      "  readonly shapes: { readonly [name: string]: readonly SecretReach[] };",
      "}",
      "",
      "/** Every value the contract marks secret, by where it is held; a kind, body or declaration holding none is absent. */",
      "export const SECRETS: Secrets = {",
      ...part("kinds", carried(kinds, (kind) => `${pascal(kind)}Envelope`)),
      ...part("bodies", carried(routes, bodyName)),
      ...part("shapes", [...held].map(([name, reaches]) => entry(name, reaches))),
      "};",
    ],
  };
}
