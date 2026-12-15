// Generated from the lemonfiber contract. Do not edit.
// The `bandwidth` envelope, and the shapes only `bandwidth` carries.
// Regenerate with `npm run contract:generate`.

import type { Sharing } from "../shared/answer.js";

/** The envelope carrying `bandwidth`. */
export interface BandwidthEnvelope {
  api_version: number;
  data: Sharing;
  host?: string | null;
  job?: string | null;
  kind: "bandwidth";
}
