"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { OFFICE_PHONE, waLink } from "@/lib/site";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hello, I'm the HealthPro Surgery assistant. I can help with our services, booking, clinic hours, hospitals, insurance and preparing for your visit. How can I help?",
};

const SUGGESTIONS = ["How do I book an appointment?", "Which insurers do you accept?", "What is EVLA for varicose veins?"];

// Turns site paths like /services/varicose-veins in replies into links.
function renderText(text: string) {
  const parts = text.split(/(\/[a-z0-9][a-z0-9\-/]*[a-z0-9])/gi);
  return parts.map((p, i) =>
    /^\/[a-z0-9]/i.test(p) && !p.includes("//") ? (
      <Link key={i} href={p} className="chatLink">
        {p}
      </Link>
    ) : (
      <span key={i}>{p}</span>
    )
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        // The greeting is display-only; send the real conversation.
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json();
      setMessages([...next, { role: "assistant", content: String(data.reply || "") }]);
      try {
        (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "assistant_message");
      } catch {}
    } catch {
      setMessages([
        ...next,
        {
          role: "assistant",
          content: "Sorry, something went wrong. Please call 0798 595 946 or WhatsApp us. In an emergency, call 999 or 112.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open ? (
        <section className="chatPanel" role="dialog" aria-label="Ask HealthPro assistant">
          <header className="chatHeader">
            <div>
              <strong>Ask HealthPro</strong>
              <span>AI assistant · general information only</span>
            </div>
            <button type="button" className="chatClose" onClick={() => setOpen(false)} aria-label="Close chat">
              ×
            </button>
          </header>

          <div className="chatList" ref={listRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "chatMsg chatUser" : "chatMsg chatBot"}>
                {m.role === "assistant" ? renderText(m.content) : m.content}
              </div>
            ))}
            {messages.length === 1 ? (
              <div className="chatSuggest">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            ) : null}
            {busy ? <div className="chatMsg chatBot chatTyping">Typing…</div> : null}
          </div>

          <div className="chatHandoff">
            <a href={`tel:+${OFFICE_PHONE}`}>Call</a>
            <a href={waLink("Hello HealthPro Surgery, I have an enquiry.")} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <Link href="/contact">Book</Link>
          </div>

          <form
            className="chatForm"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder="Type your question…"
              rows={1}
              maxLength={1500}
              aria-label="Your message"
            />
            <button type="submit" disabled={busy || !input.trim()}>
              Send
            </button>
          </form>
          <p className="chatNote">
            Not medical advice. Please don&apos;t share personal medical details here. Emergency? Call 999 / 112.
          </p>
        </section>
      ) : null}

      <button
        type="button"
        className={open ? "chatBubble chatBubbleOpen" : "chatBubble"}
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Ask HealthPro – chat with our assistant"}
      >
        {open ? (
          "×"
        ) : (
          <>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
              <path d="M8.5 11h7M8.5 14h4" />
            </svg>
            <span>Ask HealthPro</span>
          </>
        )}
      </button>
    </>
  );
}
