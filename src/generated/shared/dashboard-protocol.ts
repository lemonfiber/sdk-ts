// Generated from the lemonfiber contract. Do not edit.
// The shapes `config`, `dashboard`, `in-flight`, `uninstall` and `update` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/**
 * Which protocol a transfer is moving over, since the same download reads
 * differently on each — a Usenet download has no peers, a torrent has no server.
 */
export type DashboardProtocol = "usenet" | "torrent" | Unlisted;
