// Generated from the lemonfiber contract. Do not edit.
// The shapes `config`, `in-flight`, `uninstall` and `update` all carry.
// Regenerate with `npm run contract:generate`.

import type { DashboardProtocol } from "./dashboard-protocol.js";
import type { Unlisted } from "../unlisted.js";

/** A download client a stop would stop that did not say what it is downloading. */
export interface Unread {
  /** Why it did not say. */
  because: UnreadBecause;
  /** The kind of client it is. */
  protocol: DashboardProtocol;
  /** The client, by the service it runs as. */
  service: string;
}

/** Why a download client did not say what it is downloading. */
export type UnreadBecause = "silent" | "refused" | "unasked" | Unlisted;
