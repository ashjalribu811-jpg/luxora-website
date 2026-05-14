import { useNavigate } from "react-router-dom";
import { Heart, ArrowLeft, Eye, Trash2 } from "lucide-react";

export default function Wishlist({ wishlistItems = [], removeFromWishlist = () => {} }) {
  const navigate = useNavigate();
  const wishlistCount = wishlistItems.length;

  const handleAddToCart = (product) => {
    navigate("/product", {
      state: product,
    });
  };

  return (
    <div className="pt-40 px-6 lg:px-16 pb-20 bg-black min-h-screen">
      {/* HEADER */}
      <div className="mb-14 flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[#D4AF37] hover:text-white transition-all duration-300"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs mb-3">
            My Collection
          </p>
          <h1 className="text-white text-5xl lg:text-6xl font-serif">
            Wishlist
          </h1>
        </div>
      </div>

      {wishlistCount > 0 ? (
        <div className="space-y-6">
          {wishlistItems.map((item) => {
            const itemKey = item.id ?? item.name;
            return (
              <div
                key={itemKey}
                className="group relative bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden backdrop-blur-xl hover:border-[#D4AF37]/40 transition-all duration-500 p-6 flex items-center gap-6"
              >
                {/* IMAGE */}
                {item.image && (
                  <div className="flex-shrink-0 w-32 h-32 rounded-[1.5rem] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    />
                  </div>
                )}

                {/* CONTENT */}
                <div className="flex-grow">
                  <h2 className="text-white text-2xl font-serif mb-2">
                    {item.name}
                  </h2>

                  {item.description && (
                    <p className="text-white/50 text-sm leading-relaxed mb-4">
                      {item.description}
                    </p>
                  )}

                  {item.type && (
                    <p className="text-white/40 text-xs uppercase tracking-[0.2em] mb-4">
                      {item.type}
                    </p>
                  )}

                  <div className="flex items-center gap-4">
                    <p className="text-[#D4AF37] text-xl font-medium">
                      {item.price}
                    </p>
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-3 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(item)}
                    className="h-11 w-11 rounded-full bg-[#D4AF37] text-black flex items-center justify-center hover:bg-white transition-all duration-300"
                    title="View product"
                  >
                    <Eye size={18} />
                  </button>

                  <button
                    onClick={() => removeFromWishlist(itemKey)}
                    className="h-11 w-11 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center hover:bg-[#D4AF37]/20 transition-all duration-300"
                    title="Remove from wishlist"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <Heart size={64} className="text-[#D4AF37]/30 mb-6" />
          <h2 className="text-2xl text-white mb-3">Your wishlist is empty</h2>
          <p className="text-white/60 mb-8 max-w-md">
            Start adding your favorite luxury watches to your wishlist and they will appear here.
          </p>
          <button
            onClick={() => navigate("/")}
            className="px-10 h-12 rounded-full bg-[#D4AF37] text-black uppercase tracking-[0.25em] text-xs font-semibold hover:bg-white transition-all duration-300"
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
}
