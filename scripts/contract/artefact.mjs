/**
 * The contract artefact, held to everything the generator relies on.
 */
import { refuse } from "./refused.mjs";
import { pascal } from "./spelling.mjs";

/** The wire version this package implements. */
export const SPOKEN = 1;

/** The keyword marking a field that goes away, which its type carries as `@deprecated`. */
export const DEPRECATED = "deprecated";

/** Keywords that describe a schema without constraining what it matches. */
export const ANNOTATIONS = new Set(["description", "title", "default", "examples", "$comment", DEPRECATED]);

/** The keyword marking an object's property as holding a secret, which no debug output may show. */
export const SECRET = "x-lemonfiber-secret";

/** A kind, as the core spells one: `front-door`. */
const KIND = /^[a-z][a-z0-9_-]*$/;

/** A route, as the core spells one: segments under `/api`, a `{name}` segment standing for one the caller fills. */
const ROUTE = /^\/api(?:\/(?:[a-z][a-z0-9-]*|\{[a-z]+\}))+$/;

/**
 * A path the route list may carry: one under `/api` whose fixed segments may also join
 * their words with `_`, as a path a client of another protocol asks for is spelled.
 */
const ROUTED = /^\/api(?:\/(?:[a-z][a-z0-9_-]*|\{[a-z]+\}))+$/;

/** What every route a body is sent to begins with, which its module name leaves out. */
const API = "/api/";

/** Whether a carrier of a shape is a route's body rather than a kind, which never begins with a slash. */
export const isRoute = (carrier) => carrier.startsWith("/");

/** A route as a module is named: `/api/setup/answer` is `setup-answer`, `/api/keys/{name}` is `keys-name`. */
export const stemOf = (route) => route.slice(API.length).replaceAll("/", "-").replaceAll(/[{}]/g, "");

/**
 * The type a route's body is written as: `/api/setup/answer` takes a
 * `SetupAnswerBody`.
 *
 * Named for the route rather than by the title the core gives it, because a
 * title is the name of the type the server reads the body into, and two of
 * those in different places can share a name a definition already has.
 */
export const bodyName = (route) => `${pascal(stemOf(route))}Body`;

/** A problem code, as the core spells one: `ADMIT-4`. */
const CODE = /^[A-Z][A-Z0-9]*-\d+$/;

/** A registry name, as the core spells one: `NOT_ADMITTED`. */
const SCREAMING_SNAKE = /^[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)*$/;

/** Whether a decoded JSON value is an object rather than an array or a scalar. */
export const isRecord = (value) =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** By code point rather than by locale, so every machine writes the same order. */
export const byCodePoint = (a, b) => (a < b ? -1 : Number(a > b));

/**
 * Every reference in the artefact with a constraint sitting beside it.
 *
 * Draft-07 readers discard whatever accompanies a `$ref` and 2020-12 readers
 * apply both, so the shape means two different things to two readers.
 */
function* besideAReference(node, path) {
  if (Array.isArray(node)) {
    for (const [at, item] of node.entries()) yield* besideAReference(item, `${path}/${String(at)}`);
    return;
  }
  if (!isRecord(node)) return;
  const named = Object.keys(node);
  const constraints = named.filter((key) => key !== "$ref" && key !== SECRET && !ANNOTATIONS.has(key));
  if (named.includes("$ref") && constraints.length > 0) yield `${path} (${constraints.join(", ")})`;
  for (const [key, value] of Object.entries(node)) yield* besideAReference(value, `${path}/${key}`);
}

/** Refuses a version this package does not speak and a shape two readers read two ways. */
export function checked(artefact) {
  if (artefact.api_version !== SPOKEN) {
    refuse(
      `The vendored contract is api_version ${JSON.stringify(artefact.api_version)}, ` +
        `and this package implements ${String(SPOKEN)}. ` +
        "Sync a matching release, or implement the newer version first.",
    );
  }
  const ambiguous = [...besideAReference(kindsOf(artefact), ""), ...besideAReference(bodiesOf(artefact), "")];
  if (ambiguous.length > 0) {
    refuse(
      "The vendored contract puts a constraint beside a reference, and generating " +
        "would drop one of the two:\n  " +
        ambiguous.join("\n  "),
    );
  }
}

