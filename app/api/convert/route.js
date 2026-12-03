import { NextResponse } from "next/server";

const MAX_CODE_CHARS = 50000;
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 20;
const ipRequests = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function buildPrompts({ sourceLang, targetLang, inputCode, mode, instructions }) {
  const extra = instructions
    ? `\nAdditional user guidance:\n${instructions}\n`
    : "";

  switch (mode) {
    case "explain":
      return {
        system:
          "You are a senior software architect. Explain code clearly in concise markdown with section headings, complexity notes, and edge cases.",
        user: `Explain the following ${sourceLang} code clearly:${extra}\n\n\`\`\`${sourceLang}\n${inputCode}\n\`\`\``,
      };
    case "optimize":
      return {
        system:
          "You are a performance engineer. Refactor and optimize code while preserving behavior. Return only the improved code without surrounding markdown code fences.",
        user: `Optimize and idiomatize this ${sourceLang} code (output in ${targetLang}):${extra}\n\n${inputCode}`,
      };
    case "tests":
      return {
        system:
          "You are a quality engineer. Write clean, comprehensive unit tests covering happy paths and edge cases. Return only the test code without surrounding markdown code fences.",
        user: `Write unit tests in ${targetLang} for the following ${sourceLang} code:${extra}\n\n${inputCode}`,
      };
    case "convert":
    default:
      return {
        system:
          "You are a polyglot compiler-grade coding assistant. Translate code idiomatically between programming languages. Return ONLY the converted code (put any brief notes in target-language comments). Do NOT wrap the output in markdown fences.",
        user: `Convert the following ${sourceLang} code into idiomatic ${targetLang}:${extra}\n\n${inputCode}`,
      };
  }
}

export async function POST(req) {
  try {
    const forwarded = req.headers.get("x-forwarded-for") || "local";
    const ip = forwarded.split(",")[0].trim();
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please wait a minute before retrying." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const {
      sourceLang,
      targetLang,
      inputCode,
      mode = "convert",
      modelTier = "fast",
      instructions = "",
    } = body;

    if (!sourceLang || !targetLang || typeof inputCode !== "string" || !inputCode.trim()) {
      return NextResponse.json(
        { error: "sourceLang, targetLang, and non-empty inputCode are required." },
        { status: 400 }
      );
    }

    if (inputCode.length > MAX_CODE_CHARS) {
      return NextResponse.json(
        { error: `Input exceeds ${MAX_CODE_CHARS.toLocaleString()} character limit.` },
        { status: 413 }
      );
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is not configured on the server." },
        { status: 503 }
      );
    }

    const model =
      modelTier === "precision"
        ? "llama-3.3-70b-versatile"
        : "llama-3.1-8b-instant";

    const prompts = buildPrompts({
      sourceLang: String(sourceLang).slice(0, 40),
      targetLang: String(targetLang).slice(0, 40),
      inputCode,
      mode,
      instructions: String(instructions || "").slice(0, 500),
    });

    const groqResponse = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model,
          stream: true,
          temperature: 0.2,
          messages: [
            { role: "system", content: prompts.system },
            { role: "user", content: prompts.user },
          ],
        }),
      }
    );

    if (!groqResponse.ok || !groqResponse.body) {
      const errText = await groqResponse.text().catch(() => "");
      console.error("Groq API error:", groqResponse.status, errText);
      return NextResponse.json(
        { error: "Upstream AI request failed." },
        { status: 502 }
      );
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();

    const stream = new ReadableStream({
      async start(controller) {
        const reader = groqResponse.body.getReader();
        let buffer = "";

        try {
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
              if (payload === "[DONE]") {
                controller.close();
                return;
              }
              try {
                const json = JSON.parse(payload);
                const token = json.choices?.[0]?.delta?.content;
                if (token) {
                  controller.enqueue(encoder.encode(token));
                }
              } catch {
                // ignore partial SSE JSON frames
              }
            }
          }
        } catch (streamErr) {
          controller.error(streamErr);
          return;
        }
        controller.close();
      },
    });

    return new Response(stream, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("Convert route error:", err);
    return NextResponse.json(
      { error: "Failed to process conversion request." },
      { status: 500 }
    );
  }
}
