import { describe, expect, it } from "vitest";

import type { Problem as Told } from "./generated/index.js";
import { refused } from "./problem.js";
import { refusalIn } from "./refusal.js";

/**
An `error` envelope whose problem holds `data`.
*/
const answered = (data: unknown): string =>
  JSON.stringify({ api_version: 1, kind: "error", data });

const summary = "The data location /Volumes/Media is not on the drive it was on";
const meaning = "Nothing was started. It was on /Volumes/Media, and is now on /.";
const remedies = [
  { action: "Connect the drive, then start again" },
  {
    action: "Name the location again, where you moved the data there on purpose",
    detail: "lemonfiber config set DATA_ROOT /Volumes/Media",
  },
];

describe("what a refusal explains", () => {
  it("carries what it means, what it names and every remedy, in the order given", () => {
    const body = answered({ summary, meaning, detail: "ENOENT", remedies });

    expect(refusalIn(500, body)).toEqual({
      kind: "failed",
      message: summary,
      meaning,
      detail: "ENOENT",
      remedies,
      told: { summary, meaning, detail: "ENOENT", remedies },
    });
  });

  it.each([
    [400, "misasked"],
    [403, "declined"],
    [404, "missing"],
    [409, "busy"],
    [429, "too-many"],
  ])("carries them on a %s, read as %s", (status, kind) => {
    const body = answered({ summary, code: "STACK-1", meaning, remedies });

    expect(refusalIn(status, body)).toMatchObject({
      kind,
      message: summary,
      meaning,
      remedies,
    });
  });

  it("carries none on the key's refusal, whose one remedy is a key", () => {
    const body = answered({ summary, meaning, detail: "ENOENT", remedies });

    expect(refusalIn(403, body)).toEqual(refused());
  });

  it("explains nothing with what is empty, absent or not what it should be", () => {
    for (const data of [
      { summary },
      { summary, meaning: " ", detail: null, remedies: [] },
      { summary, meaning: 7, detail: {}, remedies: "Connect the drive" },
      { summary, remedies: [null, "Connect the drive", {}, { action: " " }, { action: 7 }] },
    ]) {
      expect(refusalIn(500, answered(data))).toEqual({
        kind: "failed",
        message: summary,
        told: data,
      });
    }
  });

  it("keeps a remedy whose detail holds nothing without it", () => {
    const body = answered({
      summary,
      remedies: [
        { action: "Run setup", detail: null },
        { action: "Try again", detail: "" },
      ],
    });

    expect(refusalIn(500, body).remedies).toEqual([
      { action: "Run setup" },
      { action: "Try again" },
    ]);
  });
});

describe("everything a refusal holds", () => {
  const cause: Told = {
    code: "LIFE-1",
    severity: "error",
    state: "actionable",
    summary: "Docker is not running",
    meaning: "Nothing can start.",
    remedies: [],
  };
  const every: Required<Told> = {
    ...cause,
    code: "PLUG-1",
    summary,
    meaning,
    detail: "ENOENT",
    remedies,
    cause,
    retry_after: 8,
    steps: [{ recipe: "welcome", step: "send", came: "refused", landed: true }],
  };

  it("is handed on whole, whatever status it came at", () => {
    for (const status of [400, 404, 409, 429, 500]) {
      expect(refusalIn(status, answered(every)).told).toStrictEqual(every);
    }
    const locked = { ...every, code: "ADMIT-9" };
    expect(refusalIn(403, answered(locked)).told).toStrictEqual(locked);
  });

  it("is absent where the answer was prose", () => {
    expect(refusalIn(500, summary)).not.toHaveProperty("told");
  });

  it.each([
    ["8", undefined, 8],
    [undefined, 12, 12],
    ["8", 12, 12],
    ["20", 12, 20],
    [undefined, null, undefined],
    [undefined, "soon", undefined],
    [undefined, -1, undefined],
  ])("waits the longer of the header's %s and its own %s", (header, own, waits) => {
    const body = answered({ ...every, retry_after: own });
    expect(refusalIn(409, body, header).retryAfterSeconds).toBe(waits);
  });
});
