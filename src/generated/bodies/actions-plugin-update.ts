// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/plugin-update` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

import type { Signer } from "../shared/signer.js";

/** What the `plugin-update` action is posted with. */
export interface ActionsPluginUpdateBody {
  /**
   * Every value a recipe would carry elsewhere that is approved, as `value@destination`,
   * every privileged shape, as `shape@service`, and every credential granted to a
   * plugin, as `setting@plugin`, exactly as the reading lists them.
   */
  approved?: string[];
  /**
   * Every credential of another service a plugin's reading names that the operator
   * declines, as `setting@plugin`, exactly as the reading lists it: it does not cross,
   * and the install or update goes on without it.
   */
  declined?: string[];
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /**
   * Every value the operator supplies for an input a recipe asks for, as `name=value`.
   * What follows the `=` may be a secret, and is never repeated back.
   */
  inputs?: string[];
  /**
   * What was read before answering — the offer a repair's yes was read in, the
   * listing a restore's was, what a replacement would stop — as it named itself.
   */
  offer?: string | null;
  /**
   * The plugin an update or a removal acts on, by the id the record of what is
   * installed lists it under.
   */
  plugin?: string | null;
  /**
   * Who the operator names as signing a plugin's images: each a P-256 public key as
   * `{"pem": …}`, or a keyless identity as `{"issuer": …, "subject": …, "repository": …}`.
   * Checked for a source the operator names, and never applied to a plugin named from the
   * catalogue or the bundle.
   */
  signers?: Signer[];
  /**
   * Where a plugin comes from: its name in the catalogue, its directory on this
   * machine or the `plugin.toml` inside it, or a git repository, at a branch, tag or
   * commit named after its last `@`. An update given none takes the plugin's own id in
   * the catalogue.
   */
  source?: string | null;
}
