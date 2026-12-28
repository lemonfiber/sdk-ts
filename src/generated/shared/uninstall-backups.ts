// Generated from the lemonfiber contract. Do not edit.
// The shapes `stored` and `uninstall` both carry.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "./instant.js";

/** The directory the backups lie in, which a removal leaves with everything in it. */
export interface UninstallBackups {
  /**
   * Whether they were all that was left of what lemonfiber keeps on this machine when
   * this was read.
   */
  alone: boolean;
  /** How many archives it holds. */
  archives: number;
  /** Where it is. */
  at: string;
  /** How to remove the directory for good, by hand. */
  by_hand: string;
  /** What everything in it occupies. */
  bytes: number;
  /** Each archive a new install leaves when it prunes its own, by name. */
  marked: UninstallMarked[];
  /** The archive made last, where there is one: what a new install is given back from. */
  newest?: string | null;
  /** When that one was made. */
  newest_made?: Instant | null;
}

/** An archive a new install leaves when it prunes its own. */
export interface UninstallMarked {
  /** When it was made. */
  made: Instant;
  /** What it is called. */
  name: string;
}
