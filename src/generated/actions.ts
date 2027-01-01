// Generated from the lemonfiber contract. Do not edit.
// Every action the web API takes, and what the contract says of each.
// Regenerate with `npm run contract:generate`.

import type { ActionsAcceptBody, ActionsAdoptBody, ActionsAnnounceProveBody, ActionsAnnounceReloadBody, ActionsAnnounceReplayBody, ActionsAskBody, ActionsBackupBody, ActionsBandwidthBody, ActionsCleanupApplyBody, ActionsCleanupPlanBody, ActionsCleanupProveBody, ActionsCompanionCertificateBody, ActionsCompanionPairBody, ActionsConfigSetBody, ActionsCredentialsGrantBody, ActionsCredentialsRevokeBody, ActionsCrossSeedProveBody, ActionsCrossSeedSearchBody, ActionsDeviceApproveBody, ActionsDiagnoseBody, ActionsDownBody, ActionsDownloadsPauseBody, ActionsDownloadsResumeBody, ActionsForgetBody, ActionsGrantBody, ActionsHostingInstallBody, ActionsHostingRemoveBody, ActionsHouseholdAllowBody, ActionsHouseholdApproveBody, ActionsHouseholdDeclineBody, ActionsHouseholdHandoffBody, ActionsInternalCertificateReplaceBody, ActionsInviteBody, ActionsLogsExportBody, ActionsMetricsProveBody, ActionsMetricsRegenerateBody, ActionsMigrateAdoptBody, ActionsMigrateBesideBody, ActionsMigrateImportBody, ActionsMigrateReplaceBody, ActionsNotifyChooseBody, ActionsPlayBody, ActionsPlaybackStatsBackfillBody, ActionsPlaybackStatsProveBody, ActionsPluginInstallBody, ActionsPluginProveBody, ActionsPluginRemoveBody, ActionsPluginRunBody, ActionsPluginUpdateBody, ActionsPullBody, ActionsPushWokenBody, ActionsQualityReapplyBody, ActionsQualitySetBody, ActionsQualitySyncBody, ActionsQualityUpgradeBody, ActionsReissueBody, ActionsRemoveBody, ActionsRepairBody, ActionsResetBody, ActionsRestartBody, ActionsRestoreBody, ActionsRunBody, ActionsSearchBody, ActionsSeedBody, ActionsSettingsClearBody, ActionsSettingsSecretBody, ActionsSettingsSetBody, ActionsSpaceBody, ActionsSpokeBody, ActionsStopSeedingBody, ActionsSubtitleFlagBody, ActionsSubtitlesFetchBody, ActionsSubtitlesProveBody, ActionsSupportBody, ActionsSwitchBody, ActionsTuneBody, ActionsUndoBody, ActionsUninstallBody, ActionsUpBody, ActionsUpdateBody, ActionsWalkthroughBody, ActionsWatchBody, ActionsWatchedBody, ActionsWatchedHideBody, ActionsWiringFillBody } from "./bodies.js";

/** Every action the web API takes, by the name it is posted to under `/api/actions/`. */
export type ActionName = "accept" | "adopt" | "announce-prove" | "announce-reload" | "announce-replay" | "ask" | "backup" | "bandwidth" | "cleanup-apply" | "cleanup-plan" | "cleanup-prove" | "companion-certificate" | "companion-pair" | "config-set" | "credentials-grant" | "credentials-revoke" | "cross-seed-prove" | "cross-seed-search" | "device-approve" | "diagnose" | "down" | "downloads-pause" | "downloads-resume" | "forget" | "grant" | "hosting-install" | "hosting-remove" | "household-allow" | "household-approve" | "household-decline" | "household-handoff" | "internal-certificate-replace" | "invite" | "logs-export" | "metrics-prove" | "metrics-regenerate" | "migrate-adopt" | "migrate-beside" | "migrate-import" | "migrate-replace" | "notify-choose" | "play" | "playback-stats-backfill" | "playback-stats-prove" | "plugin-install" | "plugin-prove" | "plugin-remove" | "plugin-run" | "plugin-update" | "pull" | "push-woken" | "quality-reapply" | "quality-set" | "quality-sync" | "quality-upgrade" | "reissue" | "remove" | "repair" | "reset" | "restart" | "restore" | "run" | "search" | "seed" | "settings-clear" | "settings-secret" | "settings-set" | "space" | "spoke" | "stop-seeding" | "subtitle-flag" | "subtitles-fetch" | "subtitles-prove" | "support" | "switch" | "tune" | "undo" | "uninstall" | "up" | "update" | "walkthrough" | "watch" | "watched" | "watched-hide" | "wiring-fill";

