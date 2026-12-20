// Generated from the lemonfiber contract. Do not edit.
// Every route that takes a body, and the type of the body each takes.
// Regenerate with `npm run contract:generate`.

import type { ActionsAcceptBody, ActionsAdoptBody, ActionsAnnounceProveBody, ActionsAnnounceReloadBody, ActionsAnnounceReplayBody, ActionsAskBody, ActionsBackupBody, ActionsBandwidthBody, ActionsCleanupApplyBody, ActionsCleanupPlanBody, ActionsCleanupProveBody, ActionsCompanionCertificateBody, ActionsCompanionPairBody, ActionsConfigSetBody, ActionsCredentialsGrantBody, ActionsCredentialsRevokeBody, ActionsCrossSeedProveBody, ActionsCrossSeedSearchBody, ActionsDeviceApproveBody, ActionsDiagnoseBody, ActionsDownBody, ActionsDownloadsPauseBody, ActionsDownloadsResumeBody, ActionsForgetBody, ActionsGrantBody, ActionsHostingInstallBody, ActionsHostingRemoveBody, ActionsHouseholdAllowBody, ActionsHouseholdApproveBody, ActionsHouseholdDeclineBody, ActionsHouseholdHandoffBody, ActionsInternalCertificateReplaceBody, ActionsInviteBody, ActionsLogsExportBody, ActionsMetricsProveBody, ActionsMetricsRegenerateBody, ActionsMigrateAdoptBody, ActionsMigrateBesideBody, ActionsMigrateImportBody, ActionsMigrateReplaceBody, ActionsNotifyChooseBody, ActionsPlayBody, ActionsPlaybackStatsBackfillBody, ActionsPlaybackStatsProveBody, ActionsPluginInstallBody, ActionsPluginProveBody, ActionsPluginRemoveBody, ActionsPluginRunBody, ActionsPluginUpdateBody, ActionsPullBody, ActionsPushWokenBody, ActionsQualityReapplyBody, ActionsQualitySetBody, ActionsQualitySyncBody, ActionsQualityUpgradeBody, ActionsReissueBody, ActionsRemoveBody, ActionsRepairBody, ActionsResetBody, ActionsRestartBody, ActionsRestoreBody, ActionsRunBody, ActionsSearchBody, ActionsSeedBody, ActionsSettingsClearBody, ActionsSettingsSecretBody, ActionsSettingsSetBody, ActionsSpaceBody, ActionsSpokeBody, ActionsStopSeedingBody, ActionsSubtitleFlagBody, ActionsSubtitlesFetchBody, ActionsSubtitlesProveBody, ActionsSupportBody, ActionsSwitchBody, ActionsTuneBody, ActionsUndoBody, ActionsUninstallBody, ActionsUpBody, ActionsUpdateBody, ActionsWalkthroughBody, ActionsWatchBody, ActionsWatchedBody, ActionsWatchedHideBody, ActionsWiringFillBody, DeviceKeysBody, DeviceKeysMetadataBody, DeviceKeysNameBody, KeysBody, KeysClaimBody, KeysNameBody, NotifyEventsBody, PushEndpointsBody, PushEndpointsNameBody, SessionBody, SessionCodeBody, SetupAnswerBody, SetupRecoverBody } from "./bodies.js";

