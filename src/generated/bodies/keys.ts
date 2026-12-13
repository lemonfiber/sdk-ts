// Generated from the lemonfiber contract. Do not edit.
// The body `/api/keys` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** A browser's assertion, as a mint carries it. */
export interface DeviceKeyAssertion {
  /** The authenticator data, in base64url. */
  authenticator_data: string;
  /** The client data, as the browser wrote it, in base64url. */
  client_data: string;
  /**
   * ECDSA P-256 over SHA-256, in DER, in base64url, of the authenticator data followed
   * by the SHA-256 of the client data.
   */
  signature: string;
}

/** What a mint is asked with. */
export interface KeysBody {
  /**
   * From a browser, in place of `signature`: its `WebAuthn` assertion, made at the
   * console with the SHA-256 of those same lines as the challenge the browser is
   * handed, so the client data carries that digest in base64url.
   */
  assertion?: DeviceKeyAssertion | null;
  /** The challenge the core issued for this device key, as it was handed over. */
  challenge?: string | null;
  /**
   * Whether to mint it as a claim: the reply carries the link a program collects it
   * with, once, within ten minutes, and no secret.
   */
  claim?: boolean;
  /** The name of the device key whose signature stands in for the password. */
  device?: string | null;
  /** What to call it. */
  name: string;
  /**
   * The operator's password, given again; or, from a phone, nothing, and the three
   * fields that prove the operator with a device key in its place.
   */
  password?: string | null;
  /** What it is for: `home-assistant`, `mcp` or `other`. */
  purpose: string;
  /** What it admits: `read`, `act` or `member:<account>`. */
  scope: string;
  /**
   * ECDSA P-256 over SHA-256, in DER, in base64url, of the UTF-8 lines
   * `lemonfiber-mint/1`, the challenge, the name, the scope, the purpose and `claim` or
   * `key`, each ended by a line feed.
   */
  signature?: string | null;
}
