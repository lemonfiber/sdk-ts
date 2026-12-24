// Generated from the lemonfiber contract. Do not edit.
// The shapes `askable`, `askable-kinds`, `asked`, `dashboard`, `household` and `news-items` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/**
 * What kind of title a curator files, a member asks for and a media server holds: a
 * series, a film, music, books, a comic, an audiobook or a podcast.
 */
export type TitleKind = "tv" | "movies" | "music" | "books" | "comics" | "audiobooks" | "podcasts" | Unlisted;

/** What one title of music or books is, within its kind. */
export type TitleUnit = "album" | "artist" | "book" | "author" | "series" | Unlisted;
