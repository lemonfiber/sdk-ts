// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/forget` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `forget` action is posted with. */
export interface ActionsForgetBody {
  /** Whether a cost the action would incur was agreed to in advance. */
  confirm?: boolean;
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /**
   * The listing of everything lemonfiber keeps, as it named itself, that is agreed to be
   * removed though Docker does not say whether a service still runs. An answer of its own that
   * no other stands for.
   */
  unseen?: string | null;
}
