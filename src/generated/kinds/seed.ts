// Generated from the lemonfiber contract. Do not edit.
// The `seed` envelope, and the shapes only `seed` carries.
// Regenerate with `npm run contract:generate`.

import type { Wiring } from "../shared/seed-severity.js";
import type { Unstopped } from "../shared/unstopped.js";
import type { Unlisted } from "../unlisted.js";

/**
 * Whether a pass could assess drift — whether it had the record of what lemonfiber
 * last wrote to compare against.
 */
export type Assessment = "assessed" | "unassessable" | Unlisted;

/** The envelope carrying `seed`. */
export interface SeedEnvelope {
  api_version: number;
  data: SeedReport;
  host?: string | null;
  job?: string | null;
  kind: "seed";
}

/** What a seed pass amounted to. */
export interface SeedReport {
  /** Whether drift could be assessed, or the expected-state record was lost. */
  assessment: Assessment;
  /**
   * Whether this pass only said what it would do.
   *
   * A flag rather than a second shape, because every connection above means the
   * same thing either way: what the service holds is what it holds, and what
   * lemonfiber would write is what it would write. What changes is that two of the
   * states are reachable only here, and that the last line of the report is an
   * instruction to run it for real rather than to run it again.
   */
  rehearsed: boolean;
  /**
   * Each service a stop of a part the seed could not claim left running, with why;
   * none where every such part was stopped.
   */
  unstopped?: Unstopped[];
  /** Every connection attempted, and how each turned out. */
  wirings: Wiring[];
}
