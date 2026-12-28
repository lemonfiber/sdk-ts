/**
 * Turns the artefact's schemas into TypeScript declarations, each held by the
 * kinds and the routes' bodies that carry it.
 */
import { ANNOTATIONS, DEPRECATED, SECRET, bodyName, byCodePoint, isRecord, rootOf } from "./artefact.mjs";
import { refuse } from "./refused.mjs";
import { marksIn } from "./secrets.mjs";
import { comment, literal, pascal, property } from "./spelling.mjs";
import { UNLISTED } from "./tables.mjs";

/** Keywords that narrow a value without changing the TypeScript type it is. */
const NARROWING = new Set([
  "$defs",
  "$schema",
  "additionalProperties",
  "exclusiveMaximum",
  "exclusiveMinimum",
  "format",
  "maxItems",
  "maxLength",
  "maximum",
  "minItems",
  "minLength",
  "minimum",
  "pattern",
  "required",
  "uniqueItems",
]);

/** Every keyword this generator reads. Any other is refused rather than dropped. */
const UNDERSTOOD = new Set([
  ...ANNOTATIONS,
  ...NARROWING,
  "type",
  "properties",
  "items",
  "prefixItems",
  "oneOf",
  "anyOf",
  "const",
  "enum",
  "$ref",
]);

/** A definition's name, as the artefact spells one. */
const DEFINITION = /^[A-Z]\w*$/;

/** A reference to a definition beside the one making it. */
const REFERENCE = /^#\/\$defs\/([^/]+)$/;

/** The TypeScript type of each JSON type that holds no other value. */
const PRIMITIVES = new Map([
  ["string", "string"],
  ["integer", "number"],
  ["number", "number"],
  ["boolean", "boolean"],
  ["null", "null"],
]);

/** What every envelope requires. */
const ENVELOPE_FIELDS = ["api_version", "kind", "data"];

/** Names this generator writes itself, and what each one means here. */
const OWNED = new Map([
  ["Kind", "the union of every kind the server may send"],
  ["ByKind", "the envelope each kind carries"],
  ["KINDS", "every kind the server may send"],
  ["isKnownKind", "whether a kind is one this package knows"],
  ["Envelope", "the envelope of any kind the server may send"],
  ["CONTRACT_API_VERSION", "the wire version these types were generated for"],
  ["CONTRACT_DIGEST", "the digest of the contract these types were generated from"],
  ["RefusalCode", "the union of every code a refusal may carry"],
  ["REFUSAL_CODES", "what the contract says of each refusal code"],
  ["isRefusalCode", "whether a code is one the contract lists"],
  ["ActionName", "the union of every action the web API takes"],
  ["ActionDescribed", "what the contract says of one action"],
  ["ACTIONS", "what the contract says of every action the web API takes"],
  ["isActionName", "whether a name is one of an action the web API takes"],
  ["ArgumentsOf", "the arguments each action is posted with"],
  ["KeyCallableAction", "the union of every action an integration key may call"],
  ["KeyCallable", "what the contract says of one action a key may call"],
  ["KEY_CALLABLE", "what the contract says of each action a key may call"],
  ["isKeyCallable", "whether an action is one a key may call"],
  ["HouseholdWords", "what a member's surface may not show"],
  ["HOUSEHOLD_WORDS", "what a member's surface may not show, as the contract publishes it"],
  ["Scalar", "one value a query parameter carries"],
  ["READS", "every read answered with a document"],
  ["ReadName", "the name of a read answered with a document"],
  ["ReadQuery", "what each read takes"],
  ["ReadAnswer", "the envelope a read answers with"],
  ["FILES", "every read answered with a file"],
  ["FileQuery", "what each read answered with a file takes"],
  ["BodyRoute", "the union of every route that takes a body"],
  ["BODY_ROUTES", "every route that takes a body"],
  ["BodyOf", "the body each route takes"],
  ["Route", "one route the web API serves"],
  ["ROUTES", "every route the web API serves"],
  ["SecretReach", "where a value may hold one the contract marks secret"],
  ["Secrets", "where every kind, body and shape holds a value the contract marks secret"],
  ["SECRETS", "every value the contract marks secret, by where it is held"],
  [UNLISTED, "a word of a closed set this package was not generated with"],
]);

