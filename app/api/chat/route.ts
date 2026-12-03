// Website assistant endpoint. Sends the visitor's conversation to Claude and returns the reply.
// Requires the ANTHROPIC_API_KEY environment variable (set in Vercel → Settings → Environment Variables).
// Conversations are not stored.

import { buildSystemPrompt } from "@/lib/assistant-knowledge";

export const runtime = "nodejs";

const MODEL = process.env.ASSISTANT_MODEL || "claude-haiku-5-5";
const MAX_TURNS = 20; // messages kept from the conversation
const MAX_CHARS = 1500; // per visitor message
const MAX_OUTPUT_TOKENS = 600;

// Simple per-visitor rate limit (per server instance): 20 messages per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 20;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

type Msg = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = buildSystemPrompt();

const FALLBACK =
  "Sorry, the assistant is not available right now. Please call 0798 595 946 or WhatsApp 0721 446 206, or use the form at /contact. In an emergency, call 999 or 112.";

export async function POST(req: Request) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return Response.json({ reply: FALLBACK }, { status: 503 });

  const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    return Response.json(
      { reply: "You have sent a lot of messages in a short time. Please wait a few minutes, or contact the clinic on 0798 595 946." },
      { status: 429 }
    );
  }

  let body: { messages?: Msg[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ reply: FALLBACK }, { status: 400 });
  }

  const messages = (body.messages || [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return Response.json({ reply: FALLBACK }, { status: 400 });
  }

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: MAX_OUTPUT_TOKENS,
        system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
        messages,
      }),
    });
    if (!res.ok) {
      console.error("assistant upstream error", res.status, await res.text().catch(() => ""));
      return Response.json({ reply: FALLBACK }, { status: 502 });
    }
    const data = (await res.json()) as { content?: { type: string; text?: string }[] };
    const reply = (data.content || [])
      .filter((b) => b.type === "text" && b.text)
      .map((b) => b.text)
      .join("\n")
      .trim();
    return Response.json({ reply: reply || FALLBACK });
  } catch (err) {
    console.error("assistant error", err);
    return Response.json({ reply: FALLBACK }, { status: 502 });
  }
}
