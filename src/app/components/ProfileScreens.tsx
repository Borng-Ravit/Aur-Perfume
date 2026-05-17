import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Globe,
  Lock,
  LogOut,
  MapPin,
  Package,
  Phone,
  Share2,
  Sparkles,
  Star,
  Truck,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { perfumes } from "../data";

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

export type ProfileScreenKey = "orders" | "refer" | "scent" | "settings";

function ScreenShell({
  title,
  eyebrow,
  children,
  onBack,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
  onBack: () => void;
}) {
  return (
    <motion.div
      initial={{ x: 24, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 24, opacity: 0 }}
      transition={{ type: "spring", damping: 28, stiffness: 320 }}
      className="absolute inset-0 z-20 bg-[#0b0a08] overflow-y-auto pb-40"
    >
      <div className="px-5 pt-6 flex items-center gap-3">
        <button
          onClick={onBack}
          className="size-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur"
        >
          <ArrowLeft className="size-4 text-[#f5efe6]" />
        </button>
        <div>
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">{eyebrow}</p>
          <h1 style={serif} className="text-[28px] text-[#f5efe6] leading-tight">{title}</h1>
        </div>
      </div>
      <div className="mt-6">{children}</div>
    </motion.div>
  );
}

/* ───────────── Orders ───────────── */
type OrderRecord = {
  id: string;
  date: string;
  status: string;
  total: number;
  items: typeof perfumes;
  state: "active" | "done";
};