/** The artefact's kinds, by name, refusing an artefact describing none. */
export function kindsOf(artefact) {
  const kinds = artefact.kinds;
  if (!isRecord(kinds) || Object.keys(kinds).length === 0) {
    refuse("The vendored contract describes no kinds.");
  }
  const spelled = new Map();
  for (const kind of Object.keys(kinds).toSorted(byCodePoint)) {
    if (!KIND.test(kind)) {
      refuse(`The kind ${JSON.stringify(kind)} is not lowercase letters, digits, hyphens and underscores.`);
    }
    if (!isRecord(kinds[kind])) {
      refuse(`The kind \`${kind}\` is ${JSON.stringify(kinds[kind])}, which is not an envelope's schema.`);
    }
    const name = `${pascal(kind)}Envelope`;
    if (spelled.has(name)) {
      refuse(`The kinds \`${spelled.get(name)}\` and \`${kind}\` would both be written as \`${name}\`.`);
    }
    spelled.set(name, kind);
  }
  return kinds;
}

/**
 * The body each route takes, by the route, or none.
 *
 * An artefact older than the bodies has none, and reads as describing no body
 * rather than as an error, so a consumer compiles against every artefact. Two
 * routes whose bodies would be written under one name, and a body whose name
 * one of its own definitions has, are refused.
 */
export function bodiesOf(artefact) {
  const bodies = Object.hasOwn(artefact, "bodies") ? artefact.bodies : {};
  if (!isRecord(bodies)) {
    refuse(`The vendored contract's bodies are ${JSON.stringify(bodies)}, and they are an object keyed by route.`);
  }
  const named = new Map();
  for (const route of Object.keys(bodies).toSorted(byCodePoint)) {
    if (!ROUTE.test(route)) refuse(`The body route ${JSON.stringify(route)} is not a path under ${API}.`);
    const body = bodies[route];
    if (!isRecord(body)) refuse(`The body of \`${route}\` is ${JSON.stringify(body)}, which is not a schema.`);
    const name = bodyName(route);
    if (Object.hasOwn(body.$defs ?? {}, name)) {
      refuse(`The body of \`${route}\` is written as \`${name}\`, which also names one of its definitions.`);
    }
    if (named.has(name)) refuse(`The bodies of \`${named.get(name)}\` and \`${route}\` would both be written as \`${name}\`.`);
    named.set(name, route);
  }
  return bodies;
}

/** A body's own schema, without what describes the document rather than the value. */
export function rootOf(body) {
  return Object.fromEntries(Object.entries(body).filter(([key]) => !["$defs", "$schema", "title"].includes(key)));
}

/** Each definition's name, to every kind and every route whose definitions carry it; a body's own name is its route's. */
export function usersOf(kinds, bodies = {}) {
  const users = new Map();
  const use = (name, carrier) => {
    if (!users.has(name)) users.set(name, new Set());
    users.get(name).add(carrier);
  };
  for (const [kind, schema] of Object.entries(kinds)) {
    for (const name of Object.keys(schema.$defs ?? {})) use(name, kind);
  }
  for (const [route, body] of Object.entries(bodies)) {
    use(bodyName(route), route);
    for (const name of Object.keys(body.$defs ?? {})) use(name, route);
  }
  return users;
}

/**
 * Everything wrong with one listed refusal, as lines naming its code.
 *
 * The status is one a refusal is answered with, so a 2xx or a 3xx listed here is
 * a listing that says a success refuses.
 */
