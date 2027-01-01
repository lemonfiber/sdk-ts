// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle` and `update` both carry.
// Regenerate with `npm run contract:generate`.

import type { UpdateChange } from "./jump.js";
import type { PluginTaking } from "./plugin-shape.js";

/**
 * What an update of the stack brings to the copy this build pins: a part taking the place
 * of the stack's own service of its id, or, where [`Self::from`] says so, a plugin
 * installed at another copy.
 */
export interface MoveOffered {
  /**
   * Every approval its install's reading lists, each given apart from the offer, where
   * an update read its install.
   */
  approvals?: string[];
  /**
   * Each service the update moves to another version of what it runs, with what taking
   * that step means, where an update read it.
   */
  changes?: UpdateChange[];
  /**
   * The part's adapter that writes the configuration the service reads, where one does:
   * it runs only once the move is taken, so until then the service starts without what
   * that configuration holds, the credentials it reaches other services with included.
   */
  configured_by?: string | null;
  /**
   * The version installed, where the plugin is installed at another copy than the one
   * this build pins and is updated rather than moved in place, with what it runs where the
   * two carry one number and an update read it.
   */
  from?: string | null;
  /**
   * Each service of its own that taking it stops, running or not: after an update's backup,
   * once more until the new copy runs. Empty where an update did not read it.
   */
  interrupts?: string[];
  /** The plugin the bundle installs. */
  plugin: string;
  /**
   * The stack's own service it would take the place of, under the same container name,
   * configuration directory, data and names; for a plugin installed already, its first
   * service.
   */
  service: string;
  /** The lemonfiber release the installed copy came with, where one pinned it. */
  shipped_in?: string | null;
  /**
   * Every service its install has take a privileged shape, with what the shape gives,
   * where an update read its install.
   */
  taking?: PluginTaking[];
  /**
   * Why the installed copy is not trusted any more, where it was withdrawn: it is handed
   * no credential until it is updated.
   */
  withdrawn?: string | null;
}

/**
 * A part a first start could not claim, stopped again unless `unstopped` names it still
 * running.
 */
export interface Unclaimed {
  /**
   * The service speaking `owner.claim` in front of it, which was asked to claim it; none
   * where what is installed or what is held back could not be read to find it.
   */
  adapter?: string | null;
  /** The service nobody it trusts holds. */
  service: string;
  /**
   * Why it is not lemonfiber's: open still, a claim that failed, an adapter that did not
   * answer, or what would say so could not be read.
   */
  why: string;
}
