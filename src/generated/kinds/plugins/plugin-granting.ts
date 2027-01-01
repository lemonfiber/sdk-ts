// Generated from the lemonfiber contract. Do not edit.
// Some of the shapes only `plugins` carries; `kinds/plugins` gathers them all.
// Regenerate with `npm run contract:generate`.

import type { Expect, OfferedOperations, PluginAsking, PluginBuiltOn, PluginRequest, ServiceConstant } from "./expected.js";
import type { GrantOwner } from "../../shared/credential-grant-state.js";
import type { PluginShape } from "../../shared/plugin-shape.js";
import type { Unlisted } from "../../unlisted.js";

/** One credential that would cross to a plugin, as the reading states it. */
export interface PluginGranting {
  /** What approving it, or declining it, is written as, apart from the offer. */
  approval: string;
  /**
   * The plugin's service whose ask a connection would carry it for, or which would fill
   * the capability an operator's credential is handed for; absent on a grant a secret
   * asks.
   */
  asks?: string | null;
  /** The setting the credential is held under, as the credentials read names it. */
  credential: string;
  /**
   * The capability of the plugin's own it would be granted to fill, or the capability
   * the plugin's service asks for.
   */
  for: string;
  /** The service whose credential it is; absent on the operator's own. */
  of?: string | null;
  /** Whose credential it is: a service's, which `of` names, or the operator's own. */
  owner: GrantOwner;
}

/** One service of an installed plugin, as it was placed. */
export interface PluginPlaced {
  /** Every capability it asks for. */
  asks?: PluginAsking[];
  /** What it asks for there, where it says. */
  asks_for?: string | null;
  /** The upstream image and release its image is built on, where its manifest says. */
  built_on?: PluginBuiltOn | null;
  /**
   * Where inside the container its one configuration directory is mounted.
   *
   * Resolved rather than optional. The record answers where the directory is, and
   * a run that re-derived the fallback would answer for a container it did not
   * write the day that fallback moved.
   */
  config_path: string;
  /**
   * The port inside its container it speaks its contracts on, where it declared one
   * apart from where it listens.
   */
  contract?: number | null;
  /**
   * The line its dashboard entry shows beside it: the one its wiring names, or what
   * the plugin says it does for the operator.
   */
  description?: string;
  /** The digest that fixes what runs. */
  digest: string;
  /** Its container fields beyond those above. */
  fields?: ServiceFields;
  /** The service of the same plugin it stands in front of, as an adapter. */
  fronts?: string | null;
  /** The path it answers over HTTP to say it is up, where its health is asked that way. */
  health?: string | null;
  /** Whether its wiring hid it from the dashboard. */
  hidden?: boolean;
  /** The icon its dashboard entry shows, where its wiring names one. */
  icon?: string | null;
  /** The registry path, carrying no pin of its own. */
  image: string;
  /** The port it answers on inside the stack's network, where it declared one. */
  listens?: number | null;
  /**
   * The media it files, in the stack manifest's vocabulary, which decides what it
   * comes to in each service that asks for what it provides; none in an older record.
   */
  media_types?: string[];
  /** The memory it expects to need, in MiB, where its manifest declares it. */
  memory_mib?: number | null;
  /**
   * What it is called, for a reader, which is what its dashboard entry is listed as;
   * a record written before this was kept lists it by its id.
   */
  name?: string;
  /** The API it answers the stack's other services in, where it names one. */
  native?: string | null;
  /**
   * Networks an older record named for it. Nothing reads them: each service's place on
   * the networks is derived with the project, and a record written now holds none.
   */
  networks?: string[];
  /** What it offers of each of them, as its manifest says; empty where it says nothing. */
  offers?: { [key: string]: OfferedOperations };
  /**
   * Every core capability this one service fills, which is what makes it a candidate
   * when the stack asks for one.
   *
   * Per service rather than read off the plugin's whole list, because a wiring
   * reaches a service and not a plugin: of a plugin's two services, the one that
   * fills a capability is the one an ask for it would reach. Defaulted for a record
   * written before this was kept, which reads as filling nothing — a service nothing
   * is wired to, rather than one wired to on a guess.
   */
  provides?: string[];
  /** How it is reached, or nothing where it has no listener. */
  reached?: PluginReached | null;
  /** Where it reaches outside the machine, where it says. */
  reaches?: string | null;
  /** The stack's own service it moves in place of, where it names one. */
  replaces?: string | null;
  /** The service's id, which is the name its container is written under. */
  service: string;
  /** The privileged shape lemonfiber writes for it, where it took one. */
  shape?: PluginShape | null;
  /**
   * Each capability contract it answers as an adapter, as its manifest names it:
   * `capability@major`, or `capability@major.minor` where it declares a minor.
   */
  speaks?: string[];
  /** The digest of the starting files kept for its run proofs, where it has any. */
  starting?: string | null;
  /** The readable name that digest went by when it was installed. */
  tag: string;
  /** Whether the library is mounted for it. */
  takes_data: boolean;
  /**
   * Each field of the `upstream.json` lemonfiber writes for it as an adapter, to the
   * id of the plugin's secret that field holds.
   */
  upstream?: { [key: string]: string };
}

