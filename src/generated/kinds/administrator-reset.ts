// Generated from the lemonfiber contract. Do not edit.
// The `administrator-reset` envelope, and the shapes only `administrator-reset` carries.
// Regenerate with `npm run contract:generate`.

import type { ResetSignedOut } from "../shared/reset-signed-out.js";

/**
 * What resetting another administrator of the media server came to. Answered on the command
 * line alone.
 */
export interface AdministratorReset {
  /** Whose account. */
  name: string;
  /** Their new password, to pass on: it is not shown again. Absent on a rehearsal. */
  password?: OncePassword | null;
  /** Whether this is what would come of it, nothing having been changed. */
  rehearsed: boolean;
  /**
   * Whether this gave the account the administrator's right back, which an earlier reset
   * that was cut off had left owing.
   */
  restored: boolean;
  /** Where they were signed out and where not. */
  signed_out: ResetSignedOut[];
}

/** The envelope carrying `administrator-reset`. */
export interface AdministratorResetEnvelope {
  api_version: number;
  data: AdministratorReset;
  host?: string | null;
  job?: string | null;
  kind: "administrator-reset";
}

/**
 * A password shown once: to the operator, in the answer to the command that set it.
 *
 * It has no `Debug` that prints it, and nothing here writes it anywhere.
 */
export type OncePassword = string;
