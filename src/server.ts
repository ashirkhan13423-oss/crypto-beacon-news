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

const GONE_PATHS = new Set([
  "/news/bitcoin-fed-rate-hike-jobs-report-september-2026",
  "/news/bitcoin-jobs-report-september-2026-fed-rate-risk",
  "/news/notebooklm-review-2026-gemini-notebook-ai-research-tool",
  "/news/what-is-a-blockchain-fork",
  "/news/what-it-means-when-exchange-pauses-withdrawals",
  "/news/why-bitcoin-price-moves-more-than-stocks",
]);

function render410Page(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>410 Gone | CryptoBeacon</title>
  <meta name="robots" content="noindex, nofollow" />
  <style>
    body { font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0A0B0D; color: #FFFFFF; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 1.5rem; text-align: center; }
    .box { max-width: 32rem; }
    h1 { font-size: 4.5rem; margin: 0 0 1rem; color: #0F9D58; font-weight: 800; }
    h2 { font-size: 1.5rem; margin: 0 0 1rem; }
    p { color: #9CA3AF; line-height: 1.6; margin: 0 0 2rem; }
    a { display: inline-block; background: #0F9D58; color: #FFFFFF; text-decoration: none; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; }
    a:hover { background: #0b8047; }
  </style>
</head>
<body>
  <div class="box">
    <h1>410</h1>
    <h2>Content Permanently Removed</h2>
    <p>This article or resource has been permanently retired and is no longer available.</p>
    <a href="/">Return to CryptoBeacon Homepage</a>
  </div>
</body>
</html>`;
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

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      const pathname = url.pathname.replace(/\/+$/, "") || "/";

      if (GONE_PATHS.has(pathname)) {
        return new Response(render410Page(), {
          status: 410,
          statusText: "Gone",
          headers: {
            "content-type": "text/html; charset=utf-8",
            "cache-control": "public, max-age=86400",
            "x-robots-tag": "noindex, nofollow",
          },
        });
      }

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
