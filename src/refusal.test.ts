import { describe, expect, it } from "vitest";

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

  it("leaves out what is empty, absent or not what it should be", () => {
    for (const data of [
      { summary },
      { summary, meaning: " ", detail: null, remedies: [] },
      { summary, meaning: 7, detail: {}, remedies: "Connect the drive" },
      { summary, remedies: [null, "Connect the drive", {}, { action: " " }, { action: 7 }] },
    ]) {
      expect(refusalIn(500, answered(data))).toEqual({ kind: "failed", message: summary });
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
