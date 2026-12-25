// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle`, `settings` and `update` all carry.
// Regenerate with `npm run contract:generate`.

/**
 * A part lemonfiber's record says it holds that a start could not check, left running:
 * its adapter could not be asked, did not answer, or did not say for certain who holds it
 * within the start's patience.
 */
export interface Unchecked {
  /** The service speaking `owner.claim` in front of it, which was asked who holds it. */
  adapter: string;
  /** The service left running. */
  service: string;
  /** Why who holds it could not be checked. */
  why: string;
}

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
