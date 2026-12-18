// Generated from the lemonfiber contract. Do not edit.
// The shapes `plugins` and `undo` both carry.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "./instant.js";

/**
 * What an undo does.
 *
 * Tagged by what it does rather than by the field it sits in, so a reader parsing
 * one branches on a word rather than on which keys are present.
 */
export type Action = ActionRemove | ActionRestore | ActionDelete | ActionWithdraw | ActionRewind | ActionReseed | ActionMoveBack | ActionRenameBack | ActionKeepCopy | ActionRepin | ActionReconfigure | ActionRevoke | ActionReinstate | ActionRevokeDevice | ActionReinstateDevice | ActionPushEndpoint | ActionKeepMetadata | ActionLetIn | ActionLeaveCleaned | ActionResettle | ActionRegrab | ActionUnask | ActionRegrant | ActionRehold | ActionUnreplaced | ActionUnrepinned | ActionUnmoved | ActionRun | ActionUnrouted | ActionUnsynced | ActionLeave;

/** Remove a path that was created. */
export interface ActionDelete {
  does: "delete";
  /** The path to remove. */
  path: string;
}

/**
 * Keep the copy of a volume where it is: the volume was never changed, so nothing
 * is put back.
 */
export interface ActionKeepCopy {
  does: "keep-copy";
  /** Where the copy is. */
  to: string;
  /** The volume it was copied from. */
  volume: string;
}

/**
 * Leave the authenticator metadata imported as it stands.
 *
 * Worked out so the record of an import has a reversal to name, and never carried
 * out: an older file would bring back what the newer one changed.
 */
export interface ActionKeepMetadata {
  does: "keep-metadata";
  /** The serial number of the file imported. */
  serial: number;
}

/**
 * Leave the operator's overlay as it is.
 *
 * Worked out so the record of a change to it has a reversal to name, and never
 * carried out: lemonfiber does not write the operator's own file.
 */
export interface ActionLeave {
  does: "leave";
  /** The overlay. */
  path: string;
}

/**
 * Leave a file library cleanup deleted as it stands.
 *
 * Worked out so the record of a cleanup has a reversal to name, and never carried out:
 * a fresh request fetches the title again.
 */
export interface ActionLeaveCleaned {
  does: "leave-cleaned";
  /** Where the file was. */
  path: string;
}

/**
 * Leave a device a member let in as it stands.
 *
 * Worked out so the record of an approval has a reversal to name, and never carried
 * out: the device holds its own session at the media server.
 */
export interface ActionLetIn {
  does: "let-in";
  /** The member, by the name they are known by. */
  member: string;
}

/**
 * Move a service's state back to where it was.
 *
 * Only where nothing has taken its old place, and only from where it was moved to.
 */
export interface ActionMoveBack {
  does: "move-back";
  /** Where it goes back to. */
  from: string;
  /** Where it is now. */
  to: string;
}

/**
 * Leave a push endpoint as it stands.
 *
 * Worked out so the record of a registration or a removal has a reversal to name, and
 * never carried out: only the phone holds what a registration is made from.
 */
export interface ActionPushEndpoint {
  does: "push-endpoint";
  /** The endpoint's name. */
  name: string;
}

/**
 * Put one field of a service's own resource back to what it held.
 *
 * The only reversal that needs the service itself: the value lives inside it,
 * and nothing on the host can write it. A reversal that cannot reach the
 * service says so rather than reporting the field restored.
 */
export interface ActionReconfigure {
  does: "reconfigure";
  /** The field to put back. */
  field: string;
  /** The identifier to change. */
  id: string;
  /** The kind of resource. */
  resource: string;
  /** What to put back, or `None` where it held nothing. */
  value?: string | null;
}

/**
 * Ask a curator to grab a release again by its fingerprint and lift its blocklist
 * entry.
 */
export interface ActionRegrab {
  does: "regrab";
  /** The kind of media the curator files it as. */
  kind: VideoKind;
  /** The release's fingerprint. */
  release: string;
  /** The curator's id for the title. */
  title: number;
}

/** Give a grant back to a plugin, or end one it was given. */
export interface ActionRegrant {
  does: "regrant";
  /** Whether to give it, rather than end it. */
  give: boolean;
  /** The grant, by the setting the credential is held under. */
  grant: PluginGrant;
  /** The plugin the grant is of. */
  plugin: string;
}

/** Put a secret in the secret store back to the value it held. */
export interface ActionRehold {
  does: "rehold";
  /** The fingerprint of the value to put back, or `None` to forget it. */
  earlier?: string | null;
  /** The environment file's setting it goes back to, where it was moved out of one. */
  filed?: string | null;
  /** The fingerprint of what lemonfiber kept, which has to still be there. */
  kept?: string | null;
  /** The secret's name. */
  name: string;
}

/**
 * Make a revoked key good again.
 *
 * Worked out so the record of a revoke has a reversal to name, and never carried
 * out: a key is revoked because something should stop holding it, and reinstating
 * it would hand back what the revoke took away. Whatever still needs a key is
 * minted a new one.
 */
