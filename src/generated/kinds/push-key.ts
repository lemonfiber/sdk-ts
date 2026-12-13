// Generated from the lemonfiber contract. Do not edit.
// The `push-key` envelope, and the shapes only `push-key` carries.
// Regenerate with `npm run contract:generate`.

/** The public half of the key pair every wake this stack sends is signed with. */
export interface PushKey {
  /** An uncompressed P-256 point, in base64url, as a browser subscribes with it. */
  public_key: string;
}

/** The envelope carrying `push-key`. */
export interface PushKeyEnvelope {
  api_version: number;
  data: PushKey;
  host?: string | null;
  job?: string | null;
  kind: "push-key";
}
