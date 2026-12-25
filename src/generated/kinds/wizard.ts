// Generated from the lemonfiber contract. Do not edit.
// The `wizard` envelope, and the shapes only `wizard` carries.
// Regenerate with `npm run contract:generate`.

import type { Choosable } from "../shared/choosable.js";
import type { SetupHouse } from "../shared/locale.js";
import type { SetUp } from "../shared/set-up.js";
import type { SettingReport, Validation } from "../shared/setting-report.js";
import type { Unlisted } from "../unlisted.js";

/**
 * One question the VPN step asks of the service filling `network.egress-guard`.
 *
 * Asked in order. A choice offers only the values whose needs the answers before it
 * meet, and a value or a secret is asked only where its own needs are met.
 */
export type GuardQuestion = GuardQuestionChoice | GuardQuestionValue | GuardQuestionSecret;

/** One of a setting's values. */
export interface GuardQuestionChoice {
  asks: "choice";
  /** Every value it accepts, each with what it is a choice under. */
  choices: Choosable[];
  /** What it holds where it is left unanswered. */
  default?: string | null;
  /** What it is for, where its manifest says. */
  description?: string | null;
  /** The setting. */
  setting: string;
}

/** A secret, entered without being shown. */
export interface GuardQuestionSecret {
  asks: "secret";
  /** The values of settings under which it is asked. */
  needs: { [key: string]: string[] };
  /** The name the secret store holds it under. */
  secret: string;
  /** What holding it is for. */
  why: string;
}

/** A setting's value, which only the operator holds. */
export interface GuardQuestionValue {
  asks: "value";
  /** What it is for, where its manifest says. */
  description?: string | null;
  /** The values of other settings under which it is asked. */
  needs: { [key: string]: string[] };
  /** The setting. */
  setting: string;
}

/**
 * Where an in-flight or finished setup stands in its lifecycle.
 *
 * The persisted marker a later run reads to tell answers still being gathered
 * from a half-written apply. Only these four are ever written: the two states a
 * run infers instead of storing — no setup at all, and an apply that stopped
 * mid-write — are read off the world rather than trusted from a file (see
 * [`Status`]).
 */
export type Phase = "in-progress" | "reviewing" | "applying" | "applied" | Unlisted;

/**
 * Whether a walk through setup was carried out or rehearsed, written as the bare
 * `true` or `false` every other report writes its `rehearsed` as.
 *
 * Two words rather than a fourth switch on a report that already holds three, which
 * is a report somebody reads by remembering which `true` means what. On the wire it
 * is the same boolean every report carries, so a client reads one shape.
 */
export type Ran = boolean;

/**
 * What testing a data location for hardlinks found.
 *
 * Tested on the location itself where it exists, and otherwise on the deepest parent
 * that does, which is named so that a result read off a parent is never shown as the
 * location's own.
 */
export type StorageFinding = StorageFindingLinks | StorageFindingCopyOnly | StorageFindingUntested;

/** It works but cannot hardlink, so every import is a copy. */
export interface StorageFindingCopyOnly {
  found: "copy-only";
  /** The filesystem's reason, where it has one that can be named. */
  limitation?: string | null;
}

/** It hardlinks, so imports are instant and cost no extra disk. */
export interface StorageFindingLinks {
  found: "links";
  /** The parent the test ran on, where the location did not exist yet. */
  inferred_from?: string | null;
}

/** It could not be tested, with the platform's words for why. */
export interface StorageFindingUntested {
  found: "untested";
  /** Why the test could not run. */
  reason: string;
}

/** The envelope carrying `wizard`. */
export interface WizardEnvelope {
  api_version: number;
  data: WizardReport;
  host?: string | null;
  job?: string | null;
  kind: "wizard";
}

/**
 * Where a setup run stands, and what it is still asking for.
 *
 * The answer to every step of setup driven from outside this process: a surface
 * asks where the walk is, submits one answer, and is told where the walk is now.
 * Nothing here is a copy of the wizard's own state — it is read off the wizard
 * each time, so a surface cannot hold a stale one and act on it.
 *
 * **The answers themselves are never in it.** Setup gathers an indexer key and a
 * provider password, and this report is one a script can log, so it says what was
 * *decided* and never what was *entered* — the same line [`SetupReport`] holds.
 * What will be written is in `plan`, with every credential withheld exactly as
 * `config show` withholds one.
 */
export interface WizardReport {
  /** Whether that step asks a question, as opposed to only informing. */
  asks: boolean;
  /** The step the operator is on. */
  at: WizardStep;
  /**
   * What the VPN step asks of the egress guard where one carries the torrents, in the
   * order it asks it: empty where nothing fills the guard or it asks nothing.
   */
  guard: GuardQuestion[];
  /**
   * The house's zone and locale: the ones the operator confirmed or gave, or the ones
   * proposed from the host's where none are yet.
   */
  house: SetupHouse;
  /**
   * Whether this machine has setup left to do. False once configuration
   * exists and nothing is part-way through, which is when a surface directs
   * the operator to reconfiguration instead of asking the first question again.
   */
  offered: boolean;
  /**
   * Where this run stands in its lifecycle. `applying` read back here means an
   * apply stopped part-way, because an apply that is still running is one this
   * answer is waiting on.
   */
  phase: Phase;
  /**
   * What applying will write, in the order it will be written, with any value
   * nobody has argued for showing withheld.
   */
  plan: SettingReport[];
  /**
   * What proving the credential just given came to, where one was given.
   *
   * Setup tests an indexer key and a Usenet login against their live services as
   * they are entered, and this is what the service answered — never what was
   * entered. One the service refused, or that nothing answered for, is refused
   * rather than kept, so a kept one was accepted. Absent for every other answer, and
   * for a step that gave none.
   */
  proof?: Validation | null;
  /** Whether every applicable question is answered, so the plan can be applied. */
  ready_for_review: boolean;
  /**
   * Whether this was a rehearsal: what would have happened, with none of it done.
   *
   * Said in a field of its own so that a rehearsal is never told from the real run by
   * its wording alone.
   */
  rehearsed: Ran;
  /**
   * Whether this stack is set up: a previous run left setup part-way, nothing is
   * configured and no setup has begun, or it is configured.
   */
  setup: SetUp;
  /**
   * What testing the data location just given found, where one was given.
   *
   * Absent for every other answer. A location that does not hardlink is still kept,
   * because whether to use it anyway is the operator's to decide once they have read
   * this.
   */
  storage?: StorageFinding | null;
  /**
   * Every question that applies on this machine and has no answer yet, in the
   * order they are put.
   */
  unanswered: WizardStep[];
  /**
   * What an apply that stopped part-way had already written, each said plainly.
   *
   * The partial state a recovery is chosen about, so whoever chooses has seen it.
   * Empty for every other phase, and empty too for an apply that stopped before
   * it wrote anything.
   */
  written: string[];
}

/**
 * A step of setup, in the order the operator meets it.
 *
 * Some steps only inform (they detect and state, and the operator acknowledges);
 * others ask a question whose answer the wizard records. The apply-and-onward
 * steps — writing config, pulling images, wiring services — are not modelled
 * here yet: they arrive with the features they drive, and this machine covers
 * the read-only phase that precedes them.
 */
export type WizardStep = "welcome" | "preflight" | "prerequisites" | "protocols" | "vpn" | "data-location" | "credentials" | "indexer-protocol" | "provider" | "service-user" | "library" | "household" | "notifications" | "autostart" | "review" | Unlisted;
