// Generated from the lemonfiber contract. Do not edit.
// The `standing` envelope, and the shapes only `standing` carries.
// Regenerate with `npm run contract:generate`.

import type { MemberAct } from "../shared/member-act.js";
import type { Unlisted } from "../unlisted.js";

/**
 * The origin a browser plays a title from, as a content security policy names it:
 * its scheme, host and port alone.
 */
export type PlayOrigin = string;

/** What the web API composes its routes and its answers from. */
export interface StackStanding {
  /** Whether household members may mint keys for themselves. */
  members_mint: boolean;
  /**
   * The origin a browser plays a title from, which the page's policy allows, where
   * the core knows one: built from the stack's front door, never from a request.
   */
  plays_from?: PlayOrigin | null;
  /**
   * Each operation a command asks that its contract gained after its first minor and
   * the service asked for it declares, as `capability@major/operation`.
   */
  reaches: string[];
  /**
   * The stack's own identifier, the one pairing material carries; absent where this
   * machine has nowhere to keep one.
   */
  stack?: string | null;
  /**
   * Each of a household member's own acts a service carrying a mark stalls, by the core
   * capability it fills, until the mark is cleared.
   */
  stalled: MemberAct[];
  /**
   * Each setting that is off on this machine and without which a command is refused or
   * a household member's browser is not woken.
   */
  switched_off: string[];
  /** Whether a way to be told is configured. */
  told: boolean;
  /**
   * Each action this machine is not set up for, and why: read where the standing is
   * asked for with it, and empty otherwise.
   */
  unready?: Unready[];
  /** Whether a phone's push endpoint is waiting to be woken. */
  waiting: boolean;
}

/** The envelope carrying `standing`. */
export interface StandingEnvelope {
  api_version: number;
  data: StackStanding;
  host?: string | null;
  job?: string | null;
  kind: "standing";
}

/** An action this machine is not set up for. */
export interface Unready {
  /** Which it is. */
  action: Unserved;
  /** Why, as the operator is told it. */
  said: string;
}

/** An action a surface offers only where the machine is set up for it. */
export type Unserved = "play" | "invite" | Unlisted;
