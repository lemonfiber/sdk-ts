// Generated from the lemonfiber contract. Do not edit.
// The shapes `lifecycle`, `plugins`, `settings` and `status` all carry.
// Regenerate with `npm run contract:generate`.

/** A service held back until the operator gives what it needs to start. */
export interface Waiting {
  /** The service. */
  service: string;
  /** Everything it waits for. */
  wants: Wanted[];
}

/** One thing a service waits for, never with its value. */
export type Wanted = WantedSetting | WantedSecret | WantedService | WantedBeside;

/**
 * The service of its plugin it runs beside, which is held back itself: the one it is
 * declared `with`, or the first of those naming it in `joins`.
 */
export interface WantedBeside {
  kind: "beside";
  /** That service. */
  service: string;
}

/** A secret nobody has entered. */
export interface WantedSecret {
  kind: "secret";
  /** The secret, by its name in the secret store. */
  secret: string;
}

/** The service it runs through, which is held back itself. */
export interface WantedService {
  kind: "service";
  /** That service. */
  service: string;
}

/** A setting only the operator holds, or one holding a value outside its choices. */
export interface WantedSetting {
  /** The values it accepts, where it declares choices. */
  choices?: string[] | null;
  /** What it is for, where its manifest says. */
  description?: string | null;
  kind: "setting";
  /** The setting. */
  setting: string;
}
