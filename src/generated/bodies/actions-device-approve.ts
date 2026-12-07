// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/device-approve` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `device-approve` action is posted with. */
export interface ActionsDeviceApproveBody {
  /**
   * The code another device's own app shows, which a member approves for their own
   * account.
   */
  code?: string | null;
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
}
