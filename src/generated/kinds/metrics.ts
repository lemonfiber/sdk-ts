// Generated from the lemonfiber contract. Do not edit.
// The `metrics` envelope, and the shapes only `metrics` carries.
// Regenerate with `npm run contract:generate`.

import type { Instant } from "../shared/instant.js";

/** The envelope carrying `metrics`. */
export interface MetricsEnvelope {
  api_version: number;
  data: MetricsReport;
  host?: string | null;
  job?: string | null;
  kind: "metrics";
}

/** Where the metrics pipeline stands, and what a metrics command did with it. */
export interface MetricsReport {
  /** The bytes the store holds. */
  bytes: number;
  /** Whether this machine runs the scraper. */
  hosted: boolean;
  /** How many days are kept. */
  keep_days: number;
  /**
   * The bytes the store is projected to hold: the bytes a day over the last seven days,
   * over the days kept.
   */
  projected_bytes: number;
  /** Whether this was a rehearsal: a scrape asked for scrapes nothing. */
  rehearsed: boolean;
  /** Where it stands. */
  state: MetricsState;
  /** Each service in the stack, scraped or unmonitored. */
  targets: MetricsTarget[];
}

/** Where the metrics pipeline stands. */
export type MetricsState = "unconfigured" | "healthy" | "partial" | "stale" | "unconfigured-store";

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
export type TargetState = "up" | "down" | "unmonitored";
