// Generated from the lemonfiber contract. Do not edit.
// The `metrics-dashboard` envelope, and the shapes only `metrics-dashboard` carries.
// Regenerate with `npm run contract:generate`.

/** One dashboard, its panels drawn over a range for the web surface. */
export interface MetricsDashboard {
  /** What it is named by. */
  name: string;
  /** Its panels, in order. */
  panels: MetricsPanel[];
  /** The whole seconds it is drawn over, ending now. */
  range: number;
  /** The whole seconds between its points. */
  step: number;
  /** What it is titled. */
  title: string;
}

/** The envelope carrying `metrics-dashboard`. */
export interface MetricsDashboardEnvelope {
  api_version: number;
  data: MetricsDashboard;
  host?: string | null;
  job?: string | null;
  kind: "metrics-dashboard";
}

/** One panel of a dashboard, drawn. */
export interface MetricsPanel {
  /** The query it draws. */
  query: string;
  /** Each series it draws. */
  series: MetricsSeries[];
  /** What it is titled. */
  title: string;
  /** Why it draws nothing, where its query was refused. */
  why?: string | null;
}

/** One point of a series. */
export interface MetricsPoint {
  /** When, in whole Unix seconds. */
  at: number;
  /** Its value, always finite. */
  value: number;
}

/** One series a panel draws. */
export interface MetricsSeries {
  /** Its labels. */
  labels: { [key: string]: string };
  /** Its points, oldest first; a value that is not a finite number is not drawn. */
  points: MetricsPoint[];
}
