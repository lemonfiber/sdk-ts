// Generated from the lemonfiber contract. Do not edit.
// The `automations` envelope, and the shapes only `automations` carries.
// Regenerate with `npm run contract:generate`.

import type { Proof } from "../shared/proof.js";
import type { Unlisted } from "../unlisted.js";

/** One automation this stack runs. */
export interface Automation {
  /** What it does. */
  kind: AutomationKind;
  /** What runs it, by the service id it runs under. */
  name: string;
  /** Whether it works. */
  proof: Proof;
}

/** What an automation does. */
export type AutomationKind = "cross-seed" | "announce" | "quality-sync" | "cleanup" | "playback-stats" | "metrics" | Unlisted;

/** The envelope carrying `automations`. */
export interface AutomationsEnvelope {
  api_version: number;
  data: AutomationsReport;
  host?: string | null;
  job?: string | null;
  kind: "automations";
}

/** Each automation this stack runs, and none it does not. */
export interface AutomationsReport {
  /** Each automation, by its kind, its name and its proof. */
  automations: Automation[];
}
