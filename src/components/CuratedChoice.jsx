import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

import men1 from "../assets/men watches/men1.jpg";
import men2 from "../assets/men watches/men2.jpg";
import men3 from "../assets/men watches/men3.jpg";
import men4 from "../assets/men watches/men4.jpg";
import men5 from "../assets/men watches/men5.jpg";

import women1 from "../assets/women watches/women1.jpg";
import women2 from "../assets/women watches/women2.jpg";
import women3 from "../assets/women watches/women3.jpg";
import women4 from "../assets/women watches/women4.jpg";
import women5 from "../assets/women watches/women5.jpg";

import kids1 from "../assets/kids watches/kid1.jpg";
import kids2 from "../assets/kids watches/kid2.jpg";
import kids3 from "../assets/kids watches/kid3.jpg";
import kids4 from "../assets/kids watches/kid4.jpg";
import kids5 from "../assets/kids watches/kid5.jpg";

const CuratedChoice = () => {
  const [showAll, setShowAll] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [priceRange, setPriceRange] = useState(30000);
  const [filterApplied, setFilterApplied] = useState(false);

  const allWatches = [
    {
      id: 1,
      name: "Aethelgard Monolith",
      brand: "Luxora",
      type: "Chronograph • 42mm • Titanium",
      price: "$12,500",
      badge: "LIMITED EDITION",
      image: men1,
    },
    {
      id: 2,
      name: "Nocturne Celestial",
      brand: "Lunara",
      type: "Moonphase • Rose Gold",
      price: "$14,800",
      image: women1,
    },
    {
      id: 3,
      name: "Apex Kinetic",
      brand: "Nox",
      type: "GMT • Forged Carbon",
      price: "$18,500",
      badge: "NEW RELEASE",
      image: men2,
    },
    {
      id: 4,
      name: "Vanguard Silver",
      brand: "Orion",
      type: "Automatic • Steel",
      price: "$11,300",
      image: men3,
    },
    {
      id: 5,
      name: "Helios Tourbillon",
      brand: "Aurora",
      type: "Tourbillon • Platinum",
      price: "$29,000",
      image: men4,
    },
    {
      id: 6,
      name: "Legacy Aviator",
      brand: "Heritage",
      type: "Bronze Heritage",
      price: "$9,700",
      image: men5,
    },
    {
      id: 7,
      name: "Seraphine Opal",
      brand: "Luxora",
      type: "Diamond Set • White Gold",
      price: "$16,400",
      image: women2,
    },
    {
      id: 8,
      name: "Midnight Muse",
      brand: "Celeste",
      type: "Mother Of Pearl",
      price: "$10,900",
      image: women3,
    },
    {
      id: 9,
      name: "Luna Radiance",
      brand: "Elysian",
      type: "Rose Gold Moonphase",
      price: "$15,600",
      image: women4,
    },
    {
      id: 10,
      name: "Velvet Eclipse",
      brand: "Noir",
      type: "Black Ceramic",
      price: "$13,200",
      image: women5,
    },
    {
      id: 11,
      name: "Sprinter Mini",
      brand: "Orbit",
      type: "Sport Edition",
      price: "$4,800",
      image: kids1,
    },
    {
      id: 12,
      name: "Galaxy Junior",
      brand: "Nova",
      type: "Adventure Silicone",
      price: "$5,200",
      image: kids2,
    },
    {
      id: 13,
      name: "Playtime Chrono",
      brand: "Peregrine",
      type: "Mini Chronograph",
      price: "$6,100",
      image: kids3,
    },
    {
      id: 14,
      name: "Starlight Voyager",
      brand: "Astra",
      type: "GMT Blue Dial",
      price: "$7,300",
      image: kids4,
    },
    {
      id: 15,
      name: "Mini Heritage",
      brand: "Patina",
      type: "Bronze Classic",
      price: "$5,900",
      image: kids5,
    },
  ];

  const filteredWatches = filterApplied
    ? allWatches.filter((watch) => {
        const priceNumber = Number(
          watch.price.replace(/[$,]/g, "")
        );
        return priceNumber <= priceRange;
      })
    : allWatches;

  const displayedWatches =
    !filterApplied && !showAll
      ? filteredWatches.slice(0, 6)
      : filteredWatches;

  return (
    <section className="bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20">

        {/* HEADER */}
        <div className="mb-16">

          <span className="text-[#D4AF37] uppercase tracking-[0.45em] text-[10px] block mb-5">
            Curated Luxury
          </span>

          <h2 className="text-5xl md:text-7xl font-light mb-6 leading-none">
            The Master Collection
          </h2>

          <p className="text-white/40 max-w-2xl text-sm leading-relaxed">
            A refined selection of luxury watches crafted
            with timeless precision and elegant detailing.
          </p>

        </div>

        {/* FILTER BAR */}
        <div className="flex justify-between items-center border-y border-white/10 py-6 mb-14 relative">

          {/* FILTER BUTTON */}
          <button
            onClick={() => setShowFilter(!showFilter)}
            className="flex items-center gap-3 px-6 h-12 rounded-full border border-white/10 bg-white/[0.03] hover:border-[#D4AF37]/40 transition-all duration-500"
          >
            <SlidersHorizontal size={16} className="text-[#D4AF37]" />

            <span className="text-[10px] uppercase tracking-[0.35em] text-white/70">
              Filter Price
            </span>
          </button>

          {/* FILTER MODAL */}
          {showFilter && (
            <div className="absolute right-0 top-20 w-[320px] rounded-[2rem] border border-white/10 bg-[#0b0b0b] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.7)] z-50">

              {/* TOP */}
              <div className="flex items-center justify-between mb-8">

                <h3 className="text-white text-lg font-light">
                  Price Filter
                </h3>

                <button
                  onClick={() => setShowFilter(false)}
                  className="text-white/40 hover:text-white transition-all"
                >
                  <X size={18} />
                </button>

              </div>

              {/* RANGE */}
              <div className="mb-8">

                <div className="flex justify-between mb-4">

                  <p className="text-white/40 text-xs uppercase tracking-[0.3em]">
                    Max Price
                  </p>

                  <p className="text-[#D4AF37] text-sm">
                    ${priceRange.toLocaleString()}
                  </p>

                </div>

                <input
                  type="range"
                  min="1000"
                  max="30000"
                  step="500"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-[#D4AF37]"
                />

              </div>

              {/* BUTTONS */}
              <div className="flex gap-3">

                <button
                  onClick={() => {
                    setFilterApplied(true);
                    setShowFilter(false);
                  }}
                  className="flex-1 h-11 rounded-full bg-[#D4AF37] text-black text-[10px] uppercase tracking-[0.3em] font-semibold hover:bg-[#e6c14d] transition-all duration-500"
                >
                  Apply
                </button>

                <button
                  onClick={() => {
                    setFilterApplied(false);
                    setPriceRange(30000);
                    setShowFilter(false);
                    setShowAll(false);
                  }}
                  className="flex-1 h-11 rounded-full border border-white/10 text-white/60 text-[10px] uppercase tracking-[0.3em] hover:border-white/30 hover:text-white transition-all duration-500"
                >
                  Remove
                </button>

              </div>

            </div>
          )}

          {/* STATUS */}
          <div>
            {filterApplied ? (
              <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.35em]">
                Showing Under ${priceRange.toLocaleString()}
              </p>
            ) : (
              <p className="text-white/30 text-[10px] uppercase tracking-[0.35em]">
                Showing Featured Collection
              </p>
            )}
          </div>

        </div>

        {/* PRODUCTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">

          {displayedWatches.map((watch) => (
            <div
              key={watch.id}
              className="group hover:-translate-y-2 transition-all duration-500"
            >

              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-[2rem] mb-6 bg-zinc-950">

                {watch.badge && (
                  <div className="absolute top-5 left-5 z-10 px-4 py-2 rounded-full bg-black/70 border border-[#D4AF37]/30 text-[#D4AF37] text-[9px] uppercase tracking-[0.25em]">
                    {watch.badge}
                  </div>
                )}

                <img
                  src={watch.image}
                  alt={watch.name}
                  className="w-full aspect-[4/5] object-cover group-hover:scale-110 transition-all duration-1000"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-70" />

              </div>

              {/* DETAILS */}
              <div className="flex justify-between items-start gap-5">

                <div>

                  <p className="text-[#D4AF37] text-[10px] uppercase tracking-[0.35em] mb-2">
                    {watch.brand}
                  </p>

                  <h3 className="text-white text-2xl font-light mb-2 leading-snug">
                    {watch.name}
                  </h3>

                  <p className="text-white/35 text-[11px] uppercase tracking-[0.22em]">
                    {watch.type}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-[#D4AF37] text-2xl font-light">
                    {watch.price}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* VIEW FULL COLLECTION */}
        {!filterApplied && !showAll && (
          <div className="flex justify-center mt-16">

            <button
              onClick={() => setShowAll(true)}
              className="px-10 h-12 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] uppercase tracking-[0.3em] text-[10px] hover:bg-[#D4AF37] hover:text-black transition-all duration-500"
            >
              View Full Collection
            </button>

          </div>
        )}

      </div>

      {/* GOLD LINE */}
      <div className="w-full flex justify-center my-12 relative">

        <div className="absolute w-[60%] h-[1px] bg-[#D4AF37]/20 blur-sm" />

        <div className="w-[70%] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

      </div>

    </section>
  );
};

export default CuratedChoice;