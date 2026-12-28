// Generated from the lemonfiber contract. Do not edit.
// Some of the shapes only `plugins` carries; `kinds/plugins` gathers them all.
// Regenerate with `npm run contract:generate`.

import type { Contribution, PluginChange, PluginChangedCheck, PluginDeclaration, PluginOverriding, PluginPlaceholder, PluginRecipe, PluginRecipeRan } from "./expected.js";
import type { PluginGranting, PluginPlaced, PluginRequestProof, PluginRunProof } from "./plugin-granting.js";
import type { PluginGrant, UndoReversal } from "../../shared/action.js";
import type { Vouch } from "../../shared/based.js";
import type { CredentialGrantEnded } from "../../shared/credential-grant-ended.js";
import type { Instant } from "../../shared/instant.js";
import type { PluginEvidence } from "../../shared/plugin-evidence.js";
import type { PluginMark } from "../../shared/plugin-mark.js";
import type { PluginProving } from "../../shared/plugin-proving.js";
import type { PluginTaking } from "../../shared/plugin-shape.js";
import type { Wired } from "../../shared/reaches.js";
import type { Waiting } from "../../shared/waiting.js";

/**
 * What an install came to, and what it took to get there.
 *
 * **The three lists below are stated whether the run wrote anything or not, and that
 * is the whole of what makes a rehearsal worth running.** A rehearsal that reported
 * less than the real run would be a preview of a different operation; one that
 * reported it from code of its own would be a second derivation free to disagree
 * with the one that acts. So they are filled in one place, from the manifest and from
 * the very list of writes the install is carried out from, and the surface says them
 * in whichever tense `recorded` calls for.
 */
export interface PluginInstall {
  /**
   * What those verdicts were reached against, or nothing where none were reached.
   *
   * Carried rather than assumed, because the two kinds of evidence are not the
   * same claim: an author's read asks the recordings a plugin ships, and an
   * install asks the service running on this machine. The weaker must not be
   * readable as the stronger, and a reader handed a verdict has nothing else in
   * the document to tell them apart.
   */
  against?: PluginEvidence | null;
  /**
   * Every ask its services would make, each with what it would reach and how that
   * would be settled.
   */
  asks: Wired[];
  /**
   * The forms it joins, where none of them was running once it was installed: its
   * services were stopped then, and start with the first of these that is started.
   */
  awaits?: string[];
  /** Every change it makes to the machine, in the order it makes them. */
  changes: PluginChange[];
  /**
   * Every ask of the stack's the install leaves contested that is not contested
   * now, as it would then stand.
   *
   * A plugin's service that claims what the stack asks for is a candidate like any
   * other, so installing it leaves the ask refused until somebody chooses — which is
   * a change to what the stack does, and stated with the rest before it happens.
   */
  contests: WiringContest[];
  /**
   * Every grant the act ended, or would end: of an update, one for what the new version
   * no longer asks or the operator declined; of either, one of any plugin whose service
   * is gone or passed over once it is made. Each says the plugin may still hold the
   * credential.
   */
  ended?: CredentialGrantEnded[];
  /**
   * Every credential of another service that would cross to the plugin, each approved
   * apart from the offer as its `approval` names it.
   */
  granting: PluginGranting[];
  /**
   * Every bundled thing the plugin declares it will change.
   *
   * The full extent rather than a sample of it: a manifest may change a bundled
   * setting only through a recipe, and a recipe reaching one no `[[override]]`
   * names is refused before anything is written.
   */
  overrides: PluginOverriding[];
  /**
   * Every proof that has to hold before the plugin is installed, and on a run
   * that asked them, what each came to.
   */
  proofs: PluginProving[];
  /**
   * Every install recipe the act ran, in order, with what each step came to; an
   * empty list where none ran, which is every rehearsal and every plugin declaring no
   * install recipe.
   *
   * A recipe that did not hold ends the act with a problem carrying the same account,
   * so this is the account of recipes that held.
   */
  recipes_ran: PluginRecipeRan[];
  /** Whether it was written down. A rehearsal leaves this false. */
  recorded: boolean;
  /**
   * Each running service that is not one of the plugin's own and that the act stops and
   * starts again, by its id: part of the offer. What is downloading in one is read from
   * the downloads in flight.
   */
  restarts: string[];
  /**
   * What putting the install back came to, where something failed and it was.
   *
   * The rollback layer's own report rather than a shape of this verb's: what went
   * back, and what did not with the reason each is still standing. Absent on a run
   * that had nothing to put back, which is both a rehearsal and an install that
   * held.
   */
  reversed?: UndoReversal | null;
  /**
   * What asking the egress guard among its services to hold its control server to the
   * credential its adapter was handed came to, where it was more than held at once:
   * the guard restarted to take it up, or why it did not. Absent where none of its
   * services is a guard speaking its contract, and on every rehearsal.
   */
  secured?: string | null;
  /** Every adapter that writes the files of the service it fronts. */
  sharing: PluginSharing[];
  /**
   * Every service taking a privileged shape, with what it is given, each approved
   * apart from the offer.
   */
  taking: PluginTaking[];
  /**
   * What the stack's own checks made of the install, or nothing on a run that
   * asked them nothing.
   *
   * The other half of what an install has to establish, and the half a plugin
   * cannot establish for itself: its proofs say the plugin works, and this says the
   * stack still does. Absent on a rehearsal, which writes nothing and so has
   * nothing to hold a reading against.
   */
  verified?: PluginVerification | null;
  /** The services held back once the install is made, each with what it waits for. */
  waiting: Waiting[];
  /** What the install settled, said whether or not it was written down. */
  would: PluginInstalled;
}

