// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle`, `reset`, `seed`, `settings`, `update` and `watch` all carry.
// Regenerate with `npm run contract:generate`.

/**
 * A service an act started that a proof owed it did not hold for, left running because it
 * could not be stopped again.
 */
export interface Unstopped {
  /** Why it could not be stopped. */
  because: string;
  /** The service. */
  service: string;
}
