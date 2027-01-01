// Generated from the lemonfiber contract. Do not edit.
// The `update` envelope, and the shapes only `update` carries.
// Regenerate with `npm run contract:generate`.

import type { Notes } from "../shared/changelog-state.js";
import type { Volume } from "../shared/freshness.js";
import type { UpdateChange } from "../shared/jump.js";
import type { MoveOffered, Unclaimed } from "../shared/move-offered.js";
import type { PluginProving } from "../shared/plugin-proving.js";
import type { Wiring } from "../shared/seed-severity.js";
import type { StackEdit } from "../shared/stack-edit.js";
import type { StackMoveTaken } from "../shared/stack-move-taken.js";
import type { SubstitutionUnran } from "../shared/substitution-unran.js";
import type { Unchecked } from "../shared/unchecked.js";
import type { Unread } from "../shared/unread.js";
import type { Unsettled } from "../shared/unsettled.js";
import type { Unstopped } from "../shared/unstopped.js";
import type { Unvetted } from "../shared/unvetted.js";
import type { Unlisted } from "../unlisted.js";

/** How one service's update ended. */
export type Ending = "updated" | "not-fetched" | "not-started" | "not-reached" | Unlisted;

/** Where the container engine keeps what an update pulls, as read before it pulls. */
export type Room = RoomMeasured | RoomUnverified;

/** Measured on the volume the engine named as its own, with room to pull into. */
export interface RoomMeasured {
  found: "measured";
  /** The volume, as measured. */
  volume: Volume;
}

/**
 * The engine could not say how much room it has, so nothing establishes there is
 * enough.
 */
export interface RoomUnverified {
  found: "unverified";
  /** Why it could not be measured. */
  reason: string;
}

