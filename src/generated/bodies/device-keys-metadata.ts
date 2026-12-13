// Generated from the lemonfiber contract. Do not edit.
// The body `/api/device-keys/metadata` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

/** What an import of authenticator metadata is asked with. */
export interface DeviceKeysMetadataBody {
  /** The file the FIDO Alliance's Metadata Service publishes, as it was downloaded. */
  metadata: string;
  /** The operator's password, given again. */
  password: string;
}
