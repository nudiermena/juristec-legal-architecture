import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { ArrowUp, ArrowUpRight, Copy, MessageSquarePlus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Conversation, ConversationContent, ConversationEmptyState, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse, MessageActions, MessageAction } from "@/components/ai-elements/message";
import { PromptInput, PromptInputTextarea, PromptInputFooter, PromptInputSubmit } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { createThread, ensureInitialThread, historyKey, messageText, readThreads, type Thread } from "@/lib/assistant-history";
import logo from "@/assets/juristec-logo.jpeg.asset.json";

type HistoryContext = { threads: Thread[]; ready: boolean; save: (thread: Thread) => void; remove: (id: string) => void; storageError: string; busy: boolean; setBusy: (busy: boolean) => void };
const History = createContext<HistoryContext | null>(null);
export function useAssistantHistory() {
  const history = useContext(History);
  if (!history) throw new Error("Assistant history unavailable");
  return history;
}

export function AssistantLayout({ children }: { children: ReactNode }) {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    try { setThreads(readThreads(localStorage)); }
    catch { setStorageError("No fue posible recuperar el historial de este navegador."); }
    setReady(true);
  }, []);
  const update = useCallback((transform: (previous: Thread[]) => Thread[]) => {
    setThreads(previous => {
      const next = transform(previous);
      try { localStorage.setItem(historyKey, JSON.stringify(next)); setStorageError(""); }
      catch { setStorageError("No fue posible guardar la conversación en este navegador."); }
      return next;
    });
  }, []);
  const save = useCallback((thread: Thread) => update(previous => [thread, ...previous.filter(item => item.id !== thread.id)]), [update]);
  const remove = (id: string) => update(previous => previous.filter(thread => thread.id !== id));
  const newConversation = () => {
    const thread = createThread();
    save(thread);
    void navigate({ to: "/asistente/$threadId", params: { threadId: thread.id } });
  };
  return <History.Provider value={{ threads, ready, save, remove, storageError, busy, setBusy }}>
    <section className="mx-auto grid h-[calc(100dvh-90px)] min-h-[560px] max-w-6xl md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="flex min-h-0 flex-col border-b border-border bg-card p-4 md:border-r md:border-b-0">
        <div className="flex items-center justify-between gap-3 md:block">
          <h2 className="font-display text-2xl text-primary">Consultas</h2>
          <Button variant="outline" className="md:mt-5 md:w-full" onClick={newConversation} disabled={!ready || busy}><MessageSquarePlus />Nueva consulta</Button>
        </div>
        <nav aria-label="Conversaciones" className="mt-4 flex gap-2 overflow-x-auto md:flex-col md:overflow-y-auto">
          {threads.map(thread => <div key={thread.id} className="flex shrink-0 items-center gap-1 md:shrink">
            <Button asChild variant="ghost" disabled={busy} className={`min-w-0 flex-1 justify-start ${busy ? "pointer-events-none opacity-50" : ""}`}>
              <Link to="/asistente/$threadId" params={{ threadId: thread.id }} activeProps={{ className: "bg-accent text-primary" }}><span className="max-w-40 truncate">{thread.title}</span></Link>
            </Button>
            <Button size="icon-sm" variant="ghost" aria-label={`Eliminar ${thread.title}`} title="Eliminar conversación" disabled={busy} onClick={() => { if (window.confirm("¿Desea eliminar esta conversación?")) { remove(thread.id); void navigate({ to: "/asistente" }); } }}><Trash2 className="size-3.5" /></Button>
          </div>)}
        </nav>
      </aside>
      <div className="flex min-h-0 min-w-0 flex-col">{storageError && <p role="alert" className="px-5 py-2 text-sm text-destructive">{storageError}</p>}{children}</div>
    </section>
  </History.Provider>;
}

export function AssistantStart() {
  const { ready, save, threads, storageError } = useAssistantHistory();
  const navigate = useNavigate();
  const initialized = useRef(false);
  useEffect(() => {
    if (!ready || initialized.current) return;
    initialized.current = true;
    let thread = threads[0];
    if (!thread) {
      try { thread = ensureInitialThread(localStorage); }
      catch { thread = createThread(); }
      save(thread);
    }
    void navigate({ to: "/asistente/$threadId", params: { threadId: thread.id }, replace: true });
  }, [ready, threads, save, navigate, storageError]);
  return <p className="p-6 text-muted-foreground">Preparando su consulta…</p>;
}

export function AssistantThread({ threadId }: { threadId: string }) {
  const { threads, ready } = useAssistantHistory();
  const thread = threads.find(item => item.id === threadId);
  if (!ready) return <p className="p-6 text-muted-foreground">Recuperando conversación…</p>;
  if (!thread) return <div className="p-8"><h1 className="font-display text-3xl">Conversación no disponible</h1><p className="mt-3 text-muted-foreground">Esta consulta no está guardada en este navegador.</p><Button asChild variant="outline" className="mt-6"><Link to="/asistente">Volver a consultas</Link></Button></div>;
  return <ChatWindow key={threadId} thread={thread} />;
}

