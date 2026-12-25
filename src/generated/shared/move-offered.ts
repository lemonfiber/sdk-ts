// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle` and `update` both carry.
// Regenerate with `npm run contract:generate`.

import type { PluginTaking } from "./plugin-shape.js";

/**
 * A move in place the bundle offers: the plugin and the stack's own service of its id it
 * would take the place of.
 */
export interface MoveOffered {
  /**
   * Every approval its install's reading lists, each given apart from the offer, where
   * an update read its install.
   */
  approvals?: string[];
  /**
   * The part's adapter that writes the configuration the service reads, where one does:
   * it runs only once the move is taken, so until then the service starts without what
   * that configuration holds, the credentials it reaches other services with included.
   */
  configured_by?: string | null;
  /** The plugin the bundle installs. */
  plugin: string;
  /**
   * The stack's own service it would take the place of, under the same container name,
   * configuration directory, data and names.
   */
  service: string;
  /**
   * Every service its install has take a privileged shape, with what the shape gives,
   * where an update read its install.
   */
  taking?: PluginTaking[];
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
