"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import { detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";

interface ChatRecommendedProduct {
  asin?: string | null;
  title: string;
  badge?: string | null;
  fit_note?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean;
  live?: boolean;
  country?: "ES" | "US";
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor técnico de QueTapaLePongo.com. Dime la marca y modelo de tu inodoro (Roca Dama Senso, Victoria, The Gap, Gala Marina, Kohler, TOTO...) o las 3 medidas de la taza (largo, ancho y distancia entre tornillos) y te digo exactamente qué tapa compatible le queda.";

const INITIAL_SUGGESTIONS = [
  "¿Cómo sé si mi Roca es Dama, Dama Senso o The Gap?",
  "¿Qué tapa universal vale para inodoro con agujeros ciegos?",
  "¿Qué tapa WC con bidé electrónico encaja en mi sanitario?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qtlp-visitor");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegionChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qtlp-region-change", onRegionChange);

    try {
      let vid = localStorage.getItem("qtlp_visitor_id");
      if (!vid) {
        vid = `qtlp-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qtlp_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener("qtlp-region-change", onRegionChange);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(prod: ChatRecommendedProduct) {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: prod.asin || "chat-product",
        article_title: prod.title,
        category: "chat_product",
        target_url: prod.url,
        page_url: window.location.href,
      });
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // never interrupt click
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: currentRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts = Array.isArray(data.recommended_products)
          ? (data.recommended_products as ChatRecommendedProduct[])
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba en unos segundos o usa nuestro Buscador Interactivo por Medidas, Forma y Marca arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, consulta nuestro Buscador Interactivo por largo, ancho, intereje y fabricante.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[540px] w-[375px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#162a2c]/15 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#162a2c] px-4 py-3 text-[#f7f9f8]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#a8c8c0] font-mono text-xs font-black text-[#162a2c]">
                🚽
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  Asesor QueTapaLePongo
                </p>
                <p className="font-mono text-[10px] text-[#a8c8c0]">
                  En línea · {region === "ES" ? "Amazon España" : "Amazon USA/Latam"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg px-2 py-1 text-xs text-[#a8c8c0] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#f7f9f8] p-3.5 text-xs">
            {messages.map((m, idx) => (
              <div key={idx} className="space-y-2">
                <div
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "bg-[#162a2c] text-[#f7f9f8]"
                        : "border border-[#d7e2df] bg-white text-[#162a2c] shadow-xs"
                    }`}
                  >
                    {m.content}
                  </div>
                </div>

                {m.role === "assistant" &&
                  Array.isArray(m.recommended_products) &&
                  m.recommended_products.length > 0 && (
                    <div className="space-y-2 pl-0.5 pr-3">
                      <p className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#2a7b76]">
                        Opciones recomendadas en Amazon:
                      </p>
                      {m.recommended_products.map((prod, pIdx) => {
                        const imgKey = `${idx}-${pIdx}-${prod.url}`;
                        const showImage = Boolean(
                          prod.image_url && !failedImages[imgKey]
                        );
                        const isESLivePrice = Boolean(
                          (prod.country || region) === "ES" &&
                            prod.live === true &&
                            prod.price_display
                        );

                        return (
                          <div
                            key={imgKey}
                            className="flex items-start gap-2.5 rounded-2xl border border-[#d7e2df] bg-white p-2.5 shadow-xs"
                          >
                            {showImage && prod.image_url && (
                              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#e6eeec] bg-white p-1">
                                <img
                                  src={prod.image_url}
                                  alt={prod.title}
                                  loading="lazy"
                                  onError={() =>
                                    setFailedImages((prev) => ({
                                      ...prev,
                                      [imgKey]: true,
                                    }))
                                  }
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1">
                                {prod.badge && (
                                  <span className="rounded-full bg-[#a8c8c0]/55 px-2 py-0.5 text-[9px] font-extrabold uppercase text-[#162a2c]">
                                    {prod.badge}
                                  </span>
                                )}
                                {isESLivePrice &&
                                  prod.in_stock &&
                                  !prod.is_out_of_stock && (
                                    <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-900">
                                      ✓ En stock
                                    </span>
                                  )}
                                {(prod.country || region) === "ES" &&
                                  prod.live === true &&
                                  prod.is_out_of_stock && (
                                    <span className="rounded-full bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-900">
                                      Sin stock
                                    </span>
                                  )}
                              </div>

                              <p className="mt-1 line-clamp-2 text-[11px] font-extrabold leading-snug text-[#162a2c]">
                                {prod.title}
                              </p>

                              {prod.fit_note && (
                                <p className="mt-0.5 line-clamp-1 text-[10px] text-[#5c7477]">
                                  {prod.fit_note}
                                </p>
                              )}

                              {isESLivePrice && (
                                <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                                  <span className="font-display text-sm font-black text-[#162a2c]">
                                    {prod.price_display}
                                  </span>
                                  {prod.list_price_display &&
                                    prod.list_price_display !== prod.price_display && (
                                      <span className="font-mono text-[10px] text-[#5c7477] line-through">
                                        {prod.list_price_display}
                                      </span>
                                    )}
                                  {typeof prod.savings_percentage === "number" &&
                                    prod.savings_percentage > 0 && (
                                      <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-black text-white">
                                        -{prod.savings_percentage}%
                                      </span>
                                    )}
                                </div>
                              )}

                              <a
                                href={prod.url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                onClick={() => trackProductClick(prod)}
                                className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#162a2c] px-3 py-1 text-[10px] font-extrabold text-[#f7f9f8] hover:bg-[#234144] transition-colors"
                              >
                                <span>
                                  {isESLivePrice
                                    ? "Ver oferta en Amazon.es"
                                    : (prod.country || region) === "ES"
                                    ? "Ver en Amazon España"
                                    : "Ver en Amazon USA/Latam"}
                                </span>
                                <span>→</span>
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#d7e2df] bg-white px-3.5 py-2 text-[#5c7477]">
                  Comprobando medidas y compatibilidad...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#d7e2df] bg-white px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#d7e2df] bg-[#f7f9f8] px-2.5 py-1 text-[10px] font-semibold text-[#3a5255] hover:border-[#c67d4e] hover:text-[#162a2c] cursor-pointer text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#d7e2df] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Roca Dama Senso, 43.5x36 cm, ejes 160 mm..."
              className="flex-1 rounded-full border border-[#d7e2df] bg-[#f7f9f8]/50 px-3.5 py-2 text-xs text-[#162a2c] outline-none focus:border-[#162a2c]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#162a2c] px-4 py-2 text-xs font-extrabold text-[#f7f9f8] hover:bg-[#234144] disabled:opacity-50 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full border border-[#a8c8c0]/50 bg-[#162a2c] px-4 py-3 text-xs font-extrabold text-[#f7f9f8] shadow-xl hover:bg-[#234144] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#a8c8c0] text-[11px] text-[#162a2c]">
            🚽
          </span>
          <span>¿Qué tapa le pongo?</span>
        </button>
      )}
    </div>
  );
}
