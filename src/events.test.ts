import { describe, expect, it } from "vitest";
import { TOKEN_HEADER } from "./credential.js";
import { API_VERSION } from "./envelope.js";
import {
  follow,
  HEARTBEAT_MS,
  SILENCE_ALLOWED_MS,
  type Arrival,
  type Fetching,
} from "./events.js";
import { Ledger } from "./ledger.js";
import {
  eventTooLarge,
  missing,
  refused,
  streamEnded,
  streamLost,
  unreachable,
  unrecognised,
} from "./problem.js";

/**
A stream that hands over `chunks` and then ends.
*/
function streaming(chunks: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  let at = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      const chunk = chunks[at];
      at += 1;
      if (chunk === undefined) controller.close();
      else controller.enqueue(encoder.encode(chunk));
    },
  });
}

/**
What a body records about having been let go of.
*/
interface Letting {
  go: boolean;
}

/**
A stream that hands over `chunks` and then stays open, which is what a server
gathering on a tick does between snapshots.
*/
function holding(chunks: string[], letting?: Letting): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  let at = 0;
  return new ReadableStream<Uint8Array>({
    pull(controller) {
      const chunk = chunks[at];
      at += 1;
      if (chunk !== undefined) {
        controller.enqueue(encoder.encode(chunk));
        return;
      }
      return new Promise<void>(() => {
        // A server gathering on a tick never resolves this between snapshots.
      });
    },
    cancel() {
      // Optional, because only the tests about letting go of a body care whether
      // it was: the ones about a silence that outlasts the beat are asking a
      // different question of the same stream.
      if (letting) letting.go = true;
    },
  });
}

/**
A wait long enough for everything already queued to have run.
*/
const settled = (): Promise<void> =>
  new Promise((resume) => {
    setTimeout(resume, 0);
  });

const sent = (kind: string, data: unknown, id?: string): string =>
  `${id === undefined ? "" : `id: ${id}\n`}event: ${kind}\ndata: ${JSON.stringify({
    api_version: API_VERSION,
    kind,
    data,
  })}\n\n`;

interface Seen {
  headers: Record<string, string>[];
}

/**
A `fetch` that serves each opening from `openings` in turn.
*/
function serving(openings: (string[] | null)[], seen: Seen): Fetching {
  let at = 0;
  return (_url, init) => {
    seen.headers.push(init.headers);
    const chunks = openings[at];
    at += 1;
    if (chunks === undefined || chunks === null) {
      return Promise.resolve({ ok: false, status: 404, body: null });
    }
    return Promise.resolve({ ok: true, status: 200, body: streaming(chunks) });
  };
}

/**
The first `count` arrivals, or fewer if the stream ends.
*/
async function take(stream: AsyncGenerator<Arrival>, count: number): Promise<Arrival[]> {
  const got: Arrival[] = [];
  for await (const arrival of stream) {
    got.push(arrival);
    if (got.length >= count) break;
  }
  return got;
}

const base = { url: "http://127.0.0.1:7777/api/events", token: "a-run-token" };

