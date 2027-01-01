// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/reissue` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `reissue` action is posted with. */
export interface ActionsReissueBody {
  /** Whether a cost the action would incur was agreed to in advance. */
  confirm?: boolean;
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /**
   * Whether a device of theirs is lost, so the request service is asked to sign everybody
   * out too. Unconfirmed, what that comes to is said and nothing is done.
   */
  lost?: boolean;
  /** Who an action addressed to somebody in the household is for, as they sign in. */
  name?: string | null;
  /**
   * Whether a one-time code is given beside the personal link, for a device nobody can
   * type a password on.
   */
  with_code?: boolean;
}
