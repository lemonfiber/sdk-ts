// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/cleanup-plan` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `cleanup-plan` action is posted with. */
export interface ActionsCleanupPlanBody {
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
}