/** Every route that takes a body. */
export type BodyRoute = "/api/actions/accept" | "/api/actions/adopt" | "/api/actions/announce-prove" | "/api/actions/announce-reload" | "/api/actions/announce-replay" | "/api/actions/ask" | "/api/actions/backup" | "/api/actions/bandwidth" | "/api/actions/cleanup-apply" | "/api/actions/cleanup-plan" | "/api/actions/cleanup-prove" | "/api/actions/companion-certificate" | "/api/actions/companion-pair" | "/api/actions/config-set" | "/api/actions/credentials-grant" | "/api/actions/credentials-revoke" | "/api/actions/cross-seed-prove" | "/api/actions/cross-seed-search" | "/api/actions/device-approve" | "/api/actions/diagnose" | "/api/actions/down" | "/api/actions/downloads-pause" | "/api/actions/downloads-resume" | "/api/actions/forget" | "/api/actions/grant" | "/api/actions/hosting-install" | "/api/actions/hosting-remove" | "/api/actions/household-allow" | "/api/actions/household-approve" | "/api/actions/household-decline" | "/api/actions/household-handoff" | "/api/actions/internal-certificate-replace" | "/api/actions/invite" | "/api/actions/logs-export" | "/api/actions/metrics-prove" | "/api/actions/metrics-regenerate" | "/api/actions/migrate-adopt" | "/api/actions/migrate-beside" | "/api/actions/migrate-import" | "/api/actions/migrate-replace" | "/api/actions/notify-choose" | "/api/actions/play" | "/api/actions/playback-stats-backfill" | "/api/actions/playback-stats-prove" | "/api/actions/plugin-install" | "/api/actions/plugin-prove" | "/api/actions/plugin-remove" | "/api/actions/plugin-run" | "/api/actions/plugin-update" | "/api/actions/pull" | "/api/actions/push-woken" | "/api/actions/quality-reapply" | "/api/actions/quality-set" | "/api/actions/quality-sync" | "/api/actions/quality-upgrade" | "/api/actions/reissue" | "/api/actions/remove" | "/api/actions/repair" | "/api/actions/reset" | "/api/actions/restart" | "/api/actions/restore" | "/api/actions/run" | "/api/actions/search" | "/api/actions/seed" | "/api/actions/settings-clear" | "/api/actions/settings-secret" | "/api/actions/settings-set" | "/api/actions/space" | "/api/actions/spoke" | "/api/actions/stop-seeding" | "/api/actions/subtitle-flag" | "/api/actions/subtitles-fetch" | "/api/actions/subtitles-prove" | "/api/actions/support" | "/api/actions/switch" | "/api/actions/tune" | "/api/actions/undo" | "/api/actions/uninstall" | "/api/actions/up" | "/api/actions/update" | "/api/actions/walkthrough" | "/api/actions/watch" | "/api/actions/watched" | "/api/actions/watched-hide" | "/api/actions/wiring-fill" | "/api/device-keys" | "/api/device-keys/metadata" | "/api/device-keys/{name}" | "/api/keys" | "/api/keys/claim" | "/api/keys/{name}" | "/api/notify/events" | "/api/push-endpoints" | "/api/push-endpoints/{name}" | "/api/session" | "/api/session/code" | "/api/setup/answer" | "/api/setup/recover";

/** Every route that takes a body, in path order. */
export const BODY_ROUTES: readonly BodyRoute[] = [
  "/api/actions/accept",
  "/api/actions/adopt",
  "/api/actions/announce-prove",
  "/api/actions/announce-reload",
  "/api/actions/announce-replay",
  "/api/actions/ask",
  "/api/actions/backup",
  "/api/actions/bandwidth",
  "/api/actions/cleanup-apply",
  "/api/actions/cleanup-plan",
  "/api/actions/cleanup-prove",
  "/api/actions/companion-certificate",
  "/api/actions/companion-pair",
  "/api/actions/config-set",
  "/api/actions/credentials-grant",
  "/api/actions/credentials-revoke",
  "/api/actions/cross-seed-prove",
  "/api/actions/cross-seed-search",
  "/api/actions/device-approve",
  "/api/actions/diagnose",
  "/api/actions/down",
  "/api/actions/downloads-pause",
  "/api/actions/downloads-resume",
  "/api/actions/forget",
  "/api/actions/grant",
  "/api/actions/hosting-install",
  "/api/actions/hosting-remove",
  "/api/actions/household-allow",
  "/api/actions/household-approve",
  "/api/actions/household-decline",
  "/api/actions/household-handoff",
  "/api/actions/internal-certificate-replace",
  "/api/actions/invite",
  "/api/actions/logs-export",
  "/api/actions/metrics-prove",
  "/api/actions/metrics-regenerate",
  "/api/actions/migrate-adopt",
  "/api/actions/migrate-beside",
  "/api/actions/migrate-import",
  "/api/actions/migrate-replace",
  "/api/actions/notify-choose",
  "/api/actions/play",
  "/api/actions/playback-stats-backfill",
  "/api/actions/playback-stats-prove",
  "/api/actions/plugin-install",
  "/api/actions/plugin-prove",
  "/api/actions/plugin-remove",
  "/api/actions/plugin-run",
  "/api/actions/plugin-update",
  "/api/actions/pull",
  "/api/actions/push-woken",
  "/api/actions/quality-reapply",
  "/api/actions/quality-set",
  "/api/actions/quality-sync",
  "/api/actions/quality-upgrade",
  "/api/actions/reissue",
  "/api/actions/remove",
  "/api/actions/repair",
  "/api/actions/reset",
  "/api/actions/restart",
  "/api/actions/restore",
  "/api/actions/run",
  "/api/actions/search",
  "/api/actions/seed",
  "/api/actions/settings-clear",
  "/api/actions/settings-secret",
  "/api/actions/settings-set",
  "/api/actions/space",
  "/api/actions/spoke",
  "/api/actions/stop-seeding",
  "/api/actions/subtitle-flag",
  "/api/actions/subtitles-fetch",
  "/api/actions/subtitles-prove",
  "/api/actions/support",
  "/api/actions/switch",
  "/api/actions/tune",
  "/api/actions/undo",
  "/api/actions/uninstall",
  "/api/actions/up",
  "/api/actions/update",
  "/api/actions/walkthrough",
  "/api/actions/watch",
  "/api/actions/watched",
  "/api/actions/watched-hide",
  "/api/actions/wiring-fill",
  "/api/device-keys",
  "/api/device-keys/metadata",
  "/api/device-keys/{name}",
  "/api/keys",
  "/api/keys/claim",
  "/api/keys/{name}",
  "/api/notify/events",
  "/api/push-endpoints",
  "/api/push-endpoints/{name}",
  "/api/session",
  "/api/session/code",
  "/api/setup/answer",
  "/api/setup/recover",
];

