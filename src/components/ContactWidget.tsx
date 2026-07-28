import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const WHATSAPP_URL = "https://wa.me/584242810798";
const WEBHOOK_URL = "https://warm-hawk-34.ash-2.instapods.app/webhook/datataverno-chat";
const SESSION_KEY = "dt_chat_session_id";

type Msg = { role: "user" | "assistant"; content: string };

function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let id = window.localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = `u_${Math.random().toString(36).slice(2, 10)}${Math.random()
      .toString(36)
      .slice(2, 10)}_${Date.now()}`;
    window.localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

function AssistantMarkdown({ content }: { content: string }) {
  return (
    <div className="space-y-2 text-sm leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => <p className="my-1.5 leading-relaxed">{children}</p>,
          strong: ({ children }) => (
            <strong className="font-semibold text-mint">{children}</strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,
          ul: ({ children }) => (
            <ul className="my-2 space-y-1.5 pl-1">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="my-2 space-y-1.5 list-decimal pl-5">{children}</ol>
          ),
          li: ({ children }) => (
            <li className="marker:text-mint flex gap-2 [&>p]:my-0">
              <span className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />
              <span className="flex-1">{children}</span>
            </li>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan underline underline-offset-2 hover:opacity-80"
            >
              {children}
            </a>
          ),
          h1: ({ children }) => (
            <h4 className="font-display text-base font-semibold text-ink mt-2 mb-1">{children}</h4>
          ),
          h2: ({ children }) => (
            <h4 className="font-display text-base font-semibold text-ink mt-2 mb-1">{children}</h4>
          ),
          h3: ({ children }) => (
            <h5 className="font-display text-sm font-semibold text-ink mt-2 mb-1">{children}</h5>
          ),
          code: ({ children }) => (
            <code className="rounded bg-background px-1 py-0.5 text-[0.8em]">{children}</code>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-mint/50 pl-3 text-ink-dim">{children}</blockquote>
          ),
          hr: () => <hr className="my-2 border-white/10" />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}


export function ContactWidget() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "¡Hola! 👋 Soy el asistente de DataTaverno. ¿En qué te puedo ayudar hoy?",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sending, chatOpen]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  }, [input]);

  const openChat = () => {
    setChatOpen(true);
    setMenuOpen(false);
  };

  const send = async () => {
    const text = input.trim();
    if (!text || sending) return;
    setMessages((m) => [...m, { role: "user", content: text }]);
    setInput("");
    setSending(true);
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: getSessionId(), chatInput: text }),
      });
      if (!res.ok) throw new Error("bad status");
      const data = await res.json();
      const output =
        typeof data?.output === "string" ? data.output : "Recibido.";
      setMessages((m) => [...m, { role: "assistant", content: output }]);
    } catch {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Hubo un problema de conexión. Intenta de nuevo en un momento, o escríbenos directo por WhatsApp.",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <>
      {/* Chat Panel */}
      {chatOpen && (
        <div
          className="fixed z-50 bg-bg-raised border border-white/10 shadow-2xl flex flex-col
            inset-0 md:inset-auto md:bottom-24 md:right-6 md:w-[380px] md:h-[560px] md:rounded-2xl overflow-hidden animate-fade-in"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-bg-sunk">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-mint opacity-60 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
              </span>
              <span className="font-display font-semibold text-ink text-sm">
                Asistente DataTaverno
              </span>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              aria-label="Cerrar chat"
              className="text-ink-dim hover:text-ink transition-colors p-1"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2 text-sm ${
                    m.role === "user"
                      ? "bg-mint text-background rounded-2xl rounded-br-md"
                      : "bg-bg-sunk border border-white/10 text-ink rounded-2xl rounded-bl-md"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <div className="space-y-1">{renderMarkdown(m.content)}</div>
                  ) : (
                    <p className="whitespace-pre-wrap">{m.content}</p>
                  )}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex justify-start">
                <div className="bg-bg-sunk border border-white/10 rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-dim animate-bounce [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-dim animate-bounce [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-ink-dim animate-bounce" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-white/10 px-3 py-3 bg-bg-sunk">
            <div className="flex items-end gap-2">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                rows={1}
                placeholder="Escribe tu mensaje..."
                className="flex-1 resize-none bg-background border border-white/10 rounded-xl px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-mint/60 max-h-[120px]"
              />
              <button
                onClick={send}
                disabled={!input.trim() || sending}
                aria-label="Enviar mensaje"
                className="shrink-0 h-9 w-9 rounded-full bg-mint text-background flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="mt-2 text-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-ink-faint hover:text-mint transition-colors"
              >
                ¿Prefieres WhatsApp? Escríbenos directo
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Launcher + menu */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {menuOpen && !chatOpen && (
          <div className="flex flex-col items-end gap-2 animate-fade-in">
            <button
              onClick={openChat}
              className="flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full bg-bg-raised border border-white/10 text-ink text-sm hover:border-mint/50 transition-colors shadow-lg"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-mint">
                <path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3zM19 14l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9L19 14z" />
              </svg>
              <span>Hablar con un agente</span>
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full bg-bg-raised border border-white/10 text-ink text-sm hover:border-cyan/50 transition-colors shadow-lg"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-cyan" fill="currentColor" aria-hidden>
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .17 5.33.17 11.88c0 2.09.55 4.13 1.59 5.93L0 24l6.35-1.67a11.88 11.88 0 0 0 5.7 1.45h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.15-3.42-8.42Zm-8.46 17.82h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.77.99 1.01-3.67-.22-.38a9.42 9.42 0 0 1-1.45-5.04c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.98 6.67 2.77a9.36 9.36 0 0 1 2.77 6.68c0 5.2-4.24 9.44-9.45 9.44Z" />
              </svg>
              <span>WhatsApp directo</span>
            </a>
          </div>
        )}

        {!chatOpen && (
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir contacto"}
            className="relative h-14 w-14 rounded-full bg-mint text-background flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
          >
            {!menuOpen && (
              <>
                <span className="absolute inset-0 rounded-full bg-mint opacity-60 animate-ping-slow" />
                <span className="absolute -inset-1 rounded-full border border-mint/40 animate-pulse-ring" />
              </>
            )}
            {menuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="relative">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            )}
          </button>
        )}
      </div>
    </>
  );
}
