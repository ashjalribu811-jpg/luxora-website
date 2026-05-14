import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { kidsProducts } from "../data/products";

import kids1 from "../assets/kids watches/kid1.jpg";
import kids2 from "../assets/kids watches/kid2.jpg";
import kids3 from "../assets/kids watches/kid3.jpg";
import kids4 from "../assets/kids watches/kid4.jpg";
import kids5 from "../assets/kids watches/kid5.jpg";



const products = kidsProducts;

export default function Kids({ addToWishlist }) {

  const navigate = useNavigate();
  const [showWishlistAdded, setShowWishlistAdded] = useState(false);

  useEffect(() => {
    if (!showWishlistAdded) return;
    const timer = setTimeout(
      () => setShowWishlistAdded(false),
      1800
    );
    return () => clearTimeout(timer);
  }, [showWishlistAdded]);

  const handleAddToCart = (product) => {
    navigate("/product", {
      state: product,
    });
  };

  const handleAddToWishlist = (product) => {
    addToWishlist?.(product);
    setShowWishlistAdded(true);
  };

  return (

    <div className="pt-40 px-6 lg:px-16 pb-20 bg-black min-h-screen">

      {/* TITLE */}
      <div className="mb-14">

        <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs mb-3">
          Luxora Collection
        </p>

        <h1 className="text-white text-5xl lg:text-6xl font-serif">
          Kids Collection
        </h1>

      </div>

      {/* PRODUCTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {products.map((product) => (

          <div
            key={product.id}
            className="relative group bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden backdrop-blur-xl hover:border-[#D4AF37]/40 transition-all duration-500"
          >
            <button
              type="button"
              onClick={() => handleAddToWishlist(product)}
              className="absolute left-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/60 text-white transition-all duration-300 hover:bg-[#D4AF37] hover:text-black"
            >
              <Heart size={18} />
            </button>

            {/* IMAGE */}
            <div className="overflow-hidden">

              <img
                src={product.image}
                alt={product.name}
                className="w-full h-[380px] object-cover group-hover:scale-105 transition-all duration-700"
              />

            </div>

            {/* CONTENT */}
            <div className="p-6">

              <h2 className="text-white text-2xl font-serif mb-2">
                {product.name}
              </h2>

              <p className="text-white/50 text-sm leading-relaxed mb-5">
                {product.description}
              </p>

              <div className="flex items-center justify-between mb-6">

                <p className="text-[#D4AF37] text-xl font-medium">
                  {product.price}
                </p>

                <span className="text-white/30 text-xs uppercase tracking-[0.2em]">
                  Luxury
                </span>

              </div>

              {/* BUTTON */}
              <button
                onClick={() =>
                  handleAddToCart(product)
                }
                className="w-full h-12 rounded-full bg-[#ded8d7] text-black text-[11px] uppercase tracking-[0.25em] font-semibold hover:bg-white transition-all duration-300"
              >
                Add To Cart
              </button>

            </div>

          </div>

        ))}

      </div>

      {showWishlistAdded && (
        <div className="fixed inset-0 z-[50] flex items-center justify-center bg-black/70 px-6 py-10">
          <div className="w-full max-w-sm rounded-[2rem] border border-[#D4AF37]/40 bg-black/90 p-6 text-white shadow-[0_35px_120px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <div className="flex items-center justify-center mb-4 rounded-full bg-[#D4AF37]/10 p-3 text-[#D4AF37]">
              <Heart size={20} />
            </div>
            <p className="text-center text-base uppercase tracking-[0.35em] text-[#D4AF37] font-semibold mb-2">
              Wishlist added
            </p>
            <p className="text-center text-sm text-white/70">
              Saved to wishlist. You can open it from the navbar heart.
            </p>
          </div>
        </div>
      )}

    </div>

  );

}