function* wrongWith(code, entry) {
  if (!CODE.test(code)) yield `${JSON.stringify(code)}: not a code, which is a prefix and a number`;
  if (!isRecord(entry)) {
    yield `${code}: not an object`;
    return;
  }
  if (typeof entry.name !== "string" || !SCREAMING_SNAKE.test(entry.name))
    yield `${code}: name ${JSON.stringify(entry.name)} is not SCREAMING_SNAKE`;
  if (!Number.isInteger(entry.status) || entry.status < 400 || entry.status > 599)
    yield `${code}: status ${JSON.stringify(entry.status)} is not a refusal's status`;
  if (typeof entry.description !== "string" || entry.description.trim() === "")
    yield `${code}: description ${JSON.stringify(entry.description)} is not a sentence`;
}

/**
 * The codes a refusal may carry, as the contract lists them, or none.
 *
 * An artefact older than the list has no `refusals`, and reads as listing no code
 * rather than as an error, so a consumer compiles against every artefact.
 */
export function refusalsOf(artefact) {
  const listed = Object.hasOwn(artefact, "refusals") ? artefact.refusals : {};
  if (!isRecord(listed)) {
    refuse(
      `The vendored contract's refusals are ${JSON.stringify(listed)}, and they are ` +
        "an object keyed by code.",
    );
  }
  const codes = Object.keys(listed).toSorted(byCodePoint);
  const malformed = codes.flatMap((code) => [...wrongWith(code, listed[code])]);
  // One name under two codes leaves a caller looking a refusal up by name with two answers.
  const namedBy = new Map();
  for (const code of codes) {
    const name = listed[code]?.name;
    if (typeof name !== "string") continue;
    if (namedBy.has(name)) malformed.push(`${code}: name ${name} is also the name of ${namedBy.get(name)}`);
    else namedBy.set(name, code);
  }
  if (malformed.length > 0) {
    refuse(
      "The vendored contract lists a refusal this generator cannot write:\n  " + malformed.join("\n  "),
    );
  }
  return listed;
}

/** Why one entry of the actions a key may call cannot be written, one reason at a time. */
function* wrongWithAction(entry, at) {
  if (!isRecord(entry)) {
    yield `entry ${String(at)}: not an object`;
    return;
  }
  if (typeof entry.action !== "string" || !/^[a-z][a-z0-9-]*$/.test(entry.action))
    yield `entry ${String(at)}: action ${JSON.stringify(entry.action)} is not an action's name`;
  for (const flag of ["disturbs", "rehearsal", "idempotent"]) {
    if (typeof entry[flag] !== "boolean")
      yield `entry ${String(at)}: ${flag} ${JSON.stringify(entry[flag])} is not true or false`;
  }
}

/** The lists `household_words` carries, each of words. */
const WORD_LISTS = ["names", "terms", "sizes", "marks"];

/**
 * What a member's surface may not show, as the contract publishes it, or empty
 * lists.
 *
 * An artefact older than the file has no `household_words`, and reads as holding
 * no word rather than as an error, so a consumer compiles against every artefact.
 */
export function householdWordsOf(artefact) {
  const words = Object.hasOwn(artefact, "household_words")
    ? artefact.household_words
    : { names: [], terms: [], sizes: [], marks: [], declared: {}, examples: [] };
  const wrong = [];
  if (!isRecord(words)) wrong.push("it is not an object");
  for (const list of WORD_LISTS) {
    const listed = isRecord(words) ? words[list] : undefined;
    if (!Array.isArray(listed) || listed.some((word) => typeof word !== "string"))
      wrong.push(`\`${list}\` is not a list of words`);
  }
  const declared = isRecord(words) ? words.declared : undefined;
  if (!isRecord(declared) || Object.values(declared).some((names) => typeof names !== "string"))
    wrong.push("`declared` is not each name with what it names");
  const examples = isRecord(words) ? words.examples : undefined;
  if (
    !Array.isArray(examples) ||
    examples.some((one) => !isRecord(one) || typeof one.text !== "string" || typeof one.names !== "string")
  )
    wrong.push("`examples` is not a list of a text and what it names");
  if (wrong.length > 0) refuse(`The vendored contract's household_words cannot be written: ${wrong.join("; ")}.`);
  return words;
}

