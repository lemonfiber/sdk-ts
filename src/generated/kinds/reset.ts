// Generated from the lemonfiber contract. Do not edit.
// The `reset` envelope, and the shapes only `reset` carries.
// Regenerate with `npm run contract:generate`.

import type { Wiring } from "../shared/seed-severity.js";
import type { StackEdit } from "../shared/stack-edit.js";
import type { StackMoveTaken } from "../shared/stack-move-taken.js";
import type { Unsettled } from "../shared/unsettled.js";
import type { Unstopped } from "../shared/unstopped.js";

/** The envelope carrying `reset`. */
export interface ResetEnvelope {
  api_version: number;
  data: ResetReport;
  host?: string | null;
  job?: string | null;
  kind: "reset";
}

/**
 * What a full reset did, or — until it is confirmed — would do: the operator edits it
 * reverts back to lemonfiber's own state, and whether it was carried out or only shown.
 */
export interface ResetReport {
  /** Whether the reset was carried out, or only previewed pending confirmation. */
  confirmed: boolean;
  /**
   * Each of lemonfiber's own guards this act moved onto its plugin after its own
   * change, or on a reading would move, for good and with no yes of its own; one it
   * could not move stays on offer and says why.
   */
  guards?: StackMoveTaken[];
  /**
   * Each connection the reset could not put back, and how it stands: a part it could not
   * claim back, which a confirmed reset stops again with each service started with it, a
   * part whose adapter does not offer to say who holds it, and a service a claim started
   * again beside which a sibling the one gate holds was left as it is.
   */
  not_put_back?: Wiring[];
  /** The name of this reading, which the reset takes as its yes. */
  offer: string;
  /**
   * Whether this was a rehearsal: what would have happened, with none of it done.
   *
   * Said in a field of its own so that a rehearsal is never told from the real run by
   * its wording alone.
   */
  rehearsed: boolean;
  /**
   * The operator's edits that were reverted — or, unconfirmed, that a reset would
   * revert — each with the diff of what is lost against what lemonfiber restores.
   */
  reverted: StackEdit[];
  /**
   * The service connections whose drifted value was reverted to lemonfiber's — or,
   * unconfirmed, would be — each named as it reads in a seed report.
   */
  reverted_connections: string[];
  /**
   * Each step after the act that did not come through, with why and what to do about it. The
   * act held and is not undone for it. Absent where every such step came through, where the
   * act owed none, and on a rehearsal.
   */
  unsettled?: Unsettled[];
  /**
   * Each service a stop of a part the reset could not claim back left running, with why;
   * none where every such part was stopped.
   */
  unstopped?: Unstopped[];
  /**
   * What is said of each monitor the outside watcher lost to the act, its history with it,
   * or would lose on a reading, or why it kept one back. Absent where it lost none.
   */
  watched?: string | null;
}
