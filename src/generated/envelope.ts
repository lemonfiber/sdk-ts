// Generated from the lemonfiber contract. Do not edit.
// Every kind the server may send, and the envelope each one carries.
// Regenerate with `npm run contract:generate`.

import type { AdministratorResetEnvelope, AdmissionEnvelope, AdoptionEnvelope, AlertEnvelope, AlertsEnvelope, AnnounceEnvelope, ApprovalEnvelope, ArchivesEnvelope, AskableEnvelope, AskableKindsEnvelope, AskedEnvelope, AutomationsEnvelope, BackupEnvelope, BandwidthEnvelope, BesideEnvelope, BootEnvelope, BundleEnvelope, CallerEnvelope, CapabilitiesEnvelope, CatalogueEnvelope, CertificateEnvelope, ChannelsEnvelope, CleanupEnvelope, ClientsEnvelope, ConfigEnvelope, CopyingEnvelope, CredentialsEnvelope, CrossSeedEnvelope, DashboardEnvelope, DeviceChallengeEnvelope, DeviceKeyEnvelope, DeviceKeyMetadataEnvelope, DeviceKeysEnvelope, DoctorEnvelope, EndedEnvelope, ErrorEnvelope, FormsEnvelope, FrontDoorEnvelope, GlossaryEnvelope, GrantEnvelope, GuideEnvelope, HandoffEnvelope, HeldEnvelope, HistoryEnvelope, HostingEnvelope, HouseholdEnvelope, ImportEnvelope, InFlightEnvelope, InvitationEnvelope, JobEnvelope, KeyClaimEnvelope, KeysEnvelope, LifecycleEnvelope, LogEnvelope, LogsEnvelope, LogsExportedEnvelope, MetricsDashboardEnvelope, MetricsEnvelope, MigrationEnvelope, MintedKeyEnvelope, MusicEnvelope, NewsEnvelope, NewsItemsEnvelope, NotifyEnvelope, NotifyHeardEnvelope, NotifyMineEnvelope, OutboundEnvelope, PairingEnvelope, PartWayEnvelope, PasswordEnvelope, PausingEnvelope, PlayEnvelope, PlaybackStatsEnvelope, PlayingEnvelope, PluginCatalogueEnvelope, PluginClaimsEnvelope, PluginConformanceEnvelope, PluginProvenanceEnvelope, PluginRecordingEnvelope, PluginsEnvelope, PreviewEnvelope, ProvenanceEnvelope, PullEnvelope, PushEndpointEnvelope, PushEndpointsEnvelope, PushKeyEnvelope, QualityEnvelope, QueueEnvelope, RanEnvelope, RemovalEnvelope, RenewedEnvelope, RepairEnvelope, ReplacementEnvelope, ReplayEnvelope, ResetEnvelope, RestoreEnvelope, SeedEnvelope, SelfUpdateEnvelope, ServedEnvelope, SettingsEnvelope, SettledEnvelope, SetupEnvelope, SignInCodeEnvelope, SignedOutEnvelope, SpaceEnvelope, StackEnvelope, StandingEnvelope, StartEnvelope, StatusEnvelope, StepEnvelope, StopSeedingEnvelope, StoredEnvelope, StuckEnvelope, SubstitutionEnvelope, SubtitleFlagEnvelope, SubtitleLanguagesEnvelope, SubtitlesEnvelope, TitleEnvelope, TraceEnvelope, TunedEnvelope, UndoEnvelope, UninstallEnvelope, UntunedEnvelope, UpdateEnvelope, UpgradeEnvelope, UpkeepEnvelope, VersionEnvelope, ViewingHistoryEnvelope, WakeEnvelope, WalkthroughEnvelope, WalkthroughOfferEnvelope, WatchEnvelope, WatchedEnvelope, WatcherEnvelope, WiringEnvelope, WizardEnvelope, WordEnvelope } from "./kinds.js";

/** The wire version these types were generated for. */
export const CONTRACT_API_VERSION = 1;

