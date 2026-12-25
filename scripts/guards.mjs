#!/usr/bin/env node
/**
Structural guards. Collects every violation, then exits non-zero.
*/
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { LINE_CAP, linesIn } from "./line-cap.mjs";

const ROOT = new URL("..", import.meta.url).pathname;
const SRC = join(ROOT, "src");

/**
Every file under `dir`, recursively.
*/
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries
    .filter((entry) => !entry.isDirectory())
    .map((entry) => join(entry.parentPath, entry.name));
}

/**
Each file beside its text, read together.
*/
const readAll = (paths) =>
  Promise.all(paths.map(async (path) => [path, await readFile(path, "utf8")]));

const failures = [];
const at = (line) => (line === null ? "" : `:${String(line)}`);
const fail = (file, line, message) =>
  failures.push(`${relative(ROOT, file)}${at(line)}  ${message}`);

/**
Markers that open an argument rather than state a fact.
*/
const REASONING =
  /^\s*(?:\/\/|\*|#)\s*(?:because|we |i |the reason|this is why|originally|it turns out|note that|arguably)/i;

/**
A requirement identifier, which belongs in a commit trailer and a pull request
rather than beside the code it once explained.
*/
const IDENTIFIER = /\b[A-Z][A-Z0-9]*-R\d+\b/;
const COMMENT = /^\s*(?:\/\/|\*|\/\*)/;

const everything = await walk(SRC);

/**
Whether a file is written by `contract:generate`. Its comments carry the
contract's own descriptions, so it is held to the cap and to nothing else here:
the rest is proved by regeneration producing no diff.
*/
const isGenerated = (file) => file.includes("/generated/");

const files = everything.filter((f) => !isGenerated(f));

/**
Refuse a list nothing is in, before anything is claimed about what is in it.

Every check below is a claim about an absence — no hardcoded address, no
reasoning in a comment, no file over the cap — and a claim about an absence is
satisfied by having looked at nothing. A directory that moved, or a filter that
stopped matching, leaves an empty list and every one of them passes. The count
printed at the end would show it, and nobody reads a count on a green run.
*/
const readSomething = (what, found) => {
  if (found.length === 0)
    fail(join(ROOT, what), null, "holds nothing, so every check over it passed on nothing");
};

readSomething("src", files);

const sources = await readAll(files);

for (const [file, text] of sources) {
  const lines = text.split("\n");

  lines.forEach((line, index) => {
    const at = index + 1;

    // A client library reaches whatever address its caller gives it, and no
    // address of its own.
    if (
      /https?:\/\//.test(line) &&
      !/^\s*(?:\/\/|\*)/.test(line) &&
      !file.endsWith(".test.ts")
    ) {
      fail(
        file,
        at,
        "a hardcoded address. A client library reaches whatever address its caller " +
          "gives it and none of its own, so an address written here is one a consumer " +
          "cannot change. Take it from `options.url`, which `Client.at` already reads",
      );
    }

    if (/eslint-disable/.test(line))
      fail(
        file,
        at,
        "an eslint-disable. There are two answers to a lint finding — change the " +
          "code, or change the rule in `eslint.config.js` with a reason, reviewed. A " +
          "local suppression is neither: it hides the finding in the place least " +
          "likely to be read again",
      );
    if (/@ts-(?:ignore|expect-error|nocheck)/.test(line))
      fail(
        file,
        at,
        "a TypeScript escape hatch. The compiler is the whole of what this package " +
          "promises a consumer about shapes, and a line it is told to skip is a shape " +
          "nothing checked. Fix the type, or widen it where the value is genuinely " +
          "unknown and narrow it at the edge",
      );

    // Comments state facts. Reasoning belongs in an ADR.
    if (REASONING.test(line))
      fail(file, at, "reasoning in a comment — state the fact, argue in the ADR");

    if (COMMENT.test(line) && IDENTIFIER.test(line))
      fail(file, at, "a requirement identifier in a comment — cite it in the commit");
  });
}

const generated = everything.filter((f) => isGenerated(f) && f.endsWith(".ts"));

readSomething("src/generated", generated);

for (const [file, text] of [...sources, ...(await readAll(generated))]) {
  if (!file.endsWith(".test.ts") && linesIn(text) > LINE_CAP) {
    fail(
      file,
      null,
      `${linesIn(text)} lines, over the cap of ${LINE_CAP}. A file past it is one ` +
        "nobody reads before editing. Split it along a seam it already has rather " +
        "than raising the cap",
    );
  }
}

// The scripts are not part of what ships, so the rules about addresses and
// shape do not reach them. The identifier rule does, and so does the one below.
const scripts = (await walk(join(ROOT, "scripts"))).filter((f) => f.endsWith(".mjs"));

readSomething("scripts", scripts);

/**
Ways a script could reach the network.
*/
const REACHES = /\bfetch\s*\(|\bnode:https?\b|\bhttps?:\/\//;

/**
The scripts that may, and why.

Vendoring is the act of fetching: it takes the artefact from an exact revision
and writes it down beside the copy, which is the whole point of there being a
copy. Generating is the other half and reads what vendoring left — so a
generator that fetched would produce types from whatever the server happens to
serve today, which is not what this package was built against and not what its
consumers were told they had.

The commit a consumer pins is a fact of that consumer's default branch, read to
choose what the backward-compatibility check compares against. Nothing generated
comes from it.
*/
const MAY_REACH = ["contract-sync.mjs", "surface/pin.mjs"];

let sawGenerator = false;

const scriptSources = await readAll(scripts);

for (const [file, text] of scriptSources) {
  // A test names a URL as data — a `$schema` in a fixture is not a reach — and
  // the rule is about what generation does, not about what a test says.
  const vendoring = MAY_REACH.some((name) => file.endsWith(name)) || file.endsWith(".test.mjs");
  if (file.endsWith("contract-generate.mjs")) sawGenerator = true;
  text.split("\n").forEach((line, index) => {
    if (COMMENT.test(line) && IDENTIFIER.test(line))
      fail(file, index + 1, "a requirement identifier in a comment — cite it in the commit");
    if (!vendoring && !COMMENT.test(line) && REACHES.test(line))
      fail(file, index + 1, `reaches the network; only ${MAY_REACH.join(" and ")} may`);
  });
}

// What this is reading, asserted before what it found. A generator that has been
// renamed leaves the rule above matching nothing, and the failure is silence: the
// guard goes on passing about a file it can no longer see.
if (!sawGenerator) fail(join(ROOT, "scripts"), null, "no generator here to hold offline");
for (const name of MAY_REACH) {
  if (!scripts.some((f) => f.endsWith(name)))
    fail(join(ROOT, "scripts"), null, `${name} is excepted and does not exist`);
}

/**
The checks that must be part of what CI runs, and what each one holds.

A check the pipeline stopped calling is a rule nobody is held to, and the failure
is silence: every run goes green and the artefact it guarded drifts. Naming them
here means removing one from `ci` is red rather than quiet.
*/
const WIRED = [
  ["contract:check", "regenerating the contract types produces no diff"],
  ["guard", "these checks run at all"],
  ["coverage", "every line is exercised"],
  ["types", "the compiler sees what the types claim"],
];

const manifest = JSON.parse(await readFile(join(ROOT, "package.json"), "utf8"));
const pipeline = manifest.scripts?.ci ?? "";

if (pipeline === "") fail(join(ROOT, "package.json"), null, "declares no `ci` script to read");

for (const [script, holds] of WIRED) {
  if (!pipeline.includes(script))
    fail(
      join(ROOT, "package.json"),
      null,
      `\`ci\` no longer runs \`${script}\`, which is what holds that ${holds}`,
    );
}

/**
The one door into a client, and the refusal it cannot be taken around.

`Client.at` reads the address before anything else and refuses one that is not on
this machine. That holds only while it is the *only* way to a client: a public
constructor, or a second factory that skipped the read, would be a client talking
wherever it was pointed. The private constructor is what makes the refusal
structural rather than remembered, so it is checked rather than assumed.
*/
const client = await readFile(join(SRC, "client.ts"), "utf8");

if (!/^[ \t]*private constructor\(/m.test(client))
  fail(
    join(SRC, "client.ts"),
    null,
    "the constructor is not private, so a client can be built without reading the address",
  );

const built = [...client.matchAll(/new Client\(/g)].length;
if (built !== 1)
  fail(
    join(SRC, "client.ts"),
    null,
    `a client is constructed in ${built} places, so the address is read on some of them and not others`,
  );

if (!/static at\(/.test(client) || !/address\(options\.url\)/.test(client))
  fail(join(SRC, "client.ts"), null, "the one door no longer reads the address it was given");

/**
A word an answer carries, checked against a list the contract was generated with.

A generated narrower — `isRefusalCode`, `isKnownKind` and their like — says
whether a word is one this package was generated with. An answer of the version
it speaks may carry a newer one, so where a written reader asks, what it does
with a word the list lacks is part of the answer: a word of a closed set is
carried as it arrived, and only the envelope's kind is refused. Each written
call is listed here with what its other branch does, so a reader that asks is
one somebody read.
*/
const NARROWED = new Map([
  ["envelope.ts isKnownKind", "the envelope's kind, refused as unrecognised"],
  ["refusal.ts isRefusalCode", "a refusal's code, carried as unlistedCode"],
]);

const narrowers = new Set(
  (await readAll(generated))
    .flatMap(([, text]) => [...text.matchAll(/^export const (is[A-Z]\w*)\b/gm)])
    .map((found) => found[1]),
);

if (narrowers.size === 0)
  fail(
    join(SRC, "generated"),
    null,
    "exports no narrower, so the check over their calls read nothing",
  );

const narrowedAt = new Set();

for (const [file, text] of sources) {
  if (file.endsWith(".test.ts")) continue;
  for (const name of narrowers) {
    if (!new RegExp(String.raw`\b${name}\s*\(`).test(text)) continue;
    const call = `${relative(SRC, file)} ${name}`;
    narrowedAt.add(call);
    if (!NARROWED.has(call))
      fail(
        file,
        null,
        `calls \`${name}\`, which no list here holds. A word of a closed set the ` +
          "contract this package was generated from does not name is carried as it " +
          "arrived, never refused, dropped or blanked; say what the other branch does " +
          "in `NARROWED`",
      );
  }
}

for (const call of NARROWED.keys()) {
  if (!narrowedAt.has(call))
    fail(join(ROOT, "scripts", "guards.mjs"), null, `\`${call}\` is listed and is not called`);
}

/**
A closed set of words, as the generated types write it.

An answer of the version this package speaks may carry a word of a closed set
newer than the contract it was generated from, and hands it on as it arrived,
so every union of words the contract defines admits `Unlisted` beside the words
it lists. The unions the generator writes from its own tables are listed here
with what keeps each closed; any other union of words written without
`Unlisted` is one a reader would switch over as if it were complete.
*/
const CLOSED = new Map([
  ["envelope.ts Kind", "the envelope's kind, refused as unrecognised"],
  ["refusals.ts RefusalCode", "a refusal's code, carried as unlistedCode"],
  ["actions.ts ActionName", "an action this package posts, not a word an answer carries"],
  [
    "key-callable.ts KeyCallableAction",
    "an action this package posts, not a word an answer carries",
  ],
  ["body-routes.ts BodyRoute", "a route this package posts to, not a word an answer carries"],
  ["routes.ts method", "a method this package sends with, not a word an answer carries"],
]);

const LITERAL = String.raw`"(?:[^"\\]|\\.)*"`;
const WORDS = new RegExp(
  String.raw`${LITERAL}(?:\s*\|\s*${LITERAL})+(\s*\|\s*Unlisted\b)?`,
  "g",
);
const DECLARED = /(?:\btype (\w+)\s*=|\b(\w+)\??:)\s*$/;

let widened = 0;
const closedAt = new Set();

for (const [file, text] of await readAll(generated)) {
  for (const found of text.matchAll(WORDS)) {
    if (found[1] !== undefined) {
      widened += 1;
      continue;
    }
    const named = DECLARED.exec(text.slice(0, found.index));
    const union = `${relative(join(SRC, "generated"), file)} ${named?.[1] ?? named?.[2] ?? "(unnamed)"}`;
    closedAt.add(union);
    if (!CLOSED.has(union))
      fail(
        file,
        text.slice(0, found.index).split("\n").length,
        `\`${union}\` is a union of words without \`Unlisted\`. A word of a closed set ` +
          "the contract this package was generated from does not name is handed on as " +
          "it arrived, so its type admits it; or say what keeps it closed in `CLOSED`",
      );
  }
}

if (widened === 0)
  fail(
    join(SRC, "generated"),
    null,
    "holds no union of words admitting `Unlisted`, so the check over them read nothing",
  );

for (const union of CLOSED.keys()) {
  if (!closedAt.has(union))
    fail(
      join(ROOT, "scripts", "guards.mjs"),
      null,
      `\`${union}\` is listed and is no closed union of words`,
    );
}

if (failures.length > 0) {
  console.error(`guards: ${failures.length} violation(s)\n`);
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
console.log(`guards: clean (${files.length + generated.length + scripts.length} files)`);