/** What the contract says of one action. */
export interface ActionDescribed {
  /** The name of every argument it takes, in the order the contract lists them. */
  readonly arguments: readonly string[];
  /** The arguments carrying the operator's yes, without which it writes nothing. */
  readonly consent: readonly string[];
  /** Whether it takes `dry_run`, so it can be rehearsed before the real call. */
  readonly rehearsal: boolean;
}

/** What the contract says of every action the web API takes, by name. */
export const ACTIONS: Readonly<Record<ActionName, ActionDescribed>> = {
  "accept": { arguments: ["check","disruptive"], consent: [], rehearsal: false },
  "adopt": { arguments: [], consent: [], rehearsal: true },
  "announce-prove": { arguments: [], consent: [], rehearsal: true },
  "announce-reload": { arguments: [], consent: [], rehearsal: true },
  "announce-replay": { arguments: ["line","tracker","filter"], consent: [], rehearsal: true },
  "ask": { arguments: ["name","id","kind","seasons","unit","found"], consent: [], rehearsal: true },
  "backup": { arguments: ["service"], consent: [], rehearsal: true },
  "bandwidth": { arguments: ["down","up","active","line","cap","exceeded","unrestricted_for"], consent: [], rehearsal: true },
  "cleanup-apply": { arguments: ["id"], consent: [], rehearsal: true },
  "cleanup-plan": { arguments: [], consent: [], rehearsal: true },
  "cleanup-prove": { arguments: [], consent: [], rehearsal: true },
  "companion-certificate": { arguments: ["password","offer"], consent: ["offer"], rehearsal: true },
  "companion-pair": { arguments: [], consent: [], rehearsal: false },
  "config-set": { arguments: ["wait","key","value","confirm"], consent: ["confirm"], rehearsal: true },
  "credentials-grant": { arguments: ["offer","plugin","credential"], consent: ["offer"], rehearsal: true },
  "credentials-revoke": { arguments: ["offer","plugin","credential"], consent: ["offer"], rehearsal: true },
  "cross-seed-prove": { arguments: [], consent: [], rehearsal: true },
  "cross-seed-search": { arguments: [], consent: [], rehearsal: true },
  "device-approve": { arguments: ["code"], consent: [], rehearsal: true },
  "diagnose": { arguments: ["only","disruptive"], consent: [], rehearsal: false },
  "down": { arguments: ["forms","services","wait"], consent: [], rehearsal: true },
  "downloads-pause": { arguments: ["offer"], consent: ["offer"], rehearsal: true },
  "downloads-resume": { arguments: ["offer"], consent: ["offer"], rehearsal: true },
  "forget": { arguments: ["confirm","unseen"], consent: ["confirm"], rehearsal: true },
  "grant": { arguments: ["name","device"], consent: [], rehearsal: true },
  "hosting-install": { arguments: ["forms","kept"], consent: [], rehearsal: true },
  "hosting-remove": { arguments: ["kept"], consent: [], rehearsal: true },
  "household-allow": { arguments: ["name","policy","requests","days"], consent: [], rehearsal: true },
  "household-approve": { arguments: ["request"], consent: [], rehearsal: true },
  "household-decline": { arguments: ["request","reason"], consent: [], rehearsal: true },
  "household-handoff": { arguments: ["name"], consent: [], rehearsal: true },
  "internal-certificate-replace": { arguments: ["offer"], consent: ["offer"], rehearsal: true },
  "invite": { arguments: ["name","libraries","age_limit","unrated","with_code","confirm"], consent: ["confirm"], rehearsal: true },
  "logs-export": { arguments: ["forms","services","tail","severity","text"], consent: [], rehearsal: true },
  "metrics-prove": { arguments: [], consent: [], rehearsal: true },
  "metrics-regenerate": { arguments: [], consent: [], rehearsal: true },
  "migrate-adopt": { arguments: ["confirm"], consent: ["confirm"], rehearsal: true },
  "migrate-beside": { arguments: ["confirm"], consent: ["confirm"], rehearsal: true },
  "migrate-import": { arguments: ["confirm"], consent: ["confirm"], rehearsal: true },
  "migrate-replace": { arguments: ["offer"], consent: ["offer"], rehearsal: true },
  "notify-choose": { arguments: ["backends"], consent: [], rehearsal: true },
  "play": { arguments: ["device","id","pass"], consent: [], rehearsal: true },
  "playback-stats-backfill": { arguments: [], consent: [], rehearsal: true },
  "playback-stats-prove": { arguments: [], consent: [], rehearsal: true },
  "plugin-install": { arguments: ["offer","source","signers","approved","declined","inputs"], consent: ["offer","approved","declined"], rehearsal: true },
  "plugin-prove": { arguments: ["offer","plugin"], consent: ["offer"], rehearsal: true },
  "plugin-remove": { arguments: ["offer","plugin"], consent: ["offer"], rehearsal: true },
  "plugin-run": { arguments: ["offer","plugin","recipe","approved","inputs"], consent: ["offer","approved"], rehearsal: true },
  "plugin-update": { arguments: ["offer","plugin","source","signers","approved","declined","inputs"], consent: ["offer","approved","declined"], rehearsal: true },
  "pull": { arguments: ["forms"], consent: [], rehearsal: true },
  "push-woken": { arguments: ["name","id"], consent: [], rehearsal: true },
  "quality-reapply": { arguments: [], consent: [], rehearsal: true },
  "quality-set": { arguments: ["preset","media_type","confirm"], consent: ["confirm"], rehearsal: true },
  "quality-sync": { arguments: [], consent: [], rehearsal: true },
  "quality-upgrade": { arguments: ["confirm"], consent: ["confirm"], rehearsal: true },
  "reissue": { arguments: ["name","with_code","lost","confirm"], consent: ["confirm"], rehearsal: true },
  "remove": { arguments: ["name","offer"], consent: ["offer"], rehearsal: true },
  "repair": { arguments: ["disruptive","offer","agreed","confirm"], consent: ["offer","agreed","confirm"], rehearsal: true },
  "reset": { arguments: ["offer"], consent: ["offer"], rehearsal: true },
  "restart": { arguments: ["forms","services","offer"], consent: ["offer"], rehearsal: true },
  "restore": { arguments: ["archive","repoint","offer","confirm"], consent: ["offer","confirm"], rehearsal: true },
  "run": { arguments: ["service","now"], consent: [], rehearsal: true },
  "search": { arguments: ["disruptive","term","season"], consent: [], rehearsal: false },
  "seed": { arguments: [], consent: [], rehearsal: true },
  "settings-clear": { arguments: ["settings","offer"], consent: ["offer"], rehearsal: true },
  "settings-secret": { arguments: ["secret","value"], consent: [], rehearsal: true },
  "settings-set": { arguments: ["values","offer"], consent: ["offer"], rehearsal: true },
  "space": { arguments: ["only","offer"], consent: ["offer"], rehearsal: true },
  "spoke": { arguments: [], consent: [], rehearsal: true },
  "stop-seeding": { arguments: ["offer","download"], consent: ["offer"], rehearsal: true },
  "subtitle-flag": { arguments: ["language","name","id"], consent: [], rehearsal: true },
  "subtitles-fetch": { arguments: ["media_type","item_id"], consent: [], rehearsal: true },
  "subtitles-prove": { arguments: [], consent: [], rehearsal: true },
  "support": { arguments: ["write","logs","filenames","reveal","confirm"], consent: ["confirm"], rehearsal: true },
  "switch": { arguments: ["forms","offer","approved"], consent: ["offer","approved"], rehearsal: true },
  "tune": { arguments: ["device","id","stream","stop"], consent: [], rehearsal: true },
  "undo": { arguments: ["at","offer"], consent: ["offer"], rehearsal: true },
  "uninstall": { arguments: ["wait","offer","confirm","tier"], consent: ["offer","confirm"], rehearsal: true },
  "up": { arguments: ["forms","services","offer","approved"], consent: ["offer","approved"], rehearsal: true },
  "update": { arguments: ["wait","interrupt","service","offer","confirm","approved"], consent: ["offer","confirm","approved"], rehearsal: true },
  "walkthrough": { arguments: ["item"], consent: [], rehearsal: false },
  "watch": { arguments: ["forms"], consent: [], rehearsal: true },
  "watched": { arguments: ["name","id","position","ended"], consent: [], rehearsal: true },
  "watched-hide": { arguments: ["hidden"], consent: [], rehearsal: true },
  "wiring-fill": { arguments: ["service","offer","reason","capability"], consent: ["offer"], rehearsal: true },
};