/**
 * How an installed service is reached, where it is reached at all.
 *
 * The tier is the arm, so the label a tier earns lives only in the arm entitled to
 * one. Only a household or a proxied service has a label — the bundled policy is that an
 * admin surface does not get a name on the household network — and a record able to carry
 * a loopback service with a hostname would be a record able to describe the thing
 * that policy exists to prevent.
 *
 * **The group is on both arms, and that is not an oversight.** Only the proxy is
 * the household tier's alone; the bundled dashboard carries an entry for an
 * operator surface too, with the address it links to rendered from the tier — nine
 * of the shipped stack's own entries point at this machine. A record that kept the
 * group for the wider tier alone would leave a loopback service off the panel its
 * bundled neighbours are on.
 *
 * A tier and never an address, either way: lemonfiber renders one from the other
 * exactly as it does for a bundled service, so the two-tier policy stays a property
 * of the system rather than a request a plugin made.
 */
export type PluginReached = PluginReachedLoopback | PluginReachedProxied | PluginReachedHousehold;

/** From the household, through the stack's own proxy, at this label. */
export interface PluginReachedHousehold {
  /** The group on the bundled dashboard, where the manifest named one. */
  group?: string | null;
  /** The single label in front of the operator's domain. */
  hostname: string;
  /** The port the service listens on. */
  port: number;
  tier: "household";
}

/** From this machine and nowhere else. No route, and no label to route to. */
export interface PluginReachedLoopback {
  /** The group on the bundled dashboard, where the manifest named one. */
  group?: string | null;
  /** The port the service listens on. */
  port: number;
  tier: "loopback";
}

/**
 * From this machine on its port, and from the household by name through the stack's
 * own proxy alone.
 */
export interface PluginReachedProxied {
  /** The group on the bundled dashboard, where the manifest named one. */
  group?: string | null;
  /** The single label in front of the operator's domain. */
  hostname: string;
  /** The port the service listens on. */
  port: number;
  tier: "proxied";
}

/**
 * One proof that asks one of the plugin's services a question, kept so the doctor can ask
 * it again without the plugin's source.
 */
export interface PluginRequestProof {
  /** What the answer must be. */
  expect: Expect;
  /** The proof's id. */
  proof: string;
  /** What it asks. */
  request: PluginRequest;
  /** The service it asks. */
  service: string;
  /** What it establishes, in one line. */
  title: string;
  /** Why it is worth asserting. */
  why: string;
}

/** A run of the image's own program, as a proof declares it. */
export interface PluginRun {
  /**
   * Each argument handed to the image's entrypoint, one string each: one to 64, each at
   * most 4096 bytes and none holding a NUL.
   */
  args: string[];
  /** How long the run may take, from 1 to 120 seconds. Default 30. */
  timeout_s?: number | null;
}

/**
 * One proof that runs the image's own program, kept so the doctor and a later proof can
 * run it again without the plugin's source.
 */
export interface PluginRunProof {
  /** What the run must come to. */
  expect: Expect;
  /** The proof's id. */
  proof: string;
  /** What the image's own program is handed. */
  run: PluginRun;
  /** The service whose image it runs. */
  service: string;
  /** What it establishes, in one line. */
  title: string;
  /** Why it is worth asserting. */
  why: string;
}

/**
 * What a recording gives a service in the operator's place: a constant reaching no third
 * party, or, written `"minted"`, a value made for that run alone.
 */
export type RecordedWith = string | number | boolean;

/**
 * The setting naming when a run-and-exit service runs, and the times where it holds
 * nothing.
 */
export interface Schedule {
  /**
   * The times where the setting holds nothing: a five-field cron expression or one of
   * `@hourly`, `@daily`, `@weekly` and `@monthly`.
   */
  default: string;
  /** The setting, as `<namespace>:<name>`: a plugin's id, or a stack service's own id. */
  setting: string;
}

