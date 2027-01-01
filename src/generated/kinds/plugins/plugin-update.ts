// Generated from the lemonfiber contract. Do not edit.
// Some of the shapes only `plugins` carries; `kinds/plugins` gathers them all.
// Regenerate with `npm run contract:generate`.

import type { PluginDemand } from "./expected.js";
import type { PluginInstall, PluginInstalled, PluginRemoval, PluginReproof, PluginReshipped, PluginRestored, PluginSource, PluginSubstituted } from "./plugin-installed.js";
import type { UndoReversal } from "../../shared/action.js";
import type { UpdateChange } from "../../shared/jump.js";
import type { PluginNonconforming } from "../../shared/plugin-mark.js";
import type { StackMoveTaken } from "../../shared/stack-move-taken.js";
import type { Unsettled } from "../../shared/unsettled.js";
import type { Unvetted } from "../../shared/unvetted.js";

/**
 * What is installed, and what installing one came to.
 *
 * One answer for the reading and for the verb, because they are one question: an
 * operator who has just installed something wants to see it among what they had, and
 * a rehearsal that showed only the new entry would not say what it is joining.
 */
export interface PluginInstalls {
  /**
   * What this run's reading names itself, so an answer to it can say which reading
   * it answered; nothing on the reading of what is installed, which offers nothing.
   *
   * Named part by part, so an answer refused because something moved is told which
   * part did.
   */
  agreement?: string | null;
  /**
   * What asking for one of a plugin's demand recipes came to, or nothing where none
   * was asked for.
   *
   * Boxed for the reason the install is: it carries a whole recipe, and every other
   * run's report would otherwise be as large as the one run that asks for one.
   */
  demand?: PluginDemand | null;
  /**
   * Each of lemonfiber's own guards this run moved onto its plugin after its own
   * change, or on a reading would move, for good and with no yes of its own; one it
   * could not move stays on offer and says why.
   */
  guards?: StackMoveTaken[];
  /**
   * What this run's install came to, or nothing where it only read.
   *
   * Boxed for the reason the update is: it carries a whole account, and every other
   * run's report would otherwise be as large as the one run that installs.
   */
  install?: PluginInstall | null;
  /**
   * Every plugin the record holds.
   *
   * What it holds, rather than what it would hold: a rehearsal wrote nothing, so
   * what it settled is in `install` and not here. A listing that counted it
   * would report an install that did not happen.
   */
  installed: PluginInstalled[];
  /**
   * Every answer an installed plugin's adapter gave outside its contract, kept until a
   * proof it passes clears it: the plugin fills none of those capabilities meanwhile.
   *
   * Filled on the reading of what is installed, as `substituted` is.
   */
  nonconforming?: PluginNonconforming[];
  /** What proving a plugin again came to, or nothing where nothing was proved. */
  proof?: PluginReproof | null;
  /**
   * Whether this was a rehearsal: what would have happened, with none of it done.
   *
   * Said in a field of its own so that a rehearsal is never told from the real run by
   * its wording alone.
   */
  rehearsed: boolean;
  /**
   * What this run's removal came to, or nothing where it removed nothing.
   *
   * Beside the install rather than in place of it, and never both at once: an
   * install and a removal are two verbs with two accounts, and a field that held
   * whichever happened would make a reader ask which one this was before they could
   * read it.
   */
  removal?: PluginRemoval | null;
  /**
   * Whether each installed plugin's source can still be fetched, asked now.
   *
   * Filled on the reading of what is installed and nowhere else, for the reason
   * `substituted` is: it is the one read an operator makes of what each plugin is
   * doing, and the one moment this machine asks anybody where a plugin came from. A
   * run that installs, updates or removes one leaves it empty.
   */
  sources?: PluginSource[];
  /**
   * Every capability the operator chose an installed plugin's service to fill.
   *
   * Filled on the reading of what is installed, which is the one read of what each
   * plugin is doing; a run that installs, updates or removes one leaves it empty,
   * because none of them changes a choice.
   */
  substituted?: PluginSubstituted[];
  /**
   * Whether the stack runs no proxy, so a proxied service is reached on this machine
   * alone.
   */
  unproxied?: boolean;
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
   * What this run's update came to, or nothing where it updated nothing.
   *
   * A third field rather than an install and a removal filled in together, for the
   * reason those two are apart: an update is one operation with one account.
   *
   * Boxed because it carries a whole install's account beside the reversal, and
   * every other run's report would otherwise be as large as the one run that updates.
   */
  update?: PluginUpdate | null;
  /**
   * What is said of each monitor the outside watcher lost to the act, its history with it,
   * or would lose on a reading, or why it kept one back. Absent where it lost none.
   */
  watched?: string | null;
}

/**
 * What updating a plugin came to, or would come to, as one account.
 *
 * **One account, because it is one operation.** An update is the version installed
 * going back and another coming on, and a report that gave those as a removal and an
 * install side by side would invite reading them as two things that might each have
 * happened. What an operator has to be able to read off this is which version the
 * machine is on, and there are exactly two answers: the new one, where
 * `install.recorded` is true, or the one it replaced, which `restored` says the state
 * of.
 */
export interface PluginUpdate {
  /**
   * The version the record named before this run, with what it runs where `to` carries
   * the same number.
   */
  from: string;
  /**
   * The new version's own account: what it writes, what it has to prove, what it
   * proved and what the stack's checks made of it — the same one an install gives,
   * because it is the same work. `recorded` is whether the update holds.
   */
  install: PluginInstall;
  /**
   * Every service of the installed version that stops, named before any of them
   * does.
   */
  interrupts: string[];
  /** The plugin this is about. */
  plugin: string;
  /**
   * Each starting file whose placeholders the new version changes, as the installed
   * version shipped it and as the new one ships it. The file on the machine is left as
   * it is, so this is what it was seeded from set against what the new version would
   * seed it from.
   */
  reshipped: PluginReshipped[];
  /**
   * Where the update did not hold, what putting the version it replaced back came
   * to. Absent on a rehearsal and on an update that held.
   */
  restored?: PluginRestored | null;
  /**
   * Each service whose data the new version may migrate, with whether the update can be
   * undone, until when and what that sets aside, or what leads back instead.
   */
  steps?: UpdateChange[];
  /**
   * What stopped the new version before its proofs could be asked, where something
   * did: a write that would not land, a container that would not start, or a record
   * that could not be written. A proof or a check that did not hold is in `install`.
   */
  stopped?: string | null;
  /**
   * The version this run installs, or would, with what it runs where `from` carries the
   * same number.
   */
  to: string;
  /**
   * What putting the installed version's changes back came to, or would come to.
   *
   * Where the plugin's own configuration directory holds what its service wrote, it
   * is named here as still standing, which on an update is the point: the new
   * version is started against the same directory, and an update that took it would
   * be a reinstall that lost everything the old one knew.
   */
  went_back: UndoReversal;
}

/** The envelope carrying `plugins`. */
export interface PluginsEnvelope {
  api_version: number;
  data: PluginInstalls;
  host?: string | null;
  job?: string | null;
  kind: "plugins";
}
