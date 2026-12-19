// Generated from the lemonfiber contract. Do not edit.
// The shapes `credentials`, `plugins`, `substitution` and `undo` all carry.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "./instant.js";

/** Whether a credential of another service crosses to a third-party plugin. */
export type CredentialGrantState = "granted" | "waiting";

/**
 * A credential of another service granted to a third-party plugin, named by the setting it
 * is held under and never by its value.
 */
export interface CredentialGranted {
  /**
   * The plugin's service whose ask a connection carries it for; absent on a grant a
   * secret asks.
   */
  asks?: string | null;
  /** When the operator approved it, where the record says. */
  at?: Instant | null;
  /** The setting the credential is held under, as the inventory names it. */
  credential: string;
  /**
   * The capability of the plugin's own it was granted to fill, or the capability the
   * plugin's service asks for.
   */
  for: string;
  /** The service whose credential it is. */
  of: string;
  /** The plugin it is granted to. */
  plugin: string;
  /** Whether it is granted, or waits for the operator to grant it. */
  state: CredentialGrantState;
}
