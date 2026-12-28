// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/update` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `update` action is posted with. */
export interface ActionsUpdateBody {
  /**
   * Every value a recipe would carry elsewhere that is approved, as `value@destination`,
   * every privileged shape, as `shape@service`, and every credential granted to a
   * plugin, as `setting@plugin`, exactly as the reading lists them.
   */
  approved?: string[];
  /** Whether a cost the action would incur was agreed to in advance. */
  confirm?: boolean;
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /** Whether anything still downloading is interrupted, which an update asks to be told. */
  interrupt?: boolean;
  /**
   * What was read before answering — the offer a repair's yes was read in, the
   * listing a restore's was, what a replacement would stop — as it named itself.
   */
  offer?: string | null;
  /** The one service to act on instead of the whole stack. */
  service?: string | null;
  /** Whether anything still downloading is let finish before the stop. */
  wait?: boolean;
}
