import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DataTaverno — Sistemas de crecimiento y automatización con IA" },
      {
        name: "description",
        content:
          "Agencia de growth marketing y automatización con IA. Diseño web, e-commerce, adquisición, SEO y agentes de IA para negocios en LatAm.",
      },
    ],
  }),
  component: Home,
});

const ArrowRight = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={`h-4 w-4 ${className}`} stroke="currentColor" strokeWidth="2">
    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Check = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" className={`h-4 w-4 shrink-0 ${className}`} stroke="currentColor" strokeWidth="2.5">
    <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <div
      className={`text-xs font-semibold uppercase tracking-[0.24em] text-mint ${
        center ? "text-center" : ""
      }`}
    >
      {children}
    </div>
  );
}

function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl px-6">{children}</div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <Services />
      <Method />
      <Plans />
      <SolutionsBand />
      <Catalog />
      <UseCases />
      <About />
      <Contact />
    </>
  );
}

function Hero() {
  
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 20% 0%, rgba(0,245,160,0.12), transparent 60%), radial-gradient(ellipse 50% 40% at 90% 20%, rgba(0,210,255,0.08), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-24 md:pt-32 md:pb-36">
        <Eyebrow>Agencia de growth & automatización — para todo tipo de negocio</Eyebrow>
        <h1 className="mt-6 text-4xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
          Construimos los sistemas que <span className="text-mint">hacen crecer</span> tu negocio.
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-ink-dim leading-relaxed">
          Diseño web, tiendas en línea, campañas de adquisición, SEO y automatización con IA. No
          vendemos plantillas — diseñamos, construimos y operamos el sistema completo, de punta a
          punta.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="#diagnostico"
            className="inline-flex items-center gap-2 rounded-md bg-mint px-5 py-3 text-sm font-semibold text-background hover:opacity-90 transition"
          >
            Agendar diagnóstico gratuito <ArrowRight />
          </a>
          <a
            href="#catalogo"
            className="inline-flex items-center gap-2 rounded-md hairline px-5 py-3 text-sm font-semibold text-ink hover:bg-bg-raised transition"
          >
            Ver qué construimos <ArrowRight />
          </a>
        </div>

      </div>
    </section>
  );
}

function Problem() {
  return (
    <Section className="border-t border-white/10">
      <Eyebrow>El problema real</Eyebrow>
      <h2 className="mt-5 text-3xl md:text-5xl max-w-4xl leading-tight">
        Casi nunca es falta de presupuesto. Es un negocio que nadie diseñó como sistema.
      </h2>
      <div className="mt-10 grid md:grid-cols-2 gap-8 max-w-5xl text-ink-dim text-lg leading-relaxed">
        <p>
          Una web que se ve bien pero no vende. Pauta que genera clics sin dueño que los cierre. Un
          CRM o una hoja de cálculo donde el mejor lead se enfría porque nadie le dio seguimiento a
          tiempo. Procesos manuales que dependen de que alguien se acuerde del siguiente paso.
        </p>
        <p>
          Nosotros mapeamos ese proceso completo — de la primera visita al cierre — y lo rearmamos
          como un sistema: diseño que convierte, adquisición medible y automatización que hace el
          trabajo repetitivo por ti.
        </p>
      </div>
    </Section>
  );
}

