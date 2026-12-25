// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle`, `plugins`, `preview` and `update` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/** A privileged shape lemonfiber writes for a service. */
export type PluginShape = "egress-guard" | "render" | Unlisted;

/** One service taking a privileged shape, as the reading states it. */
export interface PluginTaking {
  /** What approving it is written as, apart from the offer. */
  approval: string;
  /** The devices it is given. */
  devices: string[];
  /** The kernel capabilities it is given. */
  grants: string[];
  /** Whether it is added to the group owning those devices on the engine's host. */
  grouped: boolean;
  /** The service taking it. */
  service: string;
  /** The shape it takes. */
  shape: PluginShape;
}
