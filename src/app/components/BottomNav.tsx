import { Home, Search, Sparkles, Heart, User } from "lucide-react";
import { motion } from "motion/react";

export type Tab = "home" | "shop" | "ai" | "wishlist" | "profile";

const items: { id: Tab; icon: any; label: string }[] = [
  { id: "home", icon: Home, label: "Home" },
  { id: "shop", icon: Search, label: "Shop" },
  { id: "ai", icon: Sparkles, label: "Discover" },
  { id: "wishlist", icon: Heart, label: "Saved" },
  { id: "profile", icon: User, label: "Me" },
];

export function BottomNav({
  active,
  onChange,
}: {
  active: Tab;
  onChange: (t: Tab) => void;
}) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
      <div className="mx-auto max-w-md px-4 pb-4">
        <div className="pointer-events-auto rounded-full bg-black/60 backdrop-blur-2xl border border-white/10 px-2 py-2 shadow-[0_20px_60px_-10px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between relative">
            {items.map((it) => {
              const Icon = it.icon;
              const isActive = active === it.id;
              return (
                <button
                  key={it.id}
                  onClick={() => onChange(it.id)}
                  className="relative flex-1 py-2 flex flex-col items-center gap-0.5"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.07] border border-white/10"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <Icon
                    className={`relative size-[18px] ${
                      isActive ? "text-[#c9a96e]" : "text-white/55"
                    }`}
                  />
                  <span
                    className={`relative text-[10px] tracking-wide ${
                      isActive ? "text-[#f5efe6]" : "text-white/40"
                    }`}
                  >
                    {it.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