function Services() {
  const items = [
    {
      title: "Diseño web & e-commerce",
      lead: "Sitios y tiendas rápidas, hechas para vender, no solo para verse bien.",
      bullets: [
        "Landing pages de alta conversión",
        "Tiendas en línea sobre Shopify o headless",
        "Sitios corporativos y de servicios",
        "Optimización de velocidad y CRO",
      ],
    },
    {
      title: "Adquisición & SEO",
      lead: "Tráfico que se mide en dólares generados, no en impresiones.",
      bullets: [
        "Campañas en Meta Ads y Google Ads",
        "SEO técnico y arquitectura de contenido",
        "Tracking de conversión y atribución",
        "Optimización continua por dato real",
      ],
    },
    {
      title: "Automatización con IA",
      lead: "El trabajo repetitivo lo hace el sistema, no tu equipo.",
      bullets: [
        "Flujos con n8n / Make conectados a tu stack",
        "Agentes de IA para ventas y soporte",
        "Integraciones entre CRM, Instagram, Facebook e email",
        "Dashboards y reportes automáticos",
      ],
    },
  ];
  return (
    <Section id="servicios" className="border-t border-white/10 bg-bg-sunk/40">
      <Eyebrow>Qué construimos</Eyebrow>
      <h2 className="mt-5 text-3xl md:text-5xl max-w-3xl">Tres capas. Un solo sistema.</h2>
      <div className="mt-14 grid md:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <div
            key={it.title}
            className="rounded-lg hairline bg-bg-raised p-8 flex flex-col"
          >
            <div className="text-mint font-mono text-sm">0{i + 1}</div>
            <h3 className="mt-4 text-2xl">{it.title}</h3>
            <p className="mt-3 text-ink-dim leading-relaxed">{it.lead}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {it.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3 text-ink">
                  <Check className="text-mint mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Method() {
  const steps = [
    {
      n: "00",
      title: "Diagnóstico",
      desc: "Auditamos tu web, tu pauta y tus procesos actuales. Salimos con un mapa claro de dónde estás perdiendo dinero.",
      time: "Sin costo",
    },
    {
      n: "01",
      title: "Setup",
      desc: "Construimos la base: sitio, tienda, tracking y las integraciones que tu operación necesita.",
      time: "1-3 semanas",
    },
    {
      n: "02",
      title: "Adquisición",
      desc: "Encendemos y calibramos los canales de tráfico con el mensaje y la oferta correctos.",
      time: "Continuo",
    },
    {
      n: "03",
      title: "Automatización",
      desc: "Conectamos los flujos que eliminan el trabajo manual: leads, seguimiento, reportes.",
      time: "Continuo",
    },
    {
      n: "04",
      title: "Optimización",
      desc: "Revisamos el dato real cada mes y ajustamos. El retenedor existe para esto, no para justificar la factura.",
      time: "Mensual",
    },
  ];
  return (
    <Section id="metodo" className="border-t border-white/10">
      <Eyebrow>Cómo trabajamos</Eyebrow>
      <h2 className="mt-5 text-3xl md:text-5xl max-w-3xl">
        Del diagnóstico a producción, sin misterio.
      </h2>
      <div className="mt-14 space-y-3">
        {steps.map((s) => (
          <div
            key={s.n}
            className="grid md:grid-cols-[80px_1fr_160px] gap-4 md:gap-8 items-baseline hairline rounded-lg p-6 md:p-8 bg-bg-raised/60 hover:bg-bg-raised transition-colors"
          >
            <div className="font-display text-3xl md:text-4xl text-mint">{s.n}</div>
            <div>
              <div className="font-display text-xl md:text-2xl text-ink">{s.title}</div>
              <p className="mt-2 text-ink-dim leading-relaxed">{s.desc}</p>
            </div>
            <div className="text-sm text-ink-faint md:text-right uppercase tracking-wider">
              {s.time}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Plans() {
  const plans = [
    {
      name: "Fundación",
      price: "$220",
      strike: "$320",
      lead: "Para negocios que necesitan presencia digital que sí convierte.",
      delivery: "Entrega ~1 semana",
      features: [
        "Landing/sitio de conversión",
        "Diseño adaptado a tu marca",
        "Tracking básico de visitas",
        "WhatsApp como canal directo",
      ],
      featured: false,
    },
    {
      name: "Sistema de Conversión",
      price: "$690",
      strike: "$990",
      lead: "Para negocios que quieren automatizar y captar leads mejor.",
      delivery: "Entrega ~2-3 semanas",
      features: [
        "Todo lo de Fundación",
        "Captador de leads a medida de tu negocio",
        "Agente de IA 24/7 (atención y calificación)",
        "Automatización con n8n (Instagram, Facebook, email)",
        "CRM básico de clientes y leads",
      ],
      featured: true,
    },
    {
      name: "Motor de Crecimiento",
      price: "$1,800",
      strike: "$2,600",
      lead: "Para empresas que operan con datos en serio.",
      delivery: "Entrega ~3-4 semanas",
      features: [
        "Todo lo de Sistema de Conversión",
        "SEO técnico de base",
        "Estructura de campaña lista para encender",
        "Automatizaciones post-venta",
        "Dashboard en tiempo real",
        "Soporte multi-usuario",
      ],
      featured: false,
    },
  ];
  const rules = [
    { t: "Depósito 50/50", d: "Mitad para arrancar, mitad contra entrega." },
    { t: "2 rondas de revisión", d: "Incluidas en cada proyecto, sin ambigüedad." },
    { t: "Cupos limitados", d: "Máx. 2 proyectos de Motor de Crecimiento por mes." },
    {
      t: "No incluye",
      d: "Dominio, hosting, suscripción Shopify, presupuesto de pauta, contenido/fotos si no las aportas.",
    },
    { t: "Mantenimiento opcional", d: "Desde $25-35/mes: hosting, monitoreo y ajustes menores." },
    { t: "Gestión de Ads/SEO", d: "Retenedor aparte, cotizado tras el diagnóstico gratuito." },
  ];
  return (
    <Section id="planes" className="border-t border-white/10 bg-bg-sunk/40">
      <Eyebrow>Planes</Eyebrow>
      <h2 className="mt-5 text-3xl md:text-5xl">Pago único. Sin mensualidades.</h2>
      <p className="mt-5 text-ink-dim text-lg max-w-2xl">
        Eliges el nivel de sistema que necesitas hoy. La gestión continua de pauta y SEO se cotiza
        aparte, después del diagnóstico.
      </p>

      <div className="mt-14 grid md:grid-cols-3 gap-6 items-stretch">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`relative rounded-lg p-8 flex flex-col ${
              p.featured
                ? "bg-bg-raised border-2 border-mint mint-glow md:-translate-y-4"
                : "bg-bg-raised hairline"
            }`}
          >
            {p.featured && (
              <div className="absolute -top-3 left-8 rounded-full bg-mint text-background text-xs font-semibold px-3 py-1 uppercase tracking-wider">
                Más popular
              </div>
            )}
            <h3 className="font-display text-2xl">{p.name}</h3>
            <p className="mt-3 text-sm text-ink-dim leading-relaxed min-h-[3rem]">{p.lead}</p>
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-5xl text-ink">{p.price}</span>
              <span className="text-ink-faint line-through">{p.strike}</span>
              <span className="text-xs font-semibold text-mint">-30%</span>
            </div>
            <div className="mt-2 text-xs uppercase tracking-wider text-ink-faint">
              {p.delivery}
            </div>
            <ul className="mt-8 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-ink">
                  <Check className="text-mint mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href="#diagnostico"
              className={`mt-8 inline-flex items-center justify-center gap-2 rounded-md py-3 text-sm font-semibold transition ${
                p.featured
                  ? "bg-mint text-background hover:opacity-90"
                  : "hairline text-ink hover:bg-white/5"
              }`}
            >
              Empezar con este plan <ArrowRight />
            </a>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-lg hairline bg-bg-raised p-8">
        <h3 className="font-display text-xl text-ink">Cómo trabajamos</h3>
        <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rules.map((r) => (
            <div key={r.t} className="flex gap-3">
              <div className="mt-1 h-2 w-2 rounded-full bg-mint shrink-0" />
              <div>
                <div className="font-semibold text-ink">{r.t}</div>
                <div className="text-sm text-ink-dim mt-1">{r.d}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 text-sm text-ink-dim">
          Aceptamos Zelle, Binance Pay, PayPal y Pago Móvil.
        </div>
      </div>
    </Section>
  );
}

function SolutionsBand() {
  return (
    <section className="border-y border-white/10 bg-bg-raised/70">
      <div className="mx-auto max-w-7xl px-6 py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-2xl">
          <h3 className="font-display text-2xl md:text-3xl text-ink">
            ¿Ningún plan es lo que buscas?
          </h3>
          <p className="mt-3 text-ink-dim">
            También vendemos las piezas sueltas: solo el sitio, solo el agente de IA, solo la
            automatización — lo que necesites.
          </p>
        </div>
        <a
          href="/soluciones"
          className="inline-flex items-center gap-2 rounded-md bg-mint px-5 py-3 text-sm font-semibold text-background hover:opacity-90 whitespace-nowrap"
        >
          Ver soluciones sueltas <ArrowRight />
        </a>
      </div>
    </section>
  );
}

const catalog = [
  {
    name: "Canel",
    category: "Cocina de Autor Mediterránea",
    desc: "Landing editorial para restaurante de alta cocina: menú degustación por tiempos, reserva de experiencia y narrativa de producto de temporada.",
    url: "https://gourmet-canvas-creator.lovable.app",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80&auto=format&fit=crop",
  },
  {
    name: "Luxe Haven Maker",
    category: "Hotel de Lujo",
    desc: "Experiencia digital para un hotel de lujo parisino: atmósfera, habitaciones, servicios y reserva envueltos en una narrativa visual de alta gama.",
    url: "https://luxe-haven-maker.lovable.app",
    img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80&auto=format&fit=crop",
  },
  {
    name: "Sushi Supremo",
    category: "Barra de Sushi",
    desc: "Sitio oscuro y editorial con armador de rolls, menú visual y pedido directo por WhatsApp.",
    url: "https://sushi-supreme-sparkle.lovable.app",
    img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=80&auto=format&fit=crop",
  },
  {
    name: "Obsidiana",
    category: "Burger Gourmet",
    desc: "Menú firma con burgers armadas al detalle, niveles de picante y pedido directo — hecha para obsesionarte.",
    url: "https://exact-web-mover.lovable.app",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80&auto=format&fit=crop",
  },
  {
    name: "Entre Humos",
    category: "Tabacos Premium",
    desc: "Tienda especializada en cigarros premium, accesorios y colecciones lifestyle: más de 55 marcas, envíos nacionales y una experiencia de compra curada para aficionados.",
    url: "https://entrehumos-lifestyle-curator.lovable.app",
    img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1200&q=80&auto=format&fit=crop",
  },
];

function Catalog() {
  return (
    <Section id="catalogo" className="border-t border-white/10">
      <div className="text-center">
        <div className="text-xs font-semibold uppercase tracking-[0.24em] text-mint">
          ◆ Proyectos en vivo ◆
        </div>
        <h2 className="mt-5 text-3xl md:text-5xl">
          Sitios que ya están <span className="text-mint">sirviendo mesa</span>.
        </h2>
        <p className="mt-5 text-ink-dim text-lg max-w-2xl mx-auto">
          Casos reales creados con DataTaverno. Explóralos en vivo.
        </p>
      </div>

      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {catalog.map((c) => (
          <a
            key={c.name}
            href={c.url}
            target="_blank"
            rel="noreferrer"
            className="group rounded-lg overflow-hidden hairline bg-bg-raised flex flex-col hover:border-mint/40 transition"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-bg-sunk">
              <img
                src={c.img}
                alt={c.name}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-background/80 backdrop-blur px-3 py-1 text-xs">
                <span className="h-2 w-2 rounded-full bg-mint animate-pulse" />
                <span className="text-ink">En vivo</span>
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <div className="text-xs uppercase tracking-wider text-ink-faint">{c.category}</div>
              <div className="mt-2 font-display text-xl text-ink">{c.name}</div>
              <p className="mt-3 text-sm text-ink-dim leading-relaxed flex-1">{c.desc}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-mint">
                Visitar sitio <ArrowRight />
              </div>
            </div>
          </a>
        ))}
        <div className="rounded-lg border border-dashed border-white/15 bg-bg-raised/40 p-6 flex flex-col items-center justify-center text-center min-h-[280px]">
          <div className="font-display text-xl text-ink-dim">Tu proyecto acá</div>
          <p className="mt-3 text-sm text-ink-faint">Sumamos casos nuevos cada mes.</p>
        </div>
      </div>
    </Section>
  );
}

function UseCases() {
  const cases = [
    {
      title: "Retail & e-commerce",
      sub: "Tienda + recuperación de carritos + logística sincronizada",
      body: "Tienda sobre Shopify con automatización de carritos abandonados, sincronización de inventario y campañas de adquisición atadas a margen real, no solo a tráfico.",
    },
    {
      title: "Servicios profesionales",
      sub: "Captación de leads calificados y agenda automática",
      body: "Formularios y WhatsApp conectados a un flujo que califica al prospecto, agenda la cita y avisa al equipo — sin que nadie tenga que revisar una bandeja de entrada.",
    },
    {
      title: "Inmobiliaria & showrooms",
      sub: "Catálogo dinámico y seguimiento de interesados",
      body: "Catálogo web siempre actualizado, captura de interesados por propiedad y recordatorios automáticos para que ningún lead se enfríe.",
    },
  ];
  return (
    <Section id="casos" className="border-t border-white/10 bg-bg-sunk/40">
      <Eyebrow>Casos de uso</Eyebrow>
      <h2 className="mt-5 text-3xl md:text-5xl max-w-4xl">
        Un mismo criterio, aplicado a industrias distintas.
      </h2>
      <p className="mt-5 text-ink-dim text-lg max-w-3xl">
        No entrenamos un enfoque nuevo por rubro. La misma arquitectura que ves en el catálogo se
        adapta a las señales propias de cada negocio.
      </p>
      <div className="mt-14 grid md:grid-cols-3 gap-6">
        {cases.map((c) => (
          <div key={c.title} className="rounded-lg hairline bg-bg-raised p-8">
            <h3 className="font-display text-xl text-ink">{c.title}</h3>
            <div className="mt-3 text-sm text-mint">{c.sub}</div>
            <p className="mt-5 text-ink-dim leading-relaxed">{c.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function About() {
  const creds = [
    "MBA",
    "Growth marketing & performance ads",
    "Construcción de producto end-to-end",
    "E-commerce (Shopify) y sistemas multi-tenant",
  ];
  return (
    <Section id="sobre-mi" className="border-t border-white/10">
      <Eyebrow>Quién está detrás</Eyebrow>
      <blockquote className="mt-8 max-w-4xl font-display text-2xl md:text-4xl leading-snug text-ink">
        <span className="text-mint">“</span>No dependo de un equipo tercerizado para prometerte un
        sistema — yo mismo lo diseño, lo construyo y lo opero.<span className="text-mint">”</span>
      </blockquote>
      <div className="mt-10 max-w-3xl text-lg text-ink-dim leading-relaxed">
        <p>
          <span className="text-ink font-semibold">Julio César Gómez.</span> Antes de ser agencia,
          DataTaverno fue un producto real que construí de cero: una plataforma multi-tenant con
          menús web, IA conversacional, precios dinámicos y CRM, hoy operando en producción. Eso es
          lo que me diferencia — no vendo una promesa de automatización, la construyo con mis manos
          porque ya lo hice.
        </p>
      </div>
      <div className="mt-10 flex flex-wrap gap-x-2 gap-y-3 text-sm text-ink-dim">
        {creds.map((c, i) => (
          <span key={c} className="flex items-center gap-2">
            <span>{c}</span>
            {i < creds.length - 1 && <span className="text-ink-faint">·</span>}
          </span>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nombre = fd.get("nombre");
    const email = fd.get("email");
    const empresa = fd.get("empresa");
    const equipo = fd.get("equipo");
    const desafio = fd.get("desafio");
    const body = `Nombre: ${nombre}\nEmail: ${email}\nEmpresa: ${empresa}\nEquipo: ${equipo}\n\nDesafío:\n${desafio || "(no indicado)"}`;
    const mailto = `mailto:gomezjulio13@gmail.com?subject=${encodeURIComponent(
      "Solicitud de diagnóstico — DataTaverno",
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
  };

  const bullets = [
    "Diagnóstico de tus procesos actuales",
    "Proyección de retorno esperado",
    "Plan de implementación en semanas",
  ];

  return (
    <Section id="diagnostico" className="border-t border-white/10 bg-bg-sunk/40">
      <div className="grid lg:grid-cols-2 gap-14">
        <div>
          <Eyebrow>Hablemos</Eyebrow>
          <h2 className="mt-5 text-3xl md:text-5xl leading-tight">
            ¿Tienes un proceso que nadie quiere tocar?
          </h2>
          <p className="mt-6 text-ink-dim text-lg leading-relaxed">
            Agenda un diagnóstico de 30 minutos. Sin comercial, sin guion — revisamos tu web, tu
            adquisición y tus procesos, y te mostramos exactamente qué rearmaríamos primero.
          </p>
          <ul className="mt-8 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-ink">
                <Check className="text-mint mt-1" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-lg hairline bg-bg-raised p-6 md:p-8 space-y-5"
        >
          <Field label="Nombre completo" required>
            <input name="nombre" required type="text" className={inputCls} />
          </Field>
          <Field label="Email" required>
            <input name="email" required type="email" className={inputCls} />
          </Field>
          <Field label="Empresa" required>
            <input name="empresa" required type="text" className={inputCls} />
          </Field>
          <Field label="Tamaño de tu equipo" required>
            <select name="equipo" required defaultValue="" className={inputCls}>
              <option value="" disabled>
                Selecciona una opción
              </option>
              <option>1 a 10</option>
              <option>11 a 50</option>
              <option>51 a 200</option>
              <option>Más de 200 personas</option>
            </select>
          </Field>
          <Field label="¿Cuál es tu principal desafío hoy? (opcional)">
            <textarea name="desafio" rows={4} className={inputCls} />
          </Field>
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-mint px-5 py-3 text-sm font-semibold text-background hover:opacity-90 transition"
          >
            {sent ? "Enviado — revisa tu correo" : "Solicitar diagnóstico gratuito"} <ArrowRight />
          </button>
          <p className="text-xs text-ink-faint">
            Sin spam. Respondemos en menos de 24 horas hábiles.
          </p>
        </form>
      </div>
    </Section>
  );
}

const inputCls =
  "w-full rounded-md bg-bg-sunk hairline text-ink placeholder:text-ink-faint px-4 py-3 text-sm focus:outline-none focus:border-mint transition";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-wider text-ink-dim mb-2">
        {label}
        {required && <span className="text-mint"> *</span>}
      </span>
      {children}
    </label>
  );
}
