// Generated from the lemonfiber contract. Do not edit.
// The `lifecycle` envelope, and the shapes only `lifecycle` carries.
// Regenerate with `npm run contract:generate`.

import type { Condition } from "../shared/condition.js";
import type { ConflictReport } from "../shared/conflict-report.js";
import type { CreatedAgain } from "../shared/created-again.js";
import type { Plan, UpInstallOffered } from "../shared/dropped.js";
import type { Forwarded } from "../shared/forwarded.js";
import type { MoveOffered, Unclaimed } from "../shared/move-offered.js";
import type { PluginProving } from "../shared/plugin-proving.js";
import type { Wiring } from "../shared/seed-severity.js";
import type { Service } from "../shared/service.js";
import type { StackEdit } from "../shared/stack-edit.js";
import type { StackMoveTaken } from "../shared/stack-move-taken.js";
import type { StillGoing } from "../shared/still-going.js";
import type { Unchecked } from "../shared/unchecked.js";
import type { Unsettled } from "../shared/unsettled.js";
import type { Unstopped } from "../shared/unstopped.js";
import type { Unvetted } from "../shared/unvetted.js";
import type { Waiting } from "../shared/waiting.js";
import type { Unlisted } from "../unlisted.js";

/** A service a start brought up that did not stay up. */
export interface Down {
  /** What the disk it keeps its files on says of it, where that is too full to start on. */
  because?: string | null;
  /** How it was seen not to stay up. */
  how: Fell;
  /** What it is called in front of an operator. */
  name: string;
  /**
   * The last lines it wrote, each cut to a length and with each value the secret store holds
   * withheld; none to a key or a member, neither of which is handed them.
   */
  said?: string[];
  /** The service. */
  service: string;
}

/** How a service was seen not to stay up. */
export type Fell = "keeps-restarting" | "stopped" | "undecided" | Unlisted;

/**
 * A container the engine holds for the project of a service neither the project nor the
 * operator's overlay declares.
 */
export interface LeftOver {
  /**
   * Whether a start takes away the network it runs on, because a network of the project
   * needs its addresses.
   */
  cut_off?: boolean;
  /** The command that removes it. */
  remove: string;
  /** The service the engine reports it under. */
  service: string;
}

/** The envelope carrying `lifecycle`. */
export interface LifecycleEnvelope {
  api_version: number;
  data: LifecycleReport;
  host?: string | null;
  job?: string | null;
  kind: "lifecycle";
}

