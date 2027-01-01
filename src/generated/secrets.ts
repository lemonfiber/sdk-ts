// Generated from the lemonfiber contract. Do not edit.
// Every value the contract marks secret, by where it is held.
// Regenerate with `npm run contract:generate`.

/**
 * Where a value may hold one the contract marks secret: the declaration it is, by name;
 * each item or value of a list or a map; or an object's fields, each secret or reaching one.
 */
export type SecretReach =
  | string
  | { readonly each: readonly SecretReach[] }
  | { readonly fields: { readonly [key: string]: true | readonly SecretReach[] } };

/** Where every kind's envelope, every route's body and every declaration holds a value the contract marks secret. */
export interface Secrets {
  readonly kinds: { readonly [kind: string]: readonly SecretReach[] };
  readonly bodies: { readonly [route: string]: readonly SecretReach[] };
  readonly shapes: { readonly [name: string]: readonly SecretReach[] };
}

/** Every value the contract marks secret, by where it is held; a kind, body or declaration holding none is absent. */
export const SECRETS: Secrets = {
  kinds: {
    "administrator-reset": ["AdministratorResetEnvelope"],
    "admission": ["AdmissionEnvelope"],
    "grant": ["GrantEnvelope"],
    "invitation": ["InvitationEnvelope"],
    "key-claim": ["KeyClaimEnvelope"],
    "minted-key": ["MintedKeyEnvelope"],
    "play": ["PlayEnvelope"],
    "sign-in-code": ["SignInCodeEnvelope"],
    "tuned": ["TunedEnvelope"],
  },
  bodies: {
    "/api/actions/companion-certificate": ["ActionsCompanionCertificateBody"],
    "/api/actions/config-set": ["ActionsConfigSetBody"],
    "/api/actions/device-approve": ["ActionsDeviceApproveBody"],
    "/api/actions/play": ["ActionsPlayBody"],
    "/api/actions/plugin-install": ["ActionsPluginInstallBody"],
    "/api/actions/plugin-run": ["ActionsPluginRunBody"],
    "/api/actions/plugin-update": ["ActionsPluginUpdateBody"],
    "/api/actions/settings-secret": ["ActionsSettingsSecretBody"],
    "/api/device-keys": ["DeviceKeysBody"],
    "/api/device-keys/metadata": ["DeviceKeysMetadataBody"],
    "/api/keys": ["KeysBody"],
    "/api/keys/claim": ["KeysClaimBody"],
    "/api/push-endpoints": ["PushEndpointsBody"],
    "/api/session": ["SessionBody"],
    "/api/session/code": ["SessionCodeBody"],
    "/api/setup/answer": ["SetupAnswerBody"],
  },
  shapes: {
    "ActionsCompanionCertificateBody": [{"fields":{"password":true}}],
    "ActionsConfigSetBody": [{"fields":{"value":true}}],
    "ActionsDeviceApproveBody": [{"fields":{"code":true}}],
    "ActionsPlayBody": [{"fields":{"pass":true}}],
    "ActionsPluginInstallBody": [{"fields":{"inputs":true}}],
    "ActionsPluginRunBody": [{"fields":{"inputs":true}}],
    "ActionsPluginUpdateBody": [{"fields":{"inputs":true}}],
    "ActionsSettingsSecretBody": [{"fields":{"value":true}}],
    "AdministratorReset": [{"fields":{"password":true}}],
    "AdministratorResetEnvelope": [{"fields":{"data":["AdministratorReset"]}}],
    "AdmissionEnvelope": [{"fields":{"data":["Admitted"]}}],
    "Admitted": [{"fields":{"token":true}}],
    "DeviceKeysBody": [{"fields":{"password":true}}],
    "DeviceKeysMetadataBody": [{"fields":{"password":true}}],
    "GrantEnvelope": [{"fields":{"data":["GrantReport"]}}],
    "GrantReport": [{"fields":{"token":true}}],
    "Indexer": [{"fields":{"key":true}}],
    "Invitation": [{"fields":{"code":true,"join":true,"link":true}}],
    "InvitationEnvelope": [{"fields":{"data":["Invitation"]}}],
    "KeyClaim": [{"fields":{"link":true}}],
    "KeyClaimEnvelope": [{"fields":{"data":["KeyClaim"]}}],
    "KeysBody": [{"fields":{"password":true}}],
    "KeysClaimBody": [{"fields":{"claim":true}}],
    "MintedKey": [{"fields":{"secret":true}}],
    "MintedKeyEnvelope": [{"fields":{"data":["MintedKey"]}}],
    "PlayEnvelope": [{"fields":{"data":["PlayReport"]}}],
    "PlayReport": [{"fields":{"stream_from":true}}],
    "Provider": [{"fields":{"pass":true}}],
    "PushEndpointsBody": [{"fields":{"auth":true}}],
    "SessionBody": [{"fields":{"claim":true,"password":true}}],
    "SessionCodeBody": [{"fields":{"waiting":true}}],
    "SetupAnswerBody": ["SetupAnswerBodyVpn","SetupAnswerBodyCredentials","SetupAnswerBodyProvider"],
    "SetupAnswerBodyCredentials": [{"fields":{"credentials":["Indexer"]}}],
    "SetupAnswerBodyProvider": [{"fields":{"provider":["Provider"]}}],
    "SetupAnswerBodyVpn": [{"fields":{"vpn":["SetupVpn"]}}],
    "SetupGuarded": [{"fields":{"secrets":true}}],
    "SetupVpn": ["SetupVpnCarrying"],
    "SetupVpnCarrying": ["SetupVpnCarryingCarrying"],
    "SetupVpnCarryingCarrying": [{"fields":{"carrying":["SetupGuarded"]}}],
    "SignInCode": [{"fields":{"code":true,"waiting":true}}],
    "SignInCodeEnvelope": [{"fields":{"data":["SignInCode"]}}],
    "TunedEnvelope": [{"fields":{"data":["TunedReport"]}}],
    "TunedReport": [{"fields":{"direct":true,"transcoded":true}}],
  },
};
