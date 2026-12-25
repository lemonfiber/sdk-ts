// Generated from the lemonfiber contract. Do not edit.
// The body `/api/setup/answer` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

import type { SetupHouse } from "../shared/locale.js";
import type { Protocols } from "../shared/protocols.js";
import type { Unlisted } from "../unlisted.js";

/** How much an operator wants to be told. */
export type Appetite = "problems-only" | "with-completions" | "everything" | Unlisted;

/**
 * An indexer credential the operator supplied, and whether it was proven.
 *
 * `validated` records that the live test accepted the key before this was kept, since
 * setup keeps no other. One an earlier version kept unproven carries it off, and the
 * credential inventory reports that one as kept without being proven.
 */
export interface Indexer {
  /** The API key it authenticates with. */
  key: string;
  /** The indexer's API base URL. */
  url: string;
  /**
   * Whether a live test proved the key before it was kept.
   *
   * Defaulted when it is absent, so a surface submitting an answer states only
   * what was entered; what a test decided is not a caller's to assert.
   */
  validated?: boolean;
}

/**
 * The protocol an indexer's releases are fetched over, which decides what the indexer
 * search holds it as.
 */
export type IndexerProtocol = "torrent" | "usenet" | Unlisted;

/**
 * How the operator wants their existing and downloaded media served, where they
 * want it served at all.
 */
export type Library = "none" | "container" | "host" | Unlisted;

/**
 * A Usenet provider login the operator supplied, and whether it was proven.
 *
 * Its password rides here the way the stack holds its other secrets; `validated`
 * records that the live login took before it was kept, since setup keeps no other.
 * One an earlier version kept unproven carries it off, and the credential inventory
 * reports that one as kept without being proven.
 */
export interface Provider {
  /** The provider's hostname. */
  host: string;
  /** The account password. */
  pass: string;
  /** The port it answers NNTP on. */
  port: number;
  /** Whether to connect over TLS, as it must be to carry the password. */
  tls: boolean;
  /** The account username. */
  user: string;
  /**
   * Whether a live login proved the account before it was kept.
   *
   * Defaulted when it is absent, for the same reason the indexer's is.
   */
  validated?: boolean;
}

/**
 * One answer, tagged by the step it belongs to.
 *
 * Read back as well as built, because a surface that is not in this process
 * submits one: the tag is the step, so an answer names the question it belongs
 * to rather than arriving as a field a reader has to guess the meaning of.
 */
export type SetupAnswerBody = SetupAnswerBodyHouse | SetupAnswerBodyProtocols | SetupAnswerBodyVpn | SetupAnswerBodyDataLocation | SetupAnswerBodyCredentials | SetupAnswerBodyIndexerProtocol | SetupAnswerBodyProvider | SetupAnswerBodyServiceUser | SetupAnswerBodyLibrary | SetupAnswerBodyNotifications | SetupAnswerBodyHousehold | SetupAnswerBodyAutostart;

/** Whether to start on boot. */
export interface SetupAnswerBodyAutostart {
  autostart: boolean;
}

/**
 * The indexer credential the operator settled on, or none where they entered
 * nothing.
 */
export interface SetupAnswerBodyCredentials {
  credentials: Indexer | null;
}

/** The data location. */
export interface SetupAnswerBodyDataLocation {
  "data-location": string;
}

/** The house's zone and locale, as the operator confirmed or gave them. */
export interface SetupAnswerBodyHouse {
  house: SetupHouse;
}

/** Whether the household uses it. */
export interface SetupAnswerBodyHousehold {
  household: boolean;
}

/** Whether the indexer serves Usenet or torrents. */
export interface SetupAnswerBodyIndexerProtocol {
  "indexer-protocol": IndexerProtocol;
}

/** How the library is served. */
export interface SetupAnswerBodyLibrary {
  library: Library;
}

/** How much the operator wants to be told about. */
export interface SetupAnswerBodyNotifications {
  notifications: Appetite;
}

/** The protocol choice. */
export interface SetupAnswerBodyProtocols {
  protocols: Protocols;
}

/**
 * The Usenet provider the operator settled on, or none where they entered
 * nothing.
 */
export interface SetupAnswerBodyProvider {
  provider: Provider | null;
}

/** The container user and group, or none where it is not needed. */
export interface SetupAnswerBodyServiceUser {
  "service-user": [number, number] | null;
}

/**
 * Whether a VPN carries the torrents, and where none does, that the operator
 * accepted what that means.
 */
export interface SetupAnswerBodyVpn {
  vpn: SetupVpn;
}

/** The egress guard's settings and secrets, as setup's VPN step was answered with them. */
export interface SetupGuarded {
  /**
   * Each of its secrets given, by the name the secret store holds it under, with its
   * value.
   */
  secrets?: { [key: string]: string };
  /** Each of its settings given, by name, with its value. */
  settings?: { [key: string]: string };
}

/**
 * Whether a VPN carries the torrent traffic, and where none does, that the
 * operator was told what that costs and chose to go on.
 *
 * Two states rather than a bool, because the second is not merely "no". Torrents
 * expose the home address to every peer, so going without is a decision the
 * operator has to make knowingly — and one a later run must not quietly re-ask,
 * nor a diagnosis mistake for an oversight. Recording the acceptance is what
 * makes it theirs.
 *
 * Read from what a progress file written before the egress guard's questions holds
 * too: the bare `"carrying"` reads as carrying with nothing given.
 */
export type SetupVpn = SetupVpnCarrying | SetupVpnSaid;

/** Carrying, with what was given. */
export type SetupVpnCarrying = SetupVpnCarryingCarrying;

/** A VPN carries it, through the egress guard set up with what was given. */
export interface SetupVpnCarryingCarrying {
  carrying: SetupGuarded;
}

/** Either answer, in a word. */
export type SetupVpnSaid = "carrying" | "absent" | Unlisted;
