import { Building2, Scale, TrendingUp, FileCheck2, Landmark, Ruler } from "lucide-react";

export const services = [
  { icon: Scale, title: "Asesoría legal", text: "Derecho civil, comercial e inmobiliario. Contratos, litigios y defensa de su patrimonio." },
  { icon: Building2, title: "Arquitectura y diseño", text: "Proyectos residenciales y comerciales, desde el anteproyecto hasta la dirección de obra." },
  { icon: FileCheck2, title: "Licencias y permisos", text: "Trámites urbanísticos, licencias de construcción y regularización de inmuebles." },
  { icon: Landmark, title: "Due diligence inmobiliaria", text: "Revisión legal y técnica de propiedades antes de comprar, vender o invertir." },
  { icon: Ruler, title: "Peritajes técnicos", text: "Avalúos, dictámenes periciales y estudios de patologías en edificaciones." },
  { icon: TrendingUp, title: "Consultoría de inversión", text: "Estructuración jurídica y viabilidad técnica para desarrollos inmobiliarios." },
];

export const nav = [
  { to: "/", label: "Inicio" },
  { to: "/servicios", label: "Servicios" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/asistente", label: "Asistente" },
  { to: "/contacto", label: "Contacto" },
] as const;
