/**
What an answer that was not a success says went wrong.

Spec: 20-architecture/contracts/web-api.md
*/
import { isKind, parse } from "./envelope.js";
import {
  isRefusalCode,
  REFUSAL_CODES,
  type Problem as Told,
  type RefusalCode,
  type Remedy,
} from "./generated/index.js";
import {
  busy,
  declined,
  failed,
  misasked,
  missing,
  refused,
  tooMany,
  unreachable,
  type Problem,
} from "./problem.js";

/**
Whether a status is lemonfiber turning away who is asking.

Both are read: 403 is what it answers most of them with, 401 is what it answers
a wrong password with, and 401 is what a proxy in front of it may answer with
instead.
*/
const wasTurnedAway = (status: number): boolean => status === 403 || status === 401;

/**
The registry name of the refusal that is the key: the request carried nothing
this run admits.

Its code is read from the contract's list by this name, so no code is written
here.
*/
const THE_KEY = "NOT_ADMITTED";

/**
Whether a refusal's code is the key's.
*/
function isTheKey(code: RefusalCode): boolean {
  const listed: { readonly name: string } = REFUSAL_CODES[code];
  return listed.name === THE_KEY;
}

/**
What a refusal explains beyond its sentence and its code.
*/
type Explained = Pick<Problem, "meaning" | "detail" | "remedies" | "told">;

/**
What an answer's body said: the one sentence it holds, the code it named, as it
arrived, and what it explained beside them.
*/
interface Said {
  sentence?: string;
  code?: string;
  explained?: Explained;
}

/**
Whether a code arrived and is one the contract lists. Any other reads as none.
*/
const isListed = (code: string | undefined): code is RefusalCode =>
  code !== undefined && isRefusalCode(code);

/**
A problem carrying the code it was refused with: as `code` where the contract
lists it, and as `unlistedCode`, as it arrived, where it does not.
*/
const carrying = (problem: Problem, code: string | undefined): Problem => {
  if (code === undefined) return problem;
  return isListed(code) ? { ...problem, code } : { ...problem, unlistedCode: code };
};

