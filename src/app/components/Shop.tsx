import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { PerfumeCard } from "./PerfumeCard";
import { perfumes, moods } from "../data";
import { motion, AnimatePresence } from "motion/react";

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

type Props = {
  initialMood?: string | null;
  onOpen: (id: string) => void;
  onAdd: (id: string) => void;
  onWish: (id: string) => void;
  wishlist: string[];
};

export function Shop({ initialMood, onOpen, onAdd, onWish, wishlist }: Props) {
  const [q, setQ] = useState("");
  const [mood, setMood] = useState<string | null>(initialMood ?? null);
  const [open, setOpen] = useState(false);
  const [gender, setGender] = useState<string | null>(null);
  const [longevity, setLongevity] = useState<number | null>(null);
  const [size, setSize] = useState<number | null>(null);

  const list = useMemo(() => {
    return perfumes.filter((p) => {
      if (q && !`${p.name} ${p.brand}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (mood && !p.moods.includes(mood)) return false;
      if (gender && p.gender !== gender) return false;
      if (longevity && p.longevity < longevity) return false;
      if (size && !p.sizes.includes(size)) return false;
      return true;
    });
  }, [q, mood, gender, longevity, size]);

  const activeCount = [mood, gender, longevity, size].filter(Boolean).length;

  return (
    <div className="pb-32">
      <div className="px-5 pt-6">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">The Atelier</p>
        <h1 style={serif} className="text-[34px] text-[#f5efe6] mt-1">Shop all scents</h1>
      </div>

      {/* Floating search */}
      <div className="sticky top-2 z-20 px-5 mt-5">
        <div className="rounded-full border border-white/10 bg-black/60 backdrop-blur-2xl flex items-center gap-2 px-4 py-3 shadow-2xl">
          <Search className="size-4 text-white/50" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, brand, or note…"
            className="flex-1 bg-transparent outline-none text-[13px] text-[#f5efe6] placeholder:text-white/35"
          />
          <button
            onClick={() => setOpen(true)}
            className="relative size-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
          >
            <SlidersHorizontal className="size-3.5 text-[#f5efe6]" />
            {activeCount > 0 && (
              <span className="absolute -top-1 -right-1 size-4 rounded-full bg-[#c9a96e] text-[#0b0a08] text-[9px] flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mood chips */}
      <div className="mt-4 px-5 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        <button
          onClick={() => setMood(null)}
          className={`shrink-0 px-3.5 py-1.5 rounded-full text-[11px] border ${
            !mood ? "bg-[#f5efe6] text-[#0b0a08] border-[#f5efe6]" : "border-white/15 text-white/65"
          }`}
        >
          All
        </button>
        {moods.map((m) => (
          <button
            key={m.label}
            onClick={() => setMood(m.label === mood ? null : m.label)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-[11px] border whitespace-nowrap ${
              mood === m.label
                ? "bg-[#f5efe6] text-[#0b0a08] border-[#f5efe6]"
                : "border-white/15 text-white/65"
            }`}
          >
            {m.emoji} {m.label}
          </button>
        ))}
      </div>

      <div className="px-5 mt-3 flex items-center justify-between">
        <p className="text-[11px] text-white/45">{list.length} scents</p>
        <p className="text-[11px] text-white/45">Sorted by curation</p>
      </div>

      <div className="px-5 mt-4 grid grid-cols-2 gap-3">
        {list.map((p) => (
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
      {list.length === 0 && (
        <div className="px-5 mt-16 text-center">
          <p style={serif} className="text-[#f5efe6] text-[22px]">Nothing matches yet</p>
          <p className="text-white/45 text-[12px] mt-1">Try removing a filter.</p>
        </div>
      )}

      {/* Filter sheet */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-[#14130f] border-t border-white/10 rounded-t-[28px] p-6 pb-10 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-center mb-4">
                <span className="w-10 h-1 rounded-full bg-white/15" />
              </div>
              <div className="flex items-center justify-between">
                <h3 style={serif} className="text-[#f5efe6] text-[24px]">Refine</h3>
                <button onClick={() => setOpen(false)} className="size-8 rounded-full bg-white/5 flex items-center justify-center">
                  <X className="size-4 text-white/60" />
                </button>
              </div>

              <FilterGroup label="Gender">
                <Chip active={gender === null} onClick={() => setGender(null)}>All</Chip>
                {["Feminine", "Masculine", "Unisex"].map((g) => (
                  <Chip key={g} active={gender === g} onClick={() => setGender(gender === g ? null : g)}>
                    {g}
                  </Chip>
                ))}
              </FilterGroup>

              <FilterGroup label="Longevity">
                <Chip active={longevity === null} onClick={() => setLongevity(null)}>All</Chip>
                {[3, 4, 5].map((l) => (
                  <Chip key={l} active={longevity === l} onClick={() => setLongevity(longevity === l ? null : l)}>
                    {l}+ hours of stay
                  </Chip>
                ))}
              </FilterGroup>

              <FilterGroup label="Size">
                <Chip active={size === null} onClick={() => setSize(null)}>All</Chip>
                {[5, 10, 30].map((s) => (
                  <Chip key={s} active={size === s} onClick={() => setSize(size === s ? null : s)}>
                    {s}ml
                  </Chip>
                ))}
              </FilterGroup>

              <FilterGroup label="Brand">
                <Chip active={q === ""} onClick={() => setQ("")}>All</Chip>
                {["Maison Auré", "Côte d'Ivoire", "Studio Lune", "Atelier Sud"].map((b) => (
                  <Chip key={b} active={q === b} onClick={() => setQ(q === b ? "" : b)}>{b}</Chip>
                ))}
              </FilterGroup>

              <div className="mt-8 flex gap-3">
                <button
                  onClick={() => { setMood(null); setGender(null); setLongevity(null); setSize(null); }}
                  className="flex-1 py-3 rounded-full border border-white/15 text-[#f5efe6] text-[12px] tracking-widest uppercase"
                >
                  Clear
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="flex-1 py-3 rounded-full bg-[#c9a96e] text-[#0b0a08] text-[12px] tracking-widest uppercase"
                >
                  Show {list.length}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterGroup({ label, children }: any) {
  return (
    <div className="mt-6">
      <p className="text-[10px] tracking-[0.25em] uppercase text-[#c9a96e]">{label}</p>
      <div className="mt-3 flex gap-2 flex-wrap">{children}</div>
    </div>
  );
}

function Chip({ active, onClick, children }: any) {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-2 rounded-full text-[12px] border ${
        active ? "bg-[#f5efe6] text-[#0b0a08] border-[#f5efe6]" : "border-white/15 text-white/70"
      }`}
    >
      {children}
    </button>
  );
}
