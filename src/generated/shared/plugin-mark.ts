// Generated from the lemonfiber contract. Do not edit.
// The shapes `plugins` and `status` both carry.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "./instant.js";
import type { PluginVerdict } from "./plugin-constraint.js";

/** What a proof owed a service that did not hold left on it. */
export interface PluginMark {
  /**
   * Each proof owed it that did not hold, with what asking it came to: at least one.
   *
   * The operator's alone, by the per-run token or the operator's session: absent to every
   * other credential, which is not that none failed.
   */
  proofs?: PluginMarkedProof[] | null;
  /** The service it is on. */
  service: string;
  /** Whether it was stopped again, or left running and why. */
  stands: PluginMarkStands;
}

/** Where a marked service was left. */
export type PluginMarkStands = PluginMarkStandsStopped | PluginMarkStandsRunning;

/** Still running, because it could not be stopped again. */
export interface PluginMarkStandsRunning {
  /**
   * Why it could not be stopped.
   *
   * The operator's alone, as the proofs a mark names are: absent to every other
   * credential, which is not that there was no reason.
   */
  because?: string | null;
  is: "running";
}

/** Stopped again. */
export interface PluginMarkStandsStopped {
  is: "stopped";
}

/** One proof a mark names, with what asking it came to. */
export interface PluginMarkedProof {
  /** What asking it came to. */
  came_to: PluginVerdict;
  /** What it establishes, in one line. */
  establishes: string;
  /** Which of the plugin's services it asks. */
  of: string;
  /** The proof's id. */
  proof: string;
  /**
   * The last lines the service it asks wrote, where asking it established nothing; the
   * operator's alone, and absent to every other credential.
   */
  said?: string[];
}

/** One answer a plugin's adapter gave outside a contract it speaks. */
export interface PluginNonconforming {
  /** When it answered so. */
  at: Instant;
  /** The capability it was asked as. */
  capability: string;
  /** The operation it was asked. */
  operation: string;
  /** The plugin whose adapter answered. */
  plugin: string;
  /** What was outside the contract. */
  why: string;
}
