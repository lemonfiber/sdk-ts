// Generated from the lemonfiber contract. Do not edit.
// The shapes `announce` and `cross-seed` both carry.
// Regenerate with `npm run contract:generate`.

/** Whether a credential is taken. */
export type CredentialTaken = CredentialTakenAccepted | CredentialTakenRefused;

/** It is taken. */
export interface CredentialTakenAccepted {
  state: "accepted";
}

/** It is refused. */
export interface CredentialTakenRefused {
  state: "refused";
  /** Why, in the tool's words. */
  why: string;
}
