// Generated from the lemonfiber contract. Do not edit.
// Some of the shapes `plugins` and `undo` both carry; `shared/action` gathers them all.
// Regenerate with `npm run contract:generate`.

import type { Undo, UndoLeft, UndoNoted } from "./action-delete.js";
import type { UndoDeleting, UndoneUpdate } from "../book-unit.js";
import type { CredentialGrantEnded } from "../credential-grant-ended.js";
import type { CredentialGranted } from "../credential-grant-state.js";
import type { Unsettled } from "../unsettled.js";

/**
 * What putting a run back came to.
 *
 * A report rather than a bare list, because it is what an envelope carries and an
 * envelope carries a document. Two lists, and the second is the one that matters when
 * it is not empty: what went back, and what did not with the reason it did not.
 */
export interface UndoReversal {
  /**
   * Every title whose files a curator would be asked to delete, or was, with how many stood
   * before and what became of them.
   */
  deletes?: UndoDeleting[];
  /**
   * Every grant to a third-party plugin putting these changes back ended, or would end;
   * each says the plugin may still hold the credential.
   */
  ended?: CredentialGrantEnded[];
  /**
   * Every grant to a third-party plugin putting these changes back gave again, or would
   * give again.
   */
  given?: CredentialGranted[];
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
   * The name of what this rehearsal said would be deleted, to be carried back with the
   * yes; left out where nothing would be, and where the run is no rehearsal.
   */
  offer?: string | null;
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
  /** Each step that follows putting these changes back and did not come through. */
  unsettled?: Unsettled[];
  /**
   * What putting an update of a plugin back does with its versions and its data, where
   * that is what was put back.
   */
  update?: UndoneUpdate | null;
  /**
   * What is said of each monitor the outside watcher lost to it, its history with it, or
   * would lose on a rehearsal, or why it kept one back. Absent where it lost none.
   */
  watched?: string | null;
}
