// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle` and `substitution` both carry.
// Regenerate with `npm run contract:generate`.

/** One service whose container is created again before a start. */
export interface CreatedAgain {
  /**
   * Whether it still runs: inside the network of one that stopped, so without a network
   * since then. What it was doing is interrupted.
   */
  running: boolean;
  /** The service. */
  service: string;
}
