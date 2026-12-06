// Cloudflare Worker entry. Static files are served straight from the assets
// binding; only /api/* requests run this code (see run_worker_first in wrangler.jsonc).
import { handleContact, type Env as ContactEnv } from "./contact";

interface Env extends ContactEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

function json(body: unknown, status: number, extra: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...extra },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/contact") {
      return request.method === "POST"
        ? handleContact(request, env)
        : json({ message: "Method not allowed." }, 405, { Allow: "POST" });
    }
    if (pathname.startsWith("/api/")) return json({ message: "Not found." }, 404);
    return env.ASSETS.fetch(request);
  },
};
