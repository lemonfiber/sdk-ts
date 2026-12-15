// Generated from the lemonfiber contract. Do not edit.
// The `upkeep` envelope, and the shapes only `upkeep` carries.
// Regenerate with `npm run contract:generate`.

import type { Sharing } from "../shared/answer.js";
import type { UpdateReport } from "../shared/installed.js";

/** The envelope carrying `upkeep`. */
export interface UpkeepEnvelope {
  api_version: number;
  data: UpkeepReport;
  host?: string | null;
  job?: string | null;
  kind: "upkeep";
}

/** What one wake came to. */
export interface UpkeepReport {
  /** What the line carried and how it is shared, where it could be read. */
  line?: Sharing | null;
  /**
   * Whether this was a rehearsal: what would have happened, with none of it done.
   *
   * Said in a field of its own so that a rehearsal is never told from the real run by
   * its wording alone.
   */
  rehearsed: boolean;
  /** Why the line could not be read, where it could not. */
  unread?: string | null;
  /** Where this copy of lemonfiber stands against the newest one known. */
  update: UpdateReport;
}
