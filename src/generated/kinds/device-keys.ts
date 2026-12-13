// Generated from the lemonfiber contract. Do not edit.
// The `device-keys` envelope, and the shapes only `device-keys` carries.
// Regenerate with `npm run contract:generate`.

import type { DeviceKeyBacking } from "../shared/device-key-backing.js";
import type { Instant } from "../shared/instant.js";

/** Every device key this machine has registered, and what became of a revoke. */
export interface DeviceKeyListing {
  /** In the order they were registered. */
  keys: ListedDeviceKey[];
  /** The authenticator metadata kept, left out where none is. */
  metadata?: DeviceKeyMetadata | null;
  /** Whether this was a rehearsal: what revoking would come to, with nothing revoked. */
  rehearsed: boolean;
  /** The device key this request revoked, where it revoked one. */
  revoked?: string | null;
}

/** The authenticator metadata kept, as the listing names it. */
export interface DeviceKeyMetadata {
  /** When it was imported. */
  imported: Instant;
  /** When the file says the next one is published. */
  next_update: Instant;
  /** The serial number the file gives itself. */
  serial: number;
}

/** The envelope carrying `device-keys`. */
export interface DeviceKeysEnvelope {
  api_version: number;
  data: DeviceKeyListing;
  host?: string | null;
  job?: string | null;
  kind: "device-keys";
}

/** One device key as the listing shows it. */
export interface ListedDeviceKey {
  /**
   * What made it: the app, or the authenticator model as `authenticator:` and its
   * AAGUID.
   */
  app: string;
  /** Where it lives, as its attestation said. */
  backing: DeviceKeyBacking;
  /**
   * The credential id a browser asks its authenticator for it by, in base64url, where
   * a browser registered it.
   */
  credential?: string | null;
  /** The SHA-256 of its public half's `SubjectPublicKeyInfo`, in lower-case hex. */
  fingerprint: string;
  /** The name it was registered under. */
  name: string;
  /** When it was registered. */
  registered: Instant;
  /** When it was revoked, where it has been. */
  revoked?: Instant | null;
  /** When it last proved a mint, where it has. */
  used?: Instant | null;
}
