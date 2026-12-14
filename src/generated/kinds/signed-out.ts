// Generated from the lemonfiber contract. Do not edit.
// The `signed-out` envelope, and the shapes only `signed-out` carries.
// Regenerate with `npm run contract:generate`.

/** What signing out came to. */
export interface SignedOut {
  /** Whether a session this run held was ended. */
  ended: boolean;
}

/** The envelope carrying `signed-out`. */
export interface SignedOutEnvelope {
  api_version: number;
  data: SignedOut;
  host?: string | null;
  job?: string | null;
  kind: "signed-out";
}
