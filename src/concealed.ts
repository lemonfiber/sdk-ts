/**
Keeping every value the contract marks secret out of what Node's inspector, and
so `console.log`, prints an object as.

The value itself stays where it was: it is read, assigned, listed and written by
`JSON.stringify` as any other.

Spec: 20-architecture/contracts/web-api.md
*/
import { SECRETS, type BodyOf, type BodyRoute, type SecretReach } from "./generated/index.js";

/**
The name Node's inspector looks an object's own printing up by. It is a symbol
any realm shares, so reading it needs nothing of Node's.
*/
const INSPECT = Symbol.for("nodejs.util.inspect.custom");

/**
What is printed in a secret's place.
*/
const IN_ITS_PLACE = "[secret]";

type Structure = Exclude<SecretReach, string>;

/**
Every structure a value may be, each declaration named opened to its own.
*/
function structuresIn(
  reaches: readonly SecretReach[],
  opened = new Set<string>(),
): Structure[] {
  return reaches.flatMap((reach) => {
    if (typeof reach !== "string") return [reach];
    if (opened.has(reach)) return [];
    opened.add(reach);
    return structuresIn(SECRETS.shapes[reach] ?? [], opened);
  });
}

/**
An object printed with each field in `secret` replaced, whatever it holds when
it is printed.
*/
function printedWithout(held: object, secret: ReadonlySet<string>): object {
  const replaced = Object.fromEntries(Array.from(secret, (key) => [key, IN_ITS_PLACE]));
  return Object.defineProperty(held, INSPECT, { value: () => ({ ...held, ...replaced }) });
}

/**
Whether a value holds others: an object or a list.
*/
const isHolding = (value: unknown): value is object =>
  typeof value === "object" && value !== null;

/**
A value read from JSON, copied where `reaches` says it may hold a secret, with
every object holding one printed without it. Any other value is handed back
itself.
*/
export function withoutSecretsPrinted(
  value: unknown,
  reaches: readonly SecretReach[],
): unknown {
  if (reaches.length === 0 || !isHolding(value)) return value;

  const structures = structuresIn(reaches);
  const each = structures.flatMap((one) => ("each" in one ? one.each : []));
  if (Array.isArray(value)) return value.map((item) => withoutSecretsPrinted(item, each));

  const fields = structures.flatMap((one) =>
    "fields" in one ? [new Map(Object.entries(one.fields))] : [],
  );
  const secret = new Set<string>();
  const held = Object.fromEntries(
    Object.entries(value).map(([key, field]) => {
      const inside = fields.flatMap<true | SecretReach>((one) => one.get(key) ?? []);
      if (inside.includes(true)) secret.add(key);
      const further = inside.filter((reach) => reach !== true);
      return [key, withoutSecretsPrinted(field, [...each, ...further])];
    }),
  );
  return secret.size === 0 ? held : printedWithout(held, secret);
}

/**
A copy of the body `route` takes that Node's inspector, and so `console.log`,
prints without any value the contract marks secret. It is sent as the body it
copies would be. The body of a route that takes no such value is handed back itself.

The mark is on the copy alone: an object spread or assembled from it is printed
whole.
*/
export const concealed = <R extends BodyRoute, B extends BodyOf[R]>(route: R, body: B): B =>
  withoutSecretsPrinted(body, SECRETS.bodies[route] ?? []) as B;
