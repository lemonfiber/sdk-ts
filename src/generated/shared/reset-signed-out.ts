// Generated from the lemonfiber contract. Do not edit.
// The shapes `administrator-reset` and `invitation` both carry.
// Regenerate with `npm run contract:generate`.

import type { Unlisted } from "../unlisted.js";

/** What a reset came to at one place somebody was signed in. */
export interface ResetSignedOut {
  /** Whether they are signed out there. */
  how: SignedOutHow;
  /** Where. */
  place: SignedOutOf;
  /** The same in words every surface can show. */
  said: string;
}

/** Whether a reset signed somebody out of one place. */
export type SignedOutHow = "signed-out" | "still-signed-in" | "not-known" | Unlisted;

/** A place a reset signs somebody out of. */
export type SignedOutOf = "media-server" | "lemonfiber" | "request-service" | Unlisted;
