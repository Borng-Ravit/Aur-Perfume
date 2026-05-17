import { ArrowLeft, Heart, Share2, Send, Clock, Sparkles, Check } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { perfumes, type Perfume } from "../data";
import { PerfumeCard } from "./PerfumeCard";

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

type Props = {
  perfume: Perfume;
  onClose: () => void;
  onAdd: (id: string, size: number) => void;
  onWish: (id: string) => void;
  wished: boolean;
  onOpen: (id: string) => void;
  wishlist: string[];
};

export function ProductDetail({ perfume, onClose, onAdd, onWish, wished, onOpen, wishlist }: Props) {
  const [size, setSize] = useState<number>(perfume.sizes[1] ?? perfume.sizes[0]);
  const similar = perfumes.filter((p) => p.id !== perfume.id).slice(0, 4);

  const priceFor = (s: number) => Math.round(perfume.price * (s / 30) * 1.1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute inset-0 z-30 bg-[#0b0a08] overflow-y-auto pb-40"
    >
      <div className="relative aspect-[4/5] bg-[#0f0e0c]">
        <ImageWithFallback src={perfume.image} alt={perfume.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#0b0a08]" />
        <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
          <button onClick={onClose} className="size-10 rounded-full bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center">
            <ArrowLeft className="size-4 text-[#f5efe6]" />
          </button>
          <div className="flex gap-2">
            <button onClick={() => onWish(perfume.id)} className="size-10 rounded-full bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center">
              <Heart className={`size-4 ${wished ? "fill-[#c9a96e] text-[#c9a96e]" : "text-[#f5efe6]"}`} />
            </button>
            <button className="size-10 rounded-full bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center">
              <Share2 className="size-4 text-[#f5efe6]" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 -mt-12 relative">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">{perfume.brand}</p>
        <h1 style={serif} className="text-[42px] text-[#f5efe6] leading-[0.95] mt-2">
          {perfume.name}
        </h1>
        <div className="mt-3 flex items-center gap-3 text-white/55 text-[12px]">
          <span>★ {perfume.rating}</span>
          <span>·</span>
          <span>{perfume.reviews} reviews</span>
          <span>·</span>
          <span>{perfume.gender}</span>
        </div>

        <p style={serif} className="mt-6 text-[#f5efe6]/85 text-[19px] italic leading-relaxed">
          {perfume.story}
        </p>

        {/* Notes pyramid */}
        <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">The composition</p>
          <div className="mt-4 space-y-4">
            {[
              { label: "Top", items: perfume.notes.top, opacity: "bg-[#c9a96e]" },
              { label: "Heart", items: perfume.notes.middle, opacity: "bg-[#c9a96e]/70" },
              { label: "Base", items: perfume.notes.base, opacity: "bg-[#c9a96e]/45" },
            ].map((row) => (
              <div key={row.label} className="flex items-start gap-3">
                <div className="pt-1.5">
                  <span className={`block size-2 rounded-full ${row.opacity}`} />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-white/50">{row.label}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {row.items.map((n) => (
                      <span key={n} className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#f5efe6]/85 text-[12px]">
                        {n}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Longevity meter */}
        <section className="mt-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          <div className="flex items-center justify-between">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Longevity</p>
            <span className="text-white/50 text-[11px] inline-flex items-center gap-1">
              <Clock className="size-3" /> {perfume.longevity * 2}+ hours
            </span>
          </div>
          <div className="mt-4 flex gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className={`flex-1 h-1.5 rounded-full ${i < perfume.longevity ? "bg-[#c9a96e]" : "bg-white/10"}`} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-white/40">
            <span>Light</span>
            <span>Lasting</span>
          </div>
        </section>

        {/* Occasion tags */}
        <section className="mt-5">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Wear it for</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[...perfume.moods, ...perfume.occasions].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/25 text-[#c9a96e] text-[11px]">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Size selector */}
        <section className="mt-7">
          <div className="flex items-end justify-between">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Choose your size</p>
            <span className="text-white/40 text-[11px]">Refillable</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {perfume.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`relative rounded-2xl border p-4 text-left transition-colors ${
                  size === s ? "border-[#c9a96e] bg-[#c9a96e]/10" : "border-white/10 bg-white/[0.02]"
                }`}
              >
                <p style={serif} className="text-[#f5efe6] text-[22px]">{s}ml</p>
                <p className="text-white/55 text-[12px] mt-1">${priceFor(s)}</p>
                {size === s && (
                  <span className="absolute top-2 right-2 size-5 rounded-full bg-[#c9a96e] text-[#0b0a08] flex items-center justify-center">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Storytelling */}
        <section className="mt-9 rounded-3xl overflow-hidden relative border border-white/10">
          <div className="aspect-[16/9] relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1658751890679-ada5e8e53471?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
              alt="atelier"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          </div>
          <div className="p-5 -mt-16 relative">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">From the atelier</p>
            <h3 style={serif} className="text-[#f5efe6] text-[24px] leading-tight mt-2">
              Built around a memory
            </h3>
            <p className="text-white/60 text-[13px] mt-2 leading-relaxed">
              Composed in Grasse by perfumer Léa Marchand. Each batch is hand-finished in Phnom Penh,
              numbered, and signed by our atelier team.
            </p>
          </div>
        </section>

        {/* Similar */}
        <section className="mt-9">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e] inline-flex items-center gap-1">
            <Sparkles className="size-3" /> If you love this, try
          </p>
          <h2 style={serif} className="text-[26px] text-[#f5efe6] mt-1">Similar scents</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {similar.map((p) => (
              <PerfumeCard
                key={p.id}
                perfume={p}
                onOpen={(id) => { onClose(); setTimeout(() => onOpen(id), 50); }}
                onAdd={(id) => onAdd(id, 30)}
                onWish={onWish}
                wished={wishlist.includes(p.id)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky purchase */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-4">
        <div className="mx-auto max-w-md rounded-3xl bg-black/75 backdrop-blur-2xl border border-white/10 p-3 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)]">
          <div className="flex items-center gap-2">
            <div className="flex-1 px-3">
              <p className="text-white/45 text-[10px] tracking-widest uppercase">{size}ml</p>
              <p style={serif} className="text-[#f5efe6] text-[22px] leading-none mt-0.5">${priceFor(size)}</p>
            </div>
            <button
              onClick={() => onAdd(perfume.id, size)}
              className="px-5 py-3 rounded-full bg-[#f5efe6] text-[#0b0a08] text-[12px] tracking-widest uppercase"
            >
              Add to bag
            </button>
            <a
              href={`https://t.me/ravit_borng?text=${encodeURIComponent(`Hi! I'd like to order ${perfume.name} (${size}ml) — $${priceFor(size)}\n${perfume.image}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="size-12 rounded-full bg-[#c9a96e] text-[#0b0a08] flex items-center justify-center"
            >
              <Send className="size-4" />
            </a>
          </div>
          <p className="text-center text-white/35 text-[10px] mt-2 tracking-widest uppercase">
            Order via Telegram · Pay with ABA
          </p>
        </div>
      </div>
    </motion.div>
  );
}
