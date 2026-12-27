/**
A parser for the `text/event-stream` wire format.
*/

export interface SseEvent {
  id: string | undefined;
  event: string;
  data: string;
}

/**
The most characters one event's data, or one line of it, may hold.
*/
export const MOST_HELD = 16 * 1024 * 1024;

/**
An event, or a line of one, larger than may be held.
*/
export class EventTooLarge extends Error {
  override readonly name = "EventTooLarge";

  /**
  The most characters an event may be.
  */
  readonly most = MOST_HELD;

  constructor() {
    super(
      `The stream carried an event larger than the ${String(MOST_HELD)} characters one may be.`,
    );
  }
}

interface Pending {
  id: string | undefined;
  event: string;
  data: string[];
  /**
  The characters the data holds once joined, and one more.
  */
  size: number;
}

const blank = (): Pending => ({ id: undefined, event: "message", data: [], size: 0 });

/**
Splits a field line into its name and value, per the event-stream grammar.
*/
function field(line: string): { name: string; value: string } {
  const colon = line.indexOf(":");
  if (colon === -1) return { name: line, value: "" };
  const name = line.slice(0, colon);
  const raw = line.slice(colon + 1);
  return { name, value: raw.startsWith(" ") ? raw.slice(1) : raw };
}

/**
Accumulates chunks and emits events as they complete.

A chunk may split a line, and a line may split a UTF-8 sequence, so text is
held until a newline arrives and an event is held until a blank line does.

Neither an unfinished line nor the data of an unfinished event is held past
`MOST_HELD` characters: a stream that sends more of either is refused with
`EventTooLarge`.
Each is counted on its own and given back as it ends, so a stream of any length is
read while its events stay below that.
*/
export class SseParser {
  #unfinished = "";
  #pending: Pending = blank();

  /**
  The events completed by this chunk, in order.

  Throws `EventTooLarge` where more would have to be held than an event may be.
  */
  push(chunk: string): SseEvent[] {
    const done: SseEvent[] = [];
    const ended = chunk.lastIndexOf("\n");

    if (ended !== -1) {
      const lines = this.#unfinished + chunk.slice(0, ended);
      this.#unfinished = "";

      for (const line of lines.split("\n")) {
        const event = this.#line(line.replace(/\r$/, ""));
        if (event !== undefined) done.push(event);
      }
    }

    this.#unfinished += chunk.slice(ended + 1);
    if (this.#unfinished.length > MOST_HELD) throw new EventTooLarge();
    return done;
  }

  /**
  Returns an event when `line` ends one.
  */
  #line(line: string): SseEvent | undefined {
    if (line === "") return this.#complete();
    if (line.startsWith(":")) return undefined;

    const { name, value } = field(line);
    switch (name) {
      case "id": {
        this.#pending.id = value;
        return undefined;
      }
      case "event": {
        this.#pending.event = value;
        return undefined;
      }
      case "data": {
        this.#pending.data.push(value);
        this.#pending.size += value.length + 1;
        if (this.#pending.size > MOST_HELD + 1) throw new EventTooLarge();
        return undefined;
      }
      default: {
        return undefined;
      }
    }
  }

  /**
  A blank line ends an event, unless nothing has been gathered.
  */
  #complete(): SseEvent | undefined {
    const pending = this.#pending;
    this.#pending = blank();
    if (pending.data.length === 0) return undefined;
    return { id: pending.id, event: pending.event, data: pending.data.join("\n") };
  }
}
