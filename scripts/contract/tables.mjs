/**
 * The modules written from the artefact's lists rather than its schemas: the
 * kinds and the refusal codes.
 */
import { METHODS, SPOKEN, actionRoute, bodyName, byCodePoint, documentNameOf, readNameOf, segmentsOf } from "./artefact.mjs";
import { pascal, property } from "./spelling.mjs";

/** Where each kind's envelope, and the shapes only it carries, are written. */
export const KINDS_MODULE = ["kinds"];

/** Where the shapes more than one kind carries are written. */
export const SHARED_MODULE = ["shared"];

/** Where each route's body, and the shapes only it carries, are written. */
export const BODIES_MODULE = ["bodies"];

/** The type a closed set of words is widened with, and the module it is written in. */
export const UNLISTED = "Unlisted";
export const UNLISTED_MODULE = ["unlisted"];

/** The module of the word a closed set of words holds beside the words it lists. */
export function unlistedModule() {
  return {
    path: UNLISTED_MODULE,
    summary: "A word of a closed set that this package was not generated with.",
    imports: new Map(),
    body: [
      "declare const unlisted: unique symbol;",
      "",
      "/**",
      " * A word of a closed set that this package was not generated with, exactly as",
      " * the server sent it. Every closed set of words an answer may carry admits",
      " * one, so a `switch` over the listed words needs a `default`. A listed word",
      " * is never one, and a string is one only where an answer carried it.",
      " */",
      `export type ${UNLISTED} = string & { readonly [unlisted]: true };`,
    ],
  };
}

/** The module naming the contract these types were generated from. */
export function digestModule(digest) {
  return {
    path: ["contract-digest"],
    summary: "The digest of the contract these types were generated from.",
    imports: new Map(),
    body: [
      "/**",
      " * The digest of the contract these types were generated from. An app built on",
      " * this package hands it on, so whoever serves the app can hold it to the",
      " * contract they serve.",
      " */",
      `export const CONTRACT_DIGEST: string = ${JSON.stringify(digest)};`,
    ],
  };
}

/** The module naming every kind, and the envelope each one carries. */
export function envelopeModule(kinds) {
  const envelopes = kinds.map((kind) => `${pascal(kind)}Envelope`);
  return {
    path: ["envelope"],
    summary: "Every kind the server may send, and the envelope each one carries.",
    imports: new Map([[KINDS_MODULE.join("/"), new Set(envelopes)]]),
    body: [
      "/** The wire version these types were generated for. */",
      `export const CONTRACT_API_VERSION = ${String(SPOKEN)};`,
      "",
      "/** Every kind the server may send. */",
      `export type Kind = ${kinds.map((kind) => JSON.stringify(kind)).join(" | ")};`,
      "",
      "/** Every kind the server may send, in name order. */",
      "export const KINDS: readonly Kind[] = [",
      ...kinds.map((kind) => `  ${JSON.stringify(kind)},`),
      "];",
      "",
      "/** Whether a kind is one this package knows. */",
      "export const isKnownKind = (value: string): value is Kind => (KINDS as readonly string[]).includes(value);",
      "",
      "/** The envelope carrying each kind, so a payload is typed by what it is. */",
      "export interface ByKind {",
      ...kinds.map((kind, at) => `  ${JSON.stringify(kind)}: ${envelopes[at]};`),
      "}",
      "",
      "/** An envelope of any kind the server may send, told apart by its `kind`. */",
      "export type Envelope = ByKind[Kind];",
    ],
  };
}