/**
 * The members of a union of constants: each constant's literal, and beside a
 * closed set of words, a word it does not list.
 */
const literals = (values) => {
  const listed = values.map((value) => literal(value));
  return values.length > 0 && values.every((value) => typeof value === "string") ? [...listed, UNLISTED] : listed;
};

/** A string literal inside an annotation, which names a value rather than a type. */
const QUOTED = /"(?:[^"\\]|\\.)*"/g;

/** Every name an annotation refers to, leaving out what its string literals spell. */
const namesIn = (annotation) =>
  new Set(annotation.replaceAll(QUOTED, "").match(/\b[A-Za-z_]\w*\b/g) ?? []);

/** Every other declaration of `known` a shape names. */
export function refersTo(shape, known) {
  const named = new Set();
  for (const annotation of shape.annotations) {
    for (const name of namesIn(annotation)) {
      if (name !== shape.name && known.has(name)) named.add(name);
    }
  }
  return named;
}

/** An annotation as an array's items are written: a union in parentheses. */
const asItems = (annotation) => (annotation.includes(" | ") ? `(${annotation})[]` : `${annotation}[]`);

/** The `type` keyword as a list, empty where there is none. */
const typesOf = (node) => {
  if (node.type === undefined) return [];
  return Array.isArray(node.type) ? node.type.map(String) : [node.type];
};

/** Whether a schema is an object with properties and nothing beside it. */
/**
 * A schema holding fields beside a `oneOf` or `anyOf`, as the union of every branch
 * with those fields joined to it.
 */
function joined(node, origin) {
  const combinator = ["oneOf", "anyOf"].find((one) => one in node);
  if (combinator === undefined || !("properties" in node)) return node;
  const { properties, required = [], [combinator]: branches, ...rest } = node;
  return {
    ...rest,
    [combinator]: branches.map((branch, at) => {
      if (!isRecord(branch) || "$ref" in branch) {
        refuse(`${origin} ${combinator}/${String(at)} is a branch the fields beside it cannot join.`);
      }
      return {
        ...branch,
        type: "object",
        properties: { ...properties, ...branch.properties },
        required: [...required, ...(branch.required ?? [])],
      };
    }),
  };
}

const isObject = (node) => {
  const declared = typesOf(node);
  return declared.length === 1 && declared[0] === "object" && "properties" in node;
};

/** What a field's comment says: its description, and that it goes away where the contract marks it so. */
const said = (prop) => {
  const parts = typeof prop.description === "string" ? [prop.description] : [];
  if (prop[DEPRECATED] === true) parts.push("@deprecated");
  return parts.length === 0 ? undefined : parts.join("\n\n");
};

/** The lines of an interface, each field with its description. */
function interfaceLines(name, description, fields) {
  const lines = description === undefined ? [] : comment(description, "");
  lines.push(`export interface ${name} {`);
  for (const field of fields) {
    if (field.description !== undefined) lines.push(...comment(field.description, "  "));
    lines.push(`  ${property(field.key)}${field.needed ? "" : "?"}: ${field.annotation};`);
  }
  lines.push("}");
  return lines;
}

export class Writer {
  /** Each definition's name, to every kind whose definitions carry it. */
  #users;
  /** Each definition already written: the kind carrying it and its canonical JSON. */
  #shared = new Map();
  /** The definitions being written, innermost last. */
  #within = [];
  /** Where each value being annotated may hold a secret, innermost last. */
  #reaching = [];
  owned = new Map(OWNED);
  shapes = new Map();
  /** Where each declaration written may hold a value the contract marks secret, by its name. */
  secrets = new Map();
  /** Every schema whose mark was read, as the artefact holds it. */
  marksRead = new Set();
  kind = "";
  definitions = {};

  constructor(users) {
    this.#users = users;
  }

