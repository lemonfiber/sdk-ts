// Generated from the lemonfiber contract. Do not edit.
// The `quality` envelope, and the shapes only `quality` carries.
// Regenerate with `npm run contract:generate`.

import type { Disposition, MusicChoice } from "../shared/disposition.js";
import type { StackEdit } from "../shared/stack-edit.js";

/**
 * One preset in force, and what it means for the media it applies to — the
 * operator's question answered in their own terms, with no scoring vocabulary.
 */
export interface PresetChoice {
  /** What it means, in the operator's terms rather than the tool's. */
  means: string;
  /**
   * Whether this host would have to transcode it in software — the caution
   * stated before a choice a household cannot smoothly play.
   */
  needs_transcoding_here: boolean;
  /** The preset's plain-language name. */
  preset: string;
  /** The resolution and encode it targets. */
  resolution: string;
  /** What this applies to: `everything`, or a specific media type. */
  scope: string;
  /** Roughly how much disk an hour of it takes. */
  size_per_hour: string;
  /** What playback costs, in plain terms. */
  transcoding: string;
}

/** Whether an automation works, in the one shape every automation's read carries it. */
export interface Proof {
  /** What it ran against, named. */
  against: string;
  /** When it last ran, in whole Unix seconds; absent where it never has. */
  checked?: number | null;
  /** What the proof came to. */
  state: ProofState;
  /** Why it is not working, in the operator's words; absent where it is. */
  why?: string | null;
}

/** What a proof came to. */
export type ProofState = "working" | "unproven" | "unknown";

/** The envelope carrying `quality`. */
export interface QualityEnvelope {
  api_version: number;
  data: QualityReport;
  host?: string | null;
  job?: string | null;
  kind: "quality";
}

/** What a quality choice may be made from, each in the plain terms the command takes it in. */
export interface QualityOffered {
  /** Every format music may take, least to most demanding. */
  formats: string[];
  /** Every kind of media a choice may be made for apart from everything at once. */
  media_types: string[];
  /** Every resolution preset, least to most demanding. */
  presets: string[];
}

/**
 * The operator's quality choice, what each preset means, and what the command
 * did with it.
 */
export interface QualityReport {
  /** What a choice changes, in the stack's words; present where this answers one. */
  changes?: string | null;
  /** The global choice first, then each media type set apart from it. */
  choices: PresetChoice[];
  /**
   * Whether the quality sync config has been hand-edited since lemonfiber wrote it —
   * the `customised` state, in which the preset is no longer authoritative until
   * it is deliberately re-asserted. For a reapply, whether an edit was overwritten.
   */
  customised: boolean;
  /** What became of the choice. */
  disposition: Disposition;
  /**
   * The audio-format choice for music, where one is set — media that has no
   * resolution, so it is reported apart from the resolution presets rather than
   * forced into their shape.
   */
  music?: MusicChoice | null;
  /** What a choice may be made from. */
  offered: QualityOffered;
  /**
   * The hand-edited config a reapply replaced — or, rehearsed, would replace — with
   * the diff of what goes against what lands in its place.
   *
   * Absent everywhere else, and absent for a reapply over a config already in
   * lemonfiber's own hand. Consent given against a yes-or-no is consent to
   * something the operator was never shown: they know a file they edited is about
   * to go, and not which of their lines is in it. The lines are masked the way
   * every stack-file diff is, so a key that drifted is named without its value.
   */
  overwritten?: StackEdit | null;
  /**
   * Whether this was a rehearsal: what would have happened, with none of it done.
   *
   * Said in a field of its own so that a rehearsal is never told from the real run by
   * its wording alone.
   */
  rehearsed: boolean;
  /** For each curator a quality sync holds to the preset, where the sync stands with it. */
  sync?: QualitySync[];
}

/** A quality sync's account of one curator. */
export interface QualitySync {
  /** The curator, by name. */
  curator: string;
  /** What reconciling it to the preset would do. */
  diff: SyncDiff;
  /**
   * Each way the curator differs from what the catalogue gives the preset, in the
   * operator's words.
   */
  differences: string[];
  /** What it files. */
  media_type: string;
  /** Whether the sync is proved. */
  proof: Proof;
  /** Where the sync stands with it. */
  state: SyncState;
}

/** One score a diff changes. */
export interface ScoreChange {
  /** The custom format, by name. */
  format: string;
  /** What the curator gives it now; absent where it gives it nothing. */
  from?: number | null;
  /** The quality profile, by name. */
  profile: string;
  /** What the catalogue gives it. */
  to: number;
}

/** What reconciling one curator to the preset creates, changes and removes. */
export interface SyncDiff {
  /** Each custom format to create, by name. */
  formats_created: string[];
  /**
   * Each custom format the preset does not name that pruning removes, by name; empty
   * while pruning is off.
   */
  formats_removed: string[];
  /** Each quality profile to create, by name. */
  profiles_created: string[];
  /** Each score to change. */
  scores_changed: ScoreChange[];
}

/** Where a quality sync stands with one curator. */
export type SyncState = "unconfigured" | "in-sync" | "drift" | "previewed" | "waiting" | "failed" | "conflict" | "source-unavailable";
