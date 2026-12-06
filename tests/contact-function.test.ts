import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { handleContact, type Env } from "../worker/contact";

const env: Env = { RESEND_API_KEY: "re_test_key" };
const message = { name: "Test Visitor", email: "visitor@example.com", message: "A valid contact message." };

function request(body: unknown = message, headers: Record<string, string> = {}) {
  return new Request("https://www.ajkusharma.com/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Contact-Submission-Id": randomUUID(), ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

const accepted = (async () => new Response(JSON.stringify({ id: randomUUID() }), { status: 200 })) as typeof fetch;

test("valid message is sent to Resend with reply-to and idempotency key", async () => {
  let call: { url: string; init: RequestInit } | undefined;
  const fetchStub = (async (url: string, init: RequestInit) => {
    call = { url, init };
    return accepted(url, init);
  }) as unknown as typeof fetch;
  const response = await handleContact(request(message, { Origin: "https://www.ajkusharma.com" }), env, fetchStub);
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { status: "queued" });
  assert.equal(call?.url, "https://api.resend.com/emails");
  const headers = call!.init.headers as Record<string, string>;
  assert.equal(headers.Authorization, "Bearer re_test_key");
  assert.match(headers["Idempotency-Key"], /^contact\/[0-9a-f-]{36}$/);
  const sent = JSON.parse(call!.init.body as string);
  assert.equal(sent.reply_to, message.email);
  assert.deepEqual(sent.to, ["ajkusharma@gmail.com"]);
  assert.match(sent.text, /A valid contact message\./);
});

test("invalid input is rejected without calling Resend", async () => {
  const fetchStub = (async () => { throw new Error("must not be called"); }) as typeof fetch;
  for (const body of [{ ...message, email: "nope" }, { ...message, message: "short" }, { ...message, extra: 1 }, "not json"]) {
    const response = await handleContact(request(body), env, fetchStub);
    assert.equal(response.status, 400);
  }
  const noId = new Request("https://www.ajkusharma.com/api/contact", { method: "POST", body: JSON.stringify(message) });
  assert.equal((await handleContact(noId, env, fetchStub)).status, 400);
});

test("cross-site and unknown origins are rejected", async () => {
  const fetchStub = (async () => { throw new Error("must not be called"); }) as typeof fetch;
  assert.equal((await handleContact(request(message, { "Sec-Fetch-Site": "cross-site" }), env, fetchStub)).status, 403);
  assert.equal((await handleContact(request(message, { Origin: "https://evil.example" }), env, fetchStub)).status, 403);
  // Same-origin posts (e.g. a workers.dev preview) and listed extra origins are fine.
  assert.equal((await handleContact(request(message, { Origin: "https://www.ajkusharma.com" }), env, accepted)).status, 202);
  assert.equal((await handleContact(request(message, { Origin: "https://staging.example" }), { ...env, ALLOWED_ORIGINS: "https://staging.example" }, accepted)).status, 202);
});

test("oversized bodies are rejected", async () => {
  const big = { ...message, message: "x".repeat(20_000) };
  assert.equal((await handleContact(request(big), env, accepted)).status, 413);
});

test("provider failure or missing key returns 503 so the visitor can retry", async () => {
  const failing = (async () => new Response("{}", { status: 403 })) as typeof fetch;
  assert.equal((await handleContact(request(), env, failing)).status, 503);
  const throwing = (async () => { throw new Error("network"); }) as typeof fetch;
  assert.equal((await handleContact(request(), env, throwing)).status, 503);
  assert.equal((await handleContact(request(), {}, accepted)).status, 503);
});