  /** The kinds carrying what is being written now: the innermost definition's, or the kind's own. */
  #carriers() {
    return this.#within.length > 0
      ? this.#users.get(this.#within.at(-1))
      : new Set([this.kind]);
  }

  /** Notes that the value being annotated may be `one`. */
  #reach(one) {
    this.#reaching.at(-1)?.push(one);
  }

  /** What `write` annotates, and where the value it annotates may hold a secret. */
  #gathering(write) {
    this.#reaching.push([]);
    const annotation = write();
    return { annotation, reaches: this.#reaching.pop() };
  }

  /** Where an object holds a secret: each field marked secret, or reaching one. */
  #holding(name, fields) {
    const held = fields.filter((field) => field.secret || field.reaches.length > 0);
    const reaches = held.length === 0 ? [] : [{ fields: Object.fromEntries(held.map((field) => [field.key, field.secret || field.reaches])) }];
    this.secrets.set(name, reaches);
  }

  /** Records one declaration, refusing a name something else holds. */
  #claim(name, origin, lines, annotations) {
    if (this.owned.has(name)) {
      refuse(`${origin} would be written as \`${name}\`, which here names ${this.owned.get(name)}.`);
    }
    if (this.shapes.has(name)) {
      refuse(`${origin} and ${this.shapes.get(name).origin} would both be written as \`${name}\`.`);
    }
    this.shapes.set(name, { name, origin, lines, carriers: this.#carriers(), annotations });
    return name;
  }

  /** The name a definition is written under, writing it the first time. */
  definition(name) {
    if (this.owned.has(name)) {
      refuse(
        `\`${name}\`, defined by \`${this.kind}\`, takes a name this generator writes itself — ` +
          `here it names ${this.owned.get(name)}. Rename the definition in the contract.`,
      );
    }
    if (!DEFINITION.test(name)) {
      refuse(`\`${name}\`, defined by \`${this.kind}\`, is not a name a TypeScript type can carry.`);
    }
    const schema = this.definitions[name];
    const canonical = JSON.stringify(sortedKeys(schema));
    const held = this.#shared.get(name);
    if (held !== undefined) {
      if (held.canonical !== canonical) {
        refuse(
          `\`${name}\` is defined by \`${held.kind}\` and by \`${this.kind}\` as two different ` +
            "shapes, and one name would have to describe both.",
        );
      }
      for (const [, marked] of marksIn(schema)) this.marksRead.add(marked);
      return name;
    }
    this.#shared.set(name, { kind: this.kind, canonical });
    this.#within.push(name);
    this.#declare(name, schema, `\`${name}\`, defined by \`${this.kind}\``);
    this.#within.pop();
    return name;
  }

  /** Writes one named declaration: an interface for an object, an alias otherwise. */
  #declare(name, schema, origin) {
    const node = this.#node(schema, origin);
    if (isObject(node)) {
      this.#interface(name, node, origin);
      return;
    }
    const { annotation, reaches } = this.#gathering(() => this.#annotation(node, name, origin));
    this.secrets.set(name, reaches);
    const lines = typeof node.description === "string" ? comment(node.description, "") : [];
    lines.push(`export type ${name} = ${annotation};`);
    this.#claim(name, origin, lines, [annotation]);
  }

  /** A schema as an object, refusing one this generator does not read. */
  #node(schema, origin) {
    if (!isRecord(schema)) {
      refuse(`${origin} is ${JSON.stringify(schema)}, which is not a schema this generator reads.`);
    }
    if (Object.hasOwn(schema, SECRET)) {
      refuse(`${origin} carries ${SECRET}, which is read only on a property of an object an envelope or a body carries.`);
    }
    const unread = Object.keys(schema)
      .filter((key) => !UNDERSTOOD.has(key))
      .toSorted(byCodePoint);
    if (unread.length > 0) {
      refuse(`${origin} uses ${unread.join(", ")}, which this generator does not read.`);
    }
    return joined(schema, origin);
  }

  /** A property's schema, and whether it is marked secret, refusing a mark that is not true or false. */
  #property(schema, origin) {
    if (!isRecord(schema) || !Object.hasOwn(schema, SECRET)) return { node: this.#node(schema, origin), secret: false };
    const { [SECRET]: mark, ...rest } = schema;
    if (typeof mark !== "boolean") refuse(`${origin} marks a secret with ${JSON.stringify(mark)}, which is not true or false.`);
    this.marksRead.add(schema);
    return { node: this.#node(rest, origin), secret: mark };
  }

  /** Writes an object schema as an interface. */
  #interface(name, node, origin) {
    const fields = this.#fieldsOf(name, node, origin);
    this.#holding(name, fields);
    const description = typeof node.description === "string" ? node.description : undefined;
    this.#claim(
      name,
      origin,
      interfaceLines(name, description, fields),
      fields.map((field) => field.annotation),
    );
  }

  /** The fields an object schema declares, in name order. */
  #fieldsOf(name, node, origin) {
    const required = new Set(node.required ?? []);
    return Object.keys(node.properties)
      .toSorted(byCodePoint)
      .map((key) => {
        const where = `${origin} property \`${key}\``;
        const { node: prop, secret } = this.#property(node.properties[key], where);
        const { annotation, reaches } = this.#gathering(() => this.#annotation(prop, name + pascal(key), where));
        return {
          key,
          annotation,
          needed: required.has(key),
          description: said(prop),
          secret,
          reaches,
        };
      });
  }

  /** The type a schema describes, naming any object it holds inline after `name`. */
  #annotation(node, name, origin) {
    if (node.$ref !== undefined) {
      const matched = REFERENCE.exec(String(node.$ref));
      if (matched === null) refuse(`${origin} refers to ${node.$ref}, outside the definitions beside it.`);
      if (!Object.hasOwn(this.definitions, matched[1])) {
        refuse(`${origin} refers to ${node.$ref}, which \`${this.kind}\` does not define.`);
      }
      const defined = this.definition(matched[1]);
      this.#reach(defined);
      return defined;
    }
    if ("const" in node) return literal(node.const);
    if ("enum" in node) return literals(node.enum).join(" | ");
    for (const combinator of ["oneOf", "anyOf"]) {
      if (combinator in node) return this.#union(node[combinator], name, `${origin} ${combinator}`);
    }
    const declared = typesOf(node);
    if (declared.length === 0) {
      refuse(`${origin} declares no type, and a type this generator guessed would be a lie.`);
    }
    return declared.map((one) => this.#oneType(one, node, name, origin)).join(" | ");
  }

  /** The type of one entry of a `type` list. */
  #oneType(one, node, name, origin) {
    if (PRIMITIVES.has(one)) return PRIMITIVES.get(one);
    if (one === "array") {
      if (node.prefixItems !== undefined) return this.#each(() => this.#tuple(node, name, origin));
      if (node.items === undefined) refuse(`${origin} is an array that says nothing of its items.`);
      const where = `${origin} items`;
      return asItems(this.#each(() => this.#annotation(this.#node(node.items, where), `${name}Item`, where)));
    }
    if (one === "object") {
      if ("properties" in node) {
        this.#interface(name, node, origin);
        this.#reach(name);
        return name;
      }
      if (isRecord(node.additionalProperties)) {
        const where = `${origin} values`;
        const value = this.#each(() => this.#annotation(this.#node(node.additionalProperties, where), `${name}Value`, where));
        return `{ [key: string]: ${value} }`;
      }
      refuse(`${origin} is an object that says nothing of its fields.`);
    }
    return refuse(`${origin} is of type ${JSON.stringify(one)}, which this generator does not read.`);
  }

  /** What `write` annotates as each item or value a list or a map holds, noting where any of them may hold a secret. */
  #each(write) {
    const { annotation, reaches } = this.#gathering(write);
    if (reaches.length > 0) this.#reach({ each: reaches });
    return annotation;
  }

  /**
   * The tuple a `prefixItems` array describes, one type a place.
   *
   * Only a tuple of exactly as many items as it describes is read: one that
   * may be shorter or longer has no TypeScript type that says what it holds.
   */
  #tuple(node, name, origin) {
    const places = Array.isArray(node.prefixItems) ? node.prefixItems : [];
    if (places.length === 0 || node.items !== undefined || node.minItems !== places.length || node.maxItems !== places.length) {
      refuse(`${origin} is an array of places whose length is not fixed at the places it describes.`);
    }
    const types = places.map((place, at) => {
      const where = `${origin} place ${String(at + 1)}`;
      return this.#annotation(this.#node(place, where), `${name}Place${String(at + 1)}`, where);
    });
    return `[${types.join(", ")}]`;
  }

  /** The union a `oneOf` or `anyOf` describes, each object variant named for its tag. */
  #union(variants, name, origin) {
    const nodes = variants.map((variant, at) => this.#node(variant, `${origin}/${String(at)}`));
    const tag = tagOf(nodes);
    const sole = soleKeysOf(nodes);
    const constants = [];
    const members = [];
    for (const [at, variant] of nodes.entries()) {
      const declared = typesOf(variant);
      if ("const" in variant && (declared.length === 0 || (declared.length === 1 && declared[0] === "string"))) {
        constants.push(variant.const);
        continue;
      }
      members.push(this.#annotation(variant, name + label(variant, tag, sole, at), `${origin}/${String(at)}`));
    }
    return [...new Set([...literals(constants), ...members])].join(" | ");
  }

  /**
   * Writes the body a route takes, with every definition it carries, as a
   * definition of the route's own.
   */
  body(route, body) {
    this.kind = route;
    this.definitions = { ...body.$defs, [bodyName(route)]: rootOf(body) };
    for (const name of Object.keys(this.definitions).toSorted(byCodePoint)) this.definition(name);
  }

  /** Writes the envelope carrying the kind being written, its `kind` narrowed to that kind. */
  envelope(schema) {
    const name = `${pascal(this.kind)}Envelope`;
    const origin = `the envelope of \`${this.kind}\``;
    const properties = isRecord(schema.properties) ? schema.properties : {};
    const required = new Set(schema.required ?? []);
    for (const needed of ENVELOPE_FIELDS) {
      if (!(needed in properties) || !required.has(needed)) {
        refuse(`${origin} does not require \`${needed}\`, which every envelope carries.`);
      }
    }
    const fields = Object.keys(properties)
      .toSorted(byCodePoint)
      .map((key) => {
        const where = `${origin} property \`${key}\``;
        const { annotation, reaches } = this.#gathering(() =>
          key === "kind"
            ? JSON.stringify(this.kind)
            : this.#annotation(this.#node(properties[key], where), pascal(this.kind) + pascal(key), where),
        );
        return { key, annotation, needed: required.has(key), description: undefined, secret: false, reaches };
      });
    this.#holding(name, fields);
    this.shapes.set(name, {
      name,
      origin,
      lines: interfaceLines(name, `The envelope carrying \`${this.kind}\`.`, fields),
      carriers: new Set([this.kind]),
      annotations: fields.map((field) => field.annotation),
    });
  }
}

