// Generated from the lemonfiber contract. Do not edit.
// The shapes `boot`, `lifecycle`, `plugins`, `reset`, `settings`, `substitution`, `undo` and `update` all carry.
// Regenerate with `npm run contract:generate`.

import type { Remedy } from "./remedy.js";

/** A step that follows an act and did not come through, while the act itself held. */
export interface Unsettled {
  /** What to do about it. */
  remedy: Remedy;
  /** The step, by what it holds in step with the act. */
  step: string;
  /** Why it did not come through. */
  why: string;
}
