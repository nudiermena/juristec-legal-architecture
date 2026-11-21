import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import logo from "@/assets/juristec-logo.jpeg.asset.json";
import { services } from "@/components/site/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Juristec Consultores | Arquitectos y abogados" },
      { name: "description", content: "Firma de consultores que une arquitectura y derecho para proteger y hacer crecer su patrimonio inmobiliario." },
      { property: "og:title", content: "Juristec Consultores | Arquitectos y abogados" },
      { property: "og:description", content: "Arquitectura y derecho en una sola firma consultora." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div className="animate-rise">
            <p className="eyebrow">Arquitectos · Abogados</p>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] md:text-7xl">
              Donde la ley y la <span className="text-gold italic">arquitectura</span> construyen su futuro.
            </h1>
            <p className="mt-6 max-w-md text-muted-foreground">
              Una sola firma para el respaldo legal y técnico de sus proyectos, inversiones y propiedades.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild variant="gold" size="xl"><Link to="/contacto">Agendar consulta</Link></Button>
              <Button asChild variant="outlineGold" size="xl"><Link to="/servicios">Nuestros servicios</Link></Button>
            </div>
          </div>
          <img src={logo.url} alt="Logo de Juristec Consultores" className="animate-rise mx-auto w-full max-w-md rounded-sm shadow-gold" />
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-border px-6 py-10 text-center">
          {[["2", "Disciplinas"], ["360°", "Visión integral"], ["1", "Solo interlocutor"]].map(([n, l]) => (
            <div key={l}><p className="font-display text-4xl text-gold">{n}</p><p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{l}</p></div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="eyebrow">Qué hacemos</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Servicios principales</h2>
        <div className="mt-12 grid gap-px bg-border md:grid-cols-3">
          {services.slice(0, 3).map((s) => (
            <div key={s.title} className="bg-background p-8">
              <s.icon className="h-8 w-8 text-primary" strokeWidth={1.25} />
              <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
        <Link to="/servicios" className="mt-8 inline-block text-xs uppercase tracking-[0.25em] text-primary hover:underline">Ver todos los servicios →</Link>
      </section>

      <section className="bg-hero border-t border-border">
        <div className="mx-auto max-w-3xl px-6 py-24 text-center">
          <h2 className="font-display text-4xl md:text-5xl">¿Tiene un proyecto o un caso en mente?</h2>
          <p className="mt-4 text-muted-foreground">Cuéntenos su situación y le proponemos una solución legal y técnica a medida.</p>
          <Button asChild variant="gold" size="xl" className="mt-10"><Link to="/contacto">Contáctenos</Link></Button>
        </div>
      </section>
    </>
  );
}