/** Every kind the server may send. */
export type Kind = "administrator-reset" | "admission" | "adoption" | "alert" | "alerts" | "announce" | "approval" | "archives" | "askable" | "askable-kinds" | "asked" | "automations" | "backup" | "bandwidth" | "beside" | "boot" | "bundle" | "caller" | "capabilities" | "catalogue" | "certificate" | "channels" | "cleanup" | "clients" | "config" | "copying" | "credentials" | "cross-seed" | "dashboard" | "device-challenge" | "device-key" | "device-key-metadata" | "device-keys" | "doctor" | "ended" | "error" | "forms" | "front-door" | "glossary" | "grant" | "guide" | "handoff" | "held" | "history" | "hosting" | "household" | "import" | "in-flight" | "invitation" | "job" | "key-claim" | "keys" | "lifecycle" | "log" | "logs" | "logs-exported" | "metrics" | "metrics-dashboard" | "migration" | "minted-key" | "music" | "news" | "news-items" | "notify" | "notify-heard" | "notify-mine" | "outbound" | "pairing" | "part-way" | "password" | "pausing" | "play" | "playback-stats" | "playing" | "plugin-catalogue" | "plugin-claims" | "plugin-conformance" | "plugin-provenance" | "plugin-recording" | "plugins" | "preview" | "provenance" | "pull" | "push-endpoint" | "push-endpoints" | "push-key" | "quality" | "queue" | "ran" | "removal" | "renewed" | "repair" | "replacement" | "replay" | "reset" | "restore" | "seed" | "self-update" | "served" | "settings" | "settled" | "setup" | "sign-in-code" | "signed-out" | "space" | "stack" | "standing" | "start" | "status" | "step" | "stop-seeding" | "stored" | "stuck" | "substitution" | "subtitle-flag" | "subtitle-languages" | "subtitles" | "title" | "trace" | "tuned" | "undo" | "uninstall" | "untuned" | "update" | "upgrade" | "upkeep" | "version" | "viewing-history" | "wake" | "walkthrough" | "walkthrough-offer" | "watch" | "watched" | "watcher" | "wiring" | "wizard" | "word";

/** Every kind the server may send, in name order. */
export const KINDS: readonly Kind[] = [
  "administrator-reset",
  "admission",
  "adoption",
  "alert",
  "alerts",
  "announce",
  "approval",
  "archives",
  "askable",
  "askable-kinds",
  "asked",
  "automations",
  "backup",
  "bandwidth",
  "beside",
  "boot",
  "bundle",
  "caller",
  "capabilities",
  "catalogue",
  "certificate",
  "channels",
  "cleanup",
  "clients",
  "config",
  "copying",
  "credentials",
  "cross-seed",
  "dashboard",
  "device-challenge",
  "device-key",
  "device-key-metadata",
  "device-keys",
  "doctor",
  "ended",
  "error",
  "forms",
  "front-door",
  "glossary",
  "grant",
  "guide",
  "handoff",
  "held",
  "history",
  "hosting",
  "household",
  "import",
  "in-flight",
  "invitation",
  "job",
  "key-claim",
  "keys",
  "lifecycle",
  "log",
  "logs",
  "logs-exported",
  "metrics",
  "metrics-dashboard",
  "migration",
  "minted-key",
  "music",
  "news",
  "news-items",
  "notify",
  "notify-heard",
  "notify-mine",
  "outbound",
  "pairing",
  "part-way",
  "password",
  "pausing",
  "play",
  "playback-stats",
  "playing",
  "plugin-catalogue",
  "plugin-claims",
  "plugin-conformance",
  "plugin-provenance",
  "plugin-recording",
  "plugins",
  "preview",
  "provenance",
  "pull",
  "push-endpoint",
  "push-endpoints",
  "push-key",
  "quality",
  "queue",
  "ran",
  "removal",
  "renewed",
  "repair",
  "replacement",
  "replay",
  "reset",
  "restore",
  "seed",
  "self-update",
  "served",
  "settings",
  "settled",
  "setup",
  "sign-in-code",
  "signed-out",
  "space",
  "stack",
  "standing",
  "start",
  "status",
  "step",
  "stop-seeding",
  "stored",
  "stuck",
  "substitution",
  "subtitle-flag",
  "subtitle-languages",
  "subtitles",
  "title",
  "trace",
  "tuned",
  "undo",
  "uninstall",
  "untuned",
  "update",
  "upgrade",
  "upkeep",
  "version",
  "viewing-history",
  "wake",
  "walkthrough",
  "walkthrough-offer",
  "watch",
  "watched",
  "watcher",
  "wiring",
  "wizard",
  "word",
];

/** Whether a kind is one this package knows. */
export const isKnownKind = (value: string): value is Kind => (KINDS as readonly string[]).includes(value);