/** The certificate lemonfiber makes for a service before it first starts. */
export interface ServiceCertificate {
  /** Where the certificate is written, relative to the configuration directory. */
  certificate: string;
  /** Where its private key is written, relative to the configuration directory. */
  key: string;
  /** The host names it is made out to. */
  names: string[];
}

/**
 * The command the engine runs inside a service's container to say it is up, and how
 * long a failing run does not count against it once it starts.
 */
export interface ServiceChecked {
  /** The program inside its image, then each argument, each a literal. */
  command: string[];
  /** How long, in seconds, a failing run does not count against it once it starts. */
  start_s: number;
}

/** The hosts outside the machine a service reaches, and the only ones. */
export interface ServiceEgress {
  /** The hosts it reaches whenever it runs. */
  hosts: ServiceEgressHost[];
  /** Each set of hosts it reaches only while one setting or the Plex link's mode opens it. */
  opens?: ServiceEgressOpens[];
  /** The version of the service whose source the hosts were read from. */
  read_at?: string | null;
}

/** One host outside the machine, and where in the service's source it is reached. */
export interface ServiceEgressHost {
  /** The host, a lowercase DNS name of at least two labels. */
  host: string;
  /** Each `path:line` in the service's source where it is reached. */
  read_from: string[];
}

/** Hosts reached only while one condition holds. */
export interface ServiceEgressOpens {
  /** The hosts it opens. */
  hosts: ServiceEgressHost[];
  /** The feature, in the terms the operator reads. */
  name: string;
  /** The Plex link mode it is open in. */
  plex_link?: string | null;
  /** The settings of the plugin's own, open where every one is `on`. */
  settings?: string[];
}

/**
 * The container fields an install record keeps for a service, beyond those every
 * record already holds.
 */
export interface ServiceFields {
  /**
   * The host outside the stack that holds the accounts it answers for, where its plugin's
   * own data does not.
   */
  accounts_at?: string | null;
  /**
   * The other services of its plugin whose mount trees keep the accounts that decide who
   * holds it.
   */
  accounts_in?: string[];
  /** The arguments its image's own entrypoint is handed, in order. */
  args?: string[];
  /** The certificate lemonfiber makes for it, where it declares one. */
  certificate?: ServiceCertificate | null;
  /** The command the engine runs inside it to say it is up, where its health is one. */
  checked?: ServiceChecked | null;
  /** Whether its configuration directory is read-only. */
  config_ro?: boolean;
  /** The name its container knows itself by, where it declares one. */
  container_hostname?: string | null;
  /** Whether its data mount is read-only. */
  data_ro?: boolean;
  /**
   * The hosts outside the machine it reaches through the egress lemonfiber writes beside
   * it, where it declares them.
   */
  egress?: ServiceEgress | null;
  /** Its environment. */
  env?: { [key: string]: ServiceValue };
  /** The other services of its plugin it shares the plugin's one network with. */
  joins?: string[];
  /** Its memory ceiling. */
  mem_limit_mib?: number | null;
  /** The exporter it is scraped through, where it declares one. */
  metrics?: ServiceMetrics | null;
  /** Its further mounts. */
  mount?: ServiceMount[];
  /** The network it runs inside. */
  network?: ServiceNetwork | null;
  /** Where inside its container the pictures its page shows are mounted. */
  pictures?: string | null;
  /** How tightly it is held. */
  posture?: ServicePosture;
  /** Its further published ports. */
  publish?: ServicePublish[];
  /** The paths beneath its configuration directory it rebuilds when they are missing. */
  rebuilt?: string[];
  /**
   * The sibling it configures as its upstream's rehearsal instance, and where that
   * sibling's configuration directory lands in it.
   */
  rehearsal?: ServiceRehearsal | null;
  /** When it runs, where it runs to completion on a schedule rather than for good. */
  schedule?: Schedule | null;
  /** Where the whole configuration directory of the service it fronts lands in it. */
  shares_config?: string | null;
  /** Its scratch paths in memory. */
  tmpfs?: string[];
  /** Who it runs as, where declared. */
  user_mode?: ServiceUserModeWritten | null;
  /** The other service of its plugin it runs only beside. */
  with?: string | null;
}

/** The two variables an image reads the operator's uid and gid from. */
export interface ServiceIdVariables {
  /** The variable it reads the operator's gid from. */
  gid_env: string;
  /** The variable it reads the operator's uid from. */
  uid_env: string;
}

/** The exporter a service is scraped through. */
export interface ServiceMetrics {
  /** The path its exporter answers at, from `/`. */
  path: string;
  /** The port its exporter answers on inside the stack. */
  port: number;
  /** Each series it is expected to emit. */
  series: string[];
}

