// Generated from the lemonfiber contract. Do not edit.
// The shapes `/api/actions/plugin-install` and `/api/actions/plugin-update` both carry.
// Regenerate with `npm run contract:generate`.

/** Who a plugin's images are named as signed by: a key or a keyless identity. */
export type Signer = SignerPem | SignerVariant2;

/** A P-256 public key, as SPKI PEM, checked by its signature alone. */
export interface SignerPem {
  /** The key, PEM-armoured. */
  pem: string;
}

/**
 * A Sigstore keyless identity: the OIDC issuer, the certificate subject it issued
 * to, and the source repository the certificate names the build as running in.
 */
export interface SignerVariant2 {
  /** The OIDC issuer. */
  issuer: string;
  /** The source repository the certificate names, as it writes it. */
  repository: string;
  /** The subject the certificate names. */
  subject: string;
}