/** One plugin's install, as it was decided. */
export interface PluginInstalled {
  /**
   * Every row it adds to a register lemonfiber already runs, as the install settled
   * them, so the doctor reads them off this record rather than off the plugin's files.
   * Defaulted for a register written before this field existed.
   */
  contributions?: Contribution[];
  /**
   * What the plugin declared about itself: where it is published, whether it was
   * reviewed, what it claims, what it may change, where it may reach and what it
   * will hold.
   */
  declared?: PluginDeclaration;
  /**
   * Each credential of another service the operator declined to grant it, which waits
   * on the credentials read until it is granted.
   */
  declined?: PluginGrant[];
  /** What it does for the operator, in its author's words. Absent alike. */
  description?: string | null;
  /**
   * The forms its manifest names its services join.
   *
   * Empty on a record written before they were kept, which joins every form, as such a
   * plugin always ran.
   */
  forms?: string[];
  /**
   * The source it was installed from, as the operator named it.
   *
   * Empty for a record written before this was kept. A rehearsal's account carries
   * the source it was asked about, because that is what it would record.
   */
  from?: string;
  /** Each credential of another service the operator granted it, as a third-party plugin. */
  granted?: PluginGrant[];
  /**
   * What each image it pins was vouched for when it was installed: signed by a named
   * key, or unproven and why. Empty where the record carries none.
   */
  images?: Vouch[];
  /**
   * When it was installed, as the record stamps every change: whole seconds since
   * the epoch.
   *
   * The install's own stamp, the one its changes are journalled under, so the
   * listing and the history name the same moment. Absent where the record predates
   * it, and on an offer's account of what installing would record, which is not yet
   * stamped.
   */
  installed_at?: Instant | null;
  /** The SHA-256 of the manifest it was installed from, in lower-case hexadecimal. */
  manifest?: string;
  /** Each mark a proof owed one of its services that did not hold left on that service. */
  marked?: PluginMark[];
  /**
   * What the plugin calls itself, for a person to read.
   *
   * Absent on a record written before it was kept, and never filled in from the id:
   * a name is the author's, and one made up here would be lemonfiber's.
   */
  name?: string | null;
  /**
   * Each of its proofs, by its id, asked of a service an install or an update held back:
   * owed until an act that starts that service asks it and it holds.
   */
  owed?: string[];
  /** The plugin's id: the name it is installed and journalled under. */
  plugin: string;
  /**
   * Every core capability its services fill, as the install settled them, core names
   * only, which is what a removal reads to say what would go unfilled. Defaulted for a
   * register written before the field existed, which reads as filling nothing.
   */
  provides?: string[];
  /**
   * Every recipe it declares: each call in order with the adapter it reaches through,
   * and every value that could leave for somewhere else.
   *
   * Empty for a plugin that declares none and for a record written before these were
   * kept, so a list is always there to read.
   */
  recipes?: PluginRecipe[];
  /** Every proof it declares that asks one of its services a question. */
  request_proofs?: PluginRequestProof[];
  /**
   * The commit it was installed at, where it came from a git source.
   *
   * The one commit the revision named at install resolved to, so what was installed
   * can be told from whatever that source serves now. Empty for a plugin installed
   * from a directory, which has no revision to name, and for a record written before
   * this was kept.
   */
  revision?: string;
  /** Every proof it declares that runs the image's own program. */
  run_proofs?: PluginRunProof[];
  /** What was placed, one entry per service the plugin declares. */
  services: PluginPlaced[];
  /**
   * What signed it: the key the catalogue index it was resolved through verified
   * against, named with its fingerprint; empty where nothing signed it.
   */
  signed?: string;
  /**
   * The digest of the plugin's tree it was installed from, `sha256:<hex>`; empty
   * where the tree could not be read whole, or the record predates it.
   */
  tree?: string;
  /** The plugin's own content version, as it stood when it was installed. */
  version: string;
}