/**
 * The actions an integration key may call, as the contract lists them, in its
 * order, or none.
 *
 * An artefact older than the list has no `key_callable`, and reads as listing no
 * action rather than as an error, so a consumer compiles against every artefact.
 */
export function keyCallableOf(artefact) {
  const listed = Object.hasOwn(artefact, "key_callable") ? artefact.key_callable : [];
  if (!Array.isArray(listed)) {
    refuse(
      `The vendored contract's key_callable is ${JSON.stringify(listed)}, and it is a list of actions.`,
    );
  }
  const malformed = listed.flatMap((entry, at) => [...wrongWithAction(entry, at)]);
  const seen = new Set();
  for (const entry of listed) {
    if (!isRecord(entry) || typeof entry.action !== "string") continue;
    if (seen.has(entry.action)) malformed.push(`${entry.action}: listed twice`);
    seen.add(entry.action);
  }
  if (malformed.length > 0) {
    refuse(
      "The vendored contract lists an action a key may call that this generator cannot write:\n  " +
        malformed.join("\n  "),
    );
  }
  return listed;
}

/** An action's name, as the core spells one: `downloads-pause`. */
const ACTION = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

/** An action's argument, as the core spells one: `dry_run`. */
const ARGUMENT = /^[a-z][a-z0-9]*(?:_[a-z0-9]+)*$/;

/** The argument an action that can be rehearsed takes to rehearse. */
const DRY_RUN = "dry_run";

/** How the rehearsal is described in an action's body. */
const REHEARSING = { description: "Whether to rehearse: write nothing, and answer with what the action would do.", type: "boolean" };

/** Why one action's arguments cannot be written, one reason at a time, noting each name in `named`. */
function* wrongWithArguments(name, listed, named) {
  for (const [at, argument] of listed.entries()) {
    const called = isRecord(argument) ? argument.name : undefined;
    if (typeof called !== "string" || !ARGUMENT.test(called)) yield `${name}: argument ${String(at)} is not named as an argument`;
    else if (named.has(called)) yield `${name}: argument ${called} is listed twice`;
    else named.add(called);
    if (typeof called === "string" && !isRecord(argument.type)) yield `${name}: argument ${String(at)} has no schema for its type`;
    if (called === DRY_RUN) yield `${name}: argument ${DRY_RUN} is the rehearsal, which \`rehearsal\` says`;
  }
}

/** Why one action the contract describes cannot be written, one reason at a time. */
function* wrongWithDescribed(name, entry) {
  if (!ACTION.test(name)) {
    yield `${JSON.stringify(name)}: not an action's name`;
    return;
  }
  if (!isRecord(entry)) {
    yield `${name}: not an object`;
    return;
  }
  if (entry.action !== name) yield `${name}: describes itself as ${JSON.stringify(entry.action)}`;
  if (typeof entry.rehearsal !== "boolean") yield `${name}: rehearsal ${JSON.stringify(entry.rehearsal)} is not true or false`;
  if (!Array.isArray(entry.arguments)) yield `${name}: arguments ${JSON.stringify(entry.arguments)} is not a list`;
  const named = new Set();
  yield* wrongWithArguments(name, Array.isArray(entry.arguments) ? entry.arguments : [], named);
  if (!Array.isArray(entry.consent)) {
    yield `${name}: consent ${JSON.stringify(entry.consent)} is not a list`;
    return;
  }
  for (const carrying of entry.consent) {
    if (!named.has(carrying)) yield `${name}: consent names ${JSON.stringify(carrying)}, which is none of its arguments`;
  }
}

/**
 * Every action the web API takes, by name in code-point order: the names of its
 * arguments in the order the contract lists them, the arguments carrying the
 * operator's yes, and whether it takes `dry_run`.
 *
 * An artefact older than the list has no `actions`, and reads as listing no action
 * rather than as an error, so a consumer compiles against every artefact.
 */
