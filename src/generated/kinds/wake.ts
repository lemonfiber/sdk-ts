// Generated from the lemonfiber contract. Do not edit.
// The `wake` envelope, and the shapes only `wake` carries.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "../shared/instant.js";

/** The envelope carrying `wake`. */
export interface WakeEnvelope {
  api_version: number;
  data: WakeReport;
  host?: string | null;
  job?: string | null;
  kind: "wake";
}

/** What one wake was sent to say. */
export interface WakeReport {
  /** The id the wake carried. */
  id: string;
  /** What it said, in the words every other delivery of the same news carries. */
  says: string;
  /** When it was sent. */
  sent: Instant;
  /** What it was titled with. */
  title: string;
}
