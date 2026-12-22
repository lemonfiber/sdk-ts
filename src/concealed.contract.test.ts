import { Console } from "node:console";
import { readdirSync, readFileSync } from "node:fs";
import { PassThrough } from "node:stream";
import { format, inspect } from "node:util";
import { describe, expect, it } from "vitest";
import { concealed } from "./concealed.js";
import { API_VERSION, parse } from "./envelope.js";
import { SECRETS, type BodyOf, type BodyRoute, type SecretReach } from "./generated/index.js";

const CONTRACT_AT = new URL("../contract/web-api/", import.meta.url);

/**
The key the contract marks a secret value's schema with.
*/
const MARK = "x-lemonfiber-secret";

/**
What a test answer or body holds at each place the contract marks secret.
None of the assertions below prints it.
*/
const STAND_IN = "stand-in-for-a-marked-value";

/**
A field beside every secret one, which is printed as it is.
*/
const NEIGHBOUR = "shown-beside-a-marked-value";

type Schema = Readonly<Record<string, unknown>>;

const contractFile = (path: string): Schema =>
  JSON.parse(readFileSync(new URL(path, CONTRACT_AT), "utf8")) as Schema;

const index = contractFile("index.json") as {
  readonly actions: Readonly<Record<string, string>>;
  readonly bodies: Readonly<Record<string, string>>;
  readonly kinds: Readonly<Record<string, string>>;
};

const defs = new Map(
  readdirSync(new URL("defs/", CONTRACT_AT))
    .filter((file) => file.endsWith(".json"))
    .map((file) => [file.slice(0, -".json".length), contractFile(`defs/${file}`)]),
);

/**
The route an action's body is sent to.
*/
const actionRoute = (action: string): string => `/api/actions/${action}`;

/**
Every object at or under `node`.
*/
const objectsIn = (node: unknown): Schema[] => {
  const found: Schema[] = [];
  const open = [node];
  for (let next = open.pop(); next !== undefined; next = open.pop()) {
    if (typeof next !== "object" || next === null) continue;
    if (!Array.isArray(next)) found.push(next as Schema);
    open.push(...Object.values(next as Readonly<Record<string, unknown>>));
  }
  return found;
};

const isMarked = (schema: Schema): boolean => schema[MARK] === true;

/**
Every declaration `schema` names, by name.
*/
const namedIn = (schema: Schema): string[] =>
  objectsIn(schema).flatMap((one) => {
    const reference = one["$ref"];
    if (typeof reference !== "string") return [];
    return reference.slice(reference.lastIndexOf("/") + 1, -".json".length);
  });

/**
Whether a schema holds the mark anywhere in itself.
*/
const hasMark = (schema: Schema): boolean => objectsIn(schema).some((one) => isMarked(one));

/**
Every declaration that holds the mark, in itself or in one it names, by name.
*/
const declarationsHolding = ((): ReadonlySet<string> => {
  const named = [...defs].map(([name, schema]) => [name, namedIn(schema)] as const);
  const holding = new Set(
    [...defs].filter(([, schema]) => hasMark(schema)).map(([name]) => name),
  );
  for (let hasGrown = true; hasGrown;) {
    const more = named.filter(
      ([name, names]) => !holding.has(name) && names.some((one) => holding.has(one)),
    );
    for (const [name] of more) holding.add(name);
    hasGrown = more.length > 0;
  }
  return holding;
})();

/**
Whether a value `schema` describes may hold one the contract marks secret.
*/
const canHoldMarked = (schema: Schema): boolean =>
  hasMark(schema) || namedIn(schema).some((name) => declarationsHolding.has(name));

/**
How many times a key carrying the mark is written anywhere in the vendored contract,
whatever it says.
*/
const MARKED_ANYWHERE = readdirSync(CONTRACT_AT, { recursive: true, encoding: "utf8" })
  .filter((file) => file.endsWith(".json"))
  .flatMap((file) =>
    readFileSync(new URL(file, CONTRACT_AT), "utf8").split(`"${MARK}":`).slice(1),
  ).length;

/**
One value the contract marks secret: the property it is, where the contract
declares it, and where the generated table is to be read from for it.
*/
interface Mark {
  readonly where: string;
  readonly property: string;
  readonly reaches: readonly SecretReach[];
}