/** The module of the reads the web API serves, by the name each goes by. */
export function readsModule(listed) {
  const documents = listed.filter((read) => !read.file);
  const files = listed.filter((read) => read.file);
  const parameter = ({ name, repeatable }) => `{ name: ${JSON.stringify(name)}, repeatable: ${String(repeatable)} }`;
  const taking = (parameters) => "[" + parameters.map(parameter).join(", ") + "]";
  const filling = (path) => `[${segmentsOf(path).map((name) => JSON.stringify(name)).join(", ")}]`;
  const entry = ({ path, parameters, kinds }) =>
    `  ${JSON.stringify(documentNameOf(path))}: { path: ${JSON.stringify(path)}, segments: ${filling(path)}, parameters: ${taking(parameters)}, kinds: [${kinds.map((kind) => JSON.stringify(kind)).join(", ")}] },`;
  const fileEntry = ({ path, parameters }) =>
    `  ${JSON.stringify(readNameOf(path))}: { path: ${JSON.stringify(path)}, segments: ${filling(path)}, parameters: ${taking(parameters)} },`;
  const shapeOf = ({ path, parameters }) => {
    const fields = [
      ...segmentsOf(path).map((name) => `${property(name)}: Scalar`),
      ...parameters.map(({ name, repeatable }) => `${property(name)}?: ${repeatable ? "Scalar | readonly Scalar[]" : "Scalar"} | undefined`),
    ];
    return fields.length === 0 ? "Record<string, never>" : "{ " + fields.join("; ") + " }";
  };
  const query = (read) => `  ${JSON.stringify(documentNameOf(read.path))}: ${shapeOf(read)};`;
  const fileQuery = (read) => `  ${JSON.stringify(readNameOf(read.path))}: ${shapeOf(read)};`;
  return {
    path: ["reads"],
    summary: "Every read the web API serves, by the name it goes by, and what each takes and answers with.",
    imports: new Map([["envelope", new Set(["ByKind"])]]),
    body: [
      "/** One value a query parameter carries. */",
      "export type Scalar = string | number | boolean;",
      "",
      "/** Every read answered with a document, by name: its path, the segments of it a caller fills, the parameters it takes, and the kinds it answers with. */",
      ...(documents.length === 0
        ? ["export const READS = {} as const;"]
        : ["export const READS = {", ...documents.map((read) => entry(read)), "} as const;"]),
      "",
      "/** The name of a read answered with a document. */",
      "export type ReadName = keyof typeof READS;",
      "",
      "/** What each read takes: each segment of its path a caller fills, always; a repeatable parameter as one value or a list, any other as one value, and nothing sent for undefined. */",
      "export interface ReadQuery {",
      ...documents.map((read) => query(read)),
      "}",
      "",
      "/** The envelope a read answers with, of whichever kind the contract lists for it. */",
      "export type ReadAnswer<N extends ReadName> = ByKind[(typeof READS)[N][\"kinds\"][number]];",
      "",
      "/** Every read answered with a file, by name: its path, the segments of it a caller fills, and the parameters it takes. */",
      ...(files.length === 0
        ? ["export const FILES = {} as const;"]
        : ["export const FILES = {", ...files.map((read) => fileEntry(read)), "} as const;"]),
      "",
      "/** What each read answered with a file takes, as `ReadQuery` says of a read answered with a document. */",
      "export interface FileQuery {",
      ...files.map((read) => fileQuery(read)),
      "}",
    ],
  };
}

/** The module of what a member's surface may not show, as the contract publishes it. */
export function householdWordsModule(words) {
  const listed = (list) => `  ${list}: ${JSON.stringify(words[list])},`;
  return {
    path: ["household-words"],
    summary: "What a member's surface may not show, as the contract publishes it.",
    imports: new Map(),
    body: [
      "/** What a member's surface may not show. */",
      "export interface HouseholdWords {",
      "  /** Every service, engine and tunnel named, the bundle's parts with hyphens read as spaces. */",
      "  readonly names: readonly string[];",
      "  /** Every term for how the stack is built and run. */",
      "  readonly terms: readonly string[];",
      "  /** Every unit a size or a rate is written in. */",
      "  readonly sizes: readonly string[];",
      "  /** Every mark that shows an address or a rate wherever it is written. */",
      "  readonly marks: readonly string[];",
      "  /** Every name lemonfiber gives its own things, each with what it names, rendered in every locale as declared. */",
      "  readonly declared: Readonly<Record<string, string>>;",
      "  /** Texts a version, an address, a size or a rate makes unfit, each with what in it a member may not be shown. */",
      "  readonly examples: readonly { readonly text: string; readonly names: string }[];",
      "}",
      "",
      "/** What a member's surface may not show, as the contract publishes it. */",
      "export const HOUSEHOLD_WORDS: HouseholdWords = {",
      ...["names", "terms", "sizes", "marks"].map(listed),
      `  declared: ${JSON.stringify(words.declared)},`,
      `  examples: ${JSON.stringify(words.examples.map(({ text, names }) => ({ text, names })))},`,
      "};",
    ],
  };
}

