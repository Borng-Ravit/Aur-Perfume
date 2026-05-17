import { ChevronRight, Gift, Heart, Package, Settings, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { perfumes } from "../data";
import { ProfileScreen, type ProfileScreenKey } from "./ProfileScreens";

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

export function Profile({
  wishlist,
  onOpen,
  onNavigate,
}: {
  wishlist: string[];
  onOpen: (id: string) => void;
  onNavigate?: (tab: "home" | "shop" | "ai" | "wishlist" | "profile") => void;
}) {
  const saved = perfumes.filter((p) => wishlist.includes(p.id));
  const recent = perfumes.slice(0, 4);
  const [screen, setScreen] = useState<ProfileScreenKey | null>(null);

  return (
    <div className="relative pb-32">
      <AnimatePresence>
        {screen && <ProfileScreen which={screen} onBack={() => setScreen(null)} />}
      </AnimatePresence>
      <div className="px-5 pt-6">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Member · Gold</p>
        <h1 style={serif} className="text-[#f5efe6] text-[34px] mt-1">Sothy Chan</h1>
      </div>

      {/* Profile card */}
      <div className="mx-5 mt-5 rounded-3xl border border-white/10 bg-gradient-to-br from-[#c9a96e]/15 via-[#1a1812] to-[#0b0a08] p-5 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 size-44 rounded-full bg-[#c9a96e]/20 blur-3xl" />
        <div className="flex items-center gap-4">
          <div className="size-14 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#7c6440] flex items-center justify-center">
            <span style={serif} className="text-[#0b0a08] text-[22px]">SC</span>
          </div>
          <div>
            <p style={serif} className="text-[#f5efe6] text-[20px]">Sothy Chan</p>
            <p className="text-white/55 text-[12px]">@sothy · Phnom Penh</p>
          </div>
        </div>
        <div className="mt-5 flex items-end justify-between">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Reward points</p>
            <p style={serif} className="text-[#f5efe6] text-[32px] leading-none mt-1">2,480</p>
            <p className="text-white/45 text-[11px] mt-1">520 more for a free 10ml</p>
          </div>
          <button className="px-4 py-2 rounded-full bg-[#f5efe6] text-[#0b0a08] text-[11px] tracking-widest uppercase">
            Redeem
          </button>
        </div>
        <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full bg-[#c9a96e]" style={{ width: "78%" }} />
        </div>
      </div>

      {/* Order tracking */}
      <section className="px-5 mt-7">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Live order</p>
        <div className="mt-2 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p style={serif} className="text-[#f5efe6] text-[20px]">Out for delivery</p>
              <p className="text-white/45 text-[11px]">Order #AUR-2419 · 2 items</p>
            </div>
            <Package className="size-5 text-[#c9a96e]" />
          </div>
          <div className="mt-5 relative">
            <div className="absolute top-1.5 left-0 right-0 h-0.5 bg-white/10" />
            <div className="absolute top-1.5 left-0 h-0.5 bg-[#c9a96e]" style={{ width: "70%" }} />
            <div className="relative flex justify-between">
              {["Ordered", "Packed", "On the way", "Delivered"].map((s, i) => (
                <div key={s} className="flex flex-col items-center gap-2">
                  <span className={`size-3 rounded-full ${i <= 2 ? "bg-[#c9a96e]" : "bg-white/15"}`} />
                  <span className={`text-[10px] ${i <= 2 ? "text-[#f5efe6]" : "text-white/40"}`}>{s}</span>
                </div>
              ))}
            </div>
          </div>
          <a
            href={`https://t.me/ravit_borng?text=${encodeURIComponent("Hi! Can I get an update on order #AUR-2419? (Out for delivery, 2 items)")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 w-full py-2 rounded-full border border-white/10 text-[#f5efe6] text-[11px] tracking-widest uppercase flex items-center justify-center"
          >
            Track on Telegram
          </a>
        </div>
      </section>

      {/* Menu */}
      <section className="px-5 mt-7 space-y-2">
        {[
          {
            label: "Wishlist",
            icon: Heart,
            badge: saved.length || undefined,
            onClick: () => onNavigate?.("wishlist"),
          },
          {
            label: "Order history",
            icon: Package,
            onClick: () => setScreen("orders"),
          },
          {
            label: "Refer & earn",
            icon: Gift,
            badge: "+200",
            onClick: () => setScreen("refer"),
          },
          {
            label: "Scent profile",
            icon: Sparkles,
            onClick: () => setScreen("scent"),
          },
          {
            label: "Settings",
            icon: Settings,
            onClick: () => setScreen("settings"),
          },
        ].map((m) => {
          const I = m.icon;
          return (
            <button
              key={m.label}
              onClick={m.onClick}
              className="w-full flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-[#c9a96e]/30 active:scale-[0.99]"
            >
              <div className="size-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <I className="size-4 text-[#c9a96e]" />
              </div>
              <span className="flex-1 text-left text-[#f5efe6] text-[14px]">{m.label}</span>
              {m.badge && (
                <span className="px-2 py-0.5 rounded-full bg-[#c9a96e]/15 border border-[#c9a96e]/30 text-[#c9a96e] text-[10px]">
                  {m.badge}
                </span>
              )}
              <ChevronRight className="size-4 text-white/40" />
            </button>
          );
        })}
      </section>

      {/* Recently viewed */}
      <section className="mt-8">
        <div className="px-5">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Recently viewed</p>
          <h2 style={serif} className="text-[24px] text-[#f5efe6] mt-1">Pick up where you left off</h2>
        </div>
        <div className="mt-3 flex gap-3 overflow-x-auto px-5 pb-2 no-scrollbar">
          {recent.map((p) => (
            <button
              key={p.id}
              onClick={() => onOpen(p.id)}
              className="shrink-0 w-[140px] text-left"
            >
              <div className="w-[140px] aspect-[3/4] rounded-2xl overflow-hidden border border-white/10">
                <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <p style={serif} className="text-[#f5efe6] text-[15px] mt-2 leading-tight">{p.name}</p>
              <p className="text-white/45 text-[11px]">${p.price}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