/**
What opens something other than a sentence: a JSON body, or markup from
whatever stands between the caller and lemonfiber.
*/
const OPENS_A_STRUCTURE = /^[<[{]/;

/**
What a status says the request itself got wrong.

lemonfiber settles where a problem lies at the point the problem is raised — in
what the request named, in how it asked, or in the answering — and answers with
the status that carries that reading, so this is read back rather than guessed
at from the sentence. Two of the three are the request's: what it named (404)
and how it asked (400, and 405 for a method the endpoint does not answer). Work
stopped because other work held the stack is 409, which is neither, and is
`busy`. A status faulting neither what was named nor how it was asked leaves
the answering, which is `failed`.

Falling through to `failed` rather than listing 500 is deliberate. A status
nothing here recognises is then read as a failure of the answering rather than
as the key, which is the safe direction of the two: a caller told its key is
wrong rotates a credential that was working, while a caller told the answering
failed is given the sentence, which names what actually broke.
*/
const MEANT_BY: ReadonlyMap<number, (said: string) => Problem> = new Map([
  [400, misasked],
  [404, missing],
  [405, misasked],
  [409, busy],
  [429, tooMany],
]);

/**
A `Retry-After` that is a count of seconds. A date is not read: one read wrong
is a wait that ends before the door opens.
*/
const SECONDS = /^\d+$/;

/**
The problem an answer that was not a success is, given the body it arrived
with.

Offered rather than kept private. A caller that reads a status itself — because
what it asked for is not one document, and so is not something `read` can parse
— would otherwise write this reading a second time, and a second copy of which
status means which kind is a second place to remember when a status is added.

A refusal lemonfiber wrote a sentence for is that sentence, under the kind its
status warrants. A failure whose body holds no sentence this package can read is
reported as not answering: a body it cannot read tells it no more than silence
would, whatever status other than 401 or 403 carried it.

What that rules out is a document, not a stranger. A page and a body of JSON
that is not this envelope are both refused, and a plain sentence is taken as
lemonfiber's own — which it usually is, since every refusal the write surface
makes is prose and so are the reads it could not read. Nothing in a line of
words says who wrote it, so a plain-text page from whatever else is listening on
a loopback port is read as lemonfiber's account of what there is. Refusing prose
would close that door by discarding the surface's own refusals, which is the
larger loss of the two.

A refusal's code, where the contract lists it, is carried on the problem it is
read as. A code the contract does not list is carried as `unlistedCode`, as it
arrived, and the refusal is read by its status alone.

What the refusal means, what it names and every remedy it gives are carried as
they arrived, but on `refused`, whose one remedy is a key and is never read off
the answer.

A request turned away at 401 or 403 is read from its code. The key's code is
`refused`, carrying it. Any other listed code is `declined`, carrying the code
and lemonfiber's sentence, since what it objects to is who is asking or where
from and a new key would not help. No code, a code the contract does not list,
or a listed code with no sentence beside it is read from the status alone,
which for these two is the key — `refused`, carrying no sentence, and carrying
a code the contract does not list as `unlistedCode`.

Too many wrong attempts, at 429, is `too-many`. How many seconds to wait is
carried where `retryAfter`, the answer's `Retry-After`, or lemonfiber's own
`retry_after` gives a count of them, the longer where they differ.

Everything the envelope holds is carried whole as `told`, but on `refused`.
*/
export function refusalIn(status: number, body: string, retryAfter?: string | null): Problem {
  const said = saidIn(body);
  if (wasTurnedAway(status)) return turnedAway(said);

  if (said.sentence === undefined) return unreachable();

  const meant = MEANT_BY.get(status) ?? failed;
  const waits = waitIn(retryAfter, said.explained?.told);
  return {
    ...explaining(meant(said.sentence), said),
    ...(waits !== undefined && { retryAfterSeconds: waits }),
  };
}

/**
How long to wait before asking again: what the header says and what lemonfiber
said, the longer where both do, or nothing where neither does.
*/
function waitIn(
  retryAfter: string | null | undefined,
  told: Told | undefined,
): number | undefined {
  const said: unknown = told?.retry_after;
  const waits = [secondsIn(retryAfter), isACount(said) ? said : undefined].filter(
    (one) => one !== undefined,
  );
  return waits.length === 0 ? undefined : Math.max(...waits);
}

/**
Whether what arrived is a count of whole seconds.
*/
const isACount = (said: unknown): said is number =>
  Number.isSafeInteger(said) && Number(said) >= 0;

/**
A problem carrying the code it was refused with and what the refusal explained.
*/
const explaining = (problem: Problem, { code, explained }: Said): Problem => ({
  ...carrying(problem, code),
  ...explained,
});

/**
The seconds a `Retry-After` names, or nothing where it names none.
*/
function secondsIn(retryAfter: string | null | undefined): number | undefined {
  const written = retryAfter?.trim();
  return written !== undefined && SECONDS.test(written) ? Number(written) : undefined;
}

/**
The problem a request turned away at 401 or 403 is, given what its body said.
*/
function turnedAway({ sentence, code, explained }: Said): Problem {
  if (!isListed(code)) return carrying(refused(), code);
  if (isTheKey(code)) return { ...refused(), code };
  if (sentence === undefined) return refused();
  return { ...declined(sentence, code), ...explained };
}

/**
What lemonfiber refused with, or nothing where the body holds nothing it said.

Two shapes arrive. An action lemonfiber does not offer, or an argument it does
not know, is answered in prose, which carries no code. A command that ran and
failed, and a request it turned away, are answered with an `error` envelope,
whose summary is that same one sentence and whose code names why. A body of any
other shape did not come from lemonfiber and is not handed on as its words.
*/
function saidIn(body: string): Said {
  const words = body.trim();
  if (words === "") return {};
  if (OPENS_A_STRUCTURE.test(words)) return errorIn(words);
  return { sentence: words };
}

/**
The one plain sentence an `error` envelope carries, the code it names and what it
explains.

The kind names the payload; it does not prove its shape. Each field is read as
something arriving off a wire, so an envelope labelled `error` that carries no
sentence yields none, and one whose code is not a string yields no code.
*/
function errorIn(body: string): Said {
  const envelope = parse(body);
  if (!envelope.ok || !isKind(envelope.value, "error")) return {};

  const data: unknown = envelope.value.data;
  if (typeof data !== "object" || data === null) return {};

  const { summary, code, meaning, detail, remedies } = data as Record<string, unknown>;
  const sentence = wordsIn(summary);
  const means = wordsIn(meaning);
  const names = wordsIn(detail);
  const given = remediesIn(remedies);
  return {
    ...(sentence !== undefined && { sentence }),
    ...(typeof code === "string" && { code }),
    explained: {
      ...(means !== undefined && { meaning: means }),
      ...(names !== undefined && { detail: names }),
      ...(given.length > 0 && { remedies: given }),
      told: envelope.value.data,
    },
  };
}

/**
The words a field holds, or nothing where it holds none.
*/
function wordsIn(field: unknown): string | undefined {
  return typeof field === "string" && field.trim() !== "" ? field.trim() : undefined;
}

/**
Every remedy a refusal gives, in the order it gives them. One that names nothing
to do is left out.
*/
function remediesIn(field: unknown): readonly Remedy[] {
  const arrived: readonly unknown[] = Array.isArray(field) ? field : [];
  const given: Remedy[] = [];
  for (const one of arrived) {
    const { action, detail } = (one ?? {}) as Record<string, unknown>;
    const todo = wordsIn(action);
    const where = wordsIn(detail);
    if (todo !== undefined)
      given.push({ action: todo, ...(where !== undefined && { detail: where }) });
  }
  return given;
}