/** The module of the actions an integration key may call, and what the contract says of each. */
export function keyCallableModule(listed) {
  const union = listed.length === 0 ? "never" : listed.map(({ action }) => JSON.stringify(action)).join(" | ");
  const entries = listed.map(
    ({ action, disturbs, rehearsal, idempotent }) =>
      `  ${JSON.stringify(action)}: { disturbs: ${String(disturbs)}, rehearsal: ${String(rehearsal)}, idempotent: ${String(idempotent)} },`,
  );
  return {
    path: ["key-callable"],
    summary: "Every action an integration key may call, and what the contract says of each.",
    imports: new Map(),
    body: [
      "/** Every action a key may call; any other is refused to a key, naming its scope. */",
      `export type KeyCallableAction = ${union};`,
      "",
      "/** What the contract says of one action a key may call. */",
      "export interface KeyCallable {",
      "  /** Whether calling it disturbs the running system. */",
      "  readonly disturbs: boolean;",
      "  /** Whether it takes `dry_run`, so it can be rehearsed before the real call is offered. */",
      "  readonly rehearsal: boolean;",
      "  /** Whether calling it again with the same arguments leaves the stack as calling it once did. */",
      "  readonly idempotent: boolean;",
      "}",
      "",
      "/** What the contract says of each action a key may call, in the order it lists them. */",
      ...(listed.length === 0
        ? ["export const KEY_CALLABLE: Readonly<Record<KeyCallableAction, KeyCallable>> = {};"]
        : ["export const KEY_CALLABLE: Readonly<Record<KeyCallableAction, KeyCallable>> = {", ...entries, "};"]),
      "",
      "/** Whether an action is one the contract says a key may call. */",
      "export const isKeyCallable = (value: string): value is KeyCallableAction =>",
      "  Object.hasOwn(KEY_CALLABLE, value);",
    ],
  };
}

/** The module of every action the web API takes, and what the contract says of each. */
export function actionsModule(described, whereIs) {
  const union = described.length === 0 ? "never" : described.map(({ action }) => JSON.stringify(action)).join(" | ");
  const imports = new Map();
  for (const { action } of described) {
    const name = bodyName(actionRoute(action));
    const from = whereIs(name)[0];
    if (!imports.has(from)) imports.set(from, new Set());
    imports.get(from).add(name);
  }
  const entries = described.map(
    ({ action, arguments: names, consent, rehearsal }) =>
      `  ${JSON.stringify(action)}: { arguments: ${JSON.stringify(names)}, consent: ${JSON.stringify(consent)}, rehearsal: ${String(rehearsal)} },`,
  );
  return {
    path: ["actions"],
    summary: "Every action the web API takes, and what the contract says of each.",
    imports,
    body: [
      "/** Every action the web API takes, by the name it is posted to under `/api/actions/`. */",
      `export type ActionName = ${union};`,
      "",
      "/** What the contract says of one action. */",
      "export interface ActionDescribed {",
      "  /** The name of every argument it takes, in the order the contract lists them. */",
      "  readonly arguments: readonly string[];",
      "  /** The arguments carrying the operator's yes, without which it writes nothing. */",
      "  readonly consent: readonly string[];",
      "  /** Whether it takes `dry_run`, so it can be rehearsed before the real call. */",
      "  readonly rehearsal: boolean;",
      "}",
      "",
      "/** What the contract says of every action the web API takes, by name. */",
      ...(described.length === 0
        ? ["export const ACTIONS: Readonly<Record<ActionName, ActionDescribed>> = {};"]
        : ["export const ACTIONS: Readonly<Record<ActionName, ActionDescribed>> = {", ...entries, "};"]),
      "",
      "/** Whether a name is one of an action the web API takes. */",
      "export const isActionName = (value: string): value is ActionName =>",
      "  Object.hasOwn(ACTIONS, value);",
      "",
      "/** The arguments each action is posted with, so what is sent is typed by the action it goes to. */",
      ...(described.length === 0
        ? ["export type ArgumentsOf = Record<ActionName, never>;"]
        : [
            "export interface ArgumentsOf {",
            ...described.map(({ action }) => `  ${JSON.stringify(action)}: ${bodyName(actionRoute(action))};`),
            "}",
          ]),
    ],
  };
}

