import type { UIMessage } from "ai";
import { z } from "zod";

export const historyKey = "juristec-conversaciones-v1";
export const messageSchema = z.object({
  id: z.string(),
  role: z.enum(["user", "assistant"]),
  parts: z.array(z.object({ type: z.literal("text"), text: z.string(), state: z.enum(["streaming", "done"]).optional() })),
});
const threadSchema = z.object({ id: z.string(), title: z.string(), updatedAt: z.number(), messages: z.array(messageSchema) });
export type Thread = { id: string; title: string; updatedAt: number; messages: UIMessage[] };

export function readThreads(storage: Pick<Storage, "getItem">): Thread[] {
  const raw = storage.getItem(historyKey);
  if (!raw) return [];
  return z.array(threadSchema).parse(JSON.parse(raw));
}

export function createThread(): Thread {
  return { id: crypto.randomUUID(), title: "Nueva consulta", updatedAt: Date.now(), messages: [] };
}

export function ensureInitialThread(storage: Pick<Storage, "getItem" | "setItem">): Thread {
  const threads = readThreads(storage);
  const existing = threads[0];
  if (existing) return existing;
  const thread = createThread();
  storage.setItem(historyKey, JSON.stringify([thread]));
  return thread;
}

export function messageText(message: UIMessage): string {
  return message.parts.filter(part => part.type === "text").map(part => part.text).join("\n");
}