describe("follow", () => {
  // A server that gathers on a tick holds the connection open between snapshots,
  // so an opening that never ends is the ordinary case rather than the edge one.
  it("hands over an arrival before the opening has ended", async () => {
    const following = follow({
      ...base,
      fetching: () =>
        Promise.resolve({
          ok: true,
          status: 200,
          body: holding([sent("status", { free: 7 })], { go: false }),
        }),
      reconnectsAllowed: 0,
    });

    const first = await following.next();
    await following.return(undefined);

    expect(first.done).toBe(false);
    expect(first.value).toEqual({
      at: "live",
      api_version: API_VERSION,
      kind: "status",
      data: { free: 7 },
    });
  });

  it("hands over what arrives", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(
      follow({
        ...base,
        fetching: serving([[sent("status", { free: 412 })]], seen),
        reconnectsAllowed: 0,
      }),
      1,
    );

    expect(got[0]).toEqual({
      at: "live",
      api_version: API_VERSION,
      kind: "status",
      data: { free: 412 },
    });
  });

  // A walk's steps name the job its accepting reply gave, so a surface can tie
  // each to the walk it started; an event naming no job carries none.
  it("hands over the job an event was said for, and none where it names none", async () => {
    const line = { step: "searching", said: "Asking the indexers.", detail: "" };
    const named = (job: string | null): string =>
      `event: step\ndata: ${JSON.stringify({ api_version: API_VERSION, kind: "step", data: line, job })}\n\n`;
    const got = await take(
      follow({
        ...base,
        fetching: serving([[named("5c63"), named(null), named("")]], { headers: [] }),
        reconnectsAllowed: 0,
      }),
      3,
    );

    expect(got[0]).toEqual({
      at: "live",
      api_version: API_VERSION,
      kind: "step",
      data: line,
      job: "5c63",
    });
    expect(got[1]).toEqual({ at: "live", api_version: API_VERSION, kind: "step", data: line });
    expect(got[2]).toEqual({ at: "live", api_version: API_VERSION, kind: "step", data: line });
  });

  it("hands over the machine an event is about, and none where it names none", async () => {
    const named = (host: string | null): string =>
      `event: status\ndata: ${JSON.stringify({ api_version: API_VERSION, kind: "status", data: 1, host })}\n\n`;
    const got = await take(
      follow({
        ...base,
        fetching: serving([[named("nas"), named(null), named("")]], { headers: [] }),
        reconnectsAllowed: 0,
      }),
      3,
    );

    expect(got[0]).toEqual({
      at: "live",
      api_version: API_VERSION,
      kind: "status",
      data: 1,
      host: "nas",
    });
    expect(got[1]).toEqual({ at: "live", api_version: API_VERSION, kind: "status", data: 1 });
    expect(got[2]).toEqual({ at: "live", api_version: API_VERSION, kind: "status", data: 1 });
  });

  it("keeps the job and the machine on what it held when it hands it over again after a break", async () => {
    const line = { step: "importing", said: "Moving it in.", detail: "" };
    const event = `event: step\ndata: ${JSON.stringify({ api_version: API_VERSION, kind: "step", data: line, job: "5c63", host: "nas" })}\n\n`;
    const got = await take(
      follow({ ...base, fetching: serving([[event]], { headers: [] }), reconnectsAllowed: 0 }),
      3,
    );

    expect(got[2]).toEqual({
      at: "stale",
      api_version: API_VERSION,
      kind: "step",
      data: line,
      job: "5c63",
      host: "nas",
      quietForMs: expect.any(Number),
    });
  });

  // The token is a header, never a query parameter.
  it("sends the token in its header", async () => {
    const seen: Seen = { headers: [] };
    await take(
      follow({ ...base, fetching: serving([[sent("status", 1)]], seen), reconnectsAllowed: 0 }),
      1,
    );

    expect(seen.headers[0]?.[TOKEN_HEADER]).toBe("a-run-token");
    expect(seen.headers[0]?.["Accept"]).toBe("text/event-stream");
    expect(JSON.stringify(seen.headers[0])).not.toContain("?");
  });

  it("stops at an event larger than one may be, and does not open the stream again for it", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(
      follow({
        ...base,
        fetching: serving(
          [[sent("status", 1), "x".repeat(16 * 1024 * 1024 + 1)], [sent("status", 2)]],
          seen,
        ),
      }),
      5,
    );

    expect(got.map((arrival) => arrival.at)).toEqual(["live", "lost", "stale"]);
    expect(got[1]).toEqual({ at: "lost", problem: eventTooLarge(16_777_216) });
    expect(eventTooLarge(16_777_216).message).toContain("16777216 characters");
    expect(seen.headers).toHaveLength(1);
  });

  it("reads several events out of one opening", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(
      follow({
        ...base,
        fetching: serving([[sent("status", 1), sent("log", 2)]], seen),
        reconnectsAllowed: 0,
      }),
      2,
    );

    expect(got.map((a) => (a.at === "live" ? a.kind : a.at))).toEqual(["status", "log"]);
  });

  it("reports an event of a kind this package does not know, and keeps reading", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(
      follow({
        ...base,
        fetching: serving([[sent("teleport", 1), sent("status", 2)]], seen),
        reconnectsAllowed: 0,
      }),
      2,
    );

    expect(got).toEqual([
      { at: "unreadable", problem: unrecognised("teleport") },
      { at: "live", api_version: API_VERSION, kind: "status", data: 2 },
    ]);
  });

  it("reads an event split across two chunks", async () => {
    const seen: Seen = { headers: [] };
    const whole = sent("status", { free: 412 });
    const got = await take(
      follow({
        ...base,
        fetching: serving([[whole.slice(0, 20), whole.slice(20)]], seen),
        reconnectsAllowed: 0,
      }),
      1,
    );

    expect(got[0]).toMatchObject({ at: "live", data: { free: 412 } });
  });

  it("reports a stream it cannot open, and stops", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(follow({ ...base, fetching: serving([null], seen) }), 5);

    expect(got).toEqual([
      { at: "lost", problem: expect.objectContaining({ kind: "unreachable" }) },
    ]);
  });

  it("reports a stream the run refuses as the refusal it is", async () => {
    const refusing =
      (status: number, said: string | undefined): Fetching =>
      () =>
        Promise.resolve({
          ok: false,
          status,
          body: said === undefined ? null : streaming([said]),
        });
    const turnedAway = JSON.stringify({
      api_version: API_VERSION,
      kind: "error",
      data: { summary: "That key is not this run's.", code: "ADMIT-4" },
    });

    const noKey = await take(follow({ ...base, fetching: refusing(403, undefined) }), 2);
    const theKey = await take(follow({ ...base, fetching: refusing(403, turnedAway) }), 2);
    const nothingThere = await take(
      follow({ ...base, fetching: refusing(404, "No endpoint answers /api/events.") }),
      2,
    );

    expect(noKey).toEqual([{ at: "lost", problem: refused() }]);
    expect(theKey).toEqual([{ at: "lost", problem: { ...refused(), code: "ADMIT-4" } }]);
    expect(nothingThere).toEqual([
      { at: "lost", problem: missing("No endpoint answers /api/events.") },
    ]);
  });

  it("reads a refusal whose body cannot be read by its status alone", async () => {
    const breaking: Fetching = () =>
      Promise.resolve({
        ok: false,
        status: 403,
        body: new ReadableStream<Uint8Array>({
          pull(controller) {
            controller.error(new Error("cut off"));
          },
        }),
      });

    const got = await take(follow({ ...base, fetching: breaking }), 2);

    expect(got).toEqual([{ at: "lost", problem: refused() }]);
  });

  it("reports an opening that carried no body as nothing answering", async () => {
    const empty: Fetching = () => Promise.resolve({ ok: true, status: 200, body: null });

    const got = await take(follow({ ...base, fetching: empty }), 2);

    expect(got).toEqual([{ at: "lost", problem: unreachable() }]);
  });

  it("sends nothing with a token no header can carry", async () => {
    const asked: string[] = [];
    const recording: Fetching = (to) => {
      asked.push(to);
      return Promise.resolve({ ok: false, status: 404, body: null });
    };

    const got = await take(follow({ ...base, token: "a token", fetching: recording }), 2);

    expect(got).toMatchObject([{ at: "lost", problem: { kind: "configuration" } }]);
    expect(asked).toEqual([]);
  });

  it("reports an unreadable event but keeps reading", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(
      follow({
        ...base,
        fetching: serving([["data: not json\n\n", sent("status", 1)]], seen),
        reconnectsAllowed: 0,
      }),
      2,
    );

    expect(got[0]).toMatchObject({ at: "unreadable", problem: { kind: "malformed" } });
    expect(got[1]).toMatchObject({ at: "live", kind: "status" });
  });

  it("refuses an envelope from a version it cannot speak", async () => {
    const seen: Seen = { headers: [] };
    const wrong = `data: ${JSON.stringify({ api_version: API_VERSION + 1, kind: "status", data: 1 })}\n\n`;
    const got = await take(
      follow({ ...base, fetching: serving([[wrong]], seen), reconnectsAllowed: 0 }),
      1,
    );

    expect(got[0]).toMatchObject({ at: "unreadable", problem: { kind: "version" } });
  });

  // Silence is a break, and what survives it is stale. A stream that has gone
  // quiet says nothing at all, so what ends the wait is the wait itself — nothing
  // arrives to prompt a reading of the clock.
  it("calls the stream broken once silence outlasts what is allowed", async () => {
    const got = await take(
      follow({
        ...base,
        fetching: () =>
          Promise.resolve({
            ok: true,
            status: 200,
            body: holding([sent("status", { free: 412 })]),
          }),
        silenceAllowedMs: 5,
        reconnectsAllowed: 0,
      }),
      3,
    );

    expect(got[0]).toMatchObject({ at: "live", kind: "status" });
    expect(got[1]).toMatchObject({ at: "lost", problem: { kind: "stream" } });
    expect(got[2]).toMatchObject({ at: "stale", kind: "status", data: { free: 412 } });
  });

  it("names how long a stream that broke had been quiet", async () => {
    let clock = 0;
    const got = await take(
      follow({
        ...base,
        fetching: () =>
          Promise.resolve({
            ok: true,
            status: 200,
            body: holding([sent("status", { free: 412 })]),
          }),
        now: () => {
          clock += 20_000;
          return clock;
        },
        silenceAllowedMs: 5,
        reconnectsAllowed: 0,
      }),
      2,
    );

    expect(got[1]).toEqual({ at: "lost", problem: streamLost(20_000) });
  });

  it("names the wait allowed for a stream that broke before anything arrived", async () => {
    const got = await take(
      follow({
        ...base,
        fetching: () => Promise.resolve({ ok: true, status: 200, body: holding([]) }),
        silenceAllowedMs: 5,
        reconnectsAllowed: 0,
      }),
      1,
    );

    expect(got[0]).toEqual({ at: "lost", problem: streamLost(5) });
  });

  it("reports a stream the server closed as closed rather than as quiet", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(
      follow({ ...base, fetching: serving([[sent("status", 1)]], seen), reconnectsAllowed: 0 }),
      2,
    );

    expect(got[1]).toEqual({ at: "lost", problem: streamEnded() });
  });

  // What the server sends when it has nothing to say is a comment line and
  // nothing else. Counting only envelopes as arrivals reads a stream that has
  // been speaking every fifteen seconds as one that stopped after thirty.
  it("takes the beat a silence is broken with as the stream still speaking", async () => {
    let clock = 0;
    const beating = [
      sent("status", { free: 7 }),
      ": beat\n\n",
      ": beat\n\n",
      ": beat\n\n",
      sent("status", { free: 6 }),
    ];

    const got = await take(
      follow({
        ...base,
        fetching: () => Promise.resolve({ ok: true, status: 200, body: holding(beating) }),
        now: () => {
          clock += HEARTBEAT_MS;
          return clock;
        },
        silenceAllowedMs: SILENCE_ALLOWED_MS,
        reconnectsAllowed: 0,
      }),
      2,
    );

    expect(got[0]).toEqual({
      at: "live",
      api_version: API_VERSION,
      kind: "status",
      data: { free: 7 },
    });
    expect(got[1]).toEqual({
      at: "live",
      api_version: API_VERSION,
      kind: "status",
      data: { free: 6 },
    });
  });

  it("holds what arrives in the ledger it was given, and cools it on a break", async () => {
    const seen: Seen = { headers: [] };
    const ledger = new Ledger();
    const stream = follow({
      ...base,
      fetching: serving([[sent("status", 1)]], seen),
      reconnectsAllowed: 0,
      ledger,
    });

    await stream.next();
    expect(ledger.held("status", 0)).toEqual({ at: "live", kind: "status", data: 1 });

    await stream.next();
    expect(ledger.held("status", 0)).toMatchObject({ at: "stale", kind: "status", data: 1 });
  });

  it("does not present what it held before a break as current", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(
      follow({
        ...base,
        fetching: serving([[sent("status", 1)]], seen),
        reconnectsAllowed: 0,
      }),
      3,
    );

    const afterBreak = got.slice(2);
    expect(afterBreak.every((a) => a.at !== "live")).toBe(true);
  });

  // Resumption sends the last id seen.
  it("resumes from the last event it saw", async () => {
    const seen: Seen = { headers: [] };
    await take(
      follow({
        ...base,
        fetching: serving([[sent("status", 1, "7")], [sent("status", 2, "8")]], seen),
        reconnectsAllowed: 1,
      }),
      4,
    );

    expect(seen.headers[0]?.["Last-Event-ID"]).toBeUndefined();
    expect(seen.headers[1]?.["Last-Event-ID"]).toBe("7");
  });

  it("gives up once it has reopened as often as it is allowed", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(
      follow({
        ...base,
        fetching: serving(
          [[sent("status", 1)], [sent("status", 2)], [sent("status", 3)]],
          seen,
        ),
        reconnectsAllowed: 1,
      }),
      50,
    );

    expect(seen.headers).toHaveLength(2);
    expect(got.filter((a) => a.at === "live")).toHaveLength(2);
  });

  it("stops when it is told to", async () => {
    const seen: Seen = { headers: [] };
    const gate = new AbortController();
    gate.abort();

    const got = await take(
      follow({
        ...base,
        fetching: serving([[sent("status", 1)], [sent("status", 2)]], seen),
        signal: gate.signal,
      }),
      50,
    );

    expect(seen.headers).toHaveLength(1);
    expect(got.filter((a) => a.at === "live")).toHaveLength(1);
  });

  // What a caller stops is the request, so the request is what its word has to
  // reach. A fresh controller in its place is a stop nothing is listening for.
  it("gives the request the caller's own way of stopping", async () => {
    const gate = new AbortController();
    const given: AbortSignal[] = [];
    const watching: Fetching = (_url, init) => {
      given.push(init.signal);
      return Promise.resolve({ ok: true, status: 200, body: streaming([sent("status", 1)]) });
    };

    await take(follow({ ...base, fetching: watching, signal: gate.signal }), 1);

    expect(given[0]).toBe(gate.signal);
  });

  // A stream a server holds open between snapshots never ends of its own accord,
  // so what proves a stop is what became of the body rather than what failed to
  // arrive after it.
  it("lets go of a stream that never ends when it is told to stop", async () => {
    const gate = new AbortController();
    const letting: Letting = { go: false };
    const following = follow({
      ...base,
      fetching: () =>
        Promise.resolve({ ok: true, status: 200, body: holding([sent("status", 1)], letting) }),
      signal: gate.signal,
      reconnectsAllowed: 0,
    });

    const first = await following.next();
    const waiting = following.next();
    await settled();
    gate.abort();

    expect(first.value).toEqual({
      at: "live",
      api_version: API_VERSION,
      kind: "status",
      data: 1,
    });
    expect(letting.go).toBe(true);

    const after = await waiting;
    expect(after.value).toMatchObject({ at: "lost" });
  });

  it("survives a reader that throws mid-stream", async () => {
    const seen: Seen = { headers: [] };
    const failing: Fetching = (_url, init) => {
      seen.headers.push(init.headers);
      return Promise.resolve({
        ok: true,
        status: 200,
        body: new ReadableStream<Uint8Array>({
          pull() {
            throw new Error("the connection went away");
          },
        }),
      });
    };

    const got = await take(follow({ ...base, fetching: failing, reconnectsAllowed: 0 }), 2);
    expect(got[0]).toMatchObject({ at: "lost", problem: { kind: "stream" } });
  });

  it("treats a rejected request as a stream it cannot open", async () => {
    const refusing: Fetching = () => Promise.reject(new Error("refused"));
    const got = await take(follow({ ...base, fetching: refusing }), 2);

    expect(got[0]).toMatchObject({ at: "lost", problem: { kind: "unreachable" } });
  });

  it("uses the real clock and limits when none are given", async () => {
    const seen: Seen = { headers: [] };
    const got = await take(
      follow({ ...base, fetching: serving([[sent("status", 1)]], seen) }),
      1,
    );

    expect(got[0]).toMatchObject({ at: "live" });
  });
});