/** One answer a plugin's adapter gave outside a contract it speaks. */
export interface PluginNonconforming {
  /** When it answered so. */
  at: Instant;
  /** The capability it was asked as. */
  capability: string;
  /** The operation it was asked. */
  operation: string;
  /** The plugin whose adapter answered. */
  plugin: string;
  /** What was outside the contract. */
  why: string;
}

/** What taking a plugin off the machine came to, or would come to. */
export interface PluginRemoval {
  /**
   * Every grant the removal ends, or would end: the plugin's own, and each another
   * plugin holds of a credential of one of its services; each says the plugin may still
   * hold the credential.
   */
  ended?: CredentialGrantEnded[];
  /**
   * Every service that stops when it goes, named before any of them does.
   *
   * By service rather than by plugin, because a service is what an operator notices
   * stopping: a plugin that brought two containers takes two things away, and the
   * plugin's name alone would not say which of the addresses they use goes quiet.
   * None of them comes back — a removal is not a restart — which is why this is
   * stated before the run rather than discovered after it.
   */
  interrupts: string[];
  /**
   * Every capability that would have nothing filling it afterwards.
   *
   * Stated before it happens rather than reported after, which is the requirement
   * and also the only useful order: an operator told afterwards that their requests
   * no longer reach anything has been informed rather than asked.
   */
  leaves: PluginUnfilled[];
  /** The plugin this is about. */
  plugin: string;
  /**
   * Whether the record of what is installed was written without it.
   *
   * False on a rehearsal and on a run that got as far as putting the files back and
   * no further, which are two different machines and are told apart by what the
   * reversal says rather than by a second flag here.
   */
  removed: boolean;
  /**
   * What putting its changes back came to, or would come to.
   *
   * The rollback layer's own report rather than a shape of this verb's: a removal is
   * a reversal with a name on it, and an account of its own would be a second
   * description of the same work.
   */
  went_back: UndoReversal;
}

/** What asking an installed plugin's adapters again came to. */
export interface PluginReproof {
  /** Whether its adapters were asked, rather than only said to be. */
  asked: boolean;
  /**
   * Whether every answer kept against the plugin was cleared, which a proof that did
   * not hold never does.
   */
  cleared: boolean;
  /** Every answer kept against the plugin when it was proved, which a pass clears. */
  kept: PluginNonconforming[];
  /** The plugin proved. */
  plugin: string;
  /** Each proof asked, or that would be asked, with what it came to. */
  proofs: PluginProving[];
}

/**
 * One starting file whose placeholders an update changes, as the version installed
 * shipped it and as the one coming ships it: the placeholders alone, never what the
 * file on the machine holds.
 */
export interface PluginReshipped {
  /** Its placeholders as the version coming ships it, none where it ships none. */
  becomes: PluginPlaceholder[];
  /** Where the file is, in full. */
  path: string;
  /** Its placeholders as the version installed shipped it, none where it shipped none. */
  was: PluginPlaceholder[];
}

/** Where an update did not hold: what putting the version it replaced back came to. */
export interface PluginRestored {
  /** Whether everything its record says it placed is on the machine again. */
  placed: boolean;
  /**
   * Whether its containers are running again.
   *
   * Apart from `placed`, because the two fail differently: a document that would not
   * land is a disk, and a container that would not start is the engine — and an
   * operator fixes them in different places.
   */
  running: boolean;
  /** The version put back, which is the one the record still names. */
  version: string;
}

/**
 * An adapter that writes the files of another service of its plugin, the one it fronts or
 * that one's rehearsal sibling, through that service's whole configuration directory
 * mounted into it.
 */
export interface PluginSharing {
  /** The adapter. */
  adapter: string;
  /** Where that service's configuration directory lands inside the adapter. */
  at: string;
  /** The service whose files it writes. */
  upstream: string;
}

/** Whether one installed plugin's source can still be fetched. */
export interface PluginSource {
  /** The source the record says it came from. */
  from: string;
  /** The plugin, by its id. */
  plugin: string;
  /** What asking it came to. */
  standing: PluginSourceStanding;
}

/**
 * What asking a plugin's source came to.
 *
 * **Unreachable is not untrusted.** A plugin whose source has gone keeps running as it
 * was installed; what it loses is the way to a newer version, and that is said now
 * rather than found out at the next update.
 */
