// Generated from the lemonfiber contract. Do not edit.
// The shapes `config` and `credentials` both carry.
// Regenerate with `npm run contract:generate`.

/** How far a rotation reached one consumer. */
export type CredentialReach = CredentialReachUpdated | CredentialReachPending | CredentialReachFailed;

/**
 * It could not be updated. Named rather than dropped, because a consumer left
 * holding the old value is the failure this list exists to surface.
 */
export interface CredentialReachFailed {
  /** Why it could not be. */
  detail: string;
  reach: "failed";
}

/**
 * It will hold the replacement once one more thing happens, and that thing is
 * named. A consumer reading the value out of a container's environment has it
 * fixed at the moment the container was created, so recording a new one is
 * only half of reaching it.
 */
export interface CredentialReachPending {
  /** What still has to happen, written as the command that does it. */
  detail: string;
  reach: "pending";
}

/** It now holds the replacement. */
export interface CredentialReachUpdated {
  reach: "updated";
}

/** One consumer, and how far the rotation reached it. */
export interface Propagation {
  /** What authenticates with the credential. */
  consumer: string;
  /** How far the rotation reached it. */
  reach: CredentialReach;
}
