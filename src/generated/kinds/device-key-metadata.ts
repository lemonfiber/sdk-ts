// Generated from the lemonfiber contract. Do not edit.
// The `device-key-metadata` envelope, and the shapes only `device-key-metadata` carries.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "../shared/instant.js";

/** The envelope carrying `device-key-metadata`. */
export interface DeviceKeyMetadataEnvelope {
  api_version: number;
  data: DeviceKeyMetadataImported;
  host?: string | null;
  job?: string | null;
  kind: "device-key-metadata";
}

/** Authenticator metadata imported, and the device keys the import revoked. */
export interface DeviceKeyMetadataImported {
  /** When it was imported. */
  imported: Instant;
  /** When the file says the next one is published. */
  next_update: Instant;
  /**
   * Whether this was a rehearsal: what importing would come to, with nothing kept or
   * revoked.
   */
  rehearsed: boolean;
  /**
   * The device keys it revoked, by name, each made by a model it says is revoked or
   * compromised.
   */
  revoked: string[];
  /** The serial number the file gives itself. */
  serial: number;
}
