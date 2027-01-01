// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle`, `plugins` and `update` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/**
 * How large a step from one version to another is.
 *
 * Named after the part of the version that moved rather than after a size, because
 * that is the fact an operator weighs: a first-number change is where a project puts
 * the work that breaks configurations, and the two behind it are where it puts the
 * work that does not.
 */
export type Jump = "major" | "minor" | "patch" | "untellable" | Unlisted;

/** What updating one service would change. */
export interface UpdateChange {
  /** What the step means, in the words an operator decides on. */
  because: string;
  /** The version it is standing on now. */
  current: string;
  /** Whether taking it is a step nothing walks back. */
  irreversible: boolean;
  /** How large the step between them is. */
  jump: Jump;
  /** Whether lemonfiber refuses to take it at all. */
  refused: boolean;
  /** The service, by its manifest id, which is also its Compose service name. */
  service: string;
  /** The version this build pins for it. */
  target: string;
}
