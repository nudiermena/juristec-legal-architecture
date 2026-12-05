import { createFileRoute, Outlet } from "@tanstack/react-router";
import { AssistantLayout } from "@/components/site/Assistant";

export const Route = createFileRoute("/asistente")({ component: () => <AssistantLayout><Outlet /></AssistantLayout> });