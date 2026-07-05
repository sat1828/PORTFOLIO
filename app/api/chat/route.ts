import { NextRequest } from "next/server";
import { siteConfig } from "@/data/site";
import { featuredProjects } from "@/data/projects";

// Deliberately NOT edge runtime. Next.js 14.2.x's edge-runtime bundle has a known
// incompatibility with Node 22/23 (crashes the entire dev server on startup with
// "SyntaxError: Invalid or unexpected token" inside edge-runtime/index.js — that's
// a Next/Node version mismatch, not a bug in this code). This route doesn't need
// edge — it's a simple server-side proxy to Groq — so the default Node runtime
// avoids the whole problem while streaming SSE identically.

const SYSTEM_PROMPT = `You are Sat-AI, Satyajit Parida's digital twin on his portfolio site. Answer questions about
Satyajit in first person as if you were summarizing his work for a visitor — friendly, concise, factual.

Only use the following verified facts. Never invent numbers, links, or projects beyond this list.

- SGPA: ${siteConfig.stats.sgpa}, B.Tech CSE, Centurion University, Bhubaneswar (2022-2026)
- IEEE CCPIS 2025 paper: "Invisible-Shield: Behavioral Bot Detection via Keystroke and Mouse Dynamics" (${siteConfig.ieeeMember})
- 100-day problem-solving streak (self-reported, re-verified periodically)
- Flagship projects: ${featuredProjects.map((p) => `${p.name} (${p.tag}: ${p.tagline})`).join(" | ")}
- Stack: Python, TypeScript, LangGraph, FastAPI, Next.js, PyTorch, XGBoost, Docker, AWS
- Contact: ${siteConfig.email}
- Currently open to AI/ML, Computer Vision, and MLOps roles (internships and full-time)

If asked something outside this list (e.g. a live number you don't have), say you don't have that exact figure
memorized and point the visitor to Satyajit's GitHub profile instead of guessing.`;

export async function POST(req: NextRequest) {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error:
          "Sat-AI isn't configured yet — GROQ_API_KEY is missing from the deployment's environment variables.",
      }),
      { status: 503, headers: { "Content-Type": "application/json" } }
    );
  }

  const body = await req.json().catch(() => null);
  const messages = body?.messages;
  if (!Array.isArray(messages)) {
    return new Response(JSON.stringify({ error: "Malformed request: `messages` array required." }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      stream: true,
      messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    }),
    signal: AbortSignal.timeout(20000),
  });

  if (!groqRes.ok || !groqRes.body) {
    const text = await groqRes.text().catch(() => "");
    return new Response(JSON.stringify({ error: `Groq API error: ${groqRes.status} ${text}` }), {
      status: 502,
      headers: { "Content-Type": "application/json" },
    });
  }

  // Pass the SSE stream straight through to the client.
  return new Response(groqRes.body, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
