// Generated from the lemonfiber contract. Do not edit.
// The `announce` envelope, and the shapes only `announce` carries.
// Regenerate with `npm run contract:generate`.

import type { CredentialTaken } from "../shared/credential-taken.js";
import type { Instant } from "../shared/instant.js";
import type { Proof } from "../shared/proof.js";
import type { Unlisted } from "../unlisted.js";

/** One announce channel. */
export interface AnnounceChannel {
  /** When it last delivered a line, or none. */
  last_line?: Instant | null;
  /** Its name. */
  name: string;
  /** The network it is on. */
  network: string;
  /** Whether it is connected. */
  state: AnnounceChannelState;
  /** The tracker it announces. */
  tracker: string;
}

/** Whether an announce channel is connected. */
export type AnnounceChannelState = "connected" | "disconnected" | Unlisted;

/** One download destination's credential. */
export interface AnnounceDestination {
  /** Whether its credential is taken. */
  credential: CredentialTaken;
  /** The destination, as the watcher names it. */
  name: string;
}

/** The envelope carrying `announce`. */
export interface AnnounceEnvelope {
  api_version: number;
  data: AnnounceReport;
  host?: string | null;
  job?: string | null;
  kind: "announce";
}

/** Announce-driven grabbing, and what an announce command did with it. */
export interface AnnounceReport {
  /** Each announce channel. */
  channels: AnnounceChannel[];
  /** Each download destination's credential. */
  destinations: AnnounceDestination[];
  /** Each filter, and whether it is silent. */
  filters: FilterRead[];
  /** Each match held. */
  held: HeldMatch[];
  /** Whether the wiring is proved. */
  proof: Proof;
  /** Whether this was a rehearsal: what would have happened, with none of it done. */
  rehearsed: boolean;
  /** What reading the filters again came to; absent where it was not asked. */
  reloaded?: Reloaded | null;
  /** The decision a replay came to; absent where none was asked. */
  replayed?: Replayed | null;
  /** Where it stands. */
  state: AnnounceState;
  /** How many lines were recorded unparsed and skipped. */
  unparsed: number;
  /** The watcher, by the service id it runs under. */
  watcher: string;
}

/** Where announce-driven grabbing stands. */
export type AnnounceState = "unproven" | "ready" | "watching" | "holding" | "degraded" | "disconnected" | Unlisted;

/** Why one filter did not catch a line. */
export interface AnnounceUncaught {
  /** The filter. */
  filter: string;
  /** Why, in the watcher's words. */
  why: string;
}

/** One filter, as the operator reads it. */
export interface FilterRead {
  /** Its cap, or none. */
  cap?: GrabCap | null;
  /** Whether it holds at its cap. */
  capped: boolean;
  /** The destination it delivers to, as the watcher names it. */
  destination: string;
  /** Whether it is enabled. */
  enabled: boolean;
  /** The grabs inside the window now. */
  grabs: number;
  /** When it last matched, or none. */
  last_matched?: Instant | null;
  /** Its name. */
  name: string;
  /** Whether it is enabled and matched nothing over the silence window. */
  silent: boolean;
}

/** A filter's cap: so many grabs inside a window. */
export interface GrabCap {
  /** The grabs allowed inside the window. */
  grabs: number;
  /** The window's length, in seconds. */
  window: number;
}

/** Why a match is held. */
export type HeldBecause = HeldBecauseCapped | HeldBecauseUnanswered;

/** Its filter holds at its cap. */
export interface HeldBecauseCapped {
  state: "capped";
}

/** Its destination did not answer. */
export interface HeldBecauseUnanswered {
  /** The destination. */
  destination: string;
  state: "unanswered";
  /** Why, in the watcher's words. */
  why: string;
}

/** One match held. */
export interface HeldMatch {
  /** Why it is held. */
  because: HeldBecause;
  /** The filter that matched it. */
  filter: string;
  /** The release. */
  release: string;
}

/** What reading an announce watcher's filters again came to. */
export type Reloaded = ReloadedLoaded | ReloadedUnanswered;

/** It read them, loading this many. */
export interface ReloadedLoaded {
  /** How many filters it loaded. */
  filters: number;
  state: "loaded";
}

/** It did not read them. */
export interface ReloadedUnanswered {
  state: "unanswered";
  /** Why, in the watcher's words. */
  why: string;
}

/** The decision a replayed announce line came to, nothing grabbed. */
export type Replayed = ReplayedCaught | ReplayedUncaught | ReplayedUnparsed | ReplayedUnsupported | ReplayedUnanswered;

/** One filter caught it. */
export interface ReplayedCaught {
  /** The filter. */
  filter: string;
  state: "caught";
}

/** The watcher did not decide it. */
export interface ReplayedUnanswered {
  state: "unanswered";
  /** Why, in the watcher's words. */
  why: string;
}

/** No filter caught it. */
export interface ReplayedUncaught {
  /** Why each did not. */
  filters: AnnounceUncaught[];
  state: "uncaught";
}

/** The line could not be read. */
export interface ReplayedUnparsed {
  state: "unparsed";
}

/** The watcher cannot decide a line without grabbing it, so none was decided. */
export interface ReplayedUnsupported {
  state: "unsupported";
  /** Why, in the watcher's words. */
  why: string;
}
