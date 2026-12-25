// Generated from the lemonfiber contract. Do not edit.
// A word of a closed set that this package was not generated with.
// Regenerate with `npm run contract:generate`.

declare const unlisted: unique symbol;

/**
 * A word of a closed set that this package was not generated with, exactly as
 * the server sent it. Every closed set of words an answer may carry admits
 * one, so a `switch` over the listed words needs a `default`. A listed word
 * is never one, and a string is one only where an answer carried it.
 */
export type Unlisted = string & { readonly [unlisted]: true };