function TrackingModal({ order, onClose }: { order: OrderRecord; onClose: () => void }) {
  const steps = [
    { label: "Order confirmed", time: "May 16 · 10:42", desc: "We received your order and confirmed payment.", icon: Check, done: true, current: false },
    { label: "Packed at atelier", time: "May 16 · 14:08", desc: "Hand-finished, sealed, and labelled by our team in BKK1.", icon: Package, done: true, current: false },
    { label: "Out for delivery", time: "May 17 · 09:21", desc: "Your courier is heading to Street 240, Daun Penh.", icon: Truck, done: true, current: true },
    { label: "Delivered", time: "Estimated 11:30", desc: "Hand-delivered to your door.", icon: MapPin, done: false, current: false },
  ];
  return (
    <AnimatePresence>
      <motion.div
        key="tracking-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[70] bg-black/65 backdrop-blur-sm"
      />
      <motion.div
        key="tracking-sheet"
        initial={{ y: 40, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.96 }}
        transition={{ type: "spring", damping: 28, stiffness: 320 }}
        className="fixed inset-x-0 bottom-0 z-[71] flex justify-center px-4 pb-4"
      >
        <div className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-[32px] bg-[#14130f] border border-white/10 shadow-[0_30px_80px_-10px_rgba(0,0,0,0.7)]">
          <div className="flex justify-center pt-3">
            <span className="w-10 h-1 rounded-full bg-white/15" />
          </div>
          <div className="px-6 pt-3 flex items-start justify-between">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Live tracking</p>
              <h2 style={serif} className="text-[#f5efe6] text-[26px] mt-1 leading-tight">{order.status}</h2>
              <p className="text-white/45 text-[11px] mt-1">Order {order.id} · {order.date}</p>
            </div>
            <button onClick={onClose} className="size-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <X className="size-4 text-white/70" />
            </button>
          </div>

          {/* ETA card */}
          <div className="mx-5 mt-5 rounded-3xl border border-[#c9a96e]/25 bg-gradient-to-br from-[#c9a96e]/15 via-[#1a1812] to-[#0b0a08] p-5 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 size-40 rounded-full bg-[#c9a96e]/20 blur-3xl" />
            <div className="flex items-center gap-2 text-[#c9a96e]">
              <Clock className="size-4" />
              <span className="text-[10px] tracking-[0.25em] uppercase">Arriving today</span>
            </div>
            <p style={serif} className="text-[#f5efe6] text-[34px] mt-2 leading-none">11:00 – 11:30</p>
            <p className="text-white/55 text-[12px] mt-2">Courier · Vannak P. · 6 stops ahead</p>
            <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: "70%" }} transition={{ duration: 0.7 }} className="h-full bg-[#c9a96e]" />
            </div>
          </div>

          {/* Items */}
          <div className="mx-5 mt-5 rounded-3xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#c9a96e]">In this delivery</p>
            <div className="mt-3 space-y-2">
              {order.items.map((p) => (
                <div key={p.id} className="flex items-center gap-3">
                  <div className="size-12 rounded-xl overflow-hidden">
                    <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p style={serif} className="text-[#f5efe6] text-[15px] leading-tight">{p.name}</p>
                    <p className="text-white/45 text-[11px]">{p.brand}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="px-6 pt-6 pb-2">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Journey</p>
          </div>
          <div className="relative px-6 pt-3 pb-6">
            <div className="absolute left-[34px] top-3 bottom-6 w-px bg-white/10" />
            <div className="space-y-5">
              {steps.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative flex gap-3"
                  >
                    <div
                      className={`relative z-10 size-9 rounded-full flex items-center justify-center shrink-0 ${
                        s.current
                          ? "bg-[#c9a96e] text-[#0b0a08] ring-4 ring-[#c9a96e]/20"
                          : s.done
                          ? "bg-[#c9a96e]/20 text-[#c9a96e] border border-[#c9a96e]/40"
                          : "bg-white/5 text-white/40 border border-white/10"
                      }`}
                    >
                      <Icon className="size-4" />
                      {s.current && (
                        <motion.span
                          animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                          transition={{ duration: 1.8, repeat: Infinity }}
                          className="absolute inset-0 rounded-full bg-[#c9a96e]/40"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 pb-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className={`text-[14px] ${s.done ? "text-[#f5efe6]" : "text-white/45"}`}>{s.label}</p>
                        <span className="text-white/40 text-[10px] shrink-0">{s.time}</span>
                      </div>
                      <p className="text-white/50 text-[11px] mt-0.5">{s.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="px-5 pb-28 grid grid-cols-2 gap-2">
            <a
              href="tel:+85512345678"
              className="rounded-full border border-white/10 bg-white/[0.04] py-3 text-[#f5efe6] text-[11px] tracking-widest uppercase flex items-center justify-center gap-2"
            >
              <Phone className="size-3.5" /> Call courier
            </a>
            <a
              href="https://t.me/ravit_borng"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#c9a96e] text-[#0b0a08] py-3 text-[11px] tracking-widest uppercase flex items-center justify-center gap-2"
            >
              Chat support
            </a>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function OrdersScreen({ onBack }: { onBack: () => void }) {
  const [tracking, setTracking] = useState<OrderRecord | null>(null);
  const orders: OrderRecord[] = [
    {
      id: "AUR-2419", date: "May 16, 2026", status: "Out for delivery",
      total: 312, items: [perfumes[0], perfumes[2]], state: "active" as const,
    },
    {
      id: "AUR-2317", date: "Apr 28, 2026", status: "Delivered",
      total: 156, items: [perfumes[4]], state: "done" as const,
    },
    {
      id: "AUR-2188", date: "Mar 03, 2026", status: "Delivered",
      total: 224, items: [perfumes[1], perfumes[5]], state: "done" as const,
    },
  ];
  return (
    <ScreenShell title="Order history" eyebrow="Your orders" onBack={onBack}>
      <div className="px-5 space-y-3">
        {orders.map((o) => (
          <div key={o.id} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#c9a96e]">{o.id}</p>
                <p className="text-[#f5efe6] text-[14px] mt-1">{o.status}</p>
                <p className="text-white/45 text-[11px]">{o.date}</p>
              </div>
              <p style={serif} className="text-[#f5efe6] text-[22px]">${o.total}</p>
            </div>
            <div className="mt-4 flex -space-x-2">
              {o.items.map((p) => (
                <div key={p.id} className="size-12 rounded-xl overflow-hidden border-2 border-[#0b0a08]">
                  <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
              ))}
              <div className="ml-3 flex-1 text-white/55 text-[12px] flex items-center">
                {o.items.length} {o.items.length === 1 ? "item" : "items"}
              </div>
              {o.state === "active" ? (
                <button
                  onClick={() => setTracking(o)}
                  className="px-4 py-2 rounded-full bg-[#c9a96e] text-[#0b0a08] text-[11px] tracking-widest uppercase"
                >
                  Track
                </button>
              ) : (
                <button className="px-4 py-2 rounded-full border border-white/15 text-[#f5efe6] text-[11px] tracking-widest uppercase">
                  Reorder
                </button>
              )}
            </div>
          </div>
        ))}
        <div className="text-center pt-6">
          <Package className="size-5 text-[#c9a96e] mx-auto" />
          <p className="text-white/40 text-[11px] mt-2">You've ordered from us 3 times.</p>
        </div>
      </div>
      {tracking && <TrackingModal order={tracking} onClose={() => setTracking(null)} />}
    </ScreenShell>
  );
}

/* ───────────── Refer ───────────── */
function ReferScreen({ onBack }: { onBack: () => void }) {
  const code = "SOTHY";
  return (
    <ScreenShell title="Refer & earn" eyebrow="Share Auré" onBack={onBack}>
      <div className="px-5">
        <div className="rounded-3xl overflow-hidden border border-[#c9a96e]/25 bg-gradient-to-br from-[#c9a96e]/15 via-[#1a1812] to-[#0b0a08] p-6 relative">
          <div className="absolute -top-10 -right-10 size-44 rounded-full bg-[#c9a96e]/20 blur-3xl" />
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Give $10 · Get $10</p>
          <h2 style={serif} className="text-[#f5efe6] text-[28px] leading-tight mt-3">
            Share a scent,<br/>earn a reward
          </h2>
          <p className="text-white/55 text-[12px] mt-2">
            For each friend who orders, you both get $10 in store credit and 200 points.
          </p>
          <div className="mt-5 p-4 rounded-2xl border border-white/10 bg-black/30 flex items-center justify-between">
            <div>
              <p className="text-white/40 text-[10px] tracking-widest uppercase">Your code</p>
              <p style={serif} className="text-[#f5efe6] text-[28px] leading-none mt-1 tracking-wider">{code}</p>
            </div>
            <button
              onClick={() => { navigator.clipboard?.writeText(code); toast.success("Copied to clipboard"); }}
              className="size-11 rounded-full bg-[#c9a96e] text-[#0b0a08] flex items-center justify-center"
            >
              <Copy className="size-4" />
            </button>
          </div>
          <button
            onClick={() => toast("Share opened", { description: "Pick a contact to share Auré with." })}
            className="mt-3 w-full py-3 rounded-full bg-[#f5efe6] text-[#0b0a08] text-[12px] tracking-widest uppercase flex items-center justify-center gap-2"
          >
            <Share2 className="size-4" /> Share with a friend
          </button>
        </div>

        <div className="mt-6">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Your invites</p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {[
              { l: "Sent", v: "12" },
              { l: "Joined", v: "5" },
              { l: "Earned", v: "$50" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-center">
                <p style={serif} className="text-[#f5efe6] text-[26px] leading-none">{s.v}</p>
                <p className="text-white/45 text-[10px] tracking-widest uppercase mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Recent friends</p>
          <div className="mt-3 space-y-2">
            {[
              { n: "Mealea S.", s: "Joined · $10 earned" },
              { n: "Davy K.", s: "Joined · $10 earned" },
              { n: "Vannak P.", s: "Invite sent" },
            ].map((f) => (
              <div key={f.n} className="flex items-center gap-3 p-3 rounded-2xl border border-white/10 bg-white/[0.02]">
                <div className="size-10 rounded-full bg-gradient-to-br from-[#c9a96e] to-[#7c6440] flex items-center justify-center">
                  <span style={serif} className="text-[#0b0a08] text-[14px]">{f.n[0]}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[#f5efe6] text-[13px]">{f.n}</p>
                  <p className="text-white/45 text-[11px]">{f.s}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ScreenShell>
  );
}

/* ───────────── Scent profile ───────────── */
function ScentScreen({ onBack }: { onBack: () => void }) {
  const traits = [
    { l: "Warm & woody", v: 82 },
    { l: "Floral", v: 48 },
    { l: "Fresh & green", v: 67 },
    { l: "Smoky / leather", v: 73 },
    { l: "Sweet / gourmand", v: 35 },
  ];
  const loved = perfumes.slice(0, 3);
  return (
    <ScreenShell title="Scent profile" eyebrow="Your nose" onBack={onBack}>
      <div className="px-5">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#1a1812] to-[#0b0a08] p-6 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 size-44 rounded-full bg-[#c9a96e]/15 blur-3xl" />
          <Sparkles className="size-5 text-[#c9a96e]" />
          <h2 style={serif} className="text-[#f5efe6] text-[28px] leading-tight mt-3">
            The Smoky Romantic
          </h2>
          <p className="text-white/55 text-[12px] mt-2">
            You gravitate toward dark, resinous warmth — oud, leather, amber, late-evening rose.
          </p>
        </div>

        <div className="mt-6">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Your scent map</p>
          <div className="mt-3 space-y-4">
            {traits.map((t) => (
              <div key={t.l}>
                <div className="flex justify-between text-[12px]">
                  <span className="text-[#f5efe6]">{t.l}</span>
                  <span className="text-white/45">{t.v}%</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${t.v}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full bg-[#c9a96e]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Notes you love</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["Oud", "Amber", "Vetiver", "Smoked tea", "Rose", "Leather", "Sandalwood"].map((n) => (
              <span key={n} className="px-3 py-1.5 rounded-full bg-[#c9a96e]/10 border border-[#c9a96e]/30 text-[#c9a96e] text-[11px]">
                {n}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Matched for you</p>
          <div className="mt-3 space-y-2">
            {loved.map((p) => (
              <div key={p.id} className="flex items-center gap-3 p-2 rounded-2xl border border-white/10 bg-white/[0.03]">
                <div className="size-14 rounded-xl overflow-hidden">
                  <ImageWithFallback src={p.image} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#c9a96e]">{p.brand}</p>
                  <p style={serif} className="text-[#f5efe6] text-[16px] leading-tight">{p.name}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="size-3 fill-[#c9a96e] text-[#c9a96e]" />
                    <span className="text-white/55 text-[11px]">{Math.round(70 + Math.random() * 25)}% match</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => toast("Re-taking the scent quiz…")}
          className="mt-7 w-full py-3 rounded-full bg-[#c9a96e] text-[#0b0a08] text-[12px] tracking-widest uppercase"
        >
          Retake scent quiz
        </button>
      </div>
    </ScreenShell>
  );
}

/* ───────────── Settings ───────────── */
function SettingsScreen({ onBack }: { onBack: () => void }) {
  const [notify, setNotify] = useState({ orders: true, drops: true, promos: false });
  const [lang, setLang] = useState("English");

  return (
    <ScreenShell title="Settings" eyebrow="Preferences" onBack={onBack}>
      <div className="px-5 space-y-6">
        <Group title="Notifications" icon={Bell}>
          {[
            { k: "orders", l: "Order updates", d: "Packing, delivery, and tracking" },
            { k: "drops", l: "New scent drops", d: "Be first to know about new arrivals" },
            { k: "promos", l: "Promotions", d: "Sales, flash drops, gift events" },
          ].map((row) => (
            <Toggle
              key={row.k}
              label={row.l}
              desc={row.d}
              on={(notify as any)[row.k]}
              onChange={() => setNotify({ ...notify, [row.k]: !(notify as any)[row.k] })}
            />
          ))}
        </Group>

        <Group title="Language" icon={Globe}>
          <div className="space-y-1">
            {["English", "ភាសាខ្មែរ", "Tiếng Việt"].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-white/5"
              >
                <span className="text-[#f5efe6] text-[13px]">{l}</span>
                {lang === l && (
                  <span className="size-5 rounded-full bg-[#c9a96e] text-[#0b0a08] flex items-center justify-center">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </Group>

        <Group title="Account" icon={Lock}>
          <Row label="Edit profile" />
          <Row label="Saved addresses" badge="2" />
          <Row label="Payment methods" badge="ABA" />
          <Row label="Privacy & data" />
        </Group>

        <Group title="About" icon={Sparkles}>
          <Row label="Help & support" />
          <Row label="Terms of service" />
          <Row label="Privacy policy" />
          <div className="px-3 py-3 text-white/35 text-[11px]">Auré · v1.0.0 · Phnom Penh</div>
        </Group>

        <button
          onClick={() => toast("Signed out")}
          className="w-full py-3 rounded-full border border-white/15 text-[#f5efe6]/80 text-[12px] tracking-widest uppercase flex items-center justify-center gap-2"
        >
          <LogOut className="size-4" /> Sign out
        </button>
      </div>
    </ScreenShell>
  );
}

function Group({ title, icon: I, children }: any) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.02] overflow-hidden">
      <div className="px-4 pt-4 pb-2 flex items-center gap-2">
        <I className="size-3.5 text-[#c9a96e]" />
        <p className="text-[10px] tracking-[0.25em] uppercase text-[#c9a96e]">{title}</p>
      </div>
      <div className="px-2 pb-2">{children}</div>
    </div>
  );
}

function Toggle({ label, desc, on, onChange }: any) {
  return (
    <button onClick={onChange} className="w-full flex items-center gap-3 p-3 rounded-2xl text-left hover:bg-white/5">
      <div className="flex-1 min-w-0">
        <p className="text-[#f5efe6] text-[13px]">{label}</p>
        <p className="text-white/45 text-[11px]">{desc}</p>
      </div>
      <span className={`w-10 h-6 rounded-full p-0.5 transition-colors ${on ? "bg-[#c9a96e]" : "bg-white/15"}`}>
        <motion.span
          layout
          className={`block size-5 rounded-full bg-[#0b0a08]`}
          style={{ marginLeft: on ? "1rem" : 0 }}
        />
      </span>
    </button>
  );
}

function Row({ label, badge }: { label: string; badge?: string }) {
  return (
    <button
      onClick={() => toast(label, { description: "Coming soon." })}
      className="w-full flex items-center gap-3 p-3 rounded-2xl text-left hover:bg-white/5"
    >
      <span className="flex-1 text-[#f5efe6] text-[13px]">{label}</span>
      {badge && (
        <span className="px-2 py-0.5 rounded-full bg-[#c9a96e]/15 border border-[#c9a96e]/30 text-[#c9a96e] text-[10px]">
          {badge}
        </span>
      )}
      <ChevronRight className="size-4 text-white/40" />
    </button>
  );
}

/* ───────────── Router ───────────── */
export function ProfileScreen({ which, onBack }: { which: ProfileScreenKey; onBack: () => void }) {
  if (which === "orders") return <OrdersScreen onBack={onBack} />;
  if (which === "refer") return <ReferScreen onBack={onBack} />;
  if (which === "scent") return <ScentScreen onBack={onBack} />;
  return <SettingsScreen onBack={onBack} />;
}
