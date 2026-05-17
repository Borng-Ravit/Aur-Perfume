import { Heart, Plus } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import type { Perfume } from "../data";

type Props = {
  perfume: Perfume;
  onOpen: (id: string) => void;
  onAdd: (id: string) => void;
  onWish: (id: string) => void;
  wished: boolean;
  size?: "sm" | "md";
};

export function PerfumeCard({ perfume, onOpen, onAdd, onWish, wished, size = "md" }: Props) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      whileHover={{ y: -2 }}
      className="group relative rounded-3xl overflow-hidden bg-gradient-to-b from-white/[0.04] to-white/[0.01] border border-white/5 backdrop-blur-xl"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpen(perfume.id)}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onOpen(perfume.id)}
        className="block w-full text-left cursor-pointer"
      >
        <div className={`relative ${size === "sm" ? "aspect-[3/4]" : "aspect-[4/5]"} overflow-hidden bg-[#0f0e0c]`}>
          <ImageWithFallback
            src={perfume.image}
            alt={perfume.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          {perfume.badge && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-[#c9a96e]/30 text-[10px] tracking-[0.18em] uppercase text-[#c9a96e]">
              {perfume.badge}
            </span>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onWish(perfume.id);
            }}
            className="absolute top-3 right-3 size-9 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center"
            aria-label="wishlist"
          >
            <Heart
              className={`size-4 transition-colors ${
                wished ? "fill-[#c9a96e] text-[#c9a96e]" : "text-white/80"
              }`}
            />
          </button>
        </div>

        <div className="p-4 pr-14">
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#c9a96e]/80">
            {perfume.brand}
          </p>
          <h3 className="mt-1 font-serif text-[17px] leading-tight text-[#f5efe6]" style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 500 }}>
            {perfume.name}
          </h3>
          <p className="mt-1 text-[12px] text-white/50 line-clamp-1">
            {perfume.notes.top.slice(0, 2).join(" · ")}
          </p>
          <p className="mt-2 text-[13px] text-[#f5efe6]/90">${perfume.price}</p>
        </div>
      </div>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onAdd(perfume.id);
        }}
        className="absolute bottom-4 right-4 size-10 rounded-full bg-[#c9a96e] text-[#0b0a08] flex items-center justify-center shadow-lg shadow-[#c9a96e]/20 transition-transform active:scale-90"
        aria-label="add to cart"
      >
        <Plus className="size-4" strokeWidth={2.5} />
      </button>
    </motion.div>
  );
}
