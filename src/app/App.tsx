import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ShoppingBag } from "lucide-react";
import { Toaster, toast } from "sonner";
import { BottomNav, type Tab } from "./components/BottomNav";
import { Home } from "./components/Home";
import { Shop } from "./components/Shop";
import { ProductDetail } from "./components/ProductDetail";
import { Cart, type CartItem } from "./components/Cart";
import { Profile } from "./components/Profile";
import { AIAssistant } from "./components/AIAssistant";
import { Wishlist } from "./components/Wishlist";
import { Notifications, type Notification } from "./components/Notifications";
import { perfumes } from "./data";

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

export default function App() {
  const [tab, setTab] = useState<Tab>("home");
  const [openId, setOpenId] = useState<string | null>(null);
  const [wishlist, setWishlist] = useState<string[]>(["ombre-rouge", "doux-ambre"]);
  const [cart, setCart] = useState<CartItem[]>([{ id: "noir-vetiver", size: 30, qty: 1 }]);
  const [cartOpen, setCartOpen] = useState(false);
  const [moodFilter, setMoodFilter] = useState<string | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: "n1", type: "delivery", title: "Out for delivery", body: "Order #AUR-2419 is on its way to BKK1.", time: "2h", read: false },
    { id: "n2", type: "process", title: "Packed with care", body: "Your scent has been hand-finished and sealed.", time: "5h", read: true },
    { id: "n3", type: "promo", title: "A new arrival for you", body: "Rose de Nuit just landed — based on your profile.", time: "1d", read: true },
  ]);
  const hasUnread = notifications.some((n) => !n.read);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const current = perfumes.find((p) => p.id === openId) || null;

  const addToCart = (id: string, size = 30) => {
    setCart((c) => {
      const idx = c.findIndex((it) => it.id === id && it.size === size);
      if (idx >= 0) {
        const next = [...c];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...c, { id, size, qty: 1 }];
    });
    const p = perfumes.find((x) => x.id === id);
    toast.success(`Added to bag`, { description: `${p?.name} · ${size}ml` });
  };

  const toggleWish = (id: string) => {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  };

  const onQty = (id: string, size: number, delta: number) => {
    setCart((c) =>
      c
        .map((it) => (it.id === id && it.size === size ? { ...it, qty: it.qty + delta } : it))
        .filter((it) => it.qty > 0),
    );
  };

  const onCheckout = () => {
    const orderNo = `AUR-${2420 + Math.floor(Math.random() * 80)}`;
    const items = cart.length;
    toast.success("Opening Telegram…", { description: "Confirm your order with @ravit_borng" });
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        type: "success",
        title: "Order placed successfully",
        body: `Order #${orderNo} · ${items} ${items === 1 ? "scent" : "scents"} · We'll confirm shortly on Telegram.`,
        time: "now",
        read: false,
      },
      {
        id: `n-${Date.now() + 1}`,
        type: "process",
        title: "Preparing your order",
        body: "Our atelier is hand-finishing your bottle.",
        time: "now",
        read: false,
      },
      ...prev,
    ]);
    setTimeout(() => {
      setCartOpen(false);
      setNotifOpen(true);
    }, 700);
  };

  return (
    <div className="dark size-full bg-[#0b0a08] text-[#f5efe6] overflow-hidden">
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { scrollbar-width: none; }
      `}</style>

      {/* Phone-sized canvas */}
      <div className="relative size-full overflow-y-auto overflow-x-hidden">
        <div className="mx-auto max-w-md min-h-full relative bg-[#0b0a08]">
          {/* Ambient glow */}
          <div className="pointer-events-none absolute -top-32 -left-20 size-72 rounded-full bg-[#c9a96e]/10 blur-3xl" />
          <div className="pointer-events-none absolute top-1/3 -right-20 size-72 rounded-full bg-[#7a3b1f]/10 blur-3xl" />

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {tab === "home" && (
                <Home
                  onOpen={setOpenId}
                  onAdd={(id) => addToCart(id)}
                  onWish={toggleWish}
                  wishlist={wishlist}
                  onShop={() => setTab("shop")}
                  onMood={(m) => {
                    setMoodFilter(m);
                    setTab("shop");
                  }}
                  hasUnread={hasUnread}
                  onOpenNotifications={() => setNotifOpen(true)}
                />
              )}
              {tab === "shop" && (
                <Shop
                  initialMood={moodFilter}
                  onOpen={setOpenId}
                  onAdd={(id) => addToCart(id)}
                  onWish={toggleWish}
                  wishlist={wishlist}
                />
              )}
              {tab === "ai" && <AIAssistant onOpen={setOpenId} />}
              {tab === "wishlist" && (
                <Wishlist
                  wishlist={wishlist}
                  onOpen={setOpenId}
                  onAdd={(id) => addToCart(id)}
                  onWish={toggleWish}
                  onShop={() => setTab("shop")}
                />
              )}
              {tab === "profile" && <Profile wishlist={wishlist} onOpen={setOpenId} onNavigate={setTab} />}
            </motion.div>
          </AnimatePresence>

          {/* Floating cart button */}
          {!current && cartCount > 0 && (
            <motion.button
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              onClick={() => setCartOpen(true)}
              className="fixed bottom-24 right-5 z-30 size-14 rounded-full bg-[#c9a96e] text-[#0b0a08] flex items-center justify-center shadow-[0_12px_30px_-5px_rgba(201,169,110,0.5)] md:right-[max(1.25rem,calc(50vw-13rem))]"
            >
              <ShoppingBag className="size-5" />
              <span className="absolute -top-1 -right-1 size-5 rounded-full bg-[#0b0a08] text-[#c9a96e] text-[10px] flex items-center justify-center border border-[#c9a96e]">
                {cartCount}
              </span>
            </motion.button>
          )}

          {/* Product detail overlay */}
          <AnimatePresence>
            {current && (
              <ProductDetail
                perfume={current}
                onClose={() => setOpenId(null)}
                onAdd={(id: string, size: number) => addToCart(id, size)}
                onWish={toggleWish}
                wished={wishlist.includes(current.id)}
                onOpen={setOpenId}
                wishlist={wishlist}
              />
            )}
          </AnimatePresence>

          {/* Cart sheet */}
          <Cart
            open={cartOpen}
            items={cart}
            onClose={() => setCartOpen(false)}
            onQty={onQty}
            onCheckout={onCheckout}
          />

          {/* Bottom nav (hidden when product detail is open) */}
          {!current && <BottomNav active={tab} onChange={setTab} />}

          <Notifications
            open={notifOpen}
            items={notifications}
            onClose={() => setNotifOpen(false)}
            onMarkAllRead={() => setNotifications((p) => p.map((n) => ({ ...n, read: true })))}
          />
        </div>
      </div>

      <Toaster
        theme="dark"
        position="top-center"
        toastOptions={{
          style: {
            background: "rgba(20,19,15,0.92)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(201,169,110,0.25)",
            color: "#f5efe6",
            borderRadius: "9999px",
          },
        }}
      />
    </div>
  );
}