export type PluginSourceStanding = PluginSourceStandingReachable | PluginSourceStandingUnreachable | PluginSourceStandingUnasked;

/** It answered, so the plugin can be updated from it. */
export interface PluginSourceStandingReachable {
  standing: "reachable";
}

/** Nothing was asked, so nothing is known either way. */
export interface PluginSourceStandingUnasked {
  standing: "unasked";
  /** Why nothing was asked. */
  why: string;
}

/** It did not answer, or is no longer there, so the plugin cannot be updated from it. */
export interface PluginSourceStandingUnreachable {
  standing: "unreachable";
  /** What asking it said. */
  why: string;
}

/**
 * A capability the operator chose one of a plugin's services to fill.
 *
 * The only way anything a plugin brought comes to fill what the stack asks for in
 * place of the stack's own: a plugin cannot choose, and wiring by name is not
 * something a plugin can introduce. So what a plugin substituted is what the operator
 * substituted with it, and it is read off the recorded choices rather than off the
 * plugin.
 */
export interface PluginSubstituted {
  /** The capability it fills. */
  capability: string;
  /** The plugin whose service it is. */
  plugin: string;
  /** The service chosen. */
  service: string;
}

/** A capability that would have nothing filling it. */
export interface PluginUnfilled {
  /** The core name nothing would fill. */
  capability: string;
  /**
   * The plugin that is filling it now, which is the one going.
   *
   * Named rather than left to the reader, because the sentence an operator has to
   * act on is *this is the only thing filling it* and a capability on its own does
   * not say that.
   */
  filled_by: string;
}

/**
 * What updating a plugin came to, or would come to, as one account.
 *
 * **One account, because it is one operation.** An update is the version installed
 * going back and another coming on, and a report that gave those as a removal and an
 * install side by side would invite reading them as two things that might each have
 * happened. What an operator has to be able to read off this is which version the
 * machine is on, and there are exactly two answers: the new one, where
 * `install.recorded` is true, or the one it replaced, which `restored` says the state
 * of.
 */
export interface PluginUpdate {
  /** The version the record named before this run. */
  from: string;
  /**
   * The new version's own account: what it writes, what it has to prove, what it
   * proved and what the stack's checks made of it — the same one an install gives,
   * because it is the same work. `recorded` is whether the update holds.
   */
  install: PluginInstall;
  /**
   * Every service of the installed version that stops, named before any of them
   * does.
   */
  interrupts: string[];
  /** The plugin this is about. */
  plugin: string;
  /**
   * Each starting file whose placeholders the new version changes, as the installed
   * version shipped it and as the new one ships it. The file on the machine is left as
   * it is, so this is what it was seeded from set against what the new version would
   * seed it from.
   */
  reshipped: PluginReshipped[];
  /**
   * Where the update did not hold, what putting the version it replaced back came
   * to. Absent on a rehearsal and on an update that held.
   */
  restored?: PluginRestored | null;
  /**
   * What stopped the new version before its proofs could be asked, where something
   * did: a write that would not land, a container that would not start, or a record
   * that could not be written. A proof or a check that did not hold is in `install`.
   */
  stopped?: string | null;
  /** The version this run installs, or would. */
  to: string;
  /**
   * What putting the installed version's changes back came to, or would come to.
   *
   * Where the plugin's own configuration directory holds what its service wrote, it
   * is named here as still standing, which on an update is the point: the new
   * version is started against the same directory, and an update that took it would
   * be a reinstall that lost everything the old one knew.
   */
  went_back: UndoReversal;
}

/** What the stack's own checks made of an install. */
export interface PluginVerification {
  /**
   * Every check this install made worse.
   *
   * Empty is the answer an install needs, and it is the common one. What is here
   * is what takes the install back.
   */
  broke: PluginChangedCheck[];
  /**
   * Every check nothing could be concluded about across the two readings.
   *
   * Reported and never acted on. *I could not tell* is not *it is still broken*,
   * and an install reversed because a check could not reach a provider it also
   * could not reach an hour ago would be punishing a plugin for the weather. It is
   * said out loud rather than dropped, because the assurance an operator thought
   * they had is the thing that went.
   */
  unsettled: PluginChangedCheck[];
}

/**
 * An ask several services claim and nothing has chosen between, so it reaches
 * nothing.
 */
export interface WiringContest {
  /** The service that asked. */
  by: string;
  /** What it asked for. */
  capability: string;
  /** Every claimant, named — a plugin's with the plugin beside it. */
  claimants: string[];
}
