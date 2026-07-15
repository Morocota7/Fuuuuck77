import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/soluciones")({
  head: () => ({
    meta: [
      { title: "Soluciones sueltas — DataTaverno" },
      {
        name: "description",
        content:
          "Piezas individuales: landing, tienda, agente de IA, automatización, SEO, dashboard. Cada componente del sistema, con precio individual.",
      },
      { property: "og:title", content: "Soluciones sueltas — DataTaverno" },
      {
        property: "og:description",
        content: "¿Solo necesitas una pieza del sistema? Aquí está su precio individual.",
      },
    ],
  }),
  component: SolucionesPage,
});

const items = [
  {
    name: "Landing / sitio de conversión",
    desc: "Un sitio rápido, enfocado en una sola acción: que te escriban o compren.",
    price: "$190",
  },
  {
    name: "Tienda en línea (Shopify)",
    desc: "Catálogo, carrito y checkout listos para vender.",
    price: "$350",
  },
  {
    name: "Captador de leads / cotizador interactivo",
    desc: "Preguntas, precio estimado al instante, y el lead te llega ya calificado.",
    price: "$300",
  },
  {
    name: "Agente de IA para WhatsApp o web",
    desc: "Responde preguntas frecuentes y califica leads 24/7.",
    price: "$280",
  },
  {
    name: "Automatización con n8n (1 flujo)",
    desc: "Un proceso manual conectado y resuelto: enrutamiento de leads, seguimiento, lo que sea.",
    price: "$180",
  },
  {
    name: "CRM básico",
    desc: "Historial de clientes y leads en un solo lugar.",
    price: "$150",
  },
  {
    name: "SEO técnico (auditoría + implementación)",
    desc: "Velocidad, estructura y metadatos — la base para que Google te encuentre.",
    price: "$320",
  },
  {
    name: "Estructura de campaña (píxeles y conversiones)",
    desc: "Listo para que enciendas pauta y sepas qué funciona. No incluye gestión mensual.",
    price: "$180",
  },
  {
    name: "Dashboard analítico en tiempo real",
    desc: "Ver de un vistazo qué está pasando con tu negocio.",
    price: "$280",
  },
  {
    name: "Edición de fotos de producto con IA (paquete de 15)",
    desc: "De foto de celular a imagen de catálogo profesional.",
    price: "$70",
  },
  {
    name: "Multi-sucursal / integración con tu sistema de facturación",
    desc: "Cada integración es distinta — se cotiza tras el diagnóstico.",
    price: "Cotización personalizada",
  },
];

function SolucionesPage() {
  return (
    <>
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-5xl px-6 pt-16 pb-20 md:pt-20 md:pb-24">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-ink-dim hover:text-mint transition-colors"
          >
            ← Volver al inicio
          </Link>
          <div className="mt-10 text-xs font-semibold uppercase tracking-[0.24em] text-mint">
            Soluciones sueltas
          </div>
          <h1 className="mt-5 text-4xl md:text-6xl leading-[1.05]">
            ¿Necesitas una sola pieza del sistema?
          </h1>
          <p className="mt-6 text-lg text-ink-dim max-w-3xl leading-relaxed">
            Cada plan combina varias de estas piezas con descuento de paquete. Si solo necesitas
            una, aquí está su precio individual.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-6 py-20">
          <ul className="divide-y divide-white/10 hairline rounded-lg bg-bg-raised overflow-hidden">
            {items.map((it, i) => (
              <li
                key={it.name}
                className="grid md:grid-cols-[48px_1fr_180px] gap-4 md:gap-8 items-baseline p-6 md:p-8 hover:bg-white/[0.02] transition-colors"
              >
                <div className="font-mono text-sm text-ink-faint">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <div className="font-display text-lg md:text-xl text-ink">{it.name}</div>
                  <p className="mt-2 text-sm text-ink-dim leading-relaxed">{it.desc}</p>
                </div>
                <div className="font-display text-2xl text-mint md:text-right">{it.price}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10 bg-bg-sunk/50">
        <div className="mx-auto max-w-5xl px-6 py-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-xl md:text-2xl font-display text-ink max-w-2xl">
            ¿No sabes cuál pieza necesitas? El diagnóstico gratuito te lo aclara en 30 minutos.
          </p>
          <a
            href="/#diagnostico"
            className="inline-flex items-center gap-2 rounded-md bg-mint px-5 py-3 text-sm font-semibold text-background hover:opacity-90 whitespace-nowrap"
          >
            Agendar diagnóstico gratuito
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}
