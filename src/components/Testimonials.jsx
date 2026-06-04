import { Star } from "lucide-react";

const Testimonials = () => {
  return (
    <section className="pt-10 pb-28 px-6 bg-black overflow-hidden relative">

      {/* GOLD GLOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/10 blur-[140px]" />

      <div className="relative max-w-6xl mx-auto">

        <div className="flex flex-col lg:flex-row items-start justify-center gap-10">

          <div className="flex-shrink-0 flex justify-center lg:justify-start">
            <div className="relative">

              {/* GOLD GLOW */}
              <div className="absolute inset-0 bg-[#D4AF37]/20 blur-2xl rounded-full" />

              {/* PROFILE IMAGE */}
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"
                alt="Luxury Client"
                className="relative w-15 h-15 md:w-24 md:h-24 rounded-full object-cover border border-[#D4AF37]/30 shadow-[0_0_40px_rgba(212,175,55,0.15)]"
              />

            </div>
          </div>

          <div className="text-center lg:text-left max-w-3xl">

            {/* SMALL LABEL */}
           

            {/* STARS */}
            <div className="flex lg:justify-start justify-center gap-2 mb-8">

              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]"
                />
              ))}

            </div>

            {/* QUOTE */}
            <blockquote className="text-xl md:text-2xl font-light italic leading-[1.5] text-white/90 mb-10 max-w-3xl">

              “A Luxora is more than a watch — it is an
              heirloom that marks the milestones of a
              life lived with purpose. The attention to
              detail feels truly timeless.”

            </blockquote>

            {/* AUTHOR */}
            <div className="flex flex-col lg:items-start items-center gap-3">

              <div className="w-20 h-px bg-[#D4AF37]/40" />

              <cite className="not-italic text-[11px] uppercase tracking-[0.45em] text-[#D4AF37] font-semibold">
                — Julian Vane, MD
              </cite>

              <p className="text-white/40 text-sm">
                Luxury Watch Collector
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM GOLD LINE */}
    

    </section>
  );
};

export default Testimonials;