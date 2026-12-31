# Using the TypeScript client

This guide covers everything `@lemonfiber/sdk-ts` does. The
[README](../README.md) has the install steps and a first call.

## Connecting

`lemonfiber ui` serves the web API on this machine. When it starts it prints the
address it is serving at and a token for that run:

```console
$ lemonfiber ui --port 9000 --no-browser
lemonfiber is serving at:
  http://[::1]:9000
  http://127.0.0.1:9000
…
The token for this run, which the page will ask you for:
  <token>
```

Pass both to `Client.at`, with the `fetch` the client should send requests
through:

```ts
import { Client } from "@lemonfiber/sdk-ts";

const opened = Client.at({
  url: "http://127.0.0.1:9000",
  token: printedByLemonfiber,
  sending: fetch,
});
if (!opened.ok) throw new Error(opened.problem.message);
const { client } = opened;
```

`Client.at` returns `{ ok: true, client }` or `{ ok: false, problem }`. It
refuses, before anything is sent:

- an address that is not on this machine (`localhost`, `127.x.x.x` or `::1`, and in
  a browser `*.localhost`);
- an address carrying a user name, password, query or fragment;
- an empty token, or one holding a character an HTTP header cannot carry.

A host is judged by its name, since your `fetch` is what resolves it. A browser keeps
every name under `localhost` on this machine. Anywhere else the system's resolver is
asked, and it may ask the network, so only `localhost` itself is accepted there.

The token travels in the `X-Lemonfiber-Token` header (exported as `TOKEN_HEADER`)
and never in a URL. Every request asks for `redirect: "error"`, so the token is
sent to the address it was given for and nowhere else. If you pass your own
`sending` instead of `fetch`, it has to honour that too.

## Reading and acting

```ts
const status = await client.read("status");
if (status.ok) {
  console.log(status.value.data.condition); // "inactive" | "degraded" | "partial" | "active"
}

await client.act("restart", { body: { forms: ["tv"], services: ["sonarr"] } });
```

- `read(name, { query? })` asks for a read by the name the contract lists it
  under, such as `status`, `front-door` or `requests`. `query` takes the
  parameters that read takes, and the answer is typed as the kind the contract lists for it.
  An answer of any other kind is an `unrecognised` problem. `READS` is the
  generated list of reads, with each one's path, segments, parameters and kinds.
  The logs answer with one envelope per line, so they are not among the names
  `read` takes.
- A read whose path has a segment the caller fills keeps it in its name, such as
  `held/{id}`, and takes it in `query`:
  `read("held/{id}", { query: { id: "tt0111161", member: "ada" } })` asks
  `/api/held/tt0111161?member=ada`. The segment is written escaped, so it stays
  one segment. One not given, given as a list, empty, `.` or `..` is a
  `misasked` problem, and nothing is sent.
- `act(name, { body })` sends `POST /api/actions/<name>` with `body` as its JSON,
  an empty object where it is absent. `name` is one of the actions the contract
  lists (`ActionName`), and `body` is typed as that action's arguments
  (`ArgumentsOf[name]`): an argument the contract gives no default is required,
  and `dry_run` is there only where the action can be rehearsed. `body` may be
  left out only where every argument has a default. `ACTIONS` is the generated
  table of every action, with each one's argument names, the arguments carrying
  the operator's yes, and whether it can be rehearsed; `isActionName` narrows a
  name read at run time to one `act` takes.

