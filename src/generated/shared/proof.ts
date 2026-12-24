// Generated from the lemonfiber contract. Do not edit.
// The shapes `announce`, `automations`, `cleanup`, `cross-seed`, `metrics`, `playback-stats`, `quality` and `subtitles` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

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
export type ProofState = "working" | "unproven" | "unknown" | Unlisted;
