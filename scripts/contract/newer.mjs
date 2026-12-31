/**
 * An answer with one of its words replaced by one its closed set does not list,
 * as a stack newer than the reader may send it.
 */

/** A word no closed set of the contract lists. */
export const NEWER = "a-word-from-a-newer-stack";

/** `value` with the word at a place one its set does not list. */
export function withNewer(value, { at, isKey }) {
  const [step, ...rest] = at;
  if (step === undefined) return NEWER;
  if (Array.isArray(value)) {
    return value.map((item, index) =>
      index === step ? withNewer(item, { at: rest, isKey }) : item,
    );
  }
  const isNamed = isKey && rest.length === 0;
  return Object.fromEntries(
    Object.entries(value).map(([key, held]) => {
      if (key !== step) return [key, held];
      return isNamed ? [NEWER, held] : [key, withNewer(held, { at: rest, isKey })];
    }),
  );
}
