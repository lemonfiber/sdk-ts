// Generated from the lemonfiber contract. Do not edit.
// The shapes `plugins`, `substitution` and `undo` all carry.
// Regenerate with `npm run contract:generate`.

import type { CredentialGranted } from "./credential-grant-state.js";

/**
 * A grant that ended, with what the plugin may still hold of it.
 *
 * lemonfiber writes the plugin's entries again without the credential, and cannot take
 * back a copy the plugin's service already keeps in its own database or configuration;
 * replacing the credential is what does.
 */
export interface CredentialGrantEnded {
  /** The grant it was. */
  grant: CredentialGranted;
  /** Whether the plugin may still hold the credential, which it always may. */
  held: boolean;
  /** The command that replaces the credential, taking back any copy the plugin kept. */
  rotate: string;
}
