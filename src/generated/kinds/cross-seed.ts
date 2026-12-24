// Generated from the lemonfiber contract. Do not edit.
// The `cross-seed` envelope, and the shapes only `cross-seed` carries.
// Regenerate with `npm run contract:generate`.

import type { CredentialTaken } from "../shared/credential-taken.js";
import type { Instant } from "../shared/instant.js";
import type { Proof } from "../shared/proof.js";
import type { Unlisted } from "../unlisted.js";

/** Whether the torrent client takes the cross-seed tool's credential. */
export type ClientStanding = ClientStandingAccepted | ClientStandingHalted;

/** It does. */
export interface ClientStandingAccepted {
  state: "accepted";
}

/** It does not, and nothing is added until it does. */
export interface ClientStandingHalted {
  state: "halted";
  /** Why, in the tool's words. */
  why: string;
}

/** The envelope carrying `cross-seed`. */
export interface CrossSeedEnvelope {
  api_version: number;
  data: CrossSeedReport;
  host?: string | null;
  job?: string | null;
  kind: "cross-seed";
}

/** One indexer a pass asked. */
export interface CrossSeedIndexer {
  /** How it answered. */
  answered: IndexerAnswered;
  /** The indexer, as the tool names it. */
  name: string;
}

/** How a link was formed. */
export type CrossSeedLink = "hardlink" | "symlink" | Unlisted;

/** One match a pass decided. */
export interface CrossSeedMatch {
  /** What was decided. */
  decision: MatchDecision;
  /** The tracker the match is on. */
  tracker: string;
}

/** The last pass, or the one running. */
export interface CrossSeedPass {
  /** Whether it was a dry run. */
  dry_run: boolean;
  /** When it ended, or none while it runs. */
  ended?: Instant | null;
  /** Each indexer it asked. */
  indexers: CrossSeedIndexer[];
  /** When it started. */
  started: Instant;
}

/** Cross-seeding, and what a cross-seed command did with it. */
export interface CrossSeedReport {
  /** Whether the torrent client takes the tool's credential. */
  client: ClientStanding;
  /** Each indexer's credential. */
  indexers: IndexerCredential[];
  /** Each local item that pass matched, and what it decided for each match. */
  items: MatchedItem[];
  /** The last pass, or the one running; absent where none has run. */
  pass?: CrossSeedPass | null;
  /** Whether the wiring is proved. */
  proof: Proof;
  /** Whether this was a rehearsal: a pass asked adds nothing, and answers what it would. */
  rehearsed: boolean;
  /** What asking a pass came to; absent where none was asked. */
  searched?: Searched | null;
  /** Where it stands. */
  state: CrossSeedState;
  /** The tool, by the service id it runs under. */
  tool: string;
}

/** Where cross-seeding stands. */
export type CrossSeedState = "unproven" | "ready" | "searching" | "seeding" | "degraded" | "no-match" | Unlisted;

/** How one indexer answered a pass. */
export type IndexerAnswered = IndexerAnsweredAnswered | IndexerAnsweredFailed;

/** It answered every search the pass asked of it. */
export interface IndexerAnsweredAnswered {
  state: "answered";
}

/** It failed during the pass, which went on with the others. */
export interface IndexerAnsweredFailed {
  state: "failed";
  /** Why, in the tool's words. */
  why: string;
}

/** One indexer's credential. */
export interface IndexerCredential {
  /** Whether it is taken. */
  credential: CredentialTaken;
  /** The indexer, as the tool names it. */
  name: string;
}

/** What a pass decided for one match. */
export type MatchDecision = MatchDecisionAdded | MatchDecisionWouldAdd | MatchDecisionNearMiss | MatchDecisionPartial | MatchDecisionSkipped | MatchDecisionRefused;

/** Added to the torrent client, seeding from the files on disk. */
export interface MatchDecisionAdded {
  /** How. */
  kind: CrossSeedLink;
  /** The link it formed. */
  link: string;
  state: "added";
}

/** The layout differs, as an enclosing folder on one side only does. */
export interface MatchDecisionNearMiss {
  /** The difference, in the tool's words. */
  difference: string;
  state: "near-miss";
}

/** Only part of the data matches. */
export interface MatchDecisionPartial {
  /** Each piece the household does not hold. */
  missing: string[];
  state: "partial";
}

/** Refused, because the source and the link are not on one filesystem. */
export interface MatchDecisionRefused {
  /** Where the link would have formed. */
  link: string;
  /** The source. */
  source: string;
  state: "refused";
}

/** Left alone. */
export interface MatchDecisionSkipped {
  state: "skipped";
  /** The exclusion, or the tracker it already seeds on, in the tool's words. */
  why: string;
}

/** What a dry run would add. */
export interface MatchDecisionWouldAdd {
  state: "would-add";
}

/** One local item a pass matched, and each match. */
export interface MatchedItem {
  /** The item, as the torrent client names it. */
  item: string;
  /** Each match. */
  matches: CrossSeedMatch[];
}

/** What asking a cross-seed pass came to. */
export type Searched = SearchedStarted | SearchedBusy | SearchedUnanswered;

/** A pass was already running, so none started. */
export interface SearchedBusy {
  state: "busy";
}

/** A pass started. */
export interface SearchedStarted {
  state: "started";
}

/** The tool did not start one. */
export interface SearchedUnanswered {
  state: "unanswered";
  /** Why, in the tool's words. */
  why: string;
}
