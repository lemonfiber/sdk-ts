// Generated from the lemonfiber contract. Do not edit.
// The shapes `space`, `status` and `update` all carry.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "./instant.js";
import type { Unlisted } from "../unlisted.js";

/** How much a reading can be relied on. */
export type Freshness = FreshnessLive | FreshnessAsOf;

/**
 * Read across a network share, which answers with what it was last told —
 * carrying the moment it was taken, so a figure nobody can refresh is at least
 * dated.
 */
export interface FreshnessAsOf {
  as: "as_of";
  at: Instant;
}

/** Read off a local disk, so it is true as of now. */
export interface FreshnessLive {
  as: "live";
}

/** Where a volume stands. */
export type Level = "unknown" | "ample" | "advisory" | "warning" | "critical" | "exhausted" | Unlisted;

/** Which of the two volumes a reading is about. */
export type Role = "data" | "services" | "images" | Unlisted;

/** One volume, as one run measured it. */
export interface Volume {
  /** The path that was measured. */
  at: string;
  /** The bytes already committed to landing here. */
  committed: number;
  /** Bytes free, or nothing where the volume could not be read. */
  free?: number | null;
  /** Where it stands. */
  level: Level;
  /**
   * The effective limit — the mount's own size, which on a dataset given a
   * quota is the quota rather than the device beneath it.
   */
  limit?: number | null;
  /** Where the volume holding it is mounted, which is what the limit belongs to. */
  point: string;
  /** What would be free once the committed content has landed. */
  projected?: number | null;
  /** What the reading is worth. */
  reading: Freshness;
  /** Which of the two this is. */
  role: Role;
}
