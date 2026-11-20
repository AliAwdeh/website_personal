// This module runs only inside the backend chat route.
export async function* streamOpenRouterText(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let eventData: string[] = [];

  function parseEvent() {
    const data = eventData.join("\n");
    eventData = [];
    if (!data) return { text: "", done: false };
    if (data.trim() === "[DONE]") return { text: "", done: true };
    const chunk = JSON.parse(data) as {
      error?: unknown;
      choices?: { delta?: { content?: unknown }; finish_reason?: string }[];
    };
    if (chunk.error || chunk.choices?.[0]?.finish_reason === "error") {
      throw new Error("AI stream failed");
    }
    const content = chunk.choices?.[0]?.delta?.content;
    return { text: typeof content === "string" ? content : "", done: false };
  }

  try {
    while (true) {
      const { done, value } = await reader.read();
      buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
      if (done && buffer) buffer += "\n";
      let newline: number;
      while ((newline = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, newline).replace(/\r$/, "");
        buffer = buffer.slice(newline + 1);
        if (line === "") {
          const event = parseEvent();
          if (event.done) return;
          if (event.text) yield event.text;
        } else if (line.startsWith("data:")) {
          eventData.push(line.slice(5).replace(/^ /, ""));
        }
        // SSE comments and other event fields never become visible chat text.
      }
      if (done) {
        const event = parseEvent();
        if (event.text) yield event.text;
        return;
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
