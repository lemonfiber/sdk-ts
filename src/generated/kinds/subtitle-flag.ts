// Generated from the lemonfiber contract. Do not edit.
// The `subtitle-flag` envelope, and the shapes only `subtitle-flag` carries.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/** The envelope carrying `subtitle-flag`. */
export interface SubtitleFlagEnvelope {
  api_version: number;
  data: SubtitleFlagReport;
  host?: string | null;
  job?: string | null;
  kind: "subtitle-flag";
}

/** What a member's flag of a subtitle came to, in the household's words alone. */
export interface SubtitleFlagReport {
  /** What came of the flag. */
  flagged: SubtitleFlagging;
  /** The title or episode, by the identifier the shelf lists it under. */
  id: string;
  /**
   * The subtitle's language as the flag named it: an ISO 639-1 code, or the name of one
   * of the household's subtitle languages.
   */
  language: string;
  /** Whether this was a rehearsal: what would have happened, with none of it done. */
  rehearsed: boolean;
}

/** What came of a member's flag of a subtitle. */
export type SubtitleFlagging = "looking" | "none-placed" | Unlisted;
