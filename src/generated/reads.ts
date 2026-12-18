// Generated from the lemonfiber contract. Do not edit.
// Every read the web API serves, by the name it goes by, and what each takes and answers with.
// Regenerate with `npm run contract:generate`.

import type { ByKind } from "./envelope.js";

/** One value a query parameter carries. */
export type Scalar = string | number | boolean;

/** Every read answered with a document, by name: its path, the segments of it a caller fills, the parameters it takes, and the kinds it answers with. */
export const READS = {
  "version": { path: "/api/version", segments: [], parameters: [], kinds: ["version"] },
  "forms": { path: "/api/forms", segments: [], parameters: [{ name: "form", repeatable: true }], kinds: ["forms", "preview"] },
  "status": { path: "/api/status", segments: [], parameters: [], kinds: ["status"] },
  "services": { path: "/api/services", segments: [], parameters: [{ name: "form", repeatable: true }], kinds: ["status"] },
  "checks": { path: "/api/checks", segments: [], parameters: [{ name: "only", repeatable: false }], kinds: ["doctor"] },
  "storage": { path: "/api/storage", segments: [], parameters: [], kinds: ["doctor"] },
  "requests": { path: "/api/requests", segments: [], parameters: [{ name: "member", repeatable: false }, { name: "defaults", repeatable: false }], kinds: ["household"] },
  "held": { path: "/api/held", segments: [], parameters: [{ name: "member", repeatable: false }, { name: "defaults", repeatable: false }, { name: "most", repeatable: false }], kinds: ["held"] },
  "held/{id}": { path: "/api/held/{id}", segments: ["id"], parameters: [{ name: "member", repeatable: false }, { name: "defaults", repeatable: false }], kinds: ["title"] },
  "metrics/dashboards/{name}": { path: "/api/metrics/dashboards/{name}", segments: ["name"], parameters: [{ name: "range", repeatable: false }], kinds: ["metrics-dashboard"] },
  "watching": { path: "/api/watching", segments: [], parameters: [{ name: "member", repeatable: false }, { name: "most", repeatable: false }], kinds: ["part-way"] },
  "channels": { path: "/api/channels", segments: [], parameters: [{ name: "member", repeatable: false }], kinds: ["channels"] },
  "guide": { path: "/api/guide", segments: [], parameters: [{ name: "member", repeatable: false }], kinds: ["guide"] },
  "askable": { path: "/api/askable", segments: [], parameters: [{ name: "member", repeatable: false }, { name: "term", repeatable: false }, { name: "after", repeatable: false }, { name: "kind", repeatable: false }, { name: "unit", repeatable: false }], kinds: ["askable"] },
  "askable/kinds": { path: "/api/askable/kinds", segments: [], parameters: [{ name: "member", repeatable: false }], kinds: ["askable-kinds"] },
  "playing": { path: "/api/playing", segments: [], parameters: [{ name: "member", repeatable: false }], kinds: ["playing"] },
  "hosting": { path: "/api/hosting", segments: [], parameters: [], kinds: ["hosting"] },
  "front-door": { path: "/api/front-door", segments: [], parameters: [], kinds: ["front-door"] },
  "stack": { path: "/api/stack", segments: [], parameters: [], kinds: ["stack"] },
  "settled": { path: "/api/settled", segments: [], parameters: [], kinds: ["settled"] },
  "in-flight": { path: "/api/in-flight", segments: [], parameters: [{ name: "forms", repeatable: true }, { name: "services", repeatable: true }], kinds: ["in-flight"] },
  "served": { path: "/api/served", segments: [], parameters: [], kinds: ["served"] },
  "notify": { path: "/api/notify", segments: [], parameters: [], kinds: ["notify"] },
  "notify/mine": { path: "/api/notify/mine", segments: [], parameters: [{ name: "member", repeatable: false }], kinds: ["notify-mine"] },
  "news": { path: "/api/news", segments: [], parameters: [], kinds: ["news-items"] },
  "trace": { path: "/api/trace", segments: [], parameters: [{ name: "term", repeatable: false }, { name: "season", repeatable: false }], kinds: ["trace"] },
  "stuck": { path: "/api/stuck", segments: [], parameters: [], kinds: ["stuck"] },
  "automations": { path: "/api/automations", segments: [], parameters: [], kinds: ["automations"] },
  "subtitles": { path: "/api/subtitles", segments: [], parameters: [], kinds: ["subtitles"] },
  "subtitles/languages": { path: "/api/subtitles/languages", segments: [], parameters: [], kinds: ["subtitle-languages"] },
  "cross-seed": { path: "/api/cross-seed", segments: [], parameters: [], kinds: ["cross-seed"] },
  "announce": { path: "/api/announce", segments: [], parameters: [], kinds: ["announce"] },
  "playback-stats": { path: "/api/playback-stats", segments: [], parameters: [], kinds: ["playback-stats"] },
  "cleanup": { path: "/api/cleanup", segments: [], parameters: [], kinds: ["cleanup"] },
  "metrics": { path: "/api/metrics", segments: [], parameters: [], kinds: ["metrics"] },
  "watched": { path: "/api/watched", segments: [], parameters: [{ name: "member", repeatable: false }], kinds: ["viewing-history"] },
  "boot": { path: "/api/boot", segments: [], parameters: [], kinds: ["boot"] },
  "walkthrough/offer": { path: "/api/walkthrough/offer", segments: [], parameters: [], kinds: ["walkthrough-offer"] },
  "watcher": { path: "/api/watcher", segments: [], parameters: [], kinds: ["watcher"] },
  "copying": { path: "/api/copying", segments: [], parameters: [], kinds: ["copying"] },
  "queue": { path: "/api/queue", segments: [], parameters: [], kinds: ["queue"] },
  "config": { path: "/api/config", segments: [], parameters: [{ name: "key", repeatable: false }], kinds: ["config"] },
  "quality": { path: "/api/quality", segments: [], parameters: [{ name: "release", repeatable: false }, { name: "media_type", repeatable: false }], kinds: ["quality"] },
  "explain": { path: "/api/explain", segments: [], parameters: [{ name: "word", repeatable: false }], kinds: ["glossary", "word"] },
  "backups": { path: "/api/backups", segments: [], parameters: [], kinds: ["archives"] },
  "outbound": { path: "/api/outbound", segments: [], parameters: [], kinds: ["outbound"] },
  "provenance": { path: "/api/provenance", segments: [], parameters: [], kinds: ["provenance"] },
  "catalogue": { path: "/api/catalogue", segments: [], parameters: [], kinds: ["catalogue"] },
  "stored": { path: "/api/stored", segments: [], parameters: [], kinds: ["stored"] },
  "uninstall": { path: "/api/uninstall", segments: [], parameters: [{ name: "tier", repeatable: false }], kinds: ["uninstall"] },
  "space": { path: "/api/space", segments: [], parameters: [], kinds: ["space"] },
  "bandwidth": { path: "/api/bandwidth", segments: [], parameters: [], kinds: ["bandwidth"] },
  "clients": { path: "/api/clients", segments: [], parameters: [], kinds: ["clients"] },
  "alerts": { path: "/api/alerts", segments: [], parameters: [], kinds: ["alerts"] },
  "credentials": { path: "/api/credentials", segments: [], parameters: [], kinds: ["credentials"] },
  "migration": { path: "/api/migration", segments: [], parameters: [], kinds: ["migration"] },
  "history": { path: "/api/history", segments: [], parameters: [], kinds: ["history"] },
  "update": { path: "/api/update", segments: [], parameters: [{ name: "what", repeatable: false }, { name: "to", repeatable: false }], kinds: ["self-update", "update"] },
  "plugins": { path: "/api/plugins", segments: [], parameters: [], kinds: ["plugins"] },
  "plugins/catalogue": { path: "/api/plugins/catalogue", segments: [], parameters: [], kinds: ["plugin-catalogue"] },
  "wiring": { path: "/api/wiring", segments: [], parameters: [], kinds: ["wiring"] },
  "settings": { path: "/api/settings", segments: [], parameters: [], kinds: ["settings"] },
  "logs": { path: "/api/logs", segments: [], parameters: [{ name: "form", repeatable: true }, { name: "service", repeatable: true }, { name: "tail", repeatable: false }, { name: "follow", repeatable: false }], kinds: ["job", "log"] },
} as const;

