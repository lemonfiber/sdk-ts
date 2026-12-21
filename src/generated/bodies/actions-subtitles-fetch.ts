// Generated from the lemonfiber contract. Do not edit.
// The body `/api/actions/subtitles-fetch` takes, and the shapes only it carries.
// Regenerate with `npm run contract:generate`.

import type { CuratorId } from "../shared/curator-id.js";

/** What the `subtitles-fetch` action is posted with. */
export interface ActionsSubtitlesFetchBody {
  /** Whether to rehearse: write nothing, and answer with what the action would do. */
  dry_run?: boolean;
  /**
   * The curator's own id for the one item a subtitle fetch is for, as the subtitles read
   * lists each item missing a language, filed as the media type beside it; every item
   * missing a wanted language where absent.
   */
  item_id?: CuratorId | null;
  /**
   * The media type a quality choice applies to, or the one item a subtitle fetch is for
   * is filed as.
   */
  media_type?: string | null;
}