export function actionsOf(artefact) {
  const described = Object.hasOwn(artefact, "actions") ? artefact.actions : {};
  if (!isRecord(described)) {
    refuse(
      `The vendored contract's actions are ${JSON.stringify(described)}, and they are a map from each action's name to the action.`,
    );
  }
  const names = Object.keys(described).toSorted(byCodePoint);
  const malformed = names.flatMap((name) => [...wrongWithDescribed(name, described[name])]);
  if (malformed.length > 0) {
    refuse("The vendored contract describes an action this generator cannot write:\n  " + malformed.join("\n  "));
  }
  return names.map((name) => ({
    action: name,
    arguments: described[name].arguments.map((argument) => argument.name),
    consent: described[name].consent,
    rehearsal: described[name].rehearsal,
    body: bodyOf(name, described[name]),
  }));
}

/** Where an action is posted. */
export const actionRoute = (action) => `/api/actions/${action}`;

/**
 * The body an action is posted with: each argument under its name, required
 * where the contract gives it no default, and `dry_run` where it can be rehearsed.
 */
function bodyOf(name, described) {
  const properties = Object.fromEntries(described.arguments.map((argument) => [argument.name, argument.type]));
  if (described.rehearsal) properties[DRY_RUN] = REHEARSING;
  const required = described.arguments.filter((argument) => !Object.hasOwn(argument.type, "default"));
  return {
    description: `What the \`${name}\` action is posted with.`,
    type: "object",
    properties,
    ...(required.length > 0 && { required: required.map((argument) => argument.name) }),
    ...(Object.hasOwn(described, "$defs") && { $defs: described.$defs }),
  };
}

/** A query parameter's name, as a command's flag is spelled. */
const PARAMETER = /^[a-z][a-z0-9_]*$/;

/** The name a file read goes by: its path under `/api`, without the segments a caller fills. */
export const readNameOf = (path) =>
  path
    .slice("/api/".length)
    .split("/")
    .filter((segment) => !segment.startsWith("{"))
    .join("/");

/**
 * The name a document read goes by: its path under `/api`, each segment a caller
 * fills kept as `{name}`, so `/api/held` and `/api/held/{id}` are two reads.
 */
export const documentNameOf = (path) => path.slice("/api/".length);

/** The segments a caller fills in a read's path, in the order they stand. */
export const segmentsOf = (path) =>
  path
    .split("/")
    .filter((segment) => segment.startsWith("{"))
    .map((segment) => segment.slice(1, -1));

/** The name a read goes by, as a document or as a file. */
const nameOfRead = (entry) => (entry.file === true ? readNameOf(entry.path) : documentNameOf(entry.path));

/** Why one read cannot be written, one reason at a time. */
function* wrongWithRead(entry, at, kinds) {
  if (!isRecord(entry)) {
    yield `read ${String(at)}: not an object`;
    return;
  }
  const where = typeof entry.path === "string" ? entry.path : `read ${String(at)}`;
  if (typeof entry.path !== "string" || !ROUTE.test(entry.path)) yield `${where}: path ${JSON.stringify(entry.path)} is not one under /api`;
  if (typeof entry.file !== "boolean") yield `${where}: file ${JSON.stringify(entry.file)} is not true or false`;
  if (!Array.isArray(entry.kinds) || entry.kinds.some((kind) => typeof kind !== "string" || !Object.hasOwn(kinds, kind))) {
    yield `${where}: kinds ${JSON.stringify(entry.kinds)} are not kinds the contract describes`;
  } else if ((entry.kinds.length === 0) !== (entry.file === true)) {
    yield `${where}: a read answers with a file or with kinds, and this one says ${JSON.stringify(entry.kinds)} with file ${String(entry.file)}`;
  }
  if (!Array.isArray(entry.parameters)) {
    yield `${where}: parameters ${JSON.stringify(entry.parameters)} are not a list`;
    return;
  }
  const named = new Set();
  const segments = typeof entry.path === "string" ? segmentsOf(entry.path) : [];
  const filled = new Set(segments);
  if (filled.size !== segments.length) yield `${where}: a segment of its path is named twice`;
  for (const parameter of entry.parameters) {
    if (!isRecord(parameter) || typeof parameter.name !== "string" || !PARAMETER.test(parameter.name) || typeof parameter.repeatable !== "boolean") {
      yield `${where}: parameter ${JSON.stringify(parameter)} is not a name and whether it repeats`;
    } else if (filled.has(parameter.name)) {
      yield `${where}: parameter ${parameter.name} is also a segment of its path`;
    } else if (named.has(parameter.name)) {
      yield `${where}: parameter ${parameter.name} is listed twice`;
    } else {
      named.add(parameter.name);
    }
  }
}

