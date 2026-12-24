// Generated from the lemonfiber contract. Do not edit.
// The `playback-stats` envelope, and the shapes only `playback-stats` carries.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "../shared/instant.js";
import type { Proof } from "../shared/proof.js";
import type { Unlisted } from "../unlisted.js";

/** How far the backfill has come. */
export interface PlaybackBackfill {
  /** Whether the recorder is asked to look again at its next wake. */
  asked: boolean;
  /** Whether it has reached the newest play the server reports. */
  done: boolean;
  /**
   * Where the history kept begins: the oldest play held, or the instant the recorder
   * began listening where nothing older was backfilled.
   */
  horizon?: Instant | null;
  /** The start of the newest play the backfill has taken; absent before its first page. */
  reached?: Instant | null;
  /** Whether the server keeps playback reporting to backfill from. */
  reporting: PlaybackReporting;
}

/** One day's totals, naming no member and no title. */
export interface PlaybackDay {
  /** The day, in UTC, as `YYYY-MM-DD`. */
  day: string;
  /** How many plays started on it. */
  plays: number;
  /** How many seconds were watched on it. */
  seconds: number;
}

/** Whether the media server keeps playback reporting. */
export type PlaybackReporting = "kept" | "not-kept" | "unasked" | Unlisted;

/** Where playback statistics stand. */
export type PlaybackState = "unconfigured" | "verifying" | "ingesting" | "backfilled" | "forward-only" | "degraded" | Unlisted;

/** The envelope carrying `playback-stats`. */
export interface PlaybackStatsEnvelope {
  api_version: number;
  data: PlaybackStatsReport;
  host?: string | null;
  job?: string | null;
  kind: "playback-stats";
}

/** Whether the record of viewing works, and what a playback-stats command did with it. */
export interface PlaybackStatsReport {
  /** How far the backfill from the server's playback reporting has come. */
  backfill: PlaybackBackfill;
  /** Each day kept, oldest first, with its totals, naming no member and no title. */
  days: PlaybackDay[];
  /** Whether this machine runs the recorder. */
  hosted: boolean;
  /** How many days are kept. */
  keep_days: number;
  /** When a session was last heard; absent where none has been. */
  last_heard?: Instant | null;
  /** Whether the record is proved against the media server. */
  proof: Proof;
  /** Whether this was a rehearsal: a backfill asked for asks nothing. */
  rehearsed: boolean;
  /** Whether the figures are the last known while the media server does not answer. */
  stale: boolean;
  /** Where it stands. */
  state: PlaybackState;
}