/** The name of a read answered with a document. */
export type ReadName = keyof typeof READS;

/** What each read takes: each segment of its path a caller fills, always; a repeatable parameter as one value or a list, any other as one value, and nothing sent for undefined. */
export interface ReadQuery {
  "version": Record<string, never>;
  "forms": { form?: Scalar | readonly Scalar[] | undefined };
  "status": Record<string, never>;
  "services": { form?: Scalar | readonly Scalar[] | undefined };
  "checks": { only?: Scalar | undefined };
  "storage": Record<string, never>;
  "requests": { member?: Scalar | undefined; defaults?: Scalar | undefined };
  "held": { member?: Scalar | undefined; defaults?: Scalar | undefined; most?: Scalar | undefined };
  "held/{id}": { id: Scalar; member?: Scalar | undefined; defaults?: Scalar | undefined };
  "metrics/dashboards/{name}": { name: Scalar; range?: Scalar | undefined };
  "watching": { member?: Scalar | undefined; most?: Scalar | undefined };
  "channels": { member?: Scalar | undefined };
  "guide": { member?: Scalar | undefined };
  "askable": { member?: Scalar | undefined; term?: Scalar | undefined; after?: Scalar | undefined; kind?: Scalar | undefined; unit?: Scalar | undefined };
  "askable/kinds": { member?: Scalar | undefined };
  "playing": { member?: Scalar | undefined };
  "hosting": Record<string, never>;
  "front-door": Record<string, never>;
  "stack": Record<string, never>;
  "settled": Record<string, never>;
  "in-flight": { forms?: Scalar | readonly Scalar[] | undefined; services?: Scalar | readonly Scalar[] | undefined };
  "served": Record<string, never>;
  "notify": Record<string, never>;
  "notify/mine": { member?: Scalar | undefined };
  "news": Record<string, never>;
  "trace": { term?: Scalar | undefined; season?: Scalar | undefined };
  "stuck": Record<string, never>;
  "automations": Record<string, never>;
  "subtitles": Record<string, never>;
  "subtitles/languages": Record<string, never>;
  "cross-seed": Record<string, never>;
  "announce": Record<string, never>;
  "playback-stats": Record<string, never>;
  "cleanup": Record<string, never>;
  "metrics": Record<string, never>;
  "watched": { member?: Scalar | undefined };
  "boot": Record<string, never>;
  "walkthrough/offer": Record<string, never>;
  "watcher": Record<string, never>;
  "copying": Record<string, never>;
  "queue": Record<string, never>;
  "config": { key?: Scalar | undefined };
  "quality": { release?: Scalar | undefined; media_type?: Scalar | undefined };
  "explain": { word?: Scalar | undefined };
  "backups": Record<string, never>;
  "outbound": Record<string, never>;
  "provenance": Record<string, never>;
  "catalogue": Record<string, never>;
  "stored": Record<string, never>;
  "uninstall": { tier?: Scalar | undefined };
  "space": Record<string, never>;
  "bandwidth": Record<string, never>;
  "clients": Record<string, never>;
  "alerts": Record<string, never>;
  "credentials": Record<string, never>;
  "migration": Record<string, never>;
  "history": Record<string, never>;
  "update": { what?: Scalar | undefined; to?: Scalar | undefined };
  "plugins": Record<string, never>;
  "plugins/catalogue": Record<string, never>;
  "wiring": Record<string, never>;
  "settings": Record<string, never>;
  "logs": { form?: Scalar | readonly Scalar[] | undefined; service?: Scalar | readonly Scalar[] | undefined; tail?: Scalar | undefined; follow?: Scalar | undefined };
}

