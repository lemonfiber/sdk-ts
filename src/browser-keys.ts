/**
What a browser registers its key with as a device key, and the authenticator
metadata that says where each model keeps its keys.

Spec: 20-architecture/contracts/web-api.md
*/
import { answeredAs, type Ask } from "./answered.js";
import type { Asking } from "./deadline.js";
import type { Reading } from "./envelope.js";
import type { BodyRoute, ByKind, DeviceKeysMetadataBody } from "./generated/index.js";

/**
Where a challenge a browser registers its key with is asked for.
*/
const REGISTRATION_CHALLENGE = "/api/device-keys/challenge";

/**
Where the file the FIDO Metadata Service publishes is imported.
*/
const METADATA = "/api/device-keys/metadata" satisfies BodyRoute;

/**
The calls a browser's device key needs beside registering one, which
`registerDeviceKey` does with a `webauthn` attestation and no public half. An
operator's session alone is answered.
*/
export interface BrowserKeys {
  /**
  A challenge a browser registers its key with through `WebAuthn`, good for one
  registration within a minute.
  */
  challenge(asking?: Asking): Promise<Reading<ByKind["device-challenge"]>>;

  /**
  Imports the file the FIDO Metadata Service publishes, as it was downloaded,
  with the operator's password, answered with its serial, when the next one is
  published and the device keys it revoked. Sent once.
  */
  importMetadata(
    importing: DeviceKeysMetadataBody,
    asking?: Asking,
  ): Promise<Reading<ByKind["device-key-metadata"]>>;
}

/**
The browser's device-key calls, asked for through `ask`.
*/
export function browserKeys(ask: Ask): BrowserKeys {
  return {
    challenge: async (asking = {}) =>
      answeredAs(await ask("POST", REGISTRATION_CHALLENGE, asking), "device-challenge"),
    importMetadata: async (importing, asking = {}) =>
      answeredAs(
        await ask("POST", METADATA, asking, JSON.stringify(importing)),
        "device-key-metadata",
      ),
  };
}
