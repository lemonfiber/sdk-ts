// Generated from the lemonfiber contract. Do not edit.
// The `subtitles` envelope, and the shapes only `subtitles` carries.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "../shared/instant.js";
import type { Proof } from "../shared/proof.js";

/** Where one episode falls in its series. */
export interface EpisodeNumbers {
  /** Its number in that season. */
  number: number;
  /** The season it is in. */
  season: number;
}

/** What a fetch came to. */
export type FetchOutcome = FetchOutcomeFetched | FetchOutcomeRehearsed | FetchOutcomeUnanswered;

/** The finder fetched. */
export interface FetchOutcomeFetched {
  /** Each subtitle placed. */
  placed: SubtitlePlacement[];
  state: "fetched";
  /** Each wanted language none was found in. */
  unfound: UnfoundSubtitle[];
}

/** A rehearsal: the fetch a real run would ask for. */
export interface FetchOutcomeRehearsed {
  state: "rehearsed";
}

/** The finder did not fetch. */
export interface FetchOutcomeUnanswered {
  state: "unanswered";
  /** Why, in the finder's words. */
  why: string;
}

/** What a fetch for one item came to. */
export interface ItemFetched {
  /** The item. */
  item: SubtitledItem;
  /** What the fetch came to. */
  outcome: FetchOutcome;
}

/** The two kinds of video a household files by resolution. */
export type MediaKind = "tv" | "movies";

/** One tracked item that lacks a wanted language. */
export interface MissingSubtitles {
  /** The item. */
  item: SubtitledItem;
  /** Each wanted language it lacks, as ISO 639-1 codes. */
  languages: string[];
}

/** One subtitle a finder placed. */
export interface SubtitlePlacement {
  /** The file beside the media it was placed in. */
  file: string;
  /** Its language, as an ISO 639-1 code. */
  language: string;
  /** The provider it came from. */
  provider: string;
}

/** One provider a subtitle finder offers, and whether it is in use. */
export interface SubtitleProviderRead {
  /** Whether it needs an account. */
  account: boolean;
  /** Whether the finder uses it. */
  in_use: boolean;
  /** Its name, as the finder names it. */
  name: string;
  /** Whether it needs a paid tier. */
  paid: boolean;
  /** Where it stands. */
  state: SubtitleProviderState;
}

/** Where a provider a subtitle finder offers stands. */
export type SubtitleProviderState = "working" | "off" | SubtitleProviderStateRateLimited | SubtitleProviderStateUnavailable | SubtitleProviderStateRefused;

/** It turned the finder away for asking too often. */
export interface SubtitleProviderStateRateLimited {
  "rate-limited": SubtitleProviderStateRateLimitedRateLimited;
}

export interface SubtitleProviderStateRateLimitedRateLimited {
  /** When it may be asked again. */
  until: Instant;
}

/** It does not take the credential the finder holds for it. */
export interface SubtitleProviderStateRefused {
  refused: SubtitleProviderStateRefusedRefused;
}

export interface SubtitleProviderStateRefusedRefused {
  /** Why, in the finder's words. */
  why: string;
}

/** It cannot be reached. */
export interface SubtitleProviderStateUnavailable {
  unavailable: SubtitleProviderStateUnavailableUnavailable;
}

export interface SubtitleProviderStateUnavailableUnavailable {
  /** Why, in the finder's words. */
  why: string;
}

/**
 * One title a curator files, named by the kind it files it as and the curator's own id
 * for it, and from minor 2 one episode of it by its season and number.
 */
export interface SubtitledItem {
  /** The one episode of it meant, from minor 2; none for the whole title. */
  episode?: EpisodeNumbers | null;
  /** The curator's own id for it. */
  id: number;
  /** The kind of video it is filed as. */
  which: MediaKind;
}

/** The envelope carrying `subtitles`. */
export interface SubtitlesEnvelope {
  api_version: number;
  data: SubtitlesReport;
  host?: string | null;
  job?: string | null;
  kind: "subtitles";
}

/** The subtitle finder, and what a subtitles command did with it. */
export interface SubtitlesReport {
  /** What each fetch asked for came to; empty where none was asked. */
  fetched?: ItemFetched[];
  /** The finder, by the service id it runs under; absent where the stack has none. */
  finder?: string | null;
  /**
   * The household's language profile: each wanted language as an ISO 639-1 code, most
   * wanted first; empty where it is unset.
   */
  languages: string[];
  /** Each item the finder tracks that lacks a wanted language. */
  missing: MissingSubtitles[];
  /** Whether the wiring is proved. */
  proof: Proof;
  /** Each provider the finder offers. */
  providers: SubtitleProviderRead[];
  /** Whether this was a rehearsal: what would have happened, with none of it done. */
  rehearsed: boolean;
  /** Where the finder stands. */
  state: SubtitlesState;
}

/** Where a subtitle finder stands. */
export type SubtitlesState = "unconfigured" | "no-profile" | "unproven" | "ready" | "fetching" | "complete" | "degraded";

/** A wanted language a fetch found no subtitle in. */
export interface UnfoundSubtitle {
  /** The language, as an ISO 639-1 code. */
  language: string;
  /** Why none was placed, in the finder's words. */
  why: string;
}
