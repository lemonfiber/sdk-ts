// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/up` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `up` action is posted with. */
export interface ActionsUpBody {
  /**
   * Every value a recipe would carry elsewhere that is approved, as `value@destination`,
   * every privileged shape, as `shape@service`, and every credential granted to a
   * plugin, as `setting@plugin`, exactly as the reading lists them.
   */
  approved?: string[];
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /** The forms to act on. */
  forms?: string[];
  /**
   * What was read before answering — the offer a repair's yes was read in, the
   * listing a restore's was, what a replacement would stop — as it named itself.
   */
  offer?: string | null;
  /** The services to act on, leaving the rest of the form alone. */
  services?: string[];
}
