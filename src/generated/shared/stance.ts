// Generated from the lemonfiber contract. Do not edit.
// The shapes `adoption`, `beside`, `config`, `import` and `replacement` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/** Where a proposed change stands once it has been read against what is in force. */
export type Stance = "unchanged" | "pending" | "blocked" | "applied" | Unlisted;
