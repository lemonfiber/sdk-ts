// Generated from the lemonfiber contract. Do not edit.
// The `self-update` envelope, and the shapes only `self-update` carries.
// Regenerate with `npm run contract:generate`.

import type { UpdateReport } from "../shared/installed.js";

/** The envelope carrying `self-update`. */
export interface SelfUpdateEnvelope {
  api_version: number;
  data: UpdateReport;
  host?: string | null;
  job?: string | null;
  kind: "self-update";
}
