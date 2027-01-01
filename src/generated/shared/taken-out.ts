// Generated from the lemonfiber contract. Do not edit.
// The shapes `dashboard`, `household` and `removal` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/** What taking somebody out of the household does to their account where it is held. */
export type TakenOut = "deleted" | "kept" | "not-known" | Unlisted;
