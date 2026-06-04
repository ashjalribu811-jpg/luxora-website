import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  Settings,
  Box,
  Droplets,
  ShieldCheck,
  Truck,
  RotateCcw,
  Heart,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

export default function ProductDetails({ addToWishlist, addToCart }) {

  const [showAdded, setShowAdded] = useState(false);

  const location = useLocation();
  const navigate = useNavigate(); // ✅ ADDED

  const product = location.state;

  useEffect(() => {
    if (!showAdded) return;
    const timer = setTimeout(() => setShowAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [showAdded]);

  const handleAddToCart = () => {
    addToCart?.(product);
    setShowAdded(true);
  };

  // ✅ GO TO CHECKOUT WITH PRODUCT
  const handleCheckout = () => {
  navigate("/checkout", {
    state: {
      products: [product],
    },
  });
};

  if (!product) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        Product Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-36 px-6 lg:px-20 pb-20">

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* IMAGE */}
        <div>
          <div className="overflow-hidden rounded-[2rem] bg-white/5 border border-white/10">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[650px] object-cover"
            />
          </div>
        </div>

        {/* DETAILS */}
        <div className="flex flex-col">

          <span className="text-[#D4AF37] text-xs tracking-[0.35em] uppercase mb-4">
            Luxury Collection
          </span>

          <h1 className="text-5xl font-serif mb-6">
            {product.name}
          </h1>

          <p className="text-3xl text-[#D4AF3F] mb-8">
            {product.price}
          </p>

          <p className="text-white/50 leading-relaxed text-lg mb-10">
            Crafted with timeless precision and modern elegance.
          </p>

          {/* BUTTONS */}
          <div className="space-y-4 mt-14">

            {/* ✅ FIXED CHECKOUT BUTTON */}
            <button
              onClick={handleCheckout}
              className="w-full h-14 rounded-full bg-[#ded8d7] text-black uppercase tracking-[0.25em] text-sm font-semibold flex items-center justify-center gap-3 hover:bg-white transition-all duration-300"
            >
              Proceed To Checkout
              <ArrowRight size={18} />
            </button>

            <button
              onClick={handleAddToCart}
              className="w-full h-14 rounded-full border border-white/10 bg-white/5 text-white uppercase tracking-[0.25em] text-sm font-semibold flex items-center justify-center gap-3 hover:bg-white/10 transition-all duration-300"
            >
              <ShoppingBag size={18} />
              ADD TO CART
            </button>

          </div>

          {/* POPUP */}
          {showAdded && (
            <div className="fixed inset-0 z-[50] flex items-center justify-center bg-black/70 px-6 py-10">
              <div className="w-full max-w-md rounded-[2rem] border border-[#D4AF37]/40 bg-black/90 p-8 text-white">
                <div className="flex items-center justify-center mb-4 rounded-full bg-[#D4AF37]/10 p-4 text-[#D4AF37]">
                  <Heart size={24} />
                </div>

                <h2 className="text-2xl text-[#D4AF37] text-center mb-2">
                  Added to Cart
                </h2>

                <p className="text-center text-sm text-white/70">
                  You can proceed to checkout now.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}