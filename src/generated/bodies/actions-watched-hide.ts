// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/watched-hide` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `watched-hide` action is posted with. */
export interface ActionsWatchedHideBody {
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /** Whether a member's own viewing history is to be hidden, or shown again. */
  hidden?: boolean | null;
}
