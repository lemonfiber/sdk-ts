// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/quality-sync` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `quality-sync` action is posted with. */
export interface ActionsQualitySyncBody {
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
}
