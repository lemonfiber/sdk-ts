// Generated from the lemonfiber contract. Do not edit.
// The `cleanup` envelope, and the shapes only `cleanup` carries.
// Regenerate with `npm run contract:generate`.

import type { CuratorId } from "../shared/curator-id.js";
import type { EpisodeNumbers } from "../shared/episode-numbers.js";
import type { Instant } from "../shared/instant.js";
import type { MediaKind } from "../shared/media-kind.js";
import type { Proof } from "../shared/proof.js";
import type { Unlisted } from "../unlisted.js";

/** What asking a curator to remove one file came to. */
export type Cleaned = "removed" | "kept" | "already-gone" | Unlisted;

/** One file an apply asked a curator to remove. */
export interface CleanedFile {
  /** What asking came to. */
  came_to: Cleaned;
  /** The curator filing it, by its service id. */
  curator: string;
  /** Where it was, as the curator held it. */
  path: string;
  /** The title it is of, as the curator holds it. */
  title: string;
  /** Why it was kept; absent where it was not. */
  why?: string | null;
}

/** What the last apply came to. */
export interface CleanupApplied {
  /** When it was applied. */
  at: Instant;
  /** Each file it asked a curator to remove, and what that came to. */
  files: CleanedFile[];
  /** The plan applied, by its id. */
  plan: string;
}

/** One file a rule chose, with what it holds. */
export interface CleanupCandidate {
  /** The episodes it holds by their season and number; none for a film. */
  episodes: EpisodeNumbers[];
  /** What the household's playback says of it, naming nobody. */
  evidence: CleanupEvidence;
  /** The file. */
  file: CleanupFile;
  /** The rule that chose it. */
  rule: CleanupRule;
}

/** The envelope carrying `cleanup`. */
export interface CleanupEnvelope {
  api_version: number;
  data: CleanupReport;
  host?: string | null;
  job?: string | null;
  kind: "cleanup";
}

/** What the household's playback says of a candidate, naming nobody. */
export interface CleanupEvidence {
  /** How many plays of it were finished. */
  finished: number;
  /** When anybody last played it. */
  last_played: Instant;
}

/** One file a candidate removes. */
export interface CleanupFile {
  /** The curator's id for it. */
  id: CuratorId;
  /** Where it is, as the curator holds it. */
  path: string;
  /** How large it is, in bytes. */
  size: number;
}

/**
 * A cleanup plan: every candidate, by the title it is of, with the space each reclaims,
 * the rule that chose it and its evidence.
 */
export interface CleanupPlan {
  /** When it was drawn. */
  drawn: Instant;
  /**
   * The SHA-256 of its candidates with each one's files, sizes and evidence, in
   * lower-case hexadecimal: what `cleanup-apply` takes.
   */
  id: string;
  /** How many bytes applying it reclaims. */
  reclaims: number;
  /** Each title a candidate is of, whole. */
  titles: CleanupTitle[];
}

/** Where library cleanup stands, and what a cleanup command did. */
export interface CleanupReport {
  /** What the last apply came to; absent where nothing was applied yet. */
  applied?: CleanupApplied | null;
  /** How many days without a play keep an item from being a candidate. */
  idle_days: number;
  /** Whether the plan drawn last matched nothing, so there is nothing to confirm. */
  nothing_matches: boolean;
  /** The plan last drawn and not yet applied; absent where none is. */
  plan?: CleanupPlan | null;
  /**
   * Whether it is proved against the record of playback, the request service and the
   * curators.
   */
  proof: Proof;
  /** Why the last plan asked for was refused, where it was. */
  refused?: string | null;
  /** Whether this was a rehearsal: a plan drawn is not kept and an apply removes nothing. */
  rehearsed: boolean;
  /** Where it stands. */
  state: CleanupState;
}

/** The rule that chose a candidate. */
export type CleanupRule = "played-and-idle" | Unlisted;

/** Where library cleanup stands. */
export type CleanupState = "unconfigured" | "idle" | "dry-run" | "awaiting-confirmation" | "cleaning" | "degraded" | "held" | Unlisted;

/** One title the plan holds candidates of, each answered on its own. */
export interface CleanupTitle {
  /** Each candidate of it, one file each. */
  candidates: CleanupCandidate[];
  /** The curator filing it, by its service id. */
  curator: string;
  /** The curator's id for it. */
  id: CuratorId;
  /** The kind of media it is. */
  kind: MediaKind;
  /** What it is called, as the curator holds it. */
  title: string;
}
