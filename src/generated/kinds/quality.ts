// Generated from the lemonfiber contract. Do not edit.
// The `quality` envelope, and the shapes only `quality` carries.
// Regenerate with `npm run contract:generate`.

import type { Disposition, MusicChoice } from "../shared/disposition.js";
import type { Proof } from "../shared/proof.js";
import type { StackEdit } from "../shared/stack-edit.js";
import type { Unlisted } from "../unlisted.js";

/** One custom format a release matches, and what the profile gives it. */
export interface FormatContribution {
  /** The custom format, by name. */
  format: string;
  /** What the profile gives it; zero where it gives it nothing. */
  score: number;
}

/** One quality profile limit a diff changes. */
export interface LimitChange {
  /** What the curator holds now. */
  from: number;
  /** Which limit. */
  limit: ProfileLimit;
  /** The quality profile, by name. */
  profile: string;
  /** What the catalogue gives. */
  to: number;
}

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

/** Which of a quality profile's two limits a change is to. */
export type ProfileLimit = "minimum" | "cutoff" | Unlisted;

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
  /** A release's score explained, where one was asked about. */
  explained?: ScoreExplained | null;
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
  /** What a sync asked of lemonfiber did with it; absent where none was asked. */
  applied?: SyncApplied | null;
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

/** A release's score explained from the curator's own answers. */
export interface ScoreExplained {
  /** The curator that scored it; absent where none files that media type. */
  curator?: string | null;
  /** The profile's cutoff score; absent where no profile scores it. */
  cutoff?: number | null;
  /** Each custom format it matches. */
  formats: FormatContribution[];
  /** What it was asked of. */
  media_type: string;
  /** The profile's minimum score; absent where no profile scores it. */
  minimum?: number | null;
  /** The quality profile that scores it, by name; absent where none does. */
  profile?: string | null;
  /** The release, by its title. */
  release: string;
  /** How the total stands against them. */
  standing: ScoreStanding;
  /** What they come to. */
  total: number;
  /** Why it could not be explained, in the operator's words; absent where it was. */
  why?: string | null;
}

/** How a release's total stands against the profile it answers. */
export type ScoreStanding = "below-minimum" | "taken" | "at-cutoff" | "unprofiled" | "unknown" | Unlisted;

/** What a sync asked of lemonfiber did with one curator. */
export type SyncApplied = SyncAppliedWritten | SyncAppliedRehearsed | SyncAppliedUnchanged | SyncAppliedKept | SyncAppliedRefused;

/** A hand edit to the sync's configuration stands, so nothing was written over it. */
export interface SyncAppliedKept {
  outcome: "kept";
  /** The edited configuration, named as it may be shown. */
  path: string;
}

/** Nothing was written, or not all of it. */
export interface SyncAppliedRefused {
  outcome: "refused";
  /** Why, in the operator's words. */
  why: string;
}

/** A rehearsal computed the diff and wrote nothing. */
export interface SyncAppliedRehearsed {
  outcome: "rehearsed";
}

/** The curator already holds what the catalogue gives, so nothing was written. */
export interface SyncAppliedUnchanged {
  outcome: "unchanged";
}

/**
 * The diff was recorded in the journal and the preset written, each removal made;
 * the sync takes the preset up when it next runs against the curator.
 */
export interface SyncAppliedWritten {
  outcome: "written";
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
  /** Each quality profile's minimum or cutoff score to change. */
  limits_changed?: LimitChange[];
  /** Each quality profile to create, by name. */
  profiles_created: string[];
  /** Each score to change. */
  scores_changed: ScoreChange[];
}

/** Where a quality sync stands with one curator. */
export type SyncState = "unconfigured" | "in-sync" | "drift" | "previewed" | "waiting" | "failed" | "unreached" | "conflict" | "source-unavailable" | Unlisted;
