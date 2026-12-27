/**
Where lemonfiber is, and the refusal to talk anywhere else.

Spec: 20-architecture/contracts/web-api.md
*/
import { misconfigured, type Problem } from "./problem.js";

/**
Whether a host is loopback without asking a resolver.

The caller's own `fetch` resolves a name, and nothing here sees what it
resolves to, so a named host is judged by its name. The server's own `Host` and
`Origin` check is what catches a name pointed elsewhere.
*/
function isLoopbackHost(host: string): boolean {
  const bare = host.startsWith("[") && host.endsWith("]") ? host.slice(1, -1) : host;

  return (
    bare === "localhost" || bare === "::1" || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(bare)
  );
}

/**
Whether a host is a name under `localhost`, such as `stack.localhost`.
*/
const isUnderLocalhost = (host: string): boolean => host.endsWith(".localhost");

/**
Whether this runs in a page or one of its workers, which have a location.

A browser keeps a name under `localhost` on this machine itself. Anywhere else
the system's resolver is asked for it, which may ask a server on the network.
*/
const isInABrowser = (): boolean => typeof location !== "undefined";

export type Address = { ok: true; base: string } | { ok: false; problem: Problem };

/**
Reads a base address, refusing anything not on this machine.

Credentials in the address are refused outright: this client sends its token
in a header, and an address carrying one has come from somewhere unexpected.
*/
export function address(given: string): Address {
  let url: URL;

  try {
    url = new URL(given);
  } catch {
    return { ok: false, problem: misconfigured(`“${given}” is not an address.`) };
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return {
      ok: false,
      problem: misconfigured(`lemonfiber is reached over http, not ${url.protocol}`),
    };
  }

  if (url.username !== "" || url.password !== "" || url.search !== "" || url.hash !== "") {
    return {
      ok: false,
      problem: misconfigured("That address carries more than an address."),
    };
  }

  if (isUnderLocalhost(url.hostname) && !isInABrowser()) {
    return {
      ok: false,
      problem: misconfigured(
        `Only a browser keeps “${url.hostname}” on this machine. Use localhost or 127.0.0.1 in its place.`,
      ),
    };
  }

  if (!isLoopbackHost(url.hostname) && !isUnderLocalhost(url.hostname)) {
    return {
      ok: false,
      problem: misconfigured(
        `lemonfiber runs on this machine, and “${url.hostname}” is somewhere else.`,
      ),
    };
  }

  return { ok: true, base: `${url.origin}${url.pathname.replace(/\/$/, "")}` };
}
