// Generated from the lemonfiber contract. Do not edit.
// The `pairing` envelope, and the shapes only `pairing` carries.
// Regenerate with `npm run contract:generate`.

import type { Pairing } from "../shared/pairing.js";

/** The envelope carrying `pairing`. */
export interface PairingEnvelope {
  api_version: number;
  data: Pairing;
  host?: string | null;
  job?: string | null;
  kind: "pairing";
}
