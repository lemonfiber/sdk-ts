// Generated from the lemonfiber contract. Do not edit.
// The `settings` envelope, and the shapes only `settings` carries.
// Regenerate with `npm run contract:generate`.

import type { Choosable } from "../shared/choosable.js";
import type { PluginProving } from "../shared/plugin-proving.js";
import type { Wiring } from "../shared/seed-severity.js";
import type { StackMoveTaken } from "../shared/stack-move-taken.js";
import type { Unchecked } from "../shared/unchecked.js";
import type { Unsettled } from "../shared/unsettled.js";
import type { Unstopped } from "../shared/unstopped.js";
import type { Unvetted } from "../shared/unvetted.js";
import type { Waiting } from "../shared/waiting.js";
import type { Unlisted } from "../unlisted.js";

/** Whose a setting or a secret is. */
export type Owner = OwnerCore | OwnerNamespace;

/** The core's. */
export interface OwnerCore {
  of: "core";
}

/** A plugin's, or a stack service's, by its namespace. */
export interface OwnerNamespace {
  /** The namespace. */
  namespace: string;
  of: "namespace";
}

/** One service reading a setting or a secret. */
export interface Reader {
  /** What the service's manifest declares while no value is recorded. */
  default?: string | null;
  /** Whether those settings hold what it needs now. */
  met: boolean;
  /**
   * The values of other settings under which the variable is written: each setting
   * with the values it has to hold one of.
   */
  needs: { [key: string]: string[] };
  /** The service. */
  service: string;
  /**
   * The variable it is read into, `schedule` where the setting names when the service
   * runs, or `egress` where it opens hosts outside the machine to the service.
   */
  variable: string;
}

/** One reader's own default for a setting. */
export interface ReaderDefault {
  /** What its manifest declares while no value is recorded, where it declares one. */
  default?: string | null;
  /** Whether the settings it needs hold what it needs, so the variable is written. */
  met: boolean;
  /** The service. */
  service: string;
  /** The variable it is read into. */
  variable: string;
}

/** A secret the operator entered for a service waiting for it, never with its value. */
export interface SecretEntered {
  /**
   * Each claim the first start of a service it starts asked, as a seed reports one: a
   * part somebody else holds reads as refused and was left running. On a rehearsal, each
   * claim it would ask.
   */
  claimed?: Wiring[];
  /**
   * Every service held back that it releases while no running form holds it, which the
   * next start of a form holding it starts.
   */
  deferred?: string[];
  /** Whether a value is held now: false only on a rehearsal, which keeps nothing. */
  held: boolean;
  /** Each proof owed a service it starts, with what asking it came to. */
  proved: PluginProving[];
  /** Every running service that reads it, restarted to read it. */
  restarts: string[];
  /** The secret, as the settings read names it. */
  secret: string;
  /** Every service held back that it starts, having given the last thing it waited for. */
  starts: string[];
  /**
   * Every service it started that was stopped again because a proof owed it did not
   * hold.
   */
  stopped: string[];
  /**
   * Why the proofs owed the services it started could not be asked, or what they came to
   * could not be kept, where it could not.
   */
  unasked?: string | null;
  /**
   * Each part lemonfiber's record says it holds that its start left running, since who
   * holds it could not be checked, with the adapter asked and why.
   */
  unchecked?: Unchecked[];
  /**
   * Why the services it restarts or starts were not, or could not be on a reading that
   * writes nothing, where that is so.
   */
  unrestarted?: string | null;
  /**
   * Every service it started that a proof owed it did not hold for and that could not
   * be stopped again, each with why.
   */
  unstopped: Unstopped[];
  /** Whose it is. */
  whose: Owner;
}

/** Where a secret's value came from. */
export type SecretFrom = "operator" | "recipe" | "granted" | "minted" | Unlisted;

/** One secret, without its value. */
export interface SecretRead {
  /** Where its value came from, where one is held or granted. */
  from?: SecretFrom | null;
  /** Whether a value is held. */
  held: boolean;
  /** Its name. */
  name: string;
  /** Each service that reads it. */
  readers: Reader[];
  /** Whose it is. */
  whose: Owner;
}

