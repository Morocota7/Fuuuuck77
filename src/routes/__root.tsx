import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ContactWidget } from "../components/ContactWidget";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl text-ink">404</h1>
        <h2 className="mt-4 text-xl text-ink">Página no encontrada</h2>
        <p className="mt-2 text-sm text-ink-dim">
          La página que buscas no existe o fue movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-mint px-4 py-2 text-sm font-semibold text-background hover:opacity-90"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl text-ink">Esta página no cargó</h1>
        <p className="mt-2 text-sm text-ink-dim">
          Algo salió mal. Puedes reintentar o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-mint px-4 py-2 text-sm font-semibold text-background"
          >
            Reintentar
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md hairline px-4 py-2 text-sm text-ink hover:bg-bg-raised"
          >
            Ir al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "DataTaverno — Sistemas de crecimiento y automatización con IA" },
      {
        name: "description",
        content:
          "Agencia de growth marketing y automatización con IA. Diseño web, e-commerce, adquisición, SEO y agentes de IA para negocios en LatAm.",
      },
      { name: "author", content: "DataTaverno" },
      { property: "og:title", content: "DataTaverno — Sistemas de crecimiento y automatización con IA" },
      {
        property: "og:description",
        content:
          "Agencia de growth marketing y automatización con IA. Diseño web, e-commerce, adquisición, SEO y agentes de IA para negocios en LatAm.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "DataTaverno — Sistemas de crecimiento y automatización con IA" },
      { name: "twitter:description", content: "Agencia de growth marketing y automatización con IA. Diseño web, e-commerce, adquisición, SEO y agentes de IA para negocios en LatAm." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/3d53f99c-4232-4fa1-87dd-047f56348bc7/id-preview-9909671a--65a0400d-b7d0-4a21-9871-67bf374a4086.lovable.app-1784139454624.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/3d53f99c-4232-4fa1-87dd-047f56348bc7/id-preview-9909671a--65a0400d-b7d0-4a21-9871-67bf374a4086.lovable.app-1784139454624.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@500;600;700&family=Public+Sans:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const navLinks = [
  { href: "/#servicios", label: "Servicios" },
  { href: "/#metodo", label: "Método" },
  { href: "/#planes", label: "Planes" },
  { href: "/#catalogo", label: "Catálogo" },
  { href: "/#casos", label: "Casos de uso" },
  { href: "/#sobre-mi", label: "Sobre mí" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-baseline gap-2 group">
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            Data<span className="text-mint">Taverno</span>
          </span>
          <span className="hidden md:inline text-[10px] uppercase tracking-[0.2em] text-ink-faint">
            taller de sistemas
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-ink-dim hover:text-ink transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="/#diagnostico"
          className="text-sm px-4 py-2 rounded-md border border-mint/60 text-mint hover:bg-mint/10 transition-colors"
        >
          Agendar diagnóstico
        </a>
      </div>
    </header>
  );
}

const legalLinks = [
  { to: "/privacidad", label: "Política de privacidad" },
  { to: "/terminos", label: "Términos y condiciones" },
  { to: "/cookies", label: "Política de cookies" },
  { to: "/aviso-legal", label: "Aviso legal" },
  { to: "/descargo", label: "Descargo de responsabilidad" },
] as const;


function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg-sunk">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex flex-col gap-2">
          <span className="font-display text-xl font-bold text-ink">
            Data<span className="text-mint">Taverno</span>
          </span>
          <span className="text-sm text-ink-faint">
            Taller de sistemas de crecimiento y automatización · © 2026
          </span>
        </div>
        <nav className="flex flex-col gap-2 md:items-end">
          {legalLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm text-ink-dim hover:text-mint transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <a
            href="mailto:gomezjulio13@gmail.com"
            className="text-sm text-ink-dim hover:text-mint transition-colors"
          >
            gomezjulio13@gmail.com
          </a>
        </nav>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Nav />
      <main className="pt-16">
        <Outlet />
      </main>
      <Footer />
      <ContactWidget />
    </QueryClientProvider>
  );
}
