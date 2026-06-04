import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { womenProducts } from "../data/products";
import Footer from "../components/Footer";
import kidsHero from "../assets/women watches/womenswatches.jpg"

import women1 from "../assets/women watches/women1.jpg";
import women2 from "../assets/women watches/women2.jpg";
import women3 from "../assets/women watches/women3.jpg";
import women4 from "../assets/women watches/women4.jpg";
import women5 from "../assets/women watches/women5.jpg";

const products = womenProducts;

export default function Women({ addToWishlist }) {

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

    <div className="bg-black min-h-screen text-white">

      {/* HERO SECTION */}
    
     
           {/* HERO SECTION */}
           <section
             className="relative h-[100vh] w-full bg-[black] bg-contain bg-center md:bg-right bg-no-repeat flex items-center overflow-hidden"
             style={{
               backgroundImage: `url(${kidsHero})`,
             }}
           >
     
             {/* HERO CONTENT */}
             <div className="relative z-10 px-6 lg:px-16 max-w-2xl">
     
               <p className="text-[#D4AF37] uppercase tracking-[0.5em] text-xs mb-5 font-semibold">
                 Luxora Collection
               </p>
     
               <h1 className="text-5xl md:text-6xl font-serif leading-tight mb-6 text-white">
                 Women Collection
               </h1>
     
               <p className="text-white/70 text-lg max-w-xl leading-relaxed mb-10 font-medium">
                Discover our exquisite collection of luxury watches designed for women
                 who appreciate timeless elegance.
               </p>
             </div>
               <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60 z-20">

        <div className="w-px h-12 bg-white/40 animate-pulse" />

        <span className="text-[9px] uppercase tracking-[0.45em] text-white/60">
          Scroll
        </span>

      </div>
     
           </section>

      {/* PRODUCTS SECTION */}
      <section className="px-6 lg:px-16 py-24">

        {/* SECTION TITLE */}
        <div className="mb-16 text-center">

          <p className="text-[#D4AF37] uppercase tracking-[0.4em] text-xs mb-4">
            Premium Watches
          </p>

          <h2 className="text-4xl lg:text-5xl font-serif text-white mb-4">
            Curated Luxury Timepieces
          </h2>

          <p className="text-white/50 max-w-2xl mx-auto">
            Explore our handpicked luxury collection designed
            for modern women with timeless taste.
          </p>

        </div>

        {/* PRODUCTS GRID */}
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
                className="w-full h-12 rounded-full bg-[#D4AF37]  text-black text-[11px] uppercase tracking-[0.25em] font-semibold hover:bg-white transition-all duration-300"
              >
                View product
              </button>

            </div>

          </div>

        ))}

      </div>

      </section>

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

      <Footer />
    </div>

  );

}