/** A change to one or more settings, made in one act. */
export interface SettingChange {
  /** What this reading names itself, part by part. */
  agreement: string;
  /** Whether it was written. */
  applied: boolean;
  /**
   * Each claim the first start of a service it starts asked, as a seed reports one: a
   * part somebody else holds reads as refused and was left running. On a rehearsal, each
   * claim it would ask.
   */
  claimed?: Wiring[];
  /**
   * Every service held back that the change releases while no running form holds it,
   * which the next start of a form holding it starts.
   */
  deferred?: string[];
  /** Each proof owed a service it starts, with what asking it came to. */
  proved: PluginProving[];
  /** Every service whose entry the change regenerates. */
  regenerates: string[];
  /** Every running service the change restarts. */
  restarts: string[];
  /** Each setting the act moves, in name order. */
  settings: SettingMove[];
  /**
   * Every service held back that the change starts, having given the last thing it
   * waited for.
   */
  starts: string[];
  /**
   * Every service it started that was stopped again because a proof owed it did not
   * hold.
   */
  stopped: string[];
  /**
   * Why the proofs owed the services it started could not be asked, or what they came to
   * could not be kept, where it could not.
   */
  unasked?: string | null;
  /**
   * Each part lemonfiber's record says it holds that its start left running, since who
   * holds it could not be checked, with the adapter asked and why.
   */
  unchecked?: Unchecked[];
  /**
   * Why the services it restarts were not restarted, or could not be on a reading that
   * writes nothing, where that is so.
   */
  unrestarted?: string | null;
  /**
   * Every service it started that a proof owed it did not hold for and that could not
   * be stopped again, each with why.
   */
  unstopped: Unstopped[];
  /** The services held back once the change is made, each with what it waits for. */
  waiting: Waiting[];
}

/** What a setting falls back to while it holds no operator value. */
export type SettingDefault = SettingDefaultCore | SettingDefaultDeclared | SettingDefaultPerReader | SettingDefaultNone;

/** One of the core's own settings, with what the core reads while none is recorded. */
export interface SettingDefaultCore {
  of: "core";
  /** The value. */
  value: string;
}

/**
 * The one default every reader whose `needs` are met declares. Empty is empty by
 * default.
 */
export interface SettingDefaultDeclared {
  of: "declared";
  /** The value. */
  value: string;
}

/** Nothing declares one, so nothing is written for it. */
export interface SettingDefaultNone {
  of: "none";
}

/** Each reader's own, where the readers whose `needs` are met declare different ones. */
export interface SettingDefaultPerReader {
  of: "per-reader";
  /** Every reader, those whose `needs` are unmet included. */
  readers: ReaderDefault[];
}

/** One setting a change moves. */
export interface SettingMove {
  /** What moving it costs, where it costs anything. */
  consequence?: string | null;
  /**
   * What it falls back to while it holds no operator value, read with the change in
   * place.
   */
  default: SettingDefault;
  /** The setting. */
  setting: string;
  /** What it is to hold, or nothing where it is cleared. */
  value?: string | null;
  /** What it holds now. */
  was?: string | null;
}

/** One setting. */
export interface SettingRead {
  /** Every value it accepts, where its manifest declares them. */
  choices?: Choosable[] | null;
  /**
   * What the core reads while no value is recorded, for one of the core's own settings
   * that holds anything then; a service's setting has its manifest's on each reader.
   */
  default?: string | null;
  /** What it is for, where its manifest, or the core for one of its own, says. */
  description?: string | null;
  /** The environment file's key it is held under, where it is held there. */
  environment?: string | null;
  /** Its name. */
  name: string;
  /**
   * What the value recorded has its readers do, where that is worth saying: answer at any
   * address, or leave out an entry they cannot read.
   */
  note?: string | null;
  /** Each service that reads it. */
  readers: Reader[];
  /** The operator's value, where one is recorded. */
  value?: string | null;
  /** Whose it is. */
  whose: Owner;
}

/** The envelope carrying `settings`. */
export interface SettingsEnvelope {
  api_version: number;
  data: SettingsReport;
  host?: string | null;
  job?: string | null;
  kind: "settings";
}

/** Every setting and secret the stack's services read, and what changing a setting came to. */
export interface SettingsReport {
  /** The change asked for, where one was. */
  change?: SettingChange | null;
  /**
   * The secret the operator entered, where this answers one entered, never with its
   * value.
   */
  entered?: SecretEntered | null;
  /**
   * Each of lemonfiber's own guards this act moved onto its plugin after its own
   * change, or on a reading would move, for good and with no yes of its own; one it
   * could not move stays on offer and says why.
   */
  guards?: StackMoveTaken[];
  /** Whether this was a rehearsal. */
  rehearsed: boolean;
  /** Every secret a service's environment names, in name order, never with its value. */
  secrets: SecretRead[];
  /** Every setting, in name order. */
  settings: SettingRead[];
  /**
   * Each step after the act that did not come through, with why and what to do about it. The
   * act held and is not undone for it. Absent where every such step came through, where the
   * act owed none, and on a rehearsal.
   */
  unsettled?: Unsettled[];
  /**
   * The operator's overlay and every service it changes, where there is one: merged
   * over the project this run would start, and held to nothing lemonfiber vets.
   */
  unvetted?: Unvetted | null;
  /**
   * The services held back until the operator gives what they need to start, each
   * with what it waits for, as status names them.
   */
  waiting: Waiting[];
  /**
   * What is said of each monitor the outside watcher lost to the act, its history with it,
   * or would lose on a reading, or why it kept one back. Absent where it lost none.
   */
  watched?: string | null;
}
