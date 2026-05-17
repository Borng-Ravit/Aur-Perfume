import { motion } from "motion/react";
import { ArrowRight, Bell, Flame, Sparkles, Star, Timer } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PerfumeCard } from "./PerfumeCard";
import { perfumes, moods, heroImage, discoveryImage } from "../data";
import { useEffect, useState } from "react";

type Props = {
  onOpen: (id: string) => void;
  onAdd: (id: string) => void;
  onWish: (id: string) => void;
  wishlist: string[];
  onShop: () => void;
  onMood: (m: string) => void;
  hasUnread?: boolean;
  onOpenNotifications?: () => void;
};

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

function Countdown() {
  const [t, setT] = useState({ h: 4, m: 21, s: 12 });
  useEffect(() => {
    const i = setInterval(() => {
      setT((p) => {
        let s = p.s - 1, m = p.m, h = p.h;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 4; m = 0; s = 0; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(i);
  }, []);
  const pad = (n: number) => n.toString().padStart(2, "0");
  return (
    <div className="flex items-center gap-1.5">
      {[pad(t.h), pad(t.m), pad(t.s)].map((v, i) => (
        <span key={i} className="px-2 py-1 rounded-md bg-black/40 border border-[#c9a96e]/30 text-[#f5efe6] text-[12px] tracking-widest">
          {v}
        </span>
      ))}
    </div>
  );
}

export function Home({ onOpen, onAdd, onWish, wishlist, onShop, onMood, hasUnread, onOpenNotifications }: Props) {
  const featured = perfumes.slice(0, 4);
  const trending = perfumes.filter((p) => p.badge === "Trending" || p.badge === "Bestseller").concat(perfumes.slice(1, 4));
  const recommended = perfumes.slice(2, 6);
  const flash = perfumes[2];

  return (
    <div className="pb-32">
      {/* Top bar */}
      <div className="px-5 pt-5 flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Auré · Phnom Penh</p>
          <h2 style={serif} className="text-[22px] text-[#f5efe6] mt-1">Good evening, Sothy</h2>
        </div>
        <button
          onClick={onOpenNotifications}
          className="relative size-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-md"
        >
          <Bell className="size-4 text-[#f5efe6]" />
          {hasUnread && (
            <span className="absolute top-2 right-2 size-2 rounded-full bg-[#c9a96e] ring-2 ring-[#0b0a08]" />
          )}
        </button>
      </div>

      {/* Hero */}
      <div className="mx-5 mt-5 rounded-[28px] overflow-hidden relative aspect-[4/5] border border-white/10">
        <ImageWithFallback src={heroImage} alt="hero" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute inset-0 p-6 flex flex-col justify-end">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">The Spring Edit</p>
          <h1 style={serif} className="mt-2 text-[#f5efe6] text-[40px] leading-[0.95]">
            Scents that<br />
            <em className="text-[#c9a96e]">remember you</em>
          </h1>
          <p className="mt-3 text-white/70 text-[13px] max-w-[80%]">
            A curated atelier of niche perfumery, delivered to your door across Cambodia.
          </p>
          <button
            onClick={onShop}
            className="mt-5 self-start group inline-flex items-center gap-3 pl-5 pr-2 py-2 rounded-full bg-[#f5efe6] text-[#0b0a08]"
          >
            <span className="text-[13px] tracking-wide">Explore the edit</span>
            <span className="size-8 rounded-full bg-[#0b0a08] text-[#f5efe6] flex items-center justify-center">
              <ArrowRight className="size-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Moods */}
      <section className="mt-10">
        <div className="px-5 flex items-end justify-between">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Shop by mood</p>
            <h2 style={serif} className="text-[26px] text-[#f5efe6] mt-1">How do you feel tonight?</h2>
          </div>
        </div>
        <div className="mt-4 flex gap-3 overflow-x-auto px-5 pb-2 no-scrollbar">
          {moods.map((m) => (
            <button
              key={m.label}
              onClick={() => onMood(m.label)}
              className={`shrink-0 w-[150px] h-[160px] rounded-3xl border border-white/10 bg-gradient-to-br ${m.tone} p-4 flex flex-col justify-between text-left hover:border-[#c9a96e]/40 transition-colors`}
            >
              <span className="text-2xl text-[#c9a96e]">{m.emoji}</span>
              <div>
                <p style={serif} className="text-[#f5efe6] text-[20px] leading-tight">{m.label}</p>
                <p className="text-white/40 text-[11px] mt-1">12 scents</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured collection */}
      <section className="mt-10">
        <div className="px-5 flex items-end justify-between">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Featured</p>
            <h2 style={serif} className="text-[26px] text-[#f5efe6] mt-1">The Auré Collection</h2>
          </div>
          <button onClick={onShop} className="text-[12px] text-white/60 inline-flex items-center gap-1">
            See all <ArrowRight className="size-3" />
          </button>
        </div>
        <div className="px-5 mt-4 grid grid-cols-2 gap-3">
          {featured.map((p) => (
            <PerfumeCard
              key={p.id}
              perfume={p}
              onOpen={onOpen}
              onAdd={onAdd}
              onWish={onWish}
              wished={wishlist.includes(p.id)}
            />
          ))}
        </div>
      </section>

      {/* Flash sale */}
      <section className="mt-10 px-5">
        <div className="rounded-3xl overflow-hidden border border-[#c9a96e]/20 bg-gradient-to-br from-[#c9a96e]/10 via-transparent to-transparent backdrop-blur-xl">
          <div className="flex">
            <div className="w-1/2 aspect-square relative">
              <ImageWithFallback src={flash.image} alt={flash.name} className="w-full h-full object-cover" />
            </div>
            <div className="w-1/2 p-4 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.2em] uppercase text-[#c9a96e]">
                  <Flame className="size-3" /> Limited
                </span>
                <h3 style={serif} className="text-[#f5efe6] text-[22px] leading-tight mt-2">
                  {flash.name}
                </h3>
                <p className="text-white/50 text-[11px] mt-1">Only 8 bottles left</p>
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[#f5efe6] text-[18px]">${flash.price - 30}</span>
                  <span className="text-white/35 text-[12px] line-through">${flash.price}</span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-white/50 text-[10px]">
                    <Timer className="size-3" /> Ends in
                  </div>
                  <Countdown />
                </div>
                <button
                  onClick={() => onAdd(flash.id)}
                  className="mt-3 w-full py-2.5 rounded-full bg-[#c9a96e] text-[#0b0a08] text-[12px] tracking-widest uppercase"
                >
                  Claim now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending carousel */}
      <section className="mt-10">
        <div className="px-5 flex items-end justify-between">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Trending in Phnom Penh</p>
            <h2 style={serif} className="text-[26px] text-[#f5efe6] mt-1">What everyone's wearing</h2>
          </div>
        </div>
        <div className="mt-4 flex gap-3 overflow-x-auto px-5 pb-2 no-scrollbar">
          {trending.map((p, i) => (
            <button
              key={p.id + i}
              onClick={() => onOpen(p.id)}
              className="shrink-0 w-[180px] text-left"
            >
              <div className="relative w-[180px] aspect-[3/4] rounded-2xl overflow-hidden border border-white/10">
                <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute top-2 left-2 size-7 rounded-full bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center text-[#c9a96e] text-[11px]">
                  {i + 1}
                </span>
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#c9a96e]/80">{p.brand}</p>
                  <p style={serif} className="text-[#f5efe6] text-[18px] leading-tight">{p.name}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* AI banner */}
      <section className="mt-10 px-5">
        <div className="relative rounded-3xl overflow-hidden border border-white/10 p-6 bg-gradient-to-br from-[#1a1812] to-[#0b0a08]">
          <div className="absolute -top-10 -right-10 size-44 rounded-full bg-[#c9a96e]/15 blur-3xl" />
          <Sparkles className="size-5 text-[#c9a96e]" />
          <h3 style={serif} className="text-[#f5efe6] text-[24px] leading-tight mt-3">
            Not sure what suits you?
          </h3>
          <p className="text-white/55 text-[12px] mt-1 max-w-[80%]">
            Answer three questions. Our AI nose will match you to your signature in seconds.
          </p>
          <button className="mt-4 px-5 py-2 rounded-full bg-[#f5efe6] text-[#0b0a08] text-[12px]">
            Start scent quiz
          </button>
        </div>
      </section>

      {/* Recommended */}
      <section className="mt-10">
        <div className="px-5">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Recommended for you</p>
          <h2 style={serif} className="text-[26px] text-[#f5efe6] mt-1">Based on your scent profile</h2>
        </div>
        <div className="px-5 mt-4 grid grid-cols-2 gap-3">
          {recommended.map((p) => (
            <PerfumeCard
              key={p.id}
              perfume={p}
              onOpen={onOpen}
              onAdd={onAdd}
              onWish={onWish}
              wished={wishlist.includes(p.id)}
            />
          ))}
        </div>
      </section>

      {/* Discovery set */}
      <section className="mt-10 px-5">
        <div className="rounded-3xl overflow-hidden border border-white/10 relative">
          <div className="relative aspect-[5/3]">
            <ImageWithFallback src={discoveryImage} alt="discovery" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          </div>
          <div className="p-5 -mt-20 relative">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Discovery Set</p>
            <h3 style={serif} className="text-[#f5efe6] text-[28px] leading-tight mt-2">
              Five scents. <em className="text-[#c9a96e]">One you.</em>
            </h3>
            <p className="text-white/55 text-[12px] mt-2 max-w-[85%]">
              A curated set of 2ml vials. Get $20 credit when you commit to your favourite.
            </p>
            <button className="mt-4 px-5 py-2.5 rounded-full bg-[#f5efe6] text-[#0b0a08] text-[12px]">
              Order set · $24
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mt-10 px-5">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">From our atelier guests</p>
        <h2 style={serif} className="text-[26px] text-[#f5efe6] mt-1">A loved house</h2>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 -mx-5 px-5 no-scrollbar">
          {[
            { n: "Sokha L.", t: "Ombre Rouge is unreal. People stop me on the street.", r: 5 },
            { n: "Davy K.", t: "The packaging alone feels like a gift. Bleu Azur is my office signature now.", r: 5 },
            { n: "Mealea S.", t: "Telegram checkout was instant. Delivered the next morning in BKK1.", r: 5 },
          ].map((r) => (
            <div
              key={r.n}
              className="shrink-0 w-[260px] rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur p-4"
            >
              <div className="flex items-center gap-1">
                {Array.from({ length: r.r }).map((_, i) => (
                  <Star key={i} className="size-3 fill-[#c9a96e] text-[#c9a96e]" />
                ))}
              </div>
              <p style={serif} className="text-[#f5efe6] text-[18px] leading-snug mt-3">
                "{r.t}"
              </p>
              <p className="text-white/40 text-[11px] mt-3 tracking-widest uppercase">— {r.n}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-12 px-5 text-center">
        <p style={serif} className="text-[28px] text-[#c9a96e]">Auré</p>
        <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase mt-1">Maison de Parfum · Est. 2025</p>
      </footer>
    </div>
  );
}
