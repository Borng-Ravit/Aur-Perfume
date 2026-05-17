import { motion, AnimatePresence } from "motion/react";
import { Check, Package, Sparkles, Truck, X, Send } from "lucide-react";

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

export type Notification = {
  id: string;
  type: "success" | "process" | "delivery" | "promo";
  title: string;
  body: string;
  time: string;
  read: boolean;
};

const iconFor = (t: Notification["type"]) => {
  switch (t) {
    case "success": return Check;
    case "process": return Package;
    case "delivery": return Truck;
    case "promo": return Sparkles;
  }
};

const toneFor = (t: Notification["type"]) => {
  switch (t) {
    case "success": return "bg-[#c9a96e] text-[#0b0a08]";
    case "process": return "bg-white/10 text-[#c9a96e] border border-[#c9a96e]/30";
    case "delivery": return "bg-white/10 text-[#f5efe6]";
    case "promo": return "bg-white/5 text-[#f5efe6]";
  }
};

export function Notifications({
  open,
  items,
  onClose,
  onMarkAllRead,
}: {
  open: boolean;
  items: Notification[];
  onClose: () => void;
  onMarkAllRead: () => void;
}) {
  const latestSuccess = items.find((n) => n.type === "success" && !n.read);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { onMarkAllRead(); onClose(); }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="fixed top-0 left-0 right-0 z-[61] max-h-[90vh] overflow-y-auto"
          >
            <div className="mx-auto max-w-md bg-[#14130f] border-b border-white/10 rounded-b-[32px] shadow-[0_30px_80px_-10px_rgba(0,0,0,0.6)]">
              <div className="px-6 pt-6 pb-3 flex items-center justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Inbox</p>
                  <h2 style={serif} className="text-[28px] text-[#f5efe6] mt-1">Notifications</h2>
                </div>
                <button
                  onClick={() => { onMarkAllRead(); onClose(); }}
                  className="size-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
                >
                  <X className="size-4 text-white/70" />
                </button>
              </div>

              {/* Success hero */}
              <AnimatePresence>
                {latestSuccess && (
                  <motion.div
                    initial={{ scale: 0.96, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mx-5 mt-2 rounded-3xl overflow-hidden relative border border-[#c9a96e]/30 bg-gradient-to-br from-[#c9a96e]/20 via-[#1a1812] to-[#0b0a08] p-5"
                  >
                    <div className="absolute -top-10 -right-10 size-40 rounded-full bg-[#c9a96e]/25 blur-3xl" />
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", damping: 12, stiffness: 220, delay: 0.1 }}
                      className="size-12 rounded-full bg-[#c9a96e] text-[#0b0a08] flex items-center justify-center"
                    >
                      <Check className="size-6" strokeWidth={3} />
                    </motion.div>
                    <h3 style={serif} className="text-[#f5efe6] text-[24px] leading-tight mt-3">
                      {latestSuccess.title}
                    </h3>
                    <p className="text-white/65 text-[12px] mt-1">{latestSuccess.body}</p>
                    {/* Process steps */}
                    <div className="mt-5 relative">
                      <div className="absolute top-1.5 left-0 right-0 h-0.5 bg-white/10" />
                      <div className="absolute top-1.5 left-0 h-0.5 bg-[#c9a96e]" style={{ width: "25%" }} />
                      <div className="relative flex justify-between">
                        {["Confirmed", "Packed", "On the way", "Delivered"].map((s, i) => (
                          <div key={s} className="flex flex-col items-center gap-1.5">
                            <span className={`size-3 rounded-full ${i === 0 ? "bg-[#c9a96e]" : "bg-white/15"}`} />
                            <span className={`text-[9px] ${i === 0 ? "text-[#f5efe6]" : "text-white/40"}`}>{s}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <a
                      href="https://t.me/ravit_borng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 w-full py-2.5 rounded-full bg-[#f5efe6] text-[#0b0a08] text-[11px] tracking-widest uppercase flex items-center justify-center gap-2"
                    >
                      <Send className="size-3" /> Open chat
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* List */}
              <div className="px-5 pt-5 pb-7 space-y-2">
                <p className="text-[10px] tracking-[0.25em] uppercase text-white/40 px-1">Earlier</p>
                {items.length === 0 && (
                  <div className="text-center py-10">
                    <p style={serif} className="text-[#f5efe6] text-[20px]">All quiet</p>
                    <p className="text-white/45 text-[12px] mt-1">You'll hear from us when your order moves.</p>
                  </div>
                )}
                {items.map((n) => {
                  const I = iconFor(n.type);
                  const messageFor = (() => {
                    switch (n.type) {
                      case "success":
                        return `Hi! Following up on my order — ${n.body}`;
                      case "process":
                        return `Hi! Any update on the packing of my order? (${n.title})`;
                      case "delivery":
                        return `Hi! Tracking my delivery — ${n.body}`;
                      case "promo":
                        return `Hi! I saw the notification: "${n.title}". Tell me more.`;
                    }
                  })();
                  return (
                    <motion.a
                      key={n.id}
                      href={`https://t.me/ravit_borng?text=${encodeURIComponent(messageFor)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      whileTap={{ scale: 0.98 }}
                      className={`flex gap-3 p-3 rounded-2xl border transition-colors hover:border-[#c9a96e]/40 ${
                        n.read ? "border-white/5 bg-white/[0.015]" : "border-white/10 bg-white/[0.04]"
                      }`}
                    >
                      <div className={`size-10 rounded-full flex items-center justify-center shrink-0 ${toneFor(n.type)}`}>
                        <I className="size-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[#f5efe6] text-[13px]">{n.title}</p>
                          <span className="text-white/40 text-[10px] shrink-0">{n.time}</span>
                        </div>
                        <p className="text-white/55 text-[12px] mt-0.5">{n.body}</p>
                        <p className="text-[#c9a96e] text-[10px] tracking-widest uppercase mt-2">Open chat →</p>
                      </div>
                      {!n.read && <span className="size-2 rounded-full bg-[#c9a96e] mt-1.5 shrink-0" />}
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
