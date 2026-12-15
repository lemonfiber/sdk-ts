import { describe, expect, it } from "vitest";
import { Client, type Sending } from "./client.js";
import { TOKEN_HEADER } from "./credential.js";
import { API_VERSION } from "./envelope.js";
import { unrecognised } from "./problem.js";

interface Seen {
  url: string;
  method: string;
  body: string | undefined;
  token: string | undefined;
}

function answering(said: unknown, seen: Seen[]): Sending {
  return (url, init) => {
    seen.push({ url, method: init.method, body: init.body, token: init.headers[TOKEN_HEADER] });
    return Promise.resolve({
      ok: true,
      status: 200,
      text: () => Promise.resolve(JSON.stringify(said)),
    });
  };
}

const open = (sending: Sending): Client => {
  const got = Client.at({ url: "http://127.0.0.1:7777", token: "a-session", sending });
  if (!got.ok) throw new Error(got.problem.message);
  return got.client;
};

const signedOut = (wasEnded: boolean) => ({
  api_version: API_VERSION,
  kind: "signed-out",
  data: { ended: wasEnded },
});

describe("signing out", () => {
  it("ends the session the token is, with no body", async () => {
    const seen: Seen[] = [];
    const got = await open(answering(signedOut(true), seen)).signOut();

    expect(seen).toStrictEqual([
      {
        url: "http://127.0.0.1:7777/api/session",
        method: "DELETE",
        body: undefined,
        token: "a-session",
      },
    ]);
    expect(got).toStrictEqual({ ok: true, value: signedOut(true) });
  });

  it("hands over that no session was ended, for a token that was none or is no longer one", async () => {
    const got = await open(answering(signedOut(false), [])).signOut();
    expect(got.ok && got.value.data.ended).toBe(false);
  });

  it("says an answer of another kind is not its own", async () => {
    const other = { api_version: API_VERSION, kind: "admission", data: {} };
    const got = await open(answering(other, [])).signOut();
    expect(got).toStrictEqual({ ok: false, problem: unrecognised("admission") });
  });
});
