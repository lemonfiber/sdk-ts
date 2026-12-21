import { Console } from "node:console";
import { PassThrough } from "node:stream";
import { format, inspect } from "node:util";
import { describe, expect, it, vi } from "vitest";
import { concealed } from "./concealed.js";
import { API_VERSION, isKind, parse, readEnvelope } from "./envelope.js";
import type { Secrets, SetupAnswerBody } from "./generated/index.js";

vi.mock("./generated/secrets.js", (): { SECRETS: Secrets } => ({
  SECRETS: {
    kinds: {
      admission: ["AdmissionEnvelope"],
      household: [{ fields: { data: [{ fields: { people: [{ each: ["Admitted"] }] } }] } }],
      status: [{ fields: { data: ["Nested", "Unlisted"] } }],
    },
    bodies: {
      "/api/keys": [{ fields: { password: true } }],
      "/api/setup/answer": ["ByProvider", "ByName"],
    },
    shapes: {
      AdmissionEnvelope: [{ fields: { data: ["Admitted"] } }],
      Admitted: [{ fields: { token: true } }],
      ByProvider: [{ fields: { provider: [{ fields: { pass: true } }] } }],
      ByName: [{ fields: { vpn: [{ each: [{ each: [{ fields: { key: true } }] }] }] } }],
      Nested: ["Nested", { fields: { inner: ["Nested"], token: true, held: ["Admitted"] } }],
    },
  },
}));

const SECRET = "kept-from-print";

const said = (kind: string, data: unknown): string =>
  JSON.stringify({ api_version: API_VERSION, kind, data });

const read = (kind: string, data: unknown): { readonly data: unknown } => {
  const got = parse(said(kind, data));
  if (!got.ok) throw new Error(got.problem.message);
  return got.value;
};

/**
Everything Node prints a value as, at any depth, hidden fields included.
*/
const printed = (value: unknown): string =>
  [
    inspect(value, { depth: Infinity }),
    inspect(value, { depth: Infinity, showHidden: true }),
    format("%o %O %s", value, value, value),
    format(value),
  ].join("\n");

describe("an answer holding a value the contract marks secret", () => {
  const admitted = { member: "ada", token: SECRET, until: 1_893_456_000 };

  it("is printed without it, wherever in the answer the printing starts", () => {
    const got = parse(said("admission", admitted));
    if (!got.ok || !isKind(got.value, "admission")) throw new Error("no admission");

    for (const one of [got, got.value, got.value.data]) {
      expect(printed(one)).not.toContain(SECRET);
      expect(printed(one)).toContain("token: '[secret]'");
      expect(printed(one)).toContain("member: 'ada'");
    }
  });

  it("is logged without it", () => {
    const written = new PassThrough({ encoding: "utf8" });
    new Console(written).log(read("admission", admitted));
    const logged = String(written.read());

    expect(logged).toContain("[secret]");
    expect(logged).not.toContain(SECRET);
  });

  it("still gives it to whoever reads, spreads, lists, copies or writes it", () => {
    const got = parse(said("admission", admitted));
    if (!got.ok || !isKind(got.value, "admission")) throw new Error("no admission");
    const { data } = got.value;

    expect(data.token).toBe(SECRET);
    expect({ ...data }).toStrictEqual(admitted);
    expect(data).toStrictEqual(admitted);
    expect(Object.keys(data)).toStrictEqual(["member", "token", "until"]);
    expect(structuredClone(data)).toStrictEqual(admitted);
    expect(JSON.stringify(got.value)).toBe(said("admission", admitted));
  });

  it("is printed as it stands when it is printed", () => {
    const { data } = read("admission", admitted) as { data: Record<string, unknown> };
    data["member"] = "grace";
    data["token"] = `${SECRET}-again`;

    expect(printed(data)).toContain("grace");
    expect(printed(data)).not.toContain(SECRET);
  });

  it("is printed without it in every item of a list and every value of a map", () => {
    const listed = read("household", { people: [admitted, "nobody", null] });
    const mapped = read("household", { people: { ada: admitted } });

    for (const one of [listed, mapped]) {
      expect(printed(one)).not.toContain(SECRET);
      expect(printed(one)).toContain("[secret]");
    }
    expect(JSON.stringify(listed.data)).toBe(
      JSON.stringify({ people: [admitted, "nobody", null] }),
    );
  });

  it("is printed without it at every depth of a shape that holds itself", () => {
    const nested = { token: SECRET, inner: { token: SECRET, held: admitted, inner: null } };
    const { data } = read("status", nested);

    expect(printed(data)).not.toContain(SECRET);
    expect(data).toStrictEqual(nested);
  });

  it("is read from a value already parsed without changing that value", () => {
    const value = Object.freeze({
      api_version: API_VERSION,
      kind: "admission",
      data: Object.freeze({ ...admitted }),
    });
    const got = readEnvelope(value);

    expect(printed(got)).not.toContain(SECRET);
    expect(printed(value)).toContain(SECRET);
  });

  it("keeps a field named as an object's own members are named", () => {
    const { data } = read("admission", JSON.parse('{"constructor":1,"__proto__":{"a":2}}'));

    expect(JSON.stringify(data)).toBe('{"constructor":1,"__proto__":{"a":2}}');
  });
});

describe("an answer holding none", () => {
  it("is handed back itself", () => {
    const value = { api_version: API_VERSION, kind: "version", data: { token: "shown" } };
    const got = readEnvelope(value);

    expect(got.ok && got.value).toBe(value);
    expect(printed(got)).toContain("shown");
  });
});

describe("concealed", () => {
  it("prints a body without what the contract marks secret in it, and sends it whole", () => {
    const body = { name: "home", scope: "read", purpose: "mcp", password: SECRET } as const;
    const kept = concealed("/api/keys", body);

    expect(printed(kept)).not.toContain(SECRET);
    expect(printed(kept)).toContain("name: 'home'");
    expect(kept.password).toBe(SECRET);
    expect(JSON.stringify(kept)).toBe(JSON.stringify(body));
    expect(printed(body)).toContain(SECRET);
  });

  it("reaches a secret in whichever shape the body takes", () => {
    const body: SetupAnswerBody = {
      provider: { host: "news.example", pass: SECRET, port: 563, user: "ada" },
    } as SetupAnswerBody;

    expect(printed(concealed("/api/setup/answer", body))).not.toContain(SECRET);
  });

  it("hands back the body of a route that takes no secret", () => {
    const body = { choice: "resume" } as const;

    expect(concealed("/api/setup/recover", body)).toBe(body);
  });
});
