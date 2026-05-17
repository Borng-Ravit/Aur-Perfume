import { X, Minus, Plus, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { perfumes } from "../data";

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

export type CartItem = { id: string; size: number; qty: number };

type Props = {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onQty: (id: string, size: number, delta: number) => void;
  onCheckout: () => void;
};

export function Cart({ open, items, onClose, onQty, onCheckout }: Props) {
  const enriched = items
    .map((it) => {
      const p = perfumes.find((x) => x.id === it.id);
      if (!p) return null;
      const price = Math.round(p.price * (it.size / 30) * 1.1);
      return { ...it, perfume: p, price };
    })
    .filter(Boolean) as any[];
  const subtotal = enriched.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-[#14130f] border-t border-white/10 rounded-t-[32px] max-h-[88vh] flex flex-col"
          >
            <div className="flex justify-center pt-3">
              <span className="w-10 h-1 rounded-full bg-white/15" />
            </div>
            <div className="px-6 pt-4 flex items-center justify-between">
              <div>
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Your bag</p>
                <h2 style={serif} className="text-[#f5efe6] text-[28px] mt-1">
                  {items.length} {items.length === 1 ? "scent" : "scents"}
                </h2>
              </div>
              <button onClick={onClose} className="size-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <X className="size-4 text-white/70" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 mt-4 space-y-3">
              {enriched.length === 0 && (
                <div className="text-center py-16">
                  <p style={serif} className="text-[#f5efe6] text-[22px]">Your bag is empty</p>
                  <p className="text-white/45 text-[12px] mt-1">Discover something you'll love wearing.</p>
                </div>
              )}
              {enriched.map((it) => (
                <div key={it.id + it.size} className="flex gap-3 p-3 rounded-2xl border border-white/10 bg-white/[0.03]">
                  <div className="size-20 rounded-xl overflow-hidden bg-[#0f0e0c] shrink-0">
                    <ImageWithFallback src={it.perfume.image} alt={it.perfume.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#c9a96e]">{it.perfume.brand}</p>
                    <p style={serif} className="text-[#f5efe6] text-[18px] leading-tight">{it.perfume.name}</p>
                    <p className="text-white/45 text-[11px]">{it.size}ml</p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-white/10 px-1.5 py-1">
                        <button onClick={() => onQty(it.id, it.size, -1)} className="size-6 rounded-full bg-white/5 flex items-center justify-center">
                          <Minus className="size-3 text-white/70" />
                        </button>
                        <span className="text-[12px] text-[#f5efe6] w-5 text-center">{it.qty}</span>
                        <button onClick={() => onQty(it.id, it.size, 1)} className="size-6 rounded-full bg-white/5 flex items-center justify-center">
                          <Plus className="size-3 text-white/70" />
                        </button>
                      </div>
                      <p className="text-[#f5efe6] text-[14px]">${it.price * it.qty}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {enriched.length > 0 && (
              <div className="px-6 pt-4 pb-28 border-t border-white/10 bg-[#0f0e0c]">
                <div className="flex justify-between text-white/55 text-[12px]">
                  <span>Subtotal</span><span>${subtotal}</span>
                </div>
                <div className="flex justify-between text-white/55 text-[12px] mt-1">
                  <span>Delivery in Phnom Penh</span><span>Free</span>
                </div>
                <div className="flex justify-between text-[#f5efe6] mt-3">
                  <span style={serif} className="text-[18px]">Total</span>
                  <span style={serif} className="text-[22px]">${subtotal}</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button className="rounded-full bg-white/[0.04] border border-white/10 py-3 text-[#f5efe6] text-[11px] tracking-widest uppercase flex items-center justify-center gap-2">
                    Pay with ABA
                  </button>
                  <a
                    href={`https://t.me/ravit_borng?text=${encodeURIComponent(
                      `Hi! I'd like to order:\n${enriched
                        .map((it) => `• ${it.perfume.name} (${it.size}ml) × ${it.qty} — $${it.price * it.qty}\n${it.perfume.image}`)
                        .join("\n\n")}\n\nTotal: $${subtotal}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onCheckout}
                    className="rounded-full bg-[#c9a96e] text-[#0b0a08] py-3 text-[11px] tracking-widest uppercase flex items-center justify-center gap-2"
                  >
                    <Send className="size-3" /> Order on Telegram
                  </a>
                </div>
                <p className="text-center text-white/35 text-[10px] mt-3">
                  Instant confirmation · COD available
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
