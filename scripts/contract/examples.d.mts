/** One place in an answer that holds a word of a closed set. */
export interface ClosedWord {
  /** The set it is of: the definition's name, or where the field stands. */
  readonly of: string;
  /** Where it stands in the answer's `data`, a key or an index at a time. */
  readonly at: readonly (string | number)[];
  /** Whether it is the key a variant is held under, rather than a value. */
  readonly isKey: boolean;
}

/** One kind's example answer, with every place in it a newer stack may answer otherwise. */
export interface Example {
  /** The whole envelope, as the contract writes it. */
  readonly answer: {
    readonly api_version: string;
    readonly kind: string;
    readonly data: unknown;
  };
  /** Each word of a closed set it holds. */
  readonly closed: readonly ClosedWord[];
}

/** A word no closed set of the contract lists. */
export declare const NEWER: string;

/** Every kind the contract gives an example answer of, by its name. */
export declare const EXAMPLES: Readonly<Record<string, Example>>;

/** An answer's `data` with the word at one place one its set does not list. */
export declare function withNewer(data: unknown, place: ClosedWord): unknown;