/** The envelope carrying each kind, so a payload is typed by what it is. */
export interface ByKind {
  "administrator-reset": AdministratorResetEnvelope;
  "admission": AdmissionEnvelope;
  "adoption": AdoptionEnvelope;
  "alert": AlertEnvelope;
  "alerts": AlertsEnvelope;
  "announce": AnnounceEnvelope;
  "approval": ApprovalEnvelope;
  "archives": ArchivesEnvelope;
  "askable": AskableEnvelope;
  "askable-kinds": AskableKindsEnvelope;
  "asked": AskedEnvelope;
  "automations": AutomationsEnvelope;
  "backup": BackupEnvelope;
  "bandwidth": BandwidthEnvelope;
  "beside": BesideEnvelope;
  "boot": BootEnvelope;
  "bundle": BundleEnvelope;
  "caller": CallerEnvelope;
  "capabilities": CapabilitiesEnvelope;
  "catalogue": CatalogueEnvelope;
  "certificate": CertificateEnvelope;
  "channels": ChannelsEnvelope;
  "cleanup": CleanupEnvelope;
  "clients": ClientsEnvelope;
  "config": ConfigEnvelope;
  "copying": CopyingEnvelope;
  "credentials": CredentialsEnvelope;
  "cross-seed": CrossSeedEnvelope;
  "dashboard": DashboardEnvelope;
  "device-challenge": DeviceChallengeEnvelope;
  "device-key": DeviceKeyEnvelope;
  "device-key-metadata": DeviceKeyMetadataEnvelope;
  "device-keys": DeviceKeysEnvelope;
  "doctor": DoctorEnvelope;
  "ended": EndedEnvelope;
  "error": ErrorEnvelope;
  "forms": FormsEnvelope;
  "front-door": FrontDoorEnvelope;
  "glossary": GlossaryEnvelope;
  "grant": GrantEnvelope;
  "guide": GuideEnvelope;
  "handoff": HandoffEnvelope;
  "held": HeldEnvelope;
  "history": HistoryEnvelope;
  "hosting": HostingEnvelope;
  "household": HouseholdEnvelope;
  "import": ImportEnvelope;
  "in-flight": InFlightEnvelope;
  "invitation": InvitationEnvelope;
  "job": JobEnvelope;
  "key-claim": KeyClaimEnvelope;
  "keys": KeysEnvelope;
  "lifecycle": LifecycleEnvelope;
  "log": LogEnvelope;
  "logs": LogsEnvelope;
  "logs-exported": LogsExportedEnvelope;
  "metrics": MetricsEnvelope;
  "metrics-dashboard": MetricsDashboardEnvelope;
  "migration": MigrationEnvelope;
  "minted-key": MintedKeyEnvelope;
  "music": MusicEnvelope;
  "news": NewsEnvelope;
  "news-items": NewsItemsEnvelope;
  "notify": NotifyEnvelope;
  "notify-heard": NotifyHeardEnvelope;
  "notify-mine": NotifyMineEnvelope;
  "outbound": OutboundEnvelope;
  "pairing": PairingEnvelope;
  "part-way": PartWayEnvelope;
  "password": PasswordEnvelope;
  "pausing": PausingEnvelope;
  "play": PlayEnvelope;
  "playback-stats": PlaybackStatsEnvelope;
  "playing": PlayingEnvelope;
  "plugin-catalogue": PluginCatalogueEnvelope;
  "plugin-claims": PluginClaimsEnvelope;
  "plugin-conformance": PluginConformanceEnvelope;
  "plugin-provenance": PluginProvenanceEnvelope;
  "plugin-recording": PluginRecordingEnvelope;
  "plugins": PluginsEnvelope;
  "preview": PreviewEnvelope;
  "provenance": ProvenanceEnvelope;
  "pull": PullEnvelope;
  "push-endpoint": PushEndpointEnvelope;
  "push-endpoints": PushEndpointsEnvelope;
  "push-key": PushKeyEnvelope;
  "quality": QualityEnvelope;
  "queue": QueueEnvelope;
  "ran": RanEnvelope;
  "removal": RemovalEnvelope;
  "renewed": RenewedEnvelope;
  "repair": RepairEnvelope;
  "replacement": ReplacementEnvelope;
  "replay": ReplayEnvelope;
  "reset": ResetEnvelope;
  "restore": RestoreEnvelope;
  "seed": SeedEnvelope;
  "self-update": SelfUpdateEnvelope;
  "served": ServedEnvelope;
  "settings": SettingsEnvelope;
  "settled": SettledEnvelope;
  "setup": SetupEnvelope;
  "sign-in-code": SignInCodeEnvelope;
  "signed-out": SignedOutEnvelope;
  "space": SpaceEnvelope;
  "stack": StackEnvelope;
  "standing": StandingEnvelope;
  "start": StartEnvelope;
  "status": StatusEnvelope;
  "step": StepEnvelope;
  "stop-seeding": StopSeedingEnvelope;
  "stored": StoredEnvelope;
  "stuck": StuckEnvelope;
  "substitution": SubstitutionEnvelope;
  "subtitle-flag": SubtitleFlagEnvelope;
  "subtitle-languages": SubtitleLanguagesEnvelope;
  "subtitles": SubtitlesEnvelope;
  "title": TitleEnvelope;
  "trace": TraceEnvelope;
  "tuned": TunedEnvelope;
  "undo": UndoEnvelope;
  "uninstall": UninstallEnvelope;
  "untuned": UntunedEnvelope;
  "update": UpdateEnvelope;
  "upgrade": UpgradeEnvelope;
  "upkeep": UpkeepEnvelope;
  "version": VersionEnvelope;
  "viewing-history": ViewingHistoryEnvelope;
  "wake": WakeEnvelope;
  "walkthrough": WalkthroughEnvelope;
  "walkthrough-offer": WalkthroughOfferEnvelope;
  "watch": WatchEnvelope;
  "watched": WatchedEnvelope;
  "watcher": WatcherEnvelope;
  "wiring": WiringEnvelope;
  "wizard": WizardEnvelope;
  "word": WordEnvelope;
}

/** An envelope of any kind the server may send, told apart by its `kind`. */
export type Envelope = ByKind[Kind];
