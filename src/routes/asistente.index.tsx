import { createFileRoute } from "@tanstack/react-router";
import { AssistantStart } from "@/components/site/Assistant";

export const Route = createFileRoute("/asistente/")({
  head: () => ({ meta: [
    { title: "Asistente inmobiliario | Juristec Consultores" },
    { name: "description", content: "Consulte al asistente de Juristec sobre servicios legales, arquitectura y proyectos inmobiliarios." },
    { property: "og:title", content: "Asistente inmobiliario | Juristec Consultores" },
    { property: "og:description", content: "Orientación sobre los servicios inmobiliarios de Juristec y acceso al formulario de consulta." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AssistantStart,
});