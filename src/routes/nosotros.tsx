import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros | Juristec Consultores" },
      { name: "description", content: "Conozca a Juristec: un equipo de arquitectos y abogados con una visión integral del sector inmobiliario." },
      { property: "og:title", content: "Nosotros | Juristec Consultores" },
      { property: "og:description", content: "Arquitectos y abogados trabajando como un solo equipo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Nosotros,
});

const missionVision = [
  ["Misión", "Criterio técnico y jurídico al servicio de cada decisión inmobiliaria.", "Acompañar a particulares, empresas, desarrolladores e inversionistas con un servicio integral que une arquitectura y derecho en un solo equipo. Cada dictamen, plano o contrato se sustenta en el análisis riguroso de la norma y del proyecto, con el propósito de proteger el patrimonio de quien confía en Juristec."],
  ["Visión", "Ser la referencia en consultoría inmobiliaria integral.", "Consolidarnos como la firma a la que acuden particulares, empresas, desarrolladores e inversionistas cuando una decisión exige criterio técnico y jurídico simultáneos. Aspiramos a que un solo interlocutor responda por el plano y por el contrato, bajo estándares de rigor, transparencia y calidad sostenidos en el tiempo."],
];

const values = [
  ["Rigor", "Cada dictamen y cada plano se respaldan con análisis exhaustivo."],
  ["Integridad", "Transparencia total en honorarios, plazos y riesgos."],
  ["Visión integral", "Lo legal y lo técnico se resuelven juntos, no por separado."],
];

function Nosotros() {
  return (
    <section className="bg-hero">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="eyebrow">Nosotros</p>
        <div className="mt-4 grid gap-12 md:grid-cols-2">
          <h1 className="font-display text-5xl md:text-6xl">Dos disciplinas. <span className="text-gold italic">Un mismo compromiso.</span></h1>
          <div className="space-y-5 text-muted-foreground">
            <p>Juristec Consultores nace de la unión entre arquitectos y abogados que entendieron que todo proyecto inmobiliario necesita, al mismo tiempo, seguridad jurídica y solidez técnica.</p>
            <p>Acompañamos a particulares, empresas y desarrolladores en cada etapa: desde la compra de un terreno hasta la entrega de la obra, evitando riesgos y optimizando cada inversión.</p>
          </div>
        </div>
        <div className="mt-20 grid gap-px bg-border md:grid-cols-2">
          {missionVision.map(([t, h, d]) => (
            <div key={t} className="bg-card p-10 md:p-12">
              <p className="eyebrow">{t}</p>
              <h2 className="mt-6 font-display text-3xl text-gold md:text-4xl">{h}</h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-20 grid gap-px bg-border md:grid-cols-3">
          {values.map(([t, d]) => (
            <div key={t} className="bg-background p-8">
              <div className="h-px w-10 bg-gold" />
              <h2 className="mt-6 font-display text-3xl">{t}</h2>
              <p className="mt-3 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
