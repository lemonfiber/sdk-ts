// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/logs-export` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What the `logs-export` action is posted with. */
export interface ActionsLogsExportBody {
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /** The forms to act on. */
  forms?: string[];
  /** The services to act on, leaving the rest of the form alone. */
  services?: string[];
  /**
   * The least severity a log line declares to be kept: one of the words a log line's
   * severity is shown as.
   */
  severity?: string | null;
  /** How many of each service's latest log lines to read, as `GET /api/logs` reads them. */
  tail?: number | null;
  /** Text a log line contains, regardless of case, to be kept. */
  text?: string | null;
}
