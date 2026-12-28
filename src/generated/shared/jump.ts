// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle` and `update` both carry.
// Regenerate with `npm run contract:generate`.

import type { PluginTaking } from "./plugin-shape.js";
import type { Unlisted } from "../unlisted.js";

/**
 * How large a step from one version to another is.
 *
 * Named after the part of the version that moved rather than after a size, because
 * that is the fact an operator weighs: a first-number change is where a project puts
 * the work that breaks configurations, and the two behind it are where it puts the
 * work that does not.
 */
export type Jump = "major" | "minor" | "patch" | "untellable" | Unlisted;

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
   * this build pins and is updated rather than moved in place.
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

/** What updating one service would change. */
export interface UpdateChange {
  /** What the step means, in the words an operator decides on. */
  because: string;
  /** The version it is standing on now. */
  current: string;
  /** Whether taking it is a step nothing walks back. */
  irreversible: boolean;
  /** How large the step between them is. */
  jump: Jump;
  /** Whether lemonfiber refuses to take it at all. */
  refused: boolean;
  /** The service, by its manifest id, which is also its Compose service name. */
  service: string;
  /** The version this build pins for it. */
  target: string;
}