Nothing throws for an expected failure. Every call returns either
`{ ok: true, value }` or `{ ok: false, problem }`; see [Problems](#problems).

### Timeouts and stopping a call

Every call waits at most `timeoutMs`: ten seconds (`DEFAULT_TIMEOUT_MS`) unless
`Client.at` is given another. The wait covers the whole call, including a read
asked again after a gateway could not reach lemonfiber. A call can set its own
wait, and pass a signal to stop it, in the same object as its `query` or `body`:

```ts
const stopping = new AbortController();
const status = await client.read("status", { timeoutMs: 3000, signal: stopping.signal });
```

A call that runs out of time, or that is stopped, comes back `unreachable` and
says which. The signal reaches `sending` as `init.signal`, which `fetch` honours.

## Envelopes and types

Every answer is an `Envelope`: `api_version`, `kind` and `data`. The `Envelope`
type is the union of every kind the contract describes, told apart by `kind`.
`isKind` narrows an envelope to one kind, and so does comparing `kind` yourself.
An answer of a kind this package does not know is an `unrecognised` problem
rather than an untyped value.

Every type the contract defines, each kind's payload and the shapes several kinds
share, is exported from `@lemonfiber/sdk-ts/contract`:

```ts
import type { StatusReport } from "@lemonfiber/sdk-ts/contract";
```

A stack newer than this package may answer with a word of a closed set that the
contract it was generated from does not list: a state, an outcome, a reason.
The word arrives exactly as the stack sent it, so every union of words the
contract defines admits `Unlisted` beside the words it lists, and a `switch`
over one needs a `default`:

```ts
import type { CapabilityState } from "@lemonfiber/sdk-ts/contract";

function said(state: CapabilityState): string {
  switch (state) {
    case "available":
      return "You can use it";
    case "unconfigured":
    case "unpermitted":
      return "Not for you right now";
    default:
      return `This app is older than the stack, which says ${state}`;
  }
}
```

`Unlisted` is a string no listed word is, and no plain string is either, so
the compiler still refuses a misspelt word where a body takes one. The tag that
tells the variants of a union of objects apart stays the words it lists, so
comparing it still narrows to one variant.

## Secrets in what is printed

The contract marks each value that is a secret, such as a session's token or a
key. An answer holding one is an ordinary object: the value is read, copied and
written by `JSON.stringify` as any other. Printed by Node, with `console.log` or
in a crash report, it shows `[secret]` in the value's place.

A body you build is yours, so ask for the same with `concealed`, naming the
route it is for. It returns a copy to print, and the copy is sent as the body
would be:

```ts
import { concealed } from "@lemonfiber/sdk-ts";

const minting = concealed("/api/keys", {
  name: "home",
  scope: "read",
  purpose: "home-assistant",
  password,
});
console.log(minting); // password: '[secret]'
await client.mint(minting);
```

This covers Node's own printing of the object, and nothing else:

- a browser's console lists the object as it is, secrets included;
- so do `console.dir` and `console.table`, and any logger that writes `JSON.stringify`
  of it;
- a secret taken out of its object, and a copy spread from it, are printed whole.

`SECRETS`, exported from `@lemonfiber/sdk-ts/contract`, says where each kind and
each body holds a marked value.

## Files

A support bundle is a file, so it arrives as a `Blob` with the content type
lemonfiber served it with. Ask for it by the name it was written under, or by the
payload the `support` action answered with:

```ts
const made = await client.act("support", { body: { write: true } });
if (made.ok && isKind(made.value, "bundle")) {
  const { path } = made.value.data; // absent when the run described a bundle and wrote none
  if (typeof path === "string") {
    const file = await client.bundle({ path }); // or client.bundle(name)
    if (file.ok) offerDownload(file.value); // a Blob, for URL.createObjectURL
    if (!file.ok) report(file.problem, file.said);
  }
}
```

`take(endpoint)` reads any other endpoint that answers with a file. A refusal on
either carries the whole body it arrived with as `said`, beside the `problem`.

A title's poster and backdrop are pictures, read as the member by the id the
shelf lists the title under. Each arrives as a `Picture`: the image as a `Blob`
and its `mediaType`.

```ts
const poster = await client.poster(id, { query: { member: "ada" } }); // or client.backdrop
if (poster.ok) draw(URL.createObjectURL(poster.value.bytes));
```

A picture is one of `PICTURE_TYPES` (JPEG, PNG, WebP, GIF and AVIF, never SVG)
and at most `PICTURE_MOST` bytes, 2 MiB. Anything else is a `malformed` problem.
The client reads no further than one byte past the limit, and none of a reply
that states a longer length.
A title outside the member's limits is `missing` with `PLAY-2` in `said`, and a
title with no picture of that kind is `missing` with `PLAY-9`.

A member searches for a title to ask for with the `askable` read, which takes
`member`, `term` and `after`, and asks for one with the `ask` action.
`askablePoster` reads a found title's poster by the id the search lists it
under, taking `member` and `kind`, and arrives and is refused as a shelf's
pictures are:

```ts
const found = await client.read("askable", { query: { member: "ada", term: "dune" } });
if (found.ok && isKind(found.value, "askable")) {
  const [title] = found.value.data.titles;
  if (title) {
    const poster = await client.askablePoster(title.id, {
      query: { member: "ada", kind: title.kind },
    });
    if (poster.ok) draw(URL.createObjectURL(poster.value.bytes));
    await client.act("ask", { body: { name: "ada", id: title.id, kind: title.kind } });
  }
}
```

A found title the member may not ask for is `missing` with `WISH-3`, and one
with no poster is `missing` with `WISH-13`.

## Integration keys

A program that runs beside the stack for months holds a key rather than the
per-run token. Keys are listed, minted and revoked through routes of their own.
The operator keeps every key, and a household member only their own; a key is
refused at all three, whatever its scope.

```ts
const listing = await client.keys(); // every key, without its secret
const made = await client.mint({
  name: "home",
  scope: "read",
  purpose: "home-assistant",
  password,
});
if (made.ok) showOnce(made.value.data.secret, made.value.data.pin);
await client.revoke("home"); // answered with the keys as they now stand
```

`revoke`, `revokeDeviceKey` and `pushEndpoints.remove` each take `{ dryRun: true }`
to rehearse: nothing is removed, and the answer is the listing as it would then
stand, its `rehearsed` true.

The password is sent in the mint's body and kept by nothing here, and the
secret is in that one reply and no other.

`mintClaim` mints a key as a claim instead. Its `key-claim` reply carries no
secret but the key link a program collects the key with, once, within ten
minutes, and when the claim lapses, in whole seconds since the Unix epoch:

```ts
const claimed = await client.mintClaim({
  name: "home",
  scope: "read",
  purpose: "home-assistant",
  password,
});
if (claimed.ok) showAsCode(claimed.value.data.link, claimed.value.data.lapses);
```

### Device keys

A phone holding a key pair in its hardware registers it once as a device key,
with the platform's attestation and the password, and from then on proves a
mint with a signature over a challenge the stack issued, in place of the
password:

```ts
await client.registerDeviceKey({ name: "pixel", publicKey, attestation, password });
const challenged = await client.deviceKeyChallenge("pixel");
if (challenged.ok) {
  const mint = { name: "den", scope: "read", purpose: "mcp" } as const;
  const challenge = challenged.value.data.challenge;
  const text = signedText(mint, challenge, false); // undefined where a part holds a line feed
  const signature = base64url(await phoneSigns(text)); // ECDSA P-256 over SHA-256, in DER
  await client.mint({ ...mint, device: "pixel", challenge, signature });
}
```

A challenge is good for one mint from the same token within a minute.
`deviceKeys` lists the device keys and `revokeDeviceKey` revokes one; the keys
it proved stay, each naming it as `proved_by` in the keys listing.

A browser's security key or platform authenticator registers through
`WebAuthn` with a challenge `browserKeys.challenge` asks for, and its
attestation in place of a public half; the stack reads the key from it. Where
the stack keeps no authenticator metadata, or a registration is refused for
want of it, `browserKeys.importMetadata` imports the file the FIDO Metadata
Service publishes, as it was downloaded. A browser proves a mint with an
assertion over the digest `assertionChallenge` gives, in place of a signature:

```ts
const asked = await client.browserKeys.challenge();
if (asked.ok) {
  const made = await browserRegisters(asked.value.data.challenge); // navigator.credentials.create
  await client.registerDeviceKey({
    name: "den-laptop",
    attestation: { platform: "webauthn", ...made }, // attestation_object, client_data
    password,
  });
}
const challenged = await client.deviceKeyChallenge("den-laptop");
if (challenged.ok) {
  const mint = { name: "den", scope: "read", purpose: "mcp" } as const;
  const challenge = challenged.value.data.challenge;
  const digest = await assertionChallenge(mint, challenge, false);
  const assertion = await browserAsserts(digest); // navigator.credentials.get
  await client.mint({ ...mint, device: "den-laptop", challenge, assertion });
}
```

## What a stack can do

`capabilities` reads every request the stack serves, by the path it is served
at, as `available`, `unconfigured` or `unpermitted` for this credential, with
`scope` saying whose credential asked and `stack` which stack answered. A
request the stack does not have is absent:

```ts
const can = await client.capabilities();
if (can.ok && can.value.data.capabilities["/api/actions/restart"] === "available")
  offerRestart();
```

## Signing out

`signOut` ends the session the client's token is. The answer's `ended` is true
where a session this run held was ended. It is false where the token is no
session this run holds: a run's key, or a session that has expired or was
already ended. Signing out twice is not an error:

```ts
const out = await client.signOut();
if (out.ok) forgetTheToken();
```

## Work already begun

An action that runs for minutes is answered with a job's name. `jobs.about`
asks where it stands, `jobs.release` lets the name go, ending the work at the
next moment it can be ended, and `jobs.forget` lets the name go and leaves the
work running. The answer's kind says which: `job` is still going, `ended` ended
before it finished (`released`, `let-go` or `quiet`), and the command's own
kind finished:

```ts
const now = await client.jobs.release(name);
if (now.ok && isKind(now.value, "ended")) say(now.value.data.ended);
```

A screen that stops watching work it did not mean to end forgets the name
rather than releasing it. After that the name is missing, as is a name another
credential started, and what the work ends with is kept for nobody.

## Phones that are woken

`pushEndpoints.list`, `pushEndpoints.register` and `pushEndpoints.remove` keep
the phones the stack wakes: every one for the operator, a member's own for a
member's session, and none for a key. An endpoint's address lets whoever holds
it wake the phone, so once registered it is never answered again: the
registration and every listed endpoint carry its `host` and a `fingerprint`, the
first sixteen hexadecimal digits of the SHA-256 of the whole address, instead:

```ts
const listed = await client.pushEndpoints.list();
if (listed.ok)
  for (const one of listed.value.data.endpoints)
    show(one.name, `${one.host} (${one.fingerprint})`);
await client.pushEndpoints.remove("a-phone");
```

A browser subscribes with the public half of the key every wake is signed with,
which `pushEndpoints.key` reads, and registers that subscription like a phone.
Woken, it reads what the wake was sent to say by the id it carried, with
`pushEndpoints.wake`.

## Walking setup

First-run setup is walked one request a step, each answered with where setup
then stands, as a `wizard` envelope. The answers so far live in the progress
file setup keeps on the machine, so a walk begun in a terminal is the one these
read, and reloading loses nothing.

```ts
let walked = await client.setup(); // where it stands; changes nothing
walked = await client.setupAnswer({ protocols: { torrent: true, usenet: false } });
walked = await client.setupNext(); // past a step that only informs
walked = await client.setupBack(); // back to the question before
walked = await client.setupApply(); // write the reviewed answers
walked = await client.setupRecover("roll-back"); // out of an apply that stopped part-way
```

An answer is a `SetupAnswerBody`: one field, named for the question it answers.
A credential in it is tested against its service as it is given, and the reply
says what the service said and never repeats the value. Only `setup()` is asked
again after a passing failure; every step is sent once.

## Live updates

`GET /api/events` is a stream of envelopes. `follow` reads it:

```ts
import { follow } from "@lemonfiber/sdk-ts";

const url = "http://127.0.0.1:9000/api/events"; // the stream's own address, not the base

for await (const arrival of follow({ url, token: printedByLemonfiber, fetching: fetch })) {
  if (arrival.at === "live") draw(arrival.kind, arrival.data);
  if (arrival.at === "stale") markOutOfDate(arrival.quietForMs);
  if (arrival.at === "unreadable") note(arrival.problem.message); // one event; reading goes on
  if (arrival.at === "lost") report(arrival.problem.message); // the stream has ended
}
```

| `at`         | Meaning                                                                                                                     |
| ------------ | --------------------------------------------------------------------------------------------------------------------------- |
| `live`       | A value that just arrived                                                                                                   |
| `stale`      | A value held from before the connection broke. It is not current until the stream carries it again                          |
| `unreadable` | One event could not be read, or was in an `api_version` this package does not speak. The stream goes on                     |
| `lost`       | The stream has ended: refused, unreachable, closed by the server, or silent for longer than allowed. The problem says which |

A `live` or `stale` arrival carries every field its envelope carries:
`api_version`, `kind` and `data`, and `job` and `host` where the envelope names
them. `job` is the job the event was said for: a walkthrough's `step` events
name the job its accepting reply gave, so each step can be tied to the walk that
asked for it. `host` is the machine the event is about, where it is not the one
lemonfiber runs on. An event naming no job or no machine carries no `job` or
`host` field.

The server sends a heartbeat every 15 seconds (`HEARTBEAT_MS`). Silence for 30
seconds (`SILENCE_ALLOWED_MS`) counts as a broken connection. A broken
connection is reopened up to five times in a row (`RECONNECTS_ALLOWED`) before
the stream is `lost`.

One event's data, and one line of it, may be 16,777,216 characters (16 Mi) at most.
A stream that sends more is `lost` with a `malformed` problem, and is not opened
again. How much a stream sends in all is not limited.

The stream's address is checked the way `Client.at` checks one. An address that
is not on this machine arrives as `lost`, and nothing is sent to it.

To ask what the stream holds while it runs, pass a `Ledger`:
`ledger.held(kind, now)` is the last value of one kind, live or stale, and
`ledger.all(now)` is every one of them. Pass an `AbortSignal` as `signal` to stop
following.

## Problems

`problem.message` is a sentence written for a person. `problem.kind` says what
sort of failure it was, so code can decide what to do without reading the
sentence:

| `kind`          | Meaning                                                                        |
| --------------- | ------------------------------------------------------------------------------ |
| `configuration` | The address or token you passed cannot be used. Nothing was sent               |
| `unreachable`   | Nothing lemonfiber wrote came back                                             |
| `refused`       | The token is not the one this run of lemonfiber expects                        |
| `declined`      | lemonfiber turned away who is asking, or where from, for another reason        |
| `missing`       | lemonfiber has nothing by the name the request gave                            |
| `misasked`      | lemonfiber could not answer the request as it was asked                        |
| `failed`        | lemonfiber understood the request and could not carry it out                   |
| `busy`          | Other work held the stack. The same request may be sent again                  |
| `too-many`      | Too many wrong attempts lately. `retryAfterSeconds` says how long, where known |
| `version`       | The answer is in an `api_version` this package does not speak                  |
| `malformed`     | What arrived was not a lemonfiber envelope, or was an event past the limit     |
| `unrecognised`  | The answer is of a kind this package does not know                             |
| `stream`        | The event stream broke, went quiet for too long, or was closed                 |

Only `refused` means "get a new token". `failed` means something behind
lemonfiber went wrong: a stopped container engine is `failed`, and the same
request succeeds once the engine is running again.

`missing`, `misasked`, `failed` and `declined` always carry lemonfiber's own
sentence. An answer whose body this package cannot read is `unreachable`, or
`refused` at HTTP 401 and 403, so a page from a proxy in front of lemonfiber is
never passed off as lemonfiber's answer.

What lemonfiber explained beside its sentence is carried too, each only where it
said so: `problem.meaning`, what it comes to; `problem.detail`, what it names;
and `problem.remedies`, everything that can be done about it, most likely first,
each an `action` with an optional `detail`, which is where to look or the command
to run. Show every remedy, since the first may not be the one that fits. All of
it is plain text, never markup. A `refused` problem carries none of them.

### Refusal codes

When an error envelope names a code the contract lists, the problem carries it as
`problem.code`, typed `RefusalCode`. Decide what a refusal means from the code,
not from the sentence. At 401 or 403 the code also decides the kind: the token's
code is `refused`, and every other listed code is `declined`. A refusal without a
listed code is read by its HTTP status alone.

`REFUSAL_CODES` holds what the contract says about each code, and
`isRefusalCode` tells a listed code from any other string. The codes are listed
in [every error by code](https://lemonfiber.app/docs/fixing/every-error-by-code).

### What an integration key may call

`KEY_CALLABLE` lists the actions an integration key may call, in the contract's
order. Each entry says whether calling it disturbs the running system
(`disturbs`), whether it takes `dry_run` so it can be rehearsed first
(`rehearsal`), and whether calling it again with the same arguments leaves the
stack as calling it once did (`idempotent`). `isKeyCallable` tells
whether an action name is on the list.

## Two version numbers

The package has a semver version. The wire has `api_version`, a whole number that
only goes up. `CONTRACT_API_VERSION` is the one this package speaks, and many
package versions can speak the same one. An answer in any other `api_version` is
refused as a `version` problem that names both numbers. See
[two version numbers](https://lemonfiber.app/docs/api/two-version-numbers).

`CONTRACT_DIGEST` names the exact contract the package was generated from. Two
contracts can share an `api_version` and differ, so an app that hands this digest
on lets whoever serves it compare the app's contract with their own.

## Where the types come from

Everything under `src/generated/` is generated from the contract vendored under
`contract/`, which lemonfiber builds from the Rust types that produce its
answers and read its requests. Each route's body is written as a type named
for the route (`/api/setup/answer` takes a `SetupAnswerBody`), and `BodyOf`
maps each route to its body. The copy is in the layout the revision it came from publishes: the
directory `contract/web-api/`, or the single file
`contract/web-api.contract.json`. Nothing there is edited by hand. To take a
newer contract:

```console
npm run contract:sync -- <tag-or-full-commit>   # vendor the contract at that revision of lemonfiber
npm run contract:generate                       # rewrite src/generated/ from it
```

The revision is required and must be a release tag or a full 40-character commit
hash. `npm run contract:check` regenerates and fails on any difference, so a hand
edit fails CI.

## Testing against a newer lemonfiber

lemonfiber may answer with a word this client was not generated with: a new
state, or a new variant. The client hands it on as it came, and your app has to
show it as one it has no word for. `@lemonfiber/sdk-ts/examples` gives you such
answers to test with:

```ts
import { EXAMPLES, withNewer } from "@lemonfiber/sdk-ts/examples";

for (const place of EXAMPLES["status"]?.closed ?? []) {
  const data = withNewer(EXAMPLES["status"]?.answer.data, place);
  // Draw your screen from `data`, and expect nothing blank or missing.
}
```

`EXAMPLES` holds the contract's own example answer of every kind, and `closed`
lists each place in it that holds a word of a closed set.
