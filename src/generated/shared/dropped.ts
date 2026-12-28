// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle` and `preview` both carry.
// Regenerate with `npm run contract:generate`.

import type { Filtered, StackProtocol } from "./filtered.js";
import type { PluginTaking } from "./plugin-shape.js";

/**
 * A profile left out of a closure, and what it would have needed.
 *
 * The provider travels with the profile because a name on its own sends the
 * operator looking for a fault. What they have is a stack not configured for
 * one of the two ways of downloading, which is a sentence rather than a word.
 */
export interface Dropped {
  /** The provider it cannot run without. */
  needs: StackProtocol;
  /** The profile that will not run. */
  profile: string;
}

/**
 * The memory the stack estimates a set of services needs.
 *
 * An estimate by name as well as by description, because a figure read as a
 * measurement is one an operator believes and acts on. It is the sum of what each
 * service declares and its fence holds; nothing here has looked at anything running.
 */
export interface Footprint {
  /**
   * The sum of the estimates the services declare, with what the fence of each running
   * behind one holds at rest, in MiB.
   */
  estimated_mib: number;
  /** The services that declare no estimate, and so are not in the sum. */
  unestimated: string[];
}

/**
 * What will be run, and what was left out.
 *
 * Serialisable because it is an answer in its own right: asking what a form
 * would do is a question a script asks as readily as a person, and the plan a
 * lifecycle report carries is this same value rather than a retelling of it.
 */
export interface Plan {
  /** Profiles the closure asked for that the configuration does not support. */
  dropped: Dropped[];
  /**
   * The services those profiles hold, each with what it needed and who asked.
   *
   * The same answer as [`Self::dropped`], a service at a time. A surface showing what
   * did not start shows services, and one holding its own copy of which service sits
   * in which profile would be a second copy of the stack's vocabulary.
   */
  filtered: Filtered[];
  /** What the stack estimates the services that would start need. */
  footprint: Footprint;
  /** The forms the operator named, in the order they named them. */
  forms: string[];
  /**
   * Each part this build carries that the forms hold and this machine has never run,
   * offered as an install from the build before a start writes anything; answered by
   * [`Self::offer`]. Empty on every plan but a preview's.
   */
  installing?: UpInstallOffered[];
  /**
   * The offer a start answers to take every install in [`Self::installing`], where it
   * could be read.
   */
  offer?: string | null;
  /** The profiles to activate, sorted so the command is reproducible. */
  profiles: string[];
  /**
   * Each running service of another part a start taking [`Self::installing`] starts again,
   * counted in [`Self::offer`]. Empty on every plan but a preview's.
   */
  restarts?: string[];
  /**
   * Which of [`Self::services`] are already running, where a form's introspection
   * asked the engine.
   *
   * Starting a form leaves what is already running as it is, so a running service
   * is not one the start would bring up. Absent where nothing asked, which is every
   * plan but a preview's; `null` where the engine would not say, which is never said
   * as nothing running.
   */
  running?: string[] | null;
  /**
   * The services those profiles start, in the order the stack declares them.
   *
   * A service belongs to exactly one profile, so a service two named forms
   * both reach is here once. That is a property of the manifest rather than
   * of a pass over this list: the union is over profiles, and a service
   * appearing twice is not a state this can hold.
   */
  services: string[];
  /**
   * Each installed plugin naming a form this stack no longer declares, with those
   * forms: a plugin that joins none of the rest does not run.
   */
  vanished?: Vanished[];
}

/**
 * An install of a part the bundle installs that a start offers, by the plugin and the
 * offer its install reads as.
 */
export interface UpInstallOffered {
  /** Every approval its install's reading lists, each given apart from the offer. */
  approvals?: string[];
  /** The name its install's offer goes by, where it could be read. */
  offer?: string | null;
  /** The plugin the bundle installs, in place of the stack's own service of its id. */
  plugin: string;
  /** Every service its install has take a privileged shape, with what the shape gives. */
  taking?: PluginTaking[];
  /** Why its install could not be read, where it could not. */
  why?: string | null;
}

/** A plugin naming forms the stack does not declare. */
export interface Vanished {
  /** The forms it names that the stack does not declare, in the order it names them. */
  forms: string[];
  /** The plugin, by its id. */
  plugin: string;
}
