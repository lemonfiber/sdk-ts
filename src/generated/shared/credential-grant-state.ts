// Generated from the lemonfiber contract. Do not edit.
// The shapes `credentials`, `plugins`, `substitution` and `undo` all carry.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "./instant.js";
import type { Unlisted } from "../unlisted.js";

/** Whether a credential crosses to a third-party plugin. */
export type CredentialGrantState = "granted" | "waiting" | Unlisted;

/**
 * A credential granted to a third-party plugin, another service's or the operator's own,
 * named by the setting it is held under and never by its value.
 */
export interface CredentialGranted {
  /**
   * The plugin's service whose ask a connection carries it for, or which fills the
   * capability an operator's credential is handed for; absent on a grant a secret asks.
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
  /** The service whose credential it is; absent on the operator's own. */
  of?: string | null;
  /** Whose credential it is: a service's, which `of` names, or the operator's own. */
  owner: GrantOwner;
  /** The plugin it is granted to. */
  plugin: string;
  /** Whether it is granted, or waits for the operator to grant it. */
  state: CredentialGrantState;
}

/** Whose credential a grant carries, as every surface reads it. */
export type GrantOwner = "service" | "operator" | Unlisted;