/** The module of the refusal codes the contract lists, and what it says of each. */
export function refusalsModule(listed) {
  const codes = Object.keys(listed).toSorted(byCodePoint);
  const union = codes.length === 0 ? "never" : codes.map((code) => JSON.stringify(code)).join(" | ");
  const entries = codes.map((code) => {
    const { name, status, description } = listed[code];
    return `  ${JSON.stringify(code)}: { name: ${JSON.stringify(name)}, status: ${String(status)}, description: ${JSON.stringify(description)} },`;
  });
  return {
    path: ["refusals"],
    summary: "Every code the contract lists a refusal as carrying, and what it says of each.",
    imports: new Map(),
    body: [
      "/** Every code a refusal may carry. */",
      `export type RefusalCode = ${union};`,
      "",
      "/** Each refusal code's name in the core's registry, the status it is answered with, and the registry's line about it. */",
      "export const REFUSAL_CODES: Readonly<",
      "  Record<RefusalCode, { readonly name: string; readonly status: number; readonly description: string }>",
      ...(codes.length === 0 ? ["> = {};"] : ["> = {", ...entries, "};"]),
      "",
      "/** Whether a code is one the contract lists as a refusal's. */",
      "export const isRefusalCode = (value: string): value is RefusalCode =>",
      "  Object.hasOwn(REFUSAL_CODES, value);",
    ],
  };
}

/**
 * The module of the routes that take a body, and the type of the body each
 * takes, imported from where `whereIs` says the type is written.
 */
export function bodyRoutesModule(bodies, whereIs) {
  const routes = Object.keys(bodies).toSorted(byCodePoint);
  const union = routes.length === 0 ? "never" : routes.map((route) => JSON.stringify(route)).join(" | ");
  const imports = new Map();
  for (const route of routes) {
    const from = whereIs(bodyName(route))[0];
    if (!imports.has(from)) imports.set(from, new Set());
    imports.get(from).add(bodyName(route));
  }
  return {
    path: ["body-routes"],
    summary: "Every route that takes a body, and the type of the body each takes.",
    imports,
    body: [
      "/** Every route that takes a body. */",
      `export type BodyRoute = ${union};`,
      "",
      "/** Every route that takes a body, in path order. */",
      "export const BODY_ROUTES: readonly BodyRoute[] = [",
      ...routes.map((route) => `  ${JSON.stringify(route)},`),
      "];",
      "",
      "/** The body each route takes, so what is sent is typed by where it goes. */",
      ...(routes.length === 0
        ? ["export type BodyOf = Record<BodyRoute, never>;"]
        : ["export interface BodyOf {", ...routes.map((route) => `  ${JSON.stringify(route)}: ${bodyName(route)};`), "}"]),
    ],
  };
}

/** The module of every route the web API serves, by its method and its path. */
export function routesModule(listed) {
  const entry = ({ method, path, body, kinds }) =>
    `  { method: ${JSON.stringify(method)}, path: ${JSON.stringify(path)}, body: ${String(body)}, kinds: [${kinds.map((kind) => JSON.stringify(kind)).join(", ")}] },`;
  return {
    path: ["routes"],
    summary: "Every route the web API serves, by its method and its path, and what the contract says of each.",
    imports: new Map([["envelope", new Set(["Kind"])]]),
    body: [
      "/** One route the web API serves, as the contract lists it. */",
      "export interface Route {",
      "  /** The method it is served at, as HTTP spells it. */",
      `  readonly method: ${METHODS.map((method) => JSON.stringify(method)).join(" | ")};`,
      "  /** Its path, each segment a caller fills written as `{name}`. */",
      "  readonly path: string;",
      "  /** Whether it takes a body. */",
      "  readonly body: boolean;",
      "  /** Every kind it may answer with; none for a route answering with a file. */",
      "  readonly kinds: readonly Kind[];",
      "}",
      "",
      "/** Every route the web API serves, in the order the contract lists them. */",
      ...(listed.length === 0 ? ["export const ROUTES: readonly Route[] = [];"] : ["export const ROUTES: readonly Route[] = [", ...listed.map((route) => entry(route)), "];"]),
    ],
  };
}
