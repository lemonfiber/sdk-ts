// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/settings-secret` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `settings-secret` action is posted with. */
export interface ActionsSettingsSecretBody {
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /**
   * The secret a value is entered for, as the settings read and a service held back
   * name it.
   */
  secret?: string | null;
  /**
   * What to change the key to, or the value a secret is entered with, written as
   * exactly itself and never where it is debugged.
   */
  value?: string | null;
}
