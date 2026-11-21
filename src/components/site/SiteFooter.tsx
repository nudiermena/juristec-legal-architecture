import { Link } from "@tanstack/react-router";
import { nav } from "./data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-semibold tracking-[0.25em] text-gold">JURISTEC</p>
          <p className="mt-2 text-sm text-muted-foreground">Arquitectos y abogados al servicio de su patrimonio.</p>
        </div>
        <div className="flex flex-col gap-2">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm text-muted-foreground hover:text-primary">{n.label}</Link>
          ))}
        </div>
        <div className="text-sm text-muted-foreground">
          <p>[Dirección]</p>
          <p>[Teléfono]</p>
          <p>[Correo electrónico]</p>
        </div>
      </div>
      <p className="border-t border-border py-5 text-center text-xs tracking-widest text-muted-foreground">
        © {new Date().getFullYear()} JURISTEC CONSULTORES
      </p>
    </footer>
  );
}