/**
 * The reads the web API serves, as the contract lists them, in its order, or none.
 *
 * An artefact older than the list has no `reads`, and reads as listing none
 * rather than as an error, so a consumer compiles against every artefact.
 */
export function readsOf(artefact, kinds) {
  const listed = Object.hasOwn(artefact, "reads") ? artefact.reads : [];
  if (!Array.isArray(listed)) {
    refuse(`The vendored contract's reads are ${JSON.stringify(listed)}, and they are a list.`);
  }
  const malformed = listed.flatMap((entry, at) => [...wrongWithRead(entry, at, kinds)]);
  const named = new Map();
  for (const entry of listed) {
    if (!isRecord(entry) || typeof entry.path !== "string" || !ROUTE.test(entry.path)) continue;
    const name = nameOfRead(entry);
    if (named.has(name)) malformed.push(`${entry.path}: goes by ${name}, as ${named.get(name)} does`);
    else named.set(name, entry.path);
  }
  if (malformed.length > 0) {
    refuse("The vendored contract lists a read this generator cannot write:\n  " + malformed.join("\n  "));
  }
  return listed;
}

/** The methods a route is served at, as HTTP spells each. */
export const METHODS = ["GET", "POST", "DELETE"];

/** Everything the contract says of a route. Anything else is refused, not dropped. */
const ROUTE_FIELDS = new Set(["method", "path", "body", "kinds"]);

/** Why one route cannot be written, one reason at a time. */
function* wrongWithRoute(entry, at, kinds) {
  const where = `route ${String(at)}`;
  if (!isRecord(entry)) {
    yield `${where}: not an object`;
    return;
  }
  for (const field of Object.keys(entry)) if (!ROUTE_FIELDS.has(field)) yield `${where}: carries ${field}, which this generator does not read`;
  if (!METHODS.includes(entry.method)) yield `${where}: method ${JSON.stringify(entry.method)} is not one of ${METHODS.join(", ")}`;
  if (typeof entry.path !== "string" || !ROUTED.test(entry.path)) yield `${where}: path ${JSON.stringify(entry.path)} is not one under /api`;
  if (typeof entry.body !== "boolean") yield `${where}: body ${JSON.stringify(entry.body)} is not true or false`;
  if (!Array.isArray(entry.kinds) || !entry.kinds.every((kind) => typeof kind === "string")) {
    yield `${where}: kinds ${JSON.stringify(entry.kinds)} is not a list of kinds`;
    return;
  }
  for (const kind of entry.kinds) if (!Object.hasOwn(kinds, kind)) yield `${where}: answers with ${kind}, which the contract describes no kind as`;
}

/** Every route the web API serves, as the contract lists them, or none for an artefact older than the list. */
export function routesOf(artefact, kinds) {
  const listed = Object.hasOwn(artefact, "routes") ? artefact.routes : [];
  if (!Array.isArray(listed)) {
    refuse(`The vendored contract's routes are ${JSON.stringify(listed)}, and they are a list.`);
  }
  const malformed = listed.flatMap((entry, at) => [...wrongWithRoute(entry, at, kinds)]);
  const seen = new Set();
  for (const entry of listed) {
    if (!isRecord(entry)) continue;
    const route = `${String(entry.method)} ${String(entry.path)}`;
    if (seen.has(route)) malformed.push(`${route} is listed twice`);
    seen.add(route);
  }
  if (malformed.length > 0) {
    refuse("The vendored contract lists a route this generator cannot write:\n  " + malformed.join("\n  "));
  }
  return listed;
}
