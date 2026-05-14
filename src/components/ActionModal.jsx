import { Heart, ShoppingCart } from "lucide-react";

export default function ActionModal({ type, show }) {
  if (!show) return null;

  const isWishlist = type === "wishlist";

  return (
    <div className="fixed inset-0 z-[50] flex items-center justify-center bg-black/70 px-6">
      <div className="w-full max-w-sm rounded-[2rem] border border-[#D4AF37]/40 bg-black/90 p-6 text-white backdrop-blur-md shadow-[0_35px_120px_rgba(0,0,0,0.55)]">

        <div className="flex items-center justify-center mb-4">
          <div className={`p-3 rounded-full ${isWishlist ? "bg-[#D4AF37]/10 text-[#D4AF37]" : "bg-white/10 text-white"}`}>
            {isWishlist ? <Heart size={22} /> : <ShoppingCart size={22} />}
          </div>
        </div>

        <p className="text-center text-lg uppercase tracking-[0.3em] text-[#D4AF37] font-semibold mb-2">
          {isWishlist ? "Wishlist Added" : "Added to Cart"}
        </p>

        <p className="text-center text-sm text-white/70">
          {isWishlist
            ? "Saved to your wishlist. You can view it anytime."
            : "Product added to your cart successfully."}
        </p>
      </div>
    </div>
  );
}