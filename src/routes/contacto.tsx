import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto | Juristec Consultores" },
      { name: "description", content: "Agende una consulta con los arquitectos y abogados de Juristec Consultores." },
      { property: "og:title", content: "Contacto | Juristec Consultores" },
      { property: "og:description", content: "Agende una consulta legal o técnica con Juristec." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

const field = "w-full border-b border-input bg-transparent py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none";

function Contacto() {
  const [sent, setSent] = useState(false);
  return (
    <section className="bg-hero">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="eyebrow">Contacto</p>
          <h1 className="mt-4 font-display text-5xl md:text-6xl">Hablemos de su proyecto.</h1>
          <ul className="mt-10 space-y-5 text-muted-foreground">
            <li className="flex gap-4"><MapPin className="text-primary" strokeWidth={1.25} />[Dirección]</li>
            <li className="flex gap-4"><Phone className="text-primary" strokeWidth={1.25} />[Teléfono]</li>
            <li className="flex gap-4"><Mail className="text-primary" strokeWidth={1.25} />[Correo electrónico]</li>
          </ul>
        </div>
        {sent ? (
          <div className="flex items-center border border-border bg-card p-10">
            <p className="font-display text-3xl">Gracias. Le responderemos a la brevedad.</p>
          </div>
        ) : (
          <form className="space-y-6 border border-border bg-card p-8" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input required className={field} placeholder="Nombre completo" />
            <input required type="email" className={field} placeholder="Correo electrónico" />
            <select className={field} defaultValue="">
              <option value="" disabled>Tipo de consulta</option>
              <option>Legal</option><option>Arquitectura</option><option>Ambas</option>
            </select>
            <textarea required rows={4} className={field} placeholder="Cuéntenos brevemente su caso" />
            <Button type="submit" variant="gold" size="xl" className="w-full">Enviar mensaje</Button>
          </form>
        )}
      </div>
    </section>
  );
}
