// Generated from the lemonfiber contract. Do not edit.
// The `keys` envelope, and the shapes only `keys` carries.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "../shared/instant.js";
import type { KeyPurpose } from "../shared/key-purpose.js";
import type { Unlisted } from "../unlisted.js";

/** Every key this machine has minted, and what became of a revoke. */
export interface KeyListing {
  /** In the order they were minted. */
  keys: ListedKey[];
  /** What a purpose in the listing is worth, said with it. */
  purposes: string;
  /** Whether this was a rehearsal: what revoking would come to, with nothing revoked. */
  rehearsed: boolean;
  /** The key this run revoked, where it revoked one. */
  revoked?: string | null;
}

/** Where a key stands. */
export type KeyState = "active" | "waiting" | "revoked" | "orphaned" | "unconfirmed" | Unlisted;

/** The envelope carrying `keys`. */
export interface KeysEnvelope {
  api_version: number;
  data: KeyListing;
  host?: string | null;
  job?: string | null;
  kind: "keys";
}

/** One key as the listing shows it, without its secret. */
export interface ListedKey {
  /** Whether a household member minted it for themselves. */
  member_minted: boolean;
  /** When it was minted. */
  minted: Instant;
  /** The name it was minted under. */
  name: string;
  /** The device key whose signature proved its mint, absent where none did. */
  proved_by?: string | null;
  /** What the minter said it is for. A declaration, not something the core verified. */
  purpose: KeyPurpose;
  /** When it was revoked, where it has been. */
  revoked?: Instant | null;
  /** What it admits: `read`, `act` or `member:<name>`. */
  scope: string;
  /** Where it stands. */
  state: KeyState;
  /** When it was last admitted, where it has been. */
  used?: Instant | null;
}
