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

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-bg-sunk">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row md:items-baseline md:justify-between gap-3">
        <span className="font-display text-xl font-bold text-ink">
          Data<span className="text-mint">Taverno</span>
        </span>
        <span className="text-sm text-ink-faint">
          Taller de sistemas de crecimiento y automatización · © 2026
        </span>
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/584242810798"
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-mint text-background flex items-center justify-center mint-glow hover:scale-105 transition-transform"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden>
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .17 5.33.17 11.88c0 2.09.55 4.13 1.59 5.93L0 24l6.35-1.67a11.88 11.88 0 0 0 5.7 1.45h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.15-3.42-8.42ZM12.06 21.3h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.77.99 1.01-3.67-.22-.38a9.42 9.42 0 0 1-1.45-5.04c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.77 6.68c0 5.2-4.24 9.44-9.45 9.44Zm5.18-7.07c-.28-.14-1.68-.83-1.94-.93-.26-.09-.45-.14-.63.14-.19.28-.72.93-.88 1.12-.16.19-.32.21-.6.07-.28-.14-1.19-.44-2.26-1.4-.83-.74-1.4-1.66-1.56-1.94-.16-.28-.02-.43.12-.57.13-.12.28-.32.42-.48.14-.16.19-.28.28-.46.09-.19.05-.35-.02-.49-.07-.14-.63-1.52-.86-2.08-.23-.55-.46-.48-.63-.49h-.54c-.19 0-.49.07-.75.35-.26.28-.98.96-.98 2.34 0 1.38 1 2.72 1.14 2.9.14.19 1.97 3.01 4.78 4.22.67.29 1.19.46 1.6.59.67.21 1.28.18 1.76.11.54-.08 1.68-.69 1.91-1.35.24-.66.24-1.23.17-1.35-.07-.12-.26-.19-.54-.33Z"/>
      </svg>
    </a>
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
      <WhatsAppFab />
    </QueryClientProvider>
  );
}
