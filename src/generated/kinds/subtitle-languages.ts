// Generated from the lemonfiber contract. Do not edit.
// The `subtitle-languages` envelope, and the shapes only `subtitle-languages` carries.
// Regenerate with `npm run contract:generate`.

/** The envelope carrying `subtitle-languages`. */
export interface SubtitleLanguagesEnvelope {
  api_version: number;
  data: SubtitleLanguagesReport;
  host?: string | null;
  job?: string | null;
  kind: "subtitle-languages";
}

/**
 * The household's subtitle languages as a member is offered them: each by its name alone,
 * most wanted first.
 */
export interface SubtitleLanguagesReport {
  /** Each language's name in English, most wanted first; empty where none is wanted. */
  languages: string[];
}