/** The envelope a read answers with, of whichever kind the contract lists for it. */
export type ReadAnswer<N extends ReadName> = ByKind[(typeof READS)[N]["kinds"][number]];

/** Every read answered with a file, by name: its path, the segments of it a caller fills, and the parameters it takes. */
export const FILES = {
  "bundle": { path: "/api/bundle/{name}", segments: ["name"], parameters: [] },
  "held/poster": { path: "/api/held/{id}/poster", segments: ["id"], parameters: [{ name: "member", repeatable: false }, { name: "defaults", repeatable: false }] },
  "held/backdrop": { path: "/api/held/{id}/backdrop", segments: ["id"], parameters: [{ name: "member", repeatable: false }, { name: "defaults", repeatable: false }] },
  "askable/poster": { path: "/api/askable/{id}/poster", segments: ["id"], parameters: [{ name: "member", repeatable: false }, { name: "kind", repeatable: false }, { name: "unit", repeatable: false }] },
  "requests/poster": { path: "/api/requests/{reference}/poster", segments: ["reference"], parameters: [{ name: "member", repeatable: false }] },
} as const;

/** What each read answered with a file takes, as `ReadQuery` says of a read answered with a document. */
export interface FileQuery {
  "bundle": { name: Scalar };
  "held/poster": { id: Scalar; member?: Scalar | undefined; defaults?: Scalar | undefined };
  "held/backdrop": { id: Scalar; member?: Scalar | undefined; defaults?: Scalar | undefined };
  "askable/poster": { id: Scalar; member?: Scalar | undefined; kind?: Scalar | undefined; unit?: Scalar | undefined };
  "requests/poster": { reference: Scalar; member?: Scalar | undefined };
}