const propertiesMarked = (schema: Schema): string[] =>
  Object.entries((schema["properties"] ?? {}) as Readonly<Record<string, Schema>>)
    .filter(([, property]) => isMarked(property))
    .map(([property]) => property);

const marks: readonly Mark[] = [
  ...[...defs].flatMap(([name, schema]) =>
    propertiesMarked(schema).map((property) => ({
      where: `defs/${name}.json`,
      property,
      reaches: [name],
    })),
  ),
  ...Object.entries(index.bodies).flatMap(([route, file]) =>
    propertiesMarked(contractFile(file)).map((property) => ({
      where: file,
      property,
      reaches: SECRETS.bodies[route] ?? [],
    })),
  ),
  ...Object.entries(index.actions).flatMap(([action, file]) =>
    (contractFile(file)["arguments"] as readonly { name: string; type: Schema }[])
      .filter((argument) => isMarked(argument.type))
      .map((argument) => ({
        where: file,
        property: argument.name,
        reaches: SECRETS.bodies[actionRoute(action)] ?? [],
      })),
  ),
];

type Structure = Exclude<SecretReach, string>;
type Fields = Extract<Structure, { fields: unknown }>["fields"];

/**
Every structure `reaches` may be, each beside the declarations opened on the way
to it; a declaration already open on the way is not opened again.
*/
const structuresIn = (
  reaches: readonly SecretReach[],
  opened: readonly string[] = [],
): { readonly structure: Structure; readonly opened: readonly string[] }[] =>
  reaches.flatMap((reach) => {
    if (typeof reach !== "string") return { structure: reach, opened };
    if (opened.includes(reach)) return [];
    return structuresIn(SECRETS.shapes[reach] ?? [], [...opened, reach]);
  });

/**
Each object's fields `reaches` may be, by the declaration that holds them.
*/
const fieldsIn = (reaches: readonly SecretReach[]): (readonly [string, Fields])[] =>
  structuresIn(reaches).flatMap(({ structure, opened }) =>
    "fields" in structure ? [[opened.at(-1) ?? "", structure.fields] as const] : [],
  );

/**
The name of every field a reach marks secret, not counting those of a
declaration it names.
*/
const secretFieldsIn = (reach: SecretReach): string[] => {
  if (typeof reach === "string") return [];
  if ("each" in reach) return reach.each.flatMap((one) => secretFieldsIn(one));
  return Object.entries(reach.fields).flatMap(([key, inside]) =>
    inside === true ? key : inside.flatMap((one) => secretFieldsIn(one)),
  );
};

type Path = readonly (string | number)[];

/**
A value `reaches` describes: the stand-in at each field marked secret, a list
of one item for each `each`, and the neighbour beside every object's fields.
`secrets` gathers the path of every stand-in.
*/
const built = (
  reaches: readonly SecretReach[],
  opened: readonly string[],
  at: Path,
  secrets: Path[],
): unknown => {
  const found = structuresIn(reaches, opened);
  const fields = found.flatMap(({ structure, opened: within }) =>
    "fields" in structure
      ? Object.entries(structure.fields).map(([key, inside]) => ({ key, inside, within }))
      : [],
  );
  if (fields.length === 0) {
    return found.flatMap(({ structure, opened: within }, item) =>
      "each" in structure ? [built(structure.each, within, [...at, item], secrets)] : [],
    );
  }
  return Object.fromEntries([
    ["neighbour", NEIGHBOUR],
    ...fields.map(({ key, inside, within }) => {
      if (inside !== true) return [key, built(inside, within, [...at, key], secrets)];
      secrets.push([...at, key]);
      return [key, STAND_IN];
    }),
  ]);
};

/**
What a value holds at `path`.
*/
const heldAt = (value: unknown, path: Path): unknown => {
  let held = value;
  for (const key of path) held = (held as Readonly<Record<string | number, unknown>>)[key];
  return held;
};

/**
What one `console.log` of `value` writes.
*/
const logged = (value: unknown): string => {
  const written = new PassThrough({ encoding: "utf8" });
  new Console(written).log(value);
  return String(written.read());
};

