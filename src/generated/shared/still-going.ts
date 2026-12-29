// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle` and `uninstall` both carry.
// Regenerate with `npm run contract:generate`.

/** A run of a service on its schedule that went on after a stop, which does not reach it. */
export interface StillGoing {
  /** The service it is a run of. */
  service: string;
  /** The command that ends it before it ends by itself. */
  stop: string;
}