export interface ActionReinstate {
  does: "reinstate";
  /** The key's name. */
  name: string;
}

/**
 * Make a revoked device key good again.
 *
 * Worked out so the record of a revoke has a reversal to name, and never carried
 * out, for the reason [`Action::Reinstate`] never is.
 */
export interface ActionReinstateDevice {
  does: "reinstate-device";
  /** The device key's name. */
  name: string;
}

/** Remove the resource that was created. */
export interface ActionRemove {
  does: "remove";
  /** The identifier to remove. */
  id: string;
  /** The kind of resource. */
  resource: string;
}

/**
 * Move a value in the environment file back to the key it was under.
 *
 * Only where the key it is under now holds a value and the one it goes back to holds
 * none.
 */
export interface ActionRenameBack {
  does: "rename-back";
  /** The key it goes back to. */
  from: string;
  /** The key it is under now. */
  to: string;
}

/**
 * Pin a service back to the version it was standing on.
 *
 * The one reversal nothing in this product carries out. Which version runs is
 * decided by the materialised stack and by what Compose was told to start, and
 * a reversal of settings and files reaches neither — so this is worked out,
 * reported, and left for the operator rather than attempted.
 */
export interface ActionRepin {
  /**
   * The version this run moved it to, which has to still be the one running
   * for putting the old one back to be putting anything back.
   */
  current: string;
  does: "repin";
  /** The version to put back. */
  previous: string;
}

/**
 * Write the value the secret store holds of a plugin's minted secret back into a
 * starting file, where the shipped file puts the placeholder.
 *
 * Only where it still holds what was written. One written since is somebody else's
 * work now, and is left exactly as it is.
 */
export interface ActionReseed {
  does: "reseed";
  /** The file to write back. */
  path: string;
  /** The plugin the secret is of. */
  plugin: string;
  /** The secret, by its id. */
  secret: string;
  /** The checksum of what lemonfiber wrote, which has to still be what is there. */
  written: number;
}

/** Put a setting in the settings store back to what it held. */
export interface ActionResettle {
  does: "resettle";
  /** The environment file's setting it goes back to, where it was moved out of one. */
  filed?: string | null;
  /** The setting's name. */
  name: string;
  /** What lemonfiber recorded, which has to still be there. */
  recorded?: string | null;
  /** What to put back, or `None` to clear it. */
  value?: string | null;
}

/** Restore a value, or remove it where there was none before (`None`). */
export interface ActionRestore {
  does: "restore";
  /** The setting to restore. */
  key: string;
  /** What to restore it to, or `None` to remove it. */
  value?: string | null;
  /**
   * What lemonfiber put there, which has to still be there for putting the
   * old value back to be putting anything back.
   *
   * Carried so that a reversal can ask whether it is undoing its own work.
   * Without it a reversal knows only what it would like the setting to say,
   * and a setting the operator has since chosen for themselves reads exactly
   * like one nobody has touched.
   */
  wrote: string;
}

/** Revoke the key a mint made. */
export interface ActionRevoke {
  does: "revoke";
  /** The key's name. */
  name: string;
}

/** Revoke the device key a registration made. */
export interface ActionRevokeDevice {
  does: "revoke-device";
  /** The device key's name. */
  name: string;
}

/**
 * Write a file back to what it held before lemonfiber wrote over it.
 *
 * Only where it still holds what was written. One written since is somebody
 * else's work now, and is left exactly as it is.
 */
export interface ActionRewind {
  does: "rewind";
  /** The file to write back. */
  path: string;
  /** What to write back into it. */
  previous: string;
  /**
   * The checksum of what lemonfiber wrote, which has to still be what is there
   * for writing the old text back to be undoing lemonfiber's own work.
   */
  written: number;
}

/** Start a service again, or stop it again. */
export interface ActionRun {
  does: "run";
  /** Whether it is left running. */
  running: boolean;
  /** The service. */
  service: string;
}

/**
 * Ask a curator to remove what a member asked it for, and take the ask the core
 * keeps for it off the household list; nothing where the curator held some of it
 * before.
 */
export interface ActionUnask {
  does: "unask";
  /** The ask the core keeps for it, by its reference. */
  kept: string;
  /** The curator's reference for it. */
  reference: string;
  /** What was asked for. */
  unit: Unit;
  /** Whether the curator held none of it before. */
  whole: boolean;
}

/**
 * Leave one of lemonfiber's own guards on its plugin.
 *
 * Worked out so the record of the move has a reversal to name, and never carried out:
 * the release that moved the guard moves it for good.
 */
export interface ActionUnmoved {
  does: "unmoved";
  /** The stack's own service the guard's plugin took the place of. */
  service: string;
}

/**
 * Leave the certificate paired phones pin as it is.
 *
 * Worked out so the record of a replacement has a reversal to name, and never carried
 * out: a phone paired against the one it replaced is paired again instead.
 */
export interface ActionUnrepinned {
  does: "unrepinned";
}

/**
 * Leave the media server's internal certificate as it is.
 *
 * Worked out so the record of a replacement has a reversal to name, and never carried
 * out: the certificate is put back only by replacing it again.
 */
