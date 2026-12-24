// Generated from the lemonfiber contract. Do not edit.
// The shapes `alerts` and `notify` both carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/** What sort of thing an alert tells the operator. */
export type NotificationKind = "problem" | "completion" | "update" | "backup" | "request" | "member" | "ready" | Unlisted;