/** A JSON value with every object's keys in order, so two spellings of one shape compare equal. */
function sortedKeys(value) {
  if (Array.isArray(value)) return value.map((item) => sortedKeys(item));
  if (!isRecord(value)) return value;
  return Object.fromEntries(
    Object.keys(value)
      .toSorted(byCodePoint)
      .map((key) => [key, sortedKeys(value[key])]),
  );
}

/** The property every object variant carries as a constant, where there is one. */
function tagOf(variants) {
  let common;
  for (const variant of variants) {
    if (!isObject(variant)) continue;
    const constant = new Set(
      Object.entries(variant.properties)
        .filter(([, prop]) => isRecord(prop) && "const" in prop)
        .map(([key]) => key),
    );
    common = common === undefined ? constant : new Set([...common].filter((key) => constant.has(key)));
  }
  return common === undefined || common.size === 0 ? undefined : [...common].toSorted(byCodePoint)[0];
}

/** The one property an object variant holds and requires, where it holds exactly one. */
function soleKeyOf(variant) {
  if (!isObject(variant)) return undefined;
  const keys = Object.keys(variant.properties);
  return keys.length === 1 && (variant.required ?? []).includes(keys[0]) ? keys[0] : undefined;
}

/**
 * The properties that tell the variants of a union apart on their own: each
 * held, and required, by exactly one variant holding nothing else.
 *
 * A union whose variants are each one named field, as an answer tagged by the
 * question it belongs to is, names each variant for its field.
 */
function soleKeysOf(variants) {
  const counted = new Map();
  for (const variant of variants) {
    const key = soleKeyOf(variant);
    if (key !== undefined) counted.set(key, (counted.get(key) ?? 0) + 1);
  }
  return new Set([...counted].filter(([, count]) => count === 1).map(([key]) => key));
}

/** What a variant is called after its union: its tag's value, its one field, or its place. */
function label(variant, tag, sole, at) {
  if (tag !== undefined && isObject(variant)) {
    const named = pascal(String(variant.properties[tag].const));
    if (/^[A-Za-z_]\w*$/.test(named)) return named;
  }
  const key = soleKeyOf(variant);
  if (key !== undefined && sole.has(key)) {
    const named = pascal(key);
    if (/^[A-Za-z_]\w*$/.test(named)) return named;
  }
  return `Variant${String(at + 1)}`;
}
