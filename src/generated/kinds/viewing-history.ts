// Generated from the lemonfiber contract. Do not edit.
// The `viewing-history` envelope, and the shapes only `viewing-history` carries.
// Regenerate with `npm run contract:generate`.

import type { EpisodeNumbers } from "../shared/episode-numbers.js";
import type { Instant } from "../shared/instant.js";
import type { Medium } from "../shared/medium.js";
import type { Unlisted } from "../unlisted.js";

/** How far through a play got. */
export type Completion = CompletionFinished | CompletionPartly | CompletionUnknown;

/** Watched to the end, or near enough. */
export interface CompletionFinished {
  state: "finished";
}

/** Part of the way. */
export interface CompletionPartly {
  /** How far, in whole percent. */
  percent: number;
  state: "partly";
}

/** The device reported no position, so how far is not known. */
export interface CompletionUnknown {
  state: "unknown";
}

/** Whether a member's viewing history is answered. */
export type HistoryState = "kept" | "off" | "hidden" | Unlisted;

/** The envelope carrying `viewing-history`. */
export interface ViewingHistoryEnvelope {
  api_version: number;
  data: ViewingHistoryReport;
  host?: string | null;
  job?: string | null;
  kind: "viewing-history";
}

/** A member's own viewing history, as that member reads it. */
export interface ViewingHistoryReport {
  /** Where the record's history begins; absent where nothing has been recorded. */
  begins?: Instant | null;
  /** What they watched, newest first; none while it is off or hidden. */
  plays: WatchedPlay[];
  /** Whether this was a rehearsal: hiding or showing it changed nothing. */
  rehearsed: boolean;
  /** Whether it is kept and answered. */
  state: HistoryState;
}

/** One thing a member watched. */
export interface WatchedPlay {
  /** How far through they got. */
  completion: Completion;
  /** Where an episode falls in its series, where the server says. */
  episode?: EpisodeNumbers | null;
  /** Which kind of thing it is. */
  medium: Medium;
  /** The series an episode belongs to, where it is one. */
  series?: string | null;
  /** What it is called: an episode's own name where it is one. */
  title: string;
  /** When they started it. */
  watched: Instant;
}
