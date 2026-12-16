import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Old website URLs -> new real routes (do NOT include /about, /process, /products, /gallery, /contact here)
const LEGACY_REDIRECTS: Record<string, string> = {
  "/company": "/about",
  "/service": "/products",
  "/services": "/products",
  "/contact-us": "/contact",
  "/contacts": "/contact",
  "/home": "/",
};

// Old pages that no longer exist at all (410 Gone tells Google to drop them from search results faster)
const GONE_PATHS = new Set(["/brand", "/career", "/careers"]);

function getLegacyRedirect(request: Request): Response | undefined {
  const path = new URL(request.url).pathname
    .toLowerCase()
    .replace(/\/+$/, "")
    .replace(/\.(php|html?|aspx)$/, "");

  if (GONE_PATHS.has(path)) {
    return new Response("Gone", { status: 410, headers: { "content-type": "text/plain; charset=utf-8" } });
  }

  const target = LEGACY_REDIRECTS[path];
  if (!target) return undefined;

  return new Response(null, { status: 301, headers: { location: target } });
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
     const redirect = getLegacyRedirect(request);
    if (redirect) return redirect;

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
