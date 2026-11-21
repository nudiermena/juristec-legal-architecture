import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { services } from "@/components/site/data";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios | Juristec Consultores" },
      { name: "description", content: "Asesoría legal, arquitectura, licencias, due diligence, peritajes y consultoría de inversión inmobiliaria." },
      { property: "og:title", content: "Servicios | Juristec Consultores" },
      { property: "og:description", content: "Servicios legales y de arquitectura en una sola firma." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Servicios,
});

function Servicios() {
  return (
    <section className="bg-hero">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="eyebrow">Servicios</p>
        <h1 className="mt-4 max-w-2xl font-display text-5xl md:text-6xl">Soluciones legales y técnicas, integradas.</h1>
        <div className="mt-14 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div key={s.title} className="bg-background p-8">
              <div className="flex items-center justify-between">
                <s.icon className="h-8 w-8 text-primary" strokeWidth={1.25} />
                <span className="font-display text-2xl text-muted-foreground">0{i + 1}</span>
              </div>
              <h2 className="mt-6 font-display text-2xl">{s.title}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Button asChild variant="gold" size="xl"><Link to="/contacto">Solicitar asesoría</Link></Button>
        </div>
      </div>
    </section>
  );
}
