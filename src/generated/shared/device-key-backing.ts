// Generated from the lemonfiber contract. Do not edit.
// The shapes `device-key` and `device-keys` both carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/** Where a device key lives, as its attestation says. */
export type DeviceKeyBacking = "strongbox" | "enclave" | "tee" | "security-key" | "platform" | Unlisted;
