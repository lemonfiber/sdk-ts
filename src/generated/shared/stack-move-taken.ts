// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle`, `plugins`, `reset`, `settings`, `substitution` and `update` all carry.
// Regenerate with `npm run contract:generate`.

/** A move in place this run took, or tried to take and could not. */
export interface StackMoveTaken {
  /**
   * The version it was installed at, where it is updated to this build's copy rather than
   * moved in place, with what it runs where that copy carries the same number.
   */
  from?: string | null;
  /** The plugin the bundle installs. */
  plugin: string;
  /** The stack's own service it took, or would have taken, the place of. */
  service: string;
  /** Whether the plugin now runs in the service's place, at this build's copy. */
  taken: boolean;
  /** Why it was not taken, where it was not. */
  why?: string | null;
}
