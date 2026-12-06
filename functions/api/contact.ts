// Cloudflare Pages Function: POST /api/contact
// Validates the contact form and sends it to the site owner through Resend.
// Required secret (Cloudflare dashboard): RESEND_API_KEY
// Optional variables: CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, ALLOWED_ORIGINS
import { z } from "zod";
import { contactSchema } from "../../shared/contact";

export interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  /** Comma-separated extra origins allowed to post (for example a staging domain). */
  ALLOWED_ORIGINS?: string;
}

const DEFAULT_TO = "ajkusharma@gmail.com";
// Resend's shared test sender can only deliver to the email of your Resend account.
// Once you verify your own domain in Resend, set CONTACT_FROM_EMAIL to an address on it.
const DEFAULT_FROM = "onboarding@resend.dev";
const MAX_BODY_BYTES = 16 * 1024;
const DEFAULT_ORIGINS = ["https://ajkusharma.com", "https://www.ajkusharma.com"];
const PAGES_DEV_ORIGIN = /^https:\/\/([a-z0-9-]+\.)?ajkusharma-portfolio\.pages\.dev$/;

function json(body: unknown, status: number, extra: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...extra },
  });
}

function originAllowed(origin: string, env: Env) {
  const extra = (env.ALLOWED_ORIGINS ?? "").split(",").map((value) => value.trim()).filter(Boolean);
  return DEFAULT_ORIGINS.includes(origin) || extra.includes(origin) || PAGES_DEV_ORIGIN.test(origin);
}

export async function handleContact(
  request: Request,
  env: Env,
  fetchImpl: typeof fetch = fetch,
): Promise<Response> {
  const origin = request.headers.get("Origin");
  if (request.headers.get("Sec-Fetch-Site") === "cross-site" || (origin && !originAllowed(origin, env))) {
    return json({ message: "Please send your message from this website." }, 403);
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return json({ message: "Your message is too large. Please shorten it and try again." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ message: "Invalid request. Please check your message and try again." }, 400);
  }
  const parsed = contactSchema.safeParse(body);
  const submissionId = z.string().uuid().safeParse(request.headers.get("X-Contact-Submission-Id"));
  if (!parsed.success || !submissionId.success) {
    return json({ message: "Please check your name, email, and message, then try again." }, 400);
  }

  if (!env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not configured");
    return json({ message: "We couldn't confirm your message was sent. Your text is still here; please try again." }, 503);
  }

  try {
    const response = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        // Retrying the same submission cannot send duplicate emails.
        "Idempotency-Key": `contact/${submissionId.data}`,
      },
      body: JSON.stringify({
        from: `Portfolio Contact <${env.CONTACT_FROM_EMAIL || DEFAULT_FROM}>`,
        to: [env.CONTACT_TO_EMAIL || DEFAULT_TO],
        reply_to: parsed.data.email,
        subject: `Portfolio contact: ${parsed.data.name}`,
        text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    const result = (await response.json().catch(() => null)) as { id?: unknown } | null;
    if (!response.ok || typeof result?.id !== "string") {
      console.error(`Resend rejected the contact email (${response.status})`);
      throw new Error("not accepted");
    }
    // A Resend email ID confirms durable acceptance, not arrival in the inbox.
    return json({ status: "queued" }, 202);
  } catch {
    return json({ message: "We couldn't confirm your message was sent. Your text is still here; please try again." }, 503);
  }
}

export const onRequestPost = ({ request, env }: { request: Request; env: Env }) =>
  handleContact(request, env);

// Any other method (GET, PUT, ...) on /api/contact.
export const onRequest = () => json({ message: "Method not allowed." }, 405, { Allow: "POST" });
