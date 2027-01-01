// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle`, `plugins`, `settings` and `update` all carry.
// Regenerate with `npm run contract:generate`.

import type { PluginVerdict } from "./plugin-constraint.js";

/** One proof that has to hold before a plugin is reported installed. */
export interface PluginProving {
  /** What it asks, as the method and the path it is asked at. */
  asks: string;
  /**
   * What asking it came to, or nothing where it was not asked.
   *
   * Absent on a rehearsal, which asks nothing. That is a different fact from a
   * proof that was asked and established nothing, and the two must not read alike:
   * one is an account of what would happen, the other is a service that did not
   * answer.
   */
  came_to?: PluginVerdict | null;
  /** What it establishes, in one line. */
  establishes: string;
  /**
   * Which of the plugin's services it asks, where the manifest settles that.
   *
   * Nothing where it does not, which is a manifest the reader has already refused
   * — carried as an absence rather than as a guess, so that a report built from a
   * manifest nobody held to the reader says *this was not settled* instead of
   * naming whichever service came first.
   */
  of?: string | null;
  /** The proof's id, which its verdict is reported against. */
  proof: string;
  /**
   * The last lines the service it asks wrote, where asking it established nothing; the
   * operator's alone, and absent to every other credential.
   */
  said?: string[];
  /** Why it is worth asserting. */
  why: string;
}
