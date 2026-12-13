// Generated from the lemonfiber contract. Do not edit.
// The `certificate` envelope, and the shapes only `certificate` carries.
// Regenerate with `npm run contract:generate`.

import type { Pairing } from "../shared/pairing.js";

/** The envelope carrying `certificate`. */
export interface CertificateEnvelope {
  api_version: number;
  data: CertificateReport;
  host?: string | null;
  job?: string | null;
  kind: "certificate";
}

/** What reading or answering a replacement of the certificate came to. */
export interface CertificateReport {
  /** What replacing it means for a browser reaching a surface over it. */
  browsers: string;
  /** That fingerprint in the short form a person compares with what a phone shows. */
  compare?: string | null;
  /** What replacing it means for every phone already paired. */
  consequence: string;
  /**
   * The device keys standing, by name: phones that prove the operator, each of which
   * is paired again. Nothing where they could not be read.
   */
  device_keys?: string[] | null;
  /**
   * The certificate a phone pins: the new one where it was replaced, the one presented
   * now where it was not, and nothing where none is kept or what is kept cannot be
   * read. SHA-256 over its DER encoding, in lower-case hex.
   */
  fingerprint?: string | null;
  /**
   * What answering this reading carries, with the operator password, to replace it.
   * Nothing once it was replaced.
   */
  offer?: string | null;
  /**
   * The pairing material for the new certificate, which a phone is paired again
   * with. Nothing until it was replaced, or where none can be made.
   */
  pairing?: Pairing | null;
  /**
   * The push endpoints registered, by name, each on a phone that is paired again.
   * Nothing where they could not be read.
   */
  push_endpoints?: string[] | null;
  /**
   * Whether this was a rehearsal: what would have happened, with none of it done.
   *
   * Said in a field of its own so that a rehearsal is never told from the real run by
   * its wording alone.
   */
  rehearsed: boolean;
  /**
   * Whether it was replaced. Read without an offer, it is not, and what replacing it
   * costs is what is said.
   */
  replaced: boolean;
  /** Why no pairing material could be made for the new certificate, where none could. */
  unpaired?: string | null;
}
