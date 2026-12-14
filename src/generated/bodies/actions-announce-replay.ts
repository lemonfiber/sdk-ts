// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/announce-replay` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `announce-replay` action is posted with. */
export interface ActionsAnnounceReplayBody {
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /** The one filter an announce line is held against, or every filter where absent. */
  filter?: string | null;
  /**
   * What the household's line carries, as `<down>/<up>`, where the operator knows; or the
   * announce line a replay decides, as the channel delivered it.
   */
  line?: string | null;
  /** The tracker an announce line was announced on. */
  tracker?: string | null;
}
