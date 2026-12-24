// Generated from the lemonfiber contract. Do not edit.
// The `metrics` envelope, and the shapes only `metrics` carries.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "../shared/instant.js";
import type { Proof } from "../shared/proof.js";
import type { Unlisted } from "../unlisted.js";

/** One dashboard generated from the stack, as it stands. */
export interface MetricsDashboardStanding {
  /**
   * Where the web surface draws it, opened as it is: the address pairing material
   * carries, then `/metrics/<name>`. Absent where the surface has not been served
   * encrypted on the household network.
   */
  address?: string | null;
  /** Whether its file was changed by hand, or is gone, since it was last written. */
  drifted: boolean;
  /** Each of its panels that draws nothing from the store, by its title. */
  empty?: string[];
  /** What it is named by. */
  name: string;
  /** What it is titled. */
  title: string;
}

/** The envelope carrying `metrics`. */
export interface MetricsEnvelope {
  api_version: number;
  data: MetricsReport;
  host?: string | null;
  job?: string | null;
  kind: "metrics";
}

/** The renderer settled in the stack. */
export interface MetricsRenderer {
  /**
   * Each dashboard it held outside the generated ones, changed from them, or did not hold,
   * as its last proof found, by its name.
   */
  drifted?: string[];
  /** The plugin filling `metrics.render`, by its id. */
  service: string;
}

/** Where the metrics pipeline stands, and what a metrics command did with it. */
export interface MetricsReport {
  /** The bytes the store holds. */
  bytes: number;
  /** Each dashboard generated from the stack. */
  dashboards: MetricsDashboardStanding[];
  /** Whether this machine runs the scraper. */
  hosted: boolean;
  /** How many days are kept. */
  keep_days: number;
  /**
   * The bytes the store is projected to hold: the bytes a day over the last seven days,
   * over the days kept.
   */
  projected_bytes: number;
  /** Whether the pipeline works, as its last proof found. */
  proof: Proof;
  /** Whether this was a rehearsal: a scrape asked for scrapes nothing. */
  rehearsed: boolean;
  /** The renderer, where one is settled. */
  renderer?: MetricsRenderer | null;
  /** Where it stands. */
  state: MetricsState;
  /** Each service in the stack, scraped or unmonitored. */
  targets: MetricsTarget[];
  /** Why no dashboard carries an address, and how to serve the web surface so each does. */
  unaddressed?: string | null;
}

/** Where the metrics pipeline stands. */
export type MetricsState = "unconfigured" | "healthy" | "partial" | "stale" | "unconfigured-store" | Unlisted;

/** One service in the stack, as the metrics pipeline holds it. */
export interface MetricsTarget {
  /** How many series past the most a target keeps its scrapes read today, dropped. */
  dropped: number;
  /** When it was last scraped; absent where it never has been or declares no exporter. */
  last_scrape?: Instant | null;
  /** Each series it declares that its last scrape did not hold. */
  missing?: string[];
  /** The service, by its id. */
  service: string;
  /** Whether it answered its last scrape, or declares no exporter. */
  state: TargetState;
  /** Why its last scrape failed, where it did. */
  why?: string | null;
}

/** Whether a service answered its last scrape. */
export type TargetState = "up" | "down" | "unmonitored" | Unlisted;
