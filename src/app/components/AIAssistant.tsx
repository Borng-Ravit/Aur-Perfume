import { Send, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { perfumes } from "../data";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

const prompts = [
  "Something fresh for the office",
  "A scent for a first date",
  "Warm + cozy for the rainy season",
  "Bold and unforgettable",
];

type Msg = { from: "ai" | "me"; text: string; suggestions?: typeof perfumes };

export function AIAssistant({ onOpen }: { onOpen: (id: string) => void }) {
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: "ai",
      text: "Hi Sothy. I'm Auré — your scent concierge. Tell me a moment, a feeling, or a memory and I'll find your match.",
    },
  ]);
  const [input, setInput] = useState("");

  const ask = (q: string) => {
    if (!q.trim()) return;
    const matches = perfumes.slice().sort(() => 0.4 - Math.random()).slice(0, 3);
    setMessages((m) => [
      ...m,
      { from: "me", text: q },
      {
        from: "ai",
        text: "Based on that, here are three scents I'd consider — each has a different intensity so you can find what feels you.",
        suggestions: matches,
      },
    ]);
    setInput("");
  };

  return (
    <div className="pb-40 flex flex-col h-full">
      <div className="px-5 pt-6">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Discover</p>
        <h1 style={serif} className="text-[34px] text-[#f5efe6] mt-1 flex items-center gap-2">
          Scent concierge <Sparkles className="size-5 text-[#c9a96e]" />
        </h1>
        <p className="text-white/50 text-[12px] mt-1">Powered by Auré AI</p>
      </div>

      <div className="flex-1 px-5 mt-6 space-y-4 overflow-y-auto">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[85%] space-y-3 ${m.from === "me" ? "items-end" : ""}`}>
              <div
                className={`px-4 py-3 rounded-3xl ${
                  m.from === "me"
                    ? "bg-[#f5efe6] text-[#0b0a08] rounded-br-md"
                    : "bg-white/[0.04] border border-white/10 text-[#f5efe6] rounded-bl-md backdrop-blur"
                }`}
              >
                <p className="text-[13px] leading-relaxed">{m.text}</p>
              </div>
              {m.suggestions && (
                <div className="space-y-2">
                  {m.suggestions.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => onOpen(p.id)}
                      className="w-full flex items-center gap-3 p-2 rounded-2xl border border-white/10 bg-white/[0.03] text-left"
                    >
                      <div className="size-14 rounded-xl overflow-hidden">
                        <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#c9a96e]">{p.brand}</p>
                        <p style={serif} className="text-[#f5efe6] text-[16px] leading-tight">{p.name}</p>
                        <p className="text-white/45 text-[11px] line-clamp-1">{p.notes.middle.join(" · ")}</p>
                      </div>
                      <p className="text-[#f5efe6] text-[13px]">${p.price}</p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {messages.length === 1 && (
          <div className="pt-3">
            <p className="text-white/40 text-[11px] tracking-widest uppercase">Try asking…</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {prompts.map((p) => (
                <button
                  key={p}
                  onClick={() => ask(p)}
                  className="px-3 py-2 rounded-full border border-white/15 text-white/70 text-[12px]"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-25 left-0 right-0 px-4 z-30">
        <div className="mx-auto max-w-md rounded-full bg-black/70 backdrop-blur-2xl border border-white/10 flex items-center gap-2 px-4 py-2.5 shadow-2xl">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && ask(input)}
            placeholder="Tell me what you want to feel…"
            className="flex-1 bg-transparent outline-none text-[13px] text-[#f5efe6] placeholder:text-white/35"
          />
          <button
            onClick={() => ask(input)}
            className="size-9 rounded-full bg-[#c9a96e] text-[#0b0a08] flex items-center justify-center"
          >
            <Send className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
