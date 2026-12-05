import { createFileRoute } from "@tanstack/react-router";
import { createUIMessageStream, createUIMessageStreamResponse } from "ai";
import { z } from "zod";
import { messageSchema } from "@/lib/assistant-history";
import { juristecInstructions } from "@/lib/assistant-knowledge";

const requestSchema = z.object({ id: z.string(), messages: z.array(messageSchema).min(1) });

export const Route = createFileRoute("/api/public/asistente")({
  server: { handlers: { POST: async ({ request }) => {
    // Public visitor assistant: no private data or privileged database access.
    if (request.headers.get("origin") !== new URL(request.url).origin) {
      return Response.json({ error: "Solicitud no permitida." }, { status: 403 });
    }
    const parsed = requestSchema.safeParse(await request.json().catch(() => null));
    if (!parsed.success || parsed.data.messages.at(-1)?.role !== "user") {
      return Response.json({ error: "Consulta no válida." }, { status: 400 });
    }
    const { messages } = parsed.data;
    const stream = createUIMessageStream({
      execute: async ({ writer }) => {
        const { streamResponse } = await import("@lovable.dev/ai-gateway");
        const response = await streamResponse({
          model: "openai/gpt-6-astra",
          reasoning: { effort: "low" },
          instructions: juristecInstructions(),
          input: messages.map(message => message.role === "assistant"
            ? { role: "assistant" as const, content: [{ type: "output_text" as const, text: message.parts.map(part => part.text).join("\n"), annotations: [] }] }
            : { role: "user" as const, content: message.parts.map(part => part.text).join("\n") }),
        });
        const textId = crypto.randomUUID();
        writer.write({ type: "start", messageId: crypto.randomUUID() });
        writer.write({ type: "text-start", id: textId });
        let completed = false;
        for await (const event of response) {
          if (event.type === "response.output_text.delta" || event.type === "response.refusal.delta") {
            writer.write({ type: "text-delta", id: textId, delta: event.delta });
          }
          if (event.type === "response.completed") completed = true;
          if (event.type === "response.failed" || event.type === "response.incomplete" || event.type === "error") throw new Error("Respuesta incompleta");
        }
        if (!completed) throw new Error("Respuesta interrumpida");
        writer.write({ type: "text-end", id: textId });
        writer.write({ type: "finish", finishReason: "stop" });
      },
      onError: error => {
        // Preserve gateway diagnostic IDs without exposing provider details.
        console.error("Juristec assistant failed", error);
        return "No fue posible completar la respuesta. Puede intentar nuevamente o acudir al formulario de consulta.";
      },
    });
    return createUIMessageStreamResponse({ stream, headers: { "Cache-Control": "no-store" } });
  } } },
});