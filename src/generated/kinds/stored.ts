// Generated from the lemonfiber contract. Do not edit.
// The `stored` envelope, and the shapes only `stored` carries.
// Regenerate with `npm run contract:generate`.

import type { UninstallBackups } from "../shared/uninstall-backups.js";

/** One thing lemonfiber keeps on this machine. */
export interface Kept {
  /** Where it is, in full. */
  at: string;
  /**
   * Whether it holds a credential, which is what decides how carefully a copy of
   * it has to be treated.
   */
  secret: boolean;
  /** What it is, in the operator's words. */
  what: string;
  /** Why it is kept. */
  why: string;
}

/** A directory everything lemonfiber keeps sits under. */
export interface Root {
  /** The directory itself. */
  at: string;
  /** What lives under it, and what losing it would cost. */
  what: string;
}

/** Everything lemonfiber keeps on this machine, and what became of it. */
export interface Stored {
  /**
   * What this listing names itself, where a removal was asked for and the container engine did
   * not say whether a service still runs: given back as `unseen`, exactly this goes all the
   * same.
   */
  agreement?: string | null;
  /** That a removal makes no backup, and how to keep what it takes. */
  backup: string;
  /** What is on this machine that is not lemonfiber's to keep or remove. */
  beside: StoredBeside[];
  /**
   * Each job this machine keeps running for lemonfiber, which a removal takes off it but
   * for another installation's. Nothing where they could not be read.
   */
  jobs?: StoredJob[] | null;
  /** Each thing kept, configuration first and then what can be made again. */
  kept: Kept[];
  /** The backups, where they are all that is left of what lemonfiber keeps here. */
  only_backups?: UninstallBackups | null;
  /**
   * Whether this was a rehearsal: what would have happened, with none of it done.
   *
   * Said in a field of its own so that a rehearsal is never told from the real run by
   * its wording alone.
   */
  rehearsed: boolean;
  /** Whether this run removed any of it. */
  removal: StoredRemoval;
  /** The two directories all of it lives under. */
  roots: Root[];
  /**
   * Each service still running, by its id, which a removal is refused for. Nothing where
   * the container engine did not say.
   */
  running?: string[] | null;
  /** Each service whose own files lie in those directories, and so go with them. */
  services: StoredService[];
}

/** Something on this machine that lemonfiber neither keeps nor removes. */
export interface StoredBeside {
  /** What it is. */
  what: string;
  /** Whose it is, and why it is not lemonfiber's to take away. */
  why: string;
}

/** The envelope carrying `stored`. */
export interface StoredEnvelope {
  api_version: number;
  data: Stored;
  host?: string | null;
  job?: string | null;
  kind: "stored";
}

/** A job this machine keeps running for lemonfiber. */
export interface StoredJob {
  /** Why a removal leaves it, where it is another installation's. */
  kept?: string | null;
  /** The name it is installed under. */
  name: string;
  /** What it does. */
  what: string;
}

/** Something a removal could not take away. */
export interface StoredLeft {
  /** The path that is still there. */
  at: string;
  /** What the machine said about it, so it can be finished by hand. */
  why: string;
}

/** Whether anything was removed on this run, and what became of it. */
export type StoredRemoval = StoredRemovalNotAsked | StoredRemovalUnconfirmed | StoredRemovalDone;

/** Carried out. */
export interface StoredRemovalDone {
  /** The directories that are gone. */
  gone: string[];
  /** What could not be removed, each with the reason. */
  left: StoredLeft[];
  state: "done";
}

/** Nobody asked. This is a listing. */
export interface StoredRemovalNotAsked {
  state: "not-asked";
}

/** Asked for without the agreement it takes, so nothing was touched. */
export interface StoredRemovalUnconfirmed {
  state: "unconfirmed";
}

/**
 * A service's own files among what is kept: what it wrote itself, which nothing can make
 * again.
 */
export interface StoredService {
  /** Each directory of its own there is. */
  at: string[];
  /** The service, by its id. */
  service: string;
}
