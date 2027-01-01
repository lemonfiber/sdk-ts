// Generated from the lemonfiber contract. Do not edit.
// The `substitution` envelope, and the shapes only `substitution` carries.
// Regenerate with `npm run contract:generate`.

import type { CreatedAgain } from "../shared/created-again.js";
import type { CredentialGrantEnded } from "../shared/credential-grant-ended.js";
import type { StackMoveTaken } from "../shared/stack-move-taken.js";
import type { SubstitutionUnran } from "../shared/substitution-unran.js";
import type { Unfilled } from "../shared/unfilled.js";
import type { Unsettled } from "../shared/unsettled.js";
import type { Unvetted } from "../shared/unvetted.js";

/** A capability the service chosen fills as well, in the same act. */
export interface Along {
  /** What people call the service that fills it from then on. */
  called: string;
  /** The capability that goes along with the one chosen for. */
  capability: string;
  /** What fills it now, where one service does. */
  was?: string | null;
}

/**
 * One kind of thing the part a substitution stops holds, and the replacement does not
 * receive.
 */
export interface LeftBehind {
  /** The capability whose contract declares it held. */
  capability: string;
  /** The kind, by its stable id. */
  kind: string;
  /** The words the rehearsal names it in. */
  said: string;
}

/** One service standing in for another, worked out before anything is written. */
export interface Substitution {
  /** Each capability `now` fills from then on as well, in the same act. */
  along: Along[];
  /** Every service that asks for it, so the reach of the change is visible. */
  asked_by: string[];
  /** The capability whose filler changes. */
  capability: string;
  /**
   * Each kind of thing the part it stops holds that its replacement is not carried,
   * read from what each contract declares its filler holds.
   */
  leaves_behind: LeftBehind[];
  /**
   * What this would leave with nothing filling it, each naming what asked.
   *
   * The one thing an operator cannot find out afterwards. A service filling two
   * capabilities is replaced for one of them, and the other stops being filled —
   * which is a working stack becoming a broken one, on a change that reads as
   * swapping like for like.
   */
  leaves_unfilled: Unfilled[];
  /** What would fill it. */
  now: string;
  /** The setting the change writes. */
  setting: string;
  /** Each part the change brings back to its form, started again. */
  starts: string[];
  /** What people call the parts the change starts again, each once whatever it is made of. */
  starts_called: string[];
  /**
   * Each part the change takes out of its form, stopped with its configuration and
   * data kept where they are.
   */
  stops: string[];
  /** What people call the parts the change stops, each once whatever it is made of. */
  stops_called: string[];
  /** What fills it now, where anything does. */
  was?: string | null;
  /**
   * What the operator said about the choice, where they said anything.
   *
   * Read back as the choice's own `why` wherever the choice is read, and absent
   * where nothing was said: nothing supplies a reason on the operator's behalf.
   */
  why?: string | null;
}

/** The envelope carrying `substitution`. */
export interface SubstitutionEnvelope {
  api_version: number;
  data: SubstitutionReport;
  host?: string | null;
  job?: string | null;
  kind: "substitution";
}

/** What substituting one service for another would come to. */
export interface SubstitutionReport {
  /**
   * What this reading names itself, so a choice answering it can say which reading
   * it answered.
   *
   * Named part by part — the choice itself, what fills the capability now, what asks
   * for it, and what the change would leave unfilled — so a choice refused because the
   * wiring moved is told which of those moved.
   */
  agreement: string;
  /**
   * Whether it was written, or only worked out.
   *
   * A run that only says what it would do writes nothing and reports the same
   * answer, so the two are told apart here rather than by the caller remembering
   * which flags it passed.
   */
  applied: boolean;
  /**
   * Each stopped part the change starts whose container is created again first, because a
   * network of the project it was on is gone or was made anew, or on a reading would be:
   * what it keeps in its volumes stays.
   */
  created_again?: CreatedAgain[];
  /**
   * Every grant to a third-party plugin of the credential of a service the change passes
   * over, ended by it or on a reading that it would end; each says the plugin may still
   * hold the credential.
   */
  ended?: CredentialGrantEnded[];
  /**
   * Each of lemonfiber's own guards this act moved onto its plugin after its own
   * change, or on a reading would move, for good and with no yes of its own; one it
   * could not move stays on offer and says why.
   */
  guards?: StackMoveTaken[];
  /**
   * Whether this was a rehearsal: what would have happened, with none of it done.
   *
   * Said in a field of its own so that a rehearsal is never told from the real run by
   * its wording alone.
   */
  rehearsed: boolean;
  /**
   * Each other running service the change stops and starts again, or on a reading would: one
   * whose entry or network it moves, and one inside the network of such a service.
   */
  restarts?: string[];
  /**
   * What the choice means for inviting and for who signs in now, where the household
   * would watch from a media server that holds none of the accounts lemonfiber makes.
   */
  signing_in?: string | null;
  /** The change itself, and what it would leave with nothing filling it. */
  substitution: Substitution;
  /**
   * Each part the change was to stop or start and could not, and each service it
   * brought up that did not become healthy or answer, with why.
   */
  unran?: SubstitutionUnran[];
  /**
   * Each step after the act that did not come through, with why and what to do about it. The
   * act held and is not undone for it. Absent where every such step came through, where the
   * act owed none, and on a rehearsal.
   */
  unsettled?: Unsettled[];
  /**
   * The operator's overlay and every service it changes, where there is one: merged
   * over the project this choice would write, and held to nothing lemonfiber vets.
   */
  unvetted?: Unvetted | null;
  /**
   * What is said of each monitor the outside watcher lost to the act, its history with it,
   * or would lose on a reading, or why it kept one back. Absent where it lost none.
   */
  watched?: string | null;
}
