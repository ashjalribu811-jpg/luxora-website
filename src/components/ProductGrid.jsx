import { Heart, ShoppingCart } from "lucide-react";

export default function ProductGrid({
  title,
  products,
  addToWishlist,
  onAddToCart,
  showModal,
  modalType,
}) {
  return (
    <div className="pb-20">

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {products.map((product) => (
          <div key={product.id} className="relative group bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden">

            {/* Wishlist */}
            <button
              onClick={() => addToWishlist?.(product)}
              className="absolute left-5 top-5 z-10 h-11 w-11 flex items-center justify-center rounded-full bg-black/60 text-white hover:bg-[#D4AF37] hover:text-black"
            >
              <Heart size={18} />
            </button>

            {/* IMAGE */}
            <img
              src={product.image}
              className="w-full h-[380px] object-cover group-hover:scale-105 transition"
            />

            {/* CONTENT */}
            <div className="p-6">

              <h2 className="text-white text-2xl font-serif mb-2">
                {product.name}
              </h2>

              <p className="text-white/50 text-sm mb-4">
                {product.description}
              </p>

              <p className="text-[#D4AF37] text-xl mb-5">
                {product.price}
              </p>

              {/* CART BUTTON */}
              <button
                onClick={() => onAddToCart?.(product)}
                className="w-full h-12 rounded-full bg-[#ded8d7] text-black uppercase text-[11px] tracking-[0.25em] hover:bg-white transition"
              >
                Add To Cart
              </button>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}