function ChatWindow({ thread }: { thread: Thread }) {
  const { save, setBusy } = useAssistantHistory();
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const { messages, sendMessage, status, error, stop, clearError } = useChat({
    id: thread.id,
    messages: thread.messages,
    transport: new DefaultChatTransport({ api: "/api/public/asistente" }),
    onFinish: ({ messages: completed, isError, isAbort, isDisconnect }) => {
      if (!isError && !isAbort && !isDisconnect) save({ ...thread, messages: completed, updatedAt: Date.now(), title: messageText(completed.find(message => message.role === "user") ?? { id: "", role: "user", parts: [] }).slice(0, 55) || thread.title });
    },
  });
  const generating = status === "submitted" || status === "streaming";
  useEffect(() => { setBusy(generating); return () => setBusy(false); }, [generating, setBusy]);
  useEffect(() => { textarea.current?.focus(); }, [status]);
  const submit = (text: string) => {
    const value = text.trim();
    if (!value || generating) return;
    clearError();
    const userMessage: UIMessage = { id: crypto.randomUUID(), role: "user", parts: [{ type: "text", text: value }] };
    save({ ...thread, messages: [...messages, userMessage], title: thread.messages.length === 0 ? value.slice(0, 55) : thread.title, updatedAt: Date.now() });
    setInput("");
    void sendMessage(userMessage);
    textarea.current?.focus();
  };
  return <>
    <header className="flex items-center gap-3 border-b border-border px-5 py-4">
      <img src={logo.url} alt="Juristec Consultores" className="size-12 rounded-sm object-contain" />
      <div className="min-w-0"><h1 className="font-display text-2xl">Asistente Juristec</h1><p className="text-xs text-muted-foreground">Arquitectura y derecho inmobiliario · Asistente virtual</p></div>
    </header>
    <Conversation className="min-h-0" aria-label="Mensajes de la consulta">
      <ConversationContent className="gap-6 px-5 py-6 md:px-8">
        {messages.length === 0 && <ConversationEmptyState>
          <img src={logo.url} alt="" className="size-24 object-contain" />
          <h2 className="font-display text-3xl">¿En qué podemos orientarle?</h2>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {["¿Qué debo revisar antes de comprar?", "Necesito una licencia de construcción", "¿Juristec realiza avalúos?"].map(question => <Button key={question} variant="outline" className="h-auto max-w-full whitespace-normal py-3 text-sm" onClick={() => submit(question)}>{question}<ArrowUpRight className="shrink-0" /></Button>)}
          </div>
        </ConversationEmptyState>}
        {messages.map(message => <Message key={message.id} from={message.role}>
          <span className="text-xs text-muted-foreground">{message.role === "user" ? "Usted" : "Juristec · Asistente"}</span>
          <MessageContent className={message.role === "user" ? "group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground" : "leading-relaxed"}>
            {message.parts.map((part, index) => part.type === "text" ? <MessageResponse key={index} isAnimating={generating && message === messages.at(-1)}>{part.text}</MessageResponse> : null)}
          </MessageContent>
          {message.role === "assistant" && !generating && <MessageActions><MessageAction tooltip={copied === message.id ? "Copiado" : "Copiar respuesta"} onClick={() => { void navigator.clipboard.writeText(messageText(message)).then(() => setCopied(message.id)).catch(() => setCopied("")); }}><Copy /></MessageAction></MessageActions>}
        </Message>)}
        {status === "submitted" && <div role="status"><Shimmer>Consultando información de Juristec…</Shimmer></div>}
        {error && <div role="alert" className="text-sm text-destructive">{error.message}</div>}
      </ConversationContent>
      <ConversationScrollButton aria-label="Ir al último mensaje" />
    </Conversation>
    <div className="border-t border-border px-5 py-4 md:px-8">
      <Button asChild variant="link" className="mb-3 h-auto p-0"><Link to="/contacto">Acudir al formulario de consulta<ArrowUpRight /></Link></Button>
      <PromptInput onSubmit={({ text }) => submit(text)}>
        <PromptInputTextarea ref={textarea} autoFocus aria-label="Su consulta inmobiliaria" placeholder="Escriba su consulta…" value={input} onChange={event => setInput(event.target.value)} className="min-h-20 text-base" />
        <PromptInputFooter className="justify-end">
          <PromptInputSubmit status={status} aria-label={generating ? "Detener respuesta" : "Enviar consulta"} title={generating ? "Detener respuesta" : "Enviar consulta"} onStop={() => { void stop(); }} disabled={!generating && !input.trim()}>{!generating ? <ArrowUp /> : undefined}</PromptInputSubmit>
        </PromptInputFooter>
      </PromptInput>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Orientación general; no sustituye la revisión de un arquitecto o abogado. Evite compartir información confidencial.</p>
    </div>
  </>;
}