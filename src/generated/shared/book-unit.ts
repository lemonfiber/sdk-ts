// Generated from the lemonfiber contract. Do not edit.
// The shapes `history`, `plugins` and `undo` all carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/** What a member asks a curator of books for. */
export type BookUnit = "book" | "author" | "series" | Unlisted;

/** What a member asks a curator of music for. */
export type MusicUnit = "album" | "artist" | Unlisted;

/** What became of the files a curator was asked to delete. */
export type UndoDeleted = UndoDeletedGone | UndoDeletedKept | UndoDeletedUnread;

/** None stands where they were. */
export interface UndoDeletedGone {
  outcome: "gone";
}

/** Some still stand where they were. */
export interface UndoDeletedKept {
  /** How large they are together, in bytes. */
  bytes: number;
  /** How many. */
  files: number;
  outcome: "kept";
}

/** Whether they are gone could not be read. */
export interface UndoDeletedUnread {
  outcome: "unread";
  /** Why not. */
  why: string;
}

/** One title whose files putting a run back deletes. */
export interface UndoDeleting {
  /** What became of them, once the curator was asked; left out before that. */
  became?: UndoDeleted | null;
  /** How large they were together, in bytes, or null where that is not known. */
  bytes?: number | null;
  /** How many files stood for it before, or null where that is not known. */
  files?: number | null;
  /** The curator's reference for it. */
  reference: string;
  /** The curator asked to delete them. */
  target: string;
  /** What it is called. */
  title: string;
  /** Why there is no number of files; left out where there is one. */
  uncounted?: string | null;
  /** What the title is. */
  unit: Unit;
}

/** What one ask is for, within its medium. */
export type Unit = UnitMusic | UnitBooks;

/** A book, a whole author or a series. */
export interface UnitBooks {
  medium: "books";
  unit: BookUnit;
}

/** An album or a whole artist. */
export interface UnitMusic {
  medium: "music";
  unit: MusicUnit;
}
