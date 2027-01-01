// Generated from the lemonfiber contract. Do not edit.
// The `key-claim` envelope, and the shapes only `key-claim` carries.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "../shared/instant.js";
import type { KeyPurpose } from "../shared/key-purpose.js";

/** A key minted as a claim: the link that collects it, and no secret. */
export interface KeyClaim {
  /** When the claim stops collecting the key. */
  lapses: Instant;
  /**
   * The key link: `lemonfiber://key` with the address, the certificate fingerprint,
   * the stack, when the claim lapses and the claim. Shown once, and drawn as a code.
   */
  link: string;
  /**
   * What it reads of the services' logs, in one sentence. Absent for a member's key, which
   * reads none.
   */
  logs?: string | null;
  /** The name it was minted under. */
  name: string;
  /** What the minter said it is for. */
  purpose: KeyPurpose;
  /** What it admits: `read`, `act` or `member:<name>`. */
  scope: string;
}

/** The envelope carrying `key-claim`. */
export interface KeyClaimEnvelope {
  api_version: number;
  data: KeyClaim;
  host?: string | null;
  job?: string | null;
  kind: "key-claim";
}