/** The body each route takes, so what is sent is typed by where it goes. */
export interface BodyOf {
  "/api/actions/accept": ActionsAcceptBody;
  "/api/actions/adopt": ActionsAdoptBody;
  "/api/actions/announce-prove": ActionsAnnounceProveBody;
  "/api/actions/announce-reload": ActionsAnnounceReloadBody;
  "/api/actions/announce-replay": ActionsAnnounceReplayBody;
  "/api/actions/ask": ActionsAskBody;
  "/api/actions/backup": ActionsBackupBody;
  "/api/actions/bandwidth": ActionsBandwidthBody;
  "/api/actions/cleanup-apply": ActionsCleanupApplyBody;
  "/api/actions/cleanup-plan": ActionsCleanupPlanBody;
  "/api/actions/cleanup-prove": ActionsCleanupProveBody;
  "/api/actions/companion-certificate": ActionsCompanionCertificateBody;
  "/api/actions/companion-pair": ActionsCompanionPairBody;
  "/api/actions/config-set": ActionsConfigSetBody;
  "/api/actions/credentials-grant": ActionsCredentialsGrantBody;
  "/api/actions/credentials-revoke": ActionsCredentialsRevokeBody;
  "/api/actions/cross-seed-prove": ActionsCrossSeedProveBody;
  "/api/actions/cross-seed-search": ActionsCrossSeedSearchBody;
  "/api/actions/device-approve": ActionsDeviceApproveBody;
  "/api/actions/diagnose": ActionsDiagnoseBody;
  "/api/actions/down": ActionsDownBody;
  "/api/actions/downloads-pause": ActionsDownloadsPauseBody;
  "/api/actions/downloads-resume": ActionsDownloadsResumeBody;
  "/api/actions/forget": ActionsForgetBody;
  "/api/actions/grant": ActionsGrantBody;
  "/api/actions/hosting-install": ActionsHostingInstallBody;
  "/api/actions/hosting-remove": ActionsHostingRemoveBody;
  "/api/actions/household-allow": ActionsHouseholdAllowBody;
  "/api/actions/household-approve": ActionsHouseholdApproveBody;
  "/api/actions/household-decline": ActionsHouseholdDeclineBody;
  "/api/actions/household-handoff": ActionsHouseholdHandoffBody;
  "/api/actions/internal-certificate-replace": ActionsInternalCertificateReplaceBody;
  "/api/actions/invite": ActionsInviteBody;
  "/api/actions/logs-export": ActionsLogsExportBody;
  "/api/actions/metrics-prove": ActionsMetricsProveBody;
  "/api/actions/metrics-regenerate": ActionsMetricsRegenerateBody;
  "/api/actions/migrate-adopt": ActionsMigrateAdoptBody;
  "/api/actions/migrate-beside": ActionsMigrateBesideBody;
  "/api/actions/migrate-import": ActionsMigrateImportBody;
  "/api/actions/migrate-replace": ActionsMigrateReplaceBody;
  "/api/actions/notify-choose": ActionsNotifyChooseBody;
  "/api/actions/play": ActionsPlayBody;
  "/api/actions/playback-stats-backfill": ActionsPlaybackStatsBackfillBody;
  "/api/actions/playback-stats-prove": ActionsPlaybackStatsProveBody;
  "/api/actions/plugin-install": ActionsPluginInstallBody;
  "/api/actions/plugin-prove": ActionsPluginProveBody;
  "/api/actions/plugin-remove": ActionsPluginRemoveBody;
  "/api/actions/plugin-run": ActionsPluginRunBody;
  "/api/actions/plugin-update": ActionsPluginUpdateBody;
  "/api/actions/pull": ActionsPullBody;
  "/api/actions/push-woken": ActionsPushWokenBody;
  "/api/actions/quality-reapply": ActionsQualityReapplyBody;
  "/api/actions/quality-set": ActionsQualitySetBody;
  "/api/actions/quality-sync": ActionsQualitySyncBody;
  "/api/actions/quality-upgrade": ActionsQualityUpgradeBody;
  "/api/actions/reissue": ActionsReissueBody;
  "/api/actions/remove": ActionsRemoveBody;
  "/api/actions/repair": ActionsRepairBody;
  "/api/actions/reset": ActionsResetBody;
  "/api/actions/restart": ActionsRestartBody;
  "/api/actions/restore": ActionsRestoreBody;
  "/api/actions/run": ActionsRunBody;
  "/api/actions/search": ActionsSearchBody;
  "/api/actions/seed": ActionsSeedBody;
  "/api/actions/settings-clear": ActionsSettingsClearBody;
  "/api/actions/settings-secret": ActionsSettingsSecretBody;
  "/api/actions/settings-set": ActionsSettingsSetBody;
  "/api/actions/space": ActionsSpaceBody;
  "/api/actions/spoke": ActionsSpokeBody;
  "/api/actions/stop-seeding": ActionsStopSeedingBody;
  "/api/actions/subtitle-flag": ActionsSubtitleFlagBody;
  "/api/actions/subtitles-fetch": ActionsSubtitlesFetchBody;
  "/api/actions/subtitles-prove": ActionsSubtitlesProveBody;
  "/api/actions/support": ActionsSupportBody;
  "/api/actions/switch": ActionsSwitchBody;
  "/api/actions/tune": ActionsTuneBody;
  "/api/actions/undo": ActionsUndoBody;
  "/api/actions/uninstall": ActionsUninstallBody;
  "/api/actions/up": ActionsUpBody;
  "/api/actions/update": ActionsUpdateBody;
  "/api/actions/walkthrough": ActionsWalkthroughBody;
  "/api/actions/watch": ActionsWatchBody;
  "/api/actions/watched": ActionsWatchedBody;
  "/api/actions/watched-hide": ActionsWatchedHideBody;
  "/api/actions/wiring-fill": ActionsWiringFillBody;
  "/api/device-keys": DeviceKeysBody;
  "/api/device-keys/metadata": DeviceKeysMetadataBody;
  "/api/device-keys/{name}": DeviceKeysNameBody;
  "/api/keys": KeysBody;
  "/api/keys/claim": KeysClaimBody;
  "/api/keys/{name}": KeysNameBody;
  "/api/notify/events": NotifyEventsBody;
  "/api/push-endpoints": PushEndpointsBody;
  "/api/push-endpoints/{name}": PushEndpointsNameBody;
  "/api/session": SessionBody;
  "/api/session/code": SessionCodeBody;
  "/api/setup/answer": SetupAnswerBody;
  "/api/setup/recover": SetupRecoverBody;
}
