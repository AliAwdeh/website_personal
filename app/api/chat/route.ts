import { readFile } from "node:fs/promises";
import path from "node:path";
import { streamOpenRouterText } from "@/lib/openrouter-stream";
import type { NextRequest } from "next/server";
import {
  buildConversationMeta,
  getConversationMessagesForContext,
  getConversationSession,
  notifyLeadIfConfigured,
  saveMessage,
  scoreLead,
  upsertConversation,
} from "@/lib/admin/chat-log";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

type ChatRequestBody = {
  messages?: unknown;
  visitor_id?: unknown;
  conversation_id?: unknown;
  page_url?: unknown;
  referrer?: unknown;
};

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL ?? "openai/gpt-6-luna";
const UNAVAILABLE_MESSAGE = "The AI assistant is temporarily unavailable. Please try again shortly.";
const MAX_MESSAGES = 10;
const MAX_CONTENT_LENGTH = 2000;
const MAX_SESSION_ID_LENGTH = 120;

function cleanMessages(value: unknown): ChatMessage[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((message): message is ChatMessage => {
      if (!message || typeof message !== "object") return false;
      const candidate = message as Partial<ChatMessage>;
      return (
        (candidate.role === "user" || candidate.role === "assistant") &&
        typeof candidate.content === "string" &&
        candidate.content.trim().length > 0
      );
    })
    .slice(-MAX_MESSAGES)
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, MAX_CONTENT_LENGTH),
    }));
}

async function loadSystemPrompt() {
  const promptPath = path.join(process.cwd(), "prompts", "website-assistant.md");
  const infoPath = path.join(process.cwd(), "prompts", "ali-info.md");
  const [assistantPrompt, aliInfo] = await Promise.all([
    readFile(promptPath, "utf8"),
    readFile(infoPath, "utf8"),
  ]);

  return `${assistantPrompt}\n\n${aliInfo}`;
}

function friendlyError(message: string, status = 503) {
  return new Response(message, {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function cleanSessionValue(value: unknown) {
  return typeof value === "string" && value.trim()
    ? value.trim().slice(0, MAX_SESSION_ID_LENGTH)
    : undefined;
}

function getOwnedConversationId(conversationId?: string, visitorId?: string) {
  if (!conversationId) return undefined;

  try {
    const existing = getConversationSession(conversationId);
    if (!existing) return conversationId;
    return visitorId && existing.visitor_id === visitorId ? conversationId : undefined;
  } catch (error) {
    console.error("Failed to verify chat conversation session.", error);
    return undefined;
  }
}

function cleanContextMessages(messages: ChatMessage[]) {
  return messages
    .filter((message) => message.role === "user" || message.role === "assistant")
    .map((message) => ({
      role: message.role,
      content: message.content.trim().slice(0, MAX_CONTENT_LENGTH),
    }))
    .filter((message) => message.content.length > 0);
}

export async function POST(request: NextRequest) {
  let body: ChatRequestBody;

  try {
    body = await request.json();
  } catch {
    return friendlyError("Invalid chat request.", 400);
  }

  if (!body || typeof body !== "object") {
    return friendlyError("Invalid chat request.", 400);
  }

  const messages = cleanMessages(body.messages);

  if (!messages.length) {
    return friendlyError("Please send a message to start the chat.", 400);
  }

  const latestUserMessage = [...messages].reverse().find((message) => message.role === "user");
  const visitorId = cleanSessionValue(body.visitor_id);
  const requestedConversationId = cleanSessionValue(body.conversation_id);
  const conversationId = getOwnedConversationId(requestedConversationId, visitorId);
  const conversationMeta = buildConversationMeta(request, {
    conversationId,
    visitorId,
    pageUrl: typeof body.page_url === "string" ? body.page_url : undefined,
    referrer: typeof body.referrer === "string" ? body.referrer : undefined,
  });
  const lead = scoreLead(latestUserMessage?.content ?? "");

  try {
    upsertConversation(conversationMeta, lead);
    if (latestUserMessage) {
      saveMessage(conversationMeta.id, "user", latestUserMessage.content);
      void notifyLeadIfConfigured(conversationMeta.id, lead);
    }
  } catch (error) {
    console.error("Failed to save chat conversation.", error);
  }

  let contextMessages = messages;

  try {
    const savedMessages = cleanContextMessages(getConversationMessagesForContext(conversationMeta.id));
    if (savedMessages.length) {
      contextMessages = savedMessages;
    }
  } catch (error) {
    console.error("Failed to load chat session history.", error);
  }

  let systemPrompt: string;

  try {
    systemPrompt = await loadSystemPrompt();
  } catch (error) {
    console.error("Failed to load website assistant prompt.", error);
    return friendlyError("The AI assistant is not configured yet.", 500);
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    console.error("AI assistant credential is missing.");
    return friendlyError(UNAVAILABLE_MESSAGE);
  }

  const upstreamAbort = new AbortController();
  let upstreamResponse: Response;

  function unavailableResponse() {
    try {
      saveMessage(conversationMeta.id, "assistant", UNAVAILABLE_MESSAGE);
    } catch {
      console.error("Failed to save assistant error message.");
    }
    const response = friendlyError(UNAVAILABLE_MESSAGE);
    response.headers.set("X-Conversation-Id", conversationMeta.id);
    return response;
  }

  try {
    upstreamResponse = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://aliawdeh.com",
        "X-Title": "Ali Awdeh Portfolio Assistant",
      },
      signal: AbortSignal.any([
        AbortSignal.timeout(60000),
        request.signal,
        upstreamAbort.signal,
      ]),
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        stream: true,
        max_tokens: 2048,
        reasoning: { effort: "low", exclude: true },
        messages: [
          { role: "system", content: systemPrompt },
          ...contextMessages,
        ],
      }),
    });
  } catch {
    // Never log credentials, request headers, or raw provider errors.
    console.error("AI provider request failed.");
    return unavailableResponse();
  }

  if (!upstreamResponse.ok || !upstreamResponse.body) {
    console.error("AI provider returned an unsuccessful response.", {
      status: upstreamResponse.status,
    });
    await upstreamResponse.body?.cancel().catch(() => {});
    return unavailableResponse();
  }

  const encoder = new TextEncoder();
  let cancelled = false;
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let assistantContent = "";
      try {
        for await (const text of streamOpenRouterText(upstreamResponse.body!)) {
          if (cancelled) break;
          assistantContent += text;
          controller.enqueue(encoder.encode(text));
        }
        if (!assistantContent.trim() && !cancelled) {
          throw new Error("AI provider returned no visible reply");
        }
      } catch {
        if (!cancelled) {
          console.error("AI response stream failed.");
          const message = (assistantContent ? "\n\n" : "") + UNAVAILABLE_MESSAGE;
          assistantContent += message;
          controller.enqueue(encoder.encode(message));
        }
      } finally {
        if (assistantContent.trim()) {
          try {
            saveMessage(conversationMeta.id, "assistant", assistantContent);
          } catch {
            console.error("Failed to save assistant message.");
          }
        }
        if (!cancelled) controller.close();
      }
    },
    cancel() {
      cancelled = true;
      upstreamAbort.abort();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Conversation-Id": conversationMeta.id,
      "X-Accel-Buffering": "no",
    },
  });
}
