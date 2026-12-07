// Generated from the lemonfiber contract. Do not edit.
// The `approval` envelope, and the shapes only `approval` carries.
// Regenerate with `npm run contract:generate`.

/** The envelope carrying `approval`. */
export interface ApprovalEnvelope {
  api_version: number;
  data: ApprovalReport;
  host?: string | null;
  job?: string | null;
  kind: "approval";
}

/**
 * What a member's approval of the code another device shows came to, in the household's
 * words alone: never the code, a token or a session.
 */
export interface ApprovalReport {
  /** Whether the device may play now on the member's own account. */
  approved: boolean;
  /** Whether this was a rehearsal: what would have happened, with none of it done. */
  rehearsed: boolean;
}