/** What updating the stack would change, or what a run of it came to. */
export interface StackUpdateReport {
  /** What became of each service the run reached, in the order it reached them. */
  applied: UpdateApplied[];
  /**
   * Whether the update makes a backup before anything moves, or would once confirmed:
   * everything running stops for as long as that takes.
   */
  backs_up: boolean;
  /** Where the backup taken before anything moved was written. */
  backup?: string | null;
  /**
   * What the release that brought these pins changed.
   *
   * The stack this would move to is the one this build carries, and the release
   * that carried this build is what says why it moved. An operator weighing a
   * stack update is weighing that, and being shown only which image numbers go up
   * is being shown the arithmetic rather than the reason.
   */
  changelog: Notes;
  /** What would move, and what taking each step means. */
  changes: UpdateChange[];
  /**
   * Each claim it asked, as a seed reports one: a part somebody else holds reads as
   * refused and was left running. On a rehearsal, each claim it would ask.
   */
  claimed?: Wiring[];
  /** Whether the steps were agreed to, or only shown. */
  confirmed: boolean;
  /**
   * Each of lemonfiber's own guards this run moved onto its plugin or brought to this
   * release's copy of it, or would once confirmed, for good and with no yes of its own; one it could not move stays on
   * offer and says why.
   */
  guards?: StackMoveTaken[];
  /**
   * Why the stack is not as the run found it, where it is not.
   *
   * Two runs end that way and an operator has the same thing to do about either:
   * one that met a service which would not come back and stopped there, and one
   * where every step succeeded and the stack would not start again afterwards.
   * The second is not a failure of the update — `state` still says `Updated`,
   * because it is — but the stack came down for the capture and something has to
   * say that it is still down.
   */
  halted?: string | null;
  /**
   * Each service a change moves that the stack holds back, so the run moved none of
   * them: each stays a change the next update offers, and its first start runs it on
   * the release it is pinned to.
   */
  held?: string[];
  /**
   * What the download clients are still working on, named so an operator can
   * tell whether the thing they have been waiting for is among them.
   */
  in_flight: string[];
  /**
   * Each download client that did not say what it is downloading, which counts as one still
   * downloading.
   */
  in_flight_unread?: Unread[];
  /**
   * Each download the run interrupted, as it was asked to, named as `in_flight` names
   * one.
   */
  interrupted?: string[];
  /**
   * Each download client the run stopped, as it was asked to, that had not said what it was
   * downloading.
   */
  interrupted_unread?: Unread[];
  /**
   * Each running service the update stops and starts again, counted in [`Self::offer`]: every
   * one while its backup is made, the updated ones among them, and where it makes none each a
   * move in place takes the place of.
   */
  interrupts?: string[];
  /** Each service the run had to start and stopped again, since it did not run before. */
  left_stopped?: string[];
  /**
   * Each move in place and each update of a plugin this run took, or tried to take and
   * could not, with why.
   */
  moved?: StackMoveTaken[];
  /**
   * Each part this release installs as a plugin that the stack still runs as its own
   * service after this run, a move in place on offer, and each plugin still installed at
   * another copy than this release's, an update of it on offer: a confirmed update takes
   * both.
   */
  moves?: MoveOffered[];
  /**
   * The offer this answers: every step, from the release each service stands on to
   * the one it would move to, and each service the update stops, named so that an update
   * carrying it back takes those steps and stops those services or is refused.
   */
  offer: string;
  /**
   * Each proof owed a service it started, with what asking it came to; on a rehearsal,
   * each it would ask, with nothing.
   */
  proved?: PluginProving[];
  /**
   * The one of [`Self::interrupts`] that answers at the household's names, where one does:
   * none of them answers while it is stopped.
   */
  proxy?: string | null;
  /**
   * Where the container engine keeps what the run pulled, as read before the pull:
   * nothing for a run that pulled nothing.
   */
  pulled_into?: Room | null;
  /**
   * Whether this was a rehearsal: what would have happened, with none of it done.
   *
   * Said in a field of its own so that a rehearsal is never told from the real run by
   * its wording alone.
   */
  rehearsed: boolean;
  /**
   * Stack files the operator had edited, left as they set them rather than
   * overwritten with this build's own, each with the change that was held back.
   */
  stack_edits: StackEdit[];
  /** The one word the run comes to. */
  state: UpdateState;
  /**
   * Each service the run stopped for the backup that its last start did not bring back,
   * since the stack holds it back, with why: what it waits for, a proof owed it that did
   * not hold, or that no fence or no egress can be written for it.
   */
  stayed_down?: SubstitutionUnran[];
  /**
   * Every service it started that was stopped again because a proof owed it did not
   * hold.
   */
  stopped?: string[];
  /**
   * Why the proofs owed the services it started could not be asked, or what they came
   * to could not be kept, where it could not.
   */
  unasked?: string | null;
  /**
   * Each part lemonfiber's record says it holds whose holder it could not check, left
   * running.
   */
  unchecked?: Unchecked[];
  /** Each part it could not claim, stopped again unless `unstopped` names it. */
  unclaimed?: Unclaimed[];
  /**
   * Each step after the act that did not come through, with why and what to do about it, a
   * container the stack no longer holds among them that the backup stopped and that does not
   * run again. The act held and is not undone for it. Absent where every such step came
   * through, where the act owed none, and on a rehearsal.
   */
  unsettled?: Unsettled[];
  /**
   * Every service it started that a claim or a proof did not hold for and that could
   * not be stopped again, each with why.
   */
  unstopped?: Unstopped[];
  /**
   * The operator's overlay and every service it changes, where there is one: merged
   * over the project this run would start, and held to nothing lemonfiber vets.
   */
  unvetted?: Unvetted | null;
  /**
   * What is said of each monitor the outside watcher lost to the act, its history with it,
   * or would lose on a reading, or why it kept one back. Absent where it lost none.
   */
  watched?: string | null;
}

/** What one service's update came to. */
export interface UpdateApplied {
  /** What went wrong, where anything did. */
  detail?: string | null;
  /** How it ended. */
  ending: Ending;
  /** The version it was standing on before the run. */
  from: string;
  /** How it could be put back, given how it ended. */
  reversal: UpdateReversal;
  /** The service it is about. */
  service: string;
  /** The version the run was moving it to. */
  to: string;
}

/** The envelope carrying `update`. */
export interface UpdateEnvelope {
  api_version: number;
  data: StackUpdateReport;
  host?: string | null;
  job?: string | null;
  kind: "update";
}

/**
 * How a service could be put back the way it was.
 *
 * The distinction is the whole of why this is reported rather than left to be
 * worked out: pinning the previous image again is a minute's work, and restoring a
 * backup is an evening. Offering the first where only the second can succeed is
 * worse than offering nothing, because it is acted on.
 */
export type UpdateReversal = "rollback" | "restore" | Unlisted;

/**
 * Where the stack stands against the versions this build pins.
 *
 * Exactly one of these is true of a run at a time. A surface that had to say
 * "updates available, and also partly applied" would be reporting the question
 * rather than the answer.
 */
export type UpdateState = "current" | "updates-available" | "updated" | "partial" | "failed" | Unlisted;
