// Generated from the lemonfiber contract. Do not edit.
// The shapes `key-claim`, `keys` and `minted-key` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/**
 * What the minter said a key is for.
 *
 * A label and nothing more. The core cannot tell what a program does with a key, so the
 * listing shows this as the minter's own declaration rather than as anything verified.
 */
export type KeyPurpose = "home-assistant" | "mcp" | "other" | Unlisted;
