// Generated from the lemonfiber contract. Do not edit.
// The shapes `alert`, `dashboard`, `doctor`, `error` and `plugins` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/**
 * How much a problem matters.
 *
 * Four levels, deliberately. More would not be applied consistently, and
 * inconsistent severity is worse than coarse severity.
 */
export type ProblemSeverity = "advisory" | "warning" | "error" | "critical" | Unlisted;