/** Whether a name is one of an action the web API takes. */
export const isActionName = (value: string): value is ActionName =>
  Object.hasOwn(ACTIONS, value);

/** The arguments each action is posted with, so what is sent is typed by the action it goes to. */
export interface ArgumentsOf {
  "accept": ActionsAcceptBody;
  "adopt": ActionsAdoptBody;
  "announce-prove": ActionsAnnounceProveBody;
  "announce-reload": ActionsAnnounceReloadBody;
  "announce-replay": ActionsAnnounceReplayBody;
  "ask": ActionsAskBody;
  "backup": ActionsBackupBody;
  "bandwidth": ActionsBandwidthBody;
  "cleanup-apply": ActionsCleanupApplyBody;
  "cleanup-plan": ActionsCleanupPlanBody;
  "cleanup-prove": ActionsCleanupProveBody;
  "companion-certificate": ActionsCompanionCertificateBody;
  "companion-pair": ActionsCompanionPairBody;
  "config-set": ActionsConfigSetBody;
  "credentials-grant": ActionsCredentialsGrantBody;
  "credentials-revoke": ActionsCredentialsRevokeBody;
  "cross-seed-prove": ActionsCrossSeedProveBody;
  "cross-seed-search": ActionsCrossSeedSearchBody;
  "device-approve": ActionsDeviceApproveBody;
  "diagnose": ActionsDiagnoseBody;
  "down": ActionsDownBody;
  "downloads-pause": ActionsDownloadsPauseBody;
  "downloads-resume": ActionsDownloadsResumeBody;
  "forget": ActionsForgetBody;
  "grant": ActionsGrantBody;
  "hosting-install": ActionsHostingInstallBody;
  "hosting-remove": ActionsHostingRemoveBody;
  "household-allow": ActionsHouseholdAllowBody;
  "household-approve": ActionsHouseholdApproveBody;
  "household-decline": ActionsHouseholdDeclineBody;
  "household-handoff": ActionsHouseholdHandoffBody;
  "internal-certificate-replace": ActionsInternalCertificateReplaceBody;
  "invite": ActionsInviteBody;
  "logs-export": ActionsLogsExportBody;
  "metrics-prove": ActionsMetricsProveBody;
  "metrics-regenerate": ActionsMetricsRegenerateBody;
  "migrate-adopt": ActionsMigrateAdoptBody;
  "migrate-beside": ActionsMigrateBesideBody;
  "migrate-import": ActionsMigrateImportBody;
  "migrate-replace": ActionsMigrateReplaceBody;
  "notify-choose": ActionsNotifyChooseBody;
  "play": ActionsPlayBody;
  "playback-stats-backfill": ActionsPlaybackStatsBackfillBody;
  "playback-stats-prove": ActionsPlaybackStatsProveBody;
  "plugin-install": ActionsPluginInstallBody;
  "plugin-prove": ActionsPluginProveBody;
  "plugin-remove": ActionsPluginRemoveBody;
  "plugin-run": ActionsPluginRunBody;
  "plugin-update": ActionsPluginUpdateBody;
  "pull": ActionsPullBody;
  "push-woken": ActionsPushWokenBody;
  "quality-reapply": ActionsQualityReapplyBody;
  "quality-set": ActionsQualitySetBody;
  "quality-sync": ActionsQualitySyncBody;
  "quality-upgrade": ActionsQualityUpgradeBody;
  "reissue": ActionsReissueBody;
  "remove": ActionsRemoveBody;
  "repair": ActionsRepairBody;
  "reset": ActionsResetBody;
  "restart": ActionsRestartBody;
  "restore": ActionsRestoreBody;
  "run": ActionsRunBody;
  "search": ActionsSearchBody;
  "seed": ActionsSeedBody;
  "settings-clear": ActionsSettingsClearBody;
  "settings-secret": ActionsSettingsSecretBody;
  "settings-set": ActionsSettingsSetBody;
  "space": ActionsSpaceBody;
  "spoke": ActionsSpokeBody;
  "stop-seeding": ActionsStopSeedingBody;
  "subtitle-flag": ActionsSubtitleFlagBody;
  "subtitles-fetch": ActionsSubtitlesFetchBody;
  "subtitles-prove": ActionsSubtitlesProveBody;
  "support": ActionsSupportBody;
  "switch": ActionsSwitchBody;
  "tune": ActionsTuneBody;
  "undo": ActionsUndoBody;
  "uninstall": ActionsUninstallBody;
  "up": ActionsUpBody;
  "update": ActionsUpdateBody;
  "walkthrough": ActionsWalkthroughBody;
  "watch": ActionsWatchBody;
  "watched": ActionsWatchedBody;
  "watched-hide": ActionsWatchedHideBody;
  "wiring-fill": ActionsWiringFillBody;
}
