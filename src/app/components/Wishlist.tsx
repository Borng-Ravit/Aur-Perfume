import { perfumes } from "../data";
import { PerfumeCard } from "./PerfumeCard";

const serif = { fontFamily: "'Cormorant Garamond', serif" as const };

export function Wishlist({
  wishlist,
  onOpen,
  onAdd,
  onWish,
  onShop,
}: {
  wishlist: string[];
  onOpen: (id: string) => void;
  onAdd: (id: string) => void;
  onWish: (id: string) => void;
  onShop: () => void;
}) {
  const list = perfumes.filter((p) => wishlist.includes(p.id));
  return (
    <div className="pb-32">
      <div className="px-5 pt-6">
        <p className="text-[10px] tracking-[0.3em] uppercase text-[#c9a96e]">Saved</p>
        <h1 style={serif} className="text-[34px] text-[#f5efe6] mt-1">Your wishlist</h1>
        <p className="text-white/45 text-[12px] mt-1">{list.length} scents kept for later</p>
      </div>

      {list.length === 0 ? (
        <div className="px-5 mt-16 text-center">
          <p style={serif} className="text-[#f5efe6] text-[24px]">No saves yet</p>
          <p className="text-white/45 text-[12px] mt-1">Tap the heart on any bottle to keep it here.</p>
          <button onClick={onShop} className="mt-5 px-5 py-2.5 rounded-full bg-[#f5efe6] text-[#0b0a08] text-[12px]">
            Browse scents
          </button>
        </div>
      ) : (
        <div className="px-5 mt-5 grid grid-cols-2 gap-3">
          {list.map((p) => (
            <PerfumeCard
              key={p.id}
              perfume={p}
              onOpen={onOpen}
              onAdd={onAdd}
              onWish={onWish}
              wished
            />
          ))}
        </div>
      )}
    </div>
  );
}
