// Generated from the lemonfiber contract. Do not edit.
// Every value the contract marks secret, by where it is held.
// Regenerate with `npm run contract:generate`.

/**
 * Where a value may hold one the contract marks secret: the declaration it is, by name;
 * each item or value of a list or a map; or an object's fields, each secret or reaching one.
 */
export type SecretReach =
  | string
  | { readonly each: readonly SecretReach[] }
  | { readonly fields: { readonly [key: string]: true | readonly SecretReach[] } };

/** Where every kind's envelope, every route's body and every declaration holds a value the contract marks secret. */
export interface Secrets {
  readonly kinds: { readonly [kind: string]: readonly SecretReach[] };
  readonly bodies: { readonly [route: string]: readonly SecretReach[] };
  readonly shapes: { readonly [name: string]: readonly SecretReach[] };
}

/** Every value the contract marks secret, by where it is held; a kind, body or declaration holding none is absent. */
export const SECRETS: Secrets = {
  kinds: {},
  bodies: {},
  shapes: {},
};
