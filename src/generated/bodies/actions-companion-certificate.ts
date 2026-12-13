// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/companion-certificate` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `companion-certificate` action is posted with. */
export interface ActionsCompanionCertificateBody {
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /**
   * What was read before answering — the offer a repair's yes was read in, the
   * listing a restore's was, what a replacement would stop — as it named itself.
   */
  offer?: string | null;
  /** The operator password, given again with a yes that asks for it. */
  password?: string | null;
}