/**
Each way Node prints a value, by name.
*/
const PRINTERS: readonly (readonly [string, (value: unknown) => string])[] = [
  ["inspect", (value) => inspect(value, { depth: Infinity })],
  ["inspect showing hidden", (value) => inspect(value, { depth: Infinity, showHidden: true })],
  ["%o", (value) => format("%o", value)],
  ["%O", (value) => format("%O", value)],
  ["%s", (value) => format("%s", value)],
  ["console.log", logged],
];

const occurrences = (text: string, part: string): number => text.split(part).length - 1;

/**
Each claim about printing and reading `value`, which holds the stand-in at each
of `secrets` and was sent as `sent`, that does not hold. A claim is named by what
it says, never by what was printed.
*/
const failedClaims = (value: unknown, secrets: readonly Path[], sent: string): string[] => {
  const whole = inspect(value, { depth: Infinity });
  const claims: readonly (readonly [string, boolean])[] = [
    ...PRINTERS.map(
      ([printer, print]) =>
        [`${printer} prints no stand-in`, !print(value).includes(STAND_IN)] as const,
    ),
    ["inspect prints [secret] at each", occurrences(whole, "'[secret]'") === secrets.length],
    ["inspect prints the neighbour", whole.includes(NEIGHBOUR)],
    ["console.log prints [secret]", logged(value).includes("[secret]")],
    ["JSON.stringify writes every stand-in", JSON.stringify(value) === sent],
    [
      "every stand-in is read where it is held",
      secrets.every((path) => heldAt(value, path) === STAND_IN),
    ],
  ];
  return claims.filter(([, held]) => !held).map(([claim]) => claim);
};

describe("the vendored contract's marks", () => {
  it("are each reached by the generated table, at one field of their own", () => {
    const reached = marks.flatMap(({ where, property, reaches }) => {
      const owners = fieldsIn(reaches).filter(([, fields]) => fields[property] === true);
      expect(owners.length, `${where} ${property}`).toBe(1);
      return owners.map(([owner]) => `${owner}.${property}`);
    });
    const tabled = Object.values(SECRETS.shapes)
      .flat()
      .flatMap((reach) => secretFieldsIn(reach));

    expect(marks.length).toBeGreaterThan(0);
    expect(marks).toHaveLength(MARKED_ANYWHERE);
    expect(new Set(reached).size).toBe(marks.length);
    expect(tabled).toHaveLength(marks.length);
  });

  it("name every kind and body route that may hold one, and no other", () => {
    const kinds = Object.entries(index.kinds)
      .filter(([, file]) => canHoldMarked(contractFile(file)))
      .map(([kind]) => kind);
    const routes = [
      ...Object.entries(index.bodies)
        .filter(([, file]) => canHoldMarked(contractFile(file)))
        .map(([route]) => route),
      ...Object.entries(index.actions)
        .filter(([, file]) => canHoldMarked(contractFile(file)))
        .map(([action]) => actionRoute(action)),
    ];

    expect(kinds.length).toBeGreaterThan(0);
    expect(routes.length).toBeGreaterThan(0);
    expect(new Set(kinds)).toStrictEqual(new Set(Object.keys(SECRETS.kinds)));
    expect(new Set(routes)).toStrictEqual(new Set(Object.keys(SECRETS.bodies)));
  });
});

describe("an answer of a kind the contract marks a value of", () => {
  it.for(Object.keys(SECRETS.kinds))("%s is printed without it and read with it", (kind) => {
    const secrets: Path[] = [];
    const envelope = built(SECRETS.kinds[kind] ?? [], [], [], secrets);
    const sent = JSON.stringify({ api_version: API_VERSION, kind, ...(envelope as object) });
    const got = parse(sent);
    if (!got.ok) throw new Error(`${kind} is not read`);

    expect(secrets.length).toBeGreaterThan(0);
    expect(failedClaims(got.value, secrets, sent)).toStrictEqual([]);
  });
});

describe("a body of a route the contract marks a value of", () => {
  it.for(Object.keys(SECRETS.bodies))("%s is printed without it and sent with it", (route) => {
    const secrets: Path[] = [];
    const body = built(SECRETS.bodies[route] ?? [], [], [], secrets);
    const kept = concealed(route as BodyRoute, body as BodyOf[BodyRoute]);

    expect(secrets.length).toBeGreaterThan(0);
    expect(failedClaims(kept, secrets, JSON.stringify(body))).toStrictEqual([]);
  });
});