/** A further path mounted from the service's own mount tree. */
export interface ServiceMount {
  /** The relative path inside the mount tree. */
  from: string;
  /** Whether it is mounted read-only. */
  ro?: boolean;
  /** The absolute path inside the container. */
  to: string;
}

/**
 * The network a service runs inside instead of its own, its filler's, a fence's or the
 * egress guard's it fronts, or the sibling it carries out of the machine.
 */
export interface ServiceNetwork {
  /**
   * The service of its own plugin it carries out of the machine, holding nothing, where
   * it is that service's egress.
   */
  egress_for?: string | null;
  /**
   * Whether it fetches whatever address it is handed, and so runs inside a fence that
   * refuses every private address.
   */
  fenced?: boolean;
  /**
   * Whether it runs inside the network of the egress guard it fronts, with none of its
   * own.
   */
  fronted?: boolean;
  /**
   * Whether it is held inside the stack, behind a fence passing only what is inside its
   * own networks.
   */
  internal?: boolean;
  /** The capability whose filler's network it runs inside. */
  via?: string | null;
}

/** How tightly the container is held. */
export type ServicePosture = "standard" | "confined" | Unlisted;

/** A further port a service publishes on its tier. */
export interface ServicePublish {
  /** Where it answers inside the container, `port` where absent. */
  listens?: number | null;
  /** Where it is published on the host. */
  port: number;
}

/**
 * A sibling of an adapter's plugin standing in as its upstream's rehearsal instance, and
 * where the adapter finds its whole configuration directory.
 */
export interface ServiceRehearsal {
  /** The absolute path inside the adapter its configuration directory lands at. */
  at: string;
  /** The sibling service, by id. */
  service: string;
}

/** A secret the manifest declares. */
export interface ServiceSecretOf {
  /** The declared secret's name. */
  secret: string;
  /**
   * The URL the secret is written into, at the one `{secret}` in its user or password,
   * where the service reads it only inside a URL.
   */
  within?: string | null;
}

/** An operator setting, with what is written while none is recorded. */
export interface ServiceSetting {
  /** What is written while the operator has recorded no value. */
  default: ServiceConstant;
  /** What the setting is for, in the operator's words, where this reference says. */
  description?: string | null;
  /** The values of other settings under which it is written. */
  needs?: { [key: string]: ServiceConstant[] };
  /** The values its service accepts, where it says. */
  one_of?: SettingChoice[] | null;
  /**
   * Whether the variable holds the addresses its service answers at, which lemonfiber
   * fills in with those the household reaches it at, the operator's value beside them.
   */
  reached_at?: boolean;
  /**
   * What a recording gives the service in the operator's place, where only the
   * operator holds the value and the service needs one to start.
   */
  recorded_with?: RecordedWith | null;
  /** The setting's name. */
  setting: string;
  /**
   * The variable an earlier release kept its value under in the stack's environment
   * file.
   */
  was?: string | null;
}

/** The address of a capability's filler. */
export interface ServiceUrlOf {
  /** The medium the filler asked for files. */
  files?: string | null;
  /** The upstream's own API, where the ask reaches the upstream an adapter fronts. */
  native?: string | null;
  /** The capability asked for. */
  url_of: string;
}

/** A user mode a manifest writes by name. */
export type ServiceUserMode = "image" | "puid-env" | "uid" | Unlisted;

/**
 * How a manifest writes [`UserMode`]: a mode by name, or the variables an image reads
 * the operator's ids from.
 */
export type ServiceUserModeWritten = ServiceUserMode | ServiceIdVariables;

/** One environment variable's value. */
export type ServiceValue = ServiceConstant | ServiceSetting | ServiceUrlOf | ServiceSecretOf;

/** One value a setting accepts. */
export type SettingChoice = ServiceConstant | SettingChoiceNeeding | SettingChoiceDescribed;

/**
 * One value that says what it is for, a choice only where `needs` is met where it names
 * any setting.
 */
export interface SettingChoiceDescribed {
  /** What choosing it means, in the operator's words. */
  description: string;
  /** What it is a choice under; nothing where it always is. */
  needs?: { [key: string]: ServiceConstant[] };
  /** The value. */
  value: ServiceConstant;
}

/**
 * Values that are choices only where the other settings `needs` names hold one of the
 * values it lists.
 */
export interface SettingChoiceNeeding {
  /** What they are choices under. */
  needs: { [key: string]: ServiceConstant[] };
  /** The values. */
  values: ServiceConstant[];
}
