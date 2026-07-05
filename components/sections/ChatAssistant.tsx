"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_START = [
  "What are his flagship projects?",
  "Tell me about the IEEE paper",
  "What's his SGPA and rank?",
  "Which AI stack does he use?",
];

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function send(text: string) {
    if (!text.trim() || loading) return;
    setError(null);
    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || `Request failed (${res.status})`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = "";
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

      let buffer = "";
      // eslint-disable-next-line no-constant-condition
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith("data:")) continue;
          const payload = trimmed.slice(5).trim();
          if (payload === "[DONE]") continue;
          try {
            const json = JSON.parse(payload);
            const delta = json.choices?.[0]?.delta?.content;
            if (delta) {
              assistantText += delta;
              setMessages((prev) => {
                const copy = [...prev];
                copy[copy.length - 1] = { role: "assistant", content: assistantText };
                return copy;
              });
            }
          } catch {
            // Skip malformed SSE chunk rather than crashing the stream reader.
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong reaching Sat-AI.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Sat-AI chat" : "Open Sat-AI chat"}
        className="fixed bottom-[26px] right-[26px] z-[1500] flex h-14 w-14 items-center justify-center rounded-full text-white"
        style={{
          background: open ? "var(--ink)" : "linear-gradient(135deg, var(--accent), var(--ink-blue))",
          boxShadow: "var(--elevate-accent)",
        }}
      >
        {open ? (
          <span className="text-xl">×</span>
        ) : (
          <>
            <span className="text-lg font-bold">SP</span>
            <span
              className="absolute right-0.5 top-0.5 h-[9px] w-[9px] rounded-full pulse-dot"
              style={{ background: "var(--success)" }}
            />
          </>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            className="glass-liquid fixed bottom-[96px] right-[26px] z-[1500] flex max-h-[calc(100vh-140px)] w-[calc(100vw-40px)] max-w-[420px] flex-col overflow-hidden rounded-xl"
            style={{ height: 580, boxShadow: "var(--elevate-3)" }}
            role="dialog"
            aria-label="Sat-AI chat window"
          >
            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ background: "linear-gradient(135deg, rgba(184,98,43,0.06), rgba(31,58,95,0.06))" }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-[38px] w-[38px] items-center justify-center rounded-full text-xs font-bold text-white"
                  style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
                >
                  SP
                </span>
                <div>
                  <p className="text-sm font-bold">Sat-AI</p>
                  <p className="font-mono text-[10px]" style={{ color: "var(--muted)" }}>
                    Satyajit&apos;s digital twin
                  </p>
                </div>
              </div>
              <button
                onClick={() => setMessages([])}
                aria-label="Clear chat"
                className="font-mono text-[11px]"
                style={{ color: "var(--muted)" }}
              >
                Clear
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {messages.length === 0 && (
                <div className="flex flex-col gap-2">
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    Ask me anything about Satyajit&apos;s work.
                  </p>
                  {QUICK_START.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-md px-3 py-2 text-left text-[13px]"
                      style={{ background: "var(--surface-2)" }}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className="max-w-[85%] rounded-lg px-4 py-2.5 text-[13.5px] leading-[1.5]"
                    style={
                      m.role === "user"
                        ? { background: "linear-gradient(135deg, var(--accent), var(--accent-light))", color: "white" }
                        : { background: "var(--surface-2)" }
                    }
                  >
                    {m.content || (loading && i === messages.length - 1 ? <TypingDots /> : "")}
                  </div>
                </div>
              ))}

              {error && (
                <div className="rounded-md p-3 text-[12px]" style={{ background: "var(--danger-tint)", color: "var(--danger)" }}>
                  {error}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex gap-2 border-t p-3"
              style={{ borderColor: "var(--border)" }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Sat-AI something..."
                aria-label="Message"
                className="flex-1 rounded-pill px-4 py-2.5 text-sm outline-none"
                style={{ background: "var(--surface-2)" }}
              />
              <button
                type="submit"
                disabled={loading}
                aria-label="Send message"
                className="rounded-pill px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50"
                style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-deep))" }}
              >
                →
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function TypingDots() {
  return (
    <span className="flex gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full"
          style={{
            background: "var(--muted)",
            animation: `typingBounce 1.2s ${i * 0.15}s infinite`,
          }}
        />
      ))}
      <style>{`@keyframes typingBounce { 0%, 60%, 100% { opacity: 0.3; } 30% { opacity: 1; } }`}</style>
    </span>
  );
}