/** What a lifecycle command did, or would have done. */
export interface LifecycleReport {
  /** The Compose subcommand that was run. */
  action: string;
  /**
   * Each claim it asked, as a seed reports one: a part somebody else holds reads as
   * refused and was left running. On a rehearsal, each claim it would ask.
   */
  claimed?: Wiring[];
  /** The exact command, so what happened is never a matter of trust. */
  command: string[];
  /**
   * The last lines Compose wrote where the command it ran did not succeed, each value the
   * secret store holds withheld. Absent where it succeeded, said nothing or did not run.
   */
  compose_said?: string | null;
  /** What those services amount to, as one word. */
  condition?: Condition | null;
  /**
   * Each stopped service whose container is created again before it starts, because a
   * network of the project it was on is gone or was made anew, or on a rehearsal would be:
   * what it keeps in its volumes stays. With each, every service inside its network, of
   * which one may still run. Empty for an action that starts nothing.
   */
  created_again?: CreatedAgain[];
  /**
   * Each service this start brought up that did not stay up. Where one is named, the start
   * did not succeed.
   */
  down?: Down[];
  /**
   * Why the addresses of the engine's host were not asked or not kept for a fence, where
   * a service is fenced and they were not; on a rehearsal, that a start asks the engine
   * first. Absent for every other action.
   */
  fencing?: string | null;
  /**
   * The VPN's forwarded port before the start and after it, and whether every client
   * takes it, where the guard forwards one or the clients took one before.
   */
  forwarded?: Forwarded | null;
  /**
   * What starting the stack did about the VPN's forwarded port, where it did
   * anything. Absent in the ordinary case — the client was already on it, or
   * there is no tunnel to forward through — and a sentence where the client was
   * moved, or could not be.
   */
  forwarding?: string | null;
  /**
   * Each of lemonfiber's own guards this act moved onto its plugin or brought to this
   * release's copy of it, or on a rehearsal would, for good and with no yes of its own; one it could not move stays on
   * offer and says why.
   */
  guards?: StackMoveTaken[];
  /**
   * Why nothing was run, where a start declined to run anything.
   *
   * Absent for every ordinary command, which is what makes it readable: a
   * lifecycle report with an empty plan and a status of nothing is a report of
   * something that did not happen, and without this there is nowhere to say
   * whether that was a fault or the correct answer. A start at a login declines
   * for three reasons the operator would each act on differently — the stack was
   * stopped on purpose, autostart was never asked for, or this machine is on its
   * battery and nobody said to start anyway — and a run nobody is watching has to
   * leave the reason somewhere a reader finds later.
   */
  held?: string | null;
  /**
   * Each part this build carries that the forms hold and this machine has never run,
   * offered as an install from the build, offline, before anything of the forms is
   * written or started; answered by [`Self::offer`].
   */
  installing?: UpInstallOffered[];
  /**
   * Each container of the project whose service neither the project nor the operator's
   * overlay declares, which lemonfiber leaves alone. Empty for every action but a start.
   */
  left_over?: LeftOver[];
  /**
   * Each part this release installs as a plugin that the stack still runs as its own
   * service, a move in place on offer, and each plugin installed at another copy than
   * this release's, an update of it on offer: named by every start and taken by none.
   */
  moves?: MoveOffered[];
  /**
   * What a start that names fewer forms than the one before it stops lemonfiber looking
   * after, in words, with the start that keeps it. Absent where it leaves nothing out, and
   * for every other action.
   */
  narrowed?: string | null;
  /**
   * Every network of the project the engine held none of, by the engine's name: created
   * before a start, or named and left uncreated by a rehearsal. Empty for every other
   * action.
   */
  networks_created?: string[];
  /**
   * Every network of the project the engine held in another shape than the project
   * gives it, by the engine's name: taken away and created again before a start, with
   * every service on it, or named and left by a rehearsal. Empty for every other action.
   */
  networks_recreated?: string[];
  /**
   * The offer a restart answers: the services it would restart, named so that a
   * restart carrying it back is carried out against those services or refused.
   * Absent for every other action.
   */
  offer?: string | null;
  /**
   * Each running service the project places behind a fence that this act left running
   * outside it, since it does not reach the service or holds it back. Empty for every
   * action but a start and a restart, and on a rehearsal.
   */
  outside_fence?: string[];
  /**
   * Why the pass service is left out of the project a start writes, where the stream
   * guard is filled and it is. Absent for every other action.
   */
  passing?: string | null;
  /**
   * What the named forms came to: the profiles, the services they hold, and
   * what the configuration left out.
   *
   * The resolved plan itself rather than a copy of its parts, because it is
   * stated to the operator before the command runs and read out of the
   * report afterwards — two accounts of one run, and a second shape for it
   * would be a way for them to differ.
   */
  plan: Plan;
  /**
   * Host ports this start wants that another Compose project on this machine
   * already answers on, each named on both sides.
   *
   * Empty for every action that starts nothing, and empty on a machine running one
   * stack. Reported rather than refused: a port somebody deliberately shares is
   * their business, and the start goes ahead — what this changes is whether an
   * operator meeting a bind failure knows who is holding the port.
   */
  port_conflicts?: ConflictReport[];
  /**
   * Each proof owed a service it started, with what asking it came to; on a rehearsal,
   * each it would ask, with nothing.
   */
  proved?: PluginProving[];
  /** Whether this was a rehearsal. */
  rehearsed: boolean;
  /**
   * Why the group owning the render devices of the engine's host was not asked or not
   * kept, where a service takes `render` and it was not. Absent for every other action.
   */
  rendering?: string | null;
  /**
   * Each running service of another part that a start taking every install in
   * [`Self::installing`] stops and starts again, by its id: counted in [`Self::offer`].
   * Empty where nothing is offered, and on a first start, where nothing runs yet.
   */
  restarts: string[];
  /**
   * What asking the egress guard to hold its control server to the credential its
   * adapter was handed came to, where it was more than held at once: the guard
   * restarted to take it up, or why it did not. Absent where it held it at once or no
   * guard speaks its contract.
   */
  secured?: string | null;
  /**
   * What each service ended up doing, where the action waited to find out, or
   * where a start did not complete, read once when it ended.
   *
   * Empty for actions that do not wait. Stopping is finished when Compose
   * says it is, and surveying afterwards would only report the absence it
   * was asked to produce. A start that failed is not waited on, and names every
   * service it addressed and those they depend on as the engine had them then.
   */
  services: Service[];
  /**
   * Stack files the operator has edited, left as they set them rather than
   * overwritten with lemonfiber's own. Empty in the ordinary case; a named entry
   * warns that an upgrade would change a file they changed, and shows the diff.
   */
  stack_edits: StackEdit[];
  /** The exit status, absent for a rehearsal or a signalled process. */
  status?: number | null;
  /**
   * Each run of a service on its schedule that went on after this stopped what it reaches:
   * it ends by itself, so it is no failure of the stop, and not everything is stopped
   * until it does. Empty for an action that stops nothing, and on a rehearsal.
   */
  still_going?: StillGoing[];
  /**
   * Every service it started that was stopped again because a proof owed it did not
   * hold.
   */
  stopped?: string[];
  /**
   * Every network the engine holds for the project that the project no longer
   * declares, by the engine's name: disconnected and taken away before a start, or
   * named and left by a rehearsal. Empty for every other action.
   */
  swept?: string[];
  /**
   * What narrowing moved, where the command was a switch. Absent for every
   * other action, which is what tells a reader that nothing was left running
   * on purpose.
   */
  switched?: Switched | null;
  /**
   * Why the proofs owed the services it started could not be asked, or what they came
   * to could not be kept, where it could not.
   */
  unasked?: string | null;
  /**
   * Each part lemonfiber's record says it holds whose holder it could not check, left
   * running.
   */
  unchecked?: Unchecked[];
  /** Each part it could not claim, stopped again unless `unstopped` names it. */
  unclaimed?: Unclaimed[];
  /**
   * Each service declaring egress a start holds back because no egress can be written
   * for it, in words naming it and why. Empty for every other action.
   */
  unegressed?: string[];
  /**
   * Each fenced service a start holds back because no fence can be written for it, in
   * words naming it and why. Empty for every other action.
   */
  unfenced?: string[];
  /**
   * Each service taking `render` a start writes without the host's render devices, in
   * words naming it. Empty for every other action.
   */
  unrendered?: string[];
  /**
   * Each step after the act that did not come through, with why and what to do about it. The
   * act held and is not undone for it. Absent where every such step came through, where the
   * act owed none, and on a rehearsal.
   */
  unsettled?: Unsettled[];
  /**
   * Every service it started that a claim or a proof did not hold for and that could
   * not be stopped again, each with why.
   */
  unstopped?: Unstopped[];
  /**
   * The operator's overlay and every service it changes, where there is one: merged
   * over the project this run starts, and held to nothing lemonfiber vets.
   */
  unvetted?: Unvetted | null;
  /**
   * What it means for the household that this start takes the pass service's container
   * away, or on a rehearsal would, because the project no longer runs one: in words, with
   * why. Absent for every other action.
   */
  unwatched?: string | null;
  /**
   * Each service a start holds back until the operator gives what it needs to start, and
   * each held back with one, with everything it waits for and never a value: neither
   * started nor waited on, and not among the services. Empty for every other action.
   */
  waiting?: Waiting[];
  /**
   * What holding the outside watcher to the stack's monitors came to, where it was
   * more than held already: given them, or why not. Absent where it already held them
   * or nothing fills `status.watch`.
   */
  watched?: string | null;
}

/**
 * What narrowing the active set moved.
 *
 * Three lists rather than a before and an after, because the operator's question
 * is not "what is running now" — they can ask that — but "what did that do". The
 * middle list is the one that makes the verb worth having: it is the promise that
 * a download in flight was not interrupted to change the shape of the stack
 * around it.
 */
export interface Switched {
  /**
   * Left running: the new closure holds them too, so nothing here asked them to
   * stop. Not a promise that nothing touched them — Compose recreates a container
   * whose configuration changed — but a promise that narrowing did not.
   */
  kept: string[];
  /** Started, because the new closure holds them and they were not up. */
  started: string[];
  /**
   * The exact Compose invocation that stopped what fell outside, so a switch is
   * no more a matter of trust than any other action. Absent where nothing had
   * to stop.
   */
  stop_command?: string[] | null;
  /** Stopped, because the new closure does not hold them. */
  stopped: string[];
}