export interface ActionUnreplaced {
  does: "unreplaced";
  /** The media server's service. */
  service: string;
}

/**
 * Leave a service's way out of the machine as an apply handed it.
 *
 * Worked out so the record of handing it has a reversal to name, and never carried
 * out: the next apply hands it the route the stack comes to.
 */
export interface ActionUnrouted {
  does: "unrouted";
  /** The service. */
  service: string;
}

/**
 * Leave a curator as a quality sync left it.
 *
 * Worked out so the record of a sync has a reversal to name, and never carried out:
 * a curator is put back by syncing it again.
 */
export interface ActionUnsynced {
  /** The curator, by name. */
  curator: string;
  does: "unsynced";
}

/**
 * Take a region lemonfiber wrote back out of the file it was written into.
 *
 * Only where the region is still what was written. One that was edited since, or
 * whose markers were, is somebody else's work now, and is left exactly as it is.
 */
export interface ActionWithdraw {
  does: "withdraw";
  /**
   * The same file beneath the stack directory, as the record of what lemonfiber
   * materialised names it.
   */
  key: string;
  /** Whose region it is, as its markers name it. */
  owner: string;
  /** The file the region is in. */
  path: string;
  /**
   * The checksum of what was written between the markers, which has to still be
   * what is there for taking it out to be taking out lemonfiber's own work.
   */
  written: number;
}

/** What a member asks a curator of books for. */
export type BookUnit = "book" | "author" | "series";

/** What a member asks a curator of music for. */
export type MusicUnit = "album" | "artist";

/**
 * A credential of another service the operator granted a third-party plugin, named by
 * the setting it is held under and never by its value.
 */
export interface PluginGrant {
  /**
   * The plugin's service whose ask a connection carries the credential for; absent on
   * a grant a secret asks.
   */
  asks?: string | null;
  /**
   * When the operator approved it, as the record stamps every change.
   * Absent on an offer's account of a grant, which nobody has approved yet.
   */
  at?: Instant | null;
  /** The setting the credential is held under, as the credentials read names it. */
  credential: string;
  /**
   * The capability of the plugin's own it was granted to fill, or on a grant an ask
   * carries, the capability the plugin's service asks for.
   */
  for: string;
  /** The service whose credential it is. */
  of: string;
}

/** A single reversal, for the surface to carry out. */
export interface Undo {
  /** What reversing it does. */
  action: Action;
  /** The service or file to reverse it against. */
  target: string;
}

/** One change a reversal did not put back, and why it did not. */
export interface UndoLeft {
  /** Why it is still standing, in the operator's terms. */
  because: string;
  /** What the change was against — a service, or lemonfiber's own environment file. */
  target: string;
}

/** What putting one change back means beyond the change itself. */
export interface UndoNoted {
  /** What goes back, what does not go with it, and what to do instead. */
  because: string;
  /** What the change was against. */
  target: string;
}

/**
 * What putting a run back came to.
 *
 * A report rather than a bare list, because it is what an envelope carries and an
 * envelope carries a document. Two lists, and the second is the one that matters when
 * it is not empty: what went back, and what did not with the reason it did not.
 */
export interface UndoReversal {
  /**
   * What was not put back, each with the reason it was not.
   *
   * A reversal an operator asked for by name has to say what it did *not* do. Five
   * changes asked back and three carried out is a machine in a state nobody has been
   * told about, and "some of it worked" is the sentence that makes somebody go
   * looking by hand. Empty where everything went back, which is the common case.
   *
   * On a run that only said what it would do, this is what it cannot promise: a
   * change that goes back through the service that made it goes back only where that
   * service is answering, and a rehearsal has not asked one.
   */
  left: UndoLeft[];
  /**
   * What putting these changes back means beyond the changes themselves.
   *
   * Empty on almost every run. What lands here is a change the judgement can put
   * back in full and that still leaves something behind — the one in force today
   * being a setting that re-points where data lives, which goes back while the
   * library stays exactly where it was moved to.
   *
   * Neither list above can carry it. It did not fail to go back, so it is not what
   * was left; and reporting only that it went back would send an operator looking
   * for their files at an address that no longer names them.
   */
  noted?: UndoNoted[];
  /**
   * Whether this run only said what it would put back.
   *
   * A flag rather than a second shape, because the two lists mean the same thing
   * either way and a caller reading them should read one document. What changes is
   * the tense a surface says them in.
   */
  rehearsed: boolean;
  /**
   * What was put back, in the order it was — or, on a run that only said what it
   * would do, what would go back.
   */
  reversed: Undo[];
}

/** What one ask is for, within its medium. */
export type Unit = UnitMusic | UnitBooks;

/** A book, a whole author or a series. */
export interface UnitBooks {
  medium: "books";
  unit: BookUnit;
}

/** An album or a whole artist. */
export interface UnitMusic {
  medium: "music";
  unit: MusicUnit;
}

/**
 * Whether a title a curator of video files is a series or a film, as a document that
 * names one of those two alone publishes it.
 */
export type VideoKind = "tv" | "movies";
