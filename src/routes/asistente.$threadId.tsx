import { createFileRoute } from "@tanstack/react-router";
import { AssistantThread } from "@/components/site/Assistant";

export const Route = createFileRoute("/asistente/$threadId")({
  head: () => ({ meta: [
    { title: "Consulta inmobiliaria | Asistente Juristec" },
    { name: "description", content: "Converse con el asistente de Juristec sobre sus necesidades legales y técnicas inmobiliarias." },
    { property: "og:title", content: "Consulta inmobiliaria | Asistente Juristec" },
    { property: "og:description", content: "Orientación de Juristec para su consulta inmobiliaria." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: () => { const { threadId } = Route.useParams(); return <AssistantThread threadId={threadId} />